const STORE_KEY = "macro-watch-state-v1";
const DATA_CUTOFF = "2026-12-10";

const statusMeta = {
  green: { label: "绿灯", score: 0 },
  yellow: { label: "黄灯", score: 1 },
  amber: { label: "黄灯偏红", score: 2 },
  red: { label: "红灯", score: 3 },
};

const defaultIndicators = [
  {
    id: "nfp",
    name: "美国非农新增就业",
    category: "通胀",
    unit: "千人",
    value: 165,
    asOf: "2026-10-31",
    source: "BLS 10月就业报告，11月6日发布；9月上修至6.0万",
    frequency: "每月",
    thesis: "10月新增16.5万人、失业率降至4.1%，且9月上修至6.0万；就业回暖反而强化了12月加息预期，不再构成宽松理由。",
    rule: { mode: "lowerRisk", green: 150, yellow: 80, amber: 0 },
  },
  {
    id: "tsmcSalesYoy",
    name: "台积电10月销售额同比",
    category: "AI与美股",
    unit: "%",
    value: 63.5,
    asOf: "2026-11-30",
    source: "TSMC 11月营收报告，12月10日披露",
    frequency: "每月",
    thesis: "11月合并营收5619.07亿新台币，同比+63.5%、环比−4.3%，为历年同期新高；1–11月累计50475.24亿、同比+45.3%。环比回落属10月历史高点后的正常季节性，同比仍在加速，尚未见到基本面反转。",
    rule: { mode: "lowerRisk", green: 40, yellow: 25, amber: 0 },
  },
  {
    id: "brent",
    name: "布伦特原油",
    category: "能源与航运",
    unit: "美元/桶",
    value: 89.70,
    asOf: "2026-12-09",
    source: "布伦特期货结算价（12月9日，−1.16%）",
    frequency: "每日",
    summary: true,
    thesis: "12月9日布伦特结算89.70美元（−1.16%），较11月27日的95.44回落约6%；商业原油库存季节性增加与供应过剩预期压价。能源通胀压力继续缓和，压力已转向服务与工资。",
    rule: { mode: "higherRisk", green: 90, yellow: 105, amber: 120 },
  },
  {
    id: "nasdaqComposite",
    name: "纳斯达克综合指数",
    category: "AI与美股",
    unit: "点",
    value: 24063.38,
    asOf: "2026-12-09",
    source: "Nasdaq综合指数收盘（12月9日）",
    frequency: "每日",
    summary: true,
    thesis: "12月9日收24,063.38点（+0.16%）。决议公布后三大指数一度跌超1%，尾盘V形拉回；费半+3.29%报9228.14、存储股集体大涨，而万得科技七巨头−1.04%、微软−3.98%。指数平稳掩盖了算力内部剧烈分化。",
    rule: { mode: "higherRisk", green: 24000, yellow: 26000, amber: 28500 },
  },
  {
    id: "aiExternalFunding",
    name: "AI巨头外部融资",
    category: "AI信用链",
    unit: "十亿美元",
    value: 302,
    asOf: "2026-07-22",
    source: "S&P Global Market Intelligence / Axios",
    frequency: "事件",
    summary: true,
    thesis: "五家大型科技公司年内股债融资已接近3020亿美元，说明AI建设正从内部现金流转向外部融资；信用风险比单看CapEx更领先。",
    rule: { mode: "higherRisk", green: 150, yellow: 250, amber: 400 },
  },
  {
    id: "householdDelinquency",
    name: "美国家庭债务逾期率",
    category: "信用与违约",
    unit: "%",
    value: 4.7,
    asOf: "2026-06-30",
    source: "New York Fed Household Debt and Credit",
    frequency: "季度",
    thesis: "居民信用正在缓慢恶化，但抵押贷款结构明显好于2008年；它更可能压低消费和盈利，而不是单独触发雷曼时刻。",
    rule: { mode: "higherRisk", green: 4.0, yellow: 5.0, amber: 6.0 },
  },
  {
    id: "distillate",
    name: "美国馏分油库存",
    category: "能源与航运",
    unit: "百万桶",
    value: 103.3,
    asOf: "2026-11-06",
    source: "EIA Weekly Petroleum Status Report（11月6日当周）",
    frequency: "每周",
    summary: true,
    thesis: "11月6日当周回升至103.3百万桶，但仍低于五年均值约8%；柴油链条紧张未真正解除。",
    rule: { mode: "lowerRisk", green: 120, yellow: 110, amber: 100 },
  },
  {
    id: "ust10y",
    name: "美国10年期国债收益率",
    category: "利率与流动性",
    unit: "%",
    value: 4.92,
    asOf: "2026-12-09",
    source: "U.S. Treasury每日收益率曲线（12月9日收盘）",
    frequency: "每日",
    summary: true,
    thesis: "12月9日10年期4.92%（较12月8日5.01%回落9bp）。12月9日FOMC加息25bp至4.00%–4.25%后长端反而下行，说明加息已被充分定价、期限溢价回落；但点阵图把2027年末中值上移至4.6%，长端下行空间受限。5.0%仍是下一档观察线。",
    rule: { mode: "higherRisk", green: 4.3, yellow: 4.8, amber: 5.2 },
  },
  {
    id: "ust30y",
    name: "美国30年期国债收益率",
    category: "利率与流动性",
    unit: "%",
    value: 5.31,
    asOf: "2026-12-09",
    source: "U.S. Treasury每日收益率曲线（12月9日收盘）",
    frequency: "每日",
    summary: true,
    thesis: "12月9日30年期5.31%（12月8日5.38%），仍贴住5.3%压力区但已回到5.5%情景阈值下方；5.75%是情景阈值、不是官方上限。加息落地后长端未继续上冲，是本轮少见的股债同向修复。",
    rule: { mode: "higherRisk", green: 4.8, yellow: 5.2, amber: 5.5 },
  },
  {
    id: "spxPe",
    name: "标普500远期PE",
    category: "AI与美股",
    unit: "倍",
    value: 22.52,
    asOf: "2026-05-27",
    source: "D.A. Davidson sector valuation matrix / FactSet口径",
    frequency: "每周",
    summary: true,
    thesis: "估值不必极端才会脆弱；在高油价和高长债环境下，20倍以上安全垫偏薄。",
    rule: { mode: "higherRisk", green: 18.5, yellow: 20.5, amber: 22.5 },
  },
  {
    id: "mag7Capex",
    name: "云厂商AI资本开支",
    category: "AI与美股",
    unit: "十亿美元",
    value: 886.7,
    asOf: "2026-08-03",
    source: "TrendForce九大CSP资本支出预估",
    frequency: "季报",
    summary: true,
    thesis: "九大云服务商2026年资本开支预计超过8867亿美元、同比约增90%；顶部要等CapEx上修停止，而不是仅凭规模巨大。",
    rule: { mode: "higherRisk", green: 600, yellow: 750, amber: 900 },
  },
  {
    id: "wti",
    name: "WTI原油",
    category: "能源与航运",
    unit: "美元/桶",
    value: 82.01,
    asOf: "2026-12-09",
    source: "WTI期货结算价（12月9日，−0.34%）",
    frequency: "每日",
    thesis: "12月9日WTI结算82.01美元（−0.34%），较11月13日的88.56回落约7.4%；美国本土供需与炼厂原料压力同步缓和。",
    rule: { mode: "higherRisk", green: 85, yellow: 100, amber: 115 },
  },
  {
    id: "usCrudeInv",
    name: "美国商业原油库存",
    category: "能源与航运",
    unit: "百万桶",
    value: 414.4,
    asOf: "2026-11-06",
    source: "EIA Weekly Petroleum Status Report（11月6日当周）",
    frequency: "每周",
    thesis: "库存是否仍在掩盖供需缺口；连续去库比单周绝对数更重要。",
    rule: { mode: "lowerRisk", green: 465, yellow: 435, amber: 410 },
  },
  {
    id: "spr",
    name: "美国战略石油储备",
    category: "能源与航运",
    unit: "百万桶",
    value: 279.5,
    asOf: "2026-11-06",
    source: "EIA SPR（11月6日当周）",
    frequency: "每周",
    thesis: "政策缓冲垫；库存越低，越难依赖SPR长期压油价。",
    rule: { mode: "lowerRisk", green: 500, yellow: 430, amber: 380 },
  },
  {
    id: "hormuzRisk",
    name: "霍尔木兹航运风险",
    category: "能源与航运",
    unit: "分",
    value: 65,
    asOf: "2026-05-27",
    source: "航运新闻 / 谈判进展 / AIS手工评分",
    frequency: "每日",
    thesis: "把地缘叙事量化为0-100分：封锁、保险、船期延误、护航强度共同打分。",
    rule: { mode: "higherRisk", green: 30, yellow: 55, amber: 75 },
  },
  {
    id: "hormuzCrossings",
    name: "霍尔木兹船舶通行量",
    category: "能源与航运",
    unit: "艘/日",
    value: 26,
    asOf: "2026-05-27",
    source: "用户材料 / MUFG-Bloomberg ship-crossing chart",
    frequency: "每日",
    thesis: "短期消息能放大反弹，但与战前约130艘/日相比，26艘仍说明运输系统远未恢复。",
    rule: { mode: "lowerRisk", green: 130, yellow: 80, amber: 30 },
  },
  {
    id: "brentFrontSpread",
    name: "布伦特近月-六月价差",
    category: "能源与航运",
    unit: "美元/桶",
    value: 12,
    asOf: "2026-05-27",
    source: "Brent futures curve screens / 用户材料",
    frequency: "每日",
    thesis: "现货紧张的曲线信号；虽然较上月35美元高点回落，20美元仍不是宽松油市。",
    rule: { mode: "higherRisk", green: 5, yellow: 10, amber: 20 },
  },
  {
    id: "ieaOilDeficit",
    name: "IEA 2026油市缺口预估",
    category: "能源与航运",
    unit: "百万桶/日",
    value: 1.78,
    asOf: "2026-05-13",
    source: "IEA Oil Market Report - May 2026",
    frequency: "每月",
    thesis: "油价是否只是情绪市，要看全年供需缺口是否仍为正；IEA仍给出明显赤字。",
    rule: { mode: "higherRisk", green: 0, yellow: 0.6, amber: 1.2 },
  },
  {
    id: "cpiHeadline",
    name: "美国CPI同比",
    category: "通胀",
    unit: "%",
    value: 3.7,
    asOf: "2026-09-30",
    source: "BLS 9月CPI，10月14日发布；10月同比因基数缺失未公布",
    frequency: "每月",
    thesis: "通胀重新抬头会削弱降息预期，放大高估值资产压力。",
    rule: { mode: "higherRisk", green: 2.6, yellow: 3.3, amber: 4.0 },
  },
  {
    id: "coreCpi",
    name: "美国核心CPI同比",
    category: "通胀",
    unit: "%",
    value: 2.6,
    asOf: "2026-09-30",
    source: "BLS 9月CPI，10月14日发布；10月同比因基数缺失未公布",
    frequency: "每月",
    thesis: "服务通胀与工资黏性的核心读数。",
    rule: { mode: "higherRisk", green: 2.8, yellow: 3.4, amber: 4.0 },
  },
  {
    id: "cpi3mSaar",
    name: "核心CPI三个月年化",
    category: "通胀",
    unit: "%",
    value: 2.0,
    asOf: "2026-08-31",
    source: "BLS CPI三个月季调年化计算",
    frequency: "每月",
    thesis: "比同比更敏感，能捕捉通胀重新加速。",
    rule: { mode: "higherRisk", green: 2.8, yellow: 3.6, amber: 4.5 },
  },
  {
    id: "ppiEnergy",
    name: "PPI能源分项",
    category: "通胀",
    unit: "%",
    value: 4.2,
    asOf: "2026-08-31",
    source: "BLS PPI最终需求能源分项（月环比）",
    frequency: "每月",
    thesis: "上游成本向企业利润和终端价格传导的先行指标。",
    rule: { mode: "higherRisk", green: 0.5, yellow: 2.0, amber: 4.0 },
  },
  {
    id: "realYield",
    name: "10年期实际利率",
    category: "利率与流动性",
    unit: "%",
    value: 2.81,
    asOf: "2026-12-09",
    source: "U.S. Treasury每日实际收益率曲线（12月9日收盘）",
    frequency: "每日",
    thesis: "12月9日10年期TIPS实际收益率2.81%（12月8日2.88%）；名义10Y 4.92%对应盈亏平衡通胀约2.11%。实际利率仍在2.8%高位，继续压制黄金与成长股估值。",
    rule: { mode: "higherRisk", green: 1.5, yellow: 2.0, amber: 2.4 },
  },
  {
    id: "dxy",
    name: "美元指数DXY",
    category: "利率与流动性",
    unit: "点",
    value: 104.65,
    asOf: "2026-12-09",
    source: "新华社纽约汇市尾市（12月9日）",
    frequency: "每日",
    thesis: "12月9日美元指数尾市104.65（−0.09%），加息落地后不涨反跌，说明鹰派点阵图已被提前消化；但绝对水平仍在104上方，美元偏强继续收紧全球流动性。",
    rule: { mode: "higherRisk", green: 100, yellow: 104, amber: 108 },
  },
  {
    id: "tga",
    name: "美国财政部TGA账户",
    category: "利率与流动性",
    unit: "十亿美元",
    value: 944.665,
    asOf: "2026-12-02",
    source: "Federal Reserve H.4.1周三余额（12月3日发布）",
    frequency: "每周",
    thesis: "12月2日周三余额9447亿美元（周均9627亿，较上周+607亿）。TGA上升抽走银行体系流动性，需与RRP、准备金合看；本周准备金同步下降。",
    rule: { mode: "higherRisk", green: 500, yellow: 750, amber: 1000 },
  },
  {
    id: "rrp",
    name: "隔夜逆回购RRP",
    category: "利率与流动性",
    unit: "十亿美元",
    value: 0.876,
    asOf: "2026-12-02",
    source: "Federal Reserve H.4.1 / RRP others口径（12月3日发布）",
    frequency: "每周",
    thesis: "12月2日周三余额8.76亿美元（周均4.34亿）。RRP是可释放的流动性缓冲；已接近耗尽意味着财政抽水对市场的冲击更直接。",
    rule: { mode: "lowerRisk", green: 900, yellow: 500, amber: 200 },
  },
  {
    id: "bankReserves",
    name: "银行准备金",
    category: "利率与流动性",
    unit: "万亿美元",
    value: 2.911233,
    asOf: "2026-12-02",
    source: "Federal Reserve H.4.1周三余额（12月3日发布）",
    frequency: "每周",
    thesis: "12月2日周三余额约2.911万亿美元（周均2.905万亿），较11月11日的2.970万亿继续下行、连续第3周低于3万亿；同期TGA升至9447亿美元。准备金管理不等于QE，应结合SOFR判断可用流动性。",
    rule: { mode: "lowerRisk", green: 3.2, yellow: 3.0, amber: 2.8 },
  },
  {
    id: "reserveWeeklyChange",
    name: "准备金周变化",
    category: "利率与流动性",
    unit: "十亿美元",
    value: -58.245,
    asOf: "2026-12-02",
    source: "Federal Reserve H.4.1周均值变化（12月3日发布）",
    frequency: "每周",
    thesis: "截至12月2日当周准备金周均值减少约582亿美元（上周为增加305亿），方向由正转负；单周变化易受财政现金流扰动，不宜机械外推为持续收紧，但连续两周低于3万亿值得跟踪。",
    rule: { mode: "lowerRisk", green: 0, yellow: -50, amber: -100 },
  },
  {
    id: "hySpread",
    name: "美国高收益债利差",
    category: "利率与流动性",
    unit: "bp",
    value: 360,
    asOf: "2026-12-08",
    source: "FRED / ICE BofA US High Yield OAS（12月9日发布，12月9日值未发布）",
    frequency: "每日",
    thesis: "12月8日整体HY OAS为360bp（12月7日363bp为月内高点）。广义仍属正常区间、离450bp升级线尚有距离，但已明显高于9月260bp低点；12月9日加息当天的值FRED尚未发布。",
    rule: { mode: "higherRisk", green: 330, yellow: 430, amber: 550 },
  },
  {
    id: "cccSpread",
    name: "CCC级高收益债利差",
    category: "利率与流动性",
    unit: "bp",
    value: 1359,
    asOf: "2026-12-08",
    source: "FRED / ICE BofA CCC & Lower OAS（12月9日发布，12月9日值未发布）",
    frequency: "每日",
    thesis: "12月8日CCC及以下OAS为1359bp（12月7日1364bp为月内高点），较11月26日的1417bp历史极值小幅收窄58bp，但仍远高于1100bp的阶段线。弱信用尾部与整体HY平稳并存，仍是最值得警惕的信用信号。",
    rule: { mode: "higherRisk", green: 900, yellow: 1100, amber: 1400 },
  },
  {
    id: "buffettIndicator",
    name: "巴菲特指标",
    category: "市场脆弱性",
    unit: "%",
    value: 227,
    asOf: "2026-05-28",
    source: "buffettindicator.org / 公开市值GDP口径",
    frequency: "每日",
    thesis: "美股总市值相对GDP的估值压力表；历史高位代表市场对好消息依赖更强。",
    rule: { mode: "higherRisk", green: 135, yellow: 180, amber: 230 },
  },
  {
    id: "spxCrashProb",
    name: "SPX年内30%尾部下跌概率",
    category: "市场脆弱性",
    unit: "%",
    value: 9,
    asOf: "2026-01-28",
    source: "TS Lombard via Seeking Alpha",
    frequency: "每周",
    thesis: "不是崩盘预测，而是期权市场给尾部风险的价格；若风险上升而指数仍亢奋，保护会变贵。",
    rule: { mode: "higherRisk", green: 5, yellow: 8, amber: 12 },
  },
  {
    id: "privateCreditRedemptions",
    name: "私募信贷赎回压力",
    category: "私人信贷",
    unit: "%",
    value: 11.3,
    asOf: "2026-04-06",
    source: "Reuters / Barings fund filing",
    frequency: "事件",
    thesis: "Barings一只私募信贷基金一季度赎回请求占比；赎回超过流动性闸门是信用链条预警。",
    rule: { mode: "higherRisk", green: 5, yellow: 7.5, amber: 10 },
  },
  {
    id: "loanDefaultRate",
    name: "低评级贷款12个月违约率",
    category: "私人信贷",
    unit: "%",
    value: 5.5,
    asOf: "2026-01-31",
    source: "U.S. Bank / PitchBook LCD / Moody's",
    frequency: "每月",
    thesis: "流动性危机前，先观察公开杠杆贷款与私募信贷借款人的现金流恶化。",
    rule: { mode: "higherRisk", green: 3, yellow: 4.5, amber: 6 },
  },
  {
    id: "gold",
    name: "黄金价格参考",
    category: "黄金与避险",
    unit: "美元/盎司",
    value: 3858.80,
    asOf: "2026-12-09",
    source: "COMEX黄金期货收盘（12月9日，+1.62%；现货约3851）",
    frequency: "每日",
    thesis: "12月9日COMEX黄金期货收3858.80美元（+1.62%），加息落地后反而上涨，与美元指数回落同向。注意11月全球黄金ETF净流出16亿美元，为6月以来首次月度流出，短线资金与长线配置出现分化。",
    rule: { mode: "higherRisk", green: 2800, yellow: 3300, amber: 3800 },
  },
  {
    id: "goldOilRatio",
    name: "金油比",
    category: "黄金与避险",
    unit: "倍",
    value: 43.02,
    asOf: "2026-12-09",
    source: "COMEX黄金期货3858.80 / 布伦特89.70计算",
    frequency: "每日",
    thesis: "12月9日金油比约43.02倍，较11月27日的38.29上行，比值从油价主导转为黄金主导；但需注意11月黄金ETF已现净流出，修复的持续性待验证。",
    rule: { mode: "rangeRisk", lowRed: 12, lowAmber: 18, highAmber: 38, highRed: 45 },
  },
  {
    id: "ndxBreadth",
    name: "纳指100成分股广度",
    category: "AI与美股",
    unit: "%高于200日线",
    value: 57.85,
    asOf: "2026-05-29",
    source: "Dean Financials / 美股200日线广度",
    frequency: "每日",
    thesis: "指数若由少数巨头托住，广度会先恶化。",
    rule: { mode: "lowerRisk", green: 65, yellow: 50, amber: 38 },
  },
  {
    id: "aiFcf",
    name: "AI链自由现金流覆盖率",
    category: "AI与美股",
    unit: "%",
    value: 62,
    asOf: "2026-05-27",
    source: "公司财报汇总",
    frequency: "季报",
    thesis: "用自由现金流覆盖资本开支，低于60%说明AI投资对外部融资和估值更敏感。",
    rule: { mode: "lowerRisk", green: 90, yellow: 70, amber: 55 },
  },
  {
    id: "vix",
    name: "VIX波动率",
    category: "AI与美股",
    unit: "点",
    value: 20.73,
    asOf: "2026-12-09",
    source: "Cboe VIX收盘（12月9日）",
    frequency: "每日",
    thesis: "12月9日VIX收20.73（−5.04%），加息落地后尾盘V形反弹、保护成本回落；12月3日曾低至18.46、12月7日回升至23.26。仍在20上方，11月20日35.89的高点说明波动未解除。",
    rule: { mode: "rangeRisk", lowRed: 10, lowAmber: 14, highAmber: 28, highRed: 36 },
  },
  {
    id: "sofrRate",
    name: "SOFR隔夜融资利率",
    category: "泡沫破裂前瞻",
    unit: "%",
    value: 3.91,
    asOf: "2026-12-09",
    source: "Federal Reserve Bank of New York SOFR（12月10日发布）",
    frequency: "每日",
    thesis: "SOFR是最后确认型资金压力指标；12月9日3.91%，低于加息后4.00%–4.25%的新目标区间。注意12月10日起IORB已升至4.15%，12月10日SOFR尚未发布，新利率区间下的首次读数要看12月11日。",
    rule: { mode: "higherRisk", green: 3.8, yellow: 4.3, amber: 4.8 },
  },
  {
    id: "fundingSpreadProxy",
    name: "金融CP-SOFR利差代理",
    category: "泡沫破裂前瞻",
    unit: "bp",
    value: 18,
    asOf: "2026-06-26",
    source: "Federal Reserve H.15 / 3M金融CP-EFFR计算",
    frequency: "每日",
    thesis: "用金融商业票据利率与SOFR的差值近似观察FRA-OIS/TED压力；超过30bp代表银行间信用溢价开始抬升。",
    rule: { mode: "higherRisk", green: 15, yellow: 30, amber: 50 },
  },
  {
    id: "srfUsage",
    name: "美联储SRF使用量",
    category: "泡沫破裂前瞻",
    unit: "十亿美元",
    value: 2.604,
    asOf: "2026-12-02",
    source: "Federal Reserve H.4.1 repo agreements others（代理口径，12月3日发布）",
    frequency: "每周",
    thesis: "【口径变化】12月2日周三余额26.04亿美元，较11月11日的500万美元跳升约520倍；周均值达211.05亿美元（上周仅0.16亿），说明月末至12月初出现集中回购需求。这是最值得追踪的新信号，但H.4.1代理口径不等同SRF逐笔成交，需以纽约联储SRF操作公告核实。",
    rule: { mode: "higherRisk", green: 5, yellow: 25, amber: 75 },
  },
  {
    id: "swapLineUsage",
    name: "央行美元互换使用量",
    category: "泡沫破裂前瞻",
    unit: "十亿美元",
    value: 0.118,
    asOf: "2026-12-02",
    source: "Federal Reserve H.4.1（12月3日发布）",
    frequency: "每周",
    thesis: "12月2日周三余额1.18亿美元（周均1.22亿，较上周−0.23亿），仍在零附近。美元互换额度是离岸美元荒的全球化确认信号；目前无跨境传染迹象。",
    rule: { mode: "higherRisk", green: 1, yellow: 10, amber: 50 },
  },
  {
    id: "rrpDrawdownPct",
    name: "RRP蓄水池耗尽幅度",
    category: "泡沫破裂前瞻",
    unit: "%",
    value: 99.97,
    asOf: "2026-12-02",
    source: "Federal Reserve H.4.1 / 2022年底2.55万亿美元峰值计算",
    frequency: "每周",
    thesis: "RRP others已从2.55万亿美元峰值缩至8.76亿、耗尽幅度99.97%；缩表已从消化闲钱进入抽取银行体系血液的阶段。",
    rule: { mode: "higherRisk", green: 80, yellow: 95, amber: 99 },
  },
  {
    id: "rrpVs2019Buffer",
    name: "RRP相对2019缓冲垫",
    category: "泡沫破裂前瞻",
    unit: "%",
    value: 0.07,
    asOf: "2026-12-02",
    source: "Federal Reserve H.4.1 / 2019约1.3万亿美元缓冲对比",
    frequency: "每周",
    thesis: "2019年回购危机时RRP仍有约1.3万亿美元级缓冲；当前others口径仅占其0.07%，意味着同等冲击下政策反应窗口更窄。",
    rule: { mode: "lowerRisk", green: 40, yellow: 10, amber: 1 },
  },
  {
    id: "reserveDrainPhase",
    name: "准备金抽水阶段",
    category: "泡沫破裂前瞻",
    unit: "分",
    value: 62,
    asOf: "2026-10-07",
    source: "RRP / TGA / 银行准备金综合评分",
    frequency: "每周",
    thesis: "RRP others降至1.52亿美元、准备金回落至2.970万亿美元、TGA升至9121亿美元；该分数为主观综合评分，不是可交易市场报价。",
    rule: { mode: "higherRisk", green: 45, yellow: 60, amber: 75 },
  },
  {
    id: "sofrIorbStress",
    name: "SOFR-IORB异常压力",
    category: "泡沫破裂前瞻",
    unit: "bp",
    value: 1,
    asOf: "2026-12-09",
    source: "NY Fed SOFR 3.91% / 美联储 IORB 3.90%计算",
    frequency: "每日",
    thesis: "12月9日SOFR 3.91%对IORB 3.90%为+1bp，价格管道未显示现金荒。但12月10日起IORB已跳至4.15%，12月10日SOFR读数要到12月11日才发布——加息后第一个可比读数是后续观察重点。",
    rule: { mode: "higherRisk", green: 5, yellow: 20, amber: 50 },
  },
  {
    id: "basisTradeStress",
    name: "美债基差交易压力",
    category: "泡沫破裂前瞻",
    unit: "分",
    value: 70,
    asOf: "2026-06-30",
    source: "用户材料 / 国债期现基差与杠杆交易手工评分",
    frequency: "每周",
    thesis: "做空国债期货、买入现货国债的基差交易高度依赖低成本短融；回购利率跳升会把套利变成踩踏。",
    rule: { mode: "higherRisk", green: 45, yellow: 65, amber: 80 },
  },
  {
    id: "aiCapexLiquidityDrain",
    name: "AI基建年度抽水",
    category: "泡沫破裂前瞻",
    unit: "十亿美元/年",
    value: 886.7,
    asOf: "2026-08-03",
    source: "TrendForce九大CSP资本支出预估",
    frequency: "季报",
    thesis: "九大CSP年度资本开支预计达到8867亿美元；短期仍在强化硬件订单，只有上修停止且自由现金流恶化，才是顶部确认。",
    rule: { mode: "higherRisk", green: 300, yellow: 550, amber: 800 },
  },
  {
    id: "moveIndex",
    name: "MOVE美债波动率",
    category: "泡沫破裂前瞻",
    unit: "点",
    value: 93.51,
    asOf: "2026-12-08",
    source: "ICE BofA MOVE（12月8日收盘，第三方汇总；12月9日值未核实）",
    frequency: "每日",
    thesis: "12月8日MOVE约93.51，仍在100下方；加息落地后利率波动未失序。若与VIX一起上行，股债流动性会同步承压。",
    rule: { mode: "higherRisk", green: 85, yellow: 110, amber: 140 },
  },
  {
    id: "cloAaaSpread",
    name: "CLO AAA利差",
    category: "泡沫破裂前瞻",
    unit: "bp",
    value: 126,
    asOf: "2026-05-27",
    source: "Octus CLO pipeline / CLO市场口径",
    frequency: "每周",
    thesis: "CLO AAA是杠杆贷款证券化管道的水温；若突然走阔，低评级贷款和私人信贷会先失血。",
    rule: { mode: "higherRisk", green: 140, yellow: 180, amber: 250 },
  },
  {
    id: "spacexIpoRaise",
    name: "SpaceX IPO融资目标",
    category: "泡沫破裂前瞻",
    unit: "十亿美元",
    value: 75,
    asOf: "2026-05-27",
    source: "Le Monde / Kiplinger / Axios",
    frequency: "事件",
    thesis: "巨型IPO会检验市场承接力；若定价、簿记或上市表现不佳，可能触发AI相关估值重估。",
    rule: { mode: "higherRisk", green: 20, yellow: 50, amber: 75 },
  },
  {
    id: "spacexValuation",
    name: "SpaceX IPO估值目标",
    category: "泡沫破裂前瞻",
    unit: "十亿美元",
    value: 1800,
    asOf: "2026-05-27",
    source: "Le Monde / Axios / 市场报道",
    frequency: "事件",
    thesis: "估值越高，越依赖AI与太空叙事的持续融资能力；破发会从叙事风险切到流动性风险。",
    rule: { mode: "higherRisk", green: 500, yellow: 1000, amber: 1750 },
  },
  {
    id: "deepseekPriceCut",
    name: "DeepSeek V4-Pro降价幅度",
    category: "泡沫破裂前瞻",
    unit: "%",
    value: 75,
    asOf: "2026-05-27",
    source: "Computerworld / DeepSeek公告口径",
    frequency: "事件",
    thesis: "AI推理价格快速下行会压缩高毛利叙事；若价格战持续，AI资本开支回报率会被重新估值。",
    rule: { mode: "higherRisk", green: 25, yellow: 50, amber: 75 },
  },
  {
    id: "copperProducerZ",
    name: "COMEX铜生产商净空头Z值",
    category: "泡沫破裂前瞻",
    unit: "Z",
    value: -2.2,
    asOf: "2026-05-27",
    source: "CFTC COT / 用户材料",
    frequency: "每周",
    thesis: "生产商极端净空通常代表现货商在高位积极套保；当投机资金同时拥挤做多时，是商品泡沫后段信号。",
    rule: { mode: "lowerRisk", green: -0.5, yellow: -1.5, amber: -2.0 },
  },
  {
    id: "copperManagedMoneyPct",
    name: "COMEX铜投机净多百分位",
    category: "泡沫破裂前瞻",
    unit: "%",
    value: 94,
    asOf: "2026-05-27",
    source: "CFTC COT / 用户材料",
    frequency: "每周",
    thesis: "投机资金接近历史高位净多，若价格冲高乏力，后续容易从逼空转为多头踩踏。",
    rule: { mode: "higherRisk", green: 70, yellow: 85, amber: 95 },
  },
  {
    id: "jgb10y",
    name: "日本10年期国债收益率",
    category: "日元套息与美元流动性",
    unit: "%",
    value: 2.65,
    asOf: "2026-12-09",
    source: "路透/日本国债市场收盘（12月9日，2年期1.82%、20年期3.56%）",
    frequency: "每日",
    thesis: "12月9日10年期JGB收2.65%（−3bp），受日股下跌的避险买盘推动；2年期1.82%已高于1.25%政策利率57bp，曲线前端在定价日银继续加息。10Y稳在2%以上会持续提高日本资金回流与套息平仓概率。",
    rule: { mode: "higherRisk", green: 1.5, yellow: 2.0, amber: 2.6 },
  },
  {
    id: "bojPolicyRate",
    name: "日本央行政策利率",
    category: "日元套息与美元流动性",
    unit: "%",
    value: 1.25,
    asOf: "2026-09-24",
    source: "Bank of Japan",
    frequency: "会议",
    thesis: "日银9月加息至1.25%后11月按兵不动，但掉期市场定价12月前再加息概率约87%；套息强平仍需日元快速升值与资金压力共振。",
    rule: { mode: "higherRisk", green: 0.75, yellow: 1.25, amber: 1.5 },
  },
  {
    id: "usdJpy",
    name: "USD/JPY",
    category: "日元套息与美元流动性",
    unit: "日元/美元",
    value: 161.17,
    asOf: "2026-12-09",
    source: "新华社纽约汇市尾市（12月9日）",
    frequency: "每日",
    thesis: "12月9日USD/JPY尾市161.17（前一日160.80），已站上160并触及本轮区间上沿；日银12月18日会议市场定价加息概率约65%。日元持续单边走弱本身是套息拥挤的证据，但尚无一个月快速升值8%—10%的强平价格信号。",
    rule: { mode: "rangeRisk", lowRed: 135, lowAmber: 140, highAmber: 160, highRed: 170 },
  },
  {
    id: "foreignUstCustody",
    name: "外国官方托管美债",
    category: "日元套息与美元流动性",
    unit: "万亿美元",
    value: 2.528067,
    asOf: "2026-12-02",
    source: "Federal Reserve H.4.1 custody data（可交易美债口径，12月3日发布）",
    frequency: "每周",
    thesis: "12月2日周三余额2.528万亿美元（周均2.530万亿，较上周−98亿），同比仍减少2272亿。外国官方买盘缓慢退潮的趋势未变，美债融资需要更高收益率吸引边际买家。",
    rule: { mode: "lowerRisk", green: 2.9, yellow: 2.75, amber: 2.65 },
  },
  {
    id: "yenCarryStress",
    name: "日元套息平仓压力",
    category: "日元套息与美元流动性",
    unit: "分",
    value: 61,
    asOf: "2026-09-22",
    source: "USD/JPY / BOJ利率 / JGB / VIX / 美元缓冲综合评分",
    frequency: "每日",
    thesis: "日元已从极弱区反弹但VIX与美元信用仍平静；这是预热信号，不是平仓确认。",
    rule: { mode: "higherRisk", green: 45, yellow: 60, amber: 75 },
  },
  {
    id: "vixAbove28Days",
    name: "VIX高压持续天数",
    category: "日元套息与美元流动性",
    unit: "天",
    value: 0,
    asOf: "2026-12-09",
    source: "Cboe / VIX收盘序列（12月3日18.46、12月4日21.67、12月7日23.26、12月8日21.83、12月9日20.73）",
    frequency: "每日",
    thesis: "12月3日至9日VIX收盘区间18.46–23.26，未上穿28；第三个相变条件（VIX上穿28并持续）仍未触发。",
    rule: { mode: "higherRisk", green: 0, yellow: 2, amber: 5 },
  },
  {
    id: "ctaConvexityNeed",
    name: "CTA/长波动防守需求",
    category: "日元套息与美元流动性",
    unit: "分",
    value: 62,
    asOf: "2026-09-15",
    source: "VIX / SOFR / USDJPY / 相关性升高综合评分",
    frequency: "每周",
    thesis: "若相关性趋近1，普通多头和私募资产会一起失血；现金、短周期CTA、长波动和尾部保护的相对价值上升。",
    rule: { mode: "higherRisk", green: 40, yellow: 60, amber: 75 },
  },
  {
    id: "yenCarryReversalProb",
    name: "日元套息反转概率",
    category: "日元套息与美元流动性",
    unit: "%",
    value: 52,
    asOf: "2026-10-13",
    source: "情景评分：USD/JPY / BOJ / JGB / SOFR（非统计概率）",
    frequency: "每日",
    thesis: "BOJ已至1.25%且日债高位，但日元未快速升值、SOFR未跳升；52%仅为观察框架中的主观权重，非真实事件概率。",
    rule: { mode: "higherRisk", green: 35, yellow: 55, amber: 70 },
  },
  {
    id: "usdJpyReversalSpeed",
    name: "USD/JPY反转速度",
    category: "日元套息与美元流动性",
    unit: "分",
    value: 42,
    asOf: "2026-09-22",
    source: "USD/JPY自7月高点回落幅度监控",
    frequency: "每日",
    thesis: "日元较7月极弱区升值约4%，尚未达到一个月8%—10%的强平阈值。",
    rule: { mode: "higherRisk", green: 35, yellow: 55, amber: 75 },
  },
  {
    id: "jgbCurveStress",
    name: "日债曲线压力",
    category: "日元套息与美元流动性",
    unit: "分",
    value: 81,
    asOf: "2026-09-15",
    source: "Japan Bond Trading / 10Y、20Y、30Y JGB综合评分",
    frequency: "每日",
    thesis: "10Y逼近3%、15Y逼近4.5%、30Y逼近5%时，寿险、地区银行和财政可持续性会一起承压。",
    rule: { mode: "higherRisk", green: 45, yellow: 65, amber: 80 },
  },
  {
    id: "jgbAuctionDemandStress",
    name: "日债拍卖需求压力",
    category: "日元套息与美元流动性",
    unit: "分",
    value: 45,
    asOf: "2026-07-02",
    source: "日本财务省 / 10Y JGB拍卖结果",
    frequency: "拍卖",
    thesis: "日本真正的特拉斯时刻不只看收益率，还要看长债拍卖是否开始无人承接。若拍卖尾部扩大、投标倍数下滑，BOJ和财政会被同时逼到墙角。",
    rule: { mode: "higherRisk", green: 45, yellow: 65, amber: 80 },
  },
  {
    id: "lifeInsurerHedgeRatio",
    name: "九大寿险外债对冲比",
    category: "日元套息与美元流动性",
    unit: "%",
    value: 47,
    asOf: "2026-07-13",
    source: "用户材料 / 九大寿险对冲比估算",
    frequency: "季度",
    thesis: "对冲比越低，日元急升和海外债券重估越容易伤到寿险资产负债表；47%已接近2011年以来低位。",
    rule: { mode: "lowerRisk", green: 63, yellow: 55, amber: 47 },
  },
  {
    id: "gpifReflowGap",
    name: "GPIF回流有效性缺口",
    category: "日元套息与美元流动性",
    unit: "分",
    value: 68,
    asOf: "2026-07-13",
    source: "用户材料 / GPIF回流政策可执行性评分",
    frequency: "事件",
    thesis: "GPIF首要目标是受益人收益，不是汇率工具。若只是调增量、加对冲、不抛存量，回流更像延缓失控而非逆转趋势。",
    rule: { mode: "higherRisk", green: 45, yellow: 65, amber: 80 },
  },
  {
    id: "japanFiscalTrussRisk",
    name: "日本财政特拉斯风险",
    category: "日元套息与美元流动性",
    unit: "分",
    value: 64,
    asOf: "2026-07-13",
    source: "用户材料 / 债务GDP、预算、财政扩张综合评分",
    frequency: "每月",
    thesis: "财政扩张叠加央行紧缩，最怕长债收益率被市场定价为不可持续，结构类似英国2022年特拉斯时刻。",
    rule: { mode: "higherRisk", green: 45, yellow: 65, amber: 82 },
  },
  {
    id: "bojActiveHikeWindow",
    name: "BOJ主动触发窗口",
    category: "日元套息与美元流动性",
    unit: "分",
    value: 56,
    asOf: "2026-07-31",
    source: "7/30-31 BOJ会议 / 2026Q4政策窗手工评分",
    frequency: "会议",
    thesis: "7/31更像诊断期；若只微调就是延续，若+25bp和强干预口径出现，则Q4主动反转窗口提前预热。",
    rule: { mode: "higherRisk", green: 35, yellow: 55, amber: 75 },
  },
  {
    id: "ashareNewAccounts",
    name: "个人投资者A股新增开户数",
    category: "A股散户情绪",
    unit: "万户/月",
    value: 248.03,
    asOf: "2026-04-30",
    source: "上交所数据 / 证券时报",
    frequency: "每月",
    thesis: "散户入场门票；4月环比降温但仍高于去年同期，说明情绪从脉冲式狂热回到活跃区。",
    rule: { mode: "higherRisk", green: 180, yellow: 350, amber: 500 },
  },
  {
    id: "ashareMarginBalance",
    name: "A股融资余额",
    category: "A股散户情绪",
    unit: "万亿元",
    value: 2.1899,
    asOf: "2026-12-09",
    source: "沪深两市融资余额（12月9日，南财金融终端／腾讯新闻转述）",
    frequency: "每日",
    thesis: "12月9日融资余额2.1899万亿元（两融余额2.2205万亿、融券306.09亿）。11月26日低点2.106万亿后连续回升，12月3日2.2075万亿、12月4日2.1927万亿；11月30日起融资保证金比例下限由100%降至80%（沪深北交易所11月22日通知）后，11月30日单日融资余额增加572.65亿元创历史次高。华泰11/28报告引用的「截至11月23日2.14万亿元、占比2.4%」已被12月数据超越——杠杆资金正在回流而非继续出清，与华泰「融资盘先收窄再放量、随后转为净流入」的出清完成信号一致。",
    rule: { mode: "higherRisk", green: 2.2, yellow: 2.6, amber: 2.8 },
  },
  {
    id: "ashareMarginUsers",
    name: "两融参与人数",
    category: "A股散户情绪",
    unit: "万人",
    value: 64.05,
    asOf: "2026-05-11",
    source: "数据宝 / 新浪",
    frequency: "每日",
    thesis: "更激进的中大户资金扩张；人数创新高时，杠杆交易的脆弱性上升。",
    rule: { mode: "higherRisk", green: 45, yellow: 58, amber: 70 },
  },
  {
    id: "ashareMarginBuyRatio",
    name: "两融交易额占比",
    category: "A股散户情绪",
    unit: "%",
    value: 10.6,
    asOf: "2026-08-14",
    source: "经济观察网 / 两融交易额占A股成交额",
    frequency: "每周",
    thesis: "两融交易额/A股成交额，可作为杠杆资金交易热度的高频替代指标；超过10%进入危险区，超过11%代表追涨明显过热。",
    rule: { mode: "higherRisk", green: 7, yellow: 10, amber: 11 },
  },
  {
    id: "ashareTurnover",
    name: "两市日均成交额",
    category: "A股散户情绪",
    unit: "亿元",
    value: 16800,
    asOf: "2026-12-10",
    source: "12月10日全市场成交额（中新经纬；沪深两市口径1.67万亿，财联社）",
    frequency: "每日",
    thesis: "12月10日全市场成交1.68万亿元（沪深两市口径1.67万亿，较前一日放量2455亿）；沪指+0.49%报3652.71、深成指+1.20%报10795.10、创业板指+1.52%报2339.31，超4600只个股上涨。成交较11月27日的2.02万亿明显萎缩，量能未回到2万亿上方。",
    rule: { mode: "higherRisk", green: 15000, yellow: 20000, amber: 25000 },
  },
  {
    id: "ashareEquityFundIssuance",
    name: "权益类新基金首募",
    category: "A股散户情绪",
    unit: "亿元/年内",
    value: 2660,
    asOf: "2026-05-20",
    source: "上证报 / 新浪财经",
    frequency: "每周",
    thesis: "基金渠道入市热度；爆款基金增多通常是行情中后期的同步/微滞后信号。",
    rule: { mode: "higherRisk", green: 1000, yellow: 2000, amber: 4000 },
  },
  {
    id: "ashareLimitUpCount",
    name: "涨停家数",
    category: "A股散户情绪",
    unit: "家",
    value: 95,
    asOf: "2026-06-02",
    source: "东方财富Choice / 天天基金网",
    frequency: "每日",
    thesis: "短线投机情绪；6月2日近百股涨停，但上涨股票仅约1500只，说明题材仍热、广度仍弱。",
    rule: { mode: "higherRisk", green: 50, yellow: 100, amber: 150 },
  },
  {
    id: "ashareSmallOrderInflow",
    name: "小单资金净流入",
    category: "A股散户情绪",
    unit: "亿元",
    value: 12500,
    asOf: "2026-04-03",
    source: "新浪新闻资金流向报道",
    frequency: "每周",
    thesis: "散户真金白银；越跌越买可支撑市场，但若机构同步流出，容易形成散户接盘结构。",
    rule: { mode: "higherRisk", green: 1000, yellow: 5000, amber: 10000 },
  },
  {
    id: "ashareSearchHeat",
    name: "搜索/社媒关注热度",
    category: "A股散户情绪",
    unit: "分位",
    value: null,
    asOf: "",
    source: "百度指数 / 微信指数 / 抖音热榜",
    frequency: "每周",
    thesis: "最先行的注意力指标；突破过去一年90%分位时，代表散户心动阶段明显升温。",
    rule: { mode: "higherRisk", green: 60, yellow: 80, amber: 90 },
  },
  {
    id: "ashareAppHeat",
    name: "券商APP活跃度",
    category: "A股散户情绪",
    unit: "分",
    value: null,
    asOf: "",
    source: "七麦数据 / QuestMobile / 券商APP榜单",
    frequency: "每周",
    thesis: "开户和交易前置动作；下载排名和DAU通常领先开户数1-2周。",
    rule: { mode: "higherRisk", green: 6, yellow: 8, amber: 9 },
  },
  {
    id: "ashareIndependenceScore",
    name: "A股独立行情强度",
    category: "A股散户情绪",
    unit: "分",
    value: 76,
    asOf: "2026-06-30",
    source: "用户材料 / 成交额、科创50、半导体、国产替代综合评分",
    frequency: "每日",
    thesis: "衡量A股上涨是否来自国内流动性和产业政策，而不是单纯跟随美联储和外资风险偏好。",
    rule: { mode: "higherRisk", green: 45, yellow: 65, amber: 80 },
  },
  {
    id: "star50SemisBreadth",
    name: "科创半导体广度",
    category: "A股散户情绪",
    unit: "分",
    value: 82,
    asOf: "2026-06-18",
    source: "用户材料 / 科创50、半导体设备、AI芯片手工评分",
    frequency: "每日",
    thesis: "如果上涨集中在AI芯片、半导体设备、国产替代，说明中国资产逻辑更偏产业自主，而非美联储降息交易。",
    rule: { mode: "higherRisk", green: 50, yellow: 70, amber: 88 },
  },
  {
    id: "usdcnhSensitivity",
    name: "人民币外流敏感度",
    category: "A股散户情绪",
    unit: "分",
    value: 58,
    asOf: "2026-06-30",
    source: "用户材料 / DXY、USD/CNH、北向资金手工评分",
    frequency: "每日",
    thesis: "美元指数升至103附近、人民币在6.67—6.72区间时，北向资金仍敏感；12月加息预期升温会继续考验A股独立行情。",
    rule: { mode: "higherRisk", green: 45, yellow: 65, amber: 80 },
  },
  {
    id: "aiFundPosition",
    name: "公募AI（电子及通信）仓位",
    category: "A股散户情绪",
    unit: "%",
    value: 60.22,
    asOf: "2026-06-30",
    source: "华泰证券《谋定后动，先守后攻》2026-11-28（2Q26公募基金持仓）",
    frequency: "季报",
    thesis: "2Q26公募AI（电子及通信）仓位单季度回升至60.22%，而2010年以来历次抱团的仓位高点均分布在20%–30%附近，本轮大幅超越阈值。历史上每轮抱团瓦解后，基金仓位通常下降约10个百分点、超配比例平均回落7个百分点、相关板块股价平均下跌约25%；本轮起点明显更高，一旦股价调整，基金净值单位降幅或超越历史均值。这是A股筹码侧风险，不改变产业景气判断。【口径提醒】该值为2Q26报告期末（2026-06-30）数据，截至12月10日已超出150天季报窗口、按站点规则标记为「数据过期/待核」并不参与综合评分——它是抱团极值的结构性参照，不是高频跟踪项；华泰报告同时给出3Q26结构（减仓部分存储、CPU及传统光纤，加仓光连接与PCB等板级环节，存储模组已转为低配），但未披露3Q26的电子及通信合计仓位。",
    rule: { mode: "higherRisk", green: 25, yellow: 35, amber: 45 },
  },
  {
    id: "fixedIncomePlusEquity",
    name: "固收+基金股票仓位",
    category: "A股散户情绪",
    unit: "%",
    value: 14.75,
    asOf: "2026-10-30",
    source: "华泰证券《谋定后动，先守后攻》2026-11-28（Wind，固收+基金股票仓位）",
    frequency: "每月",
    thesis: "固收+基金股票仓位由26Q3的16.33%回落至10月30日的14.75%；同期电子持仓市值/基金净值由3.53%降至2.75%。历史经验是固收+净值从高点回撤至4%附近时出清或已相对充分；10月中旬以来年内收益率处于−1%至3%区间的固收+规模占比较9月末有所抬升，但当前年内收益率超过3%的产品规模占比约15%，对应高收益产品的潜在止盈赎回规模相对有限。",
    rule: { mode: "higherRisk", green: 12, yellow: 16, amber: 20 },
  },
  {
    id: "cmeHikeProb2027Q1",
    name: "CME隐含2027年3月政策利率区间",
    category: "利率与流动性",
    unit: "bp",
    value: 50,
    asOf: "2026-11-28",
    source: "CME FEDWATCH（华泰证券《谋定后动，先守后攻》2026-11-28 引用）",
    frequency: "会议",
    thesis: "CME条件会议概率显示市场对2027年继续加息的定价：2026/12/9会议92.0%概率落在400–425bp；2027/1/27为69.7%概率425–450bp；2027/3/17为49.2%概率450–475bp、39.0%概率425–450bp；2027/4/28为45.9%概率450–475bp。此处50bp代表2027年3月会议相对12月已定价区间的再上调幅度。华泰宏观组预测10年期美债收益率由2026年10月末的4.94%回落至2027年底的4.83%——即短端继续加息与长端温和回落并存，曲线走平。注意：此为11月28日截面，12月9日FOMC已落地，概率分布已变化。",
    rule: { mode: "higherRisk", green: 0, yellow: 25, amber: 50 },
  },
];

