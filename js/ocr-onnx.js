/**
 * 浏览器 OCR：优先飞桨官方 PaddleOCR.js（PP-OCRv6），
 * 失败再 ffocr PP-OCRv5 server，再 @ocr-web/core。
 * 模型与后处理都用开源库，扫描在对方电脑完成。
 */
const PHASE = {
  loading_dictionary: "正在加载中文词典",
  loading_detection_model: "正在下载文字检测模型",
  loading_recognition_model: "正在下载文字识别模型（仅首次）",
  warmup: "正在预热识别引擎",
  preprocessing: "正在预处理图像",
  detecting: "正在检测文字区域",
  recognizing: "正在识别文字",
};

const ORT_WASM_OFFICIAL = "https://cdn.jsdelivr.net/npm/onnxruntime-web@1.24.3/dist/";
const ORT_WASM_FFOCR = "https://cdn.jsdelivr.net/npm/onnxruntime-web@1.26.0/dist/";
const MODEL_GH = "https://cdn.jsdelivr.net/gh/bent2685/ocr-web@v0.1.1/models";
const BOS = "https://paddle-model-ecology.bj.bcebos.com/paddlex/official_inference_model/paddle3.0.0/";
const MAX_SIDE_GPU = 1920;
const MAX_SIDE_WASM = 1600;
const MAX_SIDE_RETRY_GPU = 2240;
const MAX_SIDE_RETRY_WASM = 1760;

function emit(message, extra) {
  extra = extra || {};
  const panel = document.getElementById("ocrPanelText");
  if (panel) panel.textContent = message;
  const bar = document.getElementById("ocrBarFill");
  if (bar && extra.pct != null) bar.style.width = Math.max(0, Math.min(100, extra.pct)) + "%";
  const recog = document.getElementById("recogStatus");
  const area = document.getElementById("recogArea");
  if (recog && area && area.style.display !== "none" && area.style.display !== "") {
    recog.textContent = message;
  }
  window.dispatchEvent(new CustomEvent("smartdoc-ocr", { detail: { message, ...extra } }));
}

function pick(mod, names) {
  for (const n of names) {
    if (mod && typeof mod[n] === "function") return mod[n];
    if (mod && mod.default && typeof mod.default[n] === "function") return mod.default[n];
  }
  if (typeof mod === "function") return mod;
  if (mod && typeof mod.default === "function") return mod.default;
  return null;
}

function hasWebGpu() {
  try {
    return !!(navigator.gpu && typeof navigator.gpu.requestAdapter === "function");
  } catch (e) {
    return false;
  }
}

function wasmThreadCount() {
  if (typeof crossOriginIsolated !== "undefined" && crossOriginIsolated) {
    const n = Number(navigator.hardwareConcurrency) || 1;
    return Math.max(1, Math.min(4, n));
  }
  return 1;
}

function itemPoly(it) {
  if (!it) return [];
  if (Array.isArray(it.poly) && it.poly.length) return it.poly;
  const box = it.box;
  if (!box) return [];
  if (Array.isArray(box) && box.length) return box;
  if (box.points) return box.points;
  return [];
}

function ptXY(p) {
  if (Array.isArray(p)) return { x: Number(p[0]) || 0, y: Number(p[1]) || 0 };
  return { x: Number(p && p.x) || 0, y: Number(p && p.y) || 0 };
}

function polyMean(poly) {
  const pts = (poly || []).map(ptXY);
  if (!pts.length) return { x: 0, y: 0, h: 12 };
  let sx = 0;
  let sy = 0;
  let minY = 1e9;
  let maxY = -1e9;
  pts.forEach((p) => {
    sx += p.x;
    sy += p.y;
    if (p.y < minY) minY = p.y;
    if (p.y > maxY) maxY = p.y;
  });
  return { x: sx / pts.length, y: sy / pts.length, h: Math.max(8, maxY - minY) };
}

