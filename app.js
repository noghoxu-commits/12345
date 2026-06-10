const insights = [
  {
    label: "行情阶段",
    value: "概念爆发 -> 业绩兑现 -> 估值重塑",
    text: "报告判断 2026 年 6 月更接近退潮初期，但 Q1 板块净利仍高增，关键在 Q2 验证。",
  },
  {
    label: "真转型标的",
    value: "市值增幅 201%-1792%",
    text: "润泽科技、协创数据、利通电子等已形成算力收入或合同能见度，估值显著重定价。",
  },
  {
    label: "估值安全边际",
    value: "润泽 / 中科曙光相对稳健",
    text: "纯算力云 PE 可达 165-799x，IDC 升级与服务器制造龙头的估值可持续性更强。",
  },
  {
    label: "核心资源排序",
    value: "Preferred > 液冷认证 > NCP",
    text: "报告把英伟达 Preferred 级认证列为最稀缺资源，其次是液冷认证和普通直采渠道。",
  },
  {
    label: "国际对标",
    value: "CoreWeave 证明收入弹性",
    text: "海外 GPU 云验证了重资产扩张和长单模型，也提示高杠杆和净亏损风险。",
  },
  {
    label: "商业模式升级",
    value: "裸租赁 -> Token 工厂",
    text: "未来更高质量收入来自基础服务费叠加 Token 消耗分成，而非只按服务器或 P 值出租。",
  },
];

const pillars = [
  {
    title: "资源获取",
    text: "高端 GPU、国产 AI 芯片、服务器、网络设备、电力指标与机房容量构成最硬的进入门槛。",
    tags: ["H100/H200", "B 系列", "昇腾"],
  },
  {
    title: "资产建设",
    text: "智算中心、液冷机房、绿电、PUE 和跨集群网络决定算力能否以高出租率长期交付。",
    tags: ["AIDC", "液冷", "PUE"],
  },
  {
    title: "合同变现",
    text: "主流结构是 3+2 年长单、闭口价格、预付 30%-50%，或按量/按时的算力云服务。",
    tags: ["长协", "预付款", "出租率"],
  },
  {
    title: "模式跃迁",
    text: "从单纯硬件出租转向基础服务费 + Token 分成，绑定 AI 视频、推理 API 和模型商业化。",
    tags: ["Token", "推理", "AI 视频"],
  },
];

const modelRows = [
  {
    mode: "长协闭口价",
    explain: "3-5 年固定租金，客户锁定算力规模，常配合大额预付款。",
    companies: "利通电子、中贝通信",
    judgement: "收入可见度强，但无法完全享受后续租金上涨。",
  },
  {
    mode: "批发型托管",
    explain: "整机房或整集群出租，10-15 年长约，适合 IDC 向 AIDC 升级。",
    companies: "润泽科技、光环新网",
    judgement: "稳定性强，毛利率相对温和，客户集中度需要跟踪。",
  },
  {
    mode: "算力云按需",
    explain: "按 GPU 时长、P 值、Token 或算力使用量计费。",
    companies: "协创数据、鸿博股份",
    judgement: "能分享涨价弹性，但收入波动和客户信用风险更高。",
  },
  {
    mode: "框架合同",
    explain: "大额框架 + 分批订单，通常配合并购或新增机房资源。",
    companies: "东阳光",
    judgement: "订单能见度高，但并表、建设和交付节奏需要验证。",
  },
  {
    mode: "销售 + 方案",
    explain: "销售 AI 服务器、芯片、整机和集群解决方案。",
    companies: "寒武纪、浪潮信息、中科曙光",
    judgement: "不是纯租赁模式，但为算力租赁提供上游设备和集群能力。",
  },
];

const ashareFilters = ["全部", "真实兑现", "IDC/AIDC", "服务器/芯片", "布局期", "警示案例", "高估值风险"];
const globalFilters = ["全部", "AI 原生云", "能源型算力", "云巨头", "IDC/机房", "资本市场"];

