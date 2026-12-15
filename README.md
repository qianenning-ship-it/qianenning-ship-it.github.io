# 智单通 SmartDoc

面向国际货代企业的单证智能填报与校验 SaaS。界面风格参考 [海管家 hgj.com](https://www.hgj.com/)。

## 在线访问

把下面网址发给别人即可在浏览器直接打开：

**https://qianenning-ship-it.github.io/**

- 官网首页：https://qianenning-ship-it.github.io/
- 登录：https://qianenning-ship-it.github.io/login.html
- 工作台：https://qianenning-ship-it.github.io/app.html
- 只读协作页：https://qianenning-ship-it.github.io/view.html（发单页「只读协作链接」，对方无需登录）

演示账号：制单员 `demo@smartdoc.com`　复核员 `checker@smartdoc.com`　密码均为 `demo123`

GitHub Pages 走浏览器解析：Excel / 电子 PDF 抽文本；扫描件用 PP-OCRv5（ONNX / WASM，中英）。首次打开扫描识别会下载约 20MB 模型并缓存在浏览器。Mac / Windows 用 Chrome 即可。档案按企业名称写入 `smartdoc_vault_*`，同一公司的制单员 / 复核员共用票库；可导出 JSON 给同事导入。

## 本地（含 RapidOCR）

双击本目录的 `启动智单通.bat`，或运行：

```
D:\Python\python.exe server.py
```

然后访问 http://127.0.0.1:8090/

发给别人用在线地址即可，不必开本机服务。

依赖：`flask`、`openpyxl`、`pymupdf`、`pillow`、`rapidocr_onnxruntime`（见 `requirements.txt`）。

工作台会探测 `/api/health`：连上则 Excel/PDF/图片走服务端识别；否则自动退回浏览器解析。

## 核心流程（不可跳过）

1. 上传真实 Excel / CSV / PDF / 图片（可一次多份合并成一票），抽出可改字段。多文件部分失败时保留成功份，提示失败文件下一步怎么处理
2. 确认建档后同源生成海运提单、AMS、出口报关单、ISF、装箱单、VGM、到货通知（写入档案快照）。出单页对照档案与快照：整票覆盖、保留快照、或按字段写回
3. 对已生成快照做交叉校验：一致性、ISO 6346 柜号、HS 格式、AMS 24h / ISF 10+2 提示
4. 一键按档案修正快照，导出/打印校验报告；单证可下载 HTML / Word / A4 PDF（船司套版），或打包 ZIP
5. 发单与收件：JSON 包带校验报告与时间线；导入先核对再载入，可点「已核对并回传」
6. 货物档案里打开「作业夹」回看来源文件、已出单证、校验摘要、发单时间线、模拟申报回执、截关状态与批注
7. 提单可切换 COSCO / MSC / MAERSK / OOCL / CMA CGM / Hapag-Lloyd / ONE / Evergreen / Wan Hai / Yang Ming / ZIM / HMM / Hamburg Süd / PIL / KMTC / SITC / APL / NYK / MOL / ANL / CNC / TS Lines / SM Line / Interasia / CULines / RCL / FESCO / 中谷 / Matson / Sinokor / Heung-A / 安通 / 锦江 / 中外运 / X-Press Feeders / Unifeeder / 浦海 / Gold Star / IRISL / Nam Sung / ACL / Grimaldi / Arkas / Emirates / WEC / Nile Dutch / Sealand / UASC / China Shipping / Safmarine / P&O Nedlloyd / MCC / Turkon / Seago / Marfret / Seaboard / Alligator / Safetrans 套版；规则库可开关并随包发出；校验页可模拟申报 AMS / ISF，并下载 CUSCAR / ISF XML 草稿（拒绝原因对应报文节点）
8. 档案填 ETD 后自动计算 AMS 24h / ISF 截关；过点未 Accepted 在顶栏和作业夹标红
9. 顶栏可切换已挂起的票，或「复制上一票」改柜号/船期；发单页分享码 / `#sd=` 链接跨浏览器载入
10. 截关看板按 AMS/ISF 截止排序全库票；作业夹记录字段修订并可回滚；只读协作链接走 `view.html`（可看档案/批注，不能写入）
11. 识别建档、同源出单、模拟申报各扣 1 票额度，套餐页可导出审计 CSV
12. 货描支持多行品名 / HS / 件数 / 毛重 / 单价，同源写入三十五套单证与 AMS CUSCAR / ISF XML
13. 收件遇本机同票时并排对账，可整票覆盖或按字段合并
14. 制单员校验通过后须复核员（checker@smartdoc.com）确认，才能模拟申报
15. 截关看板可导出 ICS；工作台票数 / 待办 / 通过率 / 工时按档案库实算
16. 装箱单 / VGM（货重+默认皮重 3800 KGS）/ 到货通知（ETA=ETD+14d）同源出单；提单 HTML 按船司 A4 页边距打印
17. 发单页可设分享口令，生成 SD2（AES-GCM + PBKDF2）加密令牌，对方在 `view.html` 输入口令解锁
18. 套餐页可导出 / 导入企业票库 JSON；本地 8090 可选提供 `/api/vault`（没有常开主机时不要依赖它）
19. 扫描装箱单 / 托书会拆货描多行，低置信行黄底待确认
20. 作业夹把扫描件缩略图和 OCR 原文存在本机 IndexedDB
21. 协作收件只走浏览器：粘贴 SD2/JSON 写入本机收件箱，不需要 8090 或云主机
22. 同源输出订舱确认书（Booking Confirmation），与提单船司套版同一档案
23. 柜号 ISO 6346 校验位与 HS 点分格式可一键采用建议修正
24. Service Worker 缓存 PP-OCRv5 / ONNX WASM，第二次扫描不必再下约 20MB 模型
25. A4 PDF / HTML 页脚盖只读短码，对方打开 `view.html` 粘贴（本机分享簿）
26. 柜号前四位箱主码（COSU/MSCU/MAEU/MSKU/OOCU）建议提单/订舱套版，一键采用
27. 只读页可下载「已核对 ACK」JSON，制单员拖进本机收件箱写入回执，不改档案
28. 同源结果可一次打成带页脚短码的 PDF ZIP
29. 美线 HS 须 10 位、其他航线建议 8 位，识别页与校验页可一键采用
30. 唛头 Marks 写入货物档案，同源填入提单 Marks 栏与装箱单 Marks & Nos.
31. 只读协作页可内嵌预览三十五套单证 HTML，不必先下载
32. 档案列表与作业夹显示协作 ACK 灯（已核对 / 待回执）
33. 箱主码 CMAU / HLCU / ONEU 分别建议 CMA CGM / Hapag-Lloyd / ONE 套版
34. 商业发票同源第 9 套：单价 × 件数 = 金额，装箱单同步金额栏
35. 一票多柜 `containers[]` 写入提单 / VGM / AMS / ISF XML，第一柜同步表头
36. 分享簿可导出 / 导入 JSON，同事本机同步短码，无需 8090
37. 箱主码 EGLV/EMCU → Evergreen，WHLU → Wan Hai，YMLU → Yang Ming
38. 产地证 COO 同源第 10 套：原产国默认 CHINA，原产地标准 WO/WP/PSR 写入表格
39. 档案填了 IMO Class / UN No. 才写入提单（及 AMS）危险品条款，空则不编造
40. 到货通知可下载 RFC 822 `.eml`，本机邮件客户端打开，不经过服务器
41. 档案可按已核对 / 待回执筛选，一键打包已核对票 JSON ZIP
42. 箱主码 ZIMU → ZIM，HMMU/HDMU → HMM，SUDU → Hamburg Süd，一点采用套版
43. 只读协作页可对当前预览一键打印 A4 或下载 PDF，不必回工作台
44. 发票税率 / 折扣写入合计（小计 − 折扣 + 税率%），装箱单金额栏仍用货值小计
45. 产地证证书号 / 签证机关同源；作业夹可下载到货通知 `.eml`
46. 保险单 I/P 同源第 11 套：保额默认发票合计，险别默认 ICC (A)，保险公司未填留空
47. 只读协作页可下载到货通知 `.eml`
48. 箱主码 PCLU → PIL，KKTU/KMTU → KMTC，SITU → SITC
49. 作业夹可一键下载本票 PDF ZIP，不必先载入制单页
50. 电放保函 TLX 同源第 12 套：发货人致船司、收货人为放货对象，草稿不签章、不编造担保金额
51. 只读协作页可一键打包本票 PDF ZIP，不必回工作台
52. 箱主码 APLU → APL，NYKU/NYKS → NYK，MOLU → MOL，一点采用套版
53. 保险单保费 / 费率写在保额旁；费率与保额都有数字时才算保费，未填不编造
54. 海运单 SWB 同源第 13 套：不可转让、非物权凭证，与提单同一船司套版
55. 只读协作页可切换船司套版预览，不改档案；JSON / ACK 仍用原套版
56. 箱主码 ANLU → ANL，CNCU → CNC，TSLU → TS Lines，一点采用套版
57. 电放保函写入 B/L 正本份数与电放原因，未填不编造
58. 提货单 D/O 同源第 14 套：目的港提货草稿，与提单同一船司套版，非正式签章件
59. 只读协作页可一键打包 ACK + 本票 JSON ZIP，不改预览套版
60. 箱主码 SMLU → SM Line，IALU → Interasia，CULU → CULines，一点采用套版
61. 保险单写入被保险人与赔付地，未填不编造、不默认发货人
62. 费用确认 Debit Note 同源第 15 套：海运费与杂费未填不编造，合计只加已填费用
63. 只读协作页可一键导出 SD2 口令令牌 .txt，未填口令不生成
64. 箱主码 RCLU → RCL，FESU → FESCO，ZGLU → 中谷，一点采用套版
65. 提货单写入有效期与码头 / CY，未填不编造
66. 进口报关单同源第 16 套：境内收货人 / 境外发货人，预录入草稿非正式签章
67. 只读协作页可把本票令牌写入本机分享簿短码，上限 80 条
68. 箱主码 MATU → Matson，SKLU → Sinokor，HALU → Heung-A，一点采用套版
69. 费用确认写入滞期费 / 滞箱费，未填不编造，合计只加已填费用
70. 设备交接单 EIR 同源第 17 套：进/出场、车队、箱况未填不编造
71. 只读协作页可导出本机分享簿 JSON（kind smartdoc-sharebook）
72. 箱主码 ATHU → 安通，JZCU → 锦江，SNLU → 中外运，一点采用套版
73. 进口报关写入监管方式 / 成交方式，未填不编造、不默认一般贸易或 FOB
74. 危险品申报 DGD 同源第 18 套：IMO / UN / 包装等级 / 闪点 / 应急联系未填不编造
75. 只读协作页可导入本机分享簿 JSON（merge，上限 80）
76. 箱主码 XPSU → X-Press Feeders，UESU → Unifeeder，PHSU → 浦海，一点采用套版
77. 设备交接单写入箱型 / 尺寸，未填不编造、不默认 20GP / 40HC
78. 装货单 S/O 同源第 19 套：与提单同一船司套版，截关 / 补料截止未填不编造
79. 只读协作页列出本机分享簿短码，一点打开
80. 箱主码 GSLU → Gold Star，IRSU → IRISL，NSLU → Nam Sung，一点采用套版
81. 危险品申报写入技术名称，未填不编造、不以货描充当
82. 补料 SI 同源第 20 套：与提单同一船司套版，补料截止 / 备注未填不编造
83. 只读协作页可一点复制本机分享簿短码
84. 箱主码 ACLU → ACL，GRIU → Grimaldi，ARKU → Arkas，一点采用套版
85. 装货单写入装货码头，未填不编造、不以起运港或提货码头充当
86. 码头收据 D/R 同源第 21 套：与提单同一船司套版，收货时间 / 收货员未填不编造
87. 只读协作页可删除本机分享簿短码，令牌仍可粘贴打开
88. 箱主码 ESLU → Emirates，WECU → WEC，NIDU → Nile Dutch，一点采用套版
89. 补料写入 VGM 截关，未填不编造、不以补料截止、AMS / ISF 或 ETD 充当
90. 报关委托 同源第 22 套：委托单位用发货人；报关行 / 委托事项 / 有效期未填不编造
91. 只读协作页可清空本机分享簿，令牌仍可粘贴打开
92. 箱主码 SEAU → Sealand，UASU / UACU → UASC，CCLU → China Shipping，一点采用套版
93. 码头收据写入车牌，未填不编造、不以车队充当
94. 熏蒸证 同源第 23 套：证书号 / 方法 / 熏蒸单位 / 日期未填不编造
95. 只读协作页可按短码搜索本机分享簿
96. 箱主码 SAFU → Safmarine，PONU → P&O Nedlloyd，MCCU → MCC，一点采用套版
97. 报关委托写入海关编号，未填不编造、不以 HS 税号充当
98. 植物检疫证 同源第 24 套：证书号 / 签证机关 / 检验地点 / 日期未填不编造
99. 只读协作页分享簿搜索高亮匹配短码
100. 箱主码 TRKU → Turkon，SEJU → Seago，MFTU → Marfret，一点采用套版
101. 熏蒸证写入药剂名称，未填不编造、不以溴甲烷充当
102. 电放申请 同源第 25 套：与电放保函分开；办理处 / 申请原因 / 日期未填不编造
103. 只读协作页分享簿可按短码或票号搜索
104. 箱主码 SBMU → Seaboard，ASLU → Alligator，SFTU → Safetrans，一点采用套版
105. 植物检疫证写入附加声明，未填不编造、不以货描或补料备注充当
106. 舱单预配 同源第 26 套：与 AMS 分开；签发地 / 备注未填不编造
107. 只读协作页分享簿：口令已填时解码 SD2 条目票号
108. 箱主码 ONLU → Asyad，GOSU → Gold Star，KKFU → K Line，SIKU → Samudera，一点采用套版
109. 电放申请写入申请人电话，未填不编造、不以通知方或应急电话充当
110. 卫生证 同源第 27 套：证书号 / 签证机关 / 签发地 / 日期未填不编造
111. 只读协作页分享簿：口令解不开时提示未解开的 SD2 条数
112. 箱主码 EGHU → Evergreen，CSNU → COSCO，HLBU → Hapag-Lloyd，一点采用套版
113. 装箱单写入净重，未填不编造、不以毛重充当
114. 放行单 同源第 28 套：关区 / 申报人代码 / 放行日期 / 备注未填不编造
115. 只读页分享簿失败提示区分损坏令牌与口令错
116. 箱主码 HLXU → Hapag-Lloyd，CSLU → COSCO，一点采用套版
117. 卫生证写入实验室编号，未填不编造、不以卫生证号充当
118. 核注清单 同源第 29 套：账册号 / 申报地海关 / 进出口标志 / 备注未填不编造
119. 只读页打开单条 SD2 时区分损坏令牌与口令错
120. 箱主码 FANU → Hapag-Lloyd，CSGU → COSCO，一点采用套版
121. 放行单写入核销编号，未填不编造、不以放行单号或票号充当
122. 检疫处理单 同源第 30 套：处理方法 / 药剂 / 地点 / 日期未填不编造，与熏蒸证分开
123. 舱单预配写入申报人代码，未填不编造、不以放行单申报人代码充当
124. 箱主码 CGMU / ECMU → CMA CGM，一点采用套版
125. 只读页短码不在本机分享簿时提示「短码未登记」，与令牌损坏分开
126. 木质包装声明 同源第 31 套：声明内容 / ISPM-15 标识 / 声明人 / 日期未填不编造，与检疫处理单分开
127. 检疫处理单写入处理单位，未填不编造、不以熏蒸单位充当
128. 箱主码 MEDU / MSDU → MSC，一点采用套版
129. 只读页粘贴空内容提示「请粘贴分享码或令牌」，与短码未登记分开
130. 转关单 同源第 32 套：关封号 / 转关口岸 / 进境地海关 / 指运地海关 / 备注未填不编造，与进口报关、核注清单分开
131. 木质包装声明写入包装类型，未填不编造、不以货描或唛头充当
132. 箱主码 MSMU / MSNU → MSC，一点采用套版
133. 只读页分享簿搜索无结果时提示「分享簿无匹配」，与空粘贴、短码未登记分开
134. 东盟产地证 Form E 同源第 33 套：证书号未填不编造、不以产地证号充当，与产地证分开
135. 转关单写入运输工具名称，未填不编造、不以船名充当
136. 箱主码 GTIU / MSBU → MSC，一点采用套版
137. 只读页分享簿「已复制短码」写在分享簿提示，打开失败仍写红色错误行
138. 入境货物检验检疫证明 同源第 34 套：证号 / 签证机关 / 地点 / 日期未填不编造，与植检证、卫生证、检疫处理单分开
139. Form E 写入签证机关，未填不编造、不以产地证签证机关充当
140. 箱主码 MSPU / MSYU → MSC，一点采用套版
141. 只读页粘贴带空白的短码仍按短码规则识别
142. 委托报检协议 同源第 35 套：报检单位 / 报检事项 / 有效期 / 备案号未填不编造，与报关委托分开
143. 入境检验检疫证明写入实验室编号，未填不编造、不以卫生证实验室编号或本证号充当
144. 箱主码 MSGU / MSVU → MSC，一点采用套版
145. 只读页 ACK 包标明只回传核对状态、不改档案

示例文件在 `samples/`。