function clusterRows(items) {
  const list = (items || []).filter((it) => it && it.text);
  if (list.length <= 1) return [list];
  const heights = list.map((it) => polyMean(itemPoly(it)).h).sort((a, b) => a - b);
  const rowH = heights[Math.floor(heights.length / 2)] * 0.7;
  const ordered = list.slice().sort((a, b) => {
    const pa = polyMean(itemPoly(a));
    const pb = polyMean(itemPoly(b));
    return pa.y - pb.y || pa.x - pb.x;
  });
  const rows = [];
  let cur = [];
  let y0 = null;
  ordered.forEach((it) => {
    const y = polyMean(itemPoly(it)).y;
    if (y0 == null || Math.abs(y - y0) <= rowH) {
      cur.push(it);
      y0 = y0 == null ? y : y0 * 0.65 + y * 0.35;
    } else {
      cur.sort((a, b) => polyMean(itemPoly(a)).x - polyMean(itemPoly(b)).x);
      rows.push(cur);
      cur = [it];
      y0 = y;
    }
  });
  if (cur.length) {
    cur.sort((a, b) => polyMean(itemPoly(a)).x - polyMean(itemPoly(b)).x);
    rows.push(cur);
  }
  return rows;
}

function linesFromItems(items) {
  const rows = clusterRows(items);
  const lines = [];
  rows.forEach((row) => {
    row.forEach((it) => {
      lines.push({
        text: String(it.text || "").trim(),
        score: it.score,
        box: itemPoly(it),
      });
    });
  });
  return lines.filter((l) => l.text);
}

function itemsToText(items) {
  return clusterRows(items)
    .map((row) => row.map((it) => String(it.text || "").trim()).filter(Boolean).join(" "))
    .filter(Boolean)
    .join("\n");
}

function compactLen(t) {
  return String(t || "").replace(/\s/g, "").length;
}

function mergeItemSets(a, b) {
  const seen = {};
  const out = [];
  (a || []).concat(b || []).forEach((it) => {
    const text = String((it && it.text) || "").trim();
    if (text.length < 2) return;
    const k = text.replace(/\s+/g, "").toLowerCase();
    if (seen[k]) return;
    seen[k] = 1;
    out.push(it);
  });
  return out;
}

function officialParams(side, loose) {
  return {
    textDetLimitSideLen: side,
    textDetLimitType: "max",
    textDetMaxSideLimit: Math.max(side, loose ? 2560 : 2240),
    textDetThresh: loose ? 0.18 : 0.22,
    textDetBoxThresh: loose ? 0.4 : 0.45,
    textDetUnclipRatio: loose ? 2.2 : 1.8,
    textRecScoreThresh: loose ? 0.12 : 0.18,
  };
}

function ortOpts() {
  return {
    backend: "auto",
    wasmPaths: ORT_WASM_OFFICIAL,
    numThreads: wasmThreadCount(),
    simd: true,
  };
}

async function loadPaddleMod() {
  const mod = await import("https://cdn.jsdelivr.net/npm/@paddleocr/paddleocr-js@0.4.2/+esm");
  const PaddleOCR = mod.PaddleOCR || (mod.default && mod.default.PaddleOCR);
  if (!PaddleOCR || typeof PaddleOCR.create !== "function") throw new Error("PaddleOCR.js 未导出 create");
  return PaddleOCR;
}

function wrapPaddle(ocr, ver, opts) {
  opts = opts || {};
  const gpu = hasWebGpu();
  const summary = ocr.getInitializationSummary && ocr.getInitializationSummary();
  const provider = (summary && (summary.detProvider || summary.backend)) || (gpu ? "webgpu" : "wasm");
  const allowRetry = opts.retry !== false;
  return {
    kind: "paddleocr-js",
    provider: String(provider).toLowerCase().indexOf("webgpu") >= 0 ? "webgpu" : "wasm",
    version: ver,
    async recognize(input) {
      emit("正在用飞桨官方 " + ver + " 识别…");
      const side = gpu ? MAX_SIDE_GPU : MAX_SIDE_WASM;
      const run = async (params) => {
        const results = await ocr.predict(input, params);
        const result = Array.isArray(results) ? results[0] : results;
        const items = (result && result.items) || [];
        return {
          items,
          text: itemsToText(items),
          lines: linesFromItems(items),
          engine: ver + " 官方",
        };
      };
      const first = await run(officialParams(side, false));
      if (!allowRetry || (compactLen(first.text) >= 48 && first.lines.length >= 4)) return first;
      emit("官方引擎加大分辨率再识…");
      const retrySide = gpu ? MAX_SIDE_RETRY_GPU : MAX_SIDE_RETRY_WASM;
      const second = await run(officialParams(retrySide, true));
      const mergedItems = mergeItemSets(first.items, second.items);
      const merged = {
        items: mergedItems,
        text: itemsToText(mergedItems),
        lines: linesFromItems(mergedItems),
        engine: ver + " 官方",
      };
      return [merged, second, first].sort((a, b) => compactLen(b.text) - compactLen(a.text))[0];
    },
  };
}