const ashareCompanies = [
  {
    name: "协创数据",
    code: "300857.SZ",
    category: "真实兑现",
    tags: ["算力云", "英伟达认证", "322亿采购"],
    original: "智能物联终端、SSD 等存储设备",
    position: "智能终端 + 算力基建 + 云端服务三位一体",
    revenue: "2025 年营收 122.36 亿、净利 11.64 亿；2026Q1 算力收入占比跃升至 65%。",
    business: "2024 年获英伟达认证后切入算力云，2025 年 5 次采购公告累计 212 亿，2026 年 2 月再增 110 亿，形成激进扩张路径。",
    market: "2024 年约 +230%，2025 年约 +70%，2026H1 约 +65%；股价区间从 2024 初约 30 元到报告口径当前 283.94 元。",
    beforeAfter: "转型前按消费电子/ODM 制造业 PE 定价；转型后切换到 PS、单 P 算力和成长性定价。",
    valuation: "PE 约 43 -> 165；PB 约 2.9 -> 35.0；市值约 80 亿 -> 1376 亿。",
    sustainability: "待验证：Q1 高增长支撑估值，但 PE 仍偏高。",
    contract: "算力云按量/按时计费，单一客户依赖度高。",
    risk: "322 亿高杠杆扩张、单一客户依赖、应收账款增长。",
    score: 1620,
    tone: "up",
  },
  {
    name: "润泽科技",
    code: "300442.SZ",
    category: "真实兑现",
    tags: ["IDC+AIDC", "字节需求", "高毛利"],
    original: "批发型 IDC 数据中心",
    position: "IDC + AIDC 双轮驱动的算力基础设施龙头",
    revenue: "2025 年营收 56.74 亿、净利 50.50 亿；AIDC 收入 25.10 亿，占比 44.24%，毛利率 48.50%。",
    business: "采用自投、自建、自持、自运维模式，规划 32 万机柜，成熟机房上架率超 90%，2026Q1 AIDC 占比突破 54.8%。",
    market: "2024 年约 +105%，2025 年约 +89%，2026H1 约 +35%；区间从 2024 初约 20 元至报告口径当前约 97 元。",
    beforeAfter: "转型前按传统 IDC 的重资产 PB/PE 定价；AIDC 放量后 PE 中枢上移但仍相对温和。",
    valuation: "PE 约 28 -> 32；PB 约 4 -> 11.8；市值约 300 亿 -> 1600 亿。",
    sustainability: "较可持续：净利高增，PE 32x 在样本中相对合理。",
    contract: "批发型 IDC 长协 10-15 年，AIDC 向长期可持续模式转型。",
    risk: "字节跳动贡献曾超 60%，客户集中和折旧压力是核心风险。",
    score: 433,
    tone: "up",
  },
  {
    name: "利通电子",
    code: "603629.SH",
    category: "真实兑现",
    tags: ["Preferred级", "长协满租", "高端GPU"],
    original: "电视精密结构件",
    position: "传统制造 + AI 算力租赁双主业",
    revenue: "2025 归母净利预计 2.70-3.30 亿，同比 +996.83% 以上；算力毛利率约 49.69%。",
    business: "控股子公司世纪利通运营，中国区稀缺的英伟达 Preferred 级 AI 云/DGX 合作伙伴，H100/H200/B100/GB200 配额是核心壁垒。",
    market: "2024 年约 -28%，2025 年约 +825%，2026H1 约 +50%；报告口径区间从 2024 年约 14 元到当前 180.38 元。",
    beforeAfter: "转型前按制造业 PE 定价；取得 Preferred 认证后按稀缺配额、长单和订单金额重估。",
    valuation: "PE 约 51 -> 252；PB 约 3 -> 25.3；市值约 25 亿 -> 473 亿。",
    sustainability: "风险较高：需持续高增长消化 252x PE。",
    contract: "3.3-3.8 万 P，直租 + 转租，100% 满租，36 个月以上闭口价长单锁定至 2027 年。",
    risk: "客户集中、英伟达芯片断供、转租模式壁垒较弱、毛利率下滑。",
    score: 1792,
    tone: "up",
  },
  {
    name: "中贝通信",
    code: "603220.SH",
    category: "真实兑现",
    tags: ["5G新基建", "8大集群", "调度系统"],
    original: "5G 通信网络建设与服务",
    position: "5G 新基建 + 智算服务双主业",
    revenue: "2025 年营收 32.45 亿、净利 8137 万；智算收入 6.20 亿，同比增长 130.38%，占比 19.1%。",
    business: "已运营 22000P+，在建 10000P+，布局武当、上海、三江源、宁夏、庆阳、海东及海外等 8 大智算集群。",
    market: "2024 年约 +27%，2025 年约 +30%，2026H1 约 +15%；催化来自 6.2 亿智算收入和 19 亿定增。",
    beforeAfter: "转型前按通信工程服务估值；智算收入出现后，估值切向算力资产和长协可见度。",
    valuation: "PE 约 20 -> 100+；市值约 55 亿 -> 130 亿。",
    sustainability: "待验证：收入增长快，但利润承压。",
    contract: "长协闭口价与多集群统一调度并行。",
    risk: "增收不增利、流动比率 0.85、传统业务收缩。",
    score: 136,
    tone: "mixed",
  },
  {
    name: "恒润股份",
    code: "603985.SH",
    category: "真实兑现",
    tags: ["润六尺", "阿里/联通/智谱", "风电+算力"],
    original: "风电法兰、锻件",
    position: "风电 + 算力双轮驱动",
    revenue: "2025 年营收 39.60 亿、净利 8348 万扭亏；算力收入占比 42.11%。",
    business: "控股子公司上海润六尺运营，已交付 6000P+，短期目标 1 万 P，中长期芜湖 4 万 P。",
    market: "2024 年约 -63%，2025 年约 +147%，2026H1 约 +20%；催化来自润六尺净利 +2200%。",
    beforeAfter: "转型前按风电锻件周期估值；算力成为第一大收入来源后，估值按重资产 AI 运营重新定价。",
    valuation: "PE 约 20 -> 400+；市值约 45 亿 -> 111 亿。",
    sustainability: "高风险待验证：PE 极高，需要利润继续兑现。",
    contract: "自建智算中心，客户包括阿里、联通、智谱华章。",
    risk: "风电主业波动、客户集中、折旧与资本开支。",
    score: 147,
    tone: "mixed",
  },
  {
    name: "鸿博股份",
    code: "002229.SZ",
    category: "警示案例",
    tags: ["英博数科", "合同解除", "保留意见"],
    original: "安全印务、彩票印刷",
    position: "AI 算力服务为主，但商业模式和盈利持续性被质疑",
    revenue: "2025 年营收 10.13 亿，净利 -1.46 亿；算力收入 6.14 亿，占比 60.58%。",
    business: "2022 年与英伟达合作设立英博数科，2023 年与百川智能签 13.82 亿云服务协议，2025 年该合同因不可抗力解除。",
    market: "2022-2023 年股价从 6 元到 45 元成为 10 倍股；2024 年约 -69%，2025 年约 +30%，2026H1 约 +10%。",
    beforeAfter: "转型前按传统印刷行业估值；算力概念带来峰值 +567% 的市值弹性，但之后回落。",
    valuation: "PE 从约 137 到亏损不可比；PB 约 3 -> 7.1；市值约 30 亿 -> 峰值约 200 亿后回落至约 90 亿。",
    sustainability: "不可持续：持续亏损，概念已证伪。",
    contract: "算力云按需服务，但大合同频繁解除。",
    risk: "全年仍亏、审计保留意见、经营现金流为负、大额合同执行不确定。",
    score: -57,
    tone: "down",
  },
  {
    name: "宏景科技",
    code: "301396.SZ",
    category: "高估值风险",
    tags: ["云出海", "GB300液冷", "阿里海外"],
    original: "智慧城市、建筑智能化",
    position: "AI 算力租赁 / 智算集群服务商",
    revenue: "2025 年营收 11.82 亿、净利 2645 万扭亏；算力业务 9.04 亿，占比 76.53%。",
    business: "拥有 9000+ 异构 GPU 集群，客户包括京东、阿里海外、中国移动，强调英伟达 GB300 液冷认证和云出海战略。",
    market: "2024 年约 +172%，2025 年约 +325%，2026H1 约 +70%；报告口径区间从 2024 初约 10 元至当前 325.86 元。",
    beforeAfter: "转型前按智慧城市 IT 服务 PE 定价；算力占比迅速提升后切到 PS/单 P 算力定价。",
    valuation: "PE 约 69 -> 799；PB 约 5 -> 38.8；市值约 30 亿 -> 500 亿。",
    sustainability: "风险极高：PE 百分位接近极值，净利规模仍小。",
    contract: "多客户算力服务和海外合作。",
    risk: "资产负债率 76.43%、传统业务萎缩、PE 极高。",
    score: 1567,
    tone: "up",
  },
  {
    name: "寒武纪",
    code: "688256.SH",
    category: "服务器/芯片",
    tags: ["国产AI芯片", "云端产品", "首次盈利"],
    original: "AI 芯片设计",
    position: "国产 AI 算力芯片龙头 + 算力解决方案",
    revenue: "2025 年营收 64.97 亿、净利 20.59 亿首次全年盈利；云端产品线收入 64.76 亿，占比超 99%。",
    business: "以自研芯片、加速卡、智能整机和计算集群解决方案参与算力链条，不是传统租赁商，但直接受益国产算力替代。",
    market: "2024 年约 +300%，2025 年约 +133%，2026H1 约 +70%；报告口径区间从约 75 元至当前约 1200 元。",
    beforeAfter: "亏损期按 PS 定价；盈利后 PE 极高，市场给国产 AI 芯片稀缺性溢价。",
    valuation: "亏损 -> PE 约 435；PB 约 8 -> 72.2；市值约 2000 亿 -> 8163 亿。",
    sustainability: "待验证：需 2026-2027 持续高增长消化。",
    contract: "芯片 + 整机 + 集群方案，一次性收入为主。",
    risk: "前五大客户占比超 80%、存货约 49 亿、国际竞争压力。",
    score: 308,
    tone: "up",
  },
  {
    name: "光环新网",
    code: "300383.SZ",
    category: "IDC/AIDC",
    tags: ["IDC", "AWS中国运营", "4000P建设"],
    original: "IDC + AWS 中国运营",
    position: "IDC 向 AIDC 转型中",
    revenue: "2025 年因 8.65 亿减值亏损 7.59 亿，AIDC 尚未形成规模收入。",
    business: "已有 4000P 智算建设，但算力收入极少，占比低于 5%。",
    market: "2024 年约 +17%，2025 年约 +10%，2026H1 约 +5%，表现明显弱于高弹性算力云标的。",
    beforeAfter: "传统 IDC 估值向 AIDC 估值切换仍很慢。",
    valuation: "转型前市值约 180 亿，当前约 230 亿，增幅约 28%。",
    sustainability: "转型缓慢，需先证明 AIDC 收入规模。",
    contract: "批发型托管和云服务基础设施。",
    risk: "减值、亏损、AIDC 规模收入不足。",
    score: 28,
    tone: "mixed",
  },
  {
    name: "数据港",
    code: "603881.SH",
    category: "布局期",
    tags: ["IDC", "8亿采购", "转型极早"],
    original: "IDC",
    position: "IDC 向智算加速转型的后入者",
    revenue: "报告口径智算收入仅 353 万，占比 0.2%。",
    business: "2026 年 6 月公告 8 亿算力采购，加速从传统 IDC 向智算出租布局。",
    market: "2024 年约 +44%，2025 年约 +31%，2026H1 约 +15%；催化主要来自 2026 年采购公告。",
    beforeAfter: "转型前后估值变化尚不充分，收入贡献仍极低。",
    valuation: "报告未给出完整 PE/PB 重估，当前仍偏布局期。",
    sustainability: "需验证采购落地、客户签约和出租率。",
    contract: "IDC 资源 + 新增算力采购。",
    risk: "转型极慢、收入占比低、短期难贡献利润。",
    score: 15,
    tone: "mixed",
  },
  {
    name: "奥飞数据",
    code: "300738.SZ",
    category: "IDC/AIDC",
    tags: ["字节供应商", "39000+机柜", "35%算力占比"],
    original: "IDC",
    position: "IDC + 算力租赁，字节跳动核心供应商之一",
    revenue: "算力租赁占比突破 35%，5 大集群 39000+ 机柜。",
    business: "依托数据中心机柜和客户资源切入算力租赁。",
    market: "2024 年约 +63%，2025 年约 +104%，2026H1 约 +25%。",
    beforeAfter: "传统 IDC 估值叠加算力租赁成长性，PB/PE 均提升。",
    valuation: "PE 约 46 -> 160；PB 约 3 -> 7.3；市值约 80 亿 -> 261 亿。",
    sustainability: "风险较高：PE 位于历史极高位。",
    contract: "批发托管 + 算力租赁。",
    risk: "高估值、客户资本开支变化、IDC 重资产折旧。",
    score: 226,
    tone: "up",
  },
  {
    name: "东阳光",
    code: "600673.SH",
    category: "布局期",
    tags: ["收购秦淮数据", "字节供应商", "大额框架"],
    original: "铝箔、化工、电子元器件",
    position: "通过并购秦淮数据切入算力基础设施",
    revenue: "秦淮数据尚未并表，算力收入占比约 0%。",
    business: "计划 280 亿收购秦淮数据，2026 年 5 月签 160-190 亿算力大单。",
    market: "2024 年约 +125%，2025 年约 +84%，2026H1 约 +85%；报告口径区间从约 8 元至当前 33.17 元。",
    beforeAfter: "转型前为周期股 PB 定价；并购和大单后按订单金额、IDC 资产和 PS 预期重估。",
    valuation: "PE 约 31 -> 103；PB 约 2 -> 10.3；市值约 200 亿 -> 998 亿。",
    sustainability: "待验证：刚切入算力，需订单落地和秦淮并表。",
    contract: "大额框架 + 分批订单。",
    risk: "重组审批、并表时间、订单执行节奏和高估值消化。",
    score: 399,
    tone: "up",
  },
  {
    name: "浪潮信息",
    code: "000977.SZ",
    category: "服务器/芯片",
    tags: ["AI服务器", "市占52%+", "低毛利"],
    original: "服务器制造",
    position: "AI 服务器龙头，非纯算力租赁",
    revenue: "2025 年营收 1648 亿，整体毛利率 4.77%，净利率 1.46%。",
    business: "AI 服务器国内市占 52%+，为算力租赁企业提供上游硬件和集群交付能力。",
    market: "2024 年约 +75%，2025 年约 +117%，2026H1 约 +30%；报告口径区间从约 20 元至当前 76 元。",
    beforeAfter: "从制造业 PE 定价转为 AI 服务器需求爆发的规模龙头估值。",
    valuation: "PE 约 18 -> 45；PB 约 2 -> 5.3；市值约 400 亿 -> 1116 亿。",
    sustainability: "较可持续：龙头地位稳固，但 PE 百分位偏高。",
    contract: "销售 AI 服务器和集群方案，一次性收入为主。",
    risk: "低毛利走量、上游供给、客户议价和周期波动。",
    score: 179,
    tone: "up",
  },
  {
    name: "中科曙光",
    code: "603019.SH",
    category: "服务器/芯片",
    tags: ["高性能计算", "海光生态", "AI服务器"],
    original: "高性能计算",
    position: "AI 服务器 + 国产算力生态核心公司",
    revenue: "2025 年营收 149.64 亿，整体毛利率 30.6%，AI 服务器占比约 35%。",
    business: "控股海光信息，受益国产高性能计算、AI 服务器和集群方案需求。",
    market: "2024 年约 +33%，2025 年约 +65%，2026H1 约 +25%；报告口径区间约 30 元至当前 82.37 元。",
    beforeAfter: "估值从服务器制造 PE/PB 定价上移至国产算力生态溢价。",
    valuation: "PE 约 36 -> 57；PB 约 3 -> 5.7；市值约 400 亿 -> 1205 亿。",
    sustainability: "较可持续：盈利稳定，PE 57x 相对可接受。",
    contract: "销售 + 集群解决方案，非纯租赁。",
    risk: "估值偏高、国产生态兑现节奏、硬件竞争。",
    score: 201,
    tone: "up",
  },
  {
    name: "莲花控股",
    code: "600186.SH",
    category: "警示案例",
    tags: ["调味品", "极早期", "占比<1%"],
    original: "调味品、味精",
    position: "调味品主业稳健，算力业务极早期",
    revenue: "算力月回款数百万级，占比低于 1%。",
    business: "通过服务器租赁和算力服务形成第二增长曲线，但目前收入规模不足以支撑完整算力估值。",
    market: "报告归入蹭概念/极早期，市值增幅约 +100%。",
    beforeAfter: "主业仍是消费品估值，算力只提供概念弹性。",
    valuation: "报告未给出完整 PE/PB，对应业务占比太低。",
    sustainability: "不宜按成熟算力租赁公司估值。",
    contract: "小规模回款，早期验证。",
    risk: "跨界管理、收入占比低、业务持续性和信披问询。",
    score: 100,
    tone: "mixed",
  },
  {
    name: "海南华铁",
    code: "603300.SH",
    category: "警示案例",
    tags: ["36.9亿大单终止", "信披违规", "合规风险"],
    original: "设备租赁",
    position: "跨界算力租赁警示案例",
    revenue: "算力占比约 4.7%，大单未形成可持续兑现。",
    business: "36.9 亿算力大单签约半年即终止，因信披违规被证监会立案并收到行政处罚告知。",
    market: "报告口径市值增幅约 +42%，但被列为合规问题样本。",
    beforeAfter: "算力概念提供短期溢价，但订单终止后估值逻辑受损。",
    valuation: "缺乏可持续估值基础。",
    sustainability: "不可作为正向转型样本。",
    contract: "大额框架合同终止。",
    risk: "信披违规、行政处罚、投资者索赔诉讼。",
    score: -42,
    tone: "down",
  },
];