const seedRecords = [
  ["brent", "2026-03-31", 88, "风险溢价尚未完全进入油价"],
  ["brent", "2026-04-15", 96, "航运担忧升温"],
  ["brent", "2026-05-01", 103, "库存压力显性化"],
  ["brent", "2026-05-19", 110.42, "谈判乐观前的风险溢价高位"],
  ["brent", "2026-05-20", 105.02, "谈判消息压制，供需风险未解除"],
  ["brent", "2026-05-27", 95.46, "美伊协议预期压低油价，但通行风险仍未清零"],
  ["wti", "2026-05-19", 103.15, "消息缓和前的高位"],
  ["wti", "2026-05-20", 98.26, "Reuters记录：单日回落约6%"],
  ["wti", "2026-05-27", 88.68, "WTI跌破90美元，市场交易和平预期"],
  ["usCrudeInv", "2026-05-15", 445, "EIA周报：商业原油库存继续下降"],
  ["usCrudeInv", "2026-05-22", 441.7, "EIA周报：商业原油库存下降3.327百万桶"],
  ["distillate", "2026-03-31", 116, "五年区间下沿附近"],
  ["distillate", "2026-04-15", 111, "库存继续下降"],
  ["distillate", "2026-05-01", 106, "柴油链条偏紧"],
  ["distillate", "2026-05-20", 102.5, "当前观察盘：接近100百万桶压力线"],
  ["distillate", "2026-05-22", 100.8, "馏分油库存继续逼近100百万桶压力线"],
  ["ust10y", "2026-03-31", 4.15, "长债压力温和"],
  ["ust10y", "2026-04-15", 4.35, "降息预期削弱"],
  ["ust10y", "2026-05-01", 4.48, "估值折现率上行"],
  ["ust10y", "2026-05-20", 4.67, "长债进入估值压制区间"],
  ["ust10y", "2026-05-21", 4.604, "油价消息回落后，利率压力仍未消失"],
  ["ust10y", "2026-05-27", 4.48, "H.15口径：10年美债收益率仍处高估值压力区"],
  ["spxPe", "2026-03-31", 19.4, "估值偏高但尚可解释"],
  ["spxPe", "2026-04-15", 20.1, "AI权重继续托估值"],
  ["spxPe", "2026-05-01", 20.6, "安全垫收窄"],
  ["spxPe", "2026-05-20", 20.8, "示例当前值"],
  ["spxPe", "2026-05-27", 22.52, "S&P 500 FY1估值进入高压力区"],
  ["mag7Capex", "2026-03-31", 650, "AI投资维持高位"],
  ["mag7Capex", "2026-04-15", 720, "CapEx指引上修"],
  ["mag7Capex", "2026-05-01", 790, "融资与电力约束升温"],
  ["mag7Capex", "2026-05-20", 830, "当前观察盘：AI资本开支维持高强度"],
  ["gold", "2026-03-31", 3050, "央行购金支撑"],
  ["gold", "2026-04-15", 3180, "避险需求升温"],
  ["gold", "2026-05-01", 3280, "实际利率与避险拉扯"],
  ["gold", "2026-05-20", 4489, "当前观察盘：黄金位于高位避险区间"],
  ["gold", "2026-05-27", 4520.06, "金价高位震荡，避险需求仍在"],
  ["gold", "2026-06-03", 5158.7, "COMEX黄金期货继续处于极端避险高位"],
  ["hormuzCrossings", "2026-05-20", 26, "通行边际改善，但远低于战前正常水平"],
  ["hormuzCrossings", "2026-05-27", 26, "通行仍未恢复到战前约130艘/日"],
  ["brent", "2026-06-02", 96.00, "布伦特8月合约收于96美元，油价受谈判预期压制但仍处高位"],
  ["wti", "2026-06-02", 93.76, "WTI 7月合约收于93.76美元"],
  ["ust10y", "2026-06-01", 4.47, "Fed H.15最新口径，长债收益率仍压制估值"],
  ["ust10y", "2026-06-09", 4.53, "10年美债收益率重新上行，接近4.5%以上压力区"],
  ["realYield", "2026-06-01", 2.07, "10年TIPS收益率仍在2%以上"],
  ["realYield", "2026-06-09", 2.20, "实际利率升至2.2%，对黄金和成长股形成双重约束"],
  ["dxy", "2026-06-03", 99.23, "美元指数维持99附近"],
  ["vix", "2026-06-02", 16.17, "VIX仍低，市场保护成本偏低"],
  ["goldOilRatio", "2026-06-03", 53.74, "黄金相对原油防守溢价继续抬升"],
  ["brentFrontSpread", "2026-05-20", 20, "近端紧张较高点回落但仍显著"],
  ["brentFrontSpread", "2026-05-27", 12, "曲线较此前高点变浅，但仍保持倒挂"],
  ["ieaOilDeficit", "2026-05-13", 1.78, "IEA五月报告仍预估全年赤字"],
  ["buffettIndicator", "2026-05-19", 252, "美国总市值/GDP处于强高估区"],
  ["buffettIndicator", "2026-05-28", 227, "总市值/GDP仍显著高于历史常态"],
  ["privateCreditRedemptions", "2026-04-06", 11.3, "赎回请求明显高于常见流动性闸门"],
  ["loanDefaultRate", "2026-01-31", 5.5, "低评级贷款违约率偏高"],
  ["sofrRate", "2026-05-28", 3.62, "SOFR仍贴近政策利率，尚未失控"],
  ["sofrRate", "2026-06-01", 3.62, "SOFR/政策利率仍平稳，尚未确认回购压力"],
  ["sofrRate", "2026-06-09", 3.62, "SOFR仍未跳升，美元资金压力尚未确认"],
  ["fundingSpreadProxy", "2026-05-27", 9, "金融CP-SOFR利差仍在正常区间"],
  ["fundingSpreadProxy", "2026-06-01", 8, "金融CP-SOFR利差继续偏低"],
  ["fundingSpreadProxy", "2026-06-09", 4, "商业票据与政策利率利差仍低"],
  ["tga", "2026-06-03", 875.7, "TGA升至8757亿美元，财政抽水压力偏高"],
  ["rrp", "2026-06-03", 6.0, "ON RRP缓冲接近耗尽"],
  ["bankReserves", "2026-06-03", 3.014, "准备金降至约3.014万亿美元，接近观察线"],
  ["srfUsage", "2026-05-27", 0, "SRF未出现大额使用"],
  ["srfUsage", "2026-06-03", 0.004, "回购后门未大额动用"],
  ["swapLineUsage", "2026-05-21", 0.016, "央行美元互换使用量接近零"],
  ["swapLineUsage", "2026-06-03", 0.116, "美元互换额度仍很低但较零附近略有抬升"],
  ["jgb10y", "2026-06-11", 2.8, "10Y JGB处于多年高位，日元融资成本压力上升"],
  ["jgb10y", "2026-06-15", 2.57, "10Y JGB仍处高位，但较前期极端读数回落"],
  ["bojPolicyRate", "2026-06-16", 1.00, "BOJ加息至1%，离1.5%套息成本相变线仍有距离"],
  ["usdJpy", "2026-06-30", 162.40, "日元跌至近40年低位，供氧仍在但干预压力上升"],
  ["foreignUstCustody", "2026-06-03", 2.667, "外国官方托管美债低于3万亿美元，观察外资买盘退潮"],
  ["foreignUstCustody", "2026-06-24", 2.640, "外国官方托管美债继续处于低位，观察边际买盘承接"],
  ["yenCarryStress", "2026-06-11", 76, "日元套息压力综合评分进入红灯边缘"],
  ["yenCarryStress", "2026-06-30", 68, "日元暗流动性仍在供氧，但汇率干预和BOJ继续加息风险升温"],
  ["vixAbove28Days", "2026-06-30", 0, "VIX尚未持续站上28，强制降杠杆反馈未确认"],
  ["ctaConvexityNeed", "2026-06-30", 64, "套息暗流动性与季末波动共存，现金、CTA和长波动保护价值上升"],
  ["yenCarryReversalProb", "2026-06-30", 48, "日元套息反转概率升温但尚未确认"],
  ["yenCarryReversalProb", "2026-07-13", 58, "USD/JPY高位、日债曲线和GPIF回流讨论使反转概率升至黄灯"],
  ["usdJpyReversalSpeed", "2026-07-09", 22, "USD/JPY仍在高位，尚未出现快速反转"],
  ["usdJpyReversalSpeed", "2026-07-13", 38, "162上方后开始观察154、148、140三级反转速度"],
  ["jgbCurveStress", "2026-06-30", 66, "10Y JGB高位，长端压力逐步显性化"],
  ["jgbCurveStress", "2026-07-13", 72, "10Y、15Y、30Y曲线共同逼近寿险和财政压力线"],
  ["jgbAuctionDemandStress", "2026-07-13", 54, "拍卖需求尚未塌陷，但长债承接力开始进入观察区"],
  ["lifeInsurerHedgeRatio", "2020-12-31", 63, "九大寿险对冲比仍处较高水平"],
  ["lifeInsurerHedgeRatio", "2026-07-13", 47, "寿险对冲比降至2011年以来低位附近"],
  ["gpifReflowGap", "2026-07-11", 68, "片山表态更像安抚市场，回流剂量和制度约束仍是缺口"],
  ["japanFiscalTrussRisk", "2026-07-13", 64, "财政扩张与日债收益率上行开始形成特拉斯式类比"],
  ["bojActiveHikeWindow", "2026-07-13", 42, "7/31 BOJ前仍属诊断期，Q4才是主动触发窗口"],
  ["usdJpy", "2026-07-24", 163.79, "USD/JPY接近52周高点，弱日元供氧仍在，但干预与政策压力继续上升"],
  ["jgb10y", "2026-07-23", 2.77, "10Y JGB维持高位，尚未突破3%的下一档压力线"],
  ["yenCarryReversalProb", "2026-07-24", 55, "汇率仍在高位且未快速反转，日债曲线压力使综合概率维持预热区下沿"],
  ["usdJpyReversalSpeed", "2026-07-24", 18, "USD/JPY仍接近163.99高点，尚无快速升值式平仓确认"],
  ["jgbCurveStress", "2026-07-23", 70, "10Y为2.77%、20Y为3.63%、30Y为3.93%，曲线压力仍高但较极端阈值有距离"],
  ["jgbAuctionDemandStress", "2026-07-02", 45, "10Y拍卖投标约为中标额3.13倍，承接尚未失速"],
  ["bojActiveHikeWindow", "2026-07-24", 48, "7月30-31日BOJ会议临近，政策窗口升温但尚未确认加速"],
  ["brent", "2026-07-24", 99.68, "中东冲突再度升温，布伦特接近100美元"],
  ["wti", "2026-07-23", 86.66, "WTI随地缘供应风险反弹"],
  ["distillate", "2026-07-17", 109.57, "美国馏分油库存升至1.0957亿桶，但仍需结合旺季需求观察"],
  ["usCrudeInv", "2026-07-17", 411.675, "美国商业原油库存增加201万桶至4.11675亿桶"],
  ["spr", "2026-07-17", 311.447, "美国战略石油储备单周下降505.7万桶"],
  ["cpiHeadline", "2026-06-30", 3.5, "美国6月CPI同比回落至3.5%"],
  ["coreCpi", "2026-06-30", 2.6, "美国6月核心CPI同比回落至2.6%"],
  ["gold", "2026-07-24", 4036.60, "现货黄金维持在每盎司4000美元上方"],
  ["goldOilRatio", "2026-07-24", 40.50, "油价反弹压低金油比，防守溢价较6月底收敛"],
  ["ashareTurnover", "2026-07-23", 22100, "沪深两市成交额2.21万亿元，较前一交易日缩量"],
  ["brent", "2026-07-27", 85.87, "美伊暂停互袭后布伦特单日回落6.3%，地缘溢价明显收缩"],
  ["wti", "2026-07-27", 81.90, "停火谈判预期推动WTI回落至82美元附近"],
  ["ust10y", "2026-07-27", 4.65, "10年美债收益率仍处高位，继续约束高估值资产"],
  ["ppiEnergy", "2026-06-30", -6.4, "美国6月PPI最终需求能源分项环比下降6.4%"],
  ["dxy", "2026-07-27", 101.0, "美元指数维持101附近，等待FOMC进一步指引"],
  ["gold", "2026-07-27", 4090.00, "现货黄金在油价回落与避险需求之间维持4000美元上方"],
  ["goldOilRatio", "2026-07-27", 47.63, "油价快速回落推动金油比重新升至高防守区"],
  ["tga", "2026-07-22", 835.417, "TGA较6月高位回落，但仍处偏高水平"],
  ["rrp", "2026-07-22", 0.158, "ON RRP others口径只剩1.58亿美元，缓冲近乎耗尽"],
  ["bankReserves", "2026-07-22", 3.064896, "银行准备金回升至约3.065万亿美元，暂时回到3万亿观察线上方"],
  ["swapLineUsage", "2026-07-22", 0.378, "央行美元互换升至3.78亿美元，仍低但不再是零附近"],
  ["rrpDrawdownPct", "2026-07-22", 99.99, "ON RRP others口径相对峰值几乎完全耗尽"],
  ["rrpVs2019Buffer", "2026-07-22", 0.012, "当前RRP others只相当于2019缓冲的约0.012%"],
  ["reserveDrainPhase", "2026-07-22", 65, "准备金重回3万亿美元上方且TGA回落，综合抽水压力较6月缓和"],
  ["foreignUstCustody", "2026-07-22", 2.623, "外国官方托管美国国债约2.623万亿美元，边际承接仍偏弱"],
  ["vix", "2026-07-27", 18.67, "VIX回到约18.7，尚未触发持续28以上的强制降杠杆条件"],
  ["yenCarryStress", "2026-07-27", 64, "日元仍弱但尚未快速反转，风险主要来自高日债收益率和政策窗口"],
  ["ctaConvexityNeed", "2026-07-27", 58, "VIX低于20且美元资金面未失控，凸性保护需求较6月回落"],
  ["yenCarryReversalProb", "2026-07-28", 57, "USD/JPY约163.86、10年日债逼近2.8%，反转风险小幅升温但尚未确认"],
  ["usdJpyReversalSpeed", "2026-07-28", 16, "USD/JPY仍在高位横盘，尚未出现日元快速升值式平仓"],
  ["jgbCurveStress", "2026-07-28", 72, "10年日债接近2.8%、30年约3.99%，长端财政压力继续升温"],
  ["ashareMarginBalance", "2026-07-13", 2.8891, "融资余额较6月底回落约3.6%，绝对水位仍高但热度边际降温"],
  ["ashareMarginBuyRatio", "2026-07-27", 8.88, "两融交易额占A股成交额降至8.88%，低于此前10%以上危险区"],
  ["ashareTurnover", "2026-07-28", 20300, "沪深两市成交额约2.03万亿元，较上一交易日继续缩量"],
  ["brent", "2026-08-14", 87.91, "布伦特回升至87.91美元，但仍低于7月地缘冲突高点"],
  ["wti", "2026-08-14", 81.72, "WTI报81.72美元，能源风险溢价维持但未重新失控"],
  ["ust10y", "2026-08-13", 4.65, "10年美债收益率维持4.65%高位，折现率约束仍在"],
  ["usCrudeInv", "2026-08-07", 424.410, "EIA：商业原油库存单周增加1742.2万桶"],
  ["distillate", "2026-08-07", 107.149, "EIA：馏分油库存约1.07149亿桶，单周基本持平"],
  ["spr", "2026-08-07", 298.694, "EIA：战略石油储备降至2.98694亿桶，跌破3亿桶"],
  ["cpiHeadline", "2026-07-31", 3.4, "BLS：7月CPI同比回落至3.4%"],
  ["coreCpi", "2026-07-31", 2.5, "BLS：7月核心CPI同比回落至2.5%"],
  ["cpi3mSaar", "2026-07-31", 1.6, "核心CPI近三个月季调环比折年率约1.6%"],
  ["ppiEnergy", "2026-07-31", -3.1, "BLS：7月PPI最终需求能源分项环比下降3.1%"],
  ["gold", "2026-08-14", 4324, "黄金报4324美元，避险价格仍处历史高位"],
  ["goldOilRatio", "2026-08-14", 49.19, "黄金相对布伦特的防守溢价重新升高"],
  ["vix", "2026-08-13", 14.63, "VIX回落至14.63，保护成本偏低"],
  ["tga", "2026-08-12", 959.405, "H.4.1：TGA升至9594亿美元，财政抽水压力重新抬头"],
  ["rrp", "2026-08-12", 0.725, "H.4.1：ON RRP others仅7.25亿美元，缓冲仍近乎耗尽"],
  ["bankReserves", "2026-08-12", 2.947630, "H.4.1：银行准备金降至约2.948万亿美元，再次跌破3万亿观察线"],
  ["swapLineUsage", "2026-08-12", 0.132, "H.4.1：央行美元互换使用量仍接近零"],
  ["foreignUstCustody", "2026-08-12", 2.596842, "H.4.1：外国官方托管美债降至约2.597万亿美元"],
  ["usdJpy", "2026-08-14", 158.95, "USD/JPY从7月164附近回落，但尚未进入140以下强平区"],
  ["jgb10y", "2026-08-13", 2.865, "10年JGB升至2.865%，继续逼近3%压力线"],
  ["usdJpyReversalSpeed", "2026-08-14", 34, "日元从极弱区反弹，套息反转速度上升但尚未确认强平"],
  ["ashareMarginBuyRatio", "2026-08-14", 10.6, "两融交易占比回升至10.6%，重新进入高热度区"],
  ["ashareTurnover", "2026-08-14", 21000, "全A周均成交约2.1万亿元，交投维持活跃"],
  ["brent", "2026-08-25", 87.27, "布伦特在连续上涨后回落3.6%，地缘溢价仍高但边际降温"],
  ["wti", "2026-08-25", 81.43, "WTI回落至81.43美元，缓解部分通胀与长债压力"],
  ["ust10y", "2026-08-25", 4.629, "10年美债收益率回落至约4.63%，仍处高估值资产压力区"],
  ["dxy", "2026-08-25", 98.894, "美元指数跌破99，全球流动性边际改善"],
  ["usCrudeInv", "2026-08-14", 428.815, "EIA：商业原油库存单周增加440.5万桶"],
  ["distillate", "2026-08-14", 105.619, "EIA：馏分油库存单周下降153万桶，仍低于季节均值"],
  ["spr", "2026-08-14", 293.426, "EIA：战略石油储备单周再降526.8万桶"],
  ["gold", "2026-08-25", 4722, "黄金升至4722美元附近，避险与美元走弱共同支撑"],
  ["goldOilRatio", "2026-08-25", 54.11, "金油比升至54以上，市场防守溢价继续扩大"],
  ["vix", "2026-08-25", 15.45, "VIX回落至15.45，尚未确认系统性去杠杆"],
  ["tga", "2026-08-19", 936.406, "H.4.1：TGA仍处9364亿美元高位"],
  ["rrp", "2026-08-19", 0.317, "H.4.1：ON RRP others仅3.17亿美元，缓冲接近耗尽"],
  ["bankReserves", "2026-08-19", 2.930817, "H.4.1：银行准备金降至约2.931万亿美元"],
  ["swapLineUsage", "2026-08-19", 0.123, "H.4.1：央行美元互换仍接近零，跨境美元荒未确认"],
  ["foreignUstCustody", "2026-08-19", 2.586171, "H.4.1：外国官方托管美债继续降至约2.586万亿美元"],
  ["usdJpy", "2026-08-25", 159.21, "USD/JPY维持159附近，弱日元供氧尚未反转但160上方压力仍在"],
  ["jgb10y", "2026-08-25", 2.895, "10年JGB升至约2.90%，逼近3%压力线"],
  ["usdJpyReversalSpeed", "2026-08-25", 31, "日元较7月极弱区反弹，但尚未进入快速强平区"],
  ["brent", "2026-09-15", 108.42, "布伦特升至108美元上方，能源通胀与长债压力重新共振"],
  ["wti", "2026-09-15", 105.57, "WTI单日走高并升破105美元，供应风险溢价显著扩张"],
  ["ust10y", "2026-09-15", 4.996, "10年美债触及5%附近，高估值AI硬件折现率压力明显上升"],
  ["dxy", "2026-09-15", 99.65, "美元指数收于99.65附近，避险与利差支撑增强"],
  ["gold", "2026-09-15", 4332.2, "黄金在高利率与避险需求拉扯下收于4332美元附近"],
  ["goldOilRatio", "2026-09-15", 39.96, "油价急升使金油比由高防守区明显回落"],
  ["vix", "2026-09-15", 17.2, "VIX升至17.2，但仍未确认系统性去杠杆"],
  ["usCrudeInv", "2026-09-04", 424.069, "EIA：商业原油库存单周下降39万桶"],
  ["distillate", "2026-09-04", 106.274, "EIA：馏分油库存单周增加208.6万桶，绝对水位仍偏低"],
  ["spr", "2026-09-04", 285.36, "EIA：战略石油储备单周下降124.4万桶"],
  ["cpiHeadline", "2026-08-31", 3.4, "BLS：8月CPI同比3.4%，环比上涨0.4%"],
  ["coreCpi", "2026-08-31", 2.4, "BLS：8月核心CPI同比2.4%，环比上涨0.3%"],
  ["cpi3mSaar", "2026-08-31", 2.0, "核心CPI近三个月季调环比折年率约2.0%"],
  ["ppiEnergy", "2026-08-31", 4.2, "BLS：8月PPI最终需求能源分项环比上涨4.2%"],
  ["tga", "2026-09-09", 843.705, "H.4.1：TGA回落至8437亿美元，财政抽水较8月缓和"],
  ["rrp", "2026-09-09", 0.432, "H.4.1：ON RRP others仅4.32亿美元，缓冲仍近乎耗尽"],
  ["bankReserves", "2026-09-09", 3.036508, "H.4.1：银行准备金回升至约3.037万亿美元"],
  ["swapLineUsage", "2026-09-09", 0.101, "H.4.1：央行美元互换使用量仍接近零"],
  ["rrpDrawdownPct", "2026-09-09", 99.98, "RRP相对2022年峰值仍已耗尽约99.98%"],
  ["rrpVs2019Buffer", "2026-09-09", 0.033, "当前RRP others只相当于2019缓冲的约0.033%"],
  ["reserveDrainPhase", "2026-09-09", 66, "准备金回到3万亿美元上方且TGA回落，综合抽水压力较8月缓和"],
  ["foreignUstCustody", "2026-09-09", 2.590095, "H.4.1：外国官方托管美债约2.590万亿美元，承接仍偏弱"],
  ["usdJpy", "2026-09-15", 155.13, "USD/JPY回落至155附近，日元反弹但尚未进入140以下强平区"],
  ["jgb10y", "2026-09-15", 3.03, "10年JGB突破3%，日债曲线进入新一档压力区"],
  ["usdJpyReversalSpeed", "2026-09-15", 42, "USD/JPY从前期159附近回落，反转速度升温但未触发强平确认"],
  ["jgbCurveStress", "2026-09-15", 81, "10年JGB突破3%，曲线压力评分进入红灯"],
  ["yenCarryReversalProb", "2026-09-15", 62, "日债突破3%且日元反弹，套息反转概率升至预热区"],
  ["yenCarryStress", "2026-09-15", 67, "日债与美债收益率同步上行，套息链条压力增强"],
  ["ctaConvexityNeed", "2026-09-15", 62, "高油价、5%美债与AI股二次测试提高凸性防守需求"],
  ["nasdaqComposite", "2026-09-21", 27122.09, "AI与半导体带动纳指突破历史高位"],
  ["nasdaqComposite", "2026-09-22", 27244.28, "纳指连续第二日刷新历史高位，第二浪价格确认"],
  ["brent", "2026-09-22", 100.19, "油价回落为高久期科技股释放估值空间"],
  ["wti", "2026-09-22", 89.92, "WTI跌破90美元，短期通胀冲击缓和"],
  ["ust10y", "2026-09-22", 4.93, "10年美债回到5%下方，但仍处高折现率区间"],
  ["vix", "2026-09-22", 14.21, "波动率处低位，系统性危机尚未获价格确认"],
  ["hySpread", "2026-09-18", 268, "高收益债OAS仍紧，信用市场尚未进入失血阶段"],
  ["usdJpy", "2026-09-22", 157.356, "日元较7月极弱区反弹约4%，尚未达到强平速度"],
  ["usdJpyReversalSpeed", "2026-09-22", 42, "日元反转处于预热区，未达到一个月8%-10%的危机阈值"],
  ["yenCarryReversalProb", "2026-09-22", 58, "日债压力高但美元资金面仍平静，维持预警而非危机确认"],
  ["aiCapexLiquidityDrain", "2026-08-03", 886.7, "TrendForce预计九大CSP资本开支同比增长约90%"],
  ["aiExternalFunding", "2026-07-22", 302, "五家大型科技公司年内股债融资接近3020亿美元"],
  ["householdDelinquency", "2026-06-30", 4.7, "纽约联储：4.7%的家庭债务处于某种逾期状态"],
  ["moveIndex", "2026-06-01", 73.33, "美债波动率回落到相对平静区间"],
  ["hySpread", "2026-05-28", 272, "高收益债OAS仍处低位，信用市场尚未承认压力"],
  ["cloAaaSpread", "2026-05-27", 126, "CLO AAA利差仍紧，证券化管道未明显失血"],
  ["spacexIpoRaise", "2026-05-27", 75, "SpaceX拟融资规模创纪录，检验市场承接力"],
  ["spacexValuation", "2026-05-27", 1800, "SpaceX目标估值接近历史最大IPO级别"],
  ["deepseekPriceCut", "2026-05-27", 75, "DeepSeek V4-Pro降价确认AI推理价格战"],
  ["copperProducerZ", "2026-05-27", -2.2, "铜生产商净空头进入极端区域"],
  ["copperManagedMoneyPct", "2026-05-27", 94, "铜投机资金净多接近历史高位"],
  ["ashareNewAccounts", "2026-01-31", 491.58, "开年开户热度高"],
  ["ashareNewAccounts", "2026-02-28", 252.3, "春节因素后回落"],
  ["ashareNewAccounts", "2026-03-31", 460.14, "环比增长82.38%，散户入场加速"],
  ["ashareNewAccounts", "2026-04-30", 248.03, "4月个人投资者开户环比明显降温"],
  ["ashareMarginBalance", "2026-05-08", 2.8, "融资余额首次突破2.8万亿元"],
  ["ashareMarginBalance", "2026-05-11", 2.8339, "两融余额刷新历史高位"],
  ["ashareMarginBalance", "2026-05-25", 2.9035, "融资余额首次突破2.9万亿元"],
  ["ashareMarginBalance", "2026-05-26", 2.9109, "融资余额继续抬升"],
  ["ashareMarginBalance", "2026-05-29", 2.890973, "融资余额小幅回落但仍接近高位"],
  ["ashareMarginUsers", "2026-05-11", 64.05, "参与两融交易人数创阶段新高"],
  ["ashareMarginBuyRatio", "2026-03-20", 9.01, "接近危险区但未突破11%极端线"],
  ["ashareMarginBuyRatio", "2026-05-25", 10.89, "两融交易额占A股成交额约10.89%"],
  ["ashareMarginBuyRatio", "2026-05-29", 10.12, "两融成交占比仍高于10%危险区"],
  ["ashareTurnover", "2026-04-30", 23437.9, "央行披露4月两市日均成交额"],
  ["ashareTurnover", "2026-05-27", 32385.6, "两市成交额维持3.2万亿高位但市场广度恶化"],
  ["ashareTurnover", "2026-06-02", 28132, "两市成交额仍超2.8万亿但较前期缩量"],
  ["ashareEquityFundIssuance", "2026-05-20", 2660, "权益类新基金年内首募升温"],
  ["ashareLimitUpCount", "2026-05-21", 40, "调整日涨停家数回落，短线情绪降温"],
  ["ashareLimitUpCount", "2026-05-27", 60, "约60只涨停但近4500只股票下跌"],
  ["ashareLimitUpCount", "2026-06-02", 95, "近百股涨停但上涨家数约1500只，结构行情特征明显"],
  ["ashareSmallOrderInflow", "2026-04-03", 12500, "3月以来小单累计净流入"],
  ["brent", "2026-06-30", 73.20, "美伊谈判预期压低油价，布伦特回到冲突前附近"],
  ["wti", "2026-06-30", 69.91, "WTI跌至70美元附近，市场交易通航恢复过快的乐观假设"],
  ["ust10y", "2026-06-30", 4.37, "10年美债收益率仍处高估值资产压力区"],
  ["realYield", "2026-06-26", 2.18, "10年TIPS收益率仍高于2%，折现率约束未消失"],
  ["dxy", "2026-06-30", 101.318, "美元指数反弹至101上方"],
  ["gold", "2026-06-30", 4044.30, "纽约金期货仍在高位但受美元和加息预期压制"],
  ["goldOilRatio", "2026-06-30", 55.25, "油价快速回落后金油比处于高防守溢价"],
  ["tga", "2026-06-24", 918.7, "TGA接近9200亿美元，财政抽水压力偏高"],
  ["rrp", "2026-06-24", 2.278, "ON RRP others口径接近零，缓冲垫几乎耗尽"],
  ["bankReserves", "2026-06-24", 2.951, "准备金跌破3万亿美元观察线"],
  ["sofrRate", "2026-06-26", 3.63, "隔夜资金利率仍贴近政策利率，尚未失控"],
  ["fundingSpreadProxy", "2026-06-26", 18, "金融CP-EFFR利差抬至18bp，仍未突破30bp压力线"],
  ["srfUsage", "2026-06-24", 0.004, "美联储回购后门仍未被大额动用"],
  ["swapLineUsage", "2026-06-24", 0.035, "央行美元互换使用量仍接近零"],
  ["rrpDrawdownPct", "2022-12-31", 0, "RRP蓄水池处于2.55万亿美元峰值附近"],
  ["rrpDrawdownPct", "2024-12-31", 88, "RRP蓄水池大幅下降，缩表主要仍在消化闲置流动性"],
  ["rrpDrawdownPct", "2026-06-24", 99.98, "RRP others口径接近零，蓄水池基本耗尽"],
  ["rrpVs2019Buffer", "2019-09-17", 100, "2019回购危机时仍有约1.3万亿美元级缓冲"],
  ["rrpVs2019Buffer", "2026-06-24", 0.035, "当前RRP others相对2019缓冲只剩零头"],
  ["reserveDrainPhase", "2026-06-03", 58, "准备金约3.014万亿美元，刚接近观察线"],
  ["reserveDrainPhase", "2026-06-24", 72, "准备金跌破3万亿美元，系统进入抽水深水区"],
  ["sofrIorbStress", "2019-09-17", 500, "2019年SOFR相对政策利率异常跳升，回购危机确认"],
  ["sofrIorbStress", "2026-06-30", 0, "当前尚未出现SOFR-IORB异常跳升"],
  ["basisTradeStress", "2026-05-31", 62, "基差交易杠杆偏高但尚未失控"],
  ["basisTradeStress", "2026-06-30", 70, "RRP耗尽后，基差交易对回购利率更敏感"],
  ["aiCapexLiquidityDrain", "2024-12-31", 420, "AI资本开支已开始显著抽走可交易流动性"],
  ["aiCapexLiquidityDrain", "2026-06-30", 700, "超大规模数据中心建设形成年度级抽水"],
  ["ashareIndependenceScore", "2026-06-02", 60, "A股结构行情开始与美元逻辑分化"],
  ["ashareIndependenceScore", "2026-06-30", 76, "国内流动性与产业自主逻辑强化A股独立性"],
  ["star50SemisBreadth", "2026-06-18", 82, "科创、半导体设备和国产替代成为A股主要弹性来源"],
  ["usdcnhSensitivity", "2026-06-30", 58, "美元指数突破100、人民币6.75附近，北向资金仍需观察"],
  ["nasdaqComposite", "2026-09-28", 26820.38, "创历史新高后在长债冲击下回落，第二浪仍在但估值压力增强"],
  ["ust10y", "2026-09-28", 5.23, "10年期升至2007年以来高位附近，逼近5.3%压力线"],
  ["ust30y", "2026-09-28", 5.55, "30年期突破图片所称5.5%上限，应改作已触发压力线"],
  ["bankReserves", "2026-09-23", 2.930193, "H.4.1周均准备金约2.93万亿美元"],
  ["reserveWeeklyChange", "2026-09-23", -83.601, "TGA周均上升约1000亿美元，准备金周均减少约836亿美元"],
  ["tga", "2026-09-23", 977.084, "H.4.1周均TGA接近9771亿美元，财政抽水增强"],
  ["sofrRate", "2026-09-25", 3.90, "SOFR与IORB同为3.90%，融资管道保持平稳"],
  ["sofrIorbStress", "2026-09-25", 0, "SOFR-IORB约0bp，尚无回购市场事故"],
  ["srfUsage", "2026-09-23", 0.001, "美联储回购协议使用约100万美元，接近零"],
  ["swapLineUsage", "2026-09-23", 0.072, "央行美元互换约7200万美元，未见全球美元荒"],
  ["hySpread", "2026-09-25", 293, "整体高收益债OAS仍低但较前期走阔"],
  ["cccSpread", "2026-09-24", 1112, "CCC及以下OAS升至1112bp，弱信用先行恶化"],
  ["vix", "2026-09-28", 16.23, "波动率仍未进入危机区"],
  ["brent", "2026-10-12", 106.65, "AP：布伦特结算价，能源通胀压力仍高"],
  ["nasdaqComposite", "2026-10-12", 27245.90, "AP：纳指收盘，历史高位附近回落"],
  ["ust10y", "2026-10-09", 5.24, "美国财政部：10月12日美债休市前最近官方收益率"],
  ["ust30y", "2026-10-09", 5.60, "美国财政部：长期贴现率压力继续高于5.5%"],
  ["realYield", "2026-10-09", 2.91, "美国财政部：10年期TIPS实际收益率"],
  ["usCrudeInv", "2026-10-02", 424.1, "EIA周报：美国商业原油库存"],
  ["distillate", "2026-10-02", 105.1, "EIA周报：馏分油库存"],
  ["spr", "2026-10-02", 283.0, "EIA周报：战略石油储备"],
  ["tga", "2026-10-07", 885.783, "H.4.1周三余额"],
  ["rrp", "2026-10-07", 2.338, "H.4.1 RRP others，不含外国官方逆回购"],
  ["bankReserves", "2026-10-07", 3.022066, "H.4.1周三余额"],
  ["reserveWeeklyChange", "2026-10-07", 81.569, "H.4.1银行准备金周均值变化"],
  ["sofrRate", "2026-10-08", 3.87, "纽约联储SOFR"],
  ["sofrIorbStress", "2026-10-08", -3, "SOFR 3.87%减IORB 3.90%"],
  ["srfUsage", "2026-10-07", 0.002, "H.4.1回购协议others代理口径"],
  ["swapLineUsage", "2026-10-07", 0.207, "H.4.1央行美元互换"],
  ["hySpread", "2026-10-08", 315, "ICE BofA HY OAS，较9月22日扩大约47bp"],
  ["cccSpread", "2026-10-08", 1252, "ICE BofA CCC及以下OAS，弱信用明显恶化"],
  ["jgb10y", "2026-10-09", 3.016, "日本10年期国债市场历史报价"],
  ["bojPolicyRate", "2026-09-24", 1.25, "日本央行9月决议生效"],
  ["usdJpy", "2026-10-13", 158.26, "AP亚洲盘中报价，非收盘"],
  ["foreignUstCustody", "2026-10-07", 2.565477, "H.4.1外国官方托管美国国债"],
  ["vix", "2026-10-12", 15.21, "Cboe：尚未确认波动率危机"],
  ["vixAbove28Days", "2026-10-12", 0, "VIX未持续高于28"],
  ["rrpDrawdownPct", "2026-10-07", 99.91, "RRP others相对2022年2.55万亿峰值"],
  ["rrpVs2019Buffer", "2026-10-07", 0.18, "RRP others相对约1.3万亿美元参考值"],
  ["reserveDrainPhase", "2026-10-07", 62, "主观评分：准备金回升、TGA回落但RRP others仍低"],
  ["yenCarryReversalProb", "2026-10-13", 52, "主观情景权重：日银加息但日元未快速升值"],
  ["nfp", "2026-09-30", 29, "BLS 10月2日发布9月非农，仅新增2.9万人"],
  ["tsmcSalesYoy", "2026-09-30", 54.6, "台积电10月8日披露9月销售额同比增长54.6%"],
  ["cpiHeadline", "2026-09-30", 3.7, "BLS 9月CPI同比3.7%，10月14日发布"],
  ["coreCpi", "2026-09-30", 2.6, "BLS 9月核心CPI同比2.6%"],
  ["nfp", "2026-10-31", 165, "BLS 10月非农新增16.5万人，失业率4.1%"],
  ["tsmcSalesYoy", "2026-10-31", 59.7, "TSMC 10月营收创单月新高，同比增长59.7%"],
  ["usCrudeInv", "2026-11-06", 414.4, "EIA 11月6日当周商业原油库存4.144亿桶"],
  ["distillate", "2026-11-06", 103.3, "EIA 11月6日当周馏分油库存1.033亿桶"],
  ["spr", "2026-11-06", 279.5, "EIA 11月6日当周SPR约2.795亿桶"],
  ["tga", "2026-11-11", 912.134, "H.4.1周三余额：TGA约9121亿美元"],
  ["rrp", "2026-11-11", 0.152, "H.4.1 RRP others约1.52亿美元"],
  ["bankReserves", "2026-11-11", 2.969977, "H.4.1周三余额：准备金约2.970万亿美元"],
  ["reserveWeeklyChange", "2026-11-11", 30.515, "H.4.1准备金周均值增加约305亿美元"],
  ["srfUsage", "2026-11-11", 0.005, "H.4.1回购协议others约500万美元"],
  ["swapLineUsage", "2026-11-11", 0.171, "H.4.1央行美元互换约1.71亿美元"],
  ["foreignUstCustody", "2026-11-11", 2.524189, "H.4.1外国官方托管可交易美债约2.524万亿美元"],
  ["rrpDrawdownPct", "2026-11-11", 99.99, "RRP others相对2022年峰值近乎耗尽"],
  ["rrpVs2019Buffer", "2026-11-11", 0.01, "RRP others相对2019年缓冲垫仅剩零头"],
  ["sofrRate", "2026-11-12", 3.90, "纽约联储11月12日SOFR 3.90%"],
  ["sofrIorbStress", "2026-11-12", 0, "SOFR 3.90%与IORB 3.90%持平"],
  ["hySpread", "2026-11-12", 320, "FRED / ICE BofA HY OAS 320bp"],
  ["cccSpread", "2026-11-12", 1314, "FRED / ICE BofA CCC及以下OAS 1314bp"],
  ["dxy", "2026-11-12", 103.17, "美元指数11月12日收盘103.17"],
  ["ust10y", "2026-11-13", 5.15, "美国财政部11月13日10年期收益率5.15%"],
  ["ust30y", "2026-11-13", 5.47, "美国财政部11月13日30年期收益率5.47%"],
  ["realYield", "2026-11-13", 2.91, "美国财政部11月13日10年期实际收益率2.91%"],
  ["brent", "2026-11-13", 96.34, "布伦特11月13日约96.34美元，较10月高点明显回落"],
  ["wti", "2026-11-13", 88.56, "WTI 11月13日约88.56美元"],
  ["nasdaqComposite", "2026-11-13", 25136.27, "纳指11月13日收于25136.27点"],
  ["gold", "2026-11-13", 3887.60, "COMEX黄金11月13日约3887.60美元"],
  ["goldOilRatio", "2026-11-13", 40.35, "金油比按当日金价与布伦特计算"],
  ["vix", "2026-11-13", 19.30, "Cboe VIX 11月13日收于19.30"],
  ["vixAbove28Days", "2026-11-13", 0, "11月5日曾单日28.18，未形成持续高压"],
  ["jgb10y", "2026-11-13", 2.87, "10年期日债11月13日约2.87%"],
  ["usdJpy", "2026-11-13", 159.90, "USD/JPY 11月13日亚洲盘逼近160"],
  ["dxy", "2026-11-13", 103.40, "美元指数11月13日尾盘约103.40"],
  ["moveIndex", "2026-11-13", 98.79, "ICE BofA MOVE 11月13日约98.79"],
  ["ashareTurnover", "2026-11-13", 16555, "沪深两市11月13日成交16555亿元，缩量"],
  ["ust10y", "2026-11-27", 4.931, "10年期美债11月27日4.931%，加息定价推升"],
  ["ust30y", "2026-11-27", 5.323, "30年期美债11月27日5.323%，仍在压力区"],
  ["realYield", "2026-11-27", 2.79, "10年期TIPS实际收益率2.79%"],
  ["hySpread", "2026-11-26", 372, "HY OAS 372bp，1年99%分位"],
  ["cccSpread", "2026-11-26", 1417, "CCC OAS 1417bp，有记录以来最高"],
  ["sofrRate", "2026-11-25", 3.95, "SOFR 3.95%，回购市场未显示现金短缺"],
  ["vix", "2026-11-27", 23.81, "VIX 11月27日收23.81，风险偏好修复"],
  ["vixAbove28Days", "2026-11-27", 0, "11月20日曾冲至35.89，未形成持续高压"],
  ["dxy", "2026-11-27", 103.78, "美元指数104附近高位震荡"],
  ["brent", "2026-11-27", 95.44, "布伦特1月合约11月27日95.44美元"],
  ["wti", "2026-11-27", 83.08, "WTI 1月合约11月27日83.08美元"],
  ["nasdaqComposite", "2026-11-27", 24129.50, "纳指11月27日24129.50点，全周+6.68%"],
  ["gold", "2026-11-27", 3653.50, "伦敦现货黄金11月27日3653.5美元"],
  ["goldOilRatio", "2026-11-27", 38.29, "金油比按11月27日金价与布伦特计算"],
  ["ashareTurnover", "2026-11-27", 20200, "沪深北三市11月27日成交2.02万亿元，放量6900亿"],
  ["ust10y", "2026-12-08", 5.01, "10年期美债12月8日5.01%，加息前高位"],
  ["ust30y", "2026-12-08", 5.38, "30年期美债12月8日5.38%"],
  ["realYield", "2026-12-08", 2.88, "10年期TIPS实际收益率12月8日2.88%"],
  ["hySpread", "2026-12-07", 363, "HY OAS 12月7日363bp，月内高点"],
  ["cccSpread", "2026-12-07", 1364, "CCC OAS 12月7日1364bp"],
  ["vix", "2026-12-07", 23.26, "VIX 12月7日23.26，决议前回升"],
  ["ust10y", "2026-12-09", 4.92, "10年期美债12月9日4.92%，加息落地后回落9bp"],
  ["ust30y", "2026-12-09", 5.31, "30年期美债12月9日5.31%，回到5.5%阈值下方"],
  ["realYield", "2026-12-09", 2.81, "10年期TIPS实际收益率12月9日2.81%"],
  ["hySpread", "2026-12-08", 360, "HY OAS 12月8日360bp，12月9日值未发布"],
  ["cccSpread", "2026-12-08", 1359, "CCC OAS 12月8日1359bp，较11月极值收窄58bp"],
  ["sofrRate", "2026-12-09", 3.91, "SOFR 12月9日3.91%，低于加息后新区间"],
  ["vix", "2026-12-09", 20.73, "VIX 12月9日20.73，加息落地后尾盘V形反弹"],
  ["vixAbove28Days", "2026-12-09", 0, "12月3日至9日VIX区间18.46–23.26，未上穿28"],
  ["dxy", "2026-12-09", 104.65, "美元指数12月9日尾市104.65，加息后不涨反跌"],
  ["usdJpy", "2026-12-09", 161.17, "USD/JPY 12月9日尾市161.17，站上160"],
  ["jgb10y", "2026-12-09", 2.65, "10年期日债12月9日2.65%，避险买盘推动"],
  ["brent", "2026-12-09", 89.70, "布伦特12月9日结算89.70美元，−1.16%"],
  ["wti", "2026-12-09", 82.01, "WTI 12月9日结算82.01美元，−0.34%"],
  ["gold", "2026-12-09", 3858.80, "COMEX黄金期货12月9日3858.80美元，+1.62%"],
  ["goldOilRatio", "2026-12-09", 43.02, "金油比按12月9日期货金价与布伦特计算"],
  ["nasdaqComposite", "2026-12-09", 24063.38, "纳指12月9日24063.38点，决议后V形收平"],
  ["moveIndex", "2026-12-08", 93.51, "ICE BofA MOVE 12月8日约93.51"],
  ["tsmcSalesYoy", "2026-11-30", 63.5, "台积电11月营收同比+63.5%，环比−4.3%"],
  ["ashareTurnover", "2026-12-10", 16800, "12月10日全市场成交1.68万亿元，沪指+0.49%"],
  ["ashareMarginBalance", "2026-11-23", 2.14, "华泰11/28报告口径：融资余额2.14万亿元、占比2.4%"],
  ["ashareMarginBalance", "2026-11-26", 2.106, "11月26日低点，此后连续回升"],
  ["ashareMarginBalance", "2026-12-03", 2.2075, "12月3日2.2075万亿，较11月26日回升逾千亿"],
  ["ashareMarginBalance", "2026-12-04", 2.1927, "12月4日2.1927万亿，单周增加784.64亿元"],
  ["ashareMarginBalance", "2026-12-09", 2.1899, "12月9日2.1899万亿，融资保证金比例下限已降至80%"],
  ["aiFundPosition", "2026-06-30", 60.22, "2Q26公募AI（电子及通信）仓位60.22%，远超历史抱团高点20%–30%"],
  ["fixedIncomePlusEquity", "2026-09-30", 16.33, "26Q3固收+基金股票仓位16.33%"],
  ["fixedIncomePlusEquity", "2026-10-30", 14.75, "10月30日降至14.75%，电子持仓/净值同步由3.53%降至2.75%"],
  ["cmeHikeProb2027Q1", "2026-11-28", 50, "CME条件概率：2027/3/17会议49.2%概率450–475bp（较12月再上调50bp）"],
];