async function createOfficial(ocrVersion) {
  const ver = ocrVersion || "PP-OCRv6";
  emit("正在加载飞桨官方 OCR（" + ver + "）…");
  const PaddleOCR = await loadPaddleMod();
  const gpu = hasWebGpu();
  const ocr = await PaddleOCR.create({
    lang: "ch",
    ocrVersion: ver,
    textDetectionBatchSize: 1,
    textRecognitionBatchSize: 8,
    textDetLimitSideLen: gpu ? MAX_SIDE_GPU : MAX_SIDE_WASM,
    textDetLimitType: "max",
    textDetMaxSideLimit: gpu ? 2560 : 1920,
    textDetThresh: 0.22,
    textDetBoxThresh: 0.45,
    textDetUnclipRatio: 1.8,
    textRecScoreThresh: 0.18,
    ortOptions: ortOpts(),
  });
  if (!ocr || typeof ocr.predict !== "function") throw new Error("PaddleOCR.js 实例无效");
  return wrapPaddle(ocr, ver, { retry: true });
}

async function createOfficialMedium() {
  emit("正在加载飞桨官方高精度 PP-OCRv6_medium（约 140MB，仅第一次）…");
  const PaddleOCR = await loadPaddleMod();
  const gpu = hasWebGpu();
  const ocr = await PaddleOCR.create({
    textDetectionModelName: "PP-OCRv6_medium_det",
    textDetectionModelAsset: { url: BOS + "PP-OCRv6_medium_det_onnx_infer.tar" },
    textRecognitionModelName: "PP-OCRv6_medium_rec",
    textRecognitionModelAsset: { url: BOS + "PP-OCRv6_medium_rec_onnx_infer.tar" },
    textDetectionBatchSize: 1,
    textRecognitionBatchSize: 6,
    textDetLimitSideLen: gpu ? MAX_SIDE_GPU : MAX_SIDE_WASM,
    textDetLimitType: "max",
    textDetMaxSideLimit: gpu ? 2560 : 1920,
    textDetThresh: 0.2,
    textDetBoxThresh: 0.45,
    textDetUnclipRatio: 1.6,
    textRecScoreThresh: 0.15,
    ortOptions: ortOpts(),
  });
  if (!ocr || typeof ocr.predict !== "function") throw new Error("PP-OCRv6_medium 实例无效");
  return wrapPaddle(ocr, "PP-OCRv6_medium", { retry: false });
}