const globalCompanies = [
  {
    name: "CoreWeave",
    region: "美国",
    category: "AI 原生云",
    tags: ["GPU Cloud", "NVIDIA", "长单"],
    business: "从加密 GPU 资源转型为 AI GPU 云，为模型公司和云厂商提供高密度 GPU 集群。",
    strategy: "以大规模资本开支、GPU 优先供给和多年期客户合同建立壁垒；客户包括 Meta、OpenAI、Anthropic 等。",
    economics: "报告口径 2025 年营收 51.3 亿美元、同比 +168%，2026Q1 合同收入积压接近 1000 亿美元。",
    risk: "GAAP 仍亏损，高杠杆和客户集中是扩张代价。",
  },
  {
    name: "Lambda",
    region: "美国",
    category: "AI 原生云",
    tags: ["GPU 租赁", "开发者云", "融资"],
    business: "提供 GPU 云、私有云和硬件系统，是开发者和企业常用的按需 GPU 租赁平台。",
    strategy: "以开发者入口和企业私有云交付切入，既出租云资源，也提供本地/托管 GPU 集群。",
    economics: "2025 年完成大额融资，市场报道出现 NVIDIA 租回 GPU 能力，说明 GPU 资源资产化和金融化。",
    risk: "与云巨头和 CoreWeave 竞争，融资成本与 GPU 供给节奏决定扩张速度。",
  },
  {
    name: "Crusoe",
    region: "美国",
    category: "能源型算力",
    tags: ["AI Factory", "能源", "模块化数据中心"],
    business: "从能源消纳和模块化数据中心切入 AI 云，强调低成本电力、可再生能源和垂直一体化。",
    strategy: "把低成本电力、站点开发和数据中心工程绑定，降低 AI 工厂边际能源成本。",
    economics: "Crusoe Cloud 起步于 2022 年，2025 年推出模块化 AI 数据中心方案 Crusoe Spark。",
    risk: "项目开发周期、电网接入、客户长约和资本开支强度。",
  },
  {
    name: "Nebius",
    region: "欧洲/美国",
    category: "资本市场",
    tags: ["AI Cloud", "NVIDIA", "上市公司"],
    business: "专注 AI 云基础设施，建设 GPU 集群并面向训练和推理客户出租。",
    strategy: "在欧美布局 AI 云容量，并与 NVIDIA 形成战略协作，提高 GPU 资源和软件栈可信度。",
    economics: "SEC 文件显示 AI cloud 收入高速增长，市场按 AI 云基础设施公司重估。",
    risk: "客户获取、资本开支、欧洲能源成本和与美国 AI 云厂商竞争。",
  },
  {
    name: "Applied Digital",
    region: "美国",
    category: "资本市场",
    tags: ["HPC Data Center", "上市公司", "北美"],
    business: "由加密基础设施扩展到高性能计算数据中心，为 AI 客户建设和出租算力基础设施。",
    strategy: "以站点、电力和数据中心开发能力切入大客户 HPC 托管。",
    economics: "市场通常按 AI 数据中心开发商观察，估值与长单、融资和交付节点强相关。",
    risk: "重资产、高负债、施工交付和客户集中。",
  },
  {
    name: "IREN",
    region: "澳大利亚/北美",
    category: "能源型算力",
    tags: ["矿企转型", "HPC", "可再生能源"],
    business: "比特币挖矿公司利用电力和机房资源切入 AI/HPC 托管和云服务。",
    strategy: "用既有电力资产和站点承接 GPU 集群，形成矿业周期之外的新收入曲线。",
    economics: "AI/HPC 收入占比仍需爬坡，但资本市场会按电力资产 + AI 选择权重估。",
    risk: "比特币周期、GPU 采购资金、客户签约和技术运维能力。",
  },
  {
    name: "Hut 8",
    region: "北美",
    category: "能源型算力",
    tags: ["矿企", "托管", "AI/HPC"],
    business: "在比特币挖矿、托管和数据中心资产基础上拓展 AI/HPC 相关服务。",
    strategy: "用矿业基础设施和托管经验升级为高密度算力托管。",
    economics: "估值受比特币周期与 AI/HPC 转型进展双重影响。",
    risk: "算力托管能力、负债、客户需求和数字资产价格波动。",
  },
  {
    name: "Northern Data",
    region: "德国",
    category: "资本市场",
    tags: ["Taiga Cloud", "HPC", "欧洲"],
    business: "通过 Taiga Cloud 等平台出租 GPU 算力，并运营高性能数据中心资产。",
    strategy: "以欧洲 GPU 云和数据中心资产切入主权 AI 与企业训练需求。",
    economics: "欧洲市场稀缺 AI 云标的，资本市场关注潜在战略交易和资产价值。",
    risk: "融资能力、GPU 采购、能源价格和客户规模。",
  },
  {
    name: "Fluidstack",
    region: "英国/美国",
    category: "AI 原生云",
    tags: ["GPU Cloud", "模型公司", "集群"],
    business: "面向大型 AI 实验室和企业提供 GPU 集群租赁，强调快速部署的大规模训练资源。",
    strategy: "围绕大客户定制集群交付，帮助模型公司在云巨头之外获取容量。",
    economics: "非上市公司，合同与融资信息决定外部估值判断。",
    risk: "客户集中、GPU 供给和与 hyperscaler 的价格竞争。",
  },
  {
    name: "Voltage Park",
    region: "美国",
    category: "AI 原生云",
    tags: ["GPU 集群", "按需租赁", "开发者"],
    business: "建设大规模 GPU 集群并以租赁方式提供给 AI 开发者和企业。",
    strategy: "把稀缺 GPU 资源做成可租赁集群，服务训练、微调和推理需求。",
    economics: "收入质量取决于出租率、客户期限和运维效率。",
    risk: "规模、供给、定价和客户粘性弱于云巨头。",
  },
  {
    name: "Amazon AWS",
    region: "全球",
    category: "云巨头",
    tags: ["Trainium", "Bedrock", "Token分发"],
    business: "以 EC2 GPU 实例、自研 Trainium/Inferentia 和 Bedrock 托管模型平台满足训练与推理算力需求。",
    strategy: "从卖算力升级为模型分发和 Token 平台，与 Anthropic 等模型厂商形成推理收入分成。",
    economics: "报告口径 AWS 2026Q1 营收 376 亿美元、运营利润率 37.7%，Token 分发体现高利润结构。",
    risk: "资本开支、云竞争和模型伙伴议价。",
  },
  {
    name: "Microsoft Azure",
    region: "全球",
    category: "云巨头",
    tags: ["OpenAI", "GPU 集群", "Copilot"],
    business: "通过 Azure AI、OpenAI 合作和自建/外部 GPU 集群向企业交付 AI 算力。",
    strategy: "绑定 OpenAI 与企业 Copilot 工作负载，同时向 CoreWeave、Nebius 等外部伙伴补充容量。",
    economics: "AI 增长强劲，但资本开支对利润率形成压力。",
    risk: "OpenAI 依赖、GPU 供应、云毛利率和监管。",
  },
  {
    name: "Google Cloud",
    region: "全球",
    category: "云巨头",
    tags: ["TPU", "GPU", "Vertex AI"],
    business: "以 TPU、GPU、Vertex AI 和托管模型服务构成训练与推理算力租用体系。",
    strategy: "用 TPU 形成差异化供给，降低对 NVIDIA GPU 的单一路径依赖。",
    economics: "TPU 可优化内部和外部 AI 工作负载成本。",
    risk: "企业云份额、TPU 生态和模型竞争。",
  },
  {
    name: "Oracle Cloud",
    region: "全球",
    category: "云巨头",
    tags: ["OCI", "GPU Supercluster", "企业客户"],
    business: "OCI 通过 GPU Supercluster、裸金属和高速网络服务 AI 企业和模型训练客户。",
    strategy: "以价格、裸金属性能和大规模 GPU 集群争取模型公司长单。",
    economics: "近两年因 AI 云合同和资本开支被市场重估。",
    risk: "交付能力、客户集中和数据中心建设节奏。",
  },
  {
    name: "Equinix",
    region: "全球",
    category: "IDC/机房",
    tags: ["互联", "托管", "液冷"],
    business: "提供全球数据中心托管、互联和高密机柜，是 AI 算力服务商的重要基础设施伙伴。",
    strategy: "从传统互联托管升级到高密度 AI 机柜、液冷和多云互联。",
    economics: "受益于 AI 高密度机房需求，但不是 GPU 云租赁商。",
    risk: "电力容量、建设成本和 REIT 利率周期。",
  },
  {
    name: "Digital Realty",
    region: "全球",
    category: "IDC/机房",
    tags: ["批发 IDC", "AI 数据中心", "REIT"],
    business: "向云厂商、AI 企业和托管客户提供大规模数据中心容量。",
    strategy: "利用全球园区和批发 IDC 能力承接 AI 云扩容。",
    economics: "AI 需求提升租金和预租率，但资本开支周期长。",
    risk: "能源、融资成本、建设交付和客户议价。",
  },
];