const categories = ["全部类别", ...new Set(defaultIndicators.map((item) => item.category))];

const events = [
  {
    cadence: "每日",
    title: "油价、黄金、长债、美元、VIX",
    body: "更新布伦特、WTI、XAUUSD、10年美债、DXY、VIX和信用利差，观察三重压力是否同步升温。",
  },
  {
    cadence: "每日",
    title: "日元套息与JGB压力",
    body: "跟踪10Y JGB、USD/JPY、BOJ政策利率、VIX高压持续天数和风险资产是否同步去杠杆。",
  },
  {
    cadence: "每日",
    title: "RRP、准备金与SOFR异常",
    body: "跟踪RRP others、TGA、银行准备金、SOFR-IORB和SRF使用量，确认缩表是否从消化闲钱进入抽取核心流动性。",
  },
  {
    cadence: "每周",
    title: "AI基建抽水与基差交易",
    body: "观察科技巨头CapEx、公司债融资、货币基金流向和美债基差交易压力，判断AI叙事是否开始吞噬市场流动性。",
  },
  {
    cadence: "每日",
    title: "中国资产独立行情",
    body: "跟踪A股成交额、科创半导体广度、人民币汇率和北向资金敏感度，区分国内产业逻辑与全球risk-on。",
  },
  {
    cadence: "每周",
    title: "API / EIA原油与馏分油库存",
    body: "关注商业原油、馏分油、炼厂开工率、Cushing、SPR和隐含需求。",
  },
  {
    cadence: "每周",
    title: "流动性与财政抽水",
    body: "跟踪TGA、ON RRP、银行准备金、外国官方托管美债、票据发行和长债拍卖结果。",
  },
  {
    cadence: "每周",
    title: "私人信贷与CLO压力",
    body: "跟踪BDC净值、PIK占比、开放式基金赎回/闸门、杠杆贷款违约率和CLO价差。",
  },
  {
    cadence: "每月",
    title: "CPI / PPI / PCE",
    body: "记录同比、环比、三个月年化、能源分项、房租、超级核心服务。",
  },
  {
    cadence: "每月",
    title: "IEA / OPEC月报",
    body: "比较需求预测、剩余产能、库存变化和供应缺口假设。",
  },
  {
    cadence: "季报",
    title: "AI资本开支与现金流",
    body: "检查云厂商CapEx、数据中心电力约束、自由现金流覆盖率和回报率指引。",
  },
];

