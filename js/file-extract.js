(function (w) {
  const THIS_SCRIPT = document.currentScript && document.currentScript.src;

  function loadScript(src) {
    return new Promise((resolve, reject) => {
      if ([...document.scripts].some((s) => s.src.includes(src))) return resolve();
      const el = document.createElement("script");
      el.src = src;
      el.onload = resolve;
      el.onerror = () => reject(new Error("failed to load " + src));
      document.head.appendChild(el);
    });
  }

  async function health() {
    try {
      const r = await fetch("/api/health", { cache: "no-store" });
      if (!r.ok) return null;
      return await r.json();
    } catch (e) {
      return null;
    }
  }

  async function extractViaApi(file) {
    const fd = new FormData();
    fd.append("file", file, file.name);
    const r = await fetch("/api/extract", { method: "POST", body: fd });
    if (!r.ok) throw new Error("api " + r.status);
    return r.json();
  }

  async function readAsText(file) {
    return await file.text();
  }

  async function loadFirst(urls) {
    let last = null;
    for (const src of urls) {
      try {
        await loadScript(src);
        return src;
      } catch (e) {
        last = e;
      }
    }
    throw last || new Error("script load failed");
  }

  async function extractSpreadsheet(file) {
    if (!w.XLSX) {
      await loadFirst([
        "vendor/xlsx.full.min.js",
        "https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js",
      ]);
    }
    const buf = await file.arrayBuffer();
    const wb = w.XLSX.read(buf, { type: "array" });
    let fields = SmartDoc.emptyShipment();
    let conf = {};
    let text = "";
    wb.SheetNames.forEach((name) => {
      const rows = w.XLSX.utils.sheet_to_json(wb.Sheets[name], { header: 1, defval: "" });
      const parsed = SmartDoc.parseTable(rows);
      text += "\n[" + name + "]\n" + parsed.text;
      Object.keys(parsed.fields).forEach((k) => {
        if (parsed.fields[k] && !fields[k]) {
          fields[k] = parsed.fields[k];
          conf[k] = parsed.conf[k] || 96;
        }
      });
    });
    const labeled = SmartDoc.parseLabeledText(text);
    Object.keys(labeled.fields).forEach((k) => {
      if (!fields[k] && labeled.fields[k]) {
        fields[k] = labeled.fields[k];
        conf[k] = labeled.conf[k];
      }
    });
    if (!fields.ticketNo) fields.ticketNo = SmartDoc.newTicket();
    return { fields, conf, rawText: text.slice(0, 4000), method: "Excel 表格解析", engine: "browser", fileName: file.name };
  }

  function finishParsed(text, method, engine, fileName, rawCap) {
    const parsed = SmartDoc.parseLabeledText(text);
    const fields = parsed.fields || {};
    const conf = parsed.conf || {};
    if (SmartDoc.attachLines) SmartDoc.attachLines(fields, conf, text);
    const cap = rawCap || 8000;
    return {
      fields,
      conf,
      rawText: String(text || "").slice(0, cap),
      method,
      engine,
      fileName: fileName || "",
    };
  }

  async function extractPdfClient(file) {
    if (!w.pdfjsLib) {
      const src = await loadFirst([
        "vendor/pdf.min.js",
        "https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.min.js",
      ]);
      w.pdfjsLib.GlobalWorkerOptions.workerSrc = src.includes("cdn.jsdelivr.net")
        ? "https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/pdf.worker.min.js"
        : "vendor/pdf.worker.min.js";
    } else if (!w.pdfjsLib.GlobalWorkerOptions.workerSrc) {
      w.pdfjsLib.GlobalWorkerOptions.workerSrc = "vendor/pdf.worker.min.js";
    }
    const data = await file.arrayBuffer();
    const pdf = await w.pdfjsLib.getDocument({ data }).promise;
    let text = "";
    for (let i = 1; i <= pdf.numPages; i++) {
      const page = await pdf.getPage(i);
      const content = await page.getTextContent();
      text += content.items.map((it) => it.str).join(" ") + "\n";
    }
    if (text.replace(/\s/g, "").length >= 40) {
      const out = finishParsed(text, "PDF 文本提取", "browser", file.name);
      return out;
    }
    let ocrText = text + "\n";
    let method = "PDF OCR（浏览器）";
    let engine = "browser-onnx";
    const pageCap = Math.min(pdf.numPages, 8);
    for (let i = 1; i <= pageCap; i++) {
      const page = await pdf.getPage(i);
      const base = page.getViewport({ scale: 1 });
      const longSide = Math.max(base.width, base.height) || 1;
      const scale = Math.min(2.4, Math.max(1.7, 1800 / longSide));
      const viewport = page.getViewport({ scale });
      const canvas = document.createElement("canvas");
      canvas.width = viewport.width;
      canvas.height = viewport.height;
      await page.render({ canvasContext: canvas.getContext("2d"), viewport }).promise;
      const blob = await canvasToBlob(canvas);
      const got = await ocrBlob(blob);
      ocrText += (got.text || "") + "\n";
      if (got.method) method = got.method.replace("图片", "PDF");
      if (got.engine) engine = got.engine;
      if (i >= 2 && scoreOcrText(ocrText) >= 220) break;
      await new Promise((r) => setTimeout(r, 0));
    }
    return finishParsed(ocrText, method, engine, file.name);
  }

  function canvasToBlob(canvas) {
    return new Promise((resolve, reject) => {
      canvas.toBlob((b) => (b ? resolve(b) : reject(new Error("canvas toBlob 失败"))), "image/png");
    });
  }

  async function loadSmartOcr() {
    if (w.SmartOcr && typeof w.SmartOcr.recognize === "function") return w.SmartOcr;
    const base = THIS_SCRIPT || location.href;
    await import(new URL("ocr-onnx.js", base).href);
    return w.SmartOcr;
  }

  function blobToImage(blob) {
    return new Promise((resolve, reject) => {
      const url = URL.createObjectURL(blob);
      const img = new Image();
      img.onload = () => {
        URL.revokeObjectURL(url);
        resolve(img);
      };
      img.onerror = () => {
        URL.revokeObjectURL(url);
        reject(new Error("图片无法解码"));
      };
      img.src = url;
    });
  }

  function otsuThreshold(gray) {
    const hist = new Array(256).fill(0);
    for (let i = 0; i < gray.length; i++) hist[gray[i]]++;
    const total = gray.length || 1;
    let sum = 0;
    for (let i = 0; i < 256; i++) sum += i * hist[i];
    let sumB = 0;
    let wB = 0;
    let max = 0;
    let thr = 127;
    for (let t = 0; t < 256; t++) {
      wB += hist[t];
      if (!wB) continue;
      const wF = total - wB;
      if (!wF) break;
      sumB += t * hist[t];
      const mB = sumB / wB;
      const mF = (sum - sumB) / wF;
      const between = wB * wF * (mB - mF) * (mB - mF);
      if (between > max) {
        max = between;
        thr = t;
      }
    }
    return thr;
  }

  function scoreOcrText(t) {
    const s = String(t || "");
    const compact = s.replace(/\s/g, "");
    if (!compact) return 0;
    let score = compact.length;
    score += (s.match(/[\u4e00-\u9fff]/g) || []).length * 2;
    score += (s.match(/\d/g) || []).length;
    if (/柜号|集装箱|提单|发票|发货人|收货人|毛重|件数|箱单|HS|唛头|船名|航次/.test(s)) score += 90;
    return score;
  }

  function openOcrCache() {
    return new Promise((resolve, reject) => {
      const req = indexedDB.open("smartdoc_ocr_cache", 1);
      req.onupgradeneeded = () => {
        const db = req.result;
        if (!db.objectStoreNames.contains("texts")) db.createObjectStore("texts");
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }

  async function fingerprintBlob(blob) {
    const slice = blob.slice(0, 65536);
    const buf = await slice.arrayBuffer();
    const view = new Uint8Array(buf);
    let h = blob.size >>> 0;
    for (let i = 0; i < view.length; i += 11) h = Math.imul(h ^ view[i], 16777619) >>> 0;
    return "v2:" + blob.size + ":" + h.toString(16);
  }

  async function cacheGet(key) {
    try {
      const db = await openOcrCache();
      return await new Promise((resolve, reject) => {
        const tx = db.transaction("texts", "readonly");
        const req = tx.objectStore("texts").get(key);
        req.onsuccess = () => resolve(req.result || null);
        req.onerror = () => reject(req.error);
      });
    } catch (e) {
      return null;
    }
  }

  async function cachePut(key, value) {
    try {
      const db = await openOcrCache();
      await new Promise((resolve, reject) => {
        const tx = db.transaction("texts", "readwrite");
        tx.oncomplete = () => resolve();
        tx.onerror = () => reject(tx.error);
        tx.objectStore("texts").put(Object.assign({ at: Date.now() }, value), key);
      });
    } catch (e) { /* quota */ }
  }

  async function preprocessImageBlob(blob, mode) {
    try {
      const img = await blobToImage(blob);
      const srcW = img.naturalWidth || 1;
      const srcH = img.naturalHeight || 1;
      const maxSide = Math.max(srcW, srcH);
      const minSide = Math.min(srcW, srcH);
      let scale = 1;
      if (minSide < 720) scale = Math.min(2.3, 1100 / minSide);
      else if (maxSide > 2000) scale = 1920 / maxSide;
      const w = Math.max(1, Math.round(srcW * scale));
      const h = Math.max(1, Math.round(srcH * scale));
      const canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(img, 0, 0, w, h);
      if (mode === "color") return await canvasToBlob(canvas);
      const imageData = ctx.getImageData(0, 0, w, h);
      const d = imageData.data;
      const gray = new Uint8Array(w * h);
      const contrast = 1.38;
      const intercept = 128 * (1 - contrast);
      for (let i = 0, p = 0; i < d.length; i += 4, p++) {
        let g = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
        g = contrast * g + intercept;
        gray[p] = g < 0 ? 0 : g > 255 ? 255 : g;
      }
      if (mode === "binary") {
        const thr = otsuThreshold(gray);
        for (let p = 0, i = 0; p < gray.length; p++, i += 4) {
          const v = gray[p] > thr ? 255 : 0;
          d[i] = d[i + 1] = d[i + 2] = v;
        }
      } else {
        for (let p = 0, i = 0; p < gray.length; p++, i += 4) {
          d[i] = d[i + 1] = d[i + 2] = gray[p];
        }
      }
      ctx.putImageData(imageData, 0, 0);
      return await canvasToBlob(canvas);
    } catch (e) {
      return blob;
    }
  }

  async function recognizeOnnx(blob) {
    await loadSmartOcr();
    const r = await w.SmartOcr.recognize(blob);
    const text = (r && r.text) || "";
    return {
      text,
      lines: (r && r.lines) || [],
      method: "图片 OCR（浏览器 PP-OCRv5 / ONNX）",
      engine: (r && r.engine) || "onnx",
      score: scoreOcrText(text),
    };
  }

  async function ocrBlob(blob) {
    const key = await fingerprintBlob(blob);
    const hit = await cacheGet(key);
    if (hit && hit.text && String(hit.text).replace(/\s/g, "").length >= 4) {
      return { text: hit.text, method: hit.method || "图片 OCR（缓存）", engine: hit.engine || "cache" };
    }
    let best = { text: "", method: "", engine: "onnx", score: -1 };
    const enhance = await preprocessImageBlob(blob, "enhance");
    try {
      const first = await recognizeOnnx(enhance);
      best = first;
      if (first.score < 55) {
        const bin = await preprocessImageBlob(blob, "binary");
        const second = await recognizeOnnx(bin);
        if (second.score > best.score) best = second;
      }
      if (best.score < 35) {
        const color = await preprocessImageBlob(blob, "color");
        const third = await recognizeOnnx(color);
        if (third.score > best.score) best = third;
      }
    } catch (e) {
      console.warn("[SmartExtract] ONNX OCR 失败，改用 Tesseract", e);
    }
    if (best.score >= 8 && String(best.text).replace(/\s/g, "").length >= 4) {
      await cachePut(key, { text: best.text, method: best.method, engine: best.engine });
      return best;
    }
    await ensureTesseract();
    const { data } = await w.Tesseract.recognize(enhance, "chi_sim+eng", { logger: () => {} });
    const tess = {
      text: (data && data.text) || "",
      method: "图片 OCR（浏览器 Tesseract 中英）",
      engine: "tesseract",
      score: scoreOcrText((data && data.text) || ""),
    };
    const win = tess.score > best.score ? tess : best;
    if (String(win.text || "").replace(/\s/g, "").length >= 4) {
      await cachePut(key, { text: win.text, method: win.method, engine: win.engine });
    }
    return win;
  }

  async function ensureTesseract() {
    if (w.Tesseract) return;
    const cdns = [
      "https://cdn.jsdelivr.net/npm/tesseract.js@5/dist/tesseract.min.js",
      "https://unpkg.com/tesseract.js@5/dist/tesseract.min.js",
    ];
    let last = null;
    for (const src of cdns) {
      try {
        await loadScript(src);
        if (w.Tesseract) return;
      } catch (e) {
        last = e;
      }
    }
    throw last || new Error("Tesseract 加载失败");
  }

  async function extractImageClient(file) {
    const got = await ocrBlob(file);
    return finishParsed(got.text || "", got.method, got.engine, file.name);
  }

  async function extractFromFile(file) {
    const ext = (file.name.split(".").pop() || "").toLowerCase();
    const api = await health();
    if (api && api.ok) {
      try {
        return await extractViaApi(file);
      } catch (e) {
        /* fall through to browser parsers */
      }
    }
    if (["csv", "txt"].includes(ext)) {
      const text = await readAsText(file);
      const parsed = SmartDoc.parseLabeledText(text);
      const table = SmartDoc.parseTable(text.split(/\r?\n/).map((l) => SmartDoc.splitCsvLine(l)));
      const fields = { ...parsed.fields };
      Object.keys(table.fields).forEach((k) => {
        if (table.fields[k]) fields[k] = table.fields[k];
      });
      const conf = { ...table.conf, ...parsed.conf };
      SmartDoc.attachLines(fields, conf, text);
      return { fields, conf, rawText: text.slice(0, 4000), method: "CSV/文本解析", engine: "browser", fileName: file.name };
    }
    if (ext === "json") {
      const text = await readAsText(file);
      const obj = JSON.parse(text);
      const fields = SmartDoc.emptyShipment();
      const conf = {};
      Object.keys(fields).forEach((k) => {
        if (obj[k] && k !== "lines") fields[k] = String(obj[k]);
      });
      if (Array.isArray(obj.lines)) fields.lines = obj.lines;
      if (!fields.ticketNo) fields.ticketNo = SmartDoc.newTicket();
      SmartDoc.attachLines(fields, conf, text);
      Object.keys(fields).forEach((k) => {
        if (fields[k] && conf[k] == null) conf[k] = 100;
      });
      return { fields, conf, rawText: text.slice(0, 4000), method: "JSON 字段映射", engine: "browser", fileName: file.name };
    }
    if (["xlsx", "xls"].includes(ext)) return extractSpreadsheet(file);
    if (ext === "pdf") return extractPdfClient(file);
    if (["png", "jpg", "jpeg", "webp", "bmp"].includes(ext)) return extractImageClient(file);
    const text = await readAsText(file).catch(() => "");
    const parsed = SmartDoc.parseLabeledText(text);
    return { fields: parsed.fields, conf: parsed.conf, rawText: text.slice(0, 4000), method: "通用文本解析", engine: "browser", fileName: file.name };
  }

  async function extractMany(files, onProgress) {
    const list = Array.from(files || []);
    const results = [];
    const failed = [];
    for (let i = 0; i < list.length; i++) {
      if (onProgress) onProgress(i, list.length, list[i].name);
      try {
        const r = await extractFromFile(list[i]);
        r.fileName = list[i].name;
        results.push(r);
      } catch (err) {
        failed.push({ fileName: list[i].name, error: (err && err.message) ? err.message : String(err) });
      }
    }
    if (!results.length) {
      const msg = failed.map((f) => f.fileName + "：" + f.error).join("；");
      throw new Error(msg || "全部文件识别失败");
    }
    return { merged: SmartDoc.mergeExtracts(results), results, failed };
  }

  async function preloadOcr() {
    try {
      await loadSmartOcr();
      if (w.SmartOcr && w.SmartOcr.getEngine) await w.SmartOcr.getEngine();
      return true;
    } catch (e) {
      console.warn("[SmartExtract] OCR 预加载失败", e);
      return false;
    }
  }

  w.SmartExtract = { extractFromFile, extractMany, health, preloadOcr, loadScript };
})(window);