const cycle = [
  { time: "2024 初", title: "冰点修复", text: "算力概念初热，先发标的大涨，鸿博前期 10 倍股后回落。" },
  { time: "2024 中-2025", title: "主升", text: "AI 主线确立，利通 Preferred 认证、协创大额采购等催化不断。" },
  { time: "2026Q1", title: "主升后期", text: "板块 Q1 净利 +39.52%，算力租赁价格仍在上涨，润泽 AIDC 高增。" },
  { time: "2026-06", title: "退潮初期", text: "6 月 5 日科创 50 大跌成为情绪信号，高位标的需 Q2 业绩验证。" },
];

const risks = [
  { title: "芯片迭代与资产贬值", level: "高", text: "GPU 更新周期 2-3 年，H100 月租金曾从高位腰斩，合同期与折旧期必须匹配。" },
  { title: "客户违约与模型厂出清", level: "较高", text: "中小模型公司融资断裂可能导致解约，需提高预付款、违约金和客户资质门槛。" },
  { title: "租金下行与价格战", level: "中", text: "国产算力适配和模型 API 降价可能压缩议价空间，长单和 Token 分成是对冲路径。" },
  { title: "供应链与出口管制", level: "较高", text: "BIS 穿透监管封堵海外拿卡通道，存量合规和英伟达/华为双轨采购很关键。" },
  { title: "资金压力与杠杆", level: "较高", text: "算力租赁前期资本开支巨大，CoreWeave 案例显示利息成本会吞噬利润。" },
  { title: "信披与监管合规", level: "中", text: "IDC 资质、合同披露、关联交易和 Token 分成会计处理都可能引发问询。" },
  { title: "国产算力替代节奏", level: "中", text: "昇腾 910C 训练验证带来机会，但 CUDA 生态、集群稳定性和效率仍需持续观察。" },
];