const ashareMonitorRows = [
  {
    dimension: "散户规模",
    id: "ashareNewAccounts",
    threshold: "危险区 >350万户；狂热区 >500万户",
    logic: "开户数是滞后确认指标，激增代表赚钱效应已经扩散。",
  },
  {
    dimension: "散户规模",
    id: "ashareMarginUsers",
    threshold: "活跃区 >60万人",
    logic: "两融参与人数扩张，代表高风险偏好群体正在扩大。",
  },
  {
    dimension: "注意力",
    id: "ashareSearchHeat",
    threshold: "过去一年90%分位以上",
    logic: "搜索和社媒热度通常领先开户与转账，是心动阶段的先行信号。",
  },
  {
    dimension: "注意力",
    id: "ashareAppHeat",
    threshold: "9-10分为过热",
    logic: "券商APP下载和DAU上升，常领先开户数1-2周。",
  },
  {
    dimension: "杠杆资金",
    id: "ashareMarginBuyRatio",
    threshold: "危险区 >10%；极度危险 >11%",
    logic: "融资买入额占比越高，行情越依赖杠杆追涨，回撤弹性越大。",
  },
  {
    dimension: "杠杆资金",
    id: "ashareMarginBalance",
    threshold: "高位区 >2.6万亿；极端区 >2.8万亿",
    logic: "融资余额是杠杆资金总水位，连续新高需警惕踩踏风险。",
  },
  {
    dimension: "交易热度",
    id: "ashareTurnover",
    threshold: "活跃区 >2万亿；狂热区 >2.5万亿",
    logic: "成交额是温度计，放量上涨是燃料，放量滞涨是分歧。",
  },
  {
    dimension: "交易热度",
    id: "ashareLimitUpCount",
    threshold: "活跃区 >100家；投机区 >150家",
    logic: "涨停潮代表赚钱效应扩散；若指数新高但涨停减少，是顶背离。",
  },
  {
    dimension: "基金渠道",
    id: "ashareEquityFundIssuance",
    threshold: "升温 >2000亿；狂热 >4000亿",
    logic: "爆款基金与比例配售往往出现在行情中后期。",
  },
  {
    dimension: "散户资金",
    id: "ashareSmallOrderInflow",
    threshold: "周度极值 >200亿；累计极值需谨慎",
    logic: "小单持续净流入可支撑市场，但机构流出时可能演变为散户接盘。",
  },
  {
    dimension: "中国资产分化",
    id: "ashareIndependenceScore",
    threshold: ">65说明独立性增强；>80说明结构拥挤",
    logic: "区分A股上涨是国内流动性和产业政策驱动，还是单纯跟随全球risk-on。",
  },
  {
    dimension: "中国资产分化",
    id: "star50SemisBreadth",
    threshold: ">70为产业主线强；>88为拥挤",
    logic: "科创、半导体和国产替代广度越强，越说明行情与中国自主产业周期相关。",
  },
  {
    dimension: "汇率约束",
    id: "usdcnhSensitivity",
    threshold: ">65转黄；>80转红",
    logic: "若美元走强和中美利差扩大，人民币与北向资金会重新约束A股弹性。",
  },
];