async function createFfocr(pref, variant) {
  const ver = variant || "mobile";
  emit("正在加载开源 PP-OCRv5（" + ver + "）…");
  const mod = await import("https://cdn.jsdelivr.net/npm/ffocr@0.1.13/+esm");
  const factory = pick(mod, ["createDefaultPPOcrV5", "ocrWithDefaultPPOcrV5"]);
  if (!factory) throw new Error("ffocr 未导出 createDefaultPPOcrV5");
  const ocr = factory({
    cacheModels: true,
    providerPreference: pref || "wasm",
    modelVariant: ver,
    warmup: false,
    ort: { wasmPaths: ORT_WASM_FFOCR, wasmThreads: wasmThreadCount() },
  });
  if (!ocr || typeof ocr.ocr !== "function") throw new Error("ffocr 实例无效");
  return {
    kind: "ffocr",
    provider: pref || "wasm",
    version: "PP-OCRv5-" + ver,
    async recognize(blob) {
      const run = async (side, loose) => {
        const result = await ocr.ocr(blob, {
          maxSideLen: side,
          limitSideLen: side,
          detDbThresh: loose ? 0.2 : 0.25,
          detDbBoxThresh: loose ? 0.4 : 0.45,
          unclipRatio: loose ? 2.2 : 1.8,
          onProgress(p) {
            const base = PHASE[p.phase] || p.phase || "识别中";
            let extra = "";
            let pct;
            if (p.loaded != null && p.totalBytes) {
              pct = Math.round((p.loaded / p.totalBytes) * 100);
              extra = " " + pct + "%";
            } else if (p.phase === "recognizing" && p.total) extra = " " + (p.current || 0) + "/" + p.total;
            emit(base + extra + "…", { pct, phase: p.phase });
          },
        });
        const raw = (result && result.lines) || [];
        const items = raw.map((l) => ({ text: l.text, score: l.score, poly: itemPoly(l) }));
        return {
          items,
          text: itemsToText(items) || ((result && result.text) || ""),
          lines: linesFromItems(items),
          engine: "PP-OCRv5 " + ver + (pref === "webgpu" ? " WebGPU" : " WASM"),
        };
      };
      const side = pref === "webgpu" ? MAX_SIDE_GPU : MAX_SIDE_WASM;
      const first = await run(side, false);
      if (compactLen(first.text) >= 48 && first.lines.length >= 4) return first;
      emit("开源引擎加大分辨率再识…");
      const retrySide = pref === "webgpu" ? MAX_SIDE_RETRY_GPU : MAX_SIDE_RETRY_WASM;
      const second = await run(retrySide, true);
      const mergedItems = mergeItemSets(first.items, second.items);
      const merged = {
        items: mergedItems,
        text: itemsToText(mergedItems),
        lines: linesFromItems(mergedItems),
        engine: first.engine,
      };
      return [merged, second, first].sort((a, b) => compactLen(b.text) - compactLen(a.text))[0];
    },
  };
}

async function createOcrWeb(runtime) {
  emit("正在加载备用中文 OCR 引擎…");
  const [core, models] = await Promise.all([
    import("https://cdn.jsdelivr.net/npm/@ocr-web/core@0.2.1/+esm"),
    import("https://cdn.jsdelivr.net/npm/@ocr-web/models-ppocrv5@0.1.1/+esm"),
  ]);
  const OcrEngine = core.OcrEngine || (core.default && core.default.OcrEngine);
  const urls = (models && models.ppocrV5) || (models.default && models.default.ppocrV5) || {
    detection: MODEL_GH + "/ppocrv5_det.onnx",
    recognition: MODEL_GH + "/ppocrv5_rec.onnx",
    dictionary: MODEL_GH + "/ppocrv5_dict.txt",
  };
  if (!OcrEngine || typeof OcrEngine.create !== "function") throw new Error("@ocr-web/core 不可用");
  const engine = await OcrEngine.create({
    models: { detection: urls.detection, recognition: urls.recognition },
    dictionary: urls.dictionary,
    runtime: runtime || "wasm",
    wasmPaths: ORT_WASM_FFOCR,
    numThreads: wasmThreadCount(),
    onProgress(p) {
      const pct = p.total ? Math.round((p.loaded / p.total) * 100) : 0;
      emit("正在下载识别模型 " + (p.file || "") + " " + pct + "%", { pct });
    },
  });
  return {
    kind: "ocr-web",
    provider: runtime || "wasm",
    version: "PP-OCRv5-web",
    async recognize(blob) {
      emit("正在用 PP-OCRv5 识别…");
      const side = runtime === "webgpu" ? MAX_SIDE_GPU : MAX_SIDE_WASM;
      const result = await engine.recognize(blob, { maxSideLen: side, detThreshold: 0.22 });
      return {
        text: (result && result.fullText) || ((result && result.lines) || []).map((l) => l.text).join("\n"),
        lines: (result && result.lines) || [],
        engine: (runtime === "webgpu" ? "PP-OCRv5 WebGPU" : "PP-OCRv5 WASM") + " 备用",
      };
    },
  };
}

let loading = null;
let engine = null;
let engineMeta = { kind: "", provider: "", version: "", ready: false };
let qualityLoading = null;
let qualityEngine = null;