const watchlist = [
  "2026 年 8 月中报：Q2 业绩能否延续 Q1 高增长。",
  "BIS 5 月 31 日穿透监管后的实际执行力度，是否影响英伟达 GPU 供应。",
  "算力租赁价格是否出现环比下降，租金拐点将直接动摇板块逻辑。",
  "利通电子 Preferred 配额兑现、润泽 AIDC 占比持续提升、东阳光秦淮数据并表进展。",
  "宏景科技、利通电子等高 PE 标的成交量和回撤信号。",
];

const sources = [
  {
    title: "算力租赁深度研究报告0608.pdf",
    text: "用户提供；用于市场规模、政策格局、商业模式、Token 工厂、风险矩阵与海外对标。",
    url: "#sources",
  },
  {
    title: "A股算力租赁上市公司深度研究报告0608.pdf",
    text: "用户提供；用于 A 股公司分层、收入占比、毛利率、涨跌幅、PE/PB、市值变化与警示案例。",
    url: "#sources",
  },
  {
    title: "公司年报、公告与券商研报",
    text: "报告来源口径包括同花顺、东方财富、雪球、Wind/iFinD、公司年报和公开公告等。",
    url: "#sources",
  },
  {
    title: "海外对标公开资料",
    text: "报告来源口径包括 CoreWeave SEC 文件、AWS 财报、SemiAnalysis、BIS 与法律分析资料等。",
    url: "#sources",
  },
];