const ashareSignalGroups = [
  {
    title: "心动：注意力先行",
    body: "搜索指数、社媒讨论、券商APP下载和DAU先动，通常领先开户与转账。",
    ids: ["ashareSearchHeat", "ashareAppHeat"],
  },
  {
    title: "行动：资金开始入场",
    body: "开户、基金申购、银证转账和ETF净申购共振，确认赚钱效应扩散。",
    ids: ["ashareNewAccounts", "ashareEquityFundIssuance"],
  },
  {
    title: "加速：杠杆与成交放大",
    body: "两融余额、融资买入占比和成交额同步抬升，进入高波动阶段。",
    ids: ["ashareMarginBalance", "ashareMarginBuyRatio", "ashareTurnover"],
  },
  {
    title: "过热：顶背离风险",
    body: "指数创新高但涨停、广度、融资买入或基金热度不再创新高，是动能衰竭信号。",
    ids: ["ashareLimitUpCount", "ashareSmallOrderInflow"],
  },
  {
    title: "分化：中国资产独立性",
    body: "科创半导体、国产替代和人民币敏感度决定A股能否脱离美元流动性的单一叙事。",
    ids: ["ashareIndependenceScore", "star50SemisBreadth", "usdcnhSensitivity"],
  },
];

const coreBubbleMonitorRows = [
  { layer: "期限上限", id: "ust30y", threshold: "5.5%已突破；>5.75%进入下一档危险区", logic: "30Y比10Y更直接承载期限溢价、财政供给与长期AI融资压力；旧上限失效后要看持续时间和上行速度。" },
  { layer: "折现率", id: "ust10y", threshold: ">5.2%压估值；>5.3%且MOVE跳升才升级", logic: "长端已经从背景变量变成当前约束，但只有与抵押品波动和融资异常共振才构成事故。" },
  { layer: "准备金水位", id: "bankReserves", threshold: "<3万亿美元观察；<2.8万亿美元高压", logic: "准备金管理购买只维持充裕底线，不保证周度净投放；必须与TGA变化合看。" },
  { layer: "财政抽水", id: "reserveWeeklyChange", threshold: "单周<-500亿美元转黄；<-1000亿美元偏红", logic: "准备金周变化能区分‘工具存在’与‘市场实际得到流动性’，比只看资产负债表规模更有效。" },
  { layer: "资本开支", id: "aiCapexLiquidityDrain", threshold: "CapEx停止上修且自由现金流覆盖跌破60%", logic: "资本开支规模巨大不是顶部；上修停止、回报率下降和现金流恶化的组合才是。" },
  { layer: "融资结构", id: "aiExternalFunding", threshold: "年内外部融资>2500亿美元进入黄灯；>4000亿美元红灯", logic: "从内部现金流切换到债券、租赁和项目融资，会把产业周期变成信用周期。" },
  { layer: "整体信用", id: "hySpread", threshold: ">400bp转黄；>600bp为系统性失血", logic: "整体利差仍低，当前不是雷曼阶段；快速走阔比股指单日大跌更有确认力。" },
  { layer: "弱信用", id: "cccSpread", threshold: ">1100bp进入预警；>1400bp红灯", logic: "CCC已经先于整体HY变差，能更早捕捉高杠杆AI外围、私募信贷和再融资压力。" },
  { layer: "私人信贷", id: "privateCreditRedemptions", threshold: "赎回超过闸门并出现基金限制提款", logic: "AI项目债务更可能藏在私募信贷、ABS和数据中心融资中，闸门事件是关键断点。" },
  { layer: "居民信用", id: "householdDelinquency", threshold: ">5%削弱消费；>6%且抵押贷款恶化才可能系统化", logic: "居民逾期目前更像盈利和衰退放大器，并非最可能的第一张多米诺骨牌。" },
  { layer: "日元扳机", id: "usdJpyReversalSpeed", threshold: "一个月日元升值8%—10%，同时JGB与VIX上行", logic: "套息反转看速度；只有强制回补与全球资产抛售共振，才构成外部点火器。" },
  { layer: "日债压力", id: "jgb10y", threshold: ">3.25%继续预警；拍卖失灵和长端跳升才确认", logic: "日本资金回流会抬高全球无风险利率，但需与拍卖需求和日元速度联判。" },
  { layer: "回购确认", id: "sofrIorbStress", threshold: ">20bp转黄；>50bp红灯", logic: "SOFR显著高于IORB代表融资市场开始缺现金，是雷曼时刻的必要条件之一。" },
  { layer: "央行后门", id: "srfUsage", threshold: ">250亿美元需警惕；>750亿美元为红灯", logic: "SRF大额使用说明私人回购市场承接不足，交易商资产负债表正在失灵。" },
  { layer: "全球美元荒", id: "swapLineUsage", threshold: ">100亿美元转黄；>500亿美元为红灯", logic: "美元互换从零附近跳升，才说明危机已由局部跨境传染。" },
];

