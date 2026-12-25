(function (w) {
  const FIELD_META = [
    { key: "shipper", label: "发货人 / Shipper", required: true },
    { key: "consignee", label: "收货人 / Consignee", required: true },
    { key: "notifyParty", label: "通知方 / Notify Party", required: true },
    { key: "containerNo", label: "柜号 / Container No.", required: true },
    { key: "sealNo", label: "封号 / Seal No.", required: false },
    { key: "hsCode", label: "HS编码 / HS Code", required: true },
    { key: "description", label: "品名 / Description", required: true },
    { key: "packages", label: "件数 / Packages", required: true },
    { key: "grossWeight", label: "毛重 / Gross Weight", required: true },
    { key: "netWeight", label: "净重 / Net Weight", required: false },
    { key: "volume", label: "体积 / Volume", required: false },
    { key: "pol", label: "起运港 / POL", required: true },
    { key: "pod", label: "目的港 / POD", required: true },
    { key: "vessel", label: "船名 / Vessel", required: false },
    { key: "voyage", label: "航次 / Voyage", required: false },
    { key: "etd", label: "开船时间 / ETD", required: false },
    { key: "eta", label: "预计到港 / ETA", required: false },
    { key: "tareWeight", label: "箱皮重 / Tare", required: false },
    { key: "marks", label: "唛头 / Marks", required: false },
    { key: "currency", label: "币种 / Currency", required: false },
    { key: "incoterms", label: "贸易条款 / Incoterms", required: false },
    { key: "originCountry", label: "原产国 / Country of Origin", required: false },
    { key: "originCriterion", label: "原产地标准 / Origin Criterion", required: false },
    { key: "imoClass", label: "危险品类别 / IMO Class", required: false },
    { key: "unNumber", label: "联合国编号 / UN No.", required: false },
    { key: "packingGroup", label: "包装等级 / Packing Group", required: false },
    { key: "taxRate", label: "税率 / Tax Rate %", required: false },
    { key: "discount", label: "折扣 / Discount", required: false },
    { key: "coCertNo", label: "产地证号 / COO Certificate No.", required: false },
    { key: "coIssuer", label: "签证机关 / Issuing Authority", required: false },
    { key: "insuredValue", label: "保险金额 / Amount Insured", required: false },
    { key: "coverClause", label: "险别 / Cover", required: false },
    { key: "insurer", label: "保险公司 / Insurer", required: false },
    { key: "premiumRate", label: "保险费率 / Premium Rate %", required: false },
    { key: "premium", label: "保费 / Premium", required: false },
    { key: "blOriginals", label: "B/L 正本份数 / Original B/L Copies", required: false },
    { key: "telexReason", label: "电放原因 / Telex Reason", required: false },
    { key: "assured", label: "被保险人 / Assured", required: false },
    { key: "claimPlace", label: "赔付地 / Claims Payable At", required: false },
    { key: "doValidThru", label: "提货有效期 / D/O Valid Through", required: false },
    { key: "doTerminal", label: "提货码头 / Terminal CY", required: false },
    { key: "oceanFreight", label: "海运费 / Ocean Freight", required: false },
    { key: "localCharges", label: "本地杂费 / Local Charges", required: false },
    { key: "demurrage", label: "滞期费 / Demurrage", required: false },
    { key: "detention", label: "滞箱费 / Detention", required: false },
    { key: "supervisionMode", label: "监管方式 / Customs Regime", required: false },
    { key: "eirGateAt", label: "进/出场时间 / Gate In-Out", required: false },
    { key: "eirTrucker", label: "车队 / Trucker", required: false },
    { key: "eirDamage", label: "箱况 / Condition", required: false },
    { key: "containerType", label: "箱型 / Size Type", required: false },
    { key: "dgFlashPoint", label: "闪点 / Flash Point", required: false },
    { key: "dgContact", label: "应急联系 / 24h Contact", required: false },
    { key: "dgTechName", label: "技术名称 / Technical Name", required: false },
    { key: "soCyClosing", label: "截关 / CY Closing", required: false },
    { key: "soSiCutoff", label: "补料截关 / SI Cutoff", required: false },
    { key: "soPier", label: "装货码头 / Loading Pier", required: false },
    { key: "siRemarks", label: "补料备注 / SI Remarks", required: false },
    { key: "siVgmCutoff", label: "VGM 截关 / VGM Cutoff", required: false },
    { key: "drReceivedAt", label: "收货时间 / Dock Received", required: false },
    { key: "drClerk", label: "收货员 / Dock Clerk", required: false },
    { key: "drPlate", label: "车牌 / Truck Plate", required: false },
    { key: "poaBroker", label: "报关行 / Customs Broker", required: false },
    { key: "poaScope", label: "委托事项 / Entrustment", required: false },
    { key: "poaValidThru", label: "委托有效期 / POA Valid Through", required: false },
    { key: "poaCustomsNo", label: "海关编号 / Customs Registration", required: false },
    { key: "fumCertNo", label: "熏蒸证书号 / Fumigation Cert No.", required: false },
    { key: "fumMethod", label: "熏蒸方法 / Treatment", required: false },
    { key: "fumigator", label: "熏蒸单位 / Fumigator", required: false },
    { key: "fumDate", label: "熏蒸日期 / Treatment Date", required: false },
    { key: "fumChemical", label: "熏蒸药剂 / Fumigant", required: false },
    { key: "phyCertNo", label: "植检证书号 / Phytosanitary Cert No.", required: false },
    { key: "phyIssuer", label: "植检机关 / NPPO", required: false },
    { key: "phyPlace", label: "检验地点 / Place of Inspection", required: false },
    { key: "phyDate", label: "植检日期 / Inspection Date", required: false },
    { key: "phyAddDecl", label: "植检附加声明 / Additional Declaration", required: false },
    { key: "traReason", label: "电放申请原因 / Telex Application Reason", required: false },
    { key: "traOffice", label: "电放办理处 / Carrier Office", required: false },
    { key: "traRequestedAt", label: "电放申请日期 / Application Date", required: false },
    { key: "traPhone", label: "电放申请人电话 / Applicant Phone", required: false },
    { key: "mfPlace", label: "舱单签发地 / Manifest Place", required: false },
    { key: "mfRemarks", label: "舱单备注 / Manifest Remarks", required: false },
    { key: "hcCertNo", label: "卫生证号 / Health Certificate No.", required: false },
    { key: "hcIssuer", label: "卫生证签证机关 / Health Certificate Issuer", required: false },
    { key: "hcPlace", label: "卫生证签发地 / Place of Issue", required: false },
    { key: "hcDate", label: "卫生证日期 / Health Certificate Date", required: false },
    { key: "hcLabNo", label: "卫生证实验室编号 / Laboratory No.", required: false },
    { key: "relCustoms", label: "关区 / Customs District", required: false },
    { key: "relDeclarant", label: "申报人代码 / Declarant Code", required: false },
    { key: "relDate", label: "放行日期 / Release Date", required: false },
    { key: "relRemark", label: "放行备注 / Release Remarks", required: false },
    { key: "relWriteOff", label: "核销编号 / Write-off No.", required: false },
    { key: "nclBookNo", label: "账册号 / Bonded Book No.", required: false },
    { key: "nclSite", label: "申报地海关 / Declaration Customs", required: false },
    { key: "nclFlag", label: "进出口标志 / IE Flag", required: false },
    { key: "nclRemark", label: "核注备注 / NCL Remarks", required: false },
    { key: "mfDeclarant", label: "舱单申报人代码 / Manifest Declarant", required: false },
    { key: "trtMethod", label: "检疫处理方法 / Quarantine Treatment Method", required: false },
    { key: "trtChemical", label: "检疫处理药剂 / Quarantine Treatment Chemical", required: false },
    { key: "trtPlace", label: "检疫处理地点 / Place of Treatment", required: false },
    { key: "trtDate", label: "检疫处理日期 / Quarantine Treatment Date", required: false },
    { key: "trtFacility", label: "检疫处理单位 / Treatment Facility", required: false },
    { key: "wpmDecl", label: "木质包装声明 / Wood Packaging Declaration", required: false },
    { key: "wpmMark", label: "木质包装标识 / ISPM-15 Mark", required: false },
    { key: "wpmIssuer", label: "木质包装声明人 / WPM Declarant", required: false },
    { key: "wpmDate", label: "木质包装声明日期 / WPM Date", required: false },
    { key: "wpmType", label: "木质包装类型 / Wood Packaging Type", required: false },
    { key: "trnSealNo", label: "关封号 / Customs Seal No.", required: false },
    { key: "trnPort", label: "转关口岸 / Transit Port", required: false },
    { key: "trnEntry", label: "进境地海关 / Entry Customs", required: false },
    { key: "trnDest", label: "指运地海关 / Destination Customs", required: false },
    { key: "trnRemark", label: "转关备注 / Transit Remarks", required: false },
    { key: "trnVehicle", label: "转关运输工具 / Transit Conveyance", required: false },
    { key: "feCertNo", label: "Form E 证书号 / Form E Certificate No.", required: false },
    { key: "feIssuer", label: "Form E 签证机关 / Form E Issuing Authority", required: false },
    { key: "iqcCertNo", label: "入境检验检疫证号 / Entry IQ Certificate No.", required: false },
    { key: "iqcIssuer", label: "入境检验检疫机关 / Entry IQ Authority", required: false },
    { key: "iqcPlace", label: "入境检验检疫地点 / Entry IQ Place", required: false },
    { key: "iqcDate", label: "入境检验检疫日期 / Entry IQ Date", required: false },
    { key: "iqcLabNo", label: "入境检验检疫实验室编号 / Entry IQ Lab No.", required: false },
    { key: "iqpBroker", label: "委托报检单位 / IQ Agent", required: false },
    { key: "iqpScope", label: "报检委托事项 / IQ Agency Scope", required: false },
    { key: "iqpValidThru", label: "报检委托有效期 / IQ Agency Valid Thru", required: false },
    { key: "iqpRegNo", label: "报检备案号 / IQ Registration No.", required: false },
    { key: "iqpOfficer", label: "报检员 / IQ Officer", required: false },
    { key: "cpcPacker", label: "装箱人 / Container Packer", required: false },
    { key: "cpcPackedAt", label: "装箱日期 / Packed Date", required: false },
    { key: "cpcPlace", label: "装箱地点 / Packing Place", required: false },
    { key: "cpcDecl", label: "装箱声明 / Packing Declaration", required: false },
    { key: "cpcPhone", label: "装箱人电话 / Packer Phone", required: false },
    { key: "iqcPurpose", label: "货物用途 / Cargo Purpose", required: false },
    { key: "iqpPhone", label: "报检联系电话 / IQ Contact Phone", required: false },
    { key: "trnCarrier", label: "转关承运人 / Transit Carrier", required: false },
    { key: "feCriterion", label: "Form E 原产地标准 / Form E Origin Criterion", required: false },
    { key: "hcPurpose", label: "卫生证用途 / Health Certificate Purpose", required: false },
    { key: "invoiceNo", label: "发票号 / Invoice No.", required: false },
    { key: "invoiceDate", label: "发票日期 / Invoice Date", required: false },
    { key: "feImporter", label: "Form E 进口商 / Form E Importer", required: false },
    { key: "feProducer", label: "Form E 生产商 / Form E Producer", required: false },
    { key: "impPreNo", label: "预录入编号 / Import Pre-entry No.", required: false },
    { key: "impDate", label: "进口申报日期 / Import Declaration Date", required: false },
    { key: "phyDest", label: "植检到货国 / Phyto Destination Country", required: false },
    { key: "iqcResult", label: "检验检疫结论 / IQ Result", required: false },
    { key: "poaPhone", label: "报关委托电话 / POA Phone", required: false },
    { key: "wpmQty", label: "木质包装件数 / Wood Packaging Qty", required: false },
    { key: "nclContract", label: "核注合同号 / NCL Contract No.", required: false },
    { key: "relChannel", label: "放行通道 / Release Channel", required: false },
    { key: "vgmMethod", label: "VGM 称重方法 / Weighing Method", required: false },
    { key: "ipPolicyNo", label: "保险单号 / Policy No.", required: false },
    { key: "exportPreNo", label: "出口预录入编号 / Export Pre-entry No.", required: false },
    { key: "amsNo", label: "AMS 舱单号 / AMS House Bill", required: false },
    { key: "isfNo", label: "ISF 编号 / ISF No.", required: false },
    { key: "fumDosage", label: "熏蒸药剂用量 / Fumigant Dosage", required: false },
    { key: "trtDuration", label: "检疫处理时长 / Treatment Duration", required: false },
    { key: "iqpEmail", label: "报检邮箱 / IQ Email", required: false },
    { key: "doPickupAt", label: "提货时间 / Pickup Time", required: false },
    { key: "plPacker", label: "装箱单装箱人 / Packing List Packer", required: false },
    { key: "phyTreatment", label: "植检处理方法 / Phyto Treatment", required: false },
    { key: "hcInspector", label: "卫生证检验员 / Health Inspector", required: false },
    { key: "dgdEmsn", label: "危险品应急编号 / EMSN", required: false },
    { key: "debitNo", label: "费用确认单号 / Debit Note No.", required: false },
    { key: "soNo", label: "装货单号 / S/O No.", required: false },
    { key: "siNo", label: "补料编号 / SI No.", required: false },
    { key: "eirNo", label: "设备交接单号 / EIR No.", required: false },
    { key: "iqpNo", label: "报检协议编号 / IQ Agency No.", required: false },
    { key: "dgdNo", label: "危险品申报编号 / DGD No.", required: false },
    { key: "poaNo", label: "报关委托编号 / POA No.", required: false },
    { key: "bkNo", label: "订舱确认号 / Booking No.", required: false },
    { key: "blNo", label: "提单号 / B/L No.", required: false },
    { key: "drNo", label: "码头收据编号 / D/R No.", required: false },
    { key: "fumNo", label: "熏蒸内部编号 / Fumigation Ref.", required: false },
    { key: "phyNo", label: "植检内部编号 / Phyto Ref.", required: false },
    { key: "traNo", label: "电放申请编号 / Telex Application No.", required: false },
    { key: "mfNo", label: "舱单预配编号 / Manifest No.", required: false },
    { key: "hcNo", label: "卫生证内部编号 / Health Ref.", required: false },
    { key: "relNo", label: "放行单编号 / Release No.", required: false },
    { key: "nclNo", label: "核注清单编号 / NCL No.", required: false },
    { key: "trtNo", label: "检疫处理编号 / Treatment Ref.", required: false },
    { key: "wpmNo", label: "木质包装声明编号 / WPM Ref.", required: false },
    { key: "trnNo", label: "转关单编号 / Transit Ref.", required: false },
    { key: "feNo", label: "Form E 内部编号 / Form E Ref.", required: false },
    { key: "iqcNo", label: "入境检验检疫内部编号 / IQC Ref.", required: false },
    { key: "cpcNo", label: "危险品装箱证明编号 / CPC No.", required: false },
  ];

  const ALIASES = {
    ticketNo: ["ticket", "票号", "booking", "booking no", "bookingno", "ref", "reference", "托书号"],
    shipper: ["shipper", "发货人", "托运人", "exporter", "shipper name", "境内发货人", "卖方", "seller"],
    consignee: ["consignee", "收货人", "importer", "境外收货人", "买方", "buyer"],
    notifyParty: ["notify", "notify party", "notifyparty", "通知方", "通知人"],
    containerNo: ["container", "container no", "containerno", "柜号", "箱号", "集装箱号", "cntr"],
    sealNo: ["seal", "seal no", "sealno", "封号", "铅封"],
    hsCode: ["hs", "hs code", "hscode", "hts", "htsus", "商品编码", "海关编码", "hs编码", "税号"],
    description: ["description", "goods", "cargo", "commodity", "品名", "货名", "货物名称", "商品名称"],
    packages: ["packages", "package", "pkgs", "qty", "quantity", "件数", "包装", "cartons", "ctns"],
    grossWeight: ["gross weight", "grossweight", "gw", "weight", "毛重"],
    netWeight: ["net weight", "netweight", "nw", "net wt", "n.w.", "n.w", "净重"],
    volume: ["volume", "cbm", "measurement", "meas", "体积", "尺码"],
    pol: ["pol", "port of loading", "loading port", "place of receipt", "起运港", "装货港", "发运港"],
    pod: ["pod", "port of discharge", "discharge port", "port of destination", "destination", "目的港", "卸货港", "指运港"],
    vessel: ["vessel", "vessel name", "vsl", "船名", "船名航次"],
    voyage: ["voyage", "voy", "voyage no", "航次"],
    etd: ["etd", "etd date", "sailing", "departure", "开船", "开船日", "预计开船"],
    eta: ["eta", "eta date", "arrival", "eta time", "到港", "预计到港", "到港日"],
    tareWeight: ["tare", "tare weight", "tareweight", "皮重", "箱皮重", "柜皮"],
    marks: ["marks", "shipping marks", "shipping mark", "marks & nos", "marks and nos", "marks nos", "marksno", "唛头", "嘜头", "麦头"],
    currency: ["currency", "curr", "ccy", "币种", "货币", "币别"],
    incoterms: ["incoterms", "incoterm", "trade terms", "price term", "贸易条款", "成交方式", "价格条款"],
    originCountry: ["country of origin", "origin country", "origin", "coo", "原产国", "原产地", "产地", "原产国别"],
    originCriterion: ["origin criterion", "origin criteria", "原产地标准", "原产地规则"],
    feCriterion: ["form e criterion", "form e origin criterion", "asean criterion", "asean origin criterion", "Form E 原产地标准", "东盟产地证标准", "东盟原产地标准"],
    imoClass: ["imo class", "imo", "hazard class", "class no", "危险品类别", "危类", "危品类别"],
    unNumber: ["un number", "un no", "unno", "un code", "联合国编号", "危品编号"],
    packingGroup: ["packing group", "pg", "pack group", "包装等级", "包装类别"],
    taxRate: ["tax rate", "taxrate", "vat", "gst", "税率", "增值税率"],
    discount: ["discount", "rebate", "折扣", "减让"],
    coCertNo: ["certificate no", "certificate number", "coo no", "form a no", "产地证号", "证书号", "原产地证书号"],
    coIssuer: ["issuing authority", "competent authority", "chamber", "签证机关", "签证机构", "贸促会"],
    insuredValue: ["insured value", "amount insured", "sum insured", "insurance amount", "保险金额", "保额"],
    coverClause: ["cover", "clause", "icc", "conditions", "险别", "保险条款", "承保险别"],
    insurer: ["insurer", "underwriter", "insurance company", "保险公司", "保险人"],
    premiumRate: ["premium rate", "insurance rate", "rate of premium", "费率", "保险费率", "保费率"],
    premium: ["premium", "insurance premium", "保费", "保险费", "premium amount"],
    blOriginals: ["original bl", "originals", "no of originals", "number of originals", "bl copies", "正本份数", "提单份数", "正本"],
    telexReason: ["telex reason", "release reason", "reason for telex", "电放原因", "电放事由"],
    assured: ["assured", "insured name", "the assured", "被保险人", "投保人"],
    claimPlace: ["claims payable at", "claim payable at", "place of claim", "claims payable", "赔付地", "赔付地点", "理赔地"],
    doValidThru: ["do validity", "valid through", "valid till", "do expiry", "有效期", "提货有效期"],
    doTerminal: ["terminal cy", "pickup terminal", "cy terminal", "码头", "堆场", "提货码头"],
    oceanFreight: ["ocean freight", "oceanfreight", "o/f", "海运费", "海运运费"],
    localCharges: ["local charges", "origin charges", "thc", "杂费", "本地费用", "港杂费"],
    demurrage: ["demurrage", "demurrage fee", "滞期费", "滞期"],
    detention: ["detention", "detention fee", "滞箱费", "滞箱"],
    supervisionMode: ["supervision mode", "customs regime", "trade mode", "监管方式", "贸易方式"],
    eirGateAt: ["gate in", "gate out", "gate time", "in out time", "进场时间", "出场时间", "进出场时间"],
    eirTrucker: ["trucker", "haulier", "hauler", "truck co", "车队", "拖车", "拖车公司"],
    eirDamage: ["container condition", "box condition", "damage", "箱况", "残损", "残损情况"],
    containerType: ["size type", "iso type", "container type", "box type", "箱型", "柜型", "箱尺寸"],
    dgFlashPoint: ["flash point", "flashpoint", "fp", "闪点"],
    dgContact: ["24h contact", "emergency contact", "dg contact", "应急电话", "应急联系"],
    dgTechName: ["technical name", "tech name", "proper technical name", "技术名称"],
    soCyClosing: ["cy closing", "cy close", "cy cutoff", "port closing", "截关时间", "码头截关", "截关"],
    soSiCutoff: ["si cutoff", "si cut-off", "si cut off", "shipping instruction cutoff", "补料截关", "补料截止"],
    soPier: ["loading pier", "loading berth", "loading terminal", "load pier", "装货码头", "装货泊位", "装货堆场"],
    siRemarks: ["si remarks", "si remark", "shipping instruction remarks", "补料备注", "补料说明"],
    siVgmCutoff: ["vgm cutoff", "vgm cut-off", "vgm cut off", "vgm closing", "VGM截关", "VGM截止", "vgm截关"],
    drReceivedAt: ["dock received", "received at dock", "cargo received", "收货时间", "码头收货", "收货日期"],
    drClerk: ["dock clerk", "receiving clerk", "tare clerk", "收货员", "理货员", "码头收货员"],
    drPlate: ["truck plate", "licence plate", "license plate", "vehicle plate", "plate no", "车牌号", "货车车牌", "车牌"],
    poaBroker: ["customs broker", "customs agent", "申报单位", "报关行", "被委托单位", "报关企业"],
    poaScope: ["poa scope", "entrustment", "agency scope", "委托事项", "代理事项"],
    poaValidThru: ["poa validity", "poa valid through", "poa expiry", "委托有效期", "报关委托有效期"],
    poaCustomsNo: ["customs registration", "customs registration no", "broker customs code", "海关注册编码", "海关编号", "经营单位编码"],
    fumCertNo: ["fumigation cert", "fumigation certificate no", "熏蒸证书号", "熏蒸证号"],
    fumMethod: ["fumigation method", "treatment method", "熏蒸方法", "处理方式"],
    fumigator: ["fumigator", "fumigation company", "treatment company", "熏蒸单位", "熏蒸公司"],
    fumDate: ["fumigation date", "treatment date", "date of fumigation", "熏蒸日期", "处理日期"],
    fumChemical: ["fumigant", "fumigant name", "chemical name", "药剂名称", "熏蒸药剂"],
    phyCertNo: ["phytosanitary cert", "phytosanitary certificate no", "phytosanitary no", "plant health cert", "植物检疫证书号", "植检证号", "植检证书号"],
    phyIssuer: ["nppo", "plant quarantine authority", "phytosanitary authority", "植物检疫机关", "植检机关", "出入境检验检疫"],
    phyPlace: ["place of inspection", "inspection place", "检验地点", "植检地点"],
    phyDate: ["phytosanitary date", "plant inspection date", "植检日期", "植物检疫日期"],
    phyAddDecl: ["additional declaration", "additional decls", "附加声明", "补充声明"],
    traReason: ["telex application reason", "tra reason", "电放申请原因", "申请电放原因"],
    traOffice: ["carrier office", "telex office", "电放办理处", "船司办事处"],
    traRequestedAt: ["telex application date", "tra date", "电放申请日期", "申请电放日期"],
    traPhone: ["applicant phone", "tra phone", "telex application phone", "申请人电话", "电放申请电话"],
    mfPlace: ["manifest place", "place of issue of manifest", "舱单签发地", "预配签发地"],
    mfRemarks: ["manifest remarks", "cargo manifest remarks", "舱单备注", "预配备注"],
    hcCertNo: ["health certificate no", "health cert no", "sanitary certificate no", "卫生证书号码", "卫生证号", "卫生证编号"],
    hcIssuer: ["health certificate issuer", "sanitary issuer", "卫生证签证机关", "卫生证签发机关"],
    hcPlace: ["health certificate place", "place of sanitary issue", "卫生证签发地", "卫生证地点"],
    hcDate: ["health certificate date", "sanitary date", "卫生证日期", "卫生证签发日期"],
    hcLabNo: ["laboratory no", "lab no", "laboratory number", "lab number", "实验室编号", "卫生证实验室编号", "实验室号"],
    hcPurpose: ["health certificate purpose", "health intended use", "sanitary purpose", "卫生证用途", "卫生用途"],
    relCustoms: ["customs district", "customs area", "guanqu", "关区", "海关关区"],
    relDeclarant: ["declarant code", "declarant no", "申报人代码", "报关申报人代码"],
    relDate: ["release date", "customs release date", "放行日期", "海关放行日期"],
    relRemark: ["release remarks", "release remark", "放行备注", "放行说明"],
    relWriteOff: ["write-off no", "writeoff no", "write off number", "write-off number", "核销编号", "核销号"],
    nclBookNo: ["ncl book no", "bonded book no", "processing book no", "handbook no", "账册号", "手册号", "核注账册"],
    nclSite: ["ncl site", "declaration customs", "申报地海关", "核注申报地"],
    nclFlag: ["ie flag", "import export flag", "进出口标志", "ncl flag"],
    nclRemark: ["ncl remarks", "ncl remark", "bonded inventory remarks", "核注备注", "核注说明"],
    mfDeclarant: ["manifest declarant", "manifest declarant code", "mf declarant", "舱单申报人代码", "预配申报人代码"],
    trtMethod: ["quarantine treatment method", "phytosanitary treatment method", "检疫处理方法", "检疫处理方式"],
    trtChemical: ["quarantine treatment chemical", "phytosanitary treatment chemical", "检疫处理药剂", "检疫药剂"],
    trtPlace: ["quarantine treatment place", "place of quarantine treatment", "phytosanitary treatment place", "检疫处理地点"],
    trtDate: ["quarantine treatment date", "phytosanitary treatment date", "检疫处理日期"],
    trtFacility: ["quarantine treatment facility", "quarantine treatment company", "phytosanitary treatment facility", "检疫处理单位", "检疫处理公司"],
    wpmDecl: ["ispm-15 declaration", "wood packaging declaration", "wpm declaration", "木质包装声明", "木质包装声明内容"],
    wpmMark: ["ispm-15 mark", "ippc mark", "wood packaging mark", "木质包装标识", "ippc标识"],
    wpmIssuer: ["wood packaging declarant", "wpm issuer", "木质包装声明人"],
    wpmDate: ["wood packaging date", "ispm-15 date", "木质包装声明日期"],
    wpmType: ["wood packaging type", "wpm type", "ispm-15 type", "木质包装类型", "木质包装种类"],
    trnSealNo: ["customs seal no", "customs seal number", "transit seal no", "transit seal", "关封号", "转关关封号"],
    trnPort: ["transit port", "transit customs port", "place of transit", "转关口岸", "转关地"],
    trnEntry: ["entry customs", "customs of entry", "inward customs", "进境地海关", "进境地"],
    trnDest: ["destination customs", "customs of destination", "指运地海关", "指运地"],
    trnRemark: ["transit remarks", "transit remark", "trn remarks", "转关备注", "转关说明"],
    trnVehicle: ["transit vehicle", "transit conveyance", "transit transport", "转关运输工具", "转关运输工具名称"],
    feCertNo: ["form e no", "form e number", "form e certificate no", "asean form e no", "东盟产地证号", "form e证书号", "form e证号"],
    feIssuer: ["form e issuer", "form e issuing authority", "form e chamber", "form e签证机关", "东盟产地证签证机关"],
    iqcCertNo: ["entry iq certificate no", "entry inspection certificate no", "入境货物检验检疫证明号", "入境检验检疫证号", "入境通关单号"],
    iqcIssuer: ["entry iq authority", "entry inspection authority", "入境检验检疫机关", "入境检验检疫机构"],
    iqcPlace: ["entry iq place", "entry inspection place", "入境检验检疫地点", "入境检验地点"],
    iqcDate: ["entry iq date", "entry inspection date", "入境检验检疫日期", "入境检验日期"],
    iqcLabNo: ["entry iq lab no", "entry inspection lab no", "入境检验检疫实验室编号", "入境实验室编号"],
    iqpBroker: ["ciq broker", "inspection quarantine agent", "iq agent", "委托报检单位", "报检企业", "报检代理"],
    iqpScope: ["iq agency scope", "inspection agency scope", "报检委托事项", "报检事项"],
    iqpValidThru: ["iq agency valid thru", "iq poa expiry", "报检委托有效期", "报检有效期"],
    iqpRegNo: ["iq registration no", "ciq registration no", "报检备案号", "报检登记号"],
    iqpOfficer: ["iq officer", "ciq officer", "inspection officer name", "报检员", "报检员姓名"],
    cpcPacker: ["container packer", "dg packer", "packing certificate packer", "危险品装箱人", "装箱证明装箱人"],
    cpcPackedAt: ["container packed date", "dg packed date", "packing certificate date", "危险品装箱日期", "装箱证明日期"],
    cpcPlace: ["container packing place", "dg packing place", "危险品装箱地点", "装箱证明地点"],
    cpcDecl: ["container packing declaration", "dg packing declaration", "危险品装箱声明", "装箱证明声明"],
    cpcPhone: ["packer phone", "container packer phone", "packing certificate phone", "装箱人电话", "装箱证明电话"],
    iqcPurpose: ["cargo purpose", "intended use", "entry cargo purpose", "货物用途", "入境货物用途"],
    iqpPhone: ["iq contact phone", "iq agency phone", "报检联系电话", "报检电话"],
    trnCarrier: ["transit carrier", "transit operator", "transit haulier", "转关承运人", "转关承运人名称"],
    invoiceNo: ["invoice no", "invoice number", "commercial invoice no", "发票号", "商业发票号", "发票号码"],
    invoiceDate: ["invoice date", "commercial invoice date", "发票日期", "商业发票日期"],
    feImporter: ["form e importer", "asean importer", "Form E 进口商", "东盟产地证进口商"],
    feProducer: ["form e producer", "asean producer", "Form E 生产商", "东盟产地证生产商"],
    impPreNo: ["pre-entry no", "preentry no", "customs pre-entry", "预录入编号", "预录入号"],
    impDate: ["import declaration date", "import date", "申报日期", "进口申报日期"],
    phyDest: ["phyto destination", "phytosanitary destination", "plant quarantine destination", "植检到货国", "植物检疫到货国"],
    iqcResult: ["entry iq result", "inspection result", "iq conclusion", "检验检疫结论", "入境检验检疫结论", "检疫结论"],
    poaPhone: ["poa phone", "customs broker phone", "报关委托电话", "报关行电话"],
    wpmQty: ["wood packaging qty", "wood packaging quantity", "wpm packages", "木质包装件数", "木质包装数量"],
    nclContract: ["ncl contract", "ncl contract no", "bonded contract", "核注合同号", "加工合同号"],
    relChannel: ["release channel", "customs channel", "放行通道", "通关通道"],
    vgmMethod: ["weighing method", "vgm method", "称重方法", "VGM 方法"],
    ipPolicyNo: ["policy no", "policy number", "insurance policy no", "marine policy no", "保单号", "保险单号"],
    exportPreNo: ["export pre-entry no", "export preentry", "出口预录入编号", "出口预录入号"],
    amsNo: ["ams house bill", "ams no", "ams number", "ams ref", "AMS 舱单号", "AMS编号"],
    isfNo: ["isf no", "isf number", "isf ref", "ISF 编号", "ISF号"],
    fumDosage: ["fumigant dosage", "fumigation dosage", "药剂用量", "熏蒸剂量", "熏蒸用量"],
    trtDuration: ["treatment duration", "quarantine duration", "处理时长", "检疫处理时长"],
    iqpEmail: ["iq email", "iq contact email", "报检邮箱", "报检电子邮箱"],
    doPickupAt: ["pickup time", "pickup at", "delivery pickup", "提货时间", "提货时刻"],
    plPacker: ["packing list packer", "packed by", "装箱单装箱人", "装箱人姓名"],
    phyTreatment: ["phyto treatment", "phytosanitary treatment", "植检处理方法", "植物检疫处理"],
    hcInspector: ["health inspector", "sanitary inspector", "卫生证检验员", "卫生检验员"],
    dgdEmsn: ["emsn", "ems no", "emergency schedule", "应急编号", "危险品应急编号"],
    debitNo: ["debit note no", "debit no", "费用确认单号", "debit number"],
    soNo: ["shipping order no", "so no", "装货单号", "S/O 编号"],
    siNo: ["shipping instruction no", "si no", "补料编号", "SI 编号"],
    eirNo: ["eir no", "eir number", "设备交接单号", "EIR 编号"],
    iqpNo: ["iq agency no", "iqp no", "报检协议编号", "委托报检编号"],
    dgdNo: ["dgd no", "dgd number", "危险品申报编号", "DGD 编号"],
    poaNo: ["poa no", "poa number", "报关委托编号", "报关委托书号"],
    bkNo: ["booking confirmation no", "booking confirmation number", "订舱确认号"],
    blNo: ["bill of lading no", "b/l no", "bl no", "bl number", "ocean bl", "提单号", "提运单号", "海运提单号"],
    drNo: ["dock receipt no", "d/r no", "dr no", "码头收据编号", "码头收据号"],
    fumNo: ["fumigation ref", "fumigation reference", "fumigation internal no", "熏蒸内部编号", "熏蒸编号"],
    phyNo: ["phyto ref", "phytosanitary ref", "phytosanitary internal no", "植检内部编号", "植检编号"],
    traNo: ["telex application no", "tra no", "电放申请编号", "电放申请号"],
    mfNo: ["manifest no", "manifest number", "pre-stow no", "舱单预配编号", "预配舱单号"],
    hcNo: ["health ref", "health internal no", "卫生证内部编号", "卫生证编号"],
    relNo: ["release no", "customs release no", "放行单编号", "放行单号"],
    nclNo: ["ncl no", "ncl number", "核注清单编号", "核注清单号"],
    trtNo: ["treatment ref", "quarantine treatment no", "检疫处理编号", "处理单编号"],
    wpmNo: ["wpm ref", "wood packaging ref", "木质包装声明编号", "木质包装编号"],
    trnNo: ["transit ref", "transit declaration no", "转关单编号", "转关单号"],
    feNo: ["form e ref", "form e internal no", "Form E 内部编号"],
    iqcNo: ["iqc ref", "entry iq internal no", "入境检验检疫内部编号"],
    cpcNo: ["cpc no", "cpc number", "container packing cert no", "危险品装箱证明编号", "装箱证明号"],
    unitPrice: ["unit price", "unitprice", "price", "单价", "unprice"],
    amount: ["amount", "amt", "value", "total amount", "金额", "总价", "货值"],
  };

  const LINE_KEYS = ["hsCode", "description", "packages", "grossWeight", "netWeight", "volume", "unitPrice", "amount"];

  function emptyShipment() {
    const o = { ticketNo: "", lines: [], containers: [] };
    FIELD_META.forEach((f) => (o[f.key] = ""));
    return o;
  }

  function emptyLine() {
    const o = {};
    LINE_KEYS.forEach((k) => (o[k] = ""));
    return o;
  }

  function emptyContainer() {
    return { containerNo: "", sealNo: "", tareWeight: "", type: "", packages: "", grossWeight: "" };
  }

  function cleanContainer(raw) {
    const o = emptyContainer();
    Object.keys(o).forEach((k) => {
      o[k] = String((raw && raw[k]) || "").trim();
    });
    o.containerNo = o.containerNo.toUpperCase().replace(/[\s-]/g, "");
    return o;
  }

  function containerFilled(c) {
    return !!(c && String(c.containerNo || "").trim());
  }

  function normalizeContainers(s) {
    const raw = s && Array.isArray(s.containers) ? s.containers : [];
    const list = raw.map(cleanContainer).filter(containerFilled).slice(0, 12);
    if (list.length) return list;
    if (s && String(s.containerNo || "").trim()) {
      return [cleanContainer({
        containerNo: s.containerNo,
        sealNo: s.sealNo,
        tareWeight: s.tareWeight,
      })];
    }
    return [];
  }

  function containersLabel(s) {
    const list = normalizeContainers(s);
    if (!list.length) return "";
    return list.length + " 柜 · " + list.map((c) => c.containerNo + (c.sealNo ? "/" + c.sealNo : "")).join(" / ");
  }

  function containersSig(s) {
    return JSON.stringify(normalizeContainers(s).map((c) => [c.containerNo, c.sealNo, c.tareWeight, c.type, c.grossWeight, c.packages]));
  }

  function rollupContainers(s) {
    if (!s) return s;
    const list = normalizeContainers(s);
    s.containers = list;
    if (list.length) {
      s.containerNo = list[0].containerNo || s.containerNo || "";
      if (list[0].sealNo) s.sealNo = list[0].sealNo;
      if (list[0].tareWeight) s.tareWeight = list[0].tareWeight;
      if (list[0].type && !String(s.containerType || "").trim()) s.containerType = list[0].type;
    }
    return s;
  }

  function cleanLine(raw) {
    const o = emptyLine();
    LINE_KEYS.forEach((k) => {
      const v = raw && raw[k];
      o[k] = k === "hsCode" ? normalizeHs(v || "") : String(v || "").trim();
    });
    if (raw && raw.conf != null) o.conf = raw.conf;
    if (raw && raw.flagged) o.flagged = true;
    return o;
  }

  function lineFilled(l) {
    return !!(l && (String(l.description || "").trim() || String(l.hsCode || "").trim() || String(l.packages || "").trim()));
  }

  function normalizeLines(s) {
    const raw = s && Array.isArray(s.lines) ? s.lines : [];
    const lines = raw.map(cleanLine).filter(lineFilled).slice(0, 30);
    if (lines.length) return lines;
    if (s && (s.description || s.hsCode)) {
      return [cleanLine({
        hsCode: s.hsCode,
        description: s.description,
        packages: s.packages,
        grossWeight: s.grossWeight,
        netWeight: s.netWeight,
        volume: s.volume,
        unitPrice: s.unitPrice,
        amount: s.amount,
      })];
    }
    return [];
  }

  function sumQty(list, key) {
    let unit = "";
    let n = 0;
    let all = true;
    (list || []).forEach((l) => {
      const m = String(l[key] || "").match(/([\d,.]+)\s*([A-Za-z]*)/);
      if (!m) {
        all = false;
        return;
      }
      n += parseFloat(m[1].replace(/,/g, "")) || 0;
      if (m[2]) unit = m[2].toUpperCase();
    });
    if (!all || !(list || []).length) {
      return (list || []).map((l) => l[key]).filter(Boolean).join(" + ");
    }
    const rounded = Math.round(n * 1000) / 1000;
    return (String(rounded) + (unit ? " " + unit : "")).trim();
  }

  function rollupHeader(s) {
    const lines = normalizeLines(s);
    if (!s) return s;
    s.lines = lines;
    if (!lines.length) return rollupContainers(s);
    if (lines.length === 1) {
      LINE_KEYS.forEach((k) => {
        if (lines[0][k]) s[k] = lines[0][k];
      });
    } else {
      s.description = (lines[0].description || "GOODS") + " +" + (lines.length - 1) + " SKU";
      s.hsCode = lines.map((l) => l.hsCode).filter(Boolean).join("; ");
      s.packages = sumQty(lines, "packages");
      s.grossWeight = sumQty(lines, "grossWeight");
      s.netWeight = sumQty(lines, "netWeight");
      s.volume = sumQty(lines, "volume");
    }
    return rollupContainers(s);
  }

  function linesLabel(s) {
    const ls = normalizeLines(s);
    if (!ls.length) return "";
    return ls.length + " 行 · " + ls.map((l) => l.description || l.hsCode || "—").join(" / ");
  }

  function linesSig(s) {
    return JSON.stringify(normalizeLines(s).map((l) => LINE_KEYS.map((k) => l[k] || "")));
  }

  function normKey(s) {
    return String(s || "")
      .toLowerCase()
      .replace(/[\s:：_\-\/#().]/g, "");
  }

  function aliasKey(header) {
    const n = normKey(header);
    if (!n || n.length > 48) return null;
    for (const [key, list] of Object.entries(ALIASES)) {
      for (const a of list) {
        if (n === normKey(a)) return key;
      }
    }
    const leftoverOk = /^(name|no|number|party|code|of|the)$/;
    for (const [key, list] of Object.entries(ALIASES)) {
      for (const a of list) {
        const na = normKey(a);
        if (na.length < 3 || !n.includes(na)) continue;
        const leftover = n.split(na).join("");
        if (!leftover || leftoverOk.test(leftover)) return key;
      }
    }
    return null;
  }

  function newTicket() {
    const d = new Date();
    const p = (n) => String(n).padStart(2, "0");
    return "SH" + d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()) + p(d.getHours()) + p(d.getMinutes());
  }

  function iso6346Digit(prefix10) {
    const c = String(prefix10 || "").toUpperCase().replace(/[\s-]/g, "").slice(0, 10);
    if (!/^[A-Z]{4}\d{6}$/.test(c)) return "";
    const map = {};
    let n = 10;
    for (let i = 0; i < 26; i++) {
      if (n % 11 === 0) n += 1;
      map[String.fromCharCode(65 + i)] = n;
      n += 1;
    }
    let total = 0;
    for (let i = 0; i < 10; i++) {
      const ch = c[i];
      const val = /[A-Z]/.test(ch) ? map[ch] : parseInt(ch, 10);
      if (Number.isNaN(val)) return "";
      total += val * Math.pow(2, i);
    }
    let check = total % 11;
    if (check === 10) check = 0;
    return String(check);
  }

  function iso6346Valid(code) {
    const c = String(code || "").toUpperCase().replace(/[\s-]/g, "");
    if (!/^[A-Z]{4}\d{7}$/.test(c)) return false;
    return iso6346Digit(c.slice(0, 10)) === c[10];
  }

  function iso6346Fix(code) {
    const raw = String(code || "").toUpperCase().replace(/[\s-]/g, "");
    if (!raw) return "";
    const owner = raw.slice(0, 4).replace(/0/g, "O");
    const serial = raw.slice(4).replace(/O/g, "0").replace(/[IL]/g, "1").replace(/\D/g, "");
    if (!/^[A-Z]{4}$/.test(owner) || serial.length < 6) return "";
    const prefix10 = owner + serial.slice(0, 6);
    const d = iso6346Digit(prefix10);
    if (!d) return "";
    return prefix10 + d;
  }

  function hsFix(v) {
    const n = normalizeHs(v);
    return hsLooksValid(n) ? n : "";
  }

  function hsLane(pod) {
    const t = String(pod || "").toUpperCase();
    return /\b(USA|U\.S\.A\.?|U\.S\.|UNITED STATES|AMERICA|LOS ANGELES|LONG BEACH|NEW YORK|NEWARK|SAVANNAH|HOUSTON|CHARLESTON|NORFOLK|OAKLAND|SEATTLE|TACOMA|MIAMI|BALTIMORE|BOSTON|LAX|NYC)\b/.test(t) ? "us" : "other";
  }

  function hsLaneNeed(pod) {
    return hsLane(pod) === "us" ? 10 : 8;
  }

  function hsDigitLen(v) {
    return String(v || "").replace(/\D/g, "").length;
  }

  function hsLaneLooksValid(v, pod) {
    if (!v) return false;
    const n = hsDigitLen(v);
    return n === hsLaneNeed(pod) && hsLooksValid(normalizeHs(v) || v);
  }

  function hsFixForLane(v, pod) {
    const d = String(v || "").replace(/\D/g, "");
    const need = hsLaneNeed(pod);
    if (d.length === need) return normalizeHs(d);
    if (need === 8 && d.length === 10) return normalizeHs(d.slice(0, 8));
    return "";
  }

  function suggestFixes(s) {
    const items = [];
    if (!s) return items;
    normalizeContainers(s).forEach((c, i) => {
      const cn = String(c.containerNo || "").trim();
      if (!cn || iso6346Valid(cn)) return;
      const to = iso6346Fix(cn);
      if (to && to !== cn) {
        items.push({
          id: "ctr-" + i,
          scope: i === 0 ? "header" : "container",
          index: i,
          field: "containerNo",
          from: cn,
          to,
          reason: i === 0 ? "ISO 6346 校验位" : ("ISO 6346 柜号 #" + (i + 1)),
        });
      }
    });
    const hs = String(s.hsCode || "").trim();
    if (hs) {
      const to = hsFixForLane(hs, s.pod);
      const laneOk = hsLaneLooksValid(hs, s.pod);
      if (to && to !== hs && (!laneOk || !hsLooksValid(hs))) {
        const need = hsLaneNeed(s.pod);
        items.push({ id: "hdr-hs", scope: "header", field: "hsCode", from: hs, to, reason: hsLane(s.pod) === "us" ? "美线 HS 10 位" : ("该航线 HS " + need + " 位") });
      }
    }
    (s.lines || []).forEach((l, i) => {
      const lhs = String((l && l.hsCode) || "").trim();
      if (!lhs) return;
      const to = hsFixForLane(lhs, s.pod);
      const laneOk = hsLaneLooksValid(lhs, s.pod);
      if (to && to !== lhs && (!laneOk || !hsLooksValid(lhs))) {
        items.push({ id: "line-" + i + "-hs", scope: "line", index: i, field: "hsCode", from: lhs, to, reason: hsLane(s.pod) === "us" ? "美线明细 HS 10 位" : "该航线明细 HS 位数" });
      }
    });
    return items;
  }

  function normalizeHs(v) {
    const d = String(v || "").replace(/\D/g, "");
    if (d.length === 10) return d.slice(0, 4) + "." + d.slice(4, 6) + "." + d.slice(6);
    if (d.length === 8) return d.slice(0, 4) + "." + d.slice(4, 6) + "." + d.slice(6);
    return String(v || "").trim();
  }

  function hsLooksValid(v) {
    const s = String(v || "").trim();
    return /^\d{4}\.\d{2}\.\d{2,4}$/.test(s) || /^\d{8,10}$/.test(s);
  }

  function harvestFuzzyContainer(text, fields) {
    if (fields.containerNo && iso6346Valid(fields.containerNo)) return;
    const t = String(text || "").toUpperCase();
    const re = /\b([A-Z]{3}[UJZ])[\s\-]?([0-9OIL]{6,8})\b/g;
    let m;
    let fallback = "";
    while ((m = re.exec(t))) {
      let digits = m[2].replace(/O/g, "0").replace(/[IL]/g, "1");
      if (digits.length < 7) continue;
      digits = digits.slice(0, 7);
      const code = m[1] + digits;
      if (!/^[A-Z]{4}\d{7}$/.test(code)) continue;
      if (iso6346Valid(code)) {
        fields.containerNo = code;
        return;
      }
      if (!fallback) fallback = code;
    }
    if (!fields.containerNo && fallback) fields.containerNo = fallback;
  }

  function harvestRegex(text, fields) {
    const t = String(text || "");
    if (!fields.blNo) {
      const m = t.match(/(?:bill\s*of\s*lading\s*(?:no\.?|number)|b\/l\s*(?:no\.?|number)|ocean\s*b\/l|提单号|提运单号|海运提单号)\s*[:：]\s*([A-Za-z0-9\/-]{5,24})/i);
      if (m) fields.blNo = m[1].trim();
    }
    if (!fields.containerNo) {
      const labeled = t.match(/(?:container\s*(?:no\.?|number)|柜号|箱号|集装箱号|cntr)\s*[:：]?\s*([A-Z]{4}[\s\-]?\d{7})/i);
      const m =
        labeled ||
        t.match(/\b([A-Z]{4}[\s\-]?\d{7})\b/i) ||
        t.match(/\b([A-Z]{4}\u0020?\d{3}\u0020?\d{3}\u0020?\d)\b/i);
      if (m) fields.containerNo = m[1].toUpperCase().replace(/[\s-]/g, "");
    }
    harvestFuzzyContainer(t, fields);
    if (fields.containerNo) {
      fields.containerNo = String(fields.containerNo).toUpperCase().replace(/[\s-]/g, "");
      if (!iso6346Valid(fields.containerNo)) {
        const fix = iso6346Fix(fields.containerNo);
        if (fix) fields.containerNo = fix;
      }
    }
    if (!fields.hsCode) {
      const labeledHs = t.match(/(?:hs(?:\s*code)?|hts(?:us)?|税号|海关编码|商品编码|hs编码)\s*[:：]?\s*(\d{4}(?:[.\s]\d{2}){1,3}|\d{8,10})/i);
      const m =
        labeledHs ||
        t.match(/\b(\d{4}\.\d{2}\.\d{2,4})\b/) ||
        t.match(/\bHS[^\d]{0,8}(\d{8,10})\b/i) ||
        t.match(/\b(\d{4}[\s.]\d{2}[\s.]\d{4})\b/);
      if (m) fields.hsCode = normalizeHs(m[1].replace(/\s/g, "."));
    }
    if (!fields.grossWeight) {
      const labeledGw = t.match(/(?:gross\s*weight|g\.?\s*w\.?|毛重)\s*[:：]?\s*([\d,.]+)\s*(KGS|KG|MT|TONS?)?/i);
      if (labeledGw) {
        fields.grossWeight = labeledGw[1] + " " + (labeledGw[2] ? labeledGw[2].toUpperCase().replace(/^KG$/, "KGS") : "KGS");
      }
    }
    if (!fields.netWeight) {
      const m = t.match(/(?:net\s*weight|net\s*wt\.?|净重)\s*[:：]\s*([\d,.]+)\s*(KGS|KG|MT|TONS?)?/i);
      if (m) fields.netWeight = m[1] + (m[2] ? " " + m[2].toUpperCase().replace(/^KG$/, "KGS") : "");
    }
    if (!fields.volume) {
      const m = t.match(/([\d,.]+)\s*(CBM|M3|M³)\b/i);
      if (m) fields.volume = m[1] + " CBM";
    }
    if (!fields.packages) {
      const labeledPkg = t.match(/(?:packages?|pkgs?|qty|quantity|件数|包装)\s*[:：]?\s*(\d[\d,]*)\s*(CTNS|CARTONS|PKGS|PACKAGES|PLTS|PALLETS|PCS|CARTON|纸箱|木箱|件|箱)?/i);
      const m = labeledPkg || t.match(/(\d[\d,]*)\s*(CTNS|CARTONS|PKGS|PACKAGES|PLTS|PALLETS|PCS|CARTON|纸箱|木箱)\b/i);
      if (m && m[2]) {
        const unit = String(m[2]).toUpperCase().replace("纸箱", "CTNS").replace("木箱", "CTNS").replace("件", "CTNS").replace("箱", "CTNS");
        fields.packages = m[1].replace(/,/g, "") + " " + unit;
      } else if (m && labeledPkg) {
        fields.packages = m[1].replace(/,/g, "");
      }
    }
    if (!fields.marks) {
      const m = t.match(/(?:shipping\s*marks|marks(?:\s*&\s*nos?\.?)?|唛头|嘜头)\s*[:：]\s*([^\n]{1,80})/i);
      if (m && !/^(no\.?|#|item|hs|hts|pkgs?)$/i.test(m[1].trim())) fields.marks = m[1].trim();
    }
    if (!fields.currency) {
      const m = t.match(/(?:currency|币种|货币|币别)\s*[:：]\s*(USD|EUR|CNY|GBP|JPY|AUD|HKD)/i);
      if (m) fields.currency = m[1].toUpperCase();
    }
    if (!fields.incoterms) {
      const m = t.match(/(?:incoterms?|trade\s*terms?|贸易条款|成交方式)\s*[:：]\s*(FOB|CIF|CFR|EXW|FCA|DAP|DDP|CPT|CIP)/i);
      if (m) fields.incoterms = m[1].toUpperCase();
    }
    if (!fields.originCountry) {
      const m = t.match(/(?:country of origin|origin country|原产国|原产地|产地)\s*[:：]\s*([A-Za-z\u4e00-\u9fff][^\n,]{1,40})/i);
      if (m && !/^(no\.?|#|item|hs|marks)$/i.test(m[1].trim())) fields.originCountry = m[1].trim();
    }
    if (!fields.originCriterion) {
      const m = t.match(/(?:(?<!form\s*e\s)(?<!asean\s)origin criterion|(?<!Form E )(?<!东盟产地证)(?<!东盟)原产地标准|(?<!Form E )(?<!东盟产地证)原产地规则)\s*[:：]\s*(WO|WP|PSR|完全获得|实质性改变)/i);
      if (m) fields.originCriterion = /完全/.test(m[1]) ? "WO" : /实质/.test(m[1]) ? "WP" : m[1].toUpperCase();
    }
    if (!fields.imoClass) {
      const m = t.match(/(?:imo\s*class|hazard\s*class|危险品(?:类别|等级)|危类)\s*[:：]?\s*([1-9](?:\.[1-9])?[A-Z]?)/i);
      if (m) fields.imoClass = m[1].toUpperCase();
    }
    if (!fields.unNumber) {
      const m = t.match(/\bUN[\s-]?(\d{4})\b/i) || t.match(/(?:un\s*(?:no\.?|number)|联合国编号)\s*[:：]\s*(\d{4})/i);
      if (m) fields.unNumber = "UN" + m[1];
    }
    if (!fields.packingGroup) {
      const m = t.match(/(?:packing\s*group|包装等级|包装类别|\bPG\b)\s*[:：]?\s*(I{1,3}|[123])/i);
      if (m) {
        const g = m[1].toUpperCase();
        fields.packingGroup = g === "1" ? "I" : g === "2" ? "II" : g === "3" ? "III" : g;
      }
    }
    if (!fields.taxRate) {
      const m = t.match(/(?:tax\s*rate|vat|gst|税率)\s*[:：]?\s*([\d.]+)\s*%?/i);
      if (m) fields.taxRate = m[1];
    }
    if (!fields.discount) {
      const m = t.match(/(?:discount|折扣)\s*[:：]\s*([^\n]{1,24})/i);
      if (m && /[\d]/.test(m[1])) fields.discount = m[1].trim();
    }
    if (!fields.coCertNo) {
      const m = t.match(/(?:certificate\s*(?:no\.?|number)|coo\s*no\.?|产地证号|原产地证书号|证书号)\s*[:：]\s*([A-Za-z0-9\/-]{3,32})/i);
      if (m) fields.coCertNo = m[1].trim();
    }
    if (!fields.coIssuer) {
      const m = t.match(/(?:issuing authority|competent authority|签证机关|签证机构|贸促会)\s*[:：]\s*([^\n]{2,60})/i);
      if (m) fields.coIssuer = m[1].trim();
    }
    if (!fields.insuredValue) {
      const m = t.match(/(?:amount insured|insured value|sum insured|保险金额|保额)\s*[:：]\s*([^\n]{2,32})/i);
      if (m && /[\d]/.test(m[1])) fields.insuredValue = m[1].trim();
    }
    if (!fields.coverClause) {
      const m = t.match(/(?:cover|icc|险别|保险条款|承保险别)\s*[:：]\s*(ICC\s*\(?[ABC]\)?|[^\n]{2,40})/i);
      if (m) fields.coverClause = m[1].trim();
    }
    if (!fields.insurer) {
      const m = t.match(/(?:insurer|underwriter|保险公司|保险人)\s*[:：]\s*([^\n]{2,60})/i);
      if (m) fields.insurer = m[1].trim();
    }
    if (!fields.premiumRate) {
      const m = t.match(/(?:premium\s*rate|insurance\s*rate|保险费率|保费率|费率)\s*[:：]?\s*([\d.]+)\s*%?/i);
      if (m) fields.premiumRate = m[1];
    }
    if (!fields.premium) {
      const m = t.match(/(?:insurance\s*premium|premium\s*amount|保费|保险费)\s*[:：]\s*([^\n]{2,32})/i);
      if (m && /[\d]/.test(m[1])) fields.premium = m[1].trim();
    }
    if (!fields.blOriginals) {
      const m = t.match(/(?:no\.?\s*of\s*originals?|original\s*b\/?l|bl\s*copies|正本份数|提单份数)\s*[:：]?\s*([^\n]{1,24})/i);
      if (m && /[\d]/.test(m[1])) fields.blOriginals = m[1].trim();
    }
    if (!fields.telexReason) {
      const m = t.match(/(?:telex\s*reason|release\s*reason|电放原因|电放事由)\s*[:：]\s*([^\n]{2,80})/i);
      if (m) fields.telexReason = m[1].trim();
    }
    if (!fields.assured) {
      const m = t.match(/(?:the\s+assured|insured\s*name|被保险人|投保人)\s*[:：]\s*([^\n]{2,80})/i)
        || t.match(/(?:^|\n)\s*assured\s*[:：]\s*([^\n]{2,80})/i);
      if (m) fields.assured = m[1].trim();
    }
    if (!fields.claimPlace) {
      const m = t.match(/(?:claims?\s*payable\s*at|place\s*of\s*claim|赔付地|赔付地点|理赔地)\s*[:：]\s*([^\n]{2,60})/i);
      if (m) fields.claimPlace = m[1].trim();
    }
    if (!fields.doValidThru) {
      const m = t.match(/(?:valid\s*through|valid\s*till|do\s*validit(?:y|ies)|do\s*expiry|提货有效期|有效期)\s*[:：]\s*([^\n]{2,40})/i);
      if (m) fields.doValidThru = m[1].trim();
    }
    if (!fields.doTerminal) {
      const m = t.match(/(?:pickup\s*terminal|terminal\s*\/?\s*cy|提货码头|码头|堆场)\s*[:：]\s*([^\n]{2,60})/i);
      if (m) fields.doTerminal = m[1].trim();
    }
    if (!fields.oceanFreight) {
      const m = t.match(/(?:ocean\s*freight|o\/f|海运费|海运运费)\s*[:：]\s*([^\n]{2,32})/i);
      if (m && /[\d]/.test(m[1])) fields.oceanFreight = m[1].trim();
    }
    if (!fields.localCharges) {
      const m = t.match(/(?:local\s*charges|origin\s*charges|港杂费|本地费用|杂费)\s*[:：]\s*([^\n]{2,32})/i);
      if (m && /[\d]/.test(m[1])) fields.localCharges = m[1].trim();
    }
    if (!fields.demurrage) {
      const m = t.match(/(?:demurrage(?:\s*fee)?|滞期费)\s*[:：]\s*([^\n]{2,32})/i);
      if (m && /[\d]/.test(m[1])) fields.demurrage = m[1].trim();
    }
    if (!fields.detention) {
      const m = t.match(/(?:detention(?:\s*fee)?|滞箱费)\s*[:：]\s*([^\n]{2,32})/i);
      if (m && /[\d]/.test(m[1])) fields.detention = m[1].trim();
    }
    if (!fields.supervisionMode) {
      const m = t.match(/(?:supervision\s*mode|customs\s*regime|监管方式|贸易方式)\s*[:：]\s*([^\n]{2,40})/i);
      if (m) fields.supervisionMode = m[1].trim();
    }
    if (!fields.eirGateAt) {
      const m = t.match(/(?:gate\s*(?:in|out|time)|in[\s\/-]*out\s*time|进场时间|出场时间|进出场时间)\s*[:：]\s*([^\n]{2,40})/i);
      if (m) fields.eirGateAt = m[1].trim();
    }
    if (!fields.eirTrucker) {
      const m = t.match(/(?:trucker|haulier|hauler|truck\s*co|车队|拖车公司|拖车)\s*[:：]\s*([^\n]{2,60})/i);
      if (m) fields.eirTrucker = m[1].trim();
    }
    if (!fields.eirDamage) {
      const m = t.match(/(?:container\s*condition|box\s*condition|箱况|残损情况|残损)\s*[:：]\s*([^\n]{2,80})/i);
      if (m) fields.eirDamage = m[1].trim();
    }
    if (!fields.containerType) {
      const m = t.match(/(?:size\s*type|iso\s*type|container\s*type|box\s*type|箱型|柜型|箱尺寸)\s*[:：]\s*([A-Za-z0-9]{2,12})/i);
      if (m) fields.containerType = m[1].trim().toUpperCase();
    }
    if (!fields.dgFlashPoint) {
      const m = t.match(/(?:flash\s*point|flashpoint|\bfp\b|闪点)\s*[:：]\s*([^\n]{2,24})/i);
      if (m) fields.dgFlashPoint = m[1].trim();
    }
    if (!fields.dgContact) {
      const m = t.match(/(?:24h\s*contact|emergency\s*contact|dg\s*contact|应急电话|应急联系)\s*[:：]\s*([^\n]{2,60})/i);
      if (m) fields.dgContact = m[1].trim();
    }
    if (!fields.dgTechName) {
      const m = t.match(/(?:proper\s*technical\s*name|technical\s*name|tech\s*name|技术名称)\s*[:：]\s*([^\n]{2,80})/i);
      if (m) fields.dgTechName = m[1].trim();
    }
    if (!fields.soCyClosing) {
      const m = t.match(/(?:cy\s*clos(?:ing|e)|cy\s*cutoff|port\s*closing|截关时间|码头截关|截关)\s*[:：]\s*([^\n]{2,40})/i);
      if (m) fields.soCyClosing = m[1].trim();
    }
    if (!fields.soSiCutoff) {
      const m = t.match(/(?:si\s*cut[-\s]?off|shipping\s*instruction\s*cutoff|补料截关|补料截止)\s*[:：]\s*([^\n]{2,40})/i);
      if (m) fields.soSiCutoff = m[1].trim();
    }
    if (!fields.soPier) {
      const m = t.match(/(?:loading\s*(?:pier|berth|terminal)|load\s*pier|装货码头|装货泊位|装货堆场)\s*[:：]\s*([^\n]{2,60})/i);
      if (m) fields.soPier = m[1].trim();
    }
    if (!fields.siRemarks) {
      const m = t.match(/(?:si\s*remarks?|shipping\s*instruction\s*remarks|补料备注|补料说明)\s*[:：]\s*([^\n]{2,120})/i);
      if (m) fields.siRemarks = m[1].trim();
    }
    if (!fields.siVgmCutoff) {
      const m = t.match(/(?:vgm\s*cut[-\s]?off|vgm\s*closing|VGM截关|VGM截止|vgm截关)\s*[:：]\s*([^\n]{2,40})/i);
      if (m) fields.siVgmCutoff = m[1].trim();
    }
    if (!fields.drReceivedAt) {
      const m = t.match(/(?:dock\s*received|received\s*at\s*dock|cargo\s*received|收货时间|码头收货|收货日期)\s*[:：]\s*([^\n]{2,40})/i);
      if (m) fields.drReceivedAt = m[1].trim();
    }
    if (!fields.drClerk) {
      const m = t.match(/(?:dock\s*clerk|receiving\s*clerk|tare\s*clerk|码头收货员|收货员|理货员)\s*[:：]\s*([^\n]{2,40})/i);
      if (m) fields.drClerk = m[1].trim();
    }
    if (!fields.drPlate) {
      const m = t.match(/(?:truck\s*plate|licen[cs]e\s*plate|vehicle\s*plate|plate\s*no|货车车牌|车牌号|车牌)\s*[:：]\s*([^\n]{2,20})/i);
      if (m) fields.drPlate = m[1].trim();
    }
    if (!fields.poaBroker) {
      const m = t.match(/(?:customs\s*broker|customs\s*agent|被委托单位|报关企业|报关行|申报单位)\s*[:：]\s*([^\n]{2,80})/i);
      if (m) fields.poaBroker = m[1].trim();
    }
    if (!fields.poaScope) {
      const m = t.match(/(?:poa\s*scope|agency\s*scope|entrustment|委托事项|代理事项)\s*[:：]\s*([^\n]{2,80})/i);
      if (m) fields.poaScope = m[1].trim();
    }
    if (!fields.poaValidThru) {
      const m = t.match(/(?:poa\s*valid(?:ity| through)|poa\s*expiry|报关委托有效期|委托有效期)\s*[:：]\s*([^\n]{2,40})/i);
      if (m) fields.poaValidThru = m[1].trim();
    }
    if (!fields.poaCustomsNo) {
      const m = t.match(/(?:customs\s*registration(?:\s*no)?|broker\s*customs\s*code|海关注册编码|经营单位编码|海关编号)\s*[:：]\s*([^\n]{2,20})/i);
      if (m) fields.poaCustomsNo = m[1].trim();
    }
    if (!fields.fumCertNo) {
      const m = t.match(/(?:fumigation\s*(?:cert(?:ificate)?(?:\s*no)?|certificate no)|熏蒸证书号|熏蒸证号)\s*[:：]\s*([^\n]{2,40})/i);
      if (m) fields.fumCertNo = m[1].trim();
    }
    if (!fields.fumMethod) {
      const m = t.match(/(?:fumigation\s*method|(?<!quarantine\s)(?<!phytosanitary\s)treatment\s*method|熏蒸方法|(?<!检疫)处理方式)\s*[:：]\s*([^\n]{2,40})/i);
      if (m) fields.fumMethod = m[1].trim();
    }
    if (!fields.fumigator) {
      const m = t.match(/(?:fumigation\s*company|(?<!quarantine\s)(?<!phytosanitary\s)treatment\s*company|fumigator|熏蒸单位|熏蒸公司)\s*[:：]\s*([^\n]{2,80})/i);
      if (m) fields.fumigator = m[1].trim();
    }
    if (!fields.fumDate) {
      const m = t.match(/(?:fumigation\s*date|(?<!quarantine\s)(?<!phytosanitary\s)treatment\s*date|date\s*of\s*fumigation|熏蒸日期|(?<!检疫)处理日期)\s*[:：]\s*([^\n]{2,40})/i);
      if (m) fields.fumDate = m[1].trim();
    }
    if (!fields.fumChemical) {
      const m = t.match(/(?:fumigant(?:\s*name)?|chemical\s*name|药剂名称|熏蒸药剂)\s*[:：]\s*([^\n]{2,40})/i);
      if (m) fields.fumChemical = m[1].trim();
    }
    if (!fields.phyCertNo) {
      const m = t.match(/(?:phytosanitary\s*(?:cert(?:ificate)?(?:\s*no)?|no)|plant\s*health\s*(?:cert(?:ificate)?(?:\s*no)?)|植物检疫证书号|植检证书号|植检证号)\s*[:：]\s*([^\n]{2,40})/i);
      if (m) fields.phyCertNo = m[1].trim();
    }
    if (!fields.phyIssuer) {
      const m = t.match(/(?:nppo|plant\s*quarantine(?:\s*authority)?|phytosanitary\s*(?:issuer|authority)|植物检疫机关|植检机关|出入境检验检疫)\s*[:：]\s*([^\n]{2,80})/i);
      if (m) fields.phyIssuer = m[1].trim();
    }
    if (!fields.phyPlace) {
      const m = t.match(/(?:place\s*of\s*inspection|inspection\s*place|检验地点|植检地点)\s*[:：]\s*([^\n]{2,80})/i);
      if (m) fields.phyPlace = m[1].trim();
    }
    if (!fields.phyDate) {
      const m = t.match(/(?:phytosanitary\s*date|plant\s*inspection\s*date|植检日期|植物检疫日期)\s*[:：]\s*([^\n]{2,40})/i);
      if (m) fields.phyDate = m[1].trim();
    }
    if (!fields.phyAddDecl) {
      const m = t.match(/(?:additional\s*decl(?:aration|s)?|附加声明|补充声明)\s*[:：]\s*([^\n]{2,160})/i);
      if (m) fields.phyAddDecl = m[1].trim();
    }
    if (!fields.traReason) {
      const m = t.match(/(?:telex\s*application\s*reason|tra\s*reason|电放申请原因|申请电放原因)\s*[:：]\s*([^\n]{2,80})/i);
      if (m) fields.traReason = m[1].trim();
    }
    if (!fields.traOffice) {
      const m = t.match(/(?:carrier\s*office|telex\s*office|电放办理处|船司办事处)\s*[:：]\s*([^\n]{2,80})/i);
      if (m) fields.traOffice = m[1].trim();
    }
    if (!fields.traRequestedAt) {
      const m = t.match(/(?:telex\s*application\s*date|tra\s*date|电放申请日期|申请电放日期)\s*[:：]\s*([^\n]{2,40})/i);
      if (m) fields.traRequestedAt = m[1].trim();
    }
    if (!fields.traPhone) {
      const m = t.match(/(?:applicant\s*phone|tra\s*phone|telex\s*application\s*phone|申请人电话|电放申请电话)\s*[:：]\s*([^\n]{2,40})/i);
      if (m) fields.traPhone = m[1].trim();
    }
    if (!fields.mfPlace) {
      const m = t.match(/(?:manifest\s*place|place\s*of\s*issue\s*of\s*manifest|舱单签发地|预配签发地)\s*[:：]\s*([^\n]{2,80})/i);
      if (m) fields.mfPlace = m[1].trim();
    }
    if (!fields.mfRemarks) {
      const m = t.match(/(?:manifest\s*remarks|cargo\s*manifest\s*remarks|舱单备注|预配备注)\s*[:：]\s*([^\n]{2,160})/i);
      if (m) fields.mfRemarks = m[1].trim();
    }
    if (!fields.hcCertNo) {
      const m = t.match(/(?:health\s*(?:certificate|cert)(?:\s*no)?|sanitary\s*certificate(?:\s*no)?|卫生证书号码|卫生证号|卫生证编号)\s*[:：]\s*([^\n]{2,40})/i);
      if (m) fields.hcCertNo = m[1].trim();
    }
    if (!fields.hcIssuer) {
      const m = t.match(/(?:health\s*certificate\s*issuer|sanitary\s*issuer|卫生证签证机关|卫生证签发机关)\s*[:：]\s*([^\n]{2,80})/i);
      if (m) fields.hcIssuer = m[1].trim();
    }
    if (!fields.hcPlace) {
      const m = t.match(/(?:health\s*certificate\s*place|place\s*of\s*sanitary\s*issue|卫生证签发地|卫生证地点)\s*[:：]\s*([^\n]{2,80})/i);
      if (m) fields.hcPlace = m[1].trim();
    }
    if (!fields.hcDate) {
      const m = t.match(/(?:health\s*certificate\s*date|sanitary\s*date|卫生证日期|卫生证签发日期)\s*[:：]\s*([^\n]{2,40})/i);
      if (m) fields.hcDate = m[1].trim();
    }
    if (!fields.hcLabNo) {
      const m = t.match(/(?:lab(?:oratory)?\s*(?:no|number)|实验室编号|卫生证实验室编号|实验室号)\s*[:：]\s*([^\n]{2,40})/i);
      if (m) fields.hcLabNo = m[1].trim();
    }
    if (!fields.hcPurpose) {
      const m = t.match(/(?:health\s*(?:certificate\s*)?(?:purpose|intended\s*use)|sanitary\s*(?:purpose|intended\s*use)|卫生证用途|卫生用途)\s*[:：]\s*([^\n]{2,80})/i);
      if (m) fields.hcPurpose = m[1].trim();
    }
    if (!fields.relCustoms) {
      const m = t.match(/(?:customs\s*(?:district|area)|guanqu|海关关区|关区)\s*[:：]\s*([^\n]{2,40})/i);
      if (m) fields.relCustoms = m[1].trim();
    }
    if (!fields.relDeclarant) {
      const m = t.match(/(?:(?<!manifest\s)declarant\s*(?:code|no)|报关申报人代码|(?<!舱单)(?<!预配)申报人代码)\s*[:：]\s*([^\n]{2,40})/i);
      if (m) fields.relDeclarant = m[1].trim();
    }
    if (!fields.relDate) {
      const m = t.match(/(?:customs\s*release\s*date|release\s*date|海关放行日期|放行日期)\s*[:：]\s*([^\n]{2,40})/i);
      if (m) fields.relDate = m[1].trim();
    }
    if (!fields.relRemark) {
      const m = t.match(/(?:release\s*remarks?|放行备注|放行说明)\s*[:：]\s*([^\n]{2,160})/i);
      if (m) fields.relRemark = m[1].trim();
    }
    if (!fields.relWriteOff) {
      const m = t.match(/(?:write[\s-]*off\s*(?:no|number)|核销编号|核销号)\s*[:：]\s*([^\n]{2,40})/i);
      if (m) fields.relWriteOff = m[1].trim();
    }
    if (!fields.nclBookNo) {
      const m = t.match(/(?:ncl\s*book(?:\s*no)?|bonded\s*book(?:\s*no)?|processing\s*book(?:\s*no)?|handbook\s*no|账册号|手册号|核注账册)\s*[:：]\s*([^\n]{2,40})/i);
      if (m) fields.nclBookNo = m[1].trim();
    }
    if (!fields.nclSite) {
      const m = t.match(/(?:ncl\s*site|declaration\s*customs|申报地海关|核注申报地)\s*[:：]\s*([^\n]{2,80})/i);
      if (m) fields.nclSite = m[1].trim();
    }
    if (!fields.nclFlag) {
      const m = t.match(/(?:ie\s*flag|import\s*export\s*flag|进出口标志|ncl\s*flag)\s*[:：]\s*([^\n]{1,20})/i);
      if (m) fields.nclFlag = m[1].trim();
    }
    if (!fields.nclRemark) {
      const m = t.match(/(?:ncl\s*remarks?|bonded\s*inventory\s*remarks|核注备注|核注说明)\s*[:：]\s*([^\n]{2,160})/i);
      if (m) fields.nclRemark = m[1].trim();
    }
    if (!fields.mfDeclarant) {
      const m = t.match(/(?:manifest\s*declarant(?:\s*code)?|mf\s*declarant|舱单申报人代码|预配申报人代码)\s*[:：]\s*([^\n]{2,40})/i);
      if (m) fields.mfDeclarant = m[1].trim();
    }
    if (!fields.trtMethod) {
      const m = t.match(/(?:quarantine\s*treatment\s*method|phytosanitary\s*treatment\s*method|检疫处理方法|检疫处理方式)\s*[:：]\s*([^\n]{2,40})/i);
      if (m) fields.trtMethod = m[1].trim();
    }
    if (!fields.trtChemical) {
      const m = t.match(/(?:quarantine\s*treatment\s*chemical|phytosanitary\s*treatment\s*chemical|检疫处理药剂|检疫药剂)\s*[:：]\s*([^\n]{2,40})/i);
      if (m) fields.trtChemical = m[1].trim();
    }
    if (!fields.trtPlace) {
      const m = t.match(/(?:quarantine\s*treatment\s*place|place\s*of\s*quarantine\s*treatment|phytosanitary\s*treatment\s*place|检疫处理地点)\s*[:：]\s*([^\n]{2,80})/i);
      if (m) fields.trtPlace = m[1].trim();
    }
    if (!fields.trtDate) {
      const m = t.match(/(?:quarantine\s*treatment\s*date|phytosanitary\s*treatment\s*date|检疫处理日期)\s*[:：]\s*([^\n]{2,40})/i);
      if (m) fields.trtDate = m[1].trim();
    }
    if (!fields.trtFacility) {
      const m = t.match(/(?:quarantine\s*treatment\s*(?:facility|company)|phytosanitary\s*treatment\s*facility|检疫处理单位|检疫处理公司)\s*[:：]\s*([^\n]{2,80})/i);
      if (m) fields.trtFacility = m[1].trim();
    }
    if (!fields.wpmDecl) {
      const m = t.match(/(?:ispm[\s-]*15\s*declaration|wood\s*packaging\s*declaration|wpm\s*declaration|木质包装声明内容|木质包装声明)\s*[:：]\s*([^\n]{2,160})/i);
      if (m) fields.wpmDecl = m[1].trim();
    }
    if (!fields.wpmMark) {
      const m = t.match(/(?:ispm[\s-]*15\s*mark|ippc\s*mark|wood\s*packaging\s*mark|木质包装标识|ippc标识)\s*[:：]\s*([^\n]{2,40})/i);
      if (m) fields.wpmMark = m[1].trim();
    }
    if (!fields.wpmIssuer) {
      const m = t.match(/(?:wood\s*packaging\s*declarant|wpm\s*issuer|木质包装声明人)\s*[:：]\s*([^\n]{2,80})/i);
      if (m) fields.wpmIssuer = m[1].trim();
    }
    if (!fields.wpmDate) {
      const m = t.match(/(?:wood\s*packaging\s*date|ispm[\s-]*15\s*date|木质包装声明日期)\s*[:：]\s*([^\n]{2,40})/i);
      if (m) fields.wpmDate = m[1].trim();
    }
    if (!fields.wpmType) {
      const m = t.match(/(?:wood\s*packaging\s*type|wpm\s*type|ispm[\s-]*15\s*type|木质包装类型|木质包装种类)\s*[:：]\s*([^\n]{2,40})/i);
      if (m) fields.wpmType = m[1].trim();
    }
    if (!fields.trnSealNo) {
      const m = t.match(/(?:customs\s*seal\s*(?:no|number)|transit\s*seal(?:\s*no)?|转关关封号|关封号)\s*[:：]\s*([^\n]{2,40})/i);
      if (m) fields.trnSealNo = m[1].trim();
    }
    if (!fields.trnPort) {
      const m = t.match(/(?:transit\s*(?:customs\s*)?port|place\s*of\s*transit|转关口岸|转关地)\s*[:：]\s*([^\n]{2,80})/i);
      if (m) fields.trnPort = m[1].trim();
    }
    if (!fields.trnEntry) {
      const m = t.match(/(?:entry\s*customs|customs\s*of\s*entry|inward\s*customs|进境地海关|进境地)\s*[:：]\s*([^\n]{2,80})/i);
      if (m) fields.trnEntry = m[1].trim();
    }
    if (!fields.trnDest) {
      const m = t.match(/(?:destination\s*customs|customs\s*of\s*destination|指运地海关|指运地)\s*[:：]\s*([^\n]{2,80})/i);
      if (m) fields.trnDest = m[1].trim();
    }
    if (!fields.trnRemark) {
      const m = t.match(/(?:transit\s*remarks?|trn\s*remarks|转关备注|转关说明)\s*[:：]\s*([^\n]{2,160})/i);
      if (m) fields.trnRemark = m[1].trim();
    }
    if (!fields.trnVehicle) {
      const m = t.match(/(?:transit\s*(?:vehicle|conveyance|transport)|转关运输工具名称|转关运输工具)\s*[:：]\s*([^\n]{2,80})/i);
      if (m) fields.trnVehicle = m[1].trim();
    }
    if (!fields.feCertNo) {
      const m = t.match(/(?:form\s*e\s*(?:certificate\s*)?(?:no|number)|asean\s*form\s*e\s*no|东盟产地证号|form\s*e证书号|form\s*e证号)\s*[:：]\s*([^\n]{2,40})/i);
      if (m) fields.feCertNo = m[1].trim();
    }
    if (!fields.feIssuer) {
      const m = t.match(/(?:form\s*e\s*(?:issuing\s*authority|issuer|chamber)|form\s*e签证机关|东盟产地证签证机关)\s*[:：]\s*([^\n]{2,80})/i);
      if (m) fields.feIssuer = m[1].trim();
    }
    if (!fields.feCriterion) {
      const m = t.match(/(?:form\s*e\s*(?:origin\s*)?criterion|asean\s*(?:origin\s*)?criterion|Form E 原产地标准|东盟产地证标准|东盟原产地标准)\s*[:：]\s*(WO|WP|PSR|P|CTH|RVC|完全获得|实质性改变)/i);
      if (m) fields.feCriterion = /完全/.test(m[1]) ? "WO" : /实质/.test(m[1]) ? "WP" : m[1].toUpperCase();
    }
    if (!fields.iqcCertNo) {
      const m = t.match(/(?:entry\s*iq\s*certificate\s*no|entry\s*inspection\s*certificate\s*no|入境货物检验检疫证明号|入境检验检疫证号|入境通关单号)\s*[:：]\s*([^\n]{2,40})/i);
      if (m) fields.iqcCertNo = m[1].trim();
    }
    if (!fields.iqcIssuer) {
      const m = t.match(/(?:entry\s*iq\s*authority|entry\s*inspection\s*authority|入境检验检疫机关|入境检验检疫机构)\s*[:：]\s*([^\n]{2,80})/i);
      if (m) fields.iqcIssuer = m[1].trim();
    }
    if (!fields.iqcPlace) {
      const m = t.match(/(?:entry\s*iq\s*place|entry\s*inspection\s*place|入境检验检疫地点|入境检验地点)\s*[:：]\s*([^\n]{2,80})/i);
      if (m) fields.iqcPlace = m[1].trim();
    }
    if (!fields.iqcDate) {
      const m = t.match(/(?:entry\s*iq\s*date|entry\s*inspection\s*date|入境检验检疫日期|入境检验日期)\s*[:：]\s*([^\n]{2,40})/i);
      if (m) fields.iqcDate = m[1].trim();
    }
    if (!fields.iqcLabNo) {
      const m = t.match(/(?:entry\s*iq\s*lab\s*no|entry\s*inspection\s*lab\s*no|入境检验检疫实验室编号|入境实验室编号)\s*[:：]\s*([^\n]{2,40})/i);
      if (m) fields.iqcLabNo = m[1].trim();
    }
    if (!fields.iqpBroker) {
      const m = t.match(/(?:ciq\s*broker|inspection\s*quarantine\s*agent|iq\s*agent|委托报检单位|报检企业|报检代理)\s*[:：]\s*([^\n]{2,80})/i);
      if (m) fields.iqpBroker = m[1].trim();
    }
    if (!fields.iqpScope) {
      const m = t.match(/(?:iq\s*agency\s*scope|inspection\s*agency\s*scope|报检委托事项|报检事项)\s*[:：]\s*([^\n]{2,80})/i);
      if (m) fields.iqpScope = m[1].trim();
    }
    if (!fields.iqpValidThru) {
      const m = t.match(/(?:iq\s*agency\s*valid\s*thru|iq\s*poa\s*expiry|报检委托有效期|报检有效期)\s*[:：]\s*([^\n]{2,40})/i);
      if (m) fields.iqpValidThru = m[1].trim();
    }
    if (!fields.iqpRegNo) {
      const m = t.match(/(?:iq\s*registration\s*no|ciq\s*registration\s*no|报检备案号|报检登记号)\s*[:：]\s*([^\n]{2,40})/i);
      if (m) fields.iqpRegNo = m[1].trim();
    }
    if (!fields.iqpOfficer) {
      const m = t.match(/(?:iq\s*officer|ciq\s*officer|inspection\s*officer\s*name|报检员姓名|报检员)\s*[:：]\s*([^\n]{2,40})/i);
      if (m) fields.iqpOfficer = m[1].trim();
    }
    if (!fields.cpcPacker) {
      const m = t.match(/(?:container\s*packer|dg\s*packer|packing\s*certificate\s*packer|危险品装箱人|装箱证明装箱人)\s*[:：]\s*([^\n]{2,80})/i);
      if (m) fields.cpcPacker = m[1].trim();
    }
    if (!fields.cpcPackedAt) {
      const m = t.match(/(?:container\s*packed\s*date|dg\s*packed\s*date|packing\s*certificate\s*date|危险品装箱日期|装箱证明日期)\s*[:：]\s*([^\n]{2,40})/i);
      if (m) fields.cpcPackedAt = m[1].trim();
    }
    if (!fields.cpcPlace) {
      const m = t.match(/(?:container\s*packing\s*place|dg\s*packing\s*place|危险品装箱地点|装箱证明地点)\s*[:：]\s*([^\n]{2,80})/i);
      if (m) fields.cpcPlace = m[1].trim();
    }
    if (!fields.cpcDecl) {
      const m = t.match(/(?:container\s*packing\s*declaration|dg\s*packing\s*declaration|危险品装箱声明|装箱证明声明)\s*[:：]\s*([^\n]{2,160})/i);
      if (m) fields.cpcDecl = m[1].trim();
    }
    if (!fields.cpcPhone) {
      const m = t.match(/(?:packer\s*phone|container\s*packer\s*phone|packing\s*certificate\s*phone|装箱人电话|装箱证明电话)\s*[:：]\s*([^\n]{2,40})/i);
      if (m) fields.cpcPhone = m[1].trim();
    }
    if (!fields.iqcPurpose) {
      const m = t.match(/(?:cargo\s*purpose|(?<!health\s*certificate\s)(?<!sanitary\s)intended\s*use|entry\s*cargo\s*purpose|入境货物用途|(?<!卫生证)货物用途)\s*[:：]\s*([^\n]{2,80})/i);
      if (m) fields.iqcPurpose = m[1].trim();
    }
    if (!fields.iqpPhone) {
      const m = t.match(/(?:iq\s*(?:contact|agency)\s*phone|报检联系电话|报检电话)\s*[:：]\s*([^\n]{2,40})/i);
      if (m) fields.iqpPhone = m[1].trim();
    }
    if (!fields.trnCarrier) {
      const m = t.match(/(?:transit\s*(?:carrier|operator|haulier)|转关承运人名称|转关承运人)\s*[:：]\s*([^\n]{2,80})/i);
      if (m) fields.trnCarrier = m[1].trim();
    }
    if (!fields.invoiceNo) {
      const m = t.match(/(?:commercial\s*invoice\s*(?:no|number)|invoice\s*(?:no|number)|发票号码|商业发票号|(?<!产地证)(?<!Form E )发票号)\s*[:：]\s*([^\n]{2,40})/i);
      if (m) fields.invoiceNo = m[1].trim();
    }
    if (!fields.invoiceDate) {
      const m = t.match(/(?:commercial\s*invoice\s*date|invoice\s*date|(?<!卫生证)(?<!产地证)发票日期|商业发票日期)\s*[:：]\s*([^\n]{2,40})/i);
      if (m) fields.invoiceDate = m[1].trim();
    }
    if (!fields.feImporter) {
      const m = t.match(/(?:form\s*e\s*importer|asean\s*importer|Form E 进口商|东盟产地证进口商)\s*[:：]\s*([^\n]{2,80})/i);
      if (m) fields.feImporter = m[1].trim();
    }
    if (!fields.feProducer) {
      const m = t.match(/(?:form\s*e\s*producer|asean\s*producer|Form E 生产商|东盟产地证生产商)\s*[:：]\s*([^\n]{2,80})/i);
      if (m) fields.feProducer = m[1].trim();
    }
    if (!fields.impPreNo) {
      const m = t.match(/(?:import\s*pre-?entry(?:\s*(?:no|number))?|customs\s*pre-?entry|(?<!出口)预录入编号|(?<!出口)预录入号)\s*[:：]\s*([^\n]{2,40})/i);
      if (m) fields.impPreNo = m[1].trim();
    }
    if (!fields.impDate) {
      const m = t.match(/(?:import\s*(?:declaration\s*)?date|(?<!放行)申报日期|进口申报日期)\s*[:：]\s*([^\n]{2,40})/i);
      if (m) fields.impDate = m[1].trim();
    }
    if (!fields.phyDest) {
      const m = t.match(/(?:phyto(?:sanitary)?\s*(?:dest(?:ination)?(?:\s*country)?|to\s*country)|plant\s*quarantine\s*destination|植检到货国|植物检疫到货国)\s*[:：]\s*([^\n]{2,80})/i);
      if (m) fields.phyDest = m[1].trim();
    }
    if (!fields.iqcResult) {
      const m = t.match(/(?:entry\s*iq\s*(?:result|conclusion)|inspection\s*result|检验检疫结论|入境检验检疫结论|检疫结论)\s*[:：]\s*([^\n]{2,80})/i);
      if (m) fields.iqcResult = m[1].trim();
    }
    if (!fields.poaPhone) {
      const m = t.match(/(?:poa\s*phone|customs\s*broker\s*phone|报关委托电话|报关行电话)\s*[:：]\s*([^\n]{2,40})/i);
      if (m) fields.poaPhone = m[1].trim();
    }
    if (!fields.wpmQty) {
      const m = t.match(/(?:wood\s*packaging\s*(?:qty|quantity|packages)|wpm\s*(?:qty|packages)|木质包装件数|木质包装数量)\s*[:：]\s*([^\n]{2,40})/i);
      if (m) fields.wpmQty = m[1].trim();
    }
    if (!fields.nclContract) {
      const m = t.match(/(?:ncl\s*contract(?:\s*no)?|bonded\s*contract(?:\s*no)?|核注合同号|加工合同号)\s*[:：]\s*([^\n]{2,40})/i);
      if (m) fields.nclContract = m[1].trim();
    }
    if (!fields.relChannel) {
      const m = t.match(/(?:release\s*channel|customs\s*channel|放行通道|通关通道)\s*[:：]\s*([^\n]{2,40})/i);
      if (m) fields.relChannel = m[1].trim();
    }
    if (!fields.vgmMethod) {
      const m = t.match(/(?:weighing\s*method|vgm\s*method|称重方法|VGM 方法)\s*[:：]\s*([^\n]{2,40})/i);
      if (m) fields.vgmMethod = m[1].trim();
    }
    if (!fields.ipPolicyNo) {
      const m = t.match(/(?:(?:marine\s*)?(?:cargo\s*)?policy\s*(?:no|number)|insurance\s*policy\s*(?:no|number)|保单号|保险单号)\s*[:：]\s*([^\n]{2,40})/i);
      if (m) fields.ipPolicyNo = m[1].trim();
    }
    if (!fields.exportPreNo) {
      const m = t.match(/(?:export\s*pre-?entry(?:\s*(?:no|number))?|出口预录入编号|出口预录入号)\s*[:：]\s*([^\n]{2,40})/i);
      if (m) fields.exportPreNo = m[1].trim();
    }
    if (!fields.amsNo) {
      const m = t.match(/(?:ams\s*(?:house\s*)?(?:bill|no|number|ref)|AMS 舱单号|AMS编号)\s*[:：]\s*([^\n]{2,40})/i);
      if (m) fields.amsNo = m[1].trim();
    }
    if (!fields.isfNo) {
      const m = t.match(/(?:isf\s*(?:no|number|ref)|ISF 编号|ISF号)\s*[:：]\s*([^\n]{2,40})/i);
      if (m) fields.isfNo = m[1].trim();
    }
    if (!fields.fumDosage) {
      const m = t.match(/(?:fumigant\s*dosage|fumigation\s*dosage|药剂用量|熏蒸剂量|熏蒸用量)\s*[:：]\s*([^\n]{2,40})/i);
      if (m) fields.fumDosage = m[1].trim();
    }
    if (!fields.trtDuration) {
      const m = t.match(/(?:treatment\s*duration|quarantine\s*duration|处理时长|检疫处理时长)\s*[:：]\s*([^\n]{2,40})/i);
      if (m) fields.trtDuration = m[1].trim();
    }
    if (!fields.iqpEmail) {
      const m = t.match(/(?:iq\s*(?:contact\s*)?email|报检邮箱|报检电子邮箱)\s*[:：]\s*([^\n]{2,80})/i);
      if (m) fields.iqpEmail = m[1].trim();
    }
    if (!fields.doPickupAt) {
      const m = t.match(/(?:pickup\s*(?:time|at)|delivery\s*pickup|提货时间|提货时刻)\s*[:：]\s*([^\n]{2,40})/i);
      if (m) fields.doPickupAt = m[1].trim();
    }
    if (!fields.plPacker) {
      const m = t.match(/(?:packing\s*list\s*packer|packed\s*by|装箱单装箱人|装箱人姓名)\s*[:：]\s*([^\n]{2,80})/i);
      if (m) fields.plPacker = m[1].trim();
    }
    if (!fields.phyTreatment) {
      const m = t.match(/(?:phyto(?:sanitary)?\s*treatment|植检处理方法|植物检疫处理)\s*[:：]\s*([^\n]{2,80})/i);
      if (m) fields.phyTreatment = m[1].trim();
    }
    if (!fields.hcInspector) {
      const m = t.match(/(?:health\s*inspector|sanitary\s*inspector|卫生证检验员|卫生检验员)\s*[:：]\s*([^\n]{2,80})/i);
      if (m) fields.hcInspector = m[1].trim();
    }
    if (!fields.dgdEmsn) {
      const m = t.match(/(?:emsn|ems\s*no|emergency\s*schedule|应急编号|危险品应急编号)\s*[:：]\s*([^\n]{2,40})/i);
      if (m) fields.dgdEmsn = m[1].trim();
    }
    harvestAllContainers(t, fields);
  }

  function harvestAllContainers(text, fields) {
    const t = String(text || "").toUpperCase();
    const re = /\b([A-Z]{3}[UJZ])[\s\-]?([0-9OIL]{6,8})\b/g;
    const codes = [];
    let m;
    while ((m = re.exec(t))) {
      let digits = m[2].replace(/O/g, "0").replace(/[IL]/g, "1");
      if (digits.length < 7) continue;
      const raw = m[1] + digits.slice(0, 7);
      const code = iso6346Valid(raw) ? raw : (iso6346Fix(raw) || "");
      if (!code || !/^[A-Z]{4}\d{7}$/.test(code)) continue;
      if (codes.indexOf(code) < 0) codes.push(code);
    }
    if (!codes.length) return;
    const have = normalizeContainers(fields);
    codes.forEach((code) => {
      if (!have.some((c) => c.containerNo === code)) have.push(cleanContainer({ containerNo: code }));
    });
    fields.containers = have.slice(0, 12);
    if (!fields.containerNo && have[0]) fields.containerNo = have[0].containerNo;
  }

  function assignField(fields, conf, key, val, score) {
    if (!key || !val || fields[key]) return;
    fields[key] = key === "hsCode" ? normalizeHs(val) : val;
    conf[key] = score;
  }

  function splitCsvLine(line) {
    const s = String(line || "");
    if (s.includes("\t")) return s.split("\t").map((c) => c.trim());
    const once = s.split(/[,;]/);
    if (once.length >= 2 && aliasKey(once[0])) {
      const i = s.search(/[,;]/);
      return [s.slice(0, i).trim(), s.slice(i + 1).trim()];
    }
    return s.split(/[,;\t]/).map((c) => c.trim());
  }

  function parseLabeledText(text) {
    const fields = emptyShipment();
    const conf = {};
    const lines = String(text || "")
      .split(/\r?\n/)
      .map((l) => l.replace(/\s+/g, " ").trim())
      .filter(Boolean);

    for (let i = 0; i < lines.length; i++) {
      const line = lines[i];
      const colonParts = line.split(/[:：\t]/);
      let key = aliasKey(colonParts[0]);
      let val = colonParts.slice(1).join(":").trim();
      if (key && val) {
        assignField(fields, conf, key, val, 98);
        continue;
      }
      const spaced = line.match(/^(.{2,32}?)[:：]?\s+([A-Za-z0-9].+)$/);
      if (spaced) {
        key = aliasKey(spaced[1]);
        if (key && spaced[2]) {
          assignField(fields, conf, key, spaced[2].trim(), 93);
          continue;
        }
      }
      const loneBox = line.replace(/[\s-]/g, "").toUpperCase();
      if (/^[A-Z]{4}\d{7}$/.test(loneBox)) {
        assignField(fields, conf, "containerNo", iso6346Valid(loneBox) ? loneBox : (iso6346Fix(loneBox) || loneBox), 95);
        continue;
      }
      key = aliasKey(line.replace(/[:：]\s*$/, ""));
      if (key && !fields[key] && i + 1 < lines.length) {
        const next = lines[i + 1];
        const nextHead = next.split(/[:：\t]/)[0];
        const nextKeyed = !!(aliasKey(nextHead) && /[:：]/.test(next));
        const nextLabelOnly = !!aliasKey(next.replace(/[:：]\s*$/, "")) && next.length < 28 && !/[0-9]/.test(next);
        if (!nextKeyed && !nextLabelOnly) {
          assignField(fields, conf, key, next, 88);
          i += 1;
        }
      }
    }

    harvestRegex(text, fields);
    FIELD_META.forEach((f) => {
      if (fields[f.key] && !conf[f.key]) conf[f.key] = 90;
    });
    if (!fields.ticketNo) fields.ticketNo = newTicket();
    if (fields.containerNo) fields.containerNo = fields.containerNo.toUpperCase().replace(/[\s-]/g, "");
    attachLines(fields, conf, text);
    return { fields, conf };
  }

  function parseTable(rows) {
    const fields = emptyShipment();
    const conf = {};
    if (!rows || !rows.length) return { fields, conf, text: "" };
    const clean = rows.map((r) => (Array.isArray(r) ? r.map((c) => (c == null ? "" : String(c).trim())) : [String(r)]));
    const text = clean.map((r) => r.join("\t")).join("\n");

    let headerIdx = -1;
    let mapping = [];
    for (let i = 0; i < Math.min(clean.length, 12); i++) {
      const mapped = clean[i].map(aliasKey);
      const hits = mapped.filter(Boolean).length;
      if (hits >= 2) {
        headerIdx = i;
        mapping = mapped;
        break;
      }
    }
    if (headerIdx >= 0) {
      const cargoHits = mapping.filter((k) => LINE_KEYS.indexOf(k) >= 0).length;
      if (cargoHits >= 2) {
        const lines = [];
        for (let r = headerIdx + 1; r < clean.length; r++) {
          const dataRow = clean[r] || [];
          const line = emptyLine();
          let any = false;
          mapping.forEach((key, idx) => {
            if (!key || !dataRow[idx]) return;
            if (LINE_KEYS.indexOf(key) >= 0) {
              line[key] = key === "hsCode" ? normalizeHs(dataRow[idx]) : dataRow[idx];
              any = true;
            } else if (!fields[key]) {
              fields[key] = key === "hsCode" ? normalizeHs(dataRow[idx]) : dataRow[idx];
              conf[key] = 99;
            }
          });
          if (any && lineFilled(line)) lines.push(cleanLine(line));
        }
        if (lines.length) {
          fields.lines = lines;
          rollupHeader(fields);
          conf.description = 99;
          conf.hsCode = 99;
        }
      } else {
        const dataRow = clean[headerIdx + 1] || [];
        mapping.forEach((key, idx) => {
          if (key && dataRow[idx] && !fields[key]) {
            fields[key] = key === "hsCode" ? normalizeHs(dataRow[idx]) : dataRow[idx];
            conf[key] = 99;
          }
        });
      }
    }

    clean.forEach((r) => {
      if (r.length >= 2) {
        const key = aliasKey(r[0]);
        const val = r.slice(1).filter(Boolean).join(" ").trim();
        if (key && val && !fields[key]) {
          fields[key] = key === "hsCode" ? normalizeHs(val) : val;
          conf[key] = 97;
        }
      }
    });

    const labeled = parseLabeledText(text);
    Object.keys(labeled.fields).forEach((k) => {
      if (k === "lines") return;
      if (!fields[k] && labeled.fields[k]) {
        fields[k] = labeled.fields[k];
        conf[k] = labeled.conf[k] || 90;
      }
    });
    if ((!fields.lines || !fields.lines.length) && labeled.fields.lines && labeled.fields.lines.length) {
      fields.lines = labeled.fields.lines;
      rollupHeader(fields);
    }
    harvestRegex(text, fields);
    attachLines(fields, conf, text);
    if (!fields.ticketNo) fields.ticketNo = newTicket();
    if (fields.containerNo) fields.containerNo = fields.containerNo.toUpperCase().replace(/[\s-]/g, "");
    return { fields, conf, text };
  }

  function scoreLine(l) {
    const o = cleanLine(l);
    let score = typeof l.conf === "number" ? l.conf : 0;
    if (!score) {
      score = (o.hsCode ? 35 : 0) + (o.description.length >= 4 ? 25 : 0) + (o.packages ? 20 : 0) + (o.grossWeight ? 15 : 0) + (o.volume ? 5 : 0);
    }
    o.conf = Math.min(98, score);
    o.flagged = !!(l.flagged || o.conf < 80 || !o.description || !o.hsCode);
    return o;
  }

  function harvestCargoLines(text) {
    const rows = String(text || "")
      .split(/\r?\n/)
      .map((l) => l.replace(/\s+/g, " ").trim())
      .filter(Boolean);
    const out = [];
    const seen = {};
    const headerish = /^(no\.?|marks|#|item|description|goods|hs|hts|qty|pkgs|packages|gw|weight|cbm|volume|品名|税号|件数|毛重|净重|体积|装箱单|packing|唛头|嘜头|单价|金额|currency|invoice|原产地|产地证|origin|imo|un no|packing group|危险品|包装等级|税率|折扣|证书号|签证机关|tax|vat|discount|保险|险别|保额|icc|insurer|保费|费率|premium|电放|正本|waybill|sea waybill|delivery order|提货单|被保险人|赔付地|assured|claims payable|debit|费用确认|海运费|杂费|有效期|码头|terminal|滞期|滞箱|demurrage|detention|进口报关|监管方式|贸易方式|设备交接|eir|车队|箱况|进场|出场|箱型|柜型|闪点|危险品申报|dgd|技术名称|装货单|shipping order|截关|补料|装货码头|shipping instruction|码头收据|dock receipt|vgm cutoff|收货员|车牌|报关委托|power of attorney|委托事项|报关行|海关编号|熏蒸|fumigation|处理方式|植物检疫|phytosanitary|植检|药剂|附加声明|电放申请|telex application|舱单预配|cargo manifest|申请人电话|manifest place|卫生证|health certificate|sanitary certificate|放行单|customs release|关区|申报人代码|实验室编号|核注清单|bonded inventory|账册号|核销编号|检疫处理|quarantine treatment|舱单申报人|木质包装|ispm-15|ippc mark|检疫处理单位|转关|关封|transit declaration|指运地|进境地海关|转关运输工具|form e|东盟产地证|入境货物检验检疫|入境检验检疫|entry inspection|委托报检|报检委托|报检备案|报检员|危险品装箱|container packing certificate|装箱人电话|货物用途|报检电话|报检联系电话|转关承运人|Form E 原产地标准|东盟产地证标准|卫生证用途|发票号|发票日期|Form E 进口商|Form E 生产商|预录入编号|进口申报日期|植检到货国|检验检疫结论|报关委托电话|木质包装件数|核注合同号|放行通道|称重方法|保单号|出口预录入|AMS 舱单号|ISF 编号|药剂用量|处理时长|报检邮箱|提货时间|装箱单装箱人|植检处理方法|卫生证检验员|应急编号|费用确认单号|装货单号|补料编号|设备交接单号)/i;
    rows.forEach((raw, idx) => {
      const joined = idx + 1 < rows.length ? (raw + " " + rows[idx + 1]) : raw;
      const pickHs = (line) => line.match(/\b(\d{4}\.\d{2}\.\d{2,4}|\d{8,10})\b/);
      const pickGw = (line) => line.match(/([\d,.]+)\s*(KGS|KG|MT)\b/i);
      const pickPkg = (line) => line.match(/(\d[\d,]*)\s*(CTNS|CARTONS|PKGS|PACKAGES|PLTS|PALLETS|PCS|CARTON|纸箱|木箱|件|箱)\b/i);
      const looksRow = (line) => {
        const hsM = pickHs(line);
        const gwM = pickGw(line);
        const pkgM = pickPkg(line);
        return (hsM && pkgM) || (hsM && gwM) || (pkgM && gwM && /[A-Za-z\u4e00-\u9fff]{4,}/.test(line));
      };
      const line = looksRow(raw) ? raw : (looksRow(joined) ? joined : "");
      if (!line) return;
      const colon = line.split(/[:：]/);
      if (colon.length >= 2) {
        const headKey = aliasKey(colon[0]);
        if (headKey) {
          const rest = colon.slice(1).join(":").trim();
          if (LINE_KEYS.indexOf(headKey) < 0) return;
          if (rest.split(/\s+/).length < 8) return;
        }
      }
      if (headerish.test(line) && !/\d{4}\.\d{2}/.test(line) && !/\d{8,10}/.test(line)) return;
      const hsM = pickHs(line);
      const gwM = pickGw(line);
      const nwM = line.match(/(?:N\.?W\.?|NET(?:\s*WT)?|净重)\s*[:：]?\s*([\d,.]+)\s*(KGS|KG|MT)?\b/i);
      const volM = line.match(/([\d,.]+)\s*(CBM|M3|M³)\b/i);
      const pkgM = pickPkg(line);
      const looksOk = (hsM && pkgM) || (hsM && gwM) || (pkgM && gwM && /[A-Za-z\u4e00-\u9fff]{4,}/.test(line));
      if (!looksOk) return;
      let desc = line
        .replace(/\b(\d{4}\.\d{2}\.\d{2,4}|\d{8,10})\b/, " ")
        .replace(/([\d,.]+)\s*(KGS|KG|MT)\b/gi, " ")
        .replace(/([\d,.]+)\s*(CBM|M3|M³)\b/gi, " ")
        .replace(/(\d[\d,]*)\s*(CTNS|CARTONS|PKGS|PACKAGES|PLTS|PALLETS|PCS|CARTON|件|箱)\b/gi, " ")
        .replace(/\b(HS|HTS|CODE|NO\.?|#)\b/gi, " ")
        .replace(/^[\d.\-)]+\s*/, "")
        .replace(/\s+/g, " ")
        .trim();
      const lineObj = scoreLine({
        hsCode: hsM ? hsM[1] : "",
        description: desc.slice(0, 90),
        packages: pkgM ? pkgM[1].replace(/,/g, "") + " " + String(pkgM[2]).toUpperCase().replace("件", "CTNS").replace("箱", "CTNS") : "",
        grossWeight: gwM ? gwM[1] + " " + gwM[2].toUpperCase().replace(/^KG$/, "KGS") : "",
        netWeight: nwM ? nwM[1] + (nwM[2] ? " " + nwM[2].toUpperCase().replace(/^KG$/, "KGS") : "") : "",
        volume: volM ? volM[1] + " CBM" : "",
      });
      const sig = LINE_KEYS.map((k) => lineObj[k]).join("|");
      if (seen[sig] || !lineFilled(lineObj)) return;
      seen[sig] = 1;
      out.push(lineObj);
    });
    return out.slice(0, 30);
  }

  function ocrItemPoly(it) {
    if (!it) return [];
    if (Array.isArray(it.poly) && it.poly.length) return it.poly;
    if (Array.isArray(it.box) && it.box.length) return it.box;
    if (it.box && it.box.points) return it.box.points;
    return [];
  }

  function ocrPt(p) {
    if (Array.isArray(p)) return { x: Number(p[0]) || 0, y: Number(p[1]) || 0 };
    return { x: Number(p && p.x) || 0, y: Number(p && p.y) || 0 };
  }

  function ocrMean(it) {
    const pts = ocrItemPoly(it).map(ocrPt);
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

  function clusterOcrRows(items) {
    const list = (items || []).filter((it) => it && String(it.text || "").trim());
    if (list.length <= 1) return [list];
    const heights = list.map((it) => ocrMean(it).h).sort((a, b) => a - b);
    const rowH = heights[Math.floor(heights.length / 2)] * 0.7;
    const ordered = list.slice().sort((a, b) => ocrMean(a).y - ocrMean(b).y || ocrMean(a).x - ocrMean(b).x);
    const rows = [];
    let cur = [];
    let y0 = null;
    ordered.forEach((it) => {
      const y = ocrMean(it).y;
      if (y0 == null || Math.abs(y - y0) <= rowH) {
        cur.push(it);
        y0 = y0 == null ? y : y0 * 0.65 + y * 0.35;
      } else {
        cur.sort((a, b) => ocrMean(a).x - ocrMean(b).x);
        rows.push(cur);
        cur = [it];
        y0 = y;
      }
    });
    if (cur.length) {
      cur.sort((a, b) => ocrMean(a).x - ocrMean(b).x);
      rows.push(cur);
    }
    return rows;
  }

  function harvestFromOcrItems(items) {
    const rows = clusterOcrRows(items);
    const out = [];
    const seen = {};
    rows.forEach((row) => {
      if (!row || !row.length) return;
      const joined = row.map((it) => String(it.text || "").trim()).filter(Boolean).join(" ");
      if (!joined) return;
      const fromText = harvestCargoLines(joined);
      if (fromText.length) {
        fromText.forEach((l) => {
          const sig = LINE_KEYS.map((k) => l[k]).join("|");
          if (seen[sig]) return;
          seen[sig] = 1;
          out.push(l);
        });
        return;
      }
      if (row.length < 2) return;
      const line = emptyLine();
      row.forEach((it) => {
        const t = String(it.text || "").trim();
        if (!t) return;
        const hs = t.match(/\b(\d{4}\.\d{2}\.\d{2,4}|\d{8,10})\b/);
        const pkg = t.match(/(\d[\d,]*)\s*(CTNS|CARTONS|PKGS|PACKAGES|PLTS|PALLETS|PCS|CARTON|件|箱)\b/i);
        const vol = t.match(/([\d,.]+)\s*(CBM|M3|M³)\b/i);
        const gw = t.match(/([\d,.]+)\s*(KGS|KG|MT)\b/i);
        const nw = /(?:N\.?W\.?|NET|净重)/i.test(t) && gw;
        if (hs && !line.hsCode && t.replace(hs[0], "").replace(/\s/g, "").length < 6) {
          line.hsCode = hs[1];
          return;
        }
        if (pkg && !line.packages) {
          line.packages = pkg[1].replace(/,/g, "") + " " + String(pkg[2]).toUpperCase().replace("件", "CTNS").replace("箱", "CTNS");
          return;
        }
        if (vol && !line.volume) {
          line.volume = vol[1] + " CBM";
          return;
        }
        if (gw) {
          const w = gw[1] + " " + gw[2].toUpperCase().replace(/^KG$/, "KGS");
          if (nw && !line.netWeight) line.netWeight = w;
          else if (!line.grossWeight) line.grossWeight = w;
          return;
        }
        if (/[A-Za-z\u4e00-\u9fff]{3,}/.test(t) && t.length < 90 && !line.description) {
          line.description = t.slice(0, 90);
        }
      });
      const scored = scoreLine(line);
      const sig = LINE_KEYS.map((k) => scored[k]).join("|");
      if (seen[sig] || !lineFilled(scored)) return;
      if (!(scored.hsCode || (scored.description && scored.packages) || (scored.description && scored.grossWeight))) return;
      seen[sig] = 1;
      out.push(scored);
    });
    return out.slice(0, 30);
  }

  function attachLines(fields, conf, text, ocrItems) {
    fields = fields || emptyShipment();
    conf = conf || {};
    const fromText = Array.isArray(fields.lines) ? fields.lines.map(scoreLine).filter(lineFilled) : [];
    const fromOcr = ocrItems && ocrItems.length ? harvestFromOcrItems(ocrItems) : [];
    let lines = fromText;
    if (fromOcr.length && (!fromText.length || fromOcr.length >= fromText.length)) lines = fromOcr;
    if (!lines.length) lines = harvestCargoLines(text);
    if (lines.length) {
      fields.lines = lines;
      rollupHeader(fields);
      const scores = lines.map((l) => l.conf || 70);
      conf.lines = Math.min.apply(null, scores);
    }
    return { fields, conf };
  }

  function sourceHash(s) {
    return FIELD_META.map((f) => String((s && s[f.key]) || "").trim()).join("|") + "|" + String((s && s.ticketNo) || "") + "|" + linesSig(s) + "|" + containersSig(s);
  }

  function snapshot(s) {
    const o = { ticketNo: s.ticketNo };
    FIELD_META.forEach((f) => (o[f.key] = s[f.key] || ""));
    o.lines = normalizeLines(s);
    o.containers = normalizeContainers(s);
    return o;
  }

  function ruleOn(id) {
    return !w.SmartRules || w.SmartRules.on(id);
  }

  function buildCheck(source, generated, selectedDocs) {
    const currentHash = sourceHash(source);
    const rows = [];
    const fields = [{ key: "ticketNo", label: "票号 / Ticket", required: true }].concat(FIELD_META);
    const notifyRequired = ruleOn("notify") && selectedDocs.some((d) => d === "ams" || d === "bl");
    fields.forEach((meta) => {
      const row = { key: meta.key, label: meta.label, required: !!meta.required, source: String(source[meta.key] || "").trim() };
      selectedDocs.forEach((d) => {
        const g = generated[d];
        row[d] = g && g.fields ? String(g.fields[meta.key] || "").trim() : "";
        row[d + "_stale"] = !!(g && g.sourceHash && g.sourceHash !== currentHash);
      });
      const vals = selectedDocs.map((d) => row[d]);
      const present = vals.filter((v) => v && v !== "（未生成）");
      const hasEmpty = (meta.required || (meta.key === "notifyParty" && notifyRequired)) && vals.some((v) => !v);
      const unique = new Set(present.map((v) => v.toUpperCase()));
      let ruleWarn = "";
      if (ruleOn("iso6346") && meta.key === "containerNo" && row.source) {
        if (!/^[A-Z]{4}\d{7}$/.test(row.source)) ruleWarn = "柜号应为 4 位字母 + 7 位数字（ISO 6346）";
        else if (!iso6346Valid(row.source)) ruleWarn = "柜号校验位不正确（ISO 6346 check digit）";
      }
      if (ruleOn("hs") && meta.key === "hsCode" && row.source) {
        if (!hsLooksValid(row.source)) {
          ruleWarn = "HS 编码建议采用 xxxx.xx.xx 或 xxxx.xx.xxxx 格式";
          row.fixTo = hsFixForLane(row.source, source.pod);
        } else if (!hsLaneLooksValid(row.source, source.pod)) {
          const us = hsLane(source.pod) === "us";
          ruleWarn = us ? "美线 HS 须 10 位（HTSUS）" : "该航线 HS 建议 8 位";
          row.fixTo = hsFixForLane(row.source, source.pod);
        }
      }
      if (ruleOn("notify") && meta.key === "notifyParty" && selectedDocs.includes("ams") && !row.source) {
        ruleWarn = "AMS 24h：Notify Party 为空，可能触发 DNL";
      }
      const stale = selectedDocs.some((d) => row[d + "_stale"]);
      row.ruleWarn = ruleWarn;
      row.stale = stale;
      row.hasEmpty = hasEmpty;
      row.mismatch = unique.size > 1;
      row.sourceMismatch = present.some((v) => v.toUpperCase() !== row.source.toUpperCase() && row.source);
      rows.push(row);
    });
    const srcLines = linesLabel(source);
    if (srcLines) {
      const row = { key: "lines", label: "货描明细行", required: false, source: srcLines };
      selectedDocs.forEach((d) => {
        const g = generated[d];
        row[d] = g && g.fields ? linesLabel(g.fields) : "";
        row[d + "_stale"] = !!(g && g.sourceHash && g.sourceHash !== currentHash);
      });
      const vals = selectedDocs.map((d) => row[d]);
      const unique = new Set(vals.filter(Boolean).map((v) => v.toUpperCase()));
      row.ruleWarn = "";
      row.stale = selectedDocs.some((d) => row[d + "_stale"]);
      row.hasEmpty = false;
      row.mismatch = unique.size > 1;
      row.sourceMismatch = vals.some((v) => v && v.toUpperCase() !== srcLines.toUpperCase());
      rows.push(row);
    }
    const srcCtr = containersLabel(source);
    if (srcCtr) {
      const row = { key: "containers", label: "柜清单", required: false, source: srcCtr };
      selectedDocs.forEach((d) => {
        const g = generated[d];
        row[d] = g && g.fields ? containersLabel(g.fields) : "";
        row[d + "_stale"] = !!(g && g.sourceHash && g.sourceHash !== currentHash);
      });
      const vals = selectedDocs.map((d) => row[d]);
      const unique = new Set(vals.filter(Boolean).map((v) => v.toUpperCase()));
      row.ruleWarn = "";
      row.stale = selectedDocs.some((d) => row[d + "_stale"]);
      row.hasEmpty = false;
      row.mismatch = unique.size > 1;
      row.sourceMismatch = vals.some((v) => v && v.toUpperCase() !== srcCtr.toUpperCase());
      rows.push(row);
    }
    normalizeContainers(source).forEach((c, i) => {
      if (!ruleOn("iso6346") || !c.containerNo || iso6346Valid(c.containerNo)) return;
      const row = {
        key: "ctr-iso-" + i,
        label: "柜号 #" + (i + 1),
        required: false,
        source: c.containerNo,
        ruleWarn: "ISO 6346 校验位不正确",
        fixTo: iso6346Fix(c.containerNo),
        stale: false,
        hasEmpty: false,
        mismatch: false,
        sourceMismatch: false,
      };
      selectedDocs.forEach((d) => { row[d] = c.containerNo; });
      rows.push(row);
    });
    normalizeLines(source).forEach((l, i) => {
      if (ruleOn("hs") && l.hsCode) {
        let warn = "";
        let fixTo = "";
        if (!hsLooksValid(l.hsCode)) {
          warn = "明细行 HS 格式未通过";
          fixTo = hsFixForLane(l.hsCode, source.pod);
        } else if (!hsLaneLooksValid(l.hsCode, source.pod)) {
          warn = hsLane(source.pod) === "us" ? "美线明细 HS 须 10 位" : "该航线明细 HS 建议 8 位";
          fixTo = hsFixForLane(l.hsCode, source.pod);
        }
        if (warn) {
          const row = { key: "line-hs-" + i, label: "明细 HS #" + (i + 1), required: false, source: l.hsCode, ruleWarn: warn, fixTo, stale: false, hasEmpty: false, mismatch: false, sourceMismatch: false };
          selectedDocs.forEach((d) => { row[d] = l.hsCode; });
          rows.push(row);
        }
      }
    });
    const custom = (w.SmartRules && w.SmartRules.get().custom) || [];
    custom.filter((r) => r.enabled).forEach((r) => {
      const val = String(source[r.field] || "").trim();
      let fail = false;
      if (r.test === "regex") {
        try { fail = !(new RegExp(r.pattern)).test(val); } catch (e) { fail = true; }
      } else {
        fail = !val;
      }
      if (!fail) return;
      const row = { key: r.field, label: r.name, required: r.test !== "regex", source: val, ruleWarn: r.message || "未通过自定义规则", stale: false, hasEmpty: !val, mismatch: false, sourceMismatch: false };
      selectedDocs.forEach((d) => {
        const g = generated[d];
        row[d] = g && g.fields ? String(g.fields[r.field] || "").trim() : "";
      });
      rows.push(row);
    });
    return rows;
  }

  function mergeExtracts(results) {
    const fields = emptyShipment();
    const conf = {};
    const source = {};
    const rawParts = [];
    (results || []).forEach((r) => {
      if (!r || !r.fields) return;
      if (r.rawText) rawParts.push("----- " + (r.fileName || r.method || "file") + " -----\n" + r.rawText);
      const keys = Object.keys(emptyShipment()).filter((k) => k !== "lines");
      keys.forEach((k) => {
        const v = r.fields[k];
        const c = (r.conf && r.conf[k]) || (v ? 80 : 0);
        if (v && (!fields[k] || c > (conf[k] || 0))) {
          fields[k] = v;
          conf[k] = c;
          source[k] = r.fileName || r.method || "";
        }
      });
    });
    const allLines = [];
    (results || []).forEach((r) => {
      (normalizeLines(r.fields || {})).forEach((l) => {
        if (!allLines.some((x) => linesSig({ lines: [x] }) === linesSig({ lines: [l] }))) allLines.push(l);
      });
    });
    if (allLines.length) {
      fields.lines = allLines;
      rollupHeader(fields);
    }
    const allCtr = [];
    (results || []).forEach((r) => {
      (normalizeContainers(r.fields || {})).forEach((c) => {
        if (!allCtr.some((x) => x.containerNo === c.containerNo)) allCtr.push(c);
      });
    });
    if (allCtr.length) {
      fields.containers = allCtr;
      rollupContainers(fields);
    }
    if (!fields.ticketNo) fields.ticketNo = newTicket();
    return {
      fields,
      conf,
      source,
      rawText: rawParts.join("\n"),
      method: "多文件合并 " + (results || []).length + " 份",
      engine: ((results || []).map((r) => r.engine).filter(Boolean)[0]) || "merge",
      files: (results || []).map((r) => r.fileName).filter(Boolean),
    };
  }

  w.SmartDoc = {
    FIELD_META,
    emptyShipment,
    parseLabeledText,
    parseTable,
    iso6346Digit,
    iso6346Valid,
    iso6346Fix,
    normalizeHs,
    hsLooksValid,
    hsFix,
    hsLane,
    hsLaneNeed,
    hsLaneLooksValid,
    hsFixForLane,
    suggestFixes,
    sourceHash,
    snapshot,
    buildCheck,
    newTicket,
    harvestRegex,
    splitCsvLine,
    aliasKey,
    mergeExtracts,
    LINE_KEYS,
    emptyLine,
    normalizeLines,
    rollupHeader,
    linesLabel,
    linesSig,
    harvestCargoLines,
    harvestFromOcrItems,
    attachLines,
    scoreLine,
    emptyContainer,
    cleanContainer,
    normalizeContainers,
    containersLabel,
    containersSig,
    rollupContainers,
    harvestAllContainers,
  };
})(window);