const state = {
  ashareFilter: "全部",
  globalFilter: "全部",
};

function renderInsights() {
  document.querySelector("[data-insights]").innerHTML = insights
    .map(
      (item) => `
        <article class="insight-card">
          <span class="mini-label">${item.label}</span>
          <strong>${item.value}</strong>
          <p>${item.text}</p>
        </article>
      `,
    )
    .join("");
}

function renderPillars() {
  document.querySelector("[data-pillars]").innerHTML = pillars
    .map(
      (pillar) => `
        <article class="pillar-card">
          <h3>${pillar.title}</h3>
          <p>${pillar.text}</p>
          <div class="tag-list">${pillar.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}</div>
        </article>
      `,
    )
    .join("");
}

function renderModelTable() {
  document.querySelector("[data-model-table]").innerHTML = `
    <div class="table-card header">
      <span>合同/业务模式</span>
      <span>说明</span>
      <span>代表公司</span>
      <span>研究判断</span>
    </div>
    ${modelRows
      .map(
        (row) => `
          <article class="table-card">
            <strong>${row.mode}</strong>
            <p>${row.explain}</p>
            <p>${row.companies}</p>
            <p>${row.judgement}</p>
          </article>
        `,
      )
      .join("")}
  `;
}

function renderFilters(selector, filters, active, onClick) {
  const root = document.querySelector(selector);
  root.innerHTML = filters
    .map(
      (filter) => `
        <button class="chip-button ${filter === active ? "is-active" : ""}" type="button" data-filter="${filter}">
          ${filter}
        </button>
      `,
    )
    .join("");

  root.querySelectorAll("[data-filter]").forEach((button) => {
    button.addEventListener("click", () => onClick(button.dataset.filter));
  });
}

