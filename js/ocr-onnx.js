/**
 * 浏览器端 PP-OCRv5（ONNX Runtime Web）。
 * 优先 WebGPU，失败再 WASM。扫描件在对方电脑识别，模型走 CDN / Cache API。
 */
const PHASE = {
  loading_dictionary: "正在加载中文词典",
  loading_detection_model: "正在下载文字检测模型",
  loading_recognition_model: "正在下载文字识别模型（约 16MB，仅首次）",
  warmup: "正在预热识别引擎",
  preprocessing: "正在预处理图像",
  detecting: "正在检测文字区域",
  recognizing: "正在识别文字",
};

const ORT_WASM = "https://cdn.jsdelivr.net/npm/onnxruntime-web@1.21.0/dist/";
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

async function createFfocr(pref) {
  const mod = await import("https://cdn.jsdelivr.net/npm/ffocr@0.1.11/+esm");
  const factory = pick(mod, ["createDefaultPPOcrV5", "ocrWithDefaultPPOcrV5"]);
  if (!factory) throw new Error("ffocr 未导出 createDefaultPPOcrV5");
  const ocr = factory({
    cacheModels: true,
    providerPreference: pref || "wasm",
    warmup: false,
    ort: { wasmPaths: ORT_WASM, wasmThreads: wasmThreadCount() },
  });
  if (!ocr || typeof ocr.ocr !== "function") throw new Error("ffocr 实例无效");
  return {
    kind: "ffocr",
    provider: pref || "wasm",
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
        engine: pref === "webgpu" ? "PP-OCRv5 WebGPU" : "PP-OCRv5 WASM",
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
    wasmPaths: ORT_WASM,
    numThreads: wasmThreadCount(),
    onProgress(p) {
      const pct = p.total ? Math.round((p.loaded / p.total) * 100) : 0;
      emit("正在下载识别模型 " + (p.file || "") + " " + pct + "%", { pct });
    },
  });
  return {
    kind: "ocr-web",
    provider: runtime || "wasm",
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
let engineMeta = { kind: "", provider: "", ready: false };

async function getEngine() {
  if (engine) return engine;
  if (!loading) {
    loading = (async () => {
      const gpu = hasWebGpu();
      emit(gpu ? "正在加载浏览器中文 OCR（优先 WebGPU）…" : "正在加载浏览器中文 OCR（PP-OCRv5 / WASM）…");
      const tryFfocr = async (pref) => {
        engine = await createFfocr(pref);
        engineMeta = { kind: engine.kind, provider: engine.provider, ready: true };
        return engine;
      };
      try {
        if (gpu) {
          try {
            return await tryFfocr("webgpu");
          } catch (e) {
            console.warn("[SmartOcr] WebGPU 失败，改用 WASM", e);
            emit("WebGPU 不可用，改用 WASM…");
          }
        }
        return await tryFfocr("wasm");
      } catch (e) {
        console.warn("[SmartOcr] ffocr 失败，改用 @ocr-web/core", e);
        try {
          engine = await createOcrWeb(gpu ? "webgpu" : "wasm");
        } catch (e2) {
          engine = await createOcrWeb("wasm");
        }
        engineMeta = { kind: engine.kind, provider: engine.provider, ready: true };
        emit("中文识别引擎已就绪（备用），开始识图…");
        return engine;
      }
    })();
  }
  const inst = await loading;
  if (engineMeta.ready) {
    const tag = engineMeta.provider === "webgpu" ? "WebGPU" : "WASM";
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
    webgpu: hasWebGpu(),
    maxSide: engineMeta.provider === "webgpu" ? MAX_SIDE_GPU : MAX_SIDE_WASM,
  };
}

const api = { recognize, getEngine, status };
window.SmartOcr = api;
export { recognize, getEngine, status };
