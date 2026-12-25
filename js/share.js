(function (w) {
  const BOOK = "smartdoc_sharebook";
  const PBKDF2_ITERS = 100000;

  function b64uEncode(str) {
    return btoa(unescape(encodeURIComponent(str)))
      .replace(/\+/g, "-")
      .replace(/\//g, "_")
      .replace(/=+$/g, "");
  }

  function b64uDecode(str) {
    const pad = str.length % 4 === 0 ? "" : "=".repeat(4 - (str.length % 4));
    const b64 = String(str || "").replace(/-/g, "+").replace(/_/g, "/") + pad;
    return decodeURIComponent(escape(atob(b64)));
  }

  function b64uEncodeBytes(buf) {
    const bytes = buf instanceof Uint8Array ? buf : new Uint8Array(buf);
    let bin = "";
    for (let i = 0; i < bytes.length; i++) bin += String.fromCharCode(bytes[i]);
    return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
  }

  function b64uDecodeBytes(str) {
    const pad = str.length % 4 === 0 ? "" : "=".repeat(4 - (str.length % 4));
    const b64 = String(str || "").replace(/-/g, "+").replace(/_/g, "/") + pad;
    const bin = atob(b64);
    const out = new Uint8Array(bin.length);
    for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
    return out;
  }

  async function deriveKey(password, salt) {
    const enc = new TextEncoder();
    const base = await crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveKey"]);
    return crypto.subtle.deriveKey(
      { name: "PBKDF2", salt, iterations: PBKDF2_ITERS, hash: "SHA-256" },
      base,
      { name: "AES-GCM", length: 256 },
      false,
      ["encrypt", "decrypt"]
    );
  }

  function compact(pack) {
    return {
      k: "smartdoc-pack",
      t: pack.ticketNo,
      s: pack.shipment,
      g: pack.generated || {},
      c: pack.checkSummary || "",
      rows: pack.checkRows || [],
      r: pack.rules || null,
      b: pack.blCarrier || "generic",
      f: pack.filings || [],
      tl: (pack.timeline || []).slice(0, 12),
      files: (pack.extractFiles || []).map((f) => {
        if (typeof f === "string") return f;
        return { n: f.fileName || f.name || "", o: String(f.ocrText || "").slice(0, 180) };
      }),
      ack: pack.ack || null,
      n: (pack.notes || []).slice(0, 20),
      rv: (pack.revisions || []).slice(0, 20),
      ro: pack.readOnly ? 1 : 0,
    };
  }

  function expand(c) {
    if (!c || (c.k !== "smartdoc-pack" && !c.s && !c.shipment)) throw new Error("不是智单通分享令牌");
    const shipment = c.s || c.shipment || {};
    const generated = c.g || c.generated || {};
    return {
      kind: "smartdoc-pack",
      version: 2,
      ticketNo: c.t || c.ticketNo || shipment.ticketNo || "",
      shipment,
      generated,
      docs: Object.keys(generated),
      checkSummary: c.c || c.checkSummary || "",
      checkRows: c.rows || c.checkRows || [],
      rules: c.r || c.rules || null,
      blCarrier: c.b || c.blCarrier || "generic",
      filings: c.f || c.filings || [],
      timeline: c.tl || c.timeline || [],
      extractFiles: (c.files || c.extractFiles || []).map((f) => (typeof f === "string" ? f : { fileName: f.n || f.fileName || "", ocrText: f.o || f.ocrText || "" })),
      ack: c.ack || null,
      notes: c.n || c.notes || [],
      revisions: c.rv || c.revisions || [],
      readOnly: !!(c.ro || c.readOnly),
      remark: c.ro ? "只读协作载入" : "分享码载入",
    };
  }

  function shortCode(ticketNo) {
    const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let n = Date.now() % 1073741824;
    let out = "";
    for (let i = 0; i < 6; i++) {
      out = alphabet[n % alphabet.length] + out;
      n = Math.floor(n / alphabet.length);
    }
    const prefix = String(ticketNo || "SD").replace(/[^A-Z0-9]/gi, "").slice(-2).toUpperCase() || "SD";
    return prefix + "-" + out;
  }

  function readBook() {
    try { return JSON.parse(localStorage.getItem(BOOK) || "{}"); } catch (e) { return {}; }
  }

  function writeBook(book) {
    const keys = Object.keys(book);
    if (keys.length > 80) keys.slice(80).forEach((k) => delete book[k]);
    localStorage.setItem(BOOK, JSON.stringify(book));
  }

  function bookEntry(v) {
    if (v && typeof v === "object" && !Array.isArray(v)) {
      return { token: String(v.token || ""), ticketNo: String(v.ticketNo || v.t || "") };
    }
    return { token: String(v || ""), ticketNo: "" };
  }

  function peekTicketFromToken(token) {
    const t = String(token || "");
    if (t.indexOf("SD1.") !== 0) return "";
    try {
      const c = JSON.parse(b64uDecode(t.slice(4)));
      return String(c.t || c.ticketNo || (c.s && c.s.ticketNo) || "");
    } catch (e) {
      return "";
    }
  }

  function inspectSd2(token) {
    const t = String(token || "");
    if (t.indexOf("SD2.") !== 0) return { ok: false, reason: "not-sd2" };
    let raw;
    try {
      raw = b64uDecodeBytes(t.slice(4));
    } catch (err) {
      return { ok: false, reason: "damaged" };
    }
    if (!raw || raw.length < 44) return { ok: false, reason: "damaged" };
    return { ok: true, raw };
  }

  async function enrichBookTickets(password) {
    const pw = String(password || "").trim();
    if (!pw) return { decoded: 0, failed: 0, damaged: 0, wrongPass: 0 };
    const book = readBook();
    let n = 0;
    let damaged = 0;
    let wrongPass = 0;
    const keys = Object.keys(book);
    for (let i = 0; i < keys.length; i++) {
      const code = keys[i];
      const e = bookEntry(book[code]);
      if (e.ticketNo) continue;
      if (e.token.indexOf("SD2.") !== 0) continue;
      const insp = inspectSd2(e.token);
      if (!insp.ok) {
        damaged += 1;
        continue;
      }
      try {
        const pack = await decode(e.token, pw);
        const t = String((pack && pack.ticketNo) || "");
        if (t) {
          book[code] = { token: e.token, ticketNo: t };
          n += 1;
        } else {
          damaged += 1;
        }
      } catch (err) {
        wrongPass += 1;
      }
    }
    if (n) writeBook(book);
    return { decoded: n, failed: damaged + wrongPass, damaged, wrongPass };
  }

  function tokenDamaged(token) {
    const t = String(token || "").trim();
    if (!t) return true;
    if (t.indexOf("SD1.") === 0) {
      try {
        JSON.parse(b64uDecode(t.slice(4)));
        return false;
      } catch (err) {
        return true;
      }
    }
    if (t.indexOf("SD2.") === 0) return !inspectSd2(t).ok;
    return true;
  }

  function listBook() {
    const book = readBook();
    return Object.keys(book).sort().map((code) => {
      const e = bookEntry(book[code]);
      const ticketNo = e.ticketNo || peekTicketFromToken(e.token);
      return {
        code,
        encrypted: e.token.indexOf("SD2.") === 0,
        damaged: tokenDamaged(e.token),
        ticketNo,
      };
    });
  }

  function removeCode(code) {
    const key = String(code || "").trim();
    if (!key) return false;
    const book = readBook();
    if (!Object.prototype.hasOwnProperty.call(book, key)) return false;
    delete book[key];
    writeBook(book);
    return true;
  }

  function clearBook() {
    writeBook({});
    return true;
  }

  function exportBook(opts) {
    opts = opts || {};
    const book = readBook();
    let entries = Object.keys(book).map((code) => {
      const e = bookEntry(book[code]);
      return {
        code,
        token: e.token,
        ticketNo: e.ticketNo || peekTicketFromToken(e.token),
        damaged: tokenDamaged(e.token),
      };
    });
    if (opts.omitDamaged) entries = entries.filter((e) => !e.damaged);
    else if (opts.damagedOnly) entries = entries.filter((e) => e.damaged);
    if (opts.hashOnly) {
      entries = entries.map((e) => {
        const tok = String(e.token || "");
        let h = 2166136261;
        for (let i = 0; i < tok.length; i++) { h ^= tok.charCodeAt(i); h = Math.imul(h, 16777619); }
        return { code: e.code, ticketNo: e.ticketNo, damaged: e.damaged, tokenDigest: ("00000000" + (h >>> 0).toString(16)).slice(-8) + ":" + tok.length };
      });
    }
    const countDamaged = entries.filter((e) => e.damaged).length;
    return {
      kind: "smartdoc-sharebook",
      version: 1,
      at: new Date().toISOString(),
      count: entries.length,
      countDamaged,
      omitDamaged: !!opts.omitDamaged,
      damagedOnly: !!opts.damagedOnly,
      hashOnly: !!opts.hashOnly,
      entries,
    };
  }

  function importBook(obj, mode) {
    if (!obj || typeof obj !== "object") {
      const err = new Error("不是智单通分享簿");
      err.code = "NOT_SHAREBOOK";
      throw err;
    }
    if (obj.hashOnly) {
      const err = new Error("这是令牌摘要（hashOnly），不能导入打开");
      err.code = "HASH_ONLY_BOOK";
      throw err;
    }
    if (obj.kind && obj.kind !== "smartdoc-sharebook") {
      const err = new Error("不是智单通分享簿（需要 kind smartdoc-sharebook）");
      err.code = "NOT_SHAREBOOK";
      throw err;
    }
    const incoming = {};
    if (obj.kind === "smartdoc-sharebook") {
      (obj.entries || []).forEach((e) => {
        if (e && e.code && e.token && String(e.token).indexOf("SD") === 0) {
          incoming[String(e.code)] = { token: String(e.token), ticketNo: String(e.ticketNo || e.t || "") };
        }
      });
      if (obj.book && typeof obj.book === "object") {
        Object.keys(obj.book).forEach((k) => {
          if (obj.book[k]) incoming[k] = bookEntry(obj.book[k]);
        });
      }
    } else {
      Object.keys(obj).forEach((k) => {
        if (k === "kind" || k === "version" || k === "at" || k === "count") return;
        const v = obj[k];
        const e = bookEntry(v);
        if (e.token && (e.token.indexOf("SD1.") === 0 || e.token.indexOf("SD2.") === 0 || /^[A-Z0-9]{2}-[A-Z0-9]{6}$/i.test(k))) {
          incoming[k] = e;
        }
      });
    }
    const n = Object.keys(incoming).length;
    if (!n) {
      const err = new Error("分享簿里没有可打开的短码条目");
      err.code = "EMPTY_BOOK";
      throw err;
    }
    const replace = mode === "replace";
    const cur = replace ? {} : readBook();
    let added = 0;
    let updated = 0;
    Object.keys(incoming).forEach((k) => {
      if (cur[k]) updated += 1;
      else added += 1;
      cur[k] = incoming[k];
    });
    writeBook(cur);
    const damaged = Object.keys(incoming).filter((k) => tokenDamaged(incoming[k].token)).length;
    return { count: n, added, updated, damaged, mode: replace ? "replace" : "merge" };
  }

  function importSummary(r) {
    const rec = r && typeof r === "object" ? r : { count: Number(r) || 0, added: Number(r) || 0, updated: 0, damaged: 0, mode: "merge" };
    const verb = rec.mode === "replace" ? "已覆盖导入" : "已合并导入";
    let msg = verb + " " + (rec.count || 0) + " 条短码";
    if (rec.mode === "merge") msg += "（新增 " + (rec.added || 0) + " · 更新 " + (rec.updated || 0) + "）";
    if (rec.damaged) msg += "，损坏 " + rec.damaged + " 条";
    return msg;
  }

  function lookupBook(raw) {
    const book = readBook();
    if (book[raw]) return bookEntry(book[raw]);
    const up = String(raw || "").toUpperCase();
    if (book[up]) return bookEntry(book[up]);
    const compact = up.replace(/\s+/g, "");
    if (compact && book[compact]) return bookEntry(book[compact]);
    const keys = Object.keys(book);
    for (let i = 0; i < keys.length; i++) {
      const k = String(keys[i]).toUpperCase();
      if (k === up || k === compact) return bookEntry(book[keys[i]]);
    }
    return null;
  }

  function looksShortCode(raw) {
    const compact = String(raw || "").replace(/\s+/g, "").toUpperCase();
    return /^[A-Z0-9]{2}-[A-Z0-9]{6}$/.test(compact);
  }

  function extractToken(input) {
    const raw = String(input || "").trim();
    if (!raw) {
      const err = new Error("请粘贴分享码或令牌");
      err.code = "EMPTY_TOKEN";
      throw err;
    }
    const compact = raw.replace(/\s+/g, "");
    let token = raw;
    const found = lookupBook(raw) || (compact !== raw ? lookupBook(compact) : null);
    if (found) {
      token = String((found && found.token) || "").trim();
      if (tokenDamaged(token)) {
        const err = new Error("短码已在本机簿中，但令牌已损坏，不能打开");
        err.code = "DAMAGED_TOKEN";
        throw err;
      }
    } else if (looksShortCode(raw) && compact.indexOf("SD1.") !== 0 && compact.indexOf("SD2.") !== 0) {
      const err = new Error("短码未登记");
      err.code = "UNKNOWN_SHORT_CODE";
      throw err;
    }
    const hash = raw.match(/#sd=([A-Za-z0-9._\-]+)/);
    if (hash) token = hash[1];
    if (token.indexOf("sd=") === 0) token = token.slice(3);
    return token;
  }

  function isEncrypted(input) {
    try {
      return extractToken(input).indexOf("SD2.") === 0;
    } catch (e) {
      return String(input || "").indexOf("SD2.") >= 0;
    }
  }

  function peek(input) {
    let token = "";
    try { token = extractToken(input); } catch (e) { token = String(input || ""); }
    return {
      token,
      encrypted: token.indexOf("SD2.") === 0,
      version: token.indexOf("SD2.") === 0 ? 2 : 1,
    };
  }

  function shareUrl(token, opts) {
    const origin = location.origin || "";
    let path = location.pathname || "/";
    const encrypted = String(token || "").indexOf("SD2.") === 0;
    const file = (opts && opts.readOnly) || encrypted ? "view.html" : "app.html";
    if (!new RegExp(file + "$", "i").test(path)) {
      path = path.replace(/index\.html$/i, "").replace(/app\.html$/i, "").replace(/view\.html$/i, "");
      if (!path.endsWith("/")) path += "/";
      path += file;
    }
    return token.length < 7000 ? origin + path + "#sd=" + token : "";
  }

  function storeToken(pack, token) {
    const code = shortCode(pack.ticketNo);
    const book = readBook();
    book[code] = { token, ticketNo: String((pack && pack.ticketNo) || "") };
    writeBook(book);
    return code;
  }

  async function encode(pack, opts) {
    opts = opts || {};
    const p = Object.assign({}, pack, { readOnly: !!(opts.readOnly || pack.readOnly) });
    const json = JSON.stringify(compact(p));
    let token;
    if (opts.password) {
      const salt = crypto.getRandomValues(new Uint8Array(16));
      const iv = crypto.getRandomValues(new Uint8Array(12));
      const key = await deriveKey(String(opts.password), salt);
      const cipher = await crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, new TextEncoder().encode(json));
      const packed = new Uint8Array(16 + 12 + cipher.byteLength);
      packed.set(salt, 0);
      packed.set(iv, 16);
      packed.set(new Uint8Array(cipher), 28);
      token = "SD2." + b64uEncodeBytes(packed);
    } else {
      token = "SD1." + b64uEncode(json);
    }
    const code = storeToken(pack, token);
    const url = shareUrl(token, { readOnly: !!(opts.readOnly || token.indexOf("SD2.") === 0) });
    return { code, token, url, bytes: token.length, readOnly: !!opts.readOnly, encrypted: token.indexOf("SD2.") === 0 };
  }

  function decodeSync(input) {
    const token = extractToken(input);
    if (token.indexOf("SD2.") === 0) {
      const err = new Error("NEED_PASSWORD");
      err.code = "NEED_PASSWORD";
      throw err;
    }
    let body = token;
    if (body.indexOf("SD1.") === 0) body = body.slice(4);
    try {
      return expand(JSON.parse(b64uDecode(body)));
    } catch (e) {
      throw new Error("无法解析分享令牌（已过期或复制不完整）");
    }
  }

  async function decode(input, password) {
    const token = extractToken(input);
    if (token.indexOf("SD2.") === 0) {
      if (!password) {
        const err = new Error("NEED_PASSWORD");
        err.code = "NEED_PASSWORD";
        throw err;
      }
      const insp = inspectSd2(token);
      if (!insp.ok) {
        const err = new Error("令牌已损坏");
        err.code = "DAMAGED_TOKEN";
        throw err;
      }
      const raw = insp.raw;
      const salt = raw.slice(0, 16);
      const iv = raw.slice(16, 28);
      const data = raw.slice(28);
      const key = await deriveKey(String(password), salt);
      try {
        const plain = await crypto.subtle.decrypt({ name: "AES-GCM", iv }, key, data);
        return expand(JSON.parse(new TextDecoder().decode(plain)));
      } catch (e) {
        const err = new Error("口令不正确");
        err.code = "WRONG_PASSWORD";
        throw err;
      }
    }
    return decodeSync(input);
  }

  w.SmartShare = { encode, decode, decodeSync, compact, expand, peek, isEncrypted, shortCode, shareUrl, storeToken, readBook, listBook, removeCode, clearBook, exportBook, importBook, importSummary, enrichBookTickets, inspectSd2 };
})(window);