function getToneClass(tone) {
  if (tone === "up") return "tone-up";
  if (tone === "down") return "tone-down";
  return "tone-mixed";
}

function companyCard(company, type) {
  if (type === "ashare") {
    return `
      <article class="company-card">
        <div class="company-top">
          <div>
            <span class="company-code">${company.code}</span>
            <h3>${company.name}</h3>
          </div>
          <span class="tag">${company.category}</span>
        </div>
        <p>${company.position}</p>
        <div class="tag-list">${company.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}</div>
        <div class="metrics-row">
          <div class="metric-box">
            <span class="mini-label">近两年表现</span>
            <strong class="${getToneClass(company.tone)}">${company.market.split("；")[0]}</strong>
          </div>
          <div class="metric-box">
            <span class="mini-label">估值变化</span>
            <strong>${company.valuation.split("；")[0]}</strong>
          </div>
          <div class="metric-box full">
            <span class="mini-label">可持续性</span>
            <strong>${company.sustainability}</strong>
          </div>
        </div>
        <button class="card-button" type="button" data-detail-type="ashare" data-company="${company.name}">
          查看深度分析
        </button>
      </article>
    `;
  }

  return `
    <article class="company-card">
      <div class="company-top">
        <div>
          <span class="company-code">${company.region}</span>
          <h3>${company.name}</h3>
        </div>
        <span class="tag">${company.category}</span>
      </div>
      <p>${company.business}</p>
      <div class="tag-list">${company.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}</div>
      <div class="metric-box full">
        <span class="mini-label">战略细节</span>
        <strong>${company.strategy}</strong>
      </div>
      <button class="card-button" type="button" data-detail-type="global" data-company="${company.name}">
        查看战略细节
      </button>
    </article>
  `;
}

function renderAshare() {
  const data = ashareCompanies.filter((item) => state.ashareFilter === "全部" || item.category === state.ashareFilter);
  document.querySelector("[data-ashare-companies]").innerHTML = data.map((company) => companyCard(company, "ashare")).join("");

  const trueTransformers = ashareCompanies.filter((item) => ["真实兑现", "IDC/AIDC", "服务器/芯片"].includes(item.category)).length;
  document.querySelector("[data-market-summary]").innerHTML = `
    <div>
      <span class="mini-label">当前筛选样本</span>
      <strong>${data.length} 家</strong>
      <p>全样本 ${ashareCompanies.length} 家；其中真实兑现、IDC/AIDC 和服务器/芯片链条 ${trueTransformers} 家。</p>
    </div>
    <div>
      <span class="mini-label">报告结论</span>
      <strong>真转型有溢价，蹭概念被证伪</strong>
      <p>收入占比、客户长约、设备来源和估值消化能力，是区别“产业转型”和“题材交易”的关键。</p>
    </div>
  `;

  bindDetailButtons();
}

function renderGlobal() {
  const data = globalCompanies.filter((item) => state.globalFilter === "全部" || item.category === state.globalFilter);
  document.querySelector("[data-global-companies]").innerHTML = data.map((company) => companyCard(company, "global")).join("");
  bindDetailButtons();
}