function needsQuality(r) {
  const t = (r && r.text) || "";
  const n = compactLen(t);
  if (n < 8) return false;
  const nospace = t.replace(/[\s-]/g, "").toUpperCase();
  const hasIso = /[A-Z]{4}\d{7}/.test(nospace);
  const cjk = (t.match(/[\u4e00-\u9fff]/g) || []).length;
  if (hasIso && cjk >= 20 && n >= 48) return false;
  if (cjk >= 50 && n >= 100 && ((r.lines || []).length >= 8)) return false;
  return true;
}

function pickBetter(a, b) {
  const mergedItems = mergeItemSets((a && a.items) || [], (b && b.items) || []);
  const merged = {
    items: mergedItems,
    text: itemsToText(mergedItems) || (b && b.text) || (a && a.text) || "",
    lines: linesFromItems(mergedItems),
    engine: (b && b.engine) || (a && a.engine) || "",
  };
  return [merged, b, a].filter(Boolean).sort((x, y) => compactLen(y.text) - compactLen(x.text))[0];
}

async function getQualityEngine() {
  if (qualityEngine) return qualityEngine;
  if (!qualityLoading) {
    qualityLoading = createOfficialMedium()
      .then((inst) => {
        qualityEngine = inst;
        return inst;
      })
      .catch((e) => {
        qualityLoading = null;
        throw e;
      });
  }
  return qualityLoading;
}

async function getEngine() {
  if (engine) return engine;
  if (!loading) {
    loading = (async () => {
      const gpu = hasWebGpu();
      emit(gpu ? "正在加载飞桨官方高精度 OCR（PP-OCRv6_medium）…" : "正在加载飞桨官方高精度 OCR（PP-OCRv6_medium / WASM）…");
      const attempts = [
        () => createOfficialMedium(),
        () => createOfficial("PP-OCRv6"),
        () => createOfficial("PP-OCRv5"),
        () => createFfocr(gpu ? "webgpu" : "wasm", "server"),
        () => createFfocr(gpu ? "webgpu" : "wasm", "mobile"),
        () => createFfocr("wasm", "mobile"),
        () => createOcrWeb(gpu ? "webgpu" : "wasm"),
        () => createOcrWeb("wasm"),
      ];
      let last = null;
      for (let i = 0; i < attempts.length; i++) {
        try {
          engine = await attempts[i]();
          engineMeta = {
            kind: engine.kind,
            provider: engine.provider,
            version: engine.version || "",
            ready: true,
          };
          if (engine.version === "PP-OCRv6_medium") qualityEngine = engine;
          return engine;
        } catch (e) {
          last = e;
          console.warn("[SmartOcr] 引擎尝试失败", i, e);
          emit("开源引擎切换下一套…");
        }
      }
      throw last || new Error("浏览器 OCR 引擎不可用");
    })();
  }
  const inst = await loading;
  if (engineMeta.ready) {
    const tag = engineMeta.version || (engineMeta.provider === "webgpu" ? "WebGPU" : "WASM");
    emit("中文识别引擎已就绪（" + tag + "）。点示例4或上传扫描件即可识图。", { pct: 100 });
  }
  return inst;
}

async function recognize(input) {
  const inst = await getEngine();
  const first = await inst.recognize(input);
  if (!needsQuality(first) || inst.version === "PP-OCRv6_medium") return first;
  try {
    emit("字偏少，改用飞桨官方高精度 PP-OCRv6_medium…");
    const q = await getQualityEngine();
    const second = await q.recognize(input);
    return pickBetter(first, second);
  } catch (e) {
    console.warn("[SmartOcr] PP-OCRv6_medium 失败", e);
    emit("高精度模型未就绪，沿用当前识别结果");
    return first;
  }
}

function status() {
  return {
    ready: !!engineMeta.ready,
    kind: engineMeta.kind,
    provider: engineMeta.provider,
    version: engineMeta.version,
    quality: (qualityEngine && qualityEngine.version) || "",
    webgpu: hasWebGpu(),
    maxSide: engineMeta.provider === "webgpu" ? MAX_SIDE_GPU : MAX_SIDE_WASM,
  };
}

const api = { recognize, getEngine, status };
window.SmartOcr = api;
export { recognize, getEngine, status };
