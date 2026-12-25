(function (w) {
  const CSS_BODY = `
body{font-family:"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;color:#0f172a;padding:8px}
.sheet{border:2px solid #0f172a;padding:18px 20px;max-width:190mm;margin:0 auto;background:#fff}
.sheet-head{display:flex;justify-content:space-between;align-items:flex-start;border-bottom:3px solid #006aff;padding-bottom:10px;margin-bottom:12px}
.mark{width:36px;height:36px;background:#006aff;color:#fff;border-radius:6px;display:flex;align-items:center;justify-content:center;font-weight:800}
.sheet-head h1{font-size:18px;margin:0 0 4px}
.sheet-head p{margin:0;font-size:11px;color:#64748b}
.grid2{display:grid;grid-template-columns:1fr 1fr}
.cell{border:1px solid #cbd5e1;padding:8px 10px;min-height:52px}
.lbl{font-size:10px;color:#64748b;letter-spacing:.04em;margin-bottom:4px}
.val{font-size:13px;font-weight:700;word-break:break-word}
table.cargo{width:100%;border-collapse:collapse;margin-top:10px;font-size:12px}
table.cargo th,table.cargo td{border:1px solid #cbd5e1;padding:7px;text-align:left}
table.cargo th{background:#f1f5f9;font-size:11px}
table.cargo tfoot td{font-weight:700;background:#f8fafc}
.clause{margin-top:12px;font-size:10px;color:#475569;line-height:1.45}
.sign{display:grid;grid-template-columns:1fr 1fr 1fr;gap:16px;margin-top:28px;font-size:11px}
.sign .line{border-top:1px solid #0f172a;margin-top:36px;padding-top:6px}
.badge{display:inline-block;background:#e8f1ff;color:#006aff;font-size:10px;font-weight:700;padding:2px 8px;border-radius:99px}
.sheet-foot{margin:12px auto 0;padding:8px 4px 0;border-top:1px dashed #94a3b8;font-size:9px;color:#64748b;display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;max-width:190mm}
.print-bar{text-align:center;margin:0 0 10px}
.print-bar button{background:#006aff;color:#fff;border:0;border-radius:6px;padding:8px 16px;font-size:13px;cursor:pointer}
@media print{body{padding:0}.no-print{display:none!important} .sheet{border-width:1.5px;max-width:none} *{-webkit-print-color-adjust:exact;print-color-adjust:exact}}
`;

  const PRINT_PAGE = {
    generic: { size: "A4", margin: "12mm" },
    cosco: { size: "A4", margin: "12mm 12mm 12mm 20mm" },
    msc: { size: "A4", margin: "15mm 14mm 18mm 14mm" },
    maersk: { size: "A4", margin: "10mm 16mm 14mm 16mm" },
    oocl: { size: "A4", margin: "12mm 14mm 16mm 14mm" },
    cma: { size: "A4", margin: "14mm 12mm 16mm 18mm" },
    hapag: { size: "A4", margin: "12mm 15mm 14mm 15mm" },
    one: { size: "A4", margin: "11mm 13mm 15mm 13mm" },
    evergreen: { size: "A4", margin: "13mm 12mm 16mm 16mm" },
    wanhai: { size: "A4", margin: "12mm 14mm 15mm 14mm" },
    yangming: { size: "A4", margin: "11mm 15mm 14mm 15mm" },
    zim: { size: "A4", margin: "12mm 13mm 15mm 16mm" },
    hmm: { size: "A4", margin: "14mm 12mm 16mm 14mm" },
    sud: { size: "A4", margin: "13mm 15mm 14mm 13mm" },
    pil: { size: "A4", margin: "12mm 14mm 16mm 14mm" },
    kmtc: { size: "A4", margin: "13mm 12mm 15mm 15mm" },
    sitc: { size: "A4", margin: "11mm 14mm 14mm 16mm" },
    apl: { size: "A4", margin: "13mm 13mm 15mm 17mm" },
    nyk: { size: "A4", margin: "12mm 16mm 14mm 14mm" },
    mol: { size: "A4", margin: "14mm 13mm 16mm 15mm" },
    anl: { size: "A4", margin: "12mm 13mm 16mm 16mm" },
    cnc: { size: "A4", margin: "13mm 14mm 15mm 13mm" },
    ts: { size: "A4", margin: "11mm 15mm 14mm 16mm" },
    smline: { size: "A4", margin: "13mm 12mm 16mm 15mm" },
    interasia: { size: "A4", margin: "12mm 14mm 15mm 16mm" },
    culines: { size: "A4", margin: "14mm 13mm 15mm 14mm" },
    rcl: { size: "A4", margin: "12mm 15mm 14mm 15mm" },
    fesco: { size: "A4", margin: "13mm 13mm 16mm 14mm" },
    zhonggu: { size: "A4", margin: "11mm 14mm 15mm 16mm" },
    matson: { size: "A4", margin: "13mm 15mm 14mm 13mm" },
    sinokor: { size: "A4", margin: "12mm 14mm 16mm 14mm" },
    heunga: { size: "A4", margin: "14mm 12mm 15mm 16mm" },
    antong: { size: "A4", margin: "12mm 13mm 16mm 15mm" },
    jinjiang: { size: "A4", margin: "13mm 14mm 15mm 13mm" },
    sinotrans: { size: "A4", margin: "14mm 15mm 14mm 12mm" },
    xpress: { size: "A4", margin: "12mm 14mm 15mm 16mm" },
    unifeeder: { size: "A4", margin: "13mm 12mm 16mm 14mm" },
    puhai: { size: "A4", margin: "11mm 15mm 14mm 15mm" },
    goldstar: { size: "A4", margin: "13mm 14mm 15mm 16mm" },
    irisl: { size: "A4", margin: "12mm 13mm 16mm 15mm" },
    namsung: { size: "A4", margin: "14mm 15mm 14mm 13mm" },
    acl: { size: "A4", margin: "12mm 14mm 16mm 15mm" },
    grimaldi: { size: "A4", margin: "13mm 15mm 14mm 14mm" },
    arkas: { size: "A4", margin: "11mm 13mm 15mm 16mm" },
    emirates: { size: "A4", margin: "13mm 12mm 16mm 15mm" },
    wec: { size: "A4", margin: "12mm 15mm 14mm 16mm" },
    niledutch: { size: "A4", margin: "14mm 13mm 15mm 14mm" },
    sealand: { size: "A4", margin: "12mm 16mm 15mm 13mm" },
    uasc: { size: "A4", margin: "13mm 14mm 16mm 12mm" },
    cship: { size: "A4", margin: "14mm 12mm 15mm 16mm" },
    safmarine: { size: "A4", margin: "12mm 13mm 16mm 15mm" },
    ponl: { size: "A4", margin: "13mm 16mm 14mm 12mm" },
    mcc: { size: "A4", margin: "14mm 15mm 15mm 13mm" },
    turkon: { size: "A4", margin: "12mm 14mm 16mm 14mm" },
    seago: { size: "A4", margin: "13mm 15mm 14mm 13mm" },
    marfret: { size: "A4", margin: "14mm 13mm 15mm 15mm" },
    seaboard: { size: "A4", margin: "12mm 15mm 16mm 13mm" },
    alligator: { size: "A4", margin: "13mm 14mm 15mm 14mm" },
    safetrans: { size: "A4", margin: "14mm 16mm 14mm 12mm" },
    asyad: { size: "A4", margin: "12mm 16mm 15mm 13mm" },
    kline: { size: "A4", margin: "13mm 12mm 16mm 14mm" },
    samudera: { size: "A4", margin: "14mm 15mm 14mm 13mm" },
  };

  function cssFor(carrierId) {
    const p = PRINT_PAGE[carrierId] || PRINT_PAGE.generic;
    return `@page{size:${p.size};margin:${p.margin}}\n` + CSS_BODY;
  }

  const CSS = cssFor("generic");

  function e(s) {
    return String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function cell(label, value) {
    return `<div class="cell"><div class="lbl">${label}</div><div class="val">${e(value) || "—"}</div></div>`;
  }

  function marksOf(s) {
    return String((s && s.marks) || "").trim();
  }

  function marksHtml(s) {
    return e(marksOf(s)).replace(/\n/g, "<br>");
  }

  function containersOf(s) {
    if (w.SmartDoc && w.SmartDoc.normalizeContainers) return w.SmartDoc.normalizeContainers(s);
    if (s && s.containerNo) return [{ containerNo: s.containerNo, sealNo: s.sealNo || "", tareWeight: s.tareWeight || "" }];
    return [];
  }

  function cnText(s) {
    const list = containersOf(s);
    if (!list.length) return ((s.containerNo || "") + (s.sealNo ? " / " + s.sealNo : "")).trim();
    return list.map((c) => c.containerNo + (c.sealNo ? " / " + c.sealNo : "")).join("; ");
  }

  function parseMoney(v) {
    const m = String(v || "").replace(/,/g, "").match(/([\d.]+)/);
    return m ? parseFloat(m[1]) : 0;
  }

  function moneyLabel(n, cur) {
    if (!n && n !== 0) return "";
    const c = String(cur || "").trim();
    const amt = (Math.round(n * 100) / 100).toFixed(2);
    return c ? (c + " " + amt) : amt;
  }

  function lineAmount(l, s) {
    const cur = String((s && s.currency) || "").trim();
    if (l && String(l.amount || "").trim()) return String(l.amount).trim();
    const qty = parseKg(l && l.packages);
    const price = parseMoney(l && l.unitPrice);
    if (qty && price) return moneyLabel(qty * price, cur);
    return "";
  }

  function invoiceOf(s) {
    const currency = String((s && s.currency) || "").trim();
    const incoterms = String((s && s.incoterms) || "").trim();
    const ls = cargoLines(s).map((l) => {
      const amount = lineAmount(l, s);
      return Object.assign({}, l, { unitPrice: l.unitPrice || "", amount: amount });
    });
    let subtotal = 0;
    ls.forEach((l) => { subtotal += parseMoney(l.amount); });
    const taxRate = parseMoney(s && s.taxRate);
    const discount = parseMoney(s && s.discount);
    const tax = Math.round(subtotal * (taxRate / 100) * 100) / 100;
    const total = Math.round((Math.max(0, subtotal - discount) + tax) * 100) / 100;
    return {
      currency,
      incoterms,
      lines: ls,
      subtotal,
      discount,
      taxRate,
      tax,
      total,
      subtotalLabel: subtotal ? moneyLabel(subtotal, currency) : "",
      discountLabel: discount ? moneyLabel(discount, currency) : "",
      taxLabel: tax ? moneyLabel(tax, currency) : "",
      totalLabel: (total || subtotal) ? moneyLabel(total, currency) : "",
      invoiceNo: String((s && s.invoiceNo) || "").trim(),
      invoiceDate: String((s && s.invoiceDate) || "").trim(),
    };
  }

  function insuranceOf(s) {
    const cover = String((s && s.coverClause) || "").trim();
    const insurer = String((s && s.insurer) || "").trim();
    const inv = invoiceOf(s);
    const written = String((s && s.insuredValue) || "").trim();
    const amount = written;
    const rateWritten = String((s && s.premiumRate) || "").trim();
    const premiumWritten = String((s && s.premium) || "").trim();
    const rate = parseMoney(rateWritten);
    const insuredNum = parseMoney(amount);
    let premium = premiumWritten;
    let fromRate = false;
    if (!premiumWritten && rate && insuredNum) {
      premium = moneyLabel(Math.round(insuredNum * (rate / 100) * 100) / 100, inv.currency);
      fromRate = true;
    }
    const rateLabel = rateWritten ? (/%/.test(rateWritten) ? rateWritten : rateWritten + "%") : "";
    return {
      cover,
      insurer,
      amount,
      fromInvoice: false,
      policyNo: String((s && s.ipPolicyNo) || "").trim(),
      currency: inv.currency,
      premiumRate: rateWritten,
      rateLabel,
      premium,
      fromRate,
      assured: String((s && s.assured) || "").trim(),
      claimPlace: String((s && s.claimPlace) || "").trim(),
    };
  }

  function originCountryOf(s) {
    return String((s && s.originCountry) || "").trim();
  }

  function originCriterionOf(s) {
    return String((s && s.originCriterion) || "").trim();
  }

  function coCertOf(s) {
    return String((s && s.coCertNo) || "").trim();
  }

  function coIssuerOf(s) {
    return String((s && s.coIssuer) || "").trim();
  }

  function dgOf(s) {
    const imo = String((s && s.imoClass) || "").trim();
    const rawUn = String((s && s.unNumber) || "").trim().toUpperCase().replace(/\s+/g, "");
    const un = rawUn ? (rawUn.indexOf("UN") === 0 ? rawUn : "UN" + rawUn.replace(/^UN/, "")) : "";
    const pg = String((s && s.packingGroup) || "").trim().toUpperCase();
    const has = !!(imo || un);
    const bits = [];
    if (imo) bits.push("IMO Class " + imo);
    if (un) bits.push(un);
    if (pg) bits.push("Packing Group " + pg);
    const clause = has
      ? ("DANGEROUS GOODS: " + bits.join(" / ") + ". Shipper's DG declaration to be attached. 危险品条款由档案 IMO / UN 写入，未填则不生成。")
      : "";
    return { imoClass: imo, unNumber: un, packingGroup: pg, has: has, clause: clause };
  }

  function dgdOf(s) {
    const dg = dgOf(s);
    return {
      dgdNo: String((s && s.dgdNo) || "").trim(),
      psn: String((s && s.description) || "").trim(),
      imoClass: dg.imoClass,
      unNumber: dg.unNumber,
      packingGroup: dg.packingGroup,
      has: dg.has,
      flash: String((s && s.dgFlashPoint) || "").trim(),
      contact: String((s && s.dgContact) || "").trim(),
      tech: String((s && s.dgTechName) || "").trim(),
      emsn: String((s && s.dgdEmsn) || "").trim(),
    };
  }

  function soOf(s) {
    return {
      soNo: String((s && s.soNo) || "").trim(),
      cyClosing: String((s && s.soCyClosing) || "").trim(),
      siCutoff: String((s && s.soSiCutoff) || "").trim(),
      pier: String((s && s.soPier) || "").trim(),
    };
  }

  function siOf(s) {
    return {
      siNo: String((s && s.siNo) || "").trim(),
      cutoff: String((s && s.soSiCutoff) || "").trim(),
      remarks: String((s && s.siRemarks) || "").trim(),
      vgmCutoff: String((s && s.siVgmCutoff) || "").trim(),
    };
  }

  function drOf(s) {
    return {
      drNo: "DR" + String((s && s.ticketNo) || "").replace(/^SH/, ""),
      receivedAt: String((s && s.drReceivedAt) || "").trim(),
      clerk: String((s && s.drClerk) || "").trim(),
      pier: String((s && s.soPier) || "").trim(),
      plate: String((s && s.drPlate) || "").trim(),
    };
  }

  function poaOf(s) {
    return {
      poaNo: String((s && s.poaNo) || "").trim(),
      principal: String((s && s.shipper) || "").trim(),
      broker: String((s && s.poaBroker) || "").trim(),
      scope: String((s && s.poaScope) || "").trim(),
      validThru: String((s && s.poaValidThru) || "").trim(),
      customsNo: String((s && s.poaCustomsNo) || "").trim(),
      phone: String((s && s.poaPhone) || "").trim(),
    };
  }

  function fumOf(s) {
    return {
      fumNo: "FUM" + String((s && s.ticketNo) || "").replace(/^SH/, ""),
      certNo: String((s && s.fumCertNo) || "").trim(),
      method: String((s && s.fumMethod) || "").trim(),
      fumigator: String((s && s.fumigator) || "").trim(),
      treatedAt: String((s && s.fumDate) || "").trim(),
      chemical: String((s && s.fumChemical) || "").trim(),
      dosage: String((s && s.fumDosage) || "").trim(),
    };
  }

  function phyOf(s) {
    return {
      phyNo: "PHY" + String((s && s.ticketNo) || "").replace(/^SH/, ""),
      certNo: String((s && s.phyCertNo) || "").trim(),
      issuer: String((s && s.phyIssuer) || "").trim(),
      place: String((s && s.phyPlace) || "").trim(),
      inspectedAt: String((s && s.phyDate) || "").trim(),
      addDecl: String((s && s.phyAddDecl) || "").trim(),
      dest: String((s && s.phyDest) || "").trim(),
      treatment: String((s && s.phyTreatment) || "").trim(),
    };
  }

  function traOf(s, opts) {
    const carrierId = (opts && opts.carrier) || (s && s.blCarrier) || "generic";
    const c = CARRIERS[carrierId] || CARRIERS.generic;
    const blNo = (c.scac || "SHSE") + String((s && s.ticketNo) || "").replace(/^SH/, "");
    return {
      traNo: "TRA" + String((s && s.ticketNo) || "").replace(/^SH/, ""),
      blNo,
      carrierName: c.name,
      applicant: String((s && s.shipper) || "").trim(),
      office: String((s && s.traOffice) || "").trim(),
      reason: String((s && s.traReason) || "").trim(),
      requestedAt: String((s && s.traRequestedAt) || "").trim(),
      phone: String((s && s.traPhone) || "").trim(),
    };
  }
  function mfOf(s, opts) {
    const carrierId = (opts && opts.carrier) || (s && s.blCarrier) || "generic";
    const c = CARRIERS[carrierId] || CARRIERS.generic;
    return {
      mfNo: "MF" + String((s && s.ticketNo) || "").replace(/^SH/, ""),
      carrierName: c.name,
      place: String((s && s.mfPlace) || "").trim(),
      remarks: String((s && s.mfRemarks) || "").trim(),
      declarant: String((s && s.mfDeclarant) || "").trim(),
    };
  }

  function hcOf(s) {
    return {
      hcNo: "HC" + String((s && s.ticketNo) || "").replace(/^SH/, ""),
      certNo: String((s && s.hcCertNo) || "").trim(),
      issuer: String((s && s.hcIssuer) || "").trim(),
      place: String((s && s.hcPlace) || "").trim(),
      issuedAt: String((s && s.hcDate) || "").trim(),
      labNo: String((s && s.hcLabNo) || "").trim(),
      purpose: String((s && s.hcPurpose) || "").trim(),
      inspector: String((s && s.hcInspector) || "").trim(),
    };
  }

  function relOf(s) {
    return {
      relNo: "REL" + String((s && s.ticketNo) || "").replace(/^SH/, ""),
      customs: String((s && s.relCustoms) || "").trim(),
      declarant: String((s && s.relDeclarant) || "").trim(),
      releasedAt: String((s && s.relDate) || "").trim(),
      remark: String((s && s.relRemark) || "").trim(),
      writeOff: String((s && s.relWriteOff) || "").trim(),
      channel: String((s && s.relChannel) || "").trim(),
    };
  }

  function nclOf(s) {
    return {
      nclNo: "NCL" + String((s && s.ticketNo) || "").replace(/^SH/, ""),
      bookNo: String((s && s.nclBookNo) || "").trim(),
      site: String((s && s.nclSite) || "").trim(),
      flag: String((s && s.nclFlag) || "").trim(),
      remark: String((s && s.nclRemark) || "").trim(),
      contract: String((s && s.nclContract) || "").trim(),
    };
  }

  function trtOf(s) {
    return {
      trtNo: "TRT" + String((s && s.ticketNo) || "").replace(/^SH/, ""),
      method: String((s && s.trtMethod) || "").trim(),
      chemical: String((s && s.trtChemical) || "").trim(),
      place: String((s && s.trtPlace) || "").trim(),
      treatedAt: String((s && s.trtDate) || "").trim(),
      facility: String((s && s.trtFacility) || "").trim(),
      duration: String((s && s.trtDuration) || "").trim(),
    };
  }

  function wpmOf(s) {
    return {
      wpmNo: "WPM" + String((s && s.ticketNo) || "").replace(/^SH/, ""),
      statement: String((s && s.wpmDecl) || "").trim(),
      mark: String((s && s.wpmMark) || "").trim(),
      issuer: String((s && s.wpmIssuer) || "").trim(),
      issuedAt: String((s && s.wpmDate) || "").trim(),
      type: String((s && s.wpmType) || "").trim(),
      qty: String((s && s.wpmQty) || "").trim(),
    };
  }

  function trnOf(s) {
    return {
      trnNo: "TRN" + String((s && s.ticketNo) || "").replace(/^SH/, ""),
      sealNo: String((s && s.trnSealNo) || "").trim(),
      port: String((s && s.trnPort) || "").trim(),
      entry: String((s && s.trnEntry) || "").trim(),
      dest: String((s && s.trnDest) || "").trim(),
      remark: String((s && s.trnRemark) || "").trim(),
      vehicle: String((s && s.trnVehicle) || "").trim(),
      carrier: String((s && s.trnCarrier) || "").trim(),
    };
  }

  function feOf(s) {
    return {
      feNo: "FE" + String((s && s.ticketNo) || "").replace(/^SH/, ""),
      certNo: String((s && s.feCertNo) || "").trim(),
      issuer: String((s && s.feIssuer) || "").trim(),
      criterion: String((s && s.feCriterion) || "").trim(),
      importer: String((s && s.feImporter) || "").trim(),
      producer: String((s && s.feProducer) || "").trim(),
    };
  }

  function iqcOf(s) {
    return {
      iqcNo: "IQC" + String((s && s.ticketNo) || "").replace(/^SH/, ""),
      certNo: String((s && s.iqcCertNo) || "").trim(),
      issuer: String((s && s.iqcIssuer) || "").trim(),
      place: String((s && s.iqcPlace) || "").trim(),
      issuedAt: String((s && s.iqcDate) || "").trim(),
      labNo: String((s && s.iqcLabNo) || "").trim(),
      purpose: String((s && s.iqcPurpose) || "").trim(),
      result: String((s && s.iqcResult) || "").trim(),
    };
  }

  function iqpOf(s) {
    return {
      iqpNo: String((s && s.iqpNo) || "").trim(),
      principal: String((s && s.shipper) || "").trim(),
      broker: String((s && s.iqpBroker) || "").trim(),
      scope: String((s && s.iqpScope) || "").trim(),
      validThru: String((s && s.iqpValidThru) || "").trim(),
      regNo: String((s && s.iqpRegNo) || "").trim(),
      officer: String((s && s.iqpOfficer) || "").trim(),
      phone: String((s && s.iqpPhone) || "").trim(),
      email: String((s && s.iqpEmail) || "").trim(),
    };
  }

  function cpcOf(s) {
    return {
      cpcNo: "CPC" + String((s && s.ticketNo) || "").replace(/^SH/, ""),
      packer: String((s && s.cpcPacker) || "").trim(),
      packedAt: String((s && s.cpcPackedAt) || "").trim(),
      place: String((s && s.cpcPlace) || "").trim(),
      declaration: String((s && s.cpcDecl) || "").trim(),
      phone: String((s && s.cpcPhone) || "").trim(),
    };
  }

  function cargoLines(s) {
    const ls = (w.SmartDoc && w.SmartDoc.normalizeLines(s)) || [];
    if (ls.length) return ls;
    return [{
      hsCode: s.hsCode,
      description: s.description,
      packages: s.packages,
      grossWeight: s.grossWeight,
      netWeight: s.netWeight,
      volume: s.volume,
    }];
  }

  function parseKg(v) {
    const m = String(v || "").replace(/,/g, "").match(/([\d.]+)/);
    return m ? parseFloat(m[1]) : 0;
  }

  function vgmList(s) {
    const list = containersOf(s);
    const headerCargo = parseKg(s.grossWeight);
    const n = list.length || 1;
    const rows = (list.length ? list : [{ containerNo: s.containerNo, sealNo: s.sealNo, tareWeight: s.tareWeight }]).map((c) => {
      const cargo = parseKg(c.grossWeight) || (headerCargo / n);
      const tareWritten = parseKg(c.tareWeight) || parseKg(s.tareWeight);
      const tare = tareWritten || 0;
      const vgm = tareWritten ? Math.round((cargo + tare) * 100) / 100 : 0;
      return {
        containerNo: c.containerNo || "",
        sealNo: c.sealNo || "",
        type: c.type || "",
        cargo,
        tare,
        vgm,
        cargoLabel: cargo ? cargo.toFixed(0) + " KGS" : (s.grossWeight || "—"),
        tareLabel: tareWritten ? tare.toFixed(0) + " KGS" : "—",
        label: tareWritten && cargo ? vgm.toFixed(0) + " KGS" : (cargo ? cargo.toFixed(0) + " KGS" : "—"),
      };
    });
    return rows;
  }

  function vgmOf(s) {
    const list = vgmList(s);
    const cargo = list.reduce((a, r) => a + (r.cargo || 0), 0);
    const tare = list.reduce((a, r) => a + (r.tare || 0), 0);
    const vgm = Math.round((cargo + tare) * 100) / 100;
    return {
      cargo,
      tare,
      vgm,
      list,
      label: tare && cargo ? vgm.toFixed(0) + " KGS" : (cargo ? cargo.toFixed(0) + " KGS" : "—"),
      tareLabel: tare ? tare.toFixed(0) + " KGS" : "—",
      cargoLabel: cargo ? cargo.toFixed(0) + " KGS" : (s.grossWeight || "—"),
      method: String((s && s.vgmMethod) || "").trim(),
    };
  }

  function etaOf(s) {
    return String((s && s.eta) || "").trim();
  }


  function fmtWhen(v) {
    if (!v) return "—";
    const d = new Date(v);
    if (isNaN(d.getTime())) return String(v);
    return d.toISOString().slice(0, 16).replace("T", " ");
  }

  function cargoTableHtml(s, kind) {
    const ls = cargoLines(s);
    if (kind === "export") {
      const body = ls.map((l) => `<tr><td>${e(l.hsCode)}</td><td>${e(l.description)}</td><td>${e(l.packages)}</td><td>${e(l.grossWeight)}</td><td>${e(l.volume)}</td></tr>`).join("");
      return `<table class="cargo"><thead><tr><th>商品编号 (HS)</th><th>商品名称及规格型号</th><th>件数</th><th>毛重</th><th>体积</th></tr></thead><tbody>${body}</tbody></table>`;
    }
    if (kind === "ams") {
      const body = ls.map((l) => `<tr><td>${e(l.hsCode)}</td><td>${e(l.description)}</td><td>${e(l.packages)}</td><td>${e(l.grossWeight)}</td></tr>`).join("");
      return `<table class="cargo"><thead><tr><th>HTS</th><th>Cargo Description</th><th>Quantity</th><th>Gross Weight</th></tr></thead><tbody>${body}</tbody></table>`;
    }
    if (kind === "co") {
      const oc = originCriterionOf(s) || "—";
      const mk = marksHtml(s);
      const body = ls.map((l, i) => `<tr><td>${i === 0 ? mk : ""}</td><td>${e(l.description)}</td><td>${e(l.hsCode)}</td><td>${e(l.packages)}</td><td>${e(l.grossWeight)}</td><td>${e(oc)}</td></tr>`).join("");
      return `<table class="cargo"><thead><tr><th>Marks</th><th>Description of Goods</th><th>HS</th><th>Pkgs</th><th>G.W.</th><th>Origin Criterion</th></tr></thead><tbody>${body}</tbody></table>`;
    }
    if (kind === "pl" || kind === "ci") {
      const inv = invoiceOf(s);
      let pkgs = 0, gw = 0, vol = 0, nw = 0, nwFilled = 0;
      const mk = marksHtml(s);
      const showNw = kind === "pl";
      const body = inv.lines.map((l, i) => {
        pkgs += parseKg(l.packages);
        gw += parseKg(l.grossWeight);
        vol += parseKg(l.volume);
        const lineNw = parseKg(l.netWeight);
        if (lineNw) {
          nw += lineNw;
          nwFilled += 1;
        }
        if (showNw) {
          return `<tr><td>${i === 0 ? mk : ""}</td><td>${e(l.description)}</td><td>${e(l.hsCode)}</td><td>${e(l.packages)}</td><td>${e(l.grossWeight)}</td><td>${e(l.netWeight || "")}</td><td>${e(l.volume)}</td><td>${e(l.unitPrice)}</td><td>${e(l.amount)}</td></tr>`;
        }
        return `<tr><td>${i === 0 ? mk : ""}</td><td>${e(l.description)}</td><td>${e(l.hsCode)}</td><td>${e(l.packages)}</td><td>${e(l.grossWeight)}</td><td>${e(l.volume)}</td><td>${e(l.unitPrice)}</td><td>${e(l.amount)}</td></tr>`;
      }).join("");
      const money = inv.subtotalLabel || inv.totalLabel || "—";
      if (showNw) {
        const foot = `<tfoot><tr><td colspan="3">TOTAL</td><td>${pkgs || "—"}</td><td>${gw ? gw + " KGS" : "—"}</td><td>${nwFilled ? nw + " KGS" : "—"}</td><td>${vol ? vol.toFixed(2) + " CBM" : "—"}</td><td></td><td>${e(money)}</td></tr></tfoot></table>`;
        return `<table class="cargo"><thead><tr><th>Marks</th><th>Description of Goods</th><th>HS</th><th>Pkgs</th><th>G.W.</th><th>N.W.</th><th>Meas.</th><th>Unit Price</th><th>Amount</th></tr></thead><tbody>${body}</tbody>
        ${foot}`;
      }
      let foot = `<tfoot><tr><td colspan="3">TOTAL</td><td>${pkgs || "—"}</td><td>${gw ? gw + " KGS" : "—"}</td><td>${vol ? vol.toFixed(2) + " CBM" : "—"}</td><td></td><td>${e(money)}</td></tr>`;
      if (kind === "ci" && (inv.discount || inv.tax)) {
        if (inv.discount) foot += `<tr><td colspan="7">Discount</td><td>- ${e(inv.discountLabel)}</td></tr>`;
        if (inv.tax) foot += `<tr><td colspan="7">Tax ${e(String(inv.taxRate))}%</td><td>${e(inv.taxLabel)}</td></tr>`;
        foot += `<tr><td colspan="7">Grand Total</td><td>${e(inv.totalLabel || "—")}</td></tr>`;
      }
      foot += `</tfoot></table>`;
      return `<table class="cargo"><thead><tr><th>Marks</th><th>Description of Goods</th><th>HS</th><th>Pkgs</th><th>G.W.</th><th>Meas.</th><th>Unit Price</th><th>Amount</th></tr></thead><tbody>${body}</tbody>
        ${foot}`;
    }
    const mk = marksHtml(s);
    const body = ls.map((l, i) => `<tr><td>${i === 0 ? mk : ""}</td><td>${e(l.packages)}</td><td>${e(l.description)}<br>HS ${e(l.hsCode)}</td><td>${e(l.grossWeight)}</td><td>${e(l.volume)}</td></tr>`).join("");
    return `<table class="cargo"><thead><tr><th>Marks</th><th>No. of Pkgs</th><th>Description of Goods / HS</th><th>Gross Weight</th><th>Measurement</th></tr></thead><tbody>${body}</tbody></table>`;
  }

  const CARRIERS = {
    generic: { id: "generic", name: "通用套版", scac: "SDTU", mark: "智", color: "#006aff", title: "OCEAN BILL OF LADING (DRAFT)", legal: "Shipped on board in apparent good order. Freight as arranged. SmartDoc homologous draft — not a signed original B/L." },
    cosco: { id: "cosco", name: "COSCO SHIPPING", scac: "COSU", mark: "中", color: "#c41e3a", title: "COSCO SHIPPING BILL OF LADING", legal: "COSCO SHIPPING Lines Co., Ltd. Combined Transport B/L (draft). Terms of carriage as per COSCO bill of lading. This copy is generated from a SmartDoc archive for checking only." },
    msc: { id: "msc", name: "MSC", scac: "MSCU", mark: "M", color: "#003366", title: "MEDITERRANEAN SHIPPING COMPANY B/L", legal: "Mediterranean Shipping Company S.A. Bill of Lading (non-negotiable draft). Particulars furnished by the shipper. Not valid for negotiation until signed by the carrier." },
    maersk: { id: "maersk", name: "MAERSK", scac: "MAEU", mark: "★", color: "#42b0d5", title: "MAERSK LINE BILL OF LADING", legal: "Maersk A/S transport document (draft). Contract of carriage subject to Maersk Bill of Lading terms. For document check and pre-alert only." },
    oocl: { id: "oocl", name: "OOCL", scac: "OOLU", mark: "O", color: "#c8102e", title: "OOCL BILL OF LADING", legal: "Orient Overseas Container Line (draft). Particulars furnished by the merchant. This copy is generated from a SmartDoc archive for checking only." },
    cma: { id: "cma", name: "CMA CGM", scac: "CMAU", mark: "C", color: "#003da5", title: "CMA CGM BILL OF LADING", legal: "CMA CGM S.A. Bill of Lading (non-negotiable draft). Particulars furnished by the merchant. This copy is generated from a SmartDoc archive for checking only." },
    hapag: { id: "hapag", name: "HAPAG-LLOYD", scac: "HLCU", mark: "H", color: "#ff6600", title: "HAPAG-LLOYD BILL OF LADING", legal: "Hapag-Lloyd AG Bill of Lading (draft). Contract of carriage subject to Hapag-Lloyd bill of lading terms. For document check and pre-alert only." },
    one: { id: "one", name: "ONE", scac: "ONEY", mark: "1", color: "#e6007e", title: "OCEAN NETWORK EXPRESS B/L", legal: "Ocean Network Express Pte. Ltd. Bill of Lading (draft). Particulars furnished by the shipper. Not valid for negotiation until signed by the carrier." },
    evergreen: { id: "evergreen", name: "EVERGREEN", scac: "EGLV", mark: "E", color: "#006633", title: "EVERGREEN LINE BILL OF LADING", legal: "Evergreen Line Bill of Lading (draft). Particulars furnished by the merchant. This copy is generated from a SmartDoc archive for checking only." },
    wanhai: { id: "wanhai", name: "WAN HAI", scac: "WHLC", mark: "W", color: "#e87722", title: "WAN HAI LINES BILL OF LADING", legal: "Wan Hai Lines Ltd. Bill of Lading (draft). Contract of carriage subject to Wan Hai bill of lading terms. For document check and pre-alert only." },
    yangming: { id: "yangming", name: "YANG MING", scac: "YMLU", mark: "Y", color: "#9e1b32", title: "YANG MING MARINE TRANSPORT B/L", legal: "Yang Ming Marine Transport Corporation Bill of Lading (draft). Particulars furnished by the shipper. Not valid for negotiation until signed by the carrier." },
    zim: { id: "zim", name: "ZIM", scac: "ZIMU", mark: "Z", color: "#003087", title: "ZIM INTEGRATED SHIPPING B/L", legal: "ZIM Integrated Shipping Services Ltd. Bill of Lading (draft). Particulars furnished by the merchant. This copy is generated from a SmartDoc archive for checking only." },
    hmm: { id: "hmm", name: "HMM", scac: "HDMU", mark: "韩", color: "#00a0e9", title: "HMM BILL OF LADING", legal: "HMM Company Limited Bill of Lading (draft). Contract of carriage subject to HMM bill of lading terms. For document check and pre-alert only." },
    sud: { id: "sud", name: "HAMBURG SÜD", scac: "SUDU", mark: "S", color: "#e30613", title: "HAMBURG SÜD BILL OF LADING", legal: "Hamburg Südamerikanische Dampfschifffahrts-Gesellschaft Bill of Lading (draft). Particulars furnished by the shipper. Not valid for negotiation until signed by the carrier." },
    pil: { id: "pil", name: "PIL", scac: "PILU", mark: "P", color: "#c8102e", title: "PACIFIC INTERNATIONAL LINES B/L", legal: "Pacific International Lines (Pte) Ltd Bill of Lading (draft). Particulars furnished by the merchant. This copy is generated from a SmartDoc archive for checking only." },
    kmtc: { id: "kmtc", name: "KMTC", scac: "KMTU", mark: "K", color: "#003da5", title: "KMTC BILL OF LADING", legal: "Korea Marine Transport Co., Ltd. Bill of Lading (draft). Contract of carriage subject to KMTC bill of lading terms. For document check and pre-alert only." },
    sitc: { id: "sitc", name: "SITC", scac: "SITU", mark: "海", color: "#00857c", title: "SITC BILL OF LADING", legal: "SITC International Holdings Co., Ltd. Bill of Lading (draft). Particulars furnished by the shipper. Not valid for negotiation until signed by the carrier." },
    apl: { id: "apl", name: "APL", scac: "APLU", mark: "A", color: "#0055a5", title: "APL BILL OF LADING", legal: "American President Lines / CMA CGM Group Bill of Lading (draft). Particulars furnished by the merchant. This copy is generated from a SmartDoc archive for checking only." },
    nyk: { id: "nyk", name: "NYK", scac: "NYKS", mark: "日", color: "#1a365d", title: "NYK LINE BILL OF LADING", legal: "Nippon Yusen Kabushiki Kaisha Bill of Lading (draft). Contract of carriage subject to NYK bill of lading terms. For document check and pre-alert only." },
    mol: { id: "mol", name: "MOL", scac: "MOLU", mark: "商", color: "#00205b", title: "MITSUI O.S.K. LINES B/L", legal: "Mitsui O.S.K. Lines, Ltd. Bill of Lading (draft). Particulars furnished by the shipper. Not valid for negotiation until signed by the carrier." },
    anl: { id: "anl", name: "ANL", scac: "ANLU", mark: "N", color: "#007377", title: "ANL BILL OF LADING", legal: "ANL Container Line / CMA CGM Group Bill of Lading (draft). Particulars furnished by the merchant. This copy is generated from a SmartDoc archive for checking only." },
    cnc: { id: "cnc", name: "CNC", scac: "CNCU", mark: "南", color: "#0f4c81", title: "CNC LINE BILL OF LADING", legal: "Cheng Lie Navigation Co., Ltd. Bill of Lading (draft). Contract of carriage subject to CNC bill of lading terms. For document check and pre-alert only." },
    ts: { id: "ts", name: "TS LINES", scac: "TSLU", mark: "T", color: "#8b1e3f", title: "TS LINES BILL OF LADING", legal: "T.S. Lines Ltd. Bill of Lading (draft). Particulars furnished by the shipper. Not valid for negotiation until signed by the carrier." },
    smline: { id: "smline", name: "SM LINE", scac: "SMLU", mark: "SM", color: "#003087", title: "SM LINE BILL OF LADING", legal: "SM Line Corporation Bill of Lading (draft). Particulars furnished by the merchant. This copy is generated from a SmartDoc archive for checking only." },
    interasia: { id: "interasia", name: "INTERASIA", scac: "IALU", mark: "I", color: "#0b5cab", title: "INTERASIA LINES BILL OF LADING", legal: "Interasia Lines Singapore Pte. Ltd. Bill of Lading (draft). Contract of carriage subject to Interasia bill of lading terms. For document check and pre-alert only." },
    culines: { id: "culines", name: "CULINES", scac: "CULU", mark: "CU", color: "#b42318", title: "CULINES BILL OF LADING", legal: "China United Lines Ltd. Bill of Lading (draft). Particulars furnished by the shipper. Not valid for negotiation until signed by the carrier." },
    rcl: { id: "rcl", name: "RCL", scac: "RCLU", mark: "R", color: "#003d7a", title: "REGIONAL CONTAINER LINES B/L", legal: "Regional Container Lines Public Company Limited Bill of Lading (draft). Particulars furnished by the merchant. This copy is generated from a SmartDoc archive for checking only." },
    fesco: { id: "fesco", name: "FESCO", scac: "FESU", mark: "F", color: "#1d4ed8", title: "FESCO BILL OF LADING", legal: "FESCO Integrated Transport Bill of Lading (draft). Contract of carriage subject to FESCO bill of lading terms. For document check and pre-alert only." },
    zhonggu: { id: "zhonggu", name: "ZHONGGU", scac: "ZGLU", mark: "谷", color: "#0d7377", title: "ZHONGGU LOGISTICS B/L", legal: "Zhonggu Logistics / 中谷海运 Bill of Lading (draft). Particulars furnished by the shipper. Not valid for negotiation until signed by the carrier." },
    matson: { id: "matson", name: "MATSON", scac: "MATU", mark: "M", color: "#c8102e", title: "MATSON BILL OF LADING", legal: "Matson Navigation Company Bill of Lading (draft). Particulars furnished by the merchant. This copy is generated from a SmartDoc archive for checking only." },
    sinokor: { id: "sinokor", name: "SINOKOR", scac: "SKLU", mark: "SK", color: "#0033a0", title: "SINOKOR MERCHANT MARINE B/L", legal: "Sinokor Merchant Marine Co., Ltd. Bill of Lading (draft). Contract of carriage subject to Sinokor bill of lading terms. For document check and pre-alert only." },
    heunga: { id: "heunga", name: "HEUNG-A", scac: "HALU", mark: "兴", color: "#0b3d91", title: "HEUNG-A SHIPPING B/L", legal: "Heung-A Shipping Co., Ltd. Bill of Lading (draft). Particulars furnished by the shipper. Not valid for negotiation until signed by the carrier." },
    antong: { id: "antong", name: "ANTONG", scac: "ATHU", mark: "安", color: "#e31c23", title: "ANTONG LOGISTICS B/L", legal: "Quanzhou Antong Logistics / 安通物流 Bill of Lading (draft). Particulars furnished by the merchant. This copy is generated from a SmartDoc archive for checking only." },
    jinjiang: { id: "jinjiang", name: "JINJIANG", scac: "JZCU", mark: "锦", color: "#003b70", title: "SHANGHAI JINJIANG SHIPPING B/L", legal: "Shanghai Jinjiang Shipping Co., Ltd. / 锦江航运 Bill of Lading (draft). Contract of carriage subject to Jinjiang bill of lading terms. For document check and pre-alert only." },
    sinotrans: { id: "sinotrans", name: "SINOTRANS", scac: "SNLU", mark: "外", color: "#0054a6", title: "SINOTRANS CONTAINER LINES B/L", legal: "Sinotrans Container Lines / 中外运 Bill of Lading (draft). Particulars furnished by the shipper. Not valid for negotiation until signed by the carrier." },
    xpress: { id: "xpress", name: "X-PRESS FEEDERS", scac: "XPSU", mark: "X", color: "#00a3a1", title: "X-PRESS FEEDERS BILL OF LADING", legal: "X-Press Feeders Bill of Lading (draft). Particulars furnished by the merchant. This copy is generated from a SmartDoc archive for checking only." },
    unifeeder: { id: "unifeeder", name: "UNIFEEDER", scac: "UESU", mark: "U", color: "#f58220", title: "UNIFEEDER BILL OF LADING", legal: "Unifeeder A/S Bill of Lading (draft). Contract of carriage subject to Unifeeder bill of lading terms. For document check and pre-alert only." },
    puhai: { id: "puhai", name: "PUHAI", scac: "PHSU", mark: "浦", color: "#0a4d8c", title: "SHANGHAI PUHAI SHIPPING B/L", legal: "Shanghai Puhai Shipping Co., Ltd. / 浦海航运 Bill of Lading (draft). Particulars furnished by the shipper. Not valid for negotiation until signed by the carrier." },
    goldstar: { id: "goldstar", name: "GOLD STAR", scac: "GSLU", mark: "G", color: "#c9a227", title: "GOLD STAR LINE BILL OF LADING", legal: "Gold Star Line Ltd. Bill of Lading (draft). Particulars furnished by the merchant. This copy is generated from a SmartDoc archive for checking only." },
    irisl: { id: "irisl", name: "IRISL", scac: "IRSU", mark: "IR", color: "#006633", title: "IRISL BILL OF LADING", legal: "Islamic Republic of Iran Shipping Lines Bill of Lading (draft). Contract of carriage subject to IRISL bill of lading terms. For document check and pre-alert only." },
    namsung: { id: "namsung", name: "NAM SUNG", scac: "NSLU", mark: "NS", color: "#1e4d8c", title: "NAM SUNG SHIPPING B/L", legal: "Nam Sung Shipping Co., Ltd. Bill of Lading (draft). Particulars furnished by the shipper. Not valid for negotiation until signed by the carrier." },
    acl: { id: "acl", name: "ACL", scac: "ACLU", mark: "A", color: "#003087", title: "ATLANTIC CONTAINER LINE B/L", legal: "Atlantic Container Line Bill of Lading (draft). Particulars furnished by the merchant. This copy is generated from a SmartDoc archive for checking only." },
    grimaldi: { id: "grimaldi", name: "GRIMALDI", scac: "GRIU", mark: "G", color: "#0b3d2e", title: "GRIMALDI LINES BILL OF LADING", legal: "Grimaldi Group Bill of Lading (draft). Contract of carriage subject to Grimaldi bill of lading terms. For document check and pre-alert only." },
    arkas: { id: "arkas", name: "ARKAS", scac: "ARKU", mark: "AR", color: "#c8102e", title: "ARKAS LINE BILL OF LADING", legal: "Arkas Line Bill of Lading (draft). Particulars furnished by the shipper. Not valid for negotiation until signed by the carrier." },
    emirates: { id: "emirates", name: "EMIRATES", scac: "ESLU", mark: "E", color: "#8b1538", title: "EMIRATES SHIPPING LINE B/L", legal: "Emirates Shipping Line Bill of Lading (draft). Particulars furnished by the merchant. This copy is generated from a SmartDoc archive for checking only." },
    wec: { id: "wec", name: "WEC LINES", scac: "WECU", mark: "W", color: "#0055a5", title: "WEC LINES BILL OF LADING", legal: "WEC Lines Bill of Lading (draft). Contract of carriage subject to WEC bill of lading terms. For document check and pre-alert only." },
    niledutch: { id: "niledutch", name: "NILE DUTCH", scac: "NIDU", mark: "ND", color: "#e87722", title: "NILE DUTCH AFRICA LINE B/L", legal: "Nile Dutch Africa Line Bill of Lading (draft). Particulars furnished by the shipper. Not valid for negotiation until signed by the carrier." },
    sealand: { id: "sealand", name: "SEALAND", scac: "SEAU", mark: "S", color: "#ae1c28", title: "SEALAND BILL OF LADING", legal: "Maersk Sealand / Sealand Bill of Lading (draft). Particulars furnished by the merchant. This copy is generated from a SmartDoc archive for checking only." },
    uasc: { id: "uasc", name: "UASC", scac: "UASU", mark: "UA", color: "#6b2d8b", title: "UASC BILL OF LADING", legal: "United Arab Shipping Company Bill of Lading (draft). Contract of carriage subject to UASC bill of lading terms. For document check and pre-alert only." },
    cship: { id: "cship", name: "CHINA SHIPPING", scac: "CCLU", mark: "中", color: "#e4002b", title: "CHINA SHIPPING CONTAINER LINES B/L", legal: "China Shipping Container Lines / 中海集运 Bill of Lading (draft). Particulars furnished by the shipper. Not valid for negotiation until signed by the carrier." },
    safmarine: { id: "safmarine", name: "SAFMARINE", scac: "SAFU", mark: "SF", color: "#0033a0", title: "SAFMARINE BILL OF LADING", legal: "Safmarine / Maersk Safmarine Bill of Lading (draft). Particulars furnished by the merchant. This copy is generated from a SmartDoc archive for checking only." },
    ponl: { id: "ponl", name: "P&O NEDLLOYD", scac: "PONU", mark: "PO", color: "#0b3d91", title: "P&O NEDLLOYD BILL OF LADING", legal: "P&O Nedlloyd Bill of Lading (draft). Contract of carriage subject to P&O Nedlloyd bill of lading terms. For document check and pre-alert only." },
    mcc: { id: "mcc", name: "MCC TRANSPORT", scac: "MCCU", mark: "MC", color: "#42b4e6", title: "MCC TRANSPORT BILL OF LADING", legal: "MCC Transport Singapore / Maersk MCC Bill of Lading (draft). Particulars furnished by the shipper. Not valid for negotiation until signed by the carrier." },
    turkon: { id: "turkon", name: "TURKON", scac: "TRKU", mark: "TK", color: "#c8102e", title: "TURKON LINE BILL OF LADING", legal: "Turkon Container Transportation & Shipping Bill of Lading (draft). Particulars furnished by the merchant. This copy is generated from a SmartDoc archive for checking only." },
    seago: { id: "seago", name: "SEAGO LINE", scac: "SEJU", mark: "SG", color: "#003366", title: "SEAGO LINE BILL OF LADING", legal: "Seago Line / Maersk Seago Bill of Lading (draft). Contract of carriage subject to Seago Line bill of lading terms. For document check and pre-alert only." },
    marfret: { id: "marfret", name: "MARFRET", scac: "MFTU", mark: "MF", color: "#003399", title: "MARFRET BILL OF LADING", legal: "Marfret Compagnie Maritime Bill of Lading (draft). Particulars furnished by the shipper. Not valid for negotiation until signed by the carrier." },
    seaboard: { id: "seaboard", name: "SEABOARD MARINE", scac: "SBMU", mark: "SB", color: "#0033a0", title: "SEABOARD MARINE BILL OF LADING", legal: "Seaboard Marine Ltd. Bill of Lading (draft). Particulars furnished by the merchant. This copy is generated from a SmartDoc archive for checking only." },
    alligator: { id: "alligator", name: "ALLIGATOR", scac: "ASLU", mark: "AG", color: "#1b5e20", title: "ALLIGATOR SHIPPING BILL OF LADING", legal: "Alligator Shipping Container Line LLC Bill of Lading (draft). Contract of carriage subject to Alligator bill of lading terms. For document check and pre-alert only. ASLU is the BIC owner code; some trackers also list ASLU as Asyad Line SCAC." },
    safetrans: { id: "safetrans", name: "SAFETRANS", scac: "SFTU", mark: "ST", color: "#0d47a1", title: "SAFETRANS LINE BILL OF LADING", legal: "Safetrans Line Bill of Lading (draft). Particulars furnished by the shipper. Not valid for negotiation until signed by the carrier." },
    asyad: { id: "asyad", name: "ASYAD LINE", scac: "ONLU", mark: "AY", color: "#0a6e6b", title: "ASYAD LINE BILL OF LADING", legal: "Asyad Line Company S.A.O.C. Bill of Lading (draft). Particulars furnished by the merchant. This copy is generated from a SmartDoc archive for checking only. ONLU is the BIC owner code for Asyad Line; Asyad SCAC ASLU is kept on Alligator in this app." },
    kline: { id: "kline", name: "K LINE", scac: "KKFU", mark: "K", color: "#e60012", title: "K LINE BILL OF LADING", legal: "Kawasaki Kisen Kaisha / K Line Bill of Lading (draft). Contract of carriage subject to K Line bill of lading terms. For document check and pre-alert only. KKFU is the BIC owner code; some trackers map KKFU boxes to ONE. KKTU remains KMTC in this app." },
    samudera: { id: "samudera", name: "SAMUDERA", scac: "SIKU", mark: "SA", color: "#003399", title: "SAMUDERA BILL OF LADING", legal: "Samudera Shipping Line Ltd Bill of Lading (draft). Particulars furnished by the shipper. Not valid for negotiation until signed by the carrier." },
  };

  const OWNER_CARRIER = {
    COSU: "cosco", CBHU: "cosco", CSNU: "cosco", CSLU: "cosco", CSGU: "cosco",
    MSCU: "msc", MEDU: "msc", MSDU: "msc", MSMU: "msc", MSNU: "msc", GTIU: "msc", MSBU: "msc", MSPU: "msc", MSYU: "msc", MSGU: "msc", MSVU: "msc", MADU: "msc", MSZU: "msc",
    MAEU: "maersk", MSKU: "maersk", MRKU: "maersk", MWHU: "maersk", MSWU: "maersk", MRSU: "maersk", MSFU: "maersk", MSAU: "maersk", MNBU: "maersk", MCAU: "maersk", MIEU: "maersk", APMU: "maersk", MCRU: "maersk", MHHU: "maersk", MCHU: "maersk", MRFU: "maersk", MMAU: "maersk", MALU: "maersk", LOTU: "maersk", CADU: "maersk", COZU: "maersk", MVIU: "maersk", MWCU: "maersk", MWMU: "maersk", TORU: "maersk", OCLU: "maersk", POCU: "maersk", FAAU: "maersk", FRLU: "maersk", KNLU: "maersk", SCMU: "maersk", KHJU: "maersk", KHLU: "maersk", ENAU: "maersk", MCIU: "maersk",
    OOCU: "oocl", OOLU: "oocl",
    CMAU: "cma", CGMU: "cma", ECMU: "cma", CXDU: "cma", MMCU: "cma",
    HLCU: "hapag", HLBU: "hapag", HLXU: "hapag", FANU: "hapag", HAMU: "hapag", MOMU: "hapag", CASU: "hapag", CMUU: "hapag", CPSU: "hapag",
    ONEU: "one", ONEY: "one",
    EGLV: "evergreen", EMCU: "evergreen", EISU: "evergreen", EITU: "evergreen", EGSU: "evergreen", EGHU: "evergreen",
    WHLU: "wanhai", WHLC: "wanhai",
    YMLU: "yangming", YMMU: "yangming",
    ZIMU: "zim", ZCSU: "zim",
    HMMU: "hmm", HDMU: "hmm",
    SUDU: "sud", SANU: "sud",
    PCLU: "pil", PILU: "pil",
    KKTU: "kmtc", KMTU: "kmtc",
    SITU: "sitc", SITC: "sitc",
    APLU: "apl", APHU: "apl",
    NYKU: "nyk", NYKS: "nyk",
    MOLU: "mol",
    ANLU: "anl", ANNU: "anl",
    CNCU: "cnc",
    TSLU: "ts", TSTU: "ts",
    SMLU: "smline",
    IALU: "interasia",
    CULU: "culines",
    RCLU: "rcl",
    FESU: "fesco",
    ZGLU: "zhonggu",
    MATU: "matson",
    SKLU: "sinokor",
    HALU: "heunga",
    ATHU: "antong",
    JZCU: "jinjiang",
    SNLU: "sinotrans",
    XPSU: "xpress",
    UESU: "unifeeder",
    PHSU: "puhai",
    GSLU: "goldstar",
    IRSU: "irisl",
    NSLU: "namsung",
    ACLU: "acl",
    GRIU: "grimaldi",
    ARKU: "arkas",
    ESLU: "emirates",
    WECU: "wec",
    NIDU: "niledutch",
    SEAU: "sealand",
    UASU: "uasc",
    UACU: "uasc",
    CCLU: "cship",
    SAFU: "safmarine",
    PONU: "ponl",
    MCCU: "mcc",
    TRKU: "turkon",
    SEJU: "seago",
    MFTU: "marfret",
    SBMU: "seaboard",
    ASLU: "alligator",
    SFTU: "safetrans",
    ONLU: "asyad",
    GOSU: "goldstar",
    KKFU: "kline",
    SIKU: "samudera",
  };

  function ownerCode(containerNo) {
    return String(containerNo || "").toUpperCase().replace(/[\s-]/g, "").replace(/0/g, "O").slice(0, 4);
  }

  function carrierFromOwner(containerNo) {
    const owner = ownerCode(containerNo);
    if (!/^[A-Z]{4}$/.test(owner)) return "";
    return OWNER_CARRIER[owner] || "";
  }

  function head(title, sub, ticket, carrier) {
    const c = CARRIERS[carrier] || CARRIERS.generic;
    return `<div class="sheet-head" style="border-color:${c.color}">
      <div style="display:flex;gap:10px;align-items:center">
        <div class="mark" style="background:${c.color}">${c.mark}</div>
        <div><h1>${e(title)}</h1><p>${e(sub)}</p></div>
      </div>
      <div style="text-align:right"><span class="badge" style="background:${c.color}22;color:${c.color}">${e(c.name)} · SCAC ${e(c.scac)}</span><p style="margin-top:6px">票号 ${e(ticket)}</p></div>
    </div>`;
  }

  function buildBl(s, carrierId) {
    const c = CARRIERS[carrierId] || CARRIERS.generic;
    const blNo = (c.scac || "SHSE") + String(s.ticketNo || "").replace(/^SH/, "");
    const dg = dgOf(s);
    return `<div class="sheet" style="border-color:${c.color}">
      ${head(c.title, "非可转让草稿 · " + c.name + " 套版 · A4 " + (PRINT_PAGE[c.id] || PRINT_PAGE.generic).margin, s.ticketNo, c.id)}
      <div class="grid2">
        ${cell("B/L No.", blNo)}${cell("Booking / Ticket", s.ticketNo)}
        ${cell("Shipper / Exporter", s.shipper)}${cell("Consignee", s.consignee)}
        ${cell("Notify Party", s.notifyParty)}${cell("Place of Receipt / POL", s.pol)}
        ${cell("Port of Discharge / POD", s.pod)}${cell("Container / Seal", cnText(s))}
        ${cell("Vessel / Voyage", (s.vessel || "") + " / " + (s.voyage || ""))}${cell("ETD", s.etd)}
      </div>
      ${cargoTableHtml(s, "bl")}
      <p class="clause">${e(c.legal)}</p>
      ${dg.clause ? `<p class="clause" style="font-weight:700;color:#9a3412">${e(dg.clause)}</p>` : ""}
      <div class="sign"><div><div class="line">Shipper</div></div><div><div class="line">${e(c.name)} / Agent</div></div><div><div class="line">Date / Place</div></div></div>
    </div>`;
  }

  function buildPl(s) {
    return `<div class="sheet">
      ${head("PACKING LIST / 装箱单", "Homologous packing list · 与提单货描同源", s.ticketNo)}
      <div class="grid2">
        ${cell("Invoice No.", String((s && s.invoiceNo) || "").trim() || "—")}${cell("Date", s.invoiceDate ? fmtWhen(s.invoiceDate) : "—")}
        ${cell("Shipper", s.shipper)}${cell("Consignee", s.consignee)}
        ${cell("POL → POD", (s.pol || "") + " → " + (s.pod || ""))}${cell("Container / Seal", cnText(s))}
        ${cell("Vessel / Voyage", (s.vessel || "") + " / " + (s.voyage || ""))}${cell("Marks & Nos.", marksOf(s))}
        ${cell("Gross Weight", s.grossWeight || "—")}${cell("Net Weight", s.netWeight || "—")}
        ${cell("Packed by", String((s && s.plPacker) || "").trim() || "—")}
      </div>
      ${cargoTableHtml(s, "pl")}
      <p class="clause">本装箱单由智单通按货物档案货描明细同源生成，件数 / 毛重 / 体积与提单、报关草稿一致。净重未填不编造、不以毛重充当（${s.netWeight ? "净重已填" : "净重空白"}）。发票号与发票日期未填不编造、不以票号或当天日期充当。装箱人未填不编造、不以发货人充当。非正式签章件。</p>
      <div class="sign"><div><div class="line">Shipper</div></div><div><div class="line">${e(String((s && s.plPacker) || "").trim() || "Packed by")}</div></div><div><div class="line">Date</div></div></div>
    </div>`;
  }

  function buildVgm(s) {
    const v = vgmOf(s);
    const extra = (v.list && v.list.length > 1)
      ? `<table class="cargo"><thead><tr><th>Container</th><th>Seal</th><th>Cargo GW</th><th>Tare</th><th>VGM</th></tr></thead><tbody>${
        v.list.map((r) => `<tr><td>${e(r.containerNo)}</td><td>${e(r.sealNo)}</td><td>${e(r.cargoLabel)}</td><td>${e(r.tareLabel)}</td><td>${e(r.label)}</td></tr>`).join("")
      }</tbody></table>`
      : cargoTableHtml(s, "ams");
    return `<div class="sheet">
      ${head("VERIFIED GROSS MASS (VGM)", "SOLAS VI/2 · 货重 + 箱皮" + (v.list && v.list.length > 1 ? " · " + v.list.length + " 柜" : ""), s.ticketNo)}
      <div class="grid2">
        ${cell("Booking / B/L Ref.", s.ticketNo)}${cell("Shipper (responsible party)", s.shipper)}
        ${cell("Container / Seal", cnText(s))}${cell("Boxes", String((v.list && v.list.length) || 1))}
        ${cell("Vessel / Voyage", (s.vessel || "") + " / " + (s.voyage || ""))}${cell("POL", s.pol)}
        ${cell("Cargo Gross Weight", v.cargoLabel)}${cell("Container Tare", v.tareLabel)}
        ${cell("Verified Gross Mass", v.label)}${cell("Weighing Method", v.method || "—")}
      </div>
      ${extra}
      <p class="clause">SOLAS 要求装船前申报 VGM。皮重未填不编造、不以 3800 KGS 充当（${v.tare ? "皮重已填" : "皮重空白"}）。多柜时未填分柜货重则按总货重均分。称重方法未填不编造、不以 Method 2 充当（${v.method ? "方法已填" : "方法空白"}）。出单前请按箱门铭牌核对。本单为作业草稿，不替代称重证明。</p>
      <div class="sign"><div><div class="line">Authorized signatory</div></div><div><div class="line">Weighing location</div></div><div><div class="line">Date / Time</div></div></div>
    </div>`;
  }

  function buildCi(s) {
    const inv = invoiceOf(s);
    const invNo = inv.invoiceNo;
    const invDate = inv.invoiceDate;
    return `<div class="sheet">
      ${head("COMMERCIAL INVOICE / 商业发票", "Homologous invoice · 单价×件数 = 金额", s.ticketNo)}
      <div class="grid2">
        ${cell("Invoice No.", invNo || "—")}${cell("Date", invDate ? fmtWhen(invDate) : "—")}
        ${cell("Seller / Shipper", s.shipper)}${cell("Buyer / Consignee", s.consignee)}
        ${cell("POL → POD", (s.pol || "") + " → " + (s.pod || ""))}${cell("Container / Seal", cnText(s))}
        ${cell("Incoterms", inv.incoterms || "—")}${cell("Currency", inv.currency || "—")}
        ${cell("Tax rate", inv.taxRate ? (inv.taxRate + "%") : "—")}${cell("Discount", inv.discountLabel || "—")}
        ${cell("Marks & Nos.", marksOf(s))}${cell("Invoice Total", inv.totalLabel || "—")}
      </div>
      ${cargoTableHtml(s, "ci")}
      <p class="clause">本商业发票由智单通按货物档案同源生成。行金额 = 单价 × 件数；合计 = 小计 − 折扣 + 税率%。未填税率 / 折扣则不加。发票号与发票日期未填不编造、不以票号或当天日期充当。成交条款与币种未填不编造、不默认 FOB 或 USD（${inv.incoterms ? "条款已填" : "条款空白"}；${inv.currency ? "币种已填" : "币种空白"}）。非正式税务发票。</p>
      <div class="sign"><div><div class="line">Seller</div></div><div><div class="line">Buyer</div></div><div><div class="line">Date</div></div></div>
    </div>`;
  }

  function buildBk(s, carrierId) {
    const c = CARRIERS[carrierId] || CARRIERS.generic;
    const bkNo = String((s && s.bkNo) || "").trim();
    return `<div class="sheet" style="border-color:${c.color}">
      ${head("BOOKING CONFIRMATION / 订舱确认书", "Homologous booking · 舱位以船司配载为准", s.ticketNo, c.id)}
      <div class="grid2">
        ${cell("Booking No.", bkNo || "—")}${cell("Ticket / Ref.", s.ticketNo)}
        ${cell("Carrier / SCAC", c.name + " / " + c.scac)}${cell("Shipper", s.shipper)}
        ${cell("Consignee", s.consignee)}${cell("Notify Party", s.notifyParty)}
        ${cell("Place of Receipt / POL", s.pol)}${cell("Port of Discharge / POD", s.pod)}
        ${cell("Vessel / Voyage", (s.vessel || "") + " / " + (s.voyage || ""))}${cell("ETD", fmtWhen(s.etd))}
        ${cell("Container / Seal", cnText(s))}${cell("Packages / Weight", (s.packages || "") + " / " + (s.grossWeight || ""))}
      </div>
      ${cargoTableHtml(s, "bl")}
      <p class="clause">This booking confirmation is generated from the SmartDoc cargo archive. Space is subject to carrier allocation. Empty booking no. is not invented from ticket. Not a bill of lading. 本确认书与提单草稿同源，非正式订舱合同；订舱确认号未填不编造、不以票号充当。</p>
      <div class="sign"><div><div class="line">Shipper</div></div><div><div class="line">${e(c.name)} Booking desk</div></div><div><div class="line">Date</div></div></div>
    </div>`;
  }

  function buildAn(s) {
    const eta = etaOf(s);
    const blNo = String(s.ticketNo || "").replace("SH", "SHSE");
    return `<div class="sheet">
      ${head("ARRIVAL NOTICE / 到货通知", "Pre-alert · ETA = ETD + 14d unless specified", s.ticketNo)}
      <div class="grid2">
        ${cell("B/L No.", blNo)}${cell("Ticket", s.ticketNo)}
        ${cell("Consignee", s.consignee)}${cell("Notify Party", s.notifyParty)}
        ${cell("Vessel / Voyage", (s.vessel || "") + " / " + (s.voyage || ""))}${cell("POL → POD", (s.pol || "") + " → " + (s.pod || ""))}
        ${cell("ETD", fmtWhen(s.etd))}${cell("ETA", fmtWhen(eta))}
        ${cell("Container / Seal", cnText(s))}${cell("Packages / Weight", (s.packages || "") + " / " + (s.grossWeight || ""))}
      </div>
      ${cargoTableHtml(s, "bl")}
      <p class="clause">Please arrange customs clearance and pickup against original B/L or telex release. Free time and demurrage are as per carrier tariff. ETA is shown only when written. Empty ETA is not invented as ETD+14. 本通知由智单通按档案预告，ETA 未填不编造、不以开船日后 14 天充当。</p>
      <div class="sign"><div><div class="line">Agent</div></div><div><div class="line">Consignee acknowledgement</div></div><div><div class="line">Date</div></div></div>
    </div>`;
  }

  function hdrSafe(v) {
    return String(v || "").replace(/[\r\n]+/g, " ").trim();
  }

  function anEml(s) {
    s = s || {};
    const eta = etaOf(s);
    const blNo = String(s.ticketNo || "").replace("SH", "SHSE");
    const to = hdrSafe(s.notifyParty && s.notifyParty !== "SAME AS CONSIGNEE" ? s.notifyParty : (s.consignee || ""));
    const from = hdrSafe(s.shipper || "");
    const subject = "Arrival Notice " + (s.ticketNo || "") + " / " + blNo;
    const lines = [
      "ARRIVAL NOTICE / 到货通知",
      "Ticket: " + (s.ticketNo || ""),
      "B/L No.: " + blNo,
      "Consignee: " + (s.consignee || ""),
      "Notify: " + (s.notifyParty || ""),
      "Vessel / Voyage: " + (s.vessel || "") + " / " + (s.voyage || ""),
      "POL -> POD: " + (s.pol || "") + " -> " + (s.pod || ""),
      "ETD: " + fmtWhen(s.etd),
      "ETA: " + fmtWhen(eta),
      "Container / Seal: " + cnText(s),
      "Packages / Weight: " + (s.packages || "") + " / " + (s.grossWeight || ""),
      "",
      "Please arrange customs clearance and pickup against original B/L or telex release.",
      "Generated by SmartDoc. Open locally in your mail client (no server).",
    ];
    const raw = [
      "From: " + from,
      "To: " + to,
      "Subject: " + hdrSafe(subject),
      "Date: " + new Date().toUTCString(),
      "MIME-Version: 1.0",
      "Content-Type: text/plain; charset=UTF-8",
      "Content-Transfer-Encoding: 8bit",
      "X-Unsent: 1",
      "",
      lines.join("\r\n"),
    ].join("\r\n");
    return { filename: "AN_" + (s.ticketNo || "notice") + ".eml", raw: raw, subject: subject };
  }

  function buildIp(s) {
    const ins = insuranceOf(s);
    const blNo = String(s.ticketNo || "").replace("SH", "SHSE");
    return `<div class="sheet">
      ${head("MARINE CARGO INSURANCE POLICY / 货物运输保险单", "Homologous I/P · 保额默认发票合计 · 险别默认可改", s.ticketNo)}
      <div class="grid2">
        ${cell("Policy No.", ins.policyNo || "—")}${cell("Ticket", s.ticketNo)}
        ${cell("Assured", ins.assured || "—")}${cell("Insurer", ins.insurer || "—")}
        ${cell("Vessel / Voyage", (s.vessel || "") + " / " + (s.voyage || ""))}${cell("Voyage", (s.pol || "") + " → " + (s.pod || ""))}
        ${cell("Amount insured", ins.amount || "—")}${cell("Premium / Rate", (ins.premium || "—") + " / " + (ins.rateLabel || "—"))}
        ${cell("Conditions / Cover", ins.cover)}${cell("Claims payable at", ins.claimPlace || "—")}
        ${cell("Marks & Nos.", marksOf(s))}${cell("Container / Seal", cnText(s))}
        ${cell("Currency", ins.currency || "—")}${cell("Invoice / B/L Ref.", (String((s && s.invoiceNo) || "").trim() || "—") + " / " + blNo)}
      </div>
      ${cargoTableHtml(s, "bl")}
      <p class="clause">This draft policy is generated from the SmartDoc cargo archive. Amount insured is shown only when written (${ins.amount ? "insured as written" : "insured blank"}). Empty insured amount is not invented from the invoice total. Cover is shown only when written (${ins.cover ? "cover as written" : "cover blank"}). Empty cover is not invented as ICC (A). Policy no. is shown only when written (${ins.policyNo ? "policy as written" : "policy blank"}). Empty policy no. is not invented from ticket. Premium is computed from rate × insured amount only when both are filled (${ins.fromRate ? "from rate" : (ins.premium ? "as written" : "blank")}). Empty premium / rate / assured / claims payable at is not invented (${ins.assured ? "assured as written" : "assured blank"}; ${ins.claimPlace ? "claim place as written" : "claim place blank"}). Not a signed underwriting document. 本保险单草稿非正式保险公司签章件，保额、险别、保单号、保费、费率、被保险人与赔付地未填不编造，不以发票合计、ICC (A) 或票号充当。</p>
      <div class="sign"><div><div class="line">${e(ins.assured || "Assured")}</div></div><div><div class="line">${e(ins.insurer || "Insurer / Underwriter")}</div></div><div><div class="line">${e(ins.claimPlace || "Date / Place")}</div></div></div>
    </div>`;
  }

  function doOf(s) {
    return {
      validity: String((s && s.doValidThru) || "").trim(),
      terminal: String((s && s.doTerminal) || "").trim(),
      pickupAt: String((s && s.doPickupAt) || "").trim(),
    };
  }

  function eirOf(s) {
    const head = String((s && s.containerType) || "").trim();
    const first = containersOf(s)[0];
    const size = head || String((first && first.type) || "").trim();
    return {
      eirNo: String((s && s.eirNo) || "").trim(),
      gateAt: String((s && s.eirGateAt) || "").trim(),
      trucker: String((s && s.eirTrucker) || "").trim(),
      damage: String((s && s.eirDamage) || "").trim(),
      size,
    };
  }

  function debitOf(s) {
    const inv = invoiceOf(s);
    const ocean = String((s && s.oceanFreight) || "").trim();
    const local = String((s && s.localCharges) || "").trim();
    const demurrage = String((s && s.demurrage) || "").trim();
    const detention = String((s && s.detention) || "").trim();
    const bits = [
      ["ocean", ocean],
      ["local", local],
      ["demurrage", demurrage],
      ["detention", detention],
    ];
    let total = 0;
    let has = false;
    bits.forEach((pair) => {
      const n = parseMoney(pair[1]);
      if (n) { total += n; has = true; }
    });
    return {
      debitNo: String((s && s.debitNo) || "").trim(),
      billTo: String((s && s.shipper) || "").trim(),
      currency: inv.currency,
      ocean,
      local,
      demurrage,
      detention,
      oceanLabel: ocean || "",
      localLabel: local || "",
      totalLabel: has ? moneyLabel(Math.round(total * 100) / 100, inv.currency) : "",
      invoiceRef: String((s && s.invoiceNo) || "").trim(),
    };
  }

  function tlxOf(s, opts) {
    const carrierId = (opts && opts.carrier) || (s && s.blCarrier) || "generic";
    const c = CARRIERS[carrierId] || CARRIERS.generic;
    const blNo = (c.scac || "SHSE") + String((s && s.ticketNo) || "").replace(/^SH/, "");
    return {
      blNo,
      carrierName: c.name,
      scac: c.scac,
      requester: String((s && s.shipper) || "").trim(),
      releaseParty: String((s && s.consignee) || "").trim(),
      originals: String((s && s.blOriginals) || "").trim(),
      reason: String((s && s.telexReason) || "").trim(),
    };
  }

  function buildTlx(s, opts) {
    const t = tlxOf(s, opts);
    return `<div class="sheet">
      ${head("LETTER OF INDEMNITY FOR TELEX RELEASE / 电放保函", "Homologous TLX · 草稿非正式签章件", s.ticketNo)}
      <div class="grid2">
        ${cell("To / Carrier", t.carrierName)}${cell("B/L No.", t.blNo)}
        ${cell("From / Shipper", s.shipper)}${cell("Release to / Consignee", s.consignee)}
        ${cell("Vessel / Voyage", (s.vessel || "") + " / " + (s.voyage || ""))}${cell("POL → POD", (s.pol || "") + " → " + (s.pod || ""))}
        ${cell("Container / Seal", cnText(s))}${cell("Marks & Nos.", marksOf(s))}
        ${cell("Notify Party", s.notifyParty)}${cell("Ticket / Booking", s.ticketNo)}
        ${cell("No. of original B/L", t.originals || "—")}${cell("Telex reason", t.reason || "—")}
      </div>
      ${cargoTableHtml(s, "bl")}
      <p class="clause">We, the undersigned shipper, request telex / express release of the above cargo against this letter of indemnity, without presentation of original bills of lading, in favour of the consignee named herein. Number of original B/L and telex reason are shown only when written (${t.originals ? "originals as written" : "originals blank"}; ${t.reason ? "reason as written" : "reason blank"}). This is a SmartDoc homologous draft and is not a signed indemnity. No guarantee amount or extra warranty is invented. 本电放保函由智单通按货物档案同源生成，非正式签章件，正本份数与电放原因未填不编造，不另编造担保金额。</p>
      <div class="sign"><div><div class="line">Shipper</div></div><div><div class="line">${e(t.carrierName)} / Agent</div></div><div><div class="line">Date / Place</div></div></div>
    </div>`;
  }

  function buildDo(s, carrierId) {
    const c = CARRIERS[carrierId] || CARRIERS.generic;
    const no = (c.scac || "SHSE") + String(s.ticketNo || "").replace(/^SH/, "");
    const dg = dgOf(s);
    const d = doOf(s);
    return `<div class="sheet" style="border-color:${c.color}">
      ${head(c.name + " DELIVERY ORDER / 提货单", "Homologous D/O · 目的港提货草稿 · " + c.name + " 套版 · A4 " + (PRINT_PAGE[c.id] || PRINT_PAGE.generic).margin, s.ticketNo, c.id)}
      <div class="grid2">
        ${cell("D/O No.", no)}${cell("B/L / Waybill No.", no)}
        ${cell("Release to / Consignee", s.consignee)}${cell("Notify Party", s.notifyParty)}
        ${cell("Shipper", s.shipper)}${cell("Place of delivery / POD", s.pod)}
        ${cell("POL", s.pol)}${cell("Container / Seal", cnText(s))}
        ${cell("Vessel / Voyage", (s.vessel || "") + " / " + (s.voyage || ""))}${cell("ETA", etaOf(s))}
        ${cell("Marks & Nos.", marksOf(s))}${cell("Ticket / Booking", s.ticketNo)}
        ${cell("Valid through", d.validity || "—")}${cell("Terminal / CY", d.terminal || "—")}
        ${cell("Pickup time", d.pickupAt || "—")}
      </div>
      ${cargoTableHtml(s, "bl")}
      <p class="clause">Please deliver the above cargo to the named consignee at the place of delivery shown. This delivery order is a SmartDoc homologous draft generated from the cargo archive and is not a signed original. Present original B/L or telex release as required by the carrier. Place of delivery is the POD from the archive. Validity, terminal and pickup time are shown only when written (${d.validity ? "validity as written" : "validity blank"}; ${d.terminal ? "terminal as written" : "terminal blank"}; ${d.pickupAt ? "pickup as written" : "pickup blank"}). Empty pickup time is not invented from ETA or ETD. 本提货单由智单通按货物档案同源生成，非正式签章件，提货地取档案目的港，有效期、码头与提货时间未填不编造，不以 ETA 或 ETD 充当提货时间。</p>
      ${dg.clause ? `<p class="clause" style="font-weight:700;color:#9a3412">${e(dg.clause)}</p>` : ""}
      <div class="sign"><div><div class="line">Consignee / Trucker</div></div><div><div class="line">${e(c.name)} / Agent</div></div><div><div class="line">${e(d.terminal || "Terminal / CY")}</div></div></div>
    </div>`;
  }

  function buildEir(s, carrierId) {
    const c = CARRIERS[carrierId] || CARRIERS.generic;
    const er = eirOf(s);
    const v = vgmOf(s);
    return `<div class="sheet">
      ${head("EQUIPMENT INTERCHANGE RECEIPT / 设备交接单", "Homologous EIR · 码头 / 堆场交接草稿 · 非正式签章件", s.ticketNo)}
      <div class="grid2">
        ${cell("EIR No.", er.eirNo || "—")}${cell("Booking / Ticket", s.ticketNo)}
        ${cell("Container / Seal", cnText(s))}${cell("Size / Type", er.size || "—")}
        ${cell("Tare", v.tareLabel)}${cell("Ocean carrier", c.name)}
        ${cell("Vessel / Voyage", (s.vessel || "") + " / " + (s.voyage || ""))}${cell("POL → POD", (s.pol || "") + " → " + (s.pod || ""))}
        ${cell("Consignee", s.consignee)}${cell("Gate in / out", er.gateAt || "—")}
        ${cell("Trucker / Haulier", er.trucker || "—")}${cell("Condition / Damage", er.damage || "—")}
      </div>
      ${cargoTableHtml(s, "bl")}
      <p class="clause">This equipment interchange receipt is a SmartDoc homologous draft for terminal / depot handover. Gate time, trucker, box condition and size/type are shown only when written (${er.gateAt ? "gate as written" : "gate blank"}; ${er.trucker ? "trucker as written" : "trucker blank"}; ${er.damage ? "condition as written" : "condition blank"}; ${er.size ? "size as written" : "size blank"}). Empty size/type is not invented as 20GP or 40HC. Empty EIR no. is not invented from ticket. Empty tare is not invented as 3800 KGS. Not a signed in-gate / out-gate original. 本设备交接单由智单通按货物档案同源生成，非正式码头签章件，单号、进/出场时间、车队、箱况、箱型与皮重未填不编造，不以票号或 3800 KGS 充当。</p>
      <div class="sign"><div><div class="line">Trucker / Driver</div></div><div><div class="line">${e(c.name)} / CY</div></div><div><div class="line">${e(er.gateAt || "Gate / Date")}</div></div></div>
    </div>`;
  }

  function buildDgd(s) {
    const d = dgdOf(s);
    return `<div class="sheet">
      ${head("DANGEROUS GOODS DECLARATION / 危险品申报", "Homologous DGD · IMO / IMDG 草稿 · 非正式签章件", s.ticketNo)}
      <div class="grid2">
        ${cell("DGD No.", d.dgdNo || "—")}${cell("Ticket / Booking", s.ticketNo)}
        ${cell("Shipper / Declarant", s.shipper)}${cell("Consignee", s.consignee)}
        ${cell("Proper shipping name", d.psn || "—")}${cell("Technical name", d.tech || "—")}
        ${cell("IMO Class", d.imoClass || "—")}${cell("UN Number", d.unNumber || "—")}
        ${cell("Packing Group", d.packingGroup || "—")}${cell("Flash point", d.flash || "—")}
        ${cell("24h emergency contact", d.contact || "—")}${cell("EMSN", d.emsn || "—")}
        ${cell("POL → POD", (s.pol || "") + " → " + (s.pod || ""))}${cell("Vessel / Voyage", (s.vessel || "") + " / " + (s.voyage || ""))}
        ${cell("Marks & Nos.", marksOf(s))}${cell("Ticket / Booking", s.ticketNo)}
      </div>
      ${cargoTableHtml(s, "bl")}
      <p class="clause">This dangerous goods declaration is a SmartDoc homologous draft. IMO class, UN number and packing group are shown only when written in the archive (${d.has ? "DG as written" : "DG blank"}). Flash point, 24h contact, technical name and EMSN are shown only when written (${d.flash ? "flash as written" : "flash blank"}; ${d.contact ? "contact as written" : "contact blank"}; ${d.tech ? "technical name as written" : "technical name blank"}; ${d.emsn ? "EMSN as written" : "EMSN blank"}). Empty DGD no. is not invented from ticket. Empty DG data is not invented. Technical name is not copied from cargo description. Not a signed IMDG / shipper's declaration original. 本危险品申报由智单通按货物档案同源生成，非正式签章件，申报编号 / IMO / UN / 包装等级 / 闪点 / 应急联系 / 技术名称 / EMSN 未填不编造，不以票号或货描充当。</p>
      <div class="sign"><div><div class="line">Shipper / Declarant</div></div><div><div class="line">Carrier / Agent</div></div><div><div class="line">Date / Place</div></div></div>
    </div>`;
  }

  function buildSo(s, carrierId) {
    const c = CARRIERS[carrierId] || CARRIERS.generic;
    const d = soOf(s);
    const no = (c.scac || "SHSE") + String(s.ticketNo || "").replace(/^SH/, "");
    return `<div class="sheet" style="border-color:${c.color}">
      ${head(c.name + " SHIPPING ORDER / 装货单", "Homologous S/O · 码头装货草稿 · " + c.name + " 套版 · A4 " + (PRINT_PAGE[c.id] || PRINT_PAGE.generic).margin, s.ticketNo, c.id)}
      <div class="grid2">
        ${cell("S/O No.", d.soNo || "—")}${cell("B/L / Booking", no)}
        ${cell("Shipper", s.shipper)}${cell("Consignee", s.consignee)}
        ${cell("Notify Party", s.notifyParty)}${cell("Ocean carrier", c.name)}
        ${cell("Vessel / Voyage", (s.vessel || "") + " / " + (s.voyage || ""))}${cell("POL → POD", (s.pol || "") + " → " + (s.pod || ""))}
        ${cell("Container / Seal", cnText(s))}${cell("Marks & Nos.", marksOf(s))}
        ${cell("CY closing", d.cyClosing || "—")}${cell("SI cutoff", d.siCutoff || "—")}
        ${cell("Loading pier / CY", d.pier || "—")}${cell("Ticket", s.ticketNo)}
      </div>
      ${cargoTableHtml(s, "bl")}
      <p class="clause">This shipping order is a SmartDoc homologous draft for terminal loading. CY closing, SI cutoff and loading pier are shown only when written (${d.cyClosing ? "CY closing as written" : "CY closing blank"}; ${d.siCutoff ? "SI cutoff as written" : "SI cutoff blank"}; ${d.pier ? "pier as written" : "pier blank"}). Empty closing times are not invented from AMS / ISF cutoffs or ETD. Empty pier is not invented from POL or D/O terminal. Not a signed original shipping order. 本装货单由智单通按货物档案同源生成，非正式签章件，截关、补料截止与装货码头未填不编造，不以 AMS / ISF 截关、ETD、起运港或提货码头充当。</p>
      <div class="sign"><div><div class="line">Shipper</div></div><div><div class="line">${e(c.name)} / Agent</div></div><div><div class="line">${e(d.pier || d.cyClosing || "CY / Date")}</div></div></div>
    </div>`;
  }

  function buildSi(s, carrierId) {
    const c = CARRIERS[carrierId] || CARRIERS.generic;
    const d = siOf(s);
    const no = (c.scac || "SHSE") + String(s.ticketNo || "").replace(/^SH/, "");
    return `<div class="sheet" style="border-color:${c.color}">
      ${head(c.name + " SHIPPING INSTRUCTION / 补料", "Homologous SI · 提单补料草稿 · " + c.name + " 套版 · A4 " + (PRINT_PAGE[c.id] || PRINT_PAGE.generic).margin, s.ticketNo, c.id)}
      <div class="grid2">
        ${cell("SI No.", d.siNo || "—")}${cell("B/L / Booking", no)}
        ${cell("Shipper", s.shipper)}${cell("Consignee", s.consignee)}
        ${cell("Notify Party", s.notifyParty)}${cell("Ocean carrier", c.name)}
        ${cell("Vessel / Voyage", (s.vessel || "") + " / " + (s.voyage || ""))}${cell("POL → POD", (s.pol || "") + " → " + (s.pod || ""))}
        ${cell("Container / Seal", cnText(s))}${cell("Marks & Nos.", marksOf(s))}
        ${cell("SI cutoff", d.cutoff || "—")}${cell("VGM cutoff", d.vgmCutoff || "—")}
        ${cell("SI remarks", d.remarks || "—")}${cell("Ticket", s.ticketNo)}
      </div>
      ${cargoTableHtml(s, "bl")}
      <p class="clause">This shipping instruction is a SmartDoc homologous draft for B/L particulars. SI cutoff, VGM cutoff and remarks are shown only when written (${d.cutoff ? "cutoff as written" : "cutoff blank"}; ${d.vgmCutoff ? "VGM cutoff as written" : "VGM cutoff blank"}; ${d.remarks ? "remarks as written" : "remarks blank"}). Empty cutoff is not invented from AMS / ISF or ETD. Empty VGM cutoff is not invented from SI cutoff or ETD. Empty remarks are not invented. Not a signed original SI. 本补料由智单通按货物档案同源生成，非正式签章件，补料截止、VGM 截关与备注未填不编造，不以 AMS / ISF 截关、补料截止或 ETD 充当 VGM 截关。</p>
      <div class="sign"><div><div class="line">Shipper</div></div><div><div class="line">${e(c.name)} / Agent</div></div><div><div class="line">${e(d.cutoff || "SI / Date")}</div></div></div>
    </div>`;
  }

  function buildDr(s, carrierId) {
    const c = CARRIERS[carrierId] || CARRIERS.generic;
    const d = drOf(s);
    const v = vgmOf(s);
    return `<div class="sheet" style="border-color:${c.color}">
      ${head(c.name + " DOCK RECEIPT / 码头收据", "Homologous D/R · 起运港收货草稿 · " + c.name + " 套版 · A4 " + (PRINT_PAGE[c.id] || PRINT_PAGE.generic).margin, s.ticketNo, c.id)}
      <div class="grid2">
        ${cell("D/R No.", d.drNo)}${cell("Booking / Ticket", s.ticketNo)}
        ${cell("Shipper", s.shipper)}${cell("Consignee", s.consignee)}
        ${cell("Ocean carrier", c.name)}${cell("Vessel / Voyage", (s.vessel || "") + " / " + (s.voyage || ""))}
        ${cell("POL → POD", (s.pol || "") + " → " + (s.pod || ""))}${cell("Container / Seal", cnText(s))}
        ${cell("Marks & Nos.", marksOf(s))}${cell("Loading pier / CY", d.pier || "—")}
        ${cell("Cargo received", d.receivedAt || "—")}${cell("Receiving clerk", d.clerk || "—")}
        ${cell("Truck plate", d.plate || "—")}${cell("Tare", v.tareLabel)}
        ${cell("ETD", s.etd || "—")}${cell("Ticket", s.ticketNo)}
      </div>
      ${cargoTableHtml(s, "bl")}
      <p class="clause">This dock receipt is a SmartDoc homologous draft for cargo received at the load port. Received time, clerk, loading pier and truck plate are shown only when written (${d.receivedAt ? "received as written" : "received blank"}; ${d.clerk ? "clerk as written" : "clerk blank"}; ${d.pier ? "pier as written" : "pier blank"}; ${d.plate ? "plate as written" : "plate blank"}). Empty received time is not invented from ETD. Empty pier is not invented from POL. Empty plate is not invented from trucker. Not a signed original dock receipt. 本码头收据由智单通按货物档案同源生成，非正式签章件，收货时间、收货员、装货码头与车牌未填不编造，不以 ETD、起运港或车队充当。</p>
      <div class="sign"><div><div class="line">Shipper</div></div><div><div class="line">${e(c.name)} / CY</div></div><div><div class="line">${e(d.clerk || d.receivedAt || "Clerk / Date")}</div></div></div>
    </div>`;
  }

  function buildPoa(s) {
    const d = poaOf(s);
    return `<div class="sheet">
      ${head("CUSTOMS POWER OF ATTORNEY / 报关委托书", "Homologous POA · 代理报关草稿 · 非正式签章件", s.ticketNo)}
      <div class="grid2">
        ${cell("POA No.", d.poaNo || "—")}${cell("Ticket / Booking", s.ticketNo)}
        ${cell("Principal / 委托单位", d.principal || "—")}${cell("Broker / 被委托单位", d.broker || "—")}
        ${cell("Entrustment / 委托事项", d.scope || "—")}${cell("Valid through", d.validThru || "—")}
        ${cell("Customs registration", d.customsNo || "—")}${cell("Broker phone", d.phone || "—")}
        ${cell("Consignee", s.consignee)}${cell("POL → POD", (s.pol || "") + " → " + (s.pod || ""))}
        ${cell("Container / Seal", cnText(s))}${cell("HS / Goods", (s.hsCode || "") + " / " + (s.description || ""))}
      </div>
      ${cargoTableHtml(s, "export")}
      <p class="clause">This customs power of attorney is a SmartDoc homologous draft. Principal is the shipper as written. Broker, entrustment, validity, customs registration and broker phone are shown only when written (${d.broker ? "broker as written" : "broker blank"}; ${d.scope ? "scope as written" : "scope blank"}; ${d.validThru ? "validity as written" : "validity blank"}; ${d.customsNo ? "customs no. as written" : "customs no. blank"}; ${d.phone ? "phone as written" : "phone blank"}). Empty broker is not invented from notify party or consignee. Empty scope is not invented as 代理报关. Empty validity is not invented from D/O valid through. Empty customs registration is not invented from HS code. Empty broker phone is not invented from IQ contact phone or emergency contact. Not a signed original POA. 本报关委托由智单通按货物档案同源生成，非正式签章件，报关行、委托事项、有效期、海关编号与报关行电话未填不编造，不以通知方、收货人、提货有效期、HS 税号、报检电话或应急电话充当。</p>
      <div class="sign"><div><div class="line">委托单位</div></div><div><div class="line">被委托单位</div></div><div><div class="line">日期</div></div></div>
    </div>`;
  }

  function buildFum(s) {
    const d = fumOf(s);
    return `<div class="sheet">
      ${head("FUMIGATION CERTIFICATE / 熏蒸证书", "Homologous fumigation draft · 植物检疫熏蒸草稿 · 非正式签章件", s.ticketNo)}
      <div class="grid2">
        ${cell("Fumigation Ref.", d.fumNo)}${cell("Certificate No.", d.certNo || "—")}
        ${cell("Shipper / Exporter", s.shipper)}${cell("Consignee", s.consignee)}
        ${cell("POL → POD", (s.pol || "") + " → " + (s.pod || ""))}${cell("Container / Seal", cnText(s))}
        ${cell("Treatment method", d.method || "—")}${cell("Treatment date", d.treatedAt || "—")}
        ${cell("Fumigant dosage", d.dosage || "—")}${cell("Fumigant / chemical", d.chemical || "—")}
        ${cell("Fumigator", d.fumigator || "—")}${cell("HS / Goods", (s.hsCode || "") + " / " + (s.description || ""))}
      </div>
      ${cargoTableHtml(s, "export")}
      <p class="clause">This fumigation certificate is a SmartDoc homologous draft. Certificate no., treatment method, fumigator, treatment date, fumigant and dosage are shown only when written (${d.certNo ? "cert as written" : "cert blank"}; ${d.method ? "method as written" : "method blank"}; ${d.fumigator ? "fumigator as written" : "fumigator blank"}; ${d.treatedAt ? "date as written" : "date blank"}; ${d.chemical ? "chemical as written" : "chemical blank"}; ${d.dosage ? "dosage as written" : "dosage blank"}). Empty certificate no. is not invented from COO no. Empty method is not invented as methyl bromide. Empty fumigant is not invented as methyl bromide. Empty dosage is not invented. Empty fumigator is not invented from shipper. Empty date is not invented from ETD. Not a signed phytosanitary original. 本熏蒸证由智单通按货物档案同源生成，非正式签章件，证书号、熏蒸方法、熏蒸单位、日期、药剂与用量未填不编造，不以产地证号、溴甲烷、发货人或 ETD 充当。</p>
      <div class="sign"><div><div class="line">Fumigator</div></div><div><div class="line">Shipper</div></div><div><div class="line">Date / Place</div></div></div>
    </div>`;
  }

  function buildPhy(s) {
    const d = phyOf(s);
    return `<div class="sheet">
      ${head("PHYTOSANITARY CERTIFICATE / 植物检疫证书", "Homologous phytosanitary draft · 植检草稿 · 非正式签章件", s.ticketNo)}
      <div class="grid2">
        ${cell("Phyto Ref.", d.phyNo)}${cell("Certificate No.", d.certNo || "—")}
        ${cell("Shipper / Exporter", s.shipper)}${cell("Consignee", s.consignee)}
        ${cell("POL → POD", (s.pol || "") + " → " + (s.pod || ""))}${cell("Container / Seal", cnText(s))}
        ${cell("Issuing NPPO", d.issuer || "—")}${cell("Place of inspection", d.place || "—")}
        ${cell("Inspection date", d.inspectedAt || "—")}${cell("To / Destination country", d.dest || "—")}
        ${cell("Additional declaration", d.addDecl || "—")}${cell("Treatment", d.treatment || "—")}
      </div>
      ${cargoTableHtml(s, "export")}
      <p class="clause">This phytosanitary certificate is a SmartDoc homologous draft. Certificate no., issuing NPPO, place of inspection, inspection date, additional declaration and destination country are shown only when written (${d.certNo ? "cert as written" : "cert blank"}; ${d.issuer ? "issuer as written" : "issuer blank"}; ${d.place ? "place as written" : "place blank"}; ${d.inspectedAt ? "date as written" : "date blank"}; ${d.addDecl ? "declaration as written" : "declaration blank"}; ${d.dest ? "dest as written" : "dest blank"}). Empty certificate no. is not invented from fumigation or COO no. Empty issuer is not invented from fumigator or COO issuer. Empty place is not invented from POL. Empty date is not invented from fumigation date or ETD. Empty additional declaration is not invented from cargo description or SI remarks. Empty destination country is not invented from POD. Empty treatment is not invented from fumigation method. Not a signed IPPC original. 本植物检疫证由智单通按货物档案同源生成，非正式签章件，证书号、签证机关、检验地点、日期、附加声明与到货国未填不编造，不以熏蒸证号、产地证号、熏蒸单位、起运港、熏蒸日期、ETD、货描、补料备注或目的港充当。</p>
      <div class="sign"><div><div class="line">NPPO / 植检机关</div></div><div><div class="line">Inspector</div></div><div><div class="line">Date / Place</div></div></div>
    </div>`;
  }

  function buildTra(s, opts) {
    const d = traOf(s, opts);
    return `<div class="sheet">
      ${head("APPLICATION FOR TELEX RELEASE / 电放申请", "Homologous telex application · 向船司申请电放 · 非正式签章件", s.ticketNo)}
      <div class="grid2">
        ${cell("Application No.", d.traNo)}${cell("B/L No.", d.blNo)}
        ${cell("To / Carrier", d.carrierName)}${cell("Carrier office", d.office || "—")}
        ${cell("Applicant / Shipper", d.applicant || "—")}${cell("Release to / Consignee", s.consignee)}
        ${cell("POL → POD", (s.pol || "") + " → " + (s.pod || ""))}${cell("Container / Seal", cnText(s))}
        ${cell("Reason", d.reason || "—")}${cell("Application date", d.requestedAt || "—")}
        ${cell("Applicant phone", d.phone || "—")}${cell("Ticket / Booking", s.ticketNo)}
        ${cell("Vessel / Voyage", (s.vessel || "") + " / " + (s.voyage || ""))}${cell("Marks", marksOf(s))}
      </div>
      ${cargoTableHtml(s, "bl")}
      <p class="clause">This telex-release application is a SmartDoc homologous draft addressed to the carrier. It is distinct from the letter of indemnity (TLX). Applicant is the shipper as written. Carrier office, application reason, application date and applicant phone are shown only when written (${d.office ? "office as written" : "office blank"}; ${d.reason ? "reason as written" : "reason blank"}; ${d.requestedAt ? "date as written" : "date blank"}; ${d.phone ? "phone as written" : "phone blank"}). Empty reason is not invented from the TLX telex reason. Empty office is not invented from POL. Empty date is not invented from ETD. Empty phone is not invented from notify, emergency DG contact or trucker. Not a signed application or indemnity. 本电放申请由智单通按货物档案同源生成，与电放保函分开，非正式签章件；办理处、申请原因、申请日期与申请人电话未填不编造，不以保函原因、起运港、ETD、通知方、应急电话或车队充当。</p>
      <div class="sign"><div><div class="line">Applicant / Shipper</div></div><div><div class="line">${e(d.carrierName)} / Agent</div></div><div><div class="line">Date / Place</div></div></div>
    </div>`;
  }

  function buildMf(s, opts) {
    const d = mfOf(s, opts);
    return `<div class="sheet">
      ${head("CARGO MANIFEST (PRE-STOW) / 预配舱单", "Homologous pre-stow manifest · 非正式申报件 · 与 AMS 分开", s.ticketNo)}
      <div class="grid2">
        ${cell("Manifest No.", d.mfNo)}${cell("Carrier", d.carrierName)}
        ${cell("Vessel / Voyage", (s.vessel || "") + " / " + (s.voyage || ""))}${cell("ETD", s.etd || "—")}
        ${cell("POL → POD", (s.pol || "") + " → " + (s.pod || ""))}${cell("Place of issue", d.place || "—")}
        ${cell("Shipper", s.shipper)}${cell("Consignee", s.consignee)}
        ${cell("Container / Seal", cnText(s))}${cell("Ticket / Booking", s.ticketNo)}
        ${cell("Declarant code", d.declarant || "—")}${cell("Notify", s.notifyParty || "—")}
        ${cell("Remarks", d.remarks || "—")}${cell("HS / Goods", (s.hsCode || "") + " / " + (s.description || ""))}
      </div>
      ${cargoTableHtml(s, "bl")}
      <p class="clause">This cargo manifest is a SmartDoc homologous pre-stow draft. It is distinct from the US AMS 24-hour filing. Place of issue, remarks and declarant code are shown only when written (${d.place ? "place as written" : "place blank"}; ${d.remarks ? "remarks as written" : "remarks blank"}; ${d.declarant ? "declarant as written" : "declarant blank"}). Empty place is not invented from POL. Empty remarks are not invented from SI remarks or cargo description. Empty declarant code is not invented from shipper, ticket or customs-release declarant. Not a signed carrier manifest or customs filing. 本预配舱单由智单通按货物档案同源生成，与 AMS 舱单分开，非正式签章件；签发地、备注与申报人代码未填不编造，不以起运港、补料备注、货描、发货人、票号或放行单申报人代码充当。</p>
      <div class="sign"><div><div class="line">Shipper</div></div><div><div class="line">${e(d.carrierName)} / Agent</div></div><div><div class="line">Date / Place</div></div></div>
    </div>`;
  }

  function buildHc(s) {
    const d = hcOf(s);
    return `<div class="sheet">
      ${head("HEALTH CERTIFICATE / 卫生证书", "Homologous health certificate draft · 卫生证草稿 · 非正式签章件", s.ticketNo)}
      <div class="grid2">
        ${cell("Health Ref.", d.hcNo)}${cell("Certificate No.", d.certNo || "—")}
        ${cell("Shipper / Exporter", s.shipper)}${cell("Consignee", s.consignee)}
        ${cell("POL → POD", (s.pol || "") + " → " + (s.pod || ""))}${cell("Container / Seal", cnText(s))}
        ${cell("Issuing authority", d.issuer || "—")}${cell("Place of issue", d.place || "—")}
        ${cell("Issue date", d.issuedAt || "—")}${cell("Laboratory No.", d.labNo || "—")}
        ${cell("Intended use", d.purpose || "—")}${cell("Inspector", d.inspector || "—")}
        ${cell("Packages / Weight", (s.packages || "") + " / " + (s.grossWeight || ""))}${cell("HS / Goods", (s.hsCode || "") + " / " + (s.description || ""))}
      </div>
      ${cargoTableHtml(s, "export")}
      <p class="clause">This health certificate is a SmartDoc homologous draft. Certificate no., issuing authority, place of issue, issue date, laboratory no. and intended use are shown only when written (${d.certNo ? "cert as written" : "cert blank"}; ${d.issuer ? "issuer as written" : "issuer blank"}; ${d.place ? "place as written" : "place blank"}; ${d.issuedAt ? "date as written" : "date blank"}; ${d.labNo ? "lab as written" : "lab blank"}; ${d.purpose ? "purpose as written" : "purpose blank"}). Empty certificate no. is not invented from phytosanitary, fumigation or COO no. Empty issuer is not invented from NPPO, fumigator or COO issuer. Empty place is not invented from POL. Empty date is not invented from phytosanitary date, fumigation date or ETD. Empty laboratory no. is not invented from certificate no. Empty intended use is not invented from entry IQ purpose or cargo description. Empty inspector is not invented from IQ officer. Not a signed sanitary original. 本卫生证由智单通按货物档案同源生成，非正式签章件，证书号、签证机关、签发地、日期、实验室编号与用途未填不编造，不以植检证号、熏蒸证号、产地证号、植检机关、熏蒸单位、起运港、植检日期、熏蒸日期、ETD、卫生证号、入境检验检疫用途或货描充当。</p>
      <div class="sign"><div><div class="line">Issuing authority / 签证机关</div></div><div><div class="line">Inspector</div></div><div><div class="line">Date / Place</div></div></div>
    </div>`;
  }

  function buildRel(s) {
    const d = relOf(s);
    return `<div class="sheet">
      ${head("CUSTOMS RELEASE NOTE / 货物放行单", "Homologous customs release draft · 放行草稿 · 非正式签章件", s.ticketNo)}
      <div class="grid2">
        ${cell("Release No.", d.relNo)}${cell("Customs district", d.customs || "—")}
        ${cell("Shipper / Exporter", s.shipper)}${cell("Consignee", s.consignee)}
        ${cell("POL → POD", (s.pol || "") + " → " + (s.pod || ""))}${cell("Container / Seal", cnText(s))}
        ${cell("Declarant code", d.declarant || "—")}${cell("Release date", d.releasedAt || "—")}
        ${cell("Write-off No.", d.writeOff || "—")}${cell("Release channel", d.channel || "—")}
        ${cell("HS / Goods", (s.hsCode || "") + " / " + (s.description || ""))}${cell("Remarks", d.remark || "—")}
        ${cell("Packages / Weight", (s.packages || "") + " / " + (s.grossWeight || ""))}${cell("Notify", s.notifyParty || "—")}
      </div>
      ${cargoTableHtml(s, "export")}
      <p class="clause">This customs release note is a SmartDoc homologous draft. Customs district, declarant code, release date, remarks, write-off no. and release channel are shown only when written (${d.customs ? "district as written" : "district blank"}; ${d.declarant ? "declarant as written" : "declarant blank"}; ${d.releasedAt ? "date as written" : "date blank"}; ${d.remark ? "remarks as written" : "remarks blank"}; ${d.writeOff ? "write-off as written" : "write-off blank"}; ${d.channel ? "channel as written" : "channel blank"}). Empty district is not invented from POL or manifest place. Empty declarant code is not invented from shipper, ticket or POA customs registration. Empty date is not invented from ETD. Empty remarks are not invented from SI remarks or cargo description. Empty write-off no. is not invented from release no., ticket or declarant code. Empty release channel is not invented. Not a signed customs release. 本放行单由智单通按货物档案同源生成，非正式签章件；关区、申报人代码、放行日期、备注、核销编号与放行通道未填不编造，不以起运港、舱单签发地、发货人、票号、报关委托海关编号、ETD、补料备注、货描、放行单号或申报人代码充当。</p>
      <div class="sign"><div><div class="line">Customs / 海关</div></div><div><div class="line">Declarant / 申报人</div></div><div><div class="line">Date / Place</div></div></div>
    </div>`;
  }

  function buildNcl(s) {
    const d = nclOf(s);
    return `<div class="sheet">
      ${head("BONDED PROCESSING INVENTORY / 核注清单", "Homologous NCL draft · 核注草稿 · 非正式签章件", s.ticketNo)}
      <div class="grid2">
        ${cell("NCL No.", d.nclNo)}${cell("Book / Handbook No.", d.bookNo || "—")}
        ${cell("Shipper / Exporter", s.shipper)}${cell("Consignee", s.consignee)}
        ${cell("POL → POD", (s.pol || "") + " → " + (s.pod || ""))}${cell("Container / Seal", cnText(s))}
        ${cell("Declaration customs", d.site || "—")}${cell("IE flag", d.flag || "—")}
        ${cell("Contract No.", d.contract || "—")}${cell("HS / Goods", (s.hsCode || "") + " / " + (s.description || ""))}
        ${cell("Remarks", d.remark || "—")}${cell("Packages / Weight", (s.packages || "") + " / " + (s.grossWeight || ""))}
      </div>
      ${cargoTableHtml(s, "export")}
      <p class="clause">This bonded processing inventory (核注清单) is a SmartDoc homologous draft. Book no., declaration customs, IE flag, remarks and contract no. are shown only when written (${d.bookNo ? "book as written" : "book blank"}; ${d.site ? "site as written" : "site blank"}; ${d.flag ? "flag as written" : "flag blank"}; ${d.remark ? "remarks as written" : "remarks blank"}; ${d.contract ? "contract as written" : "contract blank"}). Empty book no. is not invented from ticket or POA customs registration. Empty declaration customs is not invented from supervision mode, release district or POL. Empty IE flag is not invented from ticket. Empty remarks are not invented from SI remarks, ETD or cargo description. Empty contract no. is not invented from ticket or book no. Not a signed customs NCL. 本核注清单由智单通按货物档案同源生成，非正式签章件；账册号、申报地海关、进出口标志、备注与合同号未填不编造，不以监管方式、放行关区、报关委托海关编号、起运港、ETD、票号、账册号或补料备注充当。</p>
      <div class="sign"><div><div class="line">Customs / 海关</div></div><div><div class="line">Declarant / 申报人</div></div><div><div class="line">Date / Place</div></div></div>
    </div>`;
  }

  function buildTrt(s) {
    const d = trtOf(s);
    return `<div class="sheet">
      ${head("QUARANTINE TREATMENT CERTIFICATE / 检疫处理单", "Homologous treatment draft · 与熏蒸证分开 · 非正式签章件", s.ticketNo)}
      <div class="grid2">
        ${cell("Treatment Ref.", d.trtNo)}${cell("Treatment method", d.method || "—")}
        ${cell("Shipper / Exporter", s.shipper)}${cell("Consignee", s.consignee)}
        ${cell("POL → POD", (s.pol || "") + " → " + (s.pod || ""))}${cell("Container / Seal", cnText(s))}
        ${cell("Treatment chemical", d.chemical || "—")}${cell("Place of treatment", d.place || "—")}
        ${cell("Treatment duration", d.duration || "—")}${cell("Treatment date", d.treatedAt || "—")}
        ${cell("Treatment facility", d.facility || "—")}${cell("HS / Goods", (s.hsCode || "") + " / " + (s.description || ""))}
        ${cell("Packages / Weight", (s.packages || "") + " / " + (s.grossWeight || ""))}${cell("Vessel / Voyage", ((s.vessel || "") + " / " + (s.voyage || "")).trim() || "—")}
      </div>
      ${cargoTableHtml(s, "export")}
      <p class="clause">This quarantine treatment certificate is a SmartDoc homologous draft. It is distinct from the fumigation certificate. Treatment method, chemical, place, date, facility and duration are shown only when written (${d.method ? "method as written" : "method blank"}; ${d.chemical ? "chemical as written" : "chemical blank"}; ${d.place ? "place as written" : "place blank"}; ${d.treatedAt ? "date as written" : "date blank"}; ${d.facility ? "facility as written" : "facility blank"}; ${d.duration ? "duration as written" : "duration blank"}). Empty method is not invented from fumigation method. Empty chemical is not invented from fumigant. Empty place is not invented from phytosanitary place or POL. Empty date is not invented from fumigation date, phytosanitary date or ETD. Empty facility is not invented from fumigator. Empty duration is not invented. Not a signed treatment original. 本检疫处理单由智单通按货物档案同源生成，与熏蒸证分开，非正式签章件；处理方法、药剂、地点、日期、处理单位与时长未填不编造，不以熏蒸方法、熏蒸药剂、植检地点、起运港、熏蒸日期、植检日期、ETD 或熏蒸单位充当。</p>
      <div class="sign"><div><div class="line">Treatment facility / 处理单位</div></div><div><div class="line">Inspector</div></div><div><div class="line">Date / Place</div></div></div>
    </div>`;
  }

  function buildWpm(s) {
    const d = wpmOf(s);
    return `<div class="sheet">
      ${head("WOOD PACKAGING MATERIAL DECLARATION / 木质包装声明", "Homologous ISPM-15 statement · 与检疫处理单分开 · 非正式签章件", s.ticketNo)}
      <div class="grid2">
        ${cell("WPM Ref.", d.wpmNo)}${cell("ISPM-15 / IPPC mark", d.mark || "—")}
        ${cell("Shipper / Exporter", s.shipper)}${cell("Consignee", s.consignee)}
        ${cell("POL → POD", (s.pol || "") + " → " + (s.pod || ""))}${cell("Container / Seal", cnText(s))}
        ${cell("Declarant", d.issuer || "—")}${cell("Declaration date", d.issuedAt || "—")}
        ${cell("Ticket / Booking", s.ticketNo)}${cell("HS / Goods", (s.hsCode || "") + " / " + (s.description || ""))}
        ${cell("Wood packaging qty", d.qty || "—")}${cell("Packaging type", d.type || "—")}
        ${cell("Statement", d.statement || "—")}${cell("Vessel / Voyage", ((s.vessel || "") + " / " + (s.voyage || "")).trim() || "—")}
      </div>
      ${cargoTableHtml(s, "export")}
      <p class="clause">This wood packaging material declaration is a SmartDoc homologous draft. It is distinct from the quarantine treatment certificate. Statement, ISPM-15 mark, declarant, date, packaging type and wood packaging quantity are shown only when written (${d.statement ? "statement as written" : "statement blank"}; ${d.mark ? "mark as written" : "mark blank"}; ${d.issuer ? "issuer as written" : "issuer blank"}; ${d.issuedAt ? "date as written" : "date blank"}; ${d.type ? "type as written" : "type blank"}; ${d.qty ? "qty as written" : "qty blank"}). Empty statement is not invented from phytosanitary additional declaration, fumigation method, treatment method or cargo description. Empty mark is not invented from shipping marks. Empty declarant is not invented from fumigator or treatment facility. Empty date is not invented from fumigation date, treatment date, phytosanitary date or ETD. Empty packaging type is not invented from cargo description, shipping marks or ISPM-15 mark. Empty wood packaging quantity is not invented from cargo packages. Not a signed ISPM-15 original. 本木质包装声明由智单通按货物档案同源生成，与检疫处理单分开，非正式签章件；声明内容、ISPM-15 标识、声明人、日期、包装类型与木质包装件数未填不编造，不以植检附加声明、熏蒸方法、检疫处理方法、货描、唛头、熏蒸单位、处理单位、ETD、ISPM-15 标识或货物件数充当。</p>
      <div class="sign"><div><div class="line">Declarant / 声明人</div></div><div><div class="line">Shipper</div></div><div><div class="line">Date / Place</div></div></div>
    </div>`;
  }

  function buildTrn(s) {
    const d = trnOf(s);
    return `<div class="sheet">
      ${head("CUSTOMS TRANSIT DECLARATION / 转关单", "Homologous transit draft · 与进口报关 / 核注清单分开 · 非正式关封", s.ticketNo)}
      <div class="grid2">
        ${cell("Transit Ref.", d.trnNo)}${cell("Customs seal no.", d.sealNo || "—")}
        ${cell("Shipper / Exporter", s.shipper)}${cell("Consignee", s.consignee)}
        ${cell("POL → POD", (s.pol || "") + " → " + (s.pod || ""))}${cell("Container / Seal", cnText(s))}
        ${cell("Transit port", d.port || "—")}${cell("Entry customs", d.entry || "—")}
        ${cell("Destination customs", d.dest || "—")}${cell("Conveyance", d.vehicle || "—")}
        ${cell("Transit carrier", d.carrier || "—")}${cell("Ticket / Booking", s.ticketNo)}
        ${cell("HS / Goods", (s.hsCode || "") + " / " + (s.description || ""))}${cell("Remarks", d.remark || "—")}
      </div>
      ${cargoTableHtml(s, "export")}
      <p class="clause">This customs transit declaration is a SmartDoc homologous draft. It is distinct from the import declaration and the bonded processing inventory. Customs seal no., transit port, entry customs, destination customs, remarks, conveyance and transit carrier are shown only when written (${d.sealNo ? "seal as written" : "seal blank"}; ${d.port ? "port as written" : "port blank"}; ${d.entry ? "entry as written" : "entry blank"}; ${d.dest ? "dest as written" : "dest blank"}; ${d.remark ? "remarks as written" : "remarks blank"}; ${d.vehicle ? "conveyance as written" : "conveyance blank"}; ${d.carrier ? "carrier as written" : "carrier blank"}). Empty customs seal no. is not invented from container seal, container no. or ticket. Empty transit port is not invented from POL, POD, release district or NCL declaration customs. Empty entry customs is not invented from POD or release district. Empty destination customs is not invented from POL or NCL site. Empty remarks are not invented from SI remarks, cargo description or ETD. Empty conveyance is not invented from vessel name. Empty transit carrier is not invented from B/L carrier template name. Not a signed customs transit original. 本转关单由智单通按货物档案同源生成，与进口报关、核注清单分开，非正式关封；关封号、转关口岸、进境地海关、指运地海关、备注、运输工具名称与承运人名称未填不编造，不以铅封、柜号、票号、起运港、目的港、放行关区、核注申报地、补料备注、货描、ETD、船名或提单套版名充当。</p>
      <div class="sign"><div><div class="line">Customs / 海关</div></div><div><div class="line">Declarant / 申报人</div></div><div><div class="line">Date / Place</div></div></div>
    </div>`;
  }

  function buildFe(s) {
    const d = feOf(s);
    const origin = originCountryOf(s);
    return `<div class="sheet">
      ${head("ASEAN CERTIFICATE OF ORIGIN FORM E / 东盟产地证", "Homologous Form E draft · 与产地证 COO 分开 · 非正式签证", s.ticketNo)}
      <div class="grid2">
        ${cell("Form E Ref.", d.feNo)}${cell("Form E Certificate No.", d.certNo || "—")}
        ${cell("1. Exporter", s.shipper)}${cell("2. Consignee", s.consignee)}
        ${cell("Producer", d.producer || "—")}${cell("Importer", d.importer || "—")}
        ${cell("3. Means of transport and route", ((s.vessel || "") + " " + (s.voyage || "")).trim() + " · " + (s.pol || "") + " → " + (s.pod || ""))}${cell("4. Country of origin", origin)}
        ${cell("5. Origin criterion", d.criterion || "—")}${cell("6. Issuing authority", d.issuer || "—")}
        ${cell("Invoice No.", String((s && s.invoiceNo) || "").trim() || "—")}${cell("Invoice date", s.invoiceDate ? fmtWhen(s.invoiceDate) : "—")}
        ${cell("7. Marks & Nos.", marksOf(s))}${cell("8. Container / Seal", cnText(s))}
      </div>
      ${cargoTableHtml(s, "co")}
      <p class="clause">This ASEAN Form E is a SmartDoc homologous draft. It is distinct from the general certificate of origin. Form E certificate no., issuing authority, origin criterion, importer and producer are shown only when written (${d.certNo ? "cert as written" : "cert blank"}; ${d.issuer ? "issuer as written" : "issuer blank"}; ${d.criterion ? "criterion as written" : "criterion blank"}; ${d.importer ? "importer as written" : "importer blank"}; ${d.producer ? "producer as written" : "producer blank"}). Empty Form E certificate no. is not invented from COO certificate no. or ticket. Empty issuing authority is not invented from COO issuer. Empty Form E origin criterion is not invented from COO origin criterion. Empty importer is not invented from consignee. Empty producer is not invented from shipper. Empty invoice no. / date are not invented from ticket or today. Not a signed Form E original. 本东盟产地证 Form E 由智单通按货物档案同源生成，与产地证分开，非正式签证件；Form E 证书号、签证机关、原产地标准、进口商与生产商未填不编造，不以产地证号、票号、产地证签证机关、产地证原产地标准、收货人或发货人充当。</p>
      <div class="sign"><div><div class="line">Exporter</div></div><div><div class="line">${e(d.issuer || "Issuing authority")}</div></div><div><div class="line">Date / Place</div></div></div>
    </div>`;
  }

  function buildIqc(s) {
    const d = iqcOf(s);
    return `<div class="sheet">
      ${head("ENTRY INSPECTION AND QUARANTINE CERTIFICATE / 入境货物检验检疫证明", "Homologous entry IQ draft · 与植检证 / 卫生证 / 检疫处理单分开 · 非正式签章件", s.ticketNo)}
      <div class="grid2">
        ${cell("IQC Ref.", d.iqcNo)}${cell("Certificate No.", d.certNo || "—")}
        ${cell("Shipper / Exporter", s.shipper)}${cell("Consignee", s.consignee)}
        ${cell("POL → POD", (s.pol || "") + " → " + (s.pod || ""))}${cell("Container / Seal", cnText(s))}
        ${cell("Issuing authority", d.issuer || "—")}${cell("Place of inspection", d.place || "—")}
        ${cell("Inspection date", d.issuedAt || "—")}${cell("Laboratory No.", d.labNo || "—")}
        ${cell("Ticket / Booking", s.ticketNo)}${cell("HS / Goods", (s.hsCode || "") + " / " + (s.description || ""))}
        ${cell("Packages / Weight", (s.packages || "") + " / " + (s.grossWeight || ""))}${cell("Intended use", d.purpose || "—")}
        ${cell("IQ result / conclusion", d.result || "—")}
      </div>
      ${cargoTableHtml(s, "export")}
      <p class="clause">This entry inspection and quarantine certificate is a SmartDoc homologous draft. It is distinct from the phytosanitary certificate, health certificate and quarantine treatment certificate. Certificate no., issuing authority, place, date, laboratory no., intended use and result are shown only when written (${d.certNo ? "cert as written" : "cert blank"}; ${d.issuer ? "issuer as written" : "issuer blank"}; ${d.place ? "place as written" : "place blank"}; ${d.issuedAt ? "date as written" : "date blank"}; ${d.labNo ? "lab as written" : "lab blank"}; ${d.purpose ? "purpose as written" : "purpose blank"}; ${d.result ? "result as written" : "result blank"}). Empty certificate no. is not invented from phytosanitary, health, fumigation or COO no. Empty issuer is not invented from NPPO, sanitary authority or fumigator. Empty place is not invented from phytosanitary place, health place or POL. Empty date is not invented from phytosanitary date, health date, fumigation date or ETD. Empty laboratory no. is not invented from health lab no. or this certificate no. Empty intended use is not invented from cargo description. Empty result is not invented from intended use or cargo description. Not a signed CIQ original. 本入境货物检验检疫证明由智单通按货物档案同源生成，与植检证、卫生证、检疫处理单分开，非正式签章件；证号、签证机关、地点、日期、实验室编号、货物用途与检验检疫结论未填不编造，不以植检证号、卫生证号、熏蒸证号、产地证号、卫生证实验室编号、本证号、植检机关、卫生机关、熏蒸单位、起运港、ETD、货描或货物用途充当。</p>
      <div class="sign"><div><div class="line">CIQ / 检验检疫</div></div><div><div class="line">Inspector</div></div><div><div class="line">Date / Place</div></div></div>
    </div>`;
  }

  function buildIqp(s) {
    const d = iqpOf(s);
    return `<div class="sheet">
      ${head("INSPECTION AND QUARANTINE AGENCY AGREEMENT / 委托报检协议", "Homologous IQ agency draft · 与报关委托 POA 分开 · 非正式签章件", s.ticketNo)}
      <div class="grid2">
        ${cell("IQP Ref.", d.iqpNo || "—")}${cell("IQ registration no.", d.regNo || "—")}
        ${cell("Principal / 委托人", d.principal || "—")}${cell("IQ agent / 报检单位", d.broker || "—")}
        ${cell("Scope / 报检事项", d.scope || "—")}${cell("Valid thru", d.validThru || "—")}
        ${cell("IQ officer / 报检员", d.officer || "—")}${cell("IQ contact phone", d.phone || "—")}
        ${cell("IQ email", d.email || "—")}${cell("POL → POD", (s.pol || "") + " → " + (s.pod || ""))}
        ${cell("Container / Seal", cnText(s))}${cell("HS / Goods", (s.hsCode || "") + " / " + (s.description || ""))}
      </div>
      ${cargoTableHtml(s, "export")}
      <p class="clause">This inspection and quarantine agency agreement is a SmartDoc homologous draft. It is distinct from the customs power of attorney. IQ agent, scope, validity, registration no., officer, contact phone and email are shown only when written (${d.broker ? "agent as written" : "agent blank"}; ${d.scope ? "scope as written" : "scope blank"}; ${d.validThru ? "valid as written" : "valid blank"}; ${d.regNo ? "reg as written" : "reg blank"}; ${d.officer ? "officer as written" : "officer blank"}; ${d.phone ? "phone as written" : "phone blank"}; ${d.email ? "email as written" : "email blank"}). Empty IQ agent is not invented from customs broker. Empty scope is not invented from POA scope. Empty validity is not invented from POA validity. Empty registration no. is not invented from customs registration no. Empty officer is not invented from dock clerk or customs broker name. Empty contact phone is not invented from packer phone or emergency contact. Empty email is not invented from shipper. Not a signed CIQ agency original. 本委托报检协议由智单通按货物档案同源生成，与报关委托分开，非正式签章件；报检单位、报检事项、有效期、备案号、报检员、报检电话与邮箱未填不编造，不以报关行、报关委托事项、报关委托有效期、海关注册编码、码头收货员、报关员、装箱人电话、应急电话或发货人充当。</p>
      <div class="sign"><div><div class="line">Principal / 委托人</div></div><div><div class="line">IQ agent / 报检单位</div></div><div><div class="line">Date / Place</div></div></div>
    </div>`;
  }

  function buildCpc(s) {
    const d = cpcOf(s);
    const dg = dgOf(s);
    return `<div class="sheet">
      ${head("DANGEROUS GOODS CONTAINER PACKING CERTIFICATE / 危险品装箱证明", "Homologous CPC draft · 与装箱单 / DGD 分开 · 非正式签章件", s.ticketNo)}
      <div class="grid2">
        ${cell("CPC Ref.", d.cpcNo)}${cell("Packer / 装箱人", d.packer || "—")}
        ${cell("Shipper", s.shipper)}${cell("Consignee", s.consignee)}
        ${cell("POL → POD", (s.pol || "") + " → " + (s.pod || ""))}${cell("Container / Seal", cnText(s))}
        ${cell("Packed date", d.packedAt || "—")}${cell("Packing place", d.place || "—")}
        ${cell("IMO / UN", ((s.imoClass || "") + " / " + (s.unNumber || "")).trim() || "—")}${cell("Packer phone", d.phone || "—")}
        ${cell("Declaration", d.declaration || "—")}${cell("Ticket / Booking", s.ticketNo)}
      </div>
      ${cargoTableHtml(s, "export")}
      ${dg.clause ? `<p class="clause" style="font-weight:700;color:#9a3412">${e(dg.clause)}</p>` : ""}
      <p class="clause">This container packing certificate is a SmartDoc homologous draft. It is distinct from the packing list and the dangerous goods declaration. Packer, packed date, packing place, packing declaration and packer phone are shown only when written (${d.packer ? "packer as written" : "packer blank"}; ${d.packedAt ? "date as written" : "date blank"}; ${d.place ? "place as written" : "place blank"}; ${d.declaration ? "declaration as written" : "declaration blank"}; ${d.phone ? "phone as written" : "phone blank"}). Empty packer is not invented from shipper. Empty packed date is not invented from ETD or fumigation date. Empty packing place is not invented from POL. Empty packing declaration is not invented from DGD technical name or cargo description. Empty packer phone is not invented from emergency contact. Not a signed IMDG packing certificate. 本危险品装箱证明由智单通按货物档案同源生成，与装箱单、危险品申报分开，非正式签章件；装箱人、装箱日期、装箱地点、装箱声明与装箱人电话未填不编造，不以发货人、ETD、熏蒸日期、起运港、DGD 技术名称、货描或应急电话充当。</p>
      <div class="sign"><div><div class="line">Packer / 装箱人</div></div><div><div class="line">Shipper</div></div><div><div class="line">Date / Place</div></div></div>
    </div>`;
  }

  function buildDn(s) {
    const d = debitOf(s);
    return `<div class="sheet">
      ${head("DEBIT NOTE / 费用确认单", "Homologous freight debit · 海运费与杂费未填不编造", s.ticketNo)}
      <div class="grid2">
        ${cell("Debit Note No.", d.debitNo || "—")}${cell("Invoice Ref.", d.invoiceRef || "—")}
        ${cell("Bill to / Shipper", s.shipper)}${cell("Consignee", s.consignee)}
        ${cell("Vessel / Voyage", (s.vessel || "") + " / " + (s.voyage || ""))}${cell("POL → POD", (s.pol || "") + " → " + (s.pod || ""))}
        ${cell("Container / Seal", cnText(s))}${cell("Currency", d.currency || "—")}
        ${cell("Ocean freight", d.ocean || "—")}${cell("Local charges", d.local || "—")}
        ${cell("Demurrage", d.demurrage || "—")}${cell("Detention", d.detention || "—")}
        ${cell("Amount due", d.totalLabel || "—")}${cell("Ticket / Booking", s.ticketNo)}
      </div>
      ${cargoTableHtml(s, "ci")}
      <p class="clause">This debit note is a SmartDoc homologous draft. Ocean freight, local charges, demurrage and detention are shown only when written (${d.ocean ? "ocean as written" : "ocean blank"}; ${d.local ? "local as written" : "local blank"}; ${d.demurrage ? "demurrage as written" : "demurrage blank"}; ${d.detention ? "detention as written" : "detention blank"}). Amount due is the sum of filled freight items only; empty charges are not invented. Empty invoice ref. is not invented from ticket. Not a tax invoice or signed billing document. 本费用确认由智单通按货物档案同源生成，非正式账单，海运费、杂费、滞期费与滞箱费未填不编造，合计只加已填费用；发票号未填不编造、不以票号充当。</p>
      <div class="sign"><div><div class="line">Bill to</div></div><div><div class="line">Forwarder</div></div><div><div class="line">Date / Place</div></div></div>
    </div>`;
  }

  function buildSwb(s, carrierId) {
    const c = CARRIERS[carrierId] || CARRIERS.generic;
    const no = (c.scac || "SHSE") + String(s.ticketNo || "").replace(/^SH/, "");
    const dg = dgOf(s);
    return `<div class="sheet" style="border-color:${c.color}">
      ${head(c.name + " SEA WAYBILL / 海运单", "Non-negotiable · not a document of title · " + c.name + " 套版 · A4 " + (PRINT_PAGE[c.id] || PRINT_PAGE.generic).margin, s.ticketNo, c.id)}
      <div class="grid2">
        ${cell("Waybill No.", no)}${cell("Booking / Ticket", s.ticketNo)}
        ${cell("Shipper / Exporter", s.shipper)}${cell("Consignee (named)", s.consignee)}
        ${cell("Notify Party", s.notifyParty)}${cell("Place of Receipt / POL", s.pol)}
        ${cell("Port of Discharge / POD", s.pod)}${cell("Container / Seal", cnText(s))}
        ${cell("Vessel / Voyage", (s.vessel || "") + " / " + (s.voyage || ""))}${cell("ETD", s.etd)}
      </div>
      ${cargoTableHtml(s, "bl")}
      <p class="clause">This sea waybill is non-negotiable and is not a document of title. Cargo may be released to the named consignee without surrender of an original bill of lading. Particulars furnished by the shipper. SmartDoc homologous draft — not a signed original. 本海运单不可转让、非正式签章件，与提单 / 电放保函同源。</p>
      ${dg.clause ? `<p class="clause" style="font-weight:700;color:#9a3412">${e(dg.clause)}</p>` : ""}
      <div class="sign"><div><div class="line">Shipper</div></div><div><div class="line">${e(c.name)} / Agent</div></div><div><div class="line">Date / Place</div></div></div>
    </div>`;
  }

  function buildCo(s) {
    const origin = originCountryOf(s);
    const oc = originCriterionOf(s);
    const inv = invoiceOf(s);
    const invNo = inv.invoiceNo;
    const invDate = inv.invoiceDate;
    const cert = coCertOf(s);
    const issuer = coIssuerOf(s);
    return `<div class="sheet">
      ${head("CERTIFICATE OF ORIGIN / 原产地证书", "Homologous COO · Form-style draft · 非正式签证", s.ticketNo)}
      <div class="grid2">
        ${cell("1. Exporter", s.shipper)}${cell("2. Consignee", s.consignee)}
        ${cell("3. Means of transport and route", ((s.vessel || "") + " " + (s.voyage || "")).trim() + " · " + (s.pol || "") + " → " + (s.pod || ""))}${cell("4. Country of origin", origin)}
        ${cell("5. Origin criterion", oc || "—")}${cell("6. Invoice No. / Date", (invNo || "—") + " / " + (invDate ? fmtWhen(invDate) : "—"))}
        ${cell("7. Marks & Nos.", marksOf(s))}${cell("8. Container / Seal", cnText(s))}
        ${cell("9. Certificate No.", cert)}${cell("10. Issuing authority", issuer || "—")}
      </div>
      ${cargoTableHtml(s, "co")}
      <p class="clause">The undersigned hereby declares that the above details and statements are correct; that all the goods were produced in ${e(origin)}. Origin criterion ${e(oc || "not specified")} (WO = wholly obtained, WP = sufficiently worked, PSR = product-specific rule). Certificate ${e(cert)}${issuer ? (" issued by " + e(issuer)) : ""}. Invoice no. and date are shown only when written (${invNo ? "invoice no. as written" : "invoice no. blank"}; ${invDate ? "invoice date as written" : "invoice date blank"}). Empty invoice no. is not invented from ticket. Empty invoice date is not invented as today. 本产地证由智单通按货物档案同源生成，非正式贸促会 / 海关签证件；签证机关、发票号与发票日期未填则留空，不以票号或当天日期充当。</p>
      <div class="sign"><div><div class="line">Exporter</div></div><div><div class="line">${e(issuer || "Issuing authority")}</div></div><div><div class="line">Date / Place</div></div></div>
    </div>`;
  }

  function build(type, s, opts) {
    s = s || {};
    const carrier = (opts && opts.carrier) || s.blCarrier || "generic";
    const blNo = String(s.ticketNo || "").replace("SH", "SHSE");
    if (type === "bl") return buildBl(s, carrier);
    if (type === "pl") return buildPl(s);
    if (type === "vgm") return buildVgm(s);
    if (type === "an") return buildAn(s);
    if (type === "bk") return buildBk(s, carrier);
    if (type === "ci") return buildCi(s);
    if (type === "co") return buildCo(s);
    if (type === "ip") return buildIp(s);
    if (type === "tlx") return buildTlx(s, opts);
    if (type === "swb") return buildSwb(s, carrier);
    if (type === "do") return buildDo(s, carrier);
    if (type === "dn") return buildDn(s);
    if (type === "eir") return buildEir(s, carrier);
    if (type === "dgd") return buildDgd(s);
    if (type === "so") return buildSo(s, carrier);
    if (type === "si") return buildSi(s, carrier);
    if (type === "dr") return buildDr(s, carrier);
    if (type === "poa") return buildPoa(s);
    if (type === "fum") return buildFum(s);
    if (type === "phy") return buildPhy(s);
    if (type === "tra") return buildTra(s, opts);
    if (type === "mf") return buildMf(s, opts);
    if (type === "hc") return buildHc(s);
    if (type === "rel") return buildRel(s);
    if (type === "ncl") return buildNcl(s);
    if (type === "trt") return buildTrt(s);
    if (type === "wpm") return buildWpm(s);
    if (type === "trn") return buildTrn(s);
    if (type === "fe") return buildFe(s);
    if (type === "iqc") return buildIqc(s);
    if (type === "iqp") return buildIqp(s);
    if (type === "cpc") return buildCpc(s);
    if (type === "imp") {
      const regime = String(s.supervisionMode || "").trim();
      const deal = String(s.incoterms || "").trim();
      return `<div class="sheet">
        ${head("中华人民共和国海关进口货物报关单", "Import Customs Declaration · 预录入草稿", s.ticketNo)}
        <div class="grid2">
          ${cell("预录入编号", String(s.impPreNo || "").trim() || "—")}${cell("境内收货人", s.consignee)}
          ${cell("境外发货人", s.shipper)}${cell("提运单号", blNo)}
          ${cell("进境口岸 / POD", s.pod)}${cell("启运港 / POL", s.pol)}
          ${cell("集装箱号 / 封号", cnText(s))}${cell("运输工具", ((s.vessel || "") + " / " + (s.voyage || "")).trim())}
          ${cell("监管方式", regime || "—")}${cell("成交方式", deal || "—")}
          ${cell("申报日期", s.impDate ? fmtWhen(s.impDate) : "—")}${cell("票号", s.ticketNo)}
        </div>
        ${cargoTableHtml(s, "export")}
        <p class="clause">本单为智单通按货物档案同源生成的进口报关草稿，申报前须由报关员核对品名、税号、原产国与成交数量。监管方式与成交方式未填不编造（${regime ? "监管方式已填" : "监管方式空白"}；${deal ? "成交方式已填" : "成交方式空白"}），不默认一般贸易或 FOB。预录入编号与申报日期未填不编造（${String(s.impPreNo || "").trim() ? "预录入已填" : "预录入空白"}；${s.impDate ? "申报日期已填" : "申报日期空白"}），不以票号、2201 或 ETD 充当。非正式海关签章件。</p>
        <div class="sign"><div><div class="line">申报单位</div></div><div><div class="line">报关员</div></div><div><div class="line">申报日期</div></div></div>
      </div>`;
    }
    if (type === "ams") {
      const dg = dgOf(s);
      return `<div class="sheet">
        ${head("US CUSTOMS AMS MANIFEST", "Automated Manifest System · 24-Hour Rule", s.ticketNo)}
        <div class="grid2">
          ${cell("AMS House Bill", String(s.amsNo || "").trim() || "—")}${cell("Master B/L", blNo)}
          ${cell("Shipper", s.shipper)}${cell("Consignee", s.consignee)}
          ${cell("Notify Party (mandatory)", s.notifyParty)}${cell("Last Foreign Port / POL", s.pol)}
          ${cell("Port of Unlading / POD", s.pod)}${cell("Container / Seal", cnText(s))}
        </div>
        ${cargoTableHtml(s, "ams")}
        <p class="clause">AMS must be filed at least 24 hours before cargo is laden aboard the vessel at the foreign port. Empty notify party may trigger a do-not-load (DNL) hold. Empty AMS house bill is not invented from ticket. AMS 舱单号未填不编造、不以票号充当。</p>
        ${dg.clause ? `<p class="clause" style="font-weight:700;color:#9a3412">${e(dg.clause)}</p>` : ""}
      </div>`;
    }
    if (type === "isf") {
      return `<div class="sheet">
      ${head("IMPORTER SECURITY FILING (ISF 10+2)", "U.S. CBP · file 24 hours before loading", s.ticketNo)}
      <div class="grid2">
        ${cell("ISF No.", String(s.isfNo || "").trim() || "—")}${cell("B/L No.", blNo)}
        ${cell("1. Importer of Record", s.consignee)}${cell("2. Consignee", s.consignee)}
        ${cell("3. Seller / Owner", s.shipper)}${cell("4. Manufacturer / Supplier", s.shipper)}
        ${cell("5. Ship to Party", s.consignee)}${cell("6. Country of Origin", originCountryOf(s))}
        ${cell("7. HTSUS", cargoLines(s).map((l) => l.hsCode).filter(Boolean).join(" / ") || s.hsCode)}${cell("8. Container Stuffing Location", s.pol)}
        ${cell("9. Consolidator", s.shipper)}${cell("10. Container No.", cnText(s))}
      </div>
      ${cargoTableHtml(s, "ams")}
      <p class="clause">+2 data elements (stow plan / container status) are filed by the carrier. Commodity: ${e(s.description)}. Packages: ${e(s.packages)}. Empty ISF no. is not invented from ticket. ISF 编号未填不编造、不以票号充当。Empty country of origin is not invented as CHINA.</p>
    </div>`;
    }
    if (type === "export") {
      return `<div class="sheet">
        ${head("中华人民共和国海关出口货物报关单", "Export Customs Declaration · 预录入草稿", s.ticketNo)}
        <div class="grid2">
          ${cell("预录入编号", String(s.exportPreNo || "").trim() || "—")}${cell("境内发货人", s.shipper)}
          ${cell("境外收货人", s.consignee)}${cell("提运单号", blNo)}
          ${cell("集装箱号 / 封号", cnText(s))}${cell("运输路线", (s.pol || "") + " → " + (s.pod || ""))}
        </div>
        ${cargoTableHtml(s, "export")}
        <p class="clause">本单为智单通按货物档案同源生成的报关草稿，申报前须由报关员核对品名、税号与成交数量。预录入编号未填不编造、不以 3102 或票号充当（${String(s.exportPreNo || "").trim() ? "预录入已填" : "预录入空白"}）。</p>
        <div class="sign"><div><div class="line">申报单位</div></div><div><div class="line">报关员</div></div><div><div class="line">申报日期</div></div></div>
      </div>`;
    }
    return `<div class="sheet"><p class="clause">未知单证类型 ${e(type)}</p></div>`;
  }

  const TITLES = { bl: "B/L", ams: "AMS", export: "EXPORT", isf: "ISF", pl: "PACKING", vgm: "VGM", an: "ARRIVAL", bk: "BOOKING", ci: "INVOICE", co: "COO", ip: "POLICY", tlx: "TELEX", swb: "WAYBILL", do: "D/O", dn: "DEBIT", imp: "IMPORT", eir: "EIR", dgd: "DGD", so: "S/O", si: "SI", dr: "D/R", poa: "POA", fum: "FUM", phy: "PHYTO", tra: "TRA", mf: "MANIFEST", hc: "HEALTH", rel: "RELEASE", ncl: "NCL", trt: "TREAT", wpm: "WPM", trn: "TRANSIT", fe: "FORM E", iqc: "IQC", iqp: "IQ AGENCY", cpc: "CPC" };

  function stampHtml(opts, s) {
    opts = opts || {};
    const code = String(opts.shareCode || "").trim();
    const url = String(opts.shareUrl || "").trim();
    if (!code && !url) return "";
    const right = url ? (url.length > 96 ? url.slice(0, 93) + "…" : url) : "打开 view.html 粘贴短码（本机分享簿）";
    return `<div class="sheet-foot"><span>智单通 · ${e(s.ticketNo || "")} · 只读码 ${e(code || "—")}</span><span>${e(right)}</span></div>`;
  }

  function wrap(type, s, opts) {
    opts = opts || {};
    const carrier = (type === "bl" || type === "bk" || type === "swb" || type === "do" || type === "so" || type === "si" || type === "dr") ? (opts.carrier || s.blCarrier || "generic") : "generic";
    const css = cssFor(carrier);
    const bar = `<div class="print-bar no-print"><button type="button" onclick="window.print()">打印 A4（${e((PRINT_PAGE[carrier] || PRINT_PAGE.generic).margin)}）</button></div>`;
    return `<!DOCTYPE html><html lang="zh-CN"><head><meta charset="UTF-8"><title>${TITLES[type] || type}-${e(s.ticketNo)}</title><style>${css}</style></head><body>${bar}${build(type, s, opts)}${stampHtml(opts, s)}</body></html>`;
  }

  function print(type, s, opts) {
    const html = wrap(type, s, opts);
    const win = w.open("", "_blank");
    if (!win) return false;
    win.document.write(html);
    win.document.close();
    win.focus();
    setTimeout(() => {
      try { win.print(); } catch (err) { /* ignore */ }
    }, 350);
    return true;
  }

  function carrierName(id) {
    return (CARRIERS[id] || CARRIERS.generic).name;
  }

  function checkReport(shipment, rows, selected, summary) {
    const labels = { bl: "B/L", ams: "AMS", export: "报关单", isf: "ISF", pl: "装箱单", vgm: "VGM", an: "到货通知", bk: "订舱确认", ci: "商业发票", co: "产地证", ip: "保险单", tlx: "电放保函", swb: "海运单", do: "提货单", dn: "费用确认", imp: "进口报关", eir: "设备交接", dgd: "危险品申报", so: "装货单", si: "补料", dr: "码头收据", poa: "报关委托", fum: "熏蒸证", phy: "植物检疫证", tra: "电放申请", mf: "舱单预配", hc: "卫生证", rel: "放行单", ncl: "核注清单", trt: "检疫处理单", wpm: "木质包装声明", trn: "转关单", fe: "Form E", iqc: "入境检验检疫证明", iqp: "委托报检协议", cpc: "危险品装箱证明" };
    const body = (rows || [])
      .map((row) => {
        const cells = selected.map((d) => `<td>${e(row[d] || "")}</td>`).join("");
        const st = row.hasEmpty ? "缺失" : row.mismatch || row.sourceMismatch ? "不一致" : row.ruleWarn ? "规则" : row.stale ? "过期" : "通过";
        return `<tr><td>${e(row.label)}</td><td>${e(row.source)}</td>${cells}<td>${st}</td></tr>`;
      })
      .join("");
    return `<!DOCTYPE html><html lang="zh-CN"><head><meta charset="UTF-8"><title>校验报告 ${e(shipment.ticketNo)}</title><style>${cssFor("generic")}</style></head><body>
      <div class="sheet">
        ${head("装船前一致性校验报告", summary || "", shipment.ticketNo)}
        <table class="cargo"><thead><tr><th>字段</th><th>货物档案</th>${selected.map((d) => `<th>${labels[d] || d}</th>`).join("")}<th>结论</th></tr></thead><tbody>${body}</tbody></table>
        <p class="clause">本报告由智单通根据已生成单证快照与当前档案比对生成，不替代人工签章与正式申报。</p>
      </div></body></html>`;
  }

  w.SmartDocs = { build, wrap, print, checkReport, CSS, cssFor, CARRIERS, PRINT_PAGE, carrierName, vgmOf, vgmList, etaOf, TITLES, stampHtml, ownerCode, carrierFromOwner, OWNER_CARRIER, marksOf, containersOf, cnText, invoiceOf, originCountryOf, originCriterionOf, dgOf, anEml, coCertOf, coIssuerOf, insuranceOf, tlxOf, doOf, debitOf, eirOf, dgdOf, soOf, siOf, drOf, poaOf, fumOf, phyOf, traOf, mfOf, hcOf, relOf, nclOf, trtOf, wpmOf, trnOf, feOf, iqcOf, iqpOf, cpcOf };
})(window);