function renderChart() {
  const max = 1800;
  document.querySelector("[data-market-chart]").innerHTML = ashareCompanies
    .map((company) => {
      const width = Math.min(Math.abs(company.score), max);
      return `
        <div class="bar-row">
          <strong>${company.name}</strong>
          <div class="bar-track" aria-label="${company.name} 市值变化或回撤强弱 ${company.score}">
            <div class="bar-fill ${company.score < 0 ? "negative" : ""}" style="width: ${(width / max) * 100}%"></div>
          </div>
          <span class="${getToneClass(company.tone)}">${company.score > 0 ? "+" : ""}${company.score}%</span>
        </div>
      `;
    })
    .join("");
}

function renderCycle() {
  document.querySelector("[data-cycle]").innerHTML = cycle
    .map(
      (item) => `
        <article class="timeline-item">
          <strong>${item.time}</strong>
          <p><b>${item.title}</b><br>${item.text}</p>
        </article>
      `,
    )
    .join("");
}

function renderRisks() {
  document.querySelector("[data-risks]").innerHTML = risks
    .map(
      (risk) => `
        <article class="risk-card">
          <span class="risk-level">${risk.level}</span>
          <h3>${risk.title}</h3>
          <p>${risk.text}</p>
        </article>
      `,
    )
    .join("");

  document.querySelector("[data-watchlist]").innerHTML = `
    <h3>关键观察清单</h3>
    <ul class="watch-list">${watchlist.map((item) => `<li>${item}</li>`).join("")}</ul>
  `;
}

function renderSources() {
  document.querySelector("[data-sources]").innerHTML = sources
    .map(
      (source) => `
        <article class="source-item">
          <span>${source.text}</span>
          <a href="${source.url}">${source.title}</a>
        </article>
      `,
    )
    .join("");
}

function detailTemplate(company, type) {
  if (type === "ashare") {
    return `
      <div class="detail-grid">
        <div>
          <span class="company-code">${company.code} / ${company.category}</span>
          <h2 id="detail-title">${company.name}</h2>
          <p>${company.position}</p>
        </div>
        <div class="detail-meta">
          <div>
            <span class="mini-label">原主业</span>
            <strong>${company.original}</strong>
          </div>
          <div>
            <span class="mini-label">市场表现</span>
            <strong class="${getToneClass(company.tone)}">${company.market}</strong>
          </div>
          <div>
            <span class="mini-label">可持续性</span>
            <strong>${company.sustainability}</strong>
          </div>
        </div>
        <section class="detail-section">
          <h3>业务布局</h3>
          <p>${company.business}</p>
          <p>${company.revenue}</p>
        </section>
        <section class="detail-section">
          <h3>转型前后估值对比</h3>
          <p>${company.beforeAfter}</p>
          <p>${company.valuation}</p>
        </section>
        <section class="detail-section">
          <h3>合同/设备路径</h3>
          <p>${company.contract}</p>
        </section>
        <section class="detail-section">
          <h3>主要风险</h3>
          <p>${company.risk}</p>
        </section>
      </div>
    `;
  }

  return `
    <div class="detail-grid">
      <div>
        <span class="company-code">${company.region} / ${company.category}</span>
        <h2 id="detail-title">${company.name}</h2>
        <p>${company.business}</p>
      </div>
      <section class="detail-section">
        <h3>战略动作</h3>
        <p>${company.strategy}</p>
      </section>
      <section class="detail-section">
        <h3>经济模型/资本市场观察</h3>
        <p>${company.economics}</p>
      </section>
      <section class="detail-section">
        <h3>主要风险</h3>
        <p>${company.risk}</p>
      </section>
      <section class="detail-section">
        <h3>标签</h3>
        <div class="tag-list">${company.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}</div>
      </section>
    </div>
  `;
}

function openDetail(name, type) {
  const list = type === "ashare" ? ashareCompanies : globalCompanies;
  const company = list.find((item) => item.name === name);
  if (!company) return;

  const panel = document.querySelector("[data-detail-panel]");
  document.querySelector("[data-detail-content]").innerHTML = detailTemplate(company, type);
  panel.classList.add("is-open");
  panel.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeDetail() {
  const panel = document.querySelector("[data-detail-panel]");
  panel.classList.remove("is-open");
  panel.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function bindDetailButtons() {
  document.querySelectorAll("[data-detail-type]").forEach((button) => {
    button.addEventListener("click", () => openDetail(button.dataset.company, button.dataset.detailType));
  });
}

function bindChrome() {
  const header = document.querySelector("[data-header]");
  const toggle = document.querySelector("[data-menu-toggle]");
  const nav = document.querySelector("[data-nav]");

  window.addEventListener("scroll", () => {
    header.classList.toggle("is-compact", window.scrollY > 12);
  });

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      nav.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
    });
  });

  document.querySelectorAll("[data-close-detail]").forEach((button) => {
    button.addEventListener("click", closeDetail);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeDetail();
  });
}

function handleAshareFilter(filter) {
  state.ashareFilter = filter;
  renderFilters("[data-ashare-filters]", ashareFilters, state.ashareFilter, handleAshareFilter);
  renderAshare();
}

function handleGlobalFilter(filter) {
  state.globalFilter = filter;
  renderFilters("[data-global-filters]", globalFilters, state.globalFilter, handleGlobalFilter);
  renderGlobal();
}

function init() {
  renderInsights();
  renderPillars();
  renderModelTable();
  renderFilters("[data-ashare-filters]", ashareFilters, state.ashareFilter, handleAshareFilter);
  renderFilters("[data-global-filters]", globalFilters, state.globalFilter, handleGlobalFilter);
  renderAshare();
  renderGlobal();
  renderChart();
  renderCycle();
  renderRisks();
  renderSources();
  bindChrome();
  document.querySelector("[data-year]").textContent = new Date().getFullYear();
}

init();