const ashareHistory = [
  {
    period: "2006-2007",
    signal: "2007年8月开户数突破800万户",
    after: "约2个月后上证指数见6124点历史大顶，随后进入熊市。",
  },
  {
    period: "2009",
    signal: "2月开户放量，7月继续升温",
    after: "8月指数见3478点，开户与高点几乎同步，后续转为震荡。",
  },
  {
    period: "2014-2015",
    signal: "2015年4-6月月均开户超400万户",
    after: "6月见顶后快速股灾，开户和杠杆同步过热是核心风险。",
  },
  {
    period: "2021",
    signal: "存款搬家但开户未极端化",
    after: "核心资产见顶后结构性调整，说明资金面不能替代业绩兑现。",
  },
  {
    period: "2024-2025",
    signal: "2024年10月开户脉冲",
    after: "短期冲高后震荡，政策和产业基本面决定后续能否再走强。",
  },
];

const carryReversalLayers = [
  {
    title: "01 价格反转确认",
    body: "USD/JPY不是越高越危险，真正危险是从162上方快速跌向154、148、140，说明套息交易开始被动还日元。",
    ids: ["usdJpy", "usdJpyReversalSpeed", "yenCarryReversalProb"],
    weight: "25%",
  },
  {
    title: "02 日债曲线咬住机构",
    body: "10Y、15Y、30Y JGB上行会穿透寿险、地区银行和财政三层资产负债表，是日侧主动触发的核心。",
    ids: ["jgb10y", "jgbCurveStress", "jgbAuctionDemandStress", "lifeInsurerHedgeRatio"],
    weight: "25%",
  },
  {
    title: "03 GPIF回流是否有效",
    body: "GPIF回流只有在真减海外存量、提高对冲且规模足够时才会改变趋势；只调增量更像延缓失控。",
    ids: ["gpifReflowGap", "foreignUstCustody", "usdJpy"],
    weight: "20%",
  },
  {
    title: "04 政策财政特拉斯化",
    body: "BOJ继续加息、高市财政不退、长债拍卖需求走弱，会把日本推向类似英国2022年的长债-养老金反馈。",
    ids: ["bojPolicyRate", "bojActiveHikeWindow", "japanFiscalTrussRisk", "jgbAuctionDemandStress"],
    weight: "15%",
  },
  {
    title: "05 全球联动放大",
    body: "日侧强平若撞上美侧SOFR、基差交易和VIX跳升，就从日本问题变成全球风险资产共振。",
    ids: ["sofrIorbStress", "basisTradeStress", "vixAbove28Days", "ctaConvexityNeed"],
    weight: "15%",
  },
];

const carryReversalRows = [
  {
    layer: "价格确认",
    id: "usdJpy",
    threshold: "162上方是政策失败叙事；154/148/140是反转确认阶梯",
    logic: "套息交易反转不是日元继续贬，而是日元突然升值迫使空日元仓位回补。",
  },
  {
    layer: "价格确认",
    id: "usdJpyReversalSpeed",
    threshold: ">55转黄；>75进入强平区",
    logic: "看一周内从高位回落的速度。越快，越容易触发2024年8月式波动率反馈。",
  },
  {
    layer: "日债曲线",
    id: "jgbCurveStress",
    threshold: "10Y>3%、15Y>4.5%、30Y>5%进入红灯组合",
    logic: "日债收益率越高，寿险和地区银行持仓重估越痛，财政可持续性也会被市场重新定价。",
  },
  {
    layer: "日债承接",
    id: "jgbAuctionDemandStress",
    threshold: ">65说明拍卖承压；>80说明长债承接塌陷",
    logic: "收益率高只是第一步，拍卖需求走弱才说明市场开始拒绝日本财政扩张和央行紧缩的组合。",
  },
  {
    layer: "机构资产负债表",
    id: "lifeInsurerHedgeRatio",
    threshold: "<55%转黄；<=47%转红",
    logic: "对冲比低意味着机构暴露在汇率和海外债券双重波动下，日元急升会伤害资产端。",
  },
  {
    layer: "机构回流",
    id: "gpifReflowGap",
    threshold: ">65说明治标；>80说明政策失效",
    logic: "如果GPIF只调增量、不减存量、不愿牺牲收益，回流对USD/JPY更像短期口头干预。",
  },
  {
    layer: "财政政策",
    id: "japanFiscalTrussRisk",
    threshold: ">65转黄；>82红灯",
    logic: "财政扩张叠加央行紧缩会触发长债收益率飙升，类似英国特拉斯时刻。",
  },
  {
    layer: "政策窗口",
    id: "bojActiveHikeWindow",
    threshold: "7/31微调=延续；+25bp=预热；Q4逼近1.5%=主动窗",
    logic: "7/31是诊断期，Q4才是主动触发窗口。关键看BOJ是否把日元和日债问题一起纳入政策反应。",
  },
  {
    layer: "全球联动",
    id: "sofrIorbStress",
    threshold: ">20bp转黄；>50bp红灯",
    logic: "日侧反转如果撞上美侧回购市场缺钱，全球套息和基差交易会同时减杠杆。",
  },
  {
    layer: "全球联动",
    id: "basisTradeStress",
    threshold: ">65转黄；>80红灯",
    logic: "美债基差交易依赖低成本短融，日元强平会放大全球抵押品市场波动。",
  },
];

const carryProbabilityBands = [
  {
    title: "低概率区",
    range: "0-35",
    level: "green",
    body: "日元仍是融资货币，风险资产可以继续吃套息供氧；只做日常观察。",
  },
  {
    title: "观察区",
    range: "35-55",
    level: "yellow",
    body: "USD/JPY高位、BOJ口径和日债长端开始扰动，但还不是强平交易。",
  },
  {
    title: "预热区",
    range: "55-70",
    level: "amber",
    body: "日债曲线、寿险对冲、GPIF回流和美侧资金面开始共振，准备降风险。",
  },
  {
    title: "强平确认区",
    range: "70+",
    level: "red",
    body: "USD/JPY快速回落叠加SOFR/VIX/基差交易变色，套息平仓进入系统传导。",
  },
];

const carryTimeAnchors = [
  {
    title: "第一档：已发生但可控",
    period: "2024.3 - 2026.7",
    signal: "加息5次、USD/JPY仍在162附近，寿险对冲比降至低位，日债长端上行。",
    global: "日本中小企业、财政和日债收益率已经痛，但还未形成系统爆点。",
  },
  {
    title: "第二档：加速窗",
    period: "2026 Q4",
    signal: "BOJ逼近1.5%、10Y JGB>3%、15Y>4.5%、GPIF回流乏力。",
    global: "形态更像日侧主动版2024.8：USD/JPY 162→148→140，日股、寿险、银行先承压。",
  },
  {
    title: "第三档：真失控尾部",
    period: "2027",
    signal: "日债10Y>3.5%、30Y>5%、USD/JPY破170或急转升，且美侧SOFR同步跳。",
    global: "日美双爆：套息强平、基差交易踩踏、风险资产相关性趋近1。",
  },
];

const bubbleStages = [
  {
    title: "01 政策分离：利率紧、准备金充裕",
    body: "加息与维持充裕准备金可以同时发生。先用准备金、TGA和SOFR-IORB判断管道，再用30Y判断估值上限，不把准备金管理购买误当成QE。",
    ids: ["bankReserves", "reserveWeeklyChange", "tga", "sofrIorbStress"],
  },
  {
    title: "02 长端破位：估值压缩、盈利硬扛",
    body: "30Y已突破5.5%，当前行情不能再依赖估值扩张。AI硬件能否继续上涨取决于订单、毛利率与自由现金流能否覆盖更高融资成本。",
    ids: ["ust30y", "ust10y", "nasdaqComposite", "aiFcf"],
  },
  {
    title: "03 信用分层：最弱借款人先失血",
    body: "整体HY仍平静，但CCC已走阔。最可能的第一张牌是高杠杆AI云厂商、单一客户数据中心和项目融资，而不是现金充足的芯片龙头。",
    ids: ["hySpread", "cccSpread", "aiExternalFunding", "privateCreditRedemptions"],
  },
  {
    title: "04 外部点火：日元套息快速反转",
    body: "风险来自速度而非点位：日元一个月升值8%—10%、日债继续跳升，并与美债和高Beta资产同步抛售，才可能把局部信用问题放大。",
    ids: ["usdJpy", "usdJpyReversalSpeed", "jgb10y", "yenCarryReversalProb"],
  },
  {
    title: "05 雷曼确认：融资市场失灵",
    body: "只有高收益债利差、SOFR-IORB、SRF和美元互换同时变色，才能从“泡沫顶部”升级为“雷曼时刻”；股指下跌20%本身不够。",
    ids: ["hySpread", "sofrIorbStress", "srfUsage", "swapLineUsage", "vix"],
  },
];

const bubbleMonitorRows = [
  {
    layer: "导火索",
    id: "spacexValuation",
    threshold: ">10000亿美元进入叙事极端；>17500亿美元为红灯",
    logic: "巨型 IPO 是流动性试金石。高估值需要极强承接力，一旦定价、认购或上市表现不佳，AI 科技股会被迫重估。",
  },
  {
    layer: "导火索",
    id: "spacexIpoRaise",
    threshold: ">500亿美元为黄灯；>750亿美元为红灯",
    logic: "融资规模越大，对市场现金的抽水越强；若与财政发债、AI 融资潮同频，会放大美元流动性压力。",
  },
  {
    layer: "导火索",
    id: "deepseekPriceCut",
    threshold: "降价>50%为黄灯；>75%为红灯",
    logic: "模型降价说明 AI 推理正进入价格战。它会压低毛利率预期，使市场重新审视高 CapEx 的投资回报。",
  },
  {
    layer: "估值",
    id: "spxPe",
    threshold: "远期 PE >20.5 倍偏贵；>22.5 倍进入高压区",
    logic: "估值越高，越依赖低利率和高增长叙事。若长债收益率不下行，估值安全垫会很薄。",
  },
  {
    layer: "AI抽水",
    id: "aiCapexLiquidityDrain",
    threshold: ">5500亿美元转黄；>8000亿美元红灯",
    logic: "AI基建把可交易现金转成长期固定资产。它短期强化科技叙事，长期会与财政发债、公司债和回购市场争夺资金。",
  },
  {
    layer: "资金压力",
    id: "fundingSpreadProxy",
    threshold: ">30bp 为融资压力；>50bp 为危机确认",
    logic: "用金融 CP-SOFR 近似观察 FRA-OIS/TED 压力。利差突然走阔意味着银行间信用溢价开始抬升。",
  },
  {
    layer: "资金压力",
    id: "sofrRate",
    threshold: ">4.3% 转黄；>4.8% 转红",
    logic: "SOFR 通常是后验确认指标；若与政策利率明显脱钩上行，说明回购市场现金开始不足。",
  },
  {
    layer: "日元扳机",
    id: "jgb10y",
    threshold: "10Y JGB >2%转黄；>2.6%进入红灯区",
    logic: "日本本土无风险利率抬升会削弱海外套息交易的经济性，是日元不再便宜的本征信号。",
  },
  {
    layer: "日元扳机",
    id: "bojPolicyRate",
    threshold: "1.25%转黄；1.5%为核心相变线",
    logic: "BOJ政策利率越接近1.5%，日元借贷成本越难再被忽略。若Fed不重新扩表，套息资金会失去最便宜的底层融资。",
  },
  {
    layer: "日元扳机",
    id: "usdJpy",
    threshold: ">160为干预压力；<140且BOJ继续加息为平仓确认",
    logic: "日元越弱，短期越像流动性供氧；但162上方会逼近日本干预和被迫加息风险。真正危险的是高位反转后跌破140，套息交易被迫还日元。",
  },
  {
    layer: "日元扳机",
    id: "yenCarryStress",
    threshold: ">60为冒烟；>75为平仓边缘",
    logic: "把BOJ利率、USD/JPY、JGB、VIX、SOFR和美元缓冲压成综合分，用来提示套息链条是否正在从供氧转向反噬。",
  },
  {
    layer: "美元缓冲",
    id: "rrp",
    threshold: "<2000亿美元转红；当前ON RRP近零说明缓冲薄",
    logic: "ON RRP是财政抽水和QT的缓冲垫；余额越低，TGA上升越容易直接抽走银行体系流动性。",
  },
  {
    layer: "美元缓冲",
    id: "rrpDrawdownPct",
    threshold: ">95%为黄灯；>99%为红灯",
    logic: "RRP耗尽幅度越高，说明缩表已经基本消化掉过去的闲置蓄水池，下一步压力会更直接落到银行准备金。",
  },
  {
    layer: "美元缓冲",
    id: "rrpVs2019Buffer",
    threshold: "<10%转黄；<1%转红",
    logic: "2019年回购危机仍有约1.3万亿美元级RRP缓冲；当前相对缓冲极低，同等冲击下政策反应窗口更窄。",
  },
  {
    layer: "美元缓冲",
    id: "bankReserves",
    threshold: "<3万亿美元转黄；<2.75万亿美元转红",
    logic: "准备金越接近稀缺区，SOFR和repo越容易在季末或冲击日跳升。",
  },
  {
    layer: "美元缓冲",
    id: "reserveDrainPhase",
    threshold: ">60转黄；>75转红",
    logic: "把TGA、RRP和准备金合成水位分数。它回答的是缩表还在消化闲钱，还是已经开始抽取金融系统血液。",
  },
  {
    layer: "回购确认",
    id: "sofrIorbStress",
    threshold: ">20bp转黄；>50bp红灯",
    logic: "SOFR明显高于IORB代表银行间现金短缺开始显性化，是2019式回购事故的前置信号。",
  },
  {
    layer: "回购确认",
    id: "basisTradeStress",
    threshold: ">65转黄；>80红灯",
    logic: "美债基差交易依赖短融滚动。回购成本跳升会让套利链条从赚薄利变成被迫平仓。",
  },
  {
    layer: "美债买盘",
    id: "foreignUstCustody",
    threshold: "<2.75万亿美元转黄；<2.65万亿美元转红",
    logic: "外国官方托管美债持续下降，意味着美国财政融资需要更多依赖本土和杠杆资金承接。",
  },
  {
    layer: "央行后门",
    id: "srfUsage",
    threshold: ">250亿美元需警惕；>750亿美元为红灯",
    logic: "SRF 使用量上升说明私人回购市场承接能力不足，交易商资产负债表被抵押品挤压。",
  },
  {
    layer: "全球美元荒",
    id: "swapLineUsage",
    threshold: ">100亿美元转黄；>500亿美元为红灯",
    logic: "央行美元互换额度激增通常意味着离岸美元紧张，危机从局部传导到全球。",
  },
  {
    layer: "信用失血",
    id: "hySpread",
    threshold: ">400bp 转黄；>600bp 为红灯",
    logic: "高收益债 OAS 是烧钱企业融资成本的温度计。若快速走阔，AI 和私募信贷链条会先承压。",
  },
  {
    layer: "信用失血",
    id: "cloAaaSpread",
    threshold: ">180bp 转黄；>250bp 为红灯",
    logic: "CLO 是杠杆贷款的核心通道。AAA 利差走阔说明证券化买盘开始要求更高风险补偿。",
  },
  {
    layer: "波动确认",
    id: "vixAbove28Days",
    threshold: "连续2天转黄；连续5天以上为红灯",
    logic: "单日上穿VIX 28可能只是事件冲击，持续上穿才说明保护需求进入反馈循环，CTA、风险平价和杠杆资金会同步降风险。",
  },
  {
    layer: "防守配置",
    id: "ctaConvexityNeed",
    threshold: ">60提示提高现金/CTA/长波动；>75进入强防守",
    logic: "若相关性趋近1，私募信贷和PE/VC的估值平滑会掩盖流动性风险；真正有用的是现金、短周期CTA、长波动和高质量抵押品。",
  },
  {
    layer: "波动确认",
    id: "vix",
    threshold: "低于14说明风险被低估；高于28说明恐慌升温",
    logic: "当前 VIX 不高，说明保护成本仍便宜；若突然上穿 25-30，市场可能从乐观切到强制保护。",
  },
  {
    layer: "波动确认",
    id: "moveIndex",
    threshold: ">110 转黄；>140 为红灯",
    logic: "MOVE 衡量美债波动。若股债波动同时升温，流动性压力会从权益扩散到抵押品市场。",
  },
  {
    layer: "拥挤仓位",
    id: "copperProducerZ",
    threshold: "Z<-1.5 偏热；Z<-2.0 极端",
    logic: "生产商极端净空意味着实体端在高位积极套保，通常不是左侧买入信号，而是后段风险提示。",
  },
  {
    layer: "拥挤仓位",
    id: "copperManagedMoneyPct",
    threshold: ">85% 偏热；>95% 极端",
    logic: "投机资金接近历史高位净多。若价格无法继续上行，多头踩踏会放大商品端波动。",
  },
  {
    layer: "中国分化",
    id: "ashareIndependenceScore",
    threshold: ">65说明独立性增强；>80说明结构拥挤",
    logic: "A股若靠国内流动性、产业政策和国产替代上涨，可以短期脱离美股；但分数过高也说明拥挤度升温。",
  },
  {
    layer: "中国分化",
    id: "usdcnhSensitivity",
    threshold: ">65转黄；>80红灯",
    logic: "人民币和北向资金是中国资产独立行情的约束。美元走强或中美利差扩大，会把分化行情重新拉回外部流动性框架。",
  },
];

const roadmap = [
  {
    id: "stage1",
    title: "第一阶段：科技急跌后分批筑底",
    trigger: "半导体指数从高位快速回撤约20%，但AI订单、盈利预测与信用市场尚未同步恶化；用4-10周而非单日判断底部。",
    risk: "不猜最低点，优先现金流清晰的AI芯片、PCB、国产算力龙头；若盈利预测连续下修，筑底期延长至3-6个月。",
    allocation: [
      ["科技/AI龙头", 25, 35, "tech"],
      ["国产算力链", 8, 15, "tech"],
      ["现金/短债", 28, 38, "cash"],
      ["黄金/贵金属", 12, 18, "gold"],
      ["大宗商品/能源", 6, 12, "commodity"],
    ],
  },
  {
    id: "stage2",
    title: "第二阶段：筑底完成后的科技最后一浪",
    trigger: "SOX/科技龙头重新站上中期趋势、财报后预测恢复上修、市场广度改善，Q3-Q4业绩兑现推动最后一轮主升。",
    risk: "最后一浪更重视兑现而非追涨；高阶PCB三季度强兑现后的股价回调属估值压缩，外资对2027/2028仍给高增，顶部确认要等2027H2供需拐点与季度毛利率信号；国产算力与设备的Q4验证可相对后移。",
    allocation: [
      ["科技/AI龙头", 32, 42, "tech"],
      ["国产算力链", 10, 18, "tech"],
      ["现金/短债", 20, 30, "cash"],
      ["黄金/贵金属", 10, 16, "gold"],
      ["大宗商品/能源", 5, 10, "commodity"],
    ],
  },
  {
    id: "stage3",
    title: "第三阶段：长债高压与弱信用恶化",
    trigger: "30Y持续高于5.5%、CCC利差升破1200bp，弱信用先恶化；若强财报后股价不再创新高，应主动收缩风险。",
    risk: "把减仓前置到流动性危机之前；保留黄金核心仓，但避免把黄金当作危机第一天不会跌的现金替代品。",
    allocation: [
      ["现金/短债", 35, 48, "cash"],
      ["黄金/贵金属", 20, 30, "gold"],
      ["科技/AI龙头", 12, 22, "tech"],
      ["CTA/长波动", 5, 12, "vol"],
      ["大宗商品/能源", 5, 12, "commodity"],
    ],
  },
  {
    id: "stage4",
    title: "第四阶段：套息反转与现金荒",
    trigger: "日元快速升值、VIX持续站上28、SOFR-IORB与信用利差跳升、SRF或互换使用上升，风险资产相关性趋近1。",
    risk: "危机初段黄金也可能被卖出换现金；优先现金、短久期和凸性，不在第一轮强平里提前押注政策底。",
    allocation: [
      ["现金/短债", 48, 62, "cash"],
      ["黄金/贵金属", 10, 20, "gold"],
      ["CTA/长波动", 10, 18, "vol"],
      ["大宗商品/能源", 4, 10, "commodity"],
      ["权益低配", 0, 10, "equity"],
    ],
  },
  {
    id: "stage5",
    title: "第五阶段：救市确认后黄金第二主升",
    trigger: "央行流动性工具扩张、信用利差见顶、美元转弱且实际利率回落，市场从现金荒切回货币再扩张与再通胀交易。",
    risk: "政策宣布不等于传导成功；需等待美元、实际利率和融资利差共同确认，黄金矿业股晚于金价本身。",
    allocation: [
      ["黄金/贵金属", 30, 45, "gold"],
      ["大宗商品/能源", 15, 25, "commodity"],
      ["科技/AI精选", 12, 22, "tech"],
      ["恒生科技", 8, 18, "hkTech"],
      ["现金/短债", 15, 25, "cash"],
    ],
  },
];

