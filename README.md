# Macro Watch Dashboard

一个用于持续跟踪能源、通胀、利率、AI资本开支、泡沫破裂前瞻指标、日元套息、美元流动性、黄金避险信号与A股散户情绪的静态网页。

线上地址：
https://ares2010115152-sys.github.io/macro-watch-dashboard/

## 使用方式

直接打开 `index.html` 或访问 GitHub Pages 即可使用。网页会把录入数据保存在浏览器 `localStorage`，并支持导出 JSON / CSV。

## 维护说明

- 页面**不读取** `data/*.json`：默认指标硬编码在 `app.js` 的 `defaultIndicators`，数据截止日由 `DATA_CUTOFF` 控制，用户手工录入的数据存在 `localStorage`。`data/` 下的文件只是历史归档快照，改它们不会更新页面。
- 刷新数据的落点：`app.js`（指标值 / `asOf` / `source` / `thesis`、`seedRecords` 历史观测、`DATA_CUTOFF`）、`index.html`、`yen-carry-module.js`、`tech-cycle-module.js` 中写死的日期与结论，以及本文件。
- 纯静态站，无构建步骤；GitHub Pages 由 `main` 分支根目录托管（含 `.nojekyll`），push 到 main 即上线。
- 超过有效窗口的历史观测会被标为“数据过期/待核”并退出综合评分，因此低频指标保留旧 `asOf` 即可，不要为了“看起来新”而改观测日。本次仍保留旧值的低频/主观项：A股开户与两融余额（11月13日全市场完整值未发布）、PPI能源分项、CLO利差、私人信贷、AI资本开支预估、日债曲线与寿险/GPIF等主观评分。

## 当前数据快照

核心数据于 2026-11-27 核验，各指标显示自己的实际观测日。11月26日为感恩节、美债休市，11月27日为半日市（美东13:00提前收盘）；财政部官方曲线为11月27日，FRED信用利差最新可得为11月26日（11月27日发布）、SOFR为11月25日（11月27日发布），H.4.1仍为11月12日发布的11月11日周三余额。10月CPI因2025年10月政府停摆缺失基数而不公布同比，最新同比仍为9月数据；10月核心PCE同比3.3%为2023年11月以来最高。

- 11月27日（美国财政部官方曲线）：10年/30年国债收益率4.931%/5.323%（当日+9.74bp/+7.55bp），10年期TIPS实际收益率2.79%；长端仍在压力区，股票反弹与收益率上行并存。
- 11月26日（FRED / ICE BofA，11月27日发布）：整体HY OAS 372bp（1年99%分位）、CCC及以下1417bp（2023年10月有记录以来最高分位）；11月25日SOFR 3.95%，与IORB基本持平，回购市场未显示现金短缺。
- 11月11日（H.4.1周三余额）：银行准备金2.970万亿美元、TGA 9121亿美元、RRP others约1.52亿美元；repo agreements others约500万美元仅作SRF代理，不等于逐笔SRF；外国官方托管可交易美债2.524万亿美元。
- 11月27日市场：布伦特1月合约95.44美元（−1.17%，前一日曾因胡塞袭击沙特炼油厂冲高至96.57）、WTI 1月合约83.08美元、纳指24,129.50点（全周+6.68%）、伦敦现货黄金约3653.5美元、VIX 23.81（前收26.80）、美元指数103.78（11月28日亚市104.04）；USD/JPY约157.8、10Y JGB约2.82%（后两项为参考值，需以官方收盘复核）；沪深北三市成交2.02万亿元，放量约6900亿元。
- 10月数据：CPI环比0.4%、核心环比0.3%双双超预期（同比因基数缺失未公布）；PPI同比6.5%、为2022年11月以来最大；非农新增16.5万人、失业率4.1%，9月上修至6.0万；台积电10月营收同比59.7%、创单月新高。

超过有效窗口的历史观测标为“数据过期/待核”，不参与综合评分；情景权重是研究判断，并非统计概率。本次只刷新客观观测值，主观评分与三档情景权重（15% / 45% / 40%）沿用10月13日判断，待复核。

## 泡沫预警

`泡沫预警` 标签页从单纯AI估值泡沫，扩展为四层链条：

1. 导火索：SpaceX巨型IPO、DeepSeek价格战、AI资本开支与美股估值。
2. 日元扳机：BOJ政策利率、USD/JPY、10Y JGB、日元套息平仓压力、外国官方托管美债。
3. 美元流动性：TGA、ON RRP、银行准备金、SOFR、金融CP-EFFR、SRF、央行美元互换。
4. 跨市场传染：VIX、MOVE、高收益债OAS、CLO利差、私人信贷赎回、COMEX铜仓位、CTA/长波动防守需求。

