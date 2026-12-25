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
const MAX_SIDE_GPU = 1920;
const MAX_SIDE_WASM = 1600;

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

function linesFromOfficial(result) {
  const items = (result && result.items) || [];
  return items.map((it) => ({
    text: (it && it.text) || "",
    score: it && it.score,
    box: (it && (it.poly || it.box)) || null,
  })).filter((l) => l.text);
}

async function createOfficial(ocrVersion) {
  const ver = ocrVersion || "PP-OCRv6";
  emit("正在加载飞桨官方 OCR（" + ver + "）…");
  const mod = await import("https://cdn.jsdelivr.net/npm/@paddleocr/paddleocr-js@0.4.2/+esm");
  const PaddleOCR = mod.PaddleOCR || (mod.default && mod.default.PaddleOCR);
  if (!PaddleOCR || typeof PaddleOCR.create !== "function") throw new Error("PaddleOCR.js 未导出 create");
  const gpu = hasWebGpu();
  const ocr = await PaddleOCR.create({
    lang: "ch",
    ocrVersion: ver,
    textDetectionBatchSize: 1,
    textRecognitionBatchSize: 8,
    ortOptions: {
      backend: "auto",
      wasmPaths: ORT_WASM_OFFICIAL,
      numThreads: wasmThreadCount(),
      simd: true,
    },
  });
  if (!ocr || typeof ocr.predict !== "function") throw new Error("PaddleOCR.js 实例无效");
  return {
    kind: "paddleocr-js",
    provider: gpu ? "webgpu" : "wasm",
    version: ver,
    async recognize(blob) {
      emit("正在用飞桨官方 " + ver + " 识别…");
      const side = gpu ? MAX_SIDE_GPU : MAX_SIDE_WASM;
      const results = await ocr.predict(blob, {
        textDetLimitSideLen: side,
        textDetLimitType: "max",
      });
      const result = Array.isArray(results) ? results[0] : results;
      const lines = linesFromOfficial(result);
      return {
        text: lines.map((l) => l.text).join("\n"),
        lines,
        engine: ver + " 官方",
      };
    },
  };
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
      const side = pref === "webgpu" ? MAX_SIDE_GPU : MAX_SIDE_WASM;
      const result = await ocr.ocr(blob, {
        maxSideLen: side,
        limitSideLen: side,
        detDbThresh: 0.25,
        detDbBoxThresh: 0.45,
        unclipRatio: 1.8,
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
      return {
        text: (result && result.text) || "",
        lines: (result && result.lines) || [],
        engine: "PP-OCRv5 " + ver + (pref === "webgpu" ? " WebGPU" : " WASM"),
      };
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

async function getEngine() {
  if (engine) return engine;
  if (!loading) {
    loading = (async () => {
      const gpu = hasWebGpu();
      emit(gpu ? "正在加载开源中文 OCR（飞桨官方 PP-OCRv6）…" : "正在加载开源中文 OCR（PP-OCRv6 / WASM）…");
      const attempts = [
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

async function recognize(blob) {
  const inst = await getEngine();
  return inst.recognize(blob);
}

function status() {
  return {
    ready: !!engineMeta.ready,
    kind: engineMeta.kind,
    provider: engineMeta.provider,
    version: engineMeta.version,
    webgpu: hasWebGpu(),
    maxSide: engineMeta.provider === "webgpu" ? MAX_SIDE_GPU : MAX_SIDE_WASM,
  };
}

const api = { recognize, getEngine, status };
window.SmartOcr = api;
export { recognize, getEngine, status };