const allocationTimeline = [
  { label: "2026 Q3", title: "科技筑底", tech: 34, hkTech: 6, commodity: 8, gold: 16, cash: 36 },
  { label: "2026 Q4", title: "科技最后一浪", tech: 46, hkTech: 8, commodity: 7, gold: 14, cash: 25 },
  { label: "跨年窗口", title: "主动收缩", tech: 20, hkTech: 5, commodity: 8, gold: 25, cash: 35, vol: 7 },
  { label: "2027 H1", title: "套息反转", tech: 6, hkTech: 4, commodity: 7, gold: 16, cash: 52, vol: 15 },
  { label: "救市确认后", title: "黄金主升", tech: 18, hkTech: 10, commodity: 18, gold: 38, cash: 16 },
];

const crisisFlow = [
  {
    title: "AI与科技FOMO",
    body: "高斜率上涨、估值扩张和AI基建抽水同时发生，科技从资金供给方变成资金需求方。",
    ids: ["spxPe", "mag7Capex", "aiCapexLiquidityDrain"],
  },
  {
    title: "日元暗流动性",
    body: "借日元换美元买风险资产，USD/JPY高位意味着供氧仍在但尾部风险上升。",
    ids: ["usdJpy", "bojPolicyRate", "yenCarryStress"],
  },
  {
    title: "美元缓冲变薄",
    body: "TGA抬升、RRP耗尽、准备金跌破观察线，缩表从消化闲钱进入抽取核心流动性。",
    ids: ["tga", "rrpDrawdownPct", "rrpVs2019Buffer", "reserveDrainPhase"],
  },
  {
    title: "回购踩踏确认",
    body: "SOFR-IORB、融资利差、基差交易、SRF或互换额度跳升，说明风险从缺水进入抽血。",
    ids: ["sofrIorbStress", "fundingSpreadProxy", "basisTradeStress", "srfUsage"],
  },
  {
    title: "定向放水后再定价",
    body: "美元转弱、政策托底后，恒生科技、大宗商品和黄金重新获得弹性；A股独立性决定反弹质量。",
    ids: ["dxy", "gold", "ctaConvexityNeed", "ashareIndependenceScore"],
  },
];

const assetPathSeries = [
  { name: "科技/AI", color: "#7da0d6", values: [48, 86, 54, 28, 62] },
  { name: "恒生科技", color: "#5bb7a4", values: [42, 56, 43, 27, 72] },
  { name: "大宗商品", color: "#b87945", values: [44, 54, 50, 34, 78] },
  { name: "黄金", color: "#d7ad53", values: [62, 68, 76, 54, 94] },
  { name: "美元指数", color: "#a8a296", values: [64, 61, 71, 86, 38] },
];

let state = loadState();

function loadState() {
  const raw = localStorage.getItem(STORE_KEY);
  if (!raw) {
    return cloneDefaultState();
  }
  try {
    const parsed = JSON.parse(raw);
    if (!parsed.indicators || !parsed.records) return cloneDefaultState();
    return mergeStoredState(parsed);
  } catch {
    return cloneDefaultState();
  }
}

  function mergeStoredState(stored) {
    const storedById = new Map(stored.indicators.map((indicator) => [indicator.id, indicator]));
    const indicators = defaultIndicators.map((indicator) => {
      const saved = storedById.get(indicator.id);
      if (!saved) return clone(indicator);
      const merged = { ...clone(indicator), ...saved, rule: clone(indicator.rule) };
      if ((indicator.asOf || "") > (saved.asOf || "")) {
        merged.value = indicator.value;
        merged.asOf = indicator.asOf;
        merged.source = indicator.source;
        merged.thesis = indicator.thesis;
        merged.frequency = indicator.frequency;
      }
      return merged;
    });
    const extraIndicators = stored.indicators.filter((indicator) => !defaultIndicators.some((item) => item.id === indicator.id));
    const records = Array.isArray(stored.records) ? clone(stored.records) : [];
    const existingSeedKeys = new Set(records.map((record) => `${record.indicatorId}|${record.date}|${record.value}`));
    seedRecords.forEach(([indicatorId, date, value, note]) => {
      const key = `${indicatorId}|${date}|${value}`;
      if (!existingSeedKeys.has(key)) {
        records.push({
          id: uid(),
          indicatorId,
          date,
          value,
          note,
          createdAt: new Date().toISOString(),
        });
      }
    });
    return {
      indicators: [...indicators, ...extraIndicators],
      records,
    };
  }

function cloneDefaultState() {
  return {
    indicators: clone(defaultIndicators),
    records: seedRecords.map(([indicatorId, date, value, note]) => ({
      id: uid(),
      indicatorId,
      date,
      value,
      note,
      createdAt: new Date().toISOString(),
    })),
  };
}

function clone(value) {
  if (typeof structuredClone === "function") return structuredClone(value);
  return JSON.parse(JSON.stringify(value));
}