当前判断：11月27日出现典型的股债背离——A股国常会午间定调引发放量反弹（创业板指+11.61%、科创50+15.07%），美股在11/23黄仁勋全票复职（当日NVDA+31.48%）后AI交易修复（纳指全周+6.68%），但同期10Y/30Y美债升至4.931%/5.323%、CCC利差1417bp处历史最高分位、12月加息定价99%+。这说明反弹是政策脉冲与超跌修复，不是景气重启或融资压力缓解。SOFR 3.95%与IORB基本持平、回购代理用量极低，尚无雷曼式美元融资事故。宏观的“弱信用先恶化、长端高压”判断不变，且本周数据反而强化该结论。股价顶部基准情景仍为2027 Q2-Q3，提前至2026 Q4—2027 Q1的主观权重维持40%（沿用10月判断，本次未调整）。下一个关键验证点是12月8–9日FOMC、12月3日黄仁勋参议院听证，以及云厂商Q4电话会给出的2027资本开支与自由现金流。

- 口径说明：布伦特95.44为1月期货结算价（新华社/路透），不同于现货/连续报价口径；11月27日为感恩节后半日市，部分收盘价代表性弱于常规交易日。涨停家数在426–439之间存在统计口径差异。所有研报与媒体转述均为非一手来源、需核实原文。

全量快照文件：`data/snapshot-2026-06-30.json`（历史归档，不参与页面渲染）

上一版A股专项文件：`data/a-share-retail-sentiment-2026-06-03.json`

## 配置方案

`配置方案` 标签页为四阶段路径：

1. 先区分盈利硬扛和估值扩张：30年国债持续高于5.5%时，不把指数反弹自动解读为新一轮宽松牛市。
2. 弱信用与财报反应联判：CCC继续走阔、强财报股价不涨时主动收缩高杠杆和纯叙事持仓。
3. 流动性危机触发后防共振下跌：相关性趋近1时，黄金和大宗也可能先被卖出换现金，优先现金、短债、CTA和长波动。
4. 定向放水后做反弹与黄金主升：美元指数转弱、政策工具托底后，恒生科技、大宗商品和黄金重新进入弹性窗口。

## 主要来源

- 美国财政部11月名义与实际收益率曲线：https://home.treasury.gov/resource-center/data-chart-center/interest-rates/TextView?field_tdr_date_value_month=202611&type=daily_treasury_yield_curve
- Federal Reserve H.4.1（11月12日发布）：https://www.federalreserve.gov/releases/h41/current/
- 纽约联储SOFR：https://www.newyorkfed.org/markets/reference-rates/sofr
- FRED / ICE BofA HY与CCC OAS：https://fred.stlouisfed.org/series/BAMLH0A0HYM2 、 https://fred.stlouisfed.org/series/BAMLH0A3HYC
- BLS 9月CPI（10月14日发布）：https://www.bls.gov/news.release/archives/cpi_10142026.htm ；10月CPI（11月10日发布）：新华财经 https://m.cnfin.com/yw-lb//zixun/20261110/4493754_1.html ；10月PPI（11月13日发布）：https://www.bls.gov/news.release/ppi.nr0.htm
- BLS 10月就业报告（11月6日发布）：https://www.cnfin.com/hg-lb/detail/20261107/4492408_1.html
- EIA 11月6日当周石油库存：https://nenghua.mysteel.com/a/26111311/CFDAA0A52B777AD9.html
- 市场收盘与波动率（11月13日）：国际金融报《国际金融要情》 http://mp.weixin.qq.com/s?__biz=MjM5Nzc1NTQ4MA==&mid=2653430540&idx=1&sn=befb4ac8fcbe52f6771eead86bb3cc4 、 Cboe VIX https://vixchart.com/ 、 ICE BofA MOVE https://streetstats.finance/markets/volatility
- 日元与日债（11月13日）：https://investinglive.com/news/investinglive-asia-pacific-market-news-fed-hike-bets-ripple-through-asia/
- 日本央行9月决议：https://www.boj.or.jp/en/mopo/mpmdeci/mpr_2026/k260918a.pdf
- 台积电10月营收报告（SEC 6-K）：https://www.sec.gov/Archives/edgar/data/1046179/000104617926000796/tsm-revenue20261110.htm
- 美光FY26 Q4财报（历史对照）：https://investors.micron.com/news/press-release/2026/Micron-Technology-Inc--Reports-Record-Fiscal-Fourth-Quarter-and-Full-Year-2026-Results/

## 提醒

这是研究监控台，不是自动行情终端。交易前请用行情终端或官方数据源刷新最新价格、库存、利差、汇率与成交数据。
