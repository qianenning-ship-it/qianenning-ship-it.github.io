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

  function finishParsed(text, method, engine, fileName, rawCap, ocrItems) {
    const parsed = SmartDoc.parseLabeledText(text);
    const fields = parsed.fields || {};
    const conf = parsed.conf || {};
    if (SmartDoc.attachLines) SmartDoc.attachLines(fields, conf, text, ocrItems);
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
    const ocrItems = [];
    const pageCap = Math.min(pdf.numPages, 10);
    for (let i = 1; i <= pageCap; i++) {
      emitOcr("正在识别扫描 PDF 第 " + i + "/" + pageCap + " 页…", { pct: Math.round((i - 1) / pageCap * 90) });
      const page = await pdf.getPage(i);
      const base = page.getViewport({ scale: 1 });
      const longSide = Math.max(base.width, base.height) || 1;
      const scale = Math.min(2.8, Math.max(1.8, 2200 / longSide));
      const viewport = page.getViewport({ scale });
      const canvas = document.createElement("canvas");
      canvas.width = viewport.width;
      canvas.height = viewport.height;
      await page.render({ canvasContext: canvas.getContext("2d", { willReadFrequently: true }), viewport }).promise;
      if (canvasInkRatio(canvas) < 0.018) continue;
      const got = await ocrBlob(canvas);
      ocrText += (got.text || "") + "\n";
      if (got.lines && got.lines.length) Array.prototype.push.apply(ocrItems, got.lines);
      if (got.method) method = got.method.replace("图片", "PDF");
      if (got.engine) engine = got.engine;
      if (i >= 2 && scoreOcrText(ocrText) >= 260) break;
      await new Promise((r) => setTimeout(r, 0));
    }
    return finishParsed(ocrText, method, engine, file.name, 8000, ocrItems);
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

  function emitOcr(message, extra) {
    extra = extra || {};
    const panel = document.getElementById("ocrPanelText");
    if (panel) panel.textContent = message;
    const bar = document.getElementById("ocrBarFill");
    if (bar && extra.pct != null) bar.style.width = Math.max(0, Math.min(100, extra.pct)) + "%";
    window.dispatchEvent(new CustomEvent("smartdoc-ocr", { detail: { message, ...extra } }));
  }

  function scoreOcrText(t) {
    const s = String(t || "");
    const compact = s.replace(/\s/g, "");
    if (!compact) return 0;
    let score = compact.length;
    score += (s.match(/[\u4e00-\u9fff]/g) || []).length * 2;
    score += (s.match(/\d/g) || []).length;
    if (/柜号|集装箱|提单|发票|发货人|收货人|毛重|件数|箱单|HS|唛头|船名|航次|封号|箱型/.test(s)) score += 90;
    const nospace = s.replace(/[\s-]/g, "").toUpperCase();
    if (/[A-Z]{4}\d{7}/.test(nospace)) score += 70;
    if (/\d{4}\.\d{2}/.test(s) || /\b\d{8,10}\b/.test(s)) score += 24;
    return score;
  }

  function mergeOcrTexts(parts) {
    const out = [];
    const seen = {};
    (parts || []).forEach((t) => {
      String(t || "").split(/\r?\n/).forEach((line) => {
        const s = line.trim();
        if (s.length < 2) return;
        const k = s.replace(/\s+/g, "").toLowerCase();
        if (seen[k]) return;
        seen[k] = 1;
        out.push(s);
      });
    });
    return out.join("\n");
  }

  function canvasInkRatio(canvas) {
    try {
      const ctx = canvas.getContext("2d");
      const w = canvas.width;
      const h = canvas.height;
      const step = Math.max(1, Math.floor(Math.min(w, h) / 140));
      const d = ctx.getImageData(0, 0, w, h).data;
      let ink = 0;
      let n = 0;
      for (let y = 0; y < h; y += step) {
        for (let x = 0; x < w; x += step) {
          const i = (y * w + x) * 4;
          n += 1;
          if (0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2] < 245) ink += 1;
        }
      }
      return n ? ink / n : 0;
    } catch (e) {
      return 1;
    }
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

  function cropCanvasToInk(canvas, ctx) {
    try {
      const w = canvas.width;
      const h = canvas.height;
      const d = ctx.getImageData(0, 0, w, h).data;
      let minX = w;
      let minY = h;
      let maxX = 0;
      let maxY = 0;
      const step = Math.max(1, Math.floor(Math.min(w, h) / 360));
      for (let y = 0; y < h; y += step) {
        for (let x = 0; x < w; x += step) {
          const i = (y * w + x) * 4;
          if (0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2] < 242) {
            if (x < minX) minX = x;
            if (y < minY) minY = y;
            if (x > maxX) maxX = x;
            if (y > maxY) maxY = y;
          }
        }
      }
      if (maxX <= minX || maxY <= minY) return null;
      const pad = 16;
      minX = Math.max(0, minX - pad);
      minY = Math.max(0, minY - pad);
      maxX = Math.min(w, maxX + pad);
      maxY = Math.min(h, maxY + pad);
      const nw = maxX - minX;
      const nh = maxY - minY;
      if (nw * nh > 0.92 * w * h) return null;
      if (nw * nh < 0.08 * w * h) return null;
      const out = document.createElement("canvas");
      out.width = nw;
      out.height = nh;
      const octx = out.getContext("2d", { willReadFrequently: true });
      octx.drawImage(canvas, minX, minY, nw, nh, 0, 0, nw, nh);
      return { canvas: out, ctx: octx };
    } catch (e) {
      return null;
    }
  }

  function unsharpGray(gray, w, h, amount) {
    const out = new Uint8Array(gray.length);
    const amt = amount == null ? 0.72 : amount;
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const i = y * w + x;
        if (x === 0 || y === 0 || x === w - 1 || y === h - 1) {
          out[i] = gray[i];
          continue;
        }
        let s = 0;
        for (let dy = -1; dy <= 1; dy++) {
          for (let dx = -1; dx <= 1; dx++) s += gray[(y + dy) * w + (x + dx)];
        }
        const blur = s / 9;
        let v = gray[i] + amt * (gray[i] - blur);
        out[i] = v < 0 ? 0 : v > 255 ? 255 : v;
      }
    }
    return out;
  }

  function hasIsoContainer(t) {
    return /[A-Z]{4}\d{7}/.test(String(t || "").replace(/[\s-]/g, "").toUpperCase());
  }

  async function rotateBlob(blob, deg) {
    const img = await blobToImage(blob);
    const srcW = img.naturalWidth || 1;
    const srcH = img.naturalHeight || 1;
    const rad = (Number(deg) * Math.PI) / 180;
    const canvas = document.createElement("canvas");
    const abs = ((Math.abs(Number(deg)) % 360) + 360) % 360;
    if (abs === 90 || abs === 270) {
      canvas.width = srcH;
      canvas.height = srcW;
    } else if (abs === 180 || abs === 0) {
      canvas.width = srcW;
      canvas.height = srcH;
    } else {
      const cos = Math.abs(Math.cos(rad));
      const sin = Math.abs(Math.sin(rad));
      canvas.width = Math.max(1, Math.ceil(srcW * cos + srcH * sin));
      canvas.height = Math.max(1, Math.ceil(srcW * sin + srcH * cos));
    }
    const ctx = canvas.getContext("2d");
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.translate(canvas.width / 2, canvas.height / 2);
    ctx.rotate(rad);
    ctx.drawImage(img, -srcW / 2, -srcH / 2);
    return canvasToBlob(canvas);
  }

  async function estimateDeskew(blob) {
    const img = await blobToImage(blob);
    const max = 420;
    const scale = Math.min(1, max / Math.max(img.naturalWidth || 1, img.naturalHeight || 1));
    const w = Math.max(1, Math.round((img.naturalWidth || 1) * scale));
    const h = Math.max(1, Math.round((img.naturalHeight || 1) * scale));
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    ctx.drawImage(img, 0, 0, w, h);
    const data = ctx.getImageData(0, 0, w, h).data;
    let bestDeg = 0;
    let bestVar = -1;
    const cx = w / 2;
    const cy = h / 2;
    const step = 2;
    for (let deg = -4; deg <= 4; deg += 1) {
      const rad = (deg * Math.PI) / 180;
      const cos = Math.cos(rad);
      const sin = Math.sin(rad);
      const proj = new Float64Array(h);
      let count = 0;
      for (let y = 0; y < h; y += step) {
        for (let x = 0; x < w; x += step) {
          const i = (y * w + x) * 4;
          if (0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2] > 242) continue;
          const ry = Math.round((x - cx) * sin + (y - cy) * cos + cy);
          if (ry >= 0 && ry < h) {
            proj[ry] += 1;
            count += 1;
          }
        }
      }
      if (!count) continue;
      let mean = 0;
      for (let i = 0; i < h; i++) mean += proj[i];
      mean /= h;
      let v = 0;
      for (let i = 0; i < h; i++) {
        const dlt = proj[i] - mean;
        v += dlt * dlt;
      }
      if (v > bestVar) {
        bestVar = v;
        bestDeg = deg;
      }
    }
    return bestDeg;
  }

  async function fingerprintBlob(blob) {
    try {
      if (w.crypto && w.crypto.subtle && typeof w.crypto.subtle.digest === "function") {
        const buf = await blob.arrayBuffer();
        const digest = await w.crypto.subtle.digest("SHA-256", buf);
        const bytes = new Uint8Array(digest);
        let hex = "";
        for (let i = 0; i < bytes.length; i++) hex += bytes[i].toString(16).padStart(2, "0");
        return "v8:" + blob.size + ":" + hex;
      }
    } catch (e) { /* fall through */ }
    const slice = blob.slice(0, 131072);
    const buf = await slice.arrayBuffer();
    const view = new Uint8Array(buf);
    let h = blob.size >>> 0;
    for (let i = 0; i < view.length; i += 7) h = Math.imul(h ^ view[i], 16777619) >>> 0;
    return "v8:" + blob.size + ":" + h.toString(16);
  }

  async function preprocessImageBlob(blob, mode) {
    try {
      const img = await blobToImage(blob);
      const srcW = img.naturalWidth || 1;
      const srcH = img.naturalHeight || 1;
      const maxSide = Math.max(srcW, srcH);
      const minSide = Math.min(srcW, srcH);
      let scale = 1;
      if (minSide < 720) scale = Math.min(2.4, 1280 / minSide);
      else if (maxSide > 2200) scale = 1920 / maxSide;
      let w = Math.max(1, Math.round(srcW * scale));
      let h = Math.max(1, Math.round(srcH * scale));
      let canvas = document.createElement("canvas");
      canvas.width = w;
      canvas.height = h;
      let ctx = canvas.getContext("2d", { willReadFrequently: true });
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.drawImage(img, 0, 0, w, h);
      const cropped = cropCanvasToInk(canvas, ctx);
      if (cropped) {
        canvas = cropped.canvas;
        ctx = cropped.ctx;
        w = canvas.width;
        h = canvas.height;
      }
      if (mode === "color") return await canvasToBlob(canvas);
      const imageData = ctx.getImageData(0, 0, w, h);
      const d = imageData.data;
      let gray = new Uint8Array(w * h);
      const contrast = 1.42;
      const intercept = 128 * (1 - contrast);
      let sum = 0;
      for (let i = 0, p = 0; i < d.length; i += 4, p++) {
        let g = 0.299 * d[i] + 0.587 * d[i + 1] + 0.114 * d[i + 2];
        g = contrast * g + intercept;
        gray[p] = g < 0 ? 0 : g > 255 ? 255 : g;
        sum += gray[p];
      }
      const mean = sum / (gray.length || 1);
      if (mean < 78) {
        for (let p = 0; p < gray.length; p++) gray[p] = 255 - gray[p];
      }
      if (mode !== "binary") gray = unsharpGray(gray, w, h, 0.72);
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
      method: "图片 OCR（浏览器开源引擎）",
      engine: (r && r.engine) || "onnx",
      score: scoreOcrText(text),
    };
  }

  async function fingerprintCanvas(canvas) {
    try {
      const w = canvas.width;
      const h = canvas.height;
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      const d = ctx.getImageData(0, 0, w, h).data;
      const step = Math.max(1, Math.floor(Math.min(w, h) / 90));
      let hsh = (w * 73856093) ^ (h * 19349663);
      for (let y = 0; y < h; y += step) {
        for (let x = 0; x < w; x += step) {
          const i = (y * w + x) * 4;
          hsh = Math.imul(hsh ^ d[i], 16777619) >>> 0;
        }
      }
      return "v8c:" + w + "x" + h + ":" + hsh.toString(16);
    } catch (e) {
      return "v8c:" + canvas.width + "x" + canvas.height;
    }
  }

  async function ocrBlob(blob) {
    const isCanvas = !!(blob && blob.nodeName === "CANVAS");
    const key = isCanvas ? await fingerprintCanvas(blob) : await fingerprintBlob(blob);
    const hit = await cacheGet(key);
    if (hit && hit.text && String(hit.text).replace(/\s/g, "").length >= 4) {
      return { text: hit.text, method: hit.method || "图片 OCR（缓存）", engine: hit.engine || "cache", lines: hit.lines || [] };
    }
    const collected = [];
    let best = { text: "", method: "", engine: "onnx", score: -1, lines: [] };

    function adopt(got, doCollect) {
      if (!got) return;
      if (doCollect && got.text) collected.push(got.text);
      if ((got.score || 0) > best.score) best = got;
    }

    function maybeMerge() {
      const merged = mergeOcrTexts(collected.concat([best.text]));
      const sc = scoreOcrText(merged);
      if (sc > best.score) {
        best = {
          text: merged,
          method: best.method || "图片 OCR（浏览器开源引擎）",
          engine: best.engine || "onnx",
          score: sc,
          lines: best.lines || [],
        };
      }
    }

    try {
      emitOcr("正在用开源引擎识别原图…", { pct: 18 });
      const first = await recognizeOnnx(blob);
      adopt(first, true);
      if (first.score >= 80) {
        await cachePut(key, { text: first.text, method: first.method, engine: first.engine, lines: first.lines || [] });
        return first;
      }
      const st = w.SmartOcr && w.SmartOcr.status ? w.SmartOcr.status() : {};
      if (st.kind === "paddleocr-js" && (st.version === "PP-OCRv6_medium" || first.score >= 25)) {
        await cachePut(key, { text: first.text, method: first.method, engine: first.engine, lines: first.lines || [] });
        return first;
      }
      const src = isCanvas ? await canvasToBlob(blob) : blob;
      emitOcr("原图字偏少，再试增强图…", { pct: 32 });
      const enhance = await preprocessImageBlob(src, "enhance");
      const enhanced = await recognizeOnnx(enhance);
      adopt(enhanced, true);
      maybeMerge();
      if (best.score < 80) {
        emitOcr("字偏少，二值化后再识别并合行…", { pct: 36 });
        const bin = await preprocessImageBlob(src, "binary");
        const second = await recognizeOnnx(bin);
        adopt(second, true);
        maybeMerge();
      }
      if (best.score < 40) {
        emitOcr("尝试横竖旋转…", { pct: 48 });
        const rotSrc = await preprocessImageBlob(src, "enhance");
        for (const deg of [90, 270, 180]) {
          try {
            const rot = await rotateBlob(rotSrc, deg);
            const got = await recognizeOnnx(rot);
            adopt(got, true);
          } catch (e) { /* skip */ }
        }
        maybeMerge();
      }
      if (best.score >= 20 && best.score < 70) {
        emitOcr("正在小角度纠偏…", { pct: 62 });
        try {
          const skewSrc = await preprocessImageBlob(src, "enhance");
          const skew = await estimateDeskew(skewSrc);
          if (Math.abs(skew) >= 2) {
            const desk = await rotateBlob(skewSrc, skew);
            const got = await recognizeOnnx(desk);
            adopt(got, true);
            maybeMerge();
          }
        } catch (e) { /* skip */ }
      }
      if (best.score < 35) {
        emitOcr("再试原色彩…", { pct: 72 });
        try {
          const color = await preprocessImageBlob(src, "color");
          const third = await recognizeOnnx(color);
          adopt(third, true);
          maybeMerge();
        } catch (e) { /* skip */ }
      }
    } catch (e) {
      console.warn("[SmartExtract] ONNX OCR 失败，改用 Tesseract", e);
    }

    const weak = best.score < 8 || (!hasIsoContainer(best.text) && best.score < 120);
    if (weak) {
      try {
        emitOcr("补充 Tesseract 合行…", { pct: 82 });
        await ensureTesseract();
        const tessSrc = await preprocessImageBlob(isCanvas ? await canvasToBlob(blob) : blob, "enhance");
        const { data } = await w.Tesseract.recognize(tessSrc, "chi_sim+eng", { logger: () => {} });
        const tessText = (data && data.text) || "";
        collected.push(tessText);
        const tess = {
          text: tessText,
          method: "图片 OCR（浏览器 Tesseract 中英）",
          engine: "tesseract",
          score: scoreOcrText(tessText),
        };
        adopt(tess, false);
        maybeMerge();
        if (best.engine && best.engine !== "tesseract" && String(best.engine).indexOf("tesseract") < 0) {
          best.engine = best.engine + "+tesseract";
        }
      } catch (e) {
        console.warn("[SmartExtract] Tesseract 合行失败", e);
      }
    }

    if (String(best.text || "").replace(/\s/g, "").length >= 4) {
      await cachePut(key, { text: best.text, method: best.method, engine: best.engine, lines: best.lines || [] });
    }
    return best;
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
    return finishParsed(got.text || "", got.method, got.engine, file.name, 8000, got.lines);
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