function uid() {
  if (window.crypto?.randomUUID) return window.crypto.randomUUID();
  return `id-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function saveState() {
  localStorage.setItem(STORE_KEY, JSON.stringify(state));
}

function byId(id) {
  return state.indicators.find((item) => item.id === id);
}

function formatValue(indicator) {
  if (indicator.value === null || indicator.value === undefined || Number.isNaN(Number(indicator.value))) {
    return "未录入";
  }
  const value = Number(indicator.value);
  const decimals = Math.abs(value) < 10 ? 2 : value % 1 === 0 ? 0 : 1;
  return `${value.toFixed(decimals)} ${indicator.unit}`;
}

function isFresh(indicator) {
  if (!indicator?.asOf || indicator.value === null || indicator.value === undefined || indicator.value === "") return false;
  const ageDays = Math.floor((Math.max(Date.now(), Date.parse(`${DATA_CUTOFF}T00:00:00Z`)) - new Date(`${indicator.asOf}T00:00:00Z`).getTime()) / 86400000);
  const cadence = indicator.frequency || "每日";
  const limit = cadence.includes("季") ? 150 : cadence.includes("月") ? 60 : cadence.includes("周") ? 21 : cadence.includes("会议") || cadence.includes("事件") || cadence.includes("拍卖") ? 180 : 7;
  return Number.isFinite(ageDays) && ageDays <= limit;
}

function getStatus(indicator) {
  if (!isFresh(indicator)) return { level: "yellow", label: "数据过期/待核", score: null };
  if (indicator.value === null || indicator.value === undefined || indicator.value === "") {
    return { level: "yellow", label: "待录入", score: 1 };
  }
  const value = Number(indicator.value);
  const rule = indicator.rule;
  if (!rule || Number.isNaN(value)) return { level: "yellow", label: "待确认", score: 1 };

  let level = "green";
  if (rule.mode === "higherRisk") {
    if (value <= rule.green) level = "green";
    else if (value <= rule.yellow) level = "yellow";
    else if (value <= rule.amber) level = "amber";
    else level = "red";
  }

  if (rule.mode === "lowerRisk") {
    if (value >= rule.green) level = "green";
    else if (value >= rule.yellow) level = "yellow";
    else if (value >= rule.amber) level = "amber";
    else level = "red";
  }

  if (rule.mode === "rangeRisk") {
    if (value <= rule.lowRed || value >= rule.highRed) level = "red";
    else if (value <= rule.lowAmber || value >= rule.highAmber) level = "amber";
    else level = "green";
  }

  return { level, ...statusMeta[level] };
}

function createStatusBadge(indicator) {
  const status = getStatus(indicator);
  return `<span class="status-badge"><span class="status-dot ${status.level}"></span>${status.label}</span>`;
}

function setTrafficLight(el, level) {
  const redActive = level === "red" || level === "amber";
  const yellowActive = level === "yellow" || level === "amber";
  const greenActive = level === "green";
  el.innerHTML = `
    <span class="red ${redActive ? "active" : ""}"></span>
    <span class="yellow ${yellowActive ? "active" : ""}"></span>
    <span class="green ${greenActive ? "active" : ""}"></span>
  `;
}

function getCriticalIndicators() {
  return [
    "ust30y",
    "ust10y",
    "bankReserves",
    "reserveWeeklyChange",
    "sofrIorbStress",
    "srfUsage",
    "hySpread",
    "cccSpread",
  ]
    .map(byId)
    .filter(Boolean);
}

function getOverallStatus() {
  if (getCriticalIndicators().some((item) => !isFresh(item))) return { level: "yellow", label: "关键数据待更新", reason: "有核心指标已超出更新窗口；暂停使用综合灯号推断行情。" };
  const longEnd = Number(byId("ust30y")?.value || 0);
  const repoGap = Number(byId("sofrIorbStress")?.value || 0);
  const srf = Number(byId("srfUsage")?.value || 0);
  const hy = Number(byId("hySpread")?.value || 0);
  const ccc = Number(byId("cccSpread")?.value || 0);
  if (repoGap >= 50 || srf >= 75 || hy >= 600) return { level: "red", label: "融资事故确认", reason: "回购或信用市场已经失灵，框架切换到去杠杆与现金优先。" };
  if (repoGap >= 20 || srf >= 25 || hy >= 450) return { level: "amber", label: "信用与融资承压", reason: "压力已从长债传导到融资管道，需要显著降低杠杆。" };
  if (longEnd >= 5.5 && repoGap < 20 && srf < 25) return { level: "amber", label: "长债高压 / 弱信用恶化", reason: `30Y ${longEnd.toFixed(2)}%压制估值，CCC ${Math.round(ccc)}bp已明显走阔；SOFR-IORB ${repoGap}bp、回购代理用量仍低，尚非系统性融资事故。` };
  return { level: "yellow", label: "高利率下的盈利行情", reason: "融资管道仍顺畅，AI资产能否上行主要取决于盈利与现金流兑现。" };
}

function currentStageId() {
  if (getCriticalIndicators().some((item) => !isFresh(item))) return "stage3";
  const longEnd = Number(byId("ust30y")?.value || 0);
  const ccc = Number(byId("cccSpread")?.value || 0);
  const repoGap = Number(byId("sofrIorbStress")?.value || 0);
  const srf = Number(byId("srfUsage")?.value || 0);
  const hy = Number(byId("hySpread")?.value || 0);
  const vixDays = Number(byId("vixAbove28Days")?.value || 0);
  const nasdaq = Number(byId("nasdaqComposite")?.value || 0);
  if (vixDays >= 2 || repoGap >= 20 || srf >= 25 || hy >= 450) return "stage4";
  if (longEnd >= 5.5 || ccc >= 1100) return "stage3";
  if (nasdaq >= 26000) return "stage2";
  return "stage1";
}

function renderAll() {
  renderNavCounts();
  renderOverall();
  renderSummary();
  renderTriggers();
  renderWatchPanels();
  renderChartOptions();
  renderTrendChart();
  renderFilters();
  renderIndicatorTable();
  renderAshare();
  renderBubble();
  renderCarryReversal();
  renderEntryOptions();
  renderRecentRecords();
  renderRoadmap();
  renderPlaybookVisuals();
  renderEvents();
}

function renderNavCounts() {
  document.getElementById("recordCount").textContent = state.records.length;
}

function renderOverall() {
  const overall = getOverallStatus();
  setTrafficLight(document.getElementById("overallLight"), overall.level);
  document.getElementById("overallStatus").textContent = overall.label;
  document.getElementById("overallReason").textContent = overall.reason;
}

function renderSummary() {
  const grid = document.getElementById("summaryGrid");
  grid.innerHTML = getCriticalIndicators()
    .map((indicator) => {
      const status = getStatus(indicator);
      return `
        <article class="metric-card ${status.level}">
          <div class="metric-top">
            <h3>${indicator.name}</h3>
            <span class="status-dot ${status.level}" title="${status.label}"></span>
          </div>
          <div class="metric-value">${formatValue(indicator)}</div>
          ${renderMiniSparkline(indicator.id)}
          <p>${indicator.thesis}</p>
          <small>${indicator.asOf} · ${indicator.source}</small>
        </article>
      `;
    })
    .join("");
}

function renderMiniSparkline(indicatorId) {
  const records = getRecordsFor(indicatorId).slice(-8);
  if (records.length < 2) return `<div class="mini-sparkline empty"></div>`;
  const width = 140;
  const height = 36;
  const values = records.map((record) => Number(record.value));
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || 1;
  const points = values
    .map((value, index) => {
      const x = (index * width) / (values.length - 1);
      const y = height - 5 - ((value - min) / span) * (height - 10);
      return `${x},${y}`;
    })
    .join(" ");
  const tone = values[values.length - 1] >= values[0] ? "up" : "down";
  return `
    <svg class="mini-sparkline ${tone}" viewBox="0 0 ${width} ${height}" aria-hidden="true">
      <polyline points="${points}" fill="none" stroke="currentColor" stroke-width="2.4" vector-effect="non-scaling-stroke"></polyline>
    </svg>
  `;
}

function renderTriggers() {
  const stage = roadmap.find((item) => item.id === currentStageId());
  document.getElementById("stagePill").textContent = stage.title.split("：")[0];
  const playbookStage = document.getElementById("playbookStagePill");
  if (playbookStage) playbookStage.textContent = stage.title.split("：")[0];

  const checks = [
    {
      indicator: byId("ust30y"),
      title: "长端压力已触发",
      body: "30Y 12月9日5.31%（12月8日5.38%），加息落地后回落6bp、回到5.5%情景阈值下方，但5.3%压力区仍未脱离；5.75%是下一档危险区。",
    },
    {
      indicator: byId("sofrIorbStress"),
      title: "融资管道仍稳",
      body: "SOFR 3.91%对IORB 3.90%为+1bp，价格管道未显示现金短缺；但12月10日起IORB已跳至4.15%，加息后第一个可比SOFR读数要看12月11日。",
    },
    {
      indicator: byId("hySpread"),
      title: "信用温度",
      body: "整体HY利差12月8日为360bp（12月7日363bp为月内高点），仍明显高于9月260bp低点；若突破450bp且融资同步变贵，才升级为广泛信用压力。",
    },
    {
      indicator: byId("cccSpread"),
      title: "弱信用先行",
      body: "CCC利差12月8日1359bp，较11月26日1417bp历史极值收窄58bp，但仍远高于1100bp阶段线且继续弱于整体HY；先检查弱信用再融资，而非据此宣称系统危机已发生。",
    },
    {
      indicator: byId("ust10y"),
      title: "长债阈值",
      body: "10Y 12月9日4.92%，加息落地后反而回落9bp；5%附近压估值但不等于危机，升破5.3%并伴随美债波动、回购压力才升级。",
    },
    {
      indicator: byId("vix"),
      title: "危机未确认",
      body: "VIX 12月9日收20.73，12月3–9日区间18.46–23.26、未上穿28；当前更像估值调整而非强制去杠杆，需与信用、回购指标同步上行才构成雷曼信号。",
    },
  ];

  document.getElementById("triggerList").innerHTML = checks
    .map(({ indicator, title, body }) => {
      const status = getStatus(indicator);
      return `
        <div class="trigger-item">
          <span class="status-dot ${status.level}"></span>
          <div>
            <strong>${title}：${formatValue(indicator)}</strong>
            <p>${body}</p>
          </div>
        </div>
      `;
    })
    .join("");
}

function renderWatchPanels() {
  renderWatchGrid("fragilityGrid", [
    "ust30y",
    "ust10y",
    "hySpread",
    "cccSpread",
  ]);
  renderWatchGrid("oilPulseGrid", [
    "bankReserves",
    "reserveWeeklyChange",
    "sofrIorbStress",
    "srfUsage",
    "swapLineUsage",
  ]);
}

function renderWatchGrid(id, indicatorIds) {
  const grid = document.getElementById(id);
  if (!grid) return;
  grid.innerHTML = indicatorIds
    .map(byId)
    .filter(Boolean)
    .map((indicator) => {
      const status = getStatus(indicator);
      return `
        <article class="watch-item">
          <div class="watch-head">
            <strong>${indicator.name}</strong>
            <span class="status-dot ${status.level}" title="${status.label}"></span>
          </div>
          <div class="watch-value">${formatValue(indicator)}</div>
          <p>${indicator.thesis}</p>
          <span>${indicator.asOf} · ${indicator.source}</span>
        </article>
      `;
    })
    .join("");
}

function renderChartOptions() {
  const select = document.getElementById("chartIndicator");
  const current = select.value || "brent";
  select.innerHTML = state.indicators
    .map((item) => `<option value="${item.id}">${item.name}</option>`)
    .join("");
  select.value = byId(current) ? current : "brent";
}

function getRecordsFor(indicatorId) {
  return state.records
    .filter((record) => record.indicatorId === indicatorId)
    .sort((a, b) => a.date.localeCompare(b.date));
}

function renderTrendChart() {
  const svg = document.getElementById("trendChart");
  const indicator = byId(document.getElementById("chartIndicator").value || "brent");
  const records = getRecordsFor(indicator.id);
  const width = 900;
  const height = 260;
  const pad = 42;
  svg.innerHTML = "";

  if (!records.length) {
    svg.innerHTML = `<text x="450" y="135" text-anchor="middle" fill="#a8a296">暂无历史记录</text>`;
    return;
  }

  const values = records.map((record) => Number(record.value));
  const min = Math.min(...values);
  const max = Math.max(...values);
  const span = max - min || Math.max(1, Math.abs(max) * 0.08);
  const yMin = min - span * 0.15;
  const yMax = max + span * 0.15;
  const points = records.map((record, index) => {
    const x = records.length === 1 ? width / 2 : pad + (index * (width - pad * 2)) / (records.length - 1);
    const y = height - pad - ((Number(record.value) - yMin) / (yMax - yMin)) * (height - pad * 2);
    return { x, y, record };
  });

  const path = points.map((point) => `${point.x},${point.y}`).join(" ");
  const grid = [0, 1, 2, 3].map((tick) => {
    const y = pad + (tick * (height - pad * 2)) / 3;
    const value = yMax - (tick * (yMax - yMin)) / 3;
    return `
      <line x1="${pad}" x2="${width - pad}" y1="${y}" y2="${y}" stroke="#2f312b" />
      <text x="12" y="${y + 4}" fill="#a8a296" font-size="12">${value.toFixed(1)}</text>
    `;
  });

  svg.innerHTML = `
    <rect x="0" y="0" width="${width}" height="${height}" fill="#11120f"></rect>
    ${grid.join("")}
    <polyline points="${path}" fill="none" stroke="#d7ad53" stroke-width="3"></polyline>
    ${points
      .map(
        (point) => `
        <circle cx="${point.x}" cy="${point.y}" r="5" fill="#d7ad53"></circle>
        <text x="${point.x}" y="${height - 14}" text-anchor="middle" fill="#a8a296" font-size="12">${point.record.date.slice(5)}</text>
      `,
      )
      .join("")}
    <text x="${pad}" y="24" fill="#f1eee5" font-size="16" font-weight="700">${indicator.name}（${indicator.unit}）</text>
  `;
}

function renderFilters() {
  const categoryFilter = document.getElementById("categoryFilter");
  if (categoryFilter.options.length === 0) {
    categoryFilter.innerHTML = categories.map((category) => `<option value="${category}">${category}</option>`).join("");
  }
}

function renderIndicatorTable() {
  const query = document.getElementById("searchInput").value.trim().toLowerCase();
  const category = document.getElementById("categoryFilter").value || "全部类别";
  const statusFilter = document.getElementById("statusFilter").value || "all";

  const rows = state.indicators.filter((indicator) => {
    const status = getStatus(indicator).level;
    const text = `${indicator.name} ${indicator.category} ${indicator.source} ${indicator.thesis}`.toLowerCase();
    return (
      (category === "全部类别" || indicator.category === category) &&
      (statusFilter === "all" || status === statusFilter) &&
      (!query || text.includes(query))
    );
  });

  document.getElementById("indicatorTable").innerHTML = rows
    .map(
      (indicator) => `
      <tr>
        <td>
          <div class="indicator-name">
            <strong>${indicator.name}</strong>
            <span>${indicator.category}</span>
          </div>
        </td>
        <td>${formatValue(indicator)}</td>
        <td>${createStatusBadge(indicator)}</td>
        <td>${indicator.thesis}</td>
        <td>${indicator.source}<br><span class="muted">${indicator.frequency}</span></td>
        <td>${indicator.asOf || "未录入"}</td>
      </tr>
    `,
    )
    .join("");
}

function renderAshare() {
  const rows = ashareMonitorRows
    .map((row) => ({ ...row, indicator: byId(row.id) }))
    .filter((row) => row.indicator);
  const scored = rows.filter((row) => isFresh(row.indicator));
  const heatScore = scored.length
    ? Math.round((scored.reduce((sum, row) => sum + getStatus(row.indicator).score, 0) / (scored.length * 3)) * 100)
    : 0;
  const status =
    heatScore >= 82 ? "狂热预警" : heatScore >= 62 ? "升温偏热" : heatScore >= 42 ? "活跃观察" : "冷静区间";
  const reason =
    heatScore >= 82
      ? "多维指标进入过热区，重点观察顶背离和杠杆松动。"
      : heatScore >= 62
        ? "资金入市进行中，波动会比趋势早一步放大。"
        : heatScore >= 42
          ? "情绪活跃但尚未形成全面共振。"
          : "散户情绪尚未进入高温区。";

  document.getElementById("ashareScore").textContent = `${heatScore}`;
  document.getElementById("ashareStatus").textContent = scored.length < 3 ? "数据不足" : status;
  document.getElementById("ashareReason").textContent = scored.length < 3 ? `仅${scored.length}项指标仍在有效期，旧A股数据已退出评分；请勿将0分视为市场冷静。` : `${reason}（有效${scored.length}/${rows.length}项）`;

  document.getElementById("ashareHeatGrid").innerHTML = ashareSignalGroups
    .map((group) => {
      const groupIndicators = group.ids.map(byId).filter(Boolean);
      const hotCount = groupIndicators.filter((indicator) => ["amber", "red"].includes(getStatus(indicator).level)).length;
      return `
        <article class="ashare-card">
          <div class="ashare-card-head">
            <strong>${group.title}</strong>
            <span>${hotCount}/${groupIndicators.length}</span>
          </div>
          <p>${group.body}</p>
          <div class="ashare-mini-list">
            ${groupIndicators
              .map((indicator) => {
                const status = getStatus(indicator);
                return `
                  <div>
                    <span class="status-dot ${status.level}"></span>
                    <em>${indicator.name}</em>
                    <strong>${formatValue(indicator)}</strong>
                  </div>
                `;
              })
              .join("")}
          </div>
        </article>
      `;
    })
    .join("");

  document.getElementById("ashareMonitorTable").innerHTML = rows
    .map(({ dimension, indicator, threshold, logic }) => {
      return `
        <tr>
          <td>${dimension}</td>
          <td>
            <div class="indicator-name">
              <strong>${indicator.name}</strong>
              <span>${indicator.source}</span>
            </div>
          </td>
          <td>${formatValue(indicator)}<br><span class="muted">${indicator.asOf || "待录入"}</span></td>
          <td>${createStatusBadge(indicator)}</td>
          <td>${threshold}</td>
          <td>${logic}</td>
        </tr>
      `;
    })
    .join("");

  document.getElementById("ashareChecklist").innerHTML = ashareSignalGroups
    .map(
      (group) => `
      <div class="retail-signal-item">
        <strong>${group.title}</strong>
        <p>${group.body}</p>
      </div>
    `,
    )
    .join("");

  document.getElementById("ashareHistory").innerHTML = ashareHistory
    .map(
      (item) => `
      <div class="history-item">
        <span>${item.period}</span>
        <strong>${item.signal}</strong>
        <p>${item.after}</p>
      </div>
    `,
    )
    .join("");
}

function renderBubble() {
  const rows = coreBubbleMonitorRows
    .map((row) => ({ ...row, indicator: byId(row.id) }))
    .filter((row) => row.indicator);

  const freshRows = rows.filter((row) => isFresh(row.indicator));
  const score = freshRows.length ? Math.round((freshRows.reduce((sum, row) => sum + getStatus(row.indicator).score, 0) / freshRows.length) * 33.3) : 0;
  const redCount = freshRows.filter((row) => getStatus(row.indicator).level === "red").length;
  const amberCount = freshRows.filter((row) => getStatus(row.indicator).level === "amber").length;
  const fundingStress = ["fundingSpreadProxy", "sofrRate", "srfUsage", "swapLineUsage", "hySpread", "cloAaaSpread"].some((id) => {
    const indicator = byId(id);
    return indicator && isFresh(indicator) && ["amber", "red"].includes(getStatus(indicator).level);
  });

  let status = "长债与弱信用承压";
  let reason = "CCC与整体HY利差同步走阔，但SOFR、回购代理和央行美元互换未显示资金市场断裂。";
  if (fundingStress && redCount >= 3) {
    status = "流动性危机确认";
    reason = "估值端红灯已经传导到融资、信用或央行后门指标，需要把它视为去杠杆阶段。";
  } else if (fundingStress || amberCount >= 4) {
    status = "压力扩散";
    reason = "导火索之外，资金或信用指标开始变色，市场可能从估值回调切换到流动性抛售。";
  } else if (redCount >= 3) {
    status = "泡沫后段";
    reason = "叙事和仓位指标已明显过热，但资金市场尚未给出系统性失血确认。";
  }

  document.getElementById("bubbleScore").textContent = score;
  document.getElementById("bubbleStatus").textContent = freshRows.length < 5 ? "数据不足" : status;
  document.getElementById("bubbleReason").textContent = `${reason} 当前仅${freshRows.length}/${rows.length}项有效；过期值不计入综合分。`;

  document.getElementById("bubbleChain").innerHTML = bubbleStages
    .map((stage) => {
      const indicators = stage.ids.map(byId).filter(Boolean);
      const freshIndicators = indicators.filter(isFresh);
      const avg = freshIndicators.length
        ? freshIndicators.reduce((sum, indicator) => sum + getStatus(indicator).score, 0) / freshIndicators.length
        : 0;
      const level = avg >= 2.2 ? "red" : avg >= 1.4 ? "amber" : avg >= 0.7 ? "yellow" : "green";
      return `
        <article class="bubble-step ${level}">
          <div class="bubble-step-head">
            <strong>${stage.title}</strong>
            <span class="status-dot ${level}"></span>
          </div>
          <p>${stage.body}</p>
          <div class="bubble-mini-list">
            ${indicators
              .map(
                (indicator) => `
                  <div>
                    <span class="status-dot ${getStatus(indicator).level}"></span>
                    <em>${indicator.name}</em>
                    <strong>${formatValue(indicator)}</strong>
                  </div>
                `,
              )
              .join("")}
          </div>
        </article>
      `;
    })
    .join("");

  document.getElementById("bubbleSignalGrid").innerHTML = rows
    .slice(0, 8)
    .map(({ layer, indicator, threshold, logic }) => {
      const status = getStatus(indicator);
      return `
        <article class="bubble-card ${status.level}">
          <div class="bubble-card-head">
            <span>${layer}</span>
            ${createStatusBadge(indicator)}
          </div>
          <strong>${indicator.name}</strong>
          <div class="bubble-value">${formatValue(indicator)}</div>
          <p>${logic}</p>
          <em>${threshold}</em>
        </article>
      `;
    })
    .join("");

  document.getElementById("bubbleTable").innerHTML = rows
    .map(({ layer, indicator, threshold, logic }) => {
      return `
        <tr>
          <td>${layer}</td>
          <td>
            <div class="indicator-name">
              <strong>${indicator.name}</strong>
              <span>${indicator.source}</span>
            </div>
          </td>
          <td>${formatValue(indicator)}<br><span class="muted">${indicator.asOf || "待录入"}</span></td>
          <td>${createStatusBadge(indicator)}</td>
          <td>${threshold}</td>
          <td>${logic}</td>
        </tr>
      `;
    })
    .join("");
}

function renderCarryReversal() {
  const prob = byId("yenCarryReversalProb");
  const score = Number(prob?.value || 0);
  const status =
    score >= 70
      ? { level: "red", label: "高概率" }
      : score >= 55
        ? { level: "amber", label: "黄灯偏红" }
        : score >= 35
          ? { level: "yellow", label: "黄灯" }
          : { level: "green", label: "低概率" };

  document.getElementById("carryScore").textContent = `${Math.round(score)}`;
  document.getElementById("carryStatus").textContent = status.label;
  document.getElementById("carryReason").textContent =
    score >= 70 ? "反转确认需降风险" : score >= 55 ? "高位预警，等待速度确认" : "仍属观察期";

  document.getElementById("carryStageStrip").innerHTML = carryProbabilityBands
    .map(
      (band) => `
        <article class="carry-stage-card ${band.level} ${status.level === band.level ? "active" : ""}">
          <div>
            <span class="status-dot ${band.level}"></span>
            <strong>${band.title}</strong>
          </div>
          <em>${band.range}</em>
          <p>${band.body}</p>
        </article>
      `,
    )
    .join("");

  document.getElementById("carryLayerGrid").innerHTML = carryReversalLayers
    .map((layer) => {
      const indicators = layer.ids.map(byId).filter(Boolean);
      const avg = indicators.length ? indicators.reduce((sum, indicator) => sum + getStatus(indicator).score, 0) / indicators.length : 0;
      const level = avg >= 2.2 ? "red" : avg >= 1.4 ? "amber" : avg >= 0.7 ? "yellow" : "green";
      return `
        <article class="bubble-step ${level}">
          <div class="bubble-step-head">
            <strong>${layer.title}</strong>
            <span class="layer-weight">${layer.weight}</span>
            <span class="status-dot ${level}"></span>
          </div>
          <p>${layer.body}</p>
          <div class="bubble-mini-list">
            ${indicators
              .map(
                (indicator) => `
                  <div>
                    <span class="status-dot ${getStatus(indicator).level}"></span>
                    <em>${indicator.name}</em>
                    <strong>${formatValue(indicator)}</strong>
                  </div>
                `,
              )
              .join("")}
          </div>
        </article>
      `;
    })
    .join("");

  document.getElementById("carryTable").innerHTML = carryReversalRows
    .map((row) => ({ ...row, indicator: byId(row.id) }))
    .filter((row) => row.indicator)
    .map(({ layer, indicator, threshold, logic }) => `
      <tr>
        <td>${layer}</td>
        <td class="indicator-name"><strong>${indicator.name}</strong><span>${indicator.source}</span></td>
        <td>${formatValue(indicator)}<br><span class="muted">${indicator.asOf || "待录入"}</span></td>
        <td>${createStatusBadge(indicator)}</td>
        <td>${threshold}</td>
        <td>${logic}</td>
      </tr>
    `)
    .join("");

  document.getElementById("carryAnchors").innerHTML = carryTimeAnchors
    .map(
      (item) => `
        <article class="history-item">
          <span>${item.period}</span>
          <strong>${item.title}</strong>
          <p><b>触发：</b>${item.signal}</p>
          <p><b>传导：</b>${item.global}</p>
        </article>
      `,
    )
    .join("");
}

function renderEntryOptions() {
  const select = document.getElementById("entryIndicator");
  const current = select.value || "brent";
  select.innerHTML = state.indicators
    .map((item) => `<option value="${item.id}">${item.category} / ${item.name}</option>`)
    .join("");
  select.value = byId(current) ? current : "brent";
  document.getElementById("entryDate").value ||= new Date().toISOString().slice(0, 10);
}

function renderRecentRecords() {
  const recent = [...state.records]
    .sort((a, b) => `${b.date}${b.createdAt}`.localeCompare(`${a.date}${a.createdAt}`))
    .slice(0, 8);

  document.getElementById("recentRecords").innerHTML = recent
    .map((record) => {
      const indicator = byId(record.indicatorId);
      return `
        <div class="record-item">
          <strong>${indicator?.name || "未知指标"}：${Number(record.value).toLocaleString("zh-CN")} ${indicator?.unit || ""}</strong>
          <p>${record.date} · ${record.note || "无备注"}</p>
        </div>
      `;
    })
    .join("");
}

function renderRoadmap() {
  const active = currentStageId();
  document.getElementById("roadmap").innerHTML = roadmap
    .map(
      (stage) => `
      <article class="road-card ${stage.id === active ? "active" : ""}">
        <div>
          <p class="eyebrow">${stage.id === active ? "Current Stage" : "Scenario"}</p>
          <h3>${stage.title}</h3>
        </div>
        <div class="allocation-bars">
          ${stage.allocation
            .map(([name, low, high, type]) => {
              const colorMap = {
                tech: "#7da0d6",
                hkTech: "#5bb7a4",
                commodity: "#b87945",
                oil: "#b87945",
                gold: "#d7ad53",
                cash: "#6ca8b6",
                vol: "#b86c76",
                equity: "#8b8f7c",
              };
              const color = colorMap[type] || "#8b8f7c";
              return `
                <div class="bar-row">
                  <div class="bar-label"><span>${name}</span><strong>${low}%-${high}%</strong></div>
                  <div class="bar-track"><div class="bar-fill" style="width:${high}%; background:${color}"></div></div>
                </div>
              `;
            })
            .join("")}
        </div>
        <p><strong>触发：</strong>${stage.trigger}</p>
        <p><strong>风控：</strong>${stage.risk}</p>
      </article>
    `,
    )
    .join("");
}

function renderPlaybookVisuals() {
  renderAllocationTimeline();
  renderCrisisFlow();
  renderAssetPathChart();
}

function renderAllocationTimeline() {
  const svg = document.getElementById("allocationTimeline");
  if (!svg) return;
  const colors = {
    tech: "#7da0d6",
    hkTech: "#5bb7a4",
    commodity: "#b87945",
    gold: "#d7ad53",
    cash: "#6ca8b6",
    vol: "#b86c76",
  };
  const keys = [
    ["tech", "科技"],
    ["hkTech", "恒生科技"],
    ["commodity", "大宗"],
    ["gold", "黄金"],
    ["cash", "现金"],
    ["vol", "凸性"],
  ];
  const width = 900;
  const cardW = 156;
  const gap = 18;
  const startX = 16;
  const barY = 132;
  svg.innerHTML = `
    <rect x="0" y="0" width="${width}" height="310" fill="#10110f"></rect>
    <line x1="58" x2="842" y1="72" y2="72" stroke="#3b3d35" stroke-width="2"></line>
    ${allocationTimeline
      .map((item, index) => {
        const x = startX + index * (cardW + gap);
        let cursor = x;
        const bars = keys
          .map(([key, label]) => {
            const value = item[key] || 0;
            if (!value) return "";
            const segmentW = (value / 100) * cardW;
            const part = `<rect x="${cursor}" y="${barY}" width="${segmentW}" height="24" fill="${colors[key]}"><title>${label} ${value}%</title></rect>`;
            cursor += segmentW;
            return part;
          })
          .join("");
        return `
          <circle cx="${x + cardW / 2}" cy="72" r="9" fill="${index === allocationTimeline.length - 1 ? "#d7ad53" : "#6ca8b6"}"></circle>
          <text x="${x + cardW / 2}" y="44" text-anchor="middle" fill="#e8e2d3" font-size="16" font-weight="700">${item.label}</text>
          <text x="${x + cardW / 2}" y="103" text-anchor="middle" fill="#a8a296" font-size="13">${item.title}</text>
          <rect x="${x}" y="124" width="${cardW}" height="40" fill="#151712" stroke="#303328"></rect>
          ${bars}
          <text x="${x}" y="196" fill="#7da0d6" font-size="12">科技 ${item.tech || 0}%</text>
          <text x="${x}" y="218" fill="#5bb7a4" font-size="12">恒科 ${item.hkTech || 0}%</text>
          <text x="${x}" y="240" fill="#b87945" font-size="12">大宗 ${item.commodity || 0}%</text>
          <text x="${x + 96}" y="196" fill="#d7ad53" font-size="12">黄金 ${item.gold || 0}%</text>
          <text x="${x + 96}" y="218" fill="#6ca8b6" font-size="12">现金 ${item.cash || 0}%</text>
          <text x="${x + 96}" y="240" fill="#b86c76" font-size="12">凸性 ${item.vol || 0}%</text>
        `;
      })
      .join("")}
  `;
}

function renderCrisisFlow() {
  const root = document.getElementById("crisisFlow");
  if (!root) return;
  root.innerHTML = crisisFlow
    .map((step, index) => {
      const statuses = step.ids.map(byId).filter(Boolean).map(getStatus);
      const score = statuses.length ? statuses.reduce((sum, item) => sum + item.score, 0) / statuses.length : 1;
      const level = score >= 2.35 ? "red" : score >= 1.45 ? "amber" : score >= 0.7 ? "yellow" : "green";
      return `
        <article class="flow-step">
          <div class="flow-index ${level}">${String(index + 1).padStart(2, "0")}</div>
          <div>
            <strong>${step.title}</strong>
            <p>${step.body}</p>
            <div class="flow-tags">
              ${step.ids
                .map((id) => {
                  const indicator = byId(id);
                  if (!indicator) return "";
                  return `<span><i class="status-dot ${getStatus(indicator).level}"></i>${indicator.name}</span>`;
                })
                .join("")}
            </div>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderAssetPathChart() {
  const svg = document.getElementById("assetPathChart");
  if (!svg) return;
  const width = 980;
  const height = 330;
  const padX = 62;
  const padY = 42;
  const labels = ["科技筑底", "最后一浪", "主动收缩", "套息反转", "救市后"];
  const xFor = (index) => padX + (index * (width - padX * 2)) / (labels.length - 1);
  const yFor = (value) => height - padY - ((value - 20) / 75) * (height - padY * 2);
  const grid = [20, 40, 60, 80].map((value) => {
    const y = yFor(value);
    return `<line x1="${padX}" x2="${width - padX}" y1="${y}" y2="${y}" stroke="#2f312b"></line><text x="18" y="${y + 4}" fill="#8f8b82" font-size="12">${value}</text>`;
  });
  const paths = assetPathSeries
    .map((series) => {
      const points = series.values.map((value, index) => `${xFor(index)},${yFor(value)}`).join(" ");
      const dots = series.values
        .map((value, index) => `<circle cx="${xFor(index)}" cy="${yFor(value)}" r="4" fill="${series.color}"></circle>`)
        .join("");
      return `<polyline points="${points}" fill="none" stroke="${series.color}" stroke-width="3"></polyline>${dots}`;
    })
    .join("");
  const legend = assetPathSeries
    .map((series, index) => {
      const x = 70 + index * 172;
      return `<circle cx="${x}" cy="294" r="5" fill="${series.color}"></circle><text x="${x + 10}" y="298" fill="#d8d2c4" font-size="13">${series.name}</text>`;
    })
    .join("");
  svg.innerHTML = `
    <rect x="0" y="0" width="${width}" height="${height}" fill="#10110f"></rect>
    ${grid.join("")}
    ${labels.map((label, index) => `<text x="${xFor(index)}" y="28" text-anchor="middle" fill="#a8a296" font-size="13">${label}</text>`).join("")}
    ${labels.map((_, index) => `<line x1="${xFor(index)}" x2="${xFor(index)}" y1="${padY}" y2="${height - padY}" stroke="#25271f"></line>`).join("")}
    ${paths}
    ${legend}
  `;
}

function renderEvents() {
  document.getElementById("eventGrid").innerHTML = events
    .map(
      (event) => `
      <article class="event-item">
        <span>${event.cadence}</span>
        <strong>${event.title}</strong>
        <p>${event.body}</p>
      </article>
    `,
    )
    .join("");
}

function saveRecord(event) {
  event.preventDefault();
  const indicatorId = document.getElementById("entryIndicator").value;
  const value = Number(document.getElementById("entryValue").value);
  const date = document.getElementById("entryDate").value;
  const note = document.getElementById("entryNote").value.trim();
  const indicator = byId(indicatorId);
  if (!indicator || Number.isNaN(value) || !date) return;

  state.records.push({
    id: uid(),
    indicatorId,
    value,
    date,
    note,
    createdAt: new Date().toISOString(),
  });

  indicator.value = value;
  indicator.asOf = date;
  saveState();
  document.getElementById("entryValue").value = "";
  document.getElementById("entryNote").value = "";
  renderAll();
}

function exportJson() {
  downloadFile(
    `macro-watch-${new Date().toISOString().slice(0, 10)}.json`,
    JSON.stringify(state, null, 2),
    "application/json",
  );
}

function exportCsv() {
  const rows = [["date", "indicator", "category", "value", "unit", "status", "note", "source"]];
  state.records
    .slice()
    .sort((a, b) => a.date.localeCompare(b.date))
    .forEach((record) => {
      const indicator = byId(record.indicatorId);
      if (!indicator) return;
      rows.push([
        record.date,
        indicator.name,
        indicator.category,
        record.value,
        indicator.unit,
        getStatus(indicator).label,
        record.note || "",
        indicator.source,
      ]);
    });
  const csv = rows.map((row) => row.map(csvCell).join(",")).join("\n");
  downloadFile(`macro-watch-${new Date().toISOString().slice(0, 10)}.csv`, `\ufeff${csv}`, "text/csv;charset=utf-8");
}

function csvCell(value) {
  return `"${String(value).replaceAll('"', '""')}"`;
}

function downloadFile(filename, content, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function importJson(file) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(String(reader.result));
      if (!Array.isArray(parsed.indicators) || !Array.isArray(parsed.records)) {
        throw new Error("Invalid file");
      }
      state = parsed;
      saveState();
      renderAll();
    } catch {
      alert("导入失败：文件结构不正确。");
    }
  };
  reader.readAsText(file);
}

function resetDemo() {
  if (!confirm("恢复示例数据会覆盖当前本地记录，确认继续？")) return;
  state = cloneDefaultState();
  saveState();
  renderAll();
}

function wireEvents() {
  document.querySelectorAll(".nav-item").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll(".nav-item").forEach((item) => item.classList.remove("active"));
      document.querySelectorAll(".view").forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      document.getElementById(button.dataset.view).classList.add("active");
    });
  });

  document.getElementById("chartIndicator").addEventListener("change", renderTrendChart);
  document.getElementById("searchInput").addEventListener("input", renderIndicatorTable);
  document.getElementById("categoryFilter").addEventListener("change", renderIndicatorTable);
  document.getElementById("statusFilter").addEventListener("change", renderIndicatorTable);
  document.getElementById("entryForm").addEventListener("submit", saveRecord);
  document.getElementById("exportJsonBtn").addEventListener("click", exportJson);
  document.getElementById("exportCsvBtn").addEventListener("click", exportCsv);
  document.getElementById("importFile").addEventListener("change", (event) => importJson(event.target.files[0]));
  document.getElementById("resetDemoBtn").addEventListener("click", resetDemo);
}

wireEvents();
saveState();
renderAll();
