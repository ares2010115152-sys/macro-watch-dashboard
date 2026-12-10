(function () {
  const sectors = [
    {
      id: "optics",
      name: "光模块",
      icon: "OPT",
      phase: "实际值再加速，前瞻高位放缓",
      phaseClass: "amber",
      earningsPeak: "FY27Q1E或接近平台峰值",
      priceWindow: "2026 Q2-Q4",
      probability: 52,
      confidence: "中",
      series: {
        labels: ["FY26Q2", "FY26Q3", "FY26Q4", "FY27Q1E"],
        values: [24.7, 21.5, 24.9, 23.8],
        actualCount: 3,
        source: "Lumentum公司收入；FY27Q1E为指引中值",
      },
      thesis: "最新实际收入环比从21.5%重新加速至约24.9%，说明光模块最快增长并没有在上一季确认结束；下一季指引中值隐含约23.8%，只是高位轻微放缓。真正拐点仍要等指引明显下修、1.6T放量不再带动毛利率，或强财报后股价失去反应。",
      confirm: ["强财报后不再创新高", "1.6T放量但毛利率下滑", "2027盈利预测停止上修"],
    },
    {
      id: "memory",
      name: "存储 / HBM",
      icon: "HBM",
      phase: "高位增速回落，景气未结束",
      phaseClass: "amber",
      earningsPeak: "最快环比增速暂在FY26 Q2-Q3",
      priceWindow: "2026 Q3-Q4",
      probability: 68,
      confidence: "中高",
      series: {
        labels: ["FY26Q2", "FY26Q3", "FY26Q4"],
        values: [74.9, 73.8, 30.8],
        actualCount: 3,
        source: "Micron 2026-09-30财报；Q4收入542.3亿美元，较Q3的414.6亿美元增长30.8%",
      },
      thesis: "美光FY26 Q4实际收入环比增长约30.8%，高于旧版按指引推算的20.6%。最快环比增速暂在Q2-Q3，但Q4仍极强；HBM供应紧张及2027年产品结构升级使景气终点尚不能由一季斜率判定。",
      confirm: ["HBM交付周期缩短", "DRAM涨价速度放缓", "新增产能指引明显上调"],
    },
    {
      id: "pcb",
      name: "高阶 PCB",
      icon: "PCB",
      phase: "中期高增延续、短期估值压缩",
      phaseClass: "yellow",
      earningsPeak: "2027-2028仍高增，峰值未确认",
      priceWindow: "2026年7月估值压缩；2027H2供需为下一窗口",
      probability: 45,
      confidence: "中高",
      series: {
        labels: ["25Q4", "26Q1", "26Q2", "26Q3"],
        values: [8.2, 14.4, 20.3, 27.6],
        actualCount: 4,
        source: "沪电股份(002463)单季营收环比，2026三季报10月27日披露；四个季度均为已披露值，无模型估算",
      },
      outlook: {
        title: "中期展望 · 外资券商口径（2026-08 至 2026-11）",
        rows: [
          { label: "AI服务器PCB 2027E（仅AI服务器）", value: "+177%", note: "375亿美元；高盛2026-08-05上调38%，11-09纪要重申至380亿" },
          { label: "AI服务器PCB 2028E（仅AI服务器）", value: "+124%", note: "840亿美元，2026-2028 CAGR 148%；AI CCL同期CAGR 161%" },
          { label: "全球PCB 2027E / 2028E（全行业）", value: "+27% / +31%", note: "840亿 / 1100亿美元；摩根士丹利，2025-2030 CAGR 18%" },
          { label: "AI PCB 2027E / 2028E（含交换机/光模块）", value: "+108% / +64%", note: "250亿 / 410亿美元；Jefferies 2026-09" },
        ],
        caveat: "以上为卖方预测、非一手来源，需核实原文。注意两个840亿美元分属不同口径：高盛指2028年仅AI服务器PCB，大摩指2027年全球PCB全行业，不可混用。Prismark全行业2027/2028为+11.8%/+9.0%，高增集中在AI高阶细分（18层以上多层板2025-2030 CAGR 30.3%）。分歧不在2027年需求，而在2027H2起有效供给释放、2028年利润率与云厂商capex二阶导。",
      },
      thesis: "校正后的结论是：股价回调属于估值与筹码消化，不是景气见顶。已披露端，沪电股份单季营收环比8.2%→14.4%→20.3%→27.6%，26Q3营收95.36亿元（同比+90.02%）、归母净利26.99亿元（同比+160.77%）均创单季新高；国金证券口径PCB板块26Q3营收环比+41.27%、归母净利环比+75.56%。中期端，外资对2027/2028仍给三位数或高双位数增长（见上表），高盛报告标题即为“三位数增长延续至2028E”。7月1日至11月11日板块跌48.57%、龙头回撤40%-60%，但10-11月花旗、美银、瑞银、大摩普遍维持盈利预测、只下调目标PE倍数（大摩11月11日上修金像电2027年EPS却下调目标价），性质是压缩估值而非改判产业趋势。真正的顶部验证应后移到2027H2供需拐点与季度毛利率，而非用2026年股价倒推业绩顶。",
      confirm: ["2027H2织机/电子布交付落地、供需缺口转为宽松", "云厂商2028资本开支增速继续下修", "季度毛利率先于营收见顶，或外资首次下修TAM"],
    },
    {
      id: "chips",
      name: "AI芯片 / ASIC",
      icon: "GPU",
      phase: "ASIC再加速，GPU斜率放缓",
      phaseClass: "green",
      earningsPeak: "2027 Q1-Q2仍未确认",
      priceWindow: "2026 Q4-2027 Q2",
      probability: 46,
      confidence: "中高",
      series: { labels: ["NV FY27Q1", "NV FY27Q2", "NV FY27Q3E", "AVGO FY26Q3", "AVGO FY26Q4"], values: [20.0, 17.9, 12.2, 54.0, 48.9], actualCount: 5, source: "NVIDIA总收入；Broadcom AI半导体收入。AVGO FY26Q4为12月9日盘后已披露实际值，E为公司指引中值" },
      thesis: "博通FY26Q4（12月9日盘后）实际AI半导体收入223亿美元、同比+245%，环比约+48.9%，高于旧版按指引推算的29.9%，且XPU占AI收入约75%；FY27Q1指引AI半导体260亿、营收约387亿。英伟达Q3指引中值仍隐含约12.2%。这组数据再次否定“AI硬件景气已坍塌”，但GPU斜率温和放缓、ASIC强加速，板块内部继续分化。注意英伟达12月9日补交10-Q并披露ICFR重大缺陷，公司已不再依赖此前管理层内控评估结论与普华永道审计意见——这是治理而非景气问题，但会放大估值折价。",
      confirm: ["CSP资本开支停止上修", "AI芯片交付周期缩短", "龙头指引首次低于市场上沿"],
    },
    {
      id: "domestic-compute",
      name: "国产算力链",
      icon: "CN-AI",
      phase: "订单兑现期",
      phaseClass: "green",
      earningsPeak: "2026 Q4-2027 Q1",
      priceWindow: "2026 Q4-2027 Q1",
      probability: 56,
      confidence: "中低",
      series: { labels: ["26Q1", "26Q2E", "26Q3E", "26Q4E", "27Q1E"], values: [9, 16, 25, 31, 19], actualCount: 1, source: "招标、供给与交付节奏模型" },
      thesis: "国产AI芯片、服务器、液冷和高速连接的收入确认取决于芯片供给、运营商及政企招标和整机交付，政策驱动更强、季度波动也更大，整体较海外光模块与PCB晚一拍。",
      confirm: ["招标金额增长但交付率下降", "国产芯片供给不再构成瓶颈", "服务器收入增长但回款明显变慢"],
    },
    {
      id: "equipment",
      name: "半导体设备",
      icon: "WFE",
      phase: "后周期扩张",
      phaseClass: "green",
      earningsPeak: "2026 Q4-2027 Q1",
      priceWindow: "2026 Q4-2027 Q1",
      probability: 54,
      confidence: "中低",
      series: { labels: ["26Q1", "26Q2", "26Q3E", "26Q4E", "27Q1E"], values: [8, 13, 18, 21, 12], actualCount: 2, source: "WFE与公司指引模型" },
      thesis: "晶圆厂资本开支和先进封装扩产向设备收入传导最晚；基本面可能最后见顶，但高估值会让股价提前于订单拐点反应。",
      confirm: ["在手订单增速转负", "客户资本开支转向维护", "订单仍强但设备股跌破财报缺口"],
    },
  ];

  const restartWindows = [
    { window: "盈利硬扛", probability: 40, note: "12月博通AI半导体+245%、台积电11月营收+63.5%显示订单与现金流仍在上修，强财报仍有买盘" },
    { window: "长端压顶", probability: 45, note: "30Y 5.31%已回到5.5%阈值下方，但CCC 1359bp仍高，行情收缩到现金流最强的硬件龙头" },
    { window: "融资事故", probability: 15, note: "SOFR-IORB持续升破20bp、或H.4.1回购代理用量（12月2日周均211亿）持续放大，才升级为去杠杆" },
  ];

  const peakWindows = [
    { window: "2026 Q4-2027 Q1", probability: 25, note: "12月云厂商Q3指引未降、博通与台积电数据再超预期，提前见顶的证据减弱，权重由40%下调" },
    { window: "2027年Q2-Q3", probability: 45, note: "基准情景：融资管道仍稳，股价领先资本开支和盈利斜率一至两个季度见顶；与中金产业时钟转入拼回报的时点吻合" },
    { window: "2027年Q4以后", probability: 30, note: "德银19次周期类比指向2028年5月前后；若30Y回到5.2%下方且AI现金流追上资本开支，尾部情景权重由15%上调" },
  ];

  const analogs = [
    { cycle: "2000互联网", first: "首轮急跌约35%", restart: "约2个月后反弹约41%-43%", top: "反弹未创新高，随后继续长期下行", lesson: "只有价格反弹、盈利预期继续下修时，是熊市陷阱" },
    { cycle: "2021半导体", first: "首次见顶后回撤约23%", restart: "约3个月后由缺芯与业绩兑现推动", top: "约5个月后形成第二高点", lesson: "高景气延续可产生M顶，但第二浪宽度通常收窄" },
    { cycle: "2021-22光伏", first: "首次见顶后最大回撤约26%", restart: "2022年4月重启", top: "2022年8月再创新高后见顶", lesson: "技术升级与需求上修能推新高，产能过剩决定最终顶部" },
    { cycle: "德银19次GPT类周期（2026-12-02）", first: "样本平均跨度5.42年", restart: "五项预警已触发三项", top: "按均值推算约2028年5月", lesson: "技术扩散周期的股票顶部平均落在第5.42年；单一样本不代表本轮必然复制，但说明技术周期本身尚未到典型终点" },
  ];

  // 双时钟框架：德银"股票时钟"与中金"产业时钟"（2026-12-10 新增）
  const dualClock = {
    stockClock: {
      source: "德意志银行 2026-12-02 报告：AI 产业周期与历史上19次GPT类技术周期的类比",
      samples: 19,
      avgCycleYears: 5.42,
      impliedNextTop: "2028-05-01",
      warningsTriggered: 3,
      warningsTotal: 5,
      note: "德银把本轮AI与历史上19次通用技术扩散周期类比：平均跨度5.42年，按此推算下一轮股票顶部落在2028年5月前后。五项预警已触发三项——这是'技术还年轻'的量化依据，但'交易已见老'的部分由中金时钟承担。",
      caveat: "该规律为历史类比推算、非一手统计承诺；样本仅19次，且每个周期的货币与监管环境不可复制，需以原文核实。",
    },
    industryClock: {
      source: "中金公司 2026-11-23「周期两段论」：AI 产业周期从拼规模转向拼效率拼回报",
      stage1: "拼规模：资本开支驱动、收入增速优先、ROIC被资本开支稀释",
      stage2: "拼效率拼回报：边际ROIC与自由现金流成为定价锚",
      marginalRoic: 6,
      wacc: 10,
      note: "中金两段论指出产业时钟已从第一段（拼规模）进入第二段（拼效率拼回报）：边际ROIC约6%已低于WACC约10%，意味着新增一美元资本开支在毁灭而非创造价值。产业时钟不决定股价哪天见顶，但决定见顶之后是估值压缩还是盈利塌陷。",
      caveat: "边际ROIC/WACC为研报口径、非公司披露值，需以中金原文核实；不同机构对AI资本开支的资本化与折旧假设差异很大。",
    },
    tension: "两个时钟的张力：德银说'技术周期还年轻、顶部在2028'，中金说'产业已从拼规模转入拼回报'。二者并不矛盾——股票时钟衡量估值扩张还能持续多久，产业时钟衡量扩张的质量是否还值得给高估值。12月的实际数据（博通FY26Q4 AI半导体+245%、台积电11月营收+63.5%）支持德银的'技术还年轻'，而云厂商指引未降但回报率未改善支持中金的'拼回报'。",
  };


  function spark(series) {
    const { values, labels, actualCount, source } = series;
    const max = Math.max(...values);
    return `<div class="tech-series-meta"><span>季度收入环比</span><span>实线=已披露 · 虚线=指引/模型</span></div>
    <div class="tech-spark" aria-label="季度收入环比增速，区分已披露与预测">${values.map((value, index) => `
      <div class="tech-spark-col ${index >= actualCount ? "is-estimate" : "is-actual"}">
        <span style="height:${Math.max(8, Math.round((value / max) * 78))}px"></span>
        <b>${value}%</b>
        <em>${labels[index]}</em>
      </div>`).join("")}
    </div><div class="tech-series-source">${source}</div>`;
  }

  function outlookBlock(sector) {
    if (!sector.outlook) return "";
    const { title, rows, caveat } = sector.outlook;
    return `<div class="tech-outlook"><strong>${title}</strong>${rows.map((row) => `
      <div class="tech-outlook-row"><span>${row.label}</span><b>${row.value}</b><small>${row.note}</small></div>`).join("")}
      <p>${caveat}</p></div>`;
  }

  function addStyles() {
    if (document.getElementById("techCycleStyles")) return;
    const style = document.createElement("style");
    style.id = "techCycleStyles";
    style.textContent = `
      .tech-hero{position:relative;min-height:390px;border:1px solid var(--line);overflow:hidden;background:#0b0d0c;margin-bottom:16px}
      .tech-hero img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:.58;filter:saturate(.84) contrast(1.05)}
      .tech-hero:after{content:"";position:absolute;inset:0;background:linear-gradient(90deg,rgba(9,11,9,.96) 0%,rgba(9,11,9,.78) 42%,rgba(9,11,9,.12) 100%),linear-gradient(0deg,rgba(9,11,9,.68),transparent 55%)}
      .tech-hero-copy{position:relative;z-index:1;max-width:690px;padding:44px 38px;display:grid;gap:14px}
      .tech-hero-copy h3{font-size:30px;line-height:1.3}.tech-hero-copy p{color:var(--soft);line-height:1.8}
      .tech-hero-kpis{display:flex;flex-wrap:wrap;gap:9px;margin-top:8px}.tech-hero-kpis span{border:1px solid rgba(215,173,83,.34);background:rgba(12,14,12,.72);padding:8px 10px;color:var(--soft);font-size:12px}
      .tech-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;margin-bottom:16px}
      .tech-card{border:1px solid var(--line);background:linear-gradient(180deg,rgba(255,255,255,.028),transparent 110px),var(--surface);padding:18px;display:grid;gap:15px}
      .tech-card-head{display:flex;gap:12px;align-items:center}.tech-chip{width:46px;height:46px;display:grid;place-items:center;border:1px solid rgba(108,168,182,.34);background:rgba(108,168,182,.08);color:var(--blue);font-size:11px;font-weight:900}
      .tech-card-head div:nth-child(2){flex:1}.tech-card-head strong{display:block}.tech-card-head small{color:var(--muted)}
      .tech-prob{font-size:28px;color:var(--gold);font-weight:900}.tech-prob small{font-size:11px;color:var(--muted);font-weight:600}
      .tech-window{display:grid;grid-template-columns:1fr 1fr;gap:10px}.tech-window div{border:1px solid rgba(232,226,211,.1);background:#11130f;padding:11px}.tech-window span{display:block;color:var(--muted);font-size:11px;margin-bottom:5px}.tech-window b{font-size:13px}
      .tech-card p{font-size:13px;color:var(--soft);line-height:1.72}
      .tech-spark{height:118px;display:flex;gap:8px;align-items:end;border-bottom:1px solid var(--line);padding:4px 5px 0;background:linear-gradient(180deg,transparent,rgba(108,168,182,.025))}
      .tech-spark-col{flex:1;height:112px;display:flex;flex-direction:column;justify-content:end;align-items:center;gap:3px}.tech-spark-col span{width:min(34px,72%);background:linear-gradient(180deg,var(--gold),rgba(108,168,182,.56));border:1px solid rgba(255,255,255,.08)}.tech-spark-col b{font-size:10px}.tech-spark-col em{font-size:10px;color:var(--muted);font-style:normal}
      .tech-spark-col.is-estimate span{background:transparent;border:1px dashed var(--gold)}.tech-series-meta{display:flex;justify-content:space-between;gap:10px;color:var(--muted);font-size:10px}.tech-series-source{margin-top:-10px;color:var(--muted);font-size:10px}
      .tech-checks{display:grid;gap:7px}.tech-checks div{display:grid;grid-template-columns:12px 1fr;gap:8px;color:var(--muted);font-size:12px}.tech-checks i{width:8px;height:8px;border-radius:50%;background:var(--yellow);margin-top:4px}
      .tech-outlook{border:1px solid rgba(108,168,182,.3);background:rgba(108,168,182,.05);padding:12px;display:grid;gap:8px}
      .tech-outlook>strong{font-size:11px;color:var(--blue);letter-spacing:.02em}
      .tech-outlook-row{display:grid;grid-template-columns:1fr auto;gap:3px 10px;font-size:11px;color:var(--soft);line-height:1.45}
      .tech-outlook-row b{color:var(--gold);white-space:nowrap}
      .tech-outlook-row small{grid-column:1/-1;color:var(--muted);font-size:10px;line-height:1.5}
      .tech-outlook p{font-size:10px;color:var(--muted);line-height:1.6;margin:2px 0 0;padding-top:8px;border-top:1px solid rgba(232,226,211,.09)}
      .tech-matrix{overflow:auto;border:1px solid var(--line);background:#11130f}.tech-matrix table{min-width:940px;width:100%;border-collapse:collapse}.tech-matrix th,.tech-matrix td{padding:13px;border-bottom:1px solid rgba(232,226,211,.08);text-align:left}.tech-matrix th{color:var(--muted);font-size:11px}.tech-matrix td{font-size:12px;color:var(--soft)}
      .tech-method{margin-top:14px;border:1px solid rgba(215,173,83,.3);background:rgba(215,173,83,.06);padding:15px;color:var(--soft);font-size:13px;line-height:1.72}
      .cycle-callout{border:1px solid rgba(215,173,83,.34);background:linear-gradient(135deg,rgba(215,173,83,.1),rgba(108,168,182,.04));padding:20px;margin-bottom:16px;display:grid;gap:16px}.cycle-callout-head{display:flex;justify-content:space-between;gap:20px;align-items:start}.cycle-callout-head h3{font-size:23px;line-height:1.35}.cycle-callout-head p{color:var(--soft);line-height:1.7;max-width:760px}.cycle-score{min-width:112px;text-align:right;color:var(--gold);font-size:36px;font-weight:900}.cycle-score small{display:block;font-size:10px;color:var(--muted)}
      .cycle-facts{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.cycle-fact{border:1px solid rgba(232,226,211,.1);background:#10120f;padding:12px}.cycle-fact b{display:block;color:var(--soft);margin-bottom:6px}.cycle-fact span{font-size:11px;line-height:1.55;color:var(--muted)}
      .window-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:16px}.window-panel{border:1px solid var(--line);background:var(--surface);padding:17px}.window-panel h4{margin-bottom:12px}.window-row{display:grid;grid-template-columns:105px 1fr 46px;gap:10px;align-items:center;padding:9px 0;border-bottom:1px solid rgba(232,226,211,.08)}.window-row:last-child{border-bottom:0}.window-row b{font-size:12px}.window-row span{font-size:11px;color:var(--muted);line-height:1.45}.window-row strong{color:var(--gold);text-align:right}
      .analog-table{overflow:auto;border:1px solid var(--line);margin-bottom:16px}.analog-table table{min-width:900px;width:100%;border-collapse:collapse;background:#10120f}.analog-table th,.analog-table td{padding:12px;border-bottom:1px solid rgba(232,226,211,.08);text-align:left;font-size:12px}.analog-table th{color:var(--muted)}.analog-table td{color:var(--soft)}
      .dual-clock{border:1px solid var(--line);background:var(--surface);padding:20px;margin-bottom:16px;display:grid;gap:16px}
      .dual-clock-head{display:flex;justify-content:space-between;gap:20px;align-items:start}.dual-clock-head h3{font-size:23px;line-height:1.35}
      .dual-clock-grid{display:grid;grid-template-columns:1fr 1fr;gap:14px}
      .dual-clock-grid article{border:1px solid var(--line);background:#10120f;padding:16px;display:grid;gap:10px}
      .dual-clock-grid h4{font-size:16px;line-height:1.4}
      .clock-stock{border-color:rgba(108,168,182,.34)!important}.clock-industry{border-color:rgba(215,173,83,.34)!important}
      .clock-kpi{display:flex;align-items:baseline;gap:8px}.clock-kpi b{color:var(--gold);font-size:26px;font-weight:900}.clock-kpi small{color:var(--muted);font-size:11px}
      .clock-industry .clock-kpi b{color:var(--blue);font-size:21px}
      .dual-clock-grid p{font-size:12px;color:var(--soft);line-height:1.7}
      .clock-warn{display:flex;justify-content:space-between;gap:10px;align-items:center;border:1px solid rgba(232,226,211,.1);background:#11130f;padding:9px 11px;font-size:11px;color:var(--muted)}.clock-warn b{color:var(--gold);font-size:13px}
      .clock-cav{display:block;color:var(--muted);font-size:10px;line-height:1.6;border-top:1px solid rgba(232,226,211,.09);padding-top:8px}
      .dual-clock-tension{border:1px solid rgba(215,173,83,.3);background:rgba(215,173,83,.06);padding:14px;color:var(--soft);font-size:13px;line-height:1.75}.dual-clock-tension strong{color:var(--gold)}
      @media(max-width:900px){.dual-clock-grid{grid-template-columns:1fr}.dual-clock-head{display:grid}.tech-grid,.window-grid{grid-template-columns:1fr}.cycle-facts{grid-template-columns:1fr}.cycle-callout-head{display:grid}.cycle-score{text-align:left}.tech-hero-copy{padding:28px 22px}.tech-hero{min-height:430px}.tech-hero img{opacity:.35}.tech-hero-copy h3{font-size:25px}}
    `;
    document.head.appendChild(style);
  }

  function activate(button) {
    document.querySelectorAll(".nav-item").forEach((item) => item.classList.remove("active"));
    document.querySelectorAll(".view").forEach((item) => item.classList.remove("active"));
    button.classList.add("active");
    document.getElementById("tech-cycle")?.classList.add("active");
  }

  function mount() {
    addStyles();
    const nav = document.querySelector(".nav-list");
    let navButton = nav?.querySelector('[data-view="tech-cycle"]');
    if (nav && !navButton) {
      navButton = document.createElement("button");
      navButton.className = "nav-item";
      navButton.type = "button";
      navButton.dataset.view = "tech-cycle";
      navButton.innerHTML = '<span class="nav-icon" aria-hidden="true">AI</span>科技斜率';
      const entry = nav.querySelector('[data-view="entry"]');
      nav.insertBefore(navButton, entry);
      navButton.addEventListener("click", () => activate(navButton));
    }

    if (document.getElementById("tech-cycle")) return;
    const section = document.createElement("section");
    section.id = "tech-cycle";
    section.className = "view";
    section.setAttribute("aria-labelledby", "techCycleTitle");
    section.innerHTML = `
      <div class="section-head page-head">
        <div><p class="eyebrow">AI Earnings Slope Monitor</p><h2 id="techCycleTitle">科技环比业绩增速与见顶预测</h2></div>
        <span class="pill">数据核验：2026-12-10 · 纳入华泰11/28 · 权重为主观情景</span>
      </div>
      <div class="tech-hero">
        <img src="./tech-earnings-cycle.png" alt="AI硬件产业链业绩周期传导视觉图" />
        <div class="tech-hero-copy">
          <p class="eyebrow">核心结论</p>
          <h3>两个时钟给出不同答案：技术还年轻，交易已见老</h3>
          <p>德银12月2日把本轮AI与历史上19次通用技术周期类比，平均跨度5.42年、推算下一轮顶部在2028年5月前后，五项预警已触发三项；中金11月23日两段论则指出产业已从「拼规模」转入「拼效率拼回报」，边际ROIC约6%低于WACC约10%。12月的实际数据两边都支持：博通FY26Q4 AI半导体同比+245%、台积电11月营收同比+63.5%证明技术周期未老；而云厂商指引未降、回报率未改善说明定价函数已变。华泰11/28《谋定后动，先守后攻》补上第三个维度——<b>三约束</b>：融资约束（五大云厂capex已相当于经营现金流的97%、CoreWeave无担保债融资成本超15%）、建设约束（美国11州未开工规划容量占全美33%、未来5年电力缺口或达5–16GW/年、并网排队最长4年）、回报约束（项目ROIC由10%降至9.6%、企业渗透率仅24.6%）。华泰的判断是「AI企业资本开支增速同比或见顶回落」，与本页「增速顶2026Q4、规模顶2027Q2」方向一致，但<b>三约束改的是节奏与结构，不是把景气顶提前</b>。</p>
          <div class="tech-hero-kpis"><span>长债：30Y 5.31%，回到5.5%阈值下方</span><span>管道：SOFR-IORB +1bp</span><span>新信号：H.4.1回购代理周均211亿</span><span>华泰三约束：融资97%／建设33%／ROIC 9.6%</span><span>公募AI仓位：2Q26 60.22%</span><span>基准顶部：2027 Q2-Q3</span></div>
        </div>
      </div>
      <section class="cycle-callout">
        <div class="cycle-callout-head"><div><p class="eyebrow">REGIME SHIFT</p><h3>加息落地后长端回落，但回购代理用量出现异常跳升</h3><p>12月9日FOMC全票加息25bp至4.00%–4.25%（年内第二次），点阵图把2027年末中值上移至4.6%。加息落地后长端反而回落：10Y 4.92%（−9bp）、30Y 5.31%（−6bp），回到5.5%情景阈值下方，说明鹰派已被提前定价。CCC利差12月8日1359bp，较11月26日1417bp极值收窄58bp但仍高于1100bp阶段线。最需要警惕的是H.4.1「repo agreements others」从11月11日的500万美元跳至12月2日周三的26亿、周均211亿——这是本轮首次出现央行回购代理用量显著放大，需以纽约联储SRF操作公告核实。SOFR 3.91%对IORB 3.90%仍仅+1bp，且12月10日起IORB已升至4.15%，加息后第一个可比读数要看12月11日。</p></div><div class="cycle-score">45%<small>2027 Q2-Q3顶部情景权重</small></div></div>
        <div class="cycle-facts"><div class="cycle-fact"><b>价格层</b><span>纳指12月9日收24,063.38点（+0.16%），决议后一度跌超1%再V形拉回；费半+3.29%报9228.14、存储股大涨，而科技七巨头−1.04%、微软−3.98%。台积电11月营收同比+63.5%创历年同期新高。指数平稳掩盖了算力内部剧烈分化。</span></div><div class="cycle-fact"><b>管道层</b><span>SOFR-IORB +1bp，价格管道未失灵；但H.4.1回购代理周均211亿（上周仅0.16亿），为本轮首次显著放大，需持续跟踪是否为月末季节性。</span></div><div class="cycle-fact"><b>信用层</b><span>HY利差360bp（12月8日）、CCC利差1359bp；弱信用尾部虽从极值小幅收窄，仍是比股指反弹更值得跟踪的信号。</span></div></div>
      </section>
      <div class="window-grid">
      <section class="dual-clock">
        <div class="dual-clock-head"><div><p class="eyebrow">DUAL CLOCK · 12月新增框架</p><h3>股票时钟 vs 产业时钟：技术还年轻，交易已见老</h3></div><span class="pill">德银 2026-12-02 · 中金 2026-11-23</span></div>
        <div class="dual-clock-grid">
          <article class="clock-stock"><p class="eyebrow">STOCK CLOCK</p><h4>德银：19次技术周期类比</h4><div class="clock-kpi"><b>${dualClock.stockClock.avgCycleYears}</b><small>年 · 历史平均跨度</small></div><p>${dualClock.stockClock.note}</p><div class="clock-warn"><span>五项预警已触发</span><b>${dualClock.stockClock.warningsTriggered} / ${dualClock.stockClock.warningsTotal}</b></div><small class="clock-cav">${dualClock.stockClock.caveat}</small></article>
          <article class="clock-industry"><p class="eyebrow">INDUSTRY CLOCK</p><h4>中金：周期两段论</h4><div class="clock-kpi"><b>${dualClock.industryClock.marginalRoic}% &lt; ${dualClock.industryClock.wacc}%</b><small>边际ROIC vs WACC</small></div><p>${dualClock.industryClock.note}</p><div class="clock-warn"><span>已从拼规模转入</span><b>拼效率拼回报</b></div><small class="clock-cav">${dualClock.industryClock.caveat}</small></article>
        </div>
        <div class="dual-clock-tension"><strong>两个时钟的张力：</strong>${dualClock.tension}</div>
      </section>
      <section class="dual-clock">
        <div class="dual-clock-head"><div><p class="eyebrow">THREE CONSTRAINTS · 华泰 2026-11-28</p><h3>三约束：融资、建设、回报——改的是节奏与结构，不是把景气顶提前</h3></div><span class="pill">华泰证券《谋定后动，先守后攻》</span></div>
        <div class="dual-clock-grid">
          <article class="clock-stock"><p class="eyebrow">① 融资约束</p><h4>钱从哪里来：决定 capex 总量与增速</h4><div class="clock-kpi"><b>97%</b><small>五大云厂 capex / 经营现金流</small></div><p>大型云厂商（微软／谷歌等）现金流强、融资成本低，但五大云厂商 Capex／经营现金流比例已达 97%；新型云厂商（CoreWeave 等）外部融资依赖度高，<b>CoreWeave 无担保债券融资成本超过 15%</b>。融资渠道多元化，云厂商融资成本与信用分化。</p><small class="clock-cav">与中金「capex/经营现金流 97.4%」指向同一事实但数值口径不同（97% vs 97.4%，不可互换）；卖方研报口径、非一手来源、需核实原文。</small></article>
          <article class="clock-industry"><p class="eyebrow">② 建设约束</p><h4>项目能否落地：决定 capex 兑现节奏</h4><div class="clock-kpi"><b>33%</b><small>美国 11 州未开工规划容量占比</small></div><p>审批：美国 11 州未开工规划容量占全美 33%（合计 138.1GW）；电力并网：美国未来 5 年电力供应缺口或达 <b>5–16GW/年</b>；工程建设：<b>并网排队最长 4 年</b>。全国口径：未开工规划 276.3GW（79.9%）、正在建设 69.6GW（20.1%）、在建＋规划 345.9GW。</p><small class="clock-cav">这是本页此前缺失的维度，与摩根士丹利「约 5GW 美国项目由 2028 推迟至 2029」方向一致但范围不同，不可相加。</small></article>
        </div>
        <div class="dual-clock-grid">
          <article class="clock-stock"><p class="eyebrow">③ 回报约束</p><h4>投入能否产生回报：决定 capex 投向与盈利分配</h4><div class="clock-kpi"><b>10% → 9.6%</b><small>项目 ROIC（电力配套成本上升挤压）</small></div><p>投入效率：电力配套成本上升挤压项目 ROIC，由 10% 降至 9.6%，进而影响云厂商资本开支意愿；商业化兑现：<b>企业渗透率仅 24.6%</b>，ARR 环比 +45% 但增速放缓。</p><small class="clock-cav">与高盛「15% ROIC 需 2028–30 累计创造 1.42 万亿美元收入」、中金「边际 ROIC 6%」同属回报端，但各家折旧与资本化假设差异很大，不可相加。</small></article>
          <article class="clock-industry"><p class="eyebrow">筹码维度</p><h4>公募 AI 仓位 60.22%：A 股筹码侧风险</h4><div class="clock-kpi"><b>60.22%</b><small>2Q26 公募 AI（电子及通信）仓位</small></div><p>2010 年以来历次抱团的仓位高点均分布在 20%–30% 附近，本轮大幅超越阈值。历史上抱团瓦解后仓位降约 <b>10 个百分点</b>、超配比例平均回落 <b>7 个百分点</b>、相关板块股价平均下跌约 <b>25%</b>；本轮起点更高，净值单位降幅或超越历史均值。3Q26 结构为<b>减仓部分存储、CPU 及传统光纤，加仓光连接与 PCB 等板级环节</b>，存储模组已转为低配。</p><small class="clock-cav">筹码方向不等于景气方向——公募减仓存储模组与美光年初至今 +159.16% 并存，本页不因筹码变化调整景气判断。60.22% 为电子及通信合计仓位口径，与其他机构 AI 仓位口径可能不同。</small></article>
        </div>
        <div class="dual-clock-tension"><strong>三约束与双时钟的关系：</strong>华泰的「交付确定性、盈利质量与现金交付关注度提升」与中金「拼效率拼回报」是同一判断的两种表述，但华泰新增了<b>建设约束</b>这一维度——它解释了为什么「指引未降」与「落地受阻」可以同时成立，也解释了摩根大通上修 2027 增速与彭博下调新云预测为何不矛盾（前者看总量与硬件口径、后者看公司层面预期与政策敏感环节）。华泰同时明确「AI 企业资本开支增速同比或见顶回落」，与本页「增速顶 2026Q4／规模顶 2027Q2」方向一致，但前者为四家云厂资本开支同比曲线、后者为模型推演，<b>不可直接等同</b>。情景权重维持 25/45/30 不变：三约束支持「结构行情 45%」而非改变它，回报约束对「深度出清 30%」的增量支持与既有中金、高盛口径重叠，不重复计入。</div>
      </section>
        <section class="window-panel"><p class="eyebrow">SECOND-WAVE PATH</p><h4>第二浪后续路径概率</h4>${restartWindows.map((item) => `<div class="window-row"><b>${item.window}</b><span>${item.note}</span><strong>${item.probability}%</strong></div>`).join("")}</section>
        <section class="window-panel"><p class="eyebrow">FINAL PEAK WINDOW</p><h4>最终顶部时间概率</h4>${peakWindows.map((item) => `<div class="window-row"><b>${item.window}</b><span>${item.note}</span><strong>${item.probability}%</strong></div>`).join("")}</section>
      </div>
      <div class="analog-table"><table><thead><tr><th>历史样本</th><th>首次调整</th><th>下一浪</th><th>最终顶部</th><th>对本轮的含义</th></tr></thead><tbody>${analogs.map((item) => `<tr><td><strong>${item.cycle}</strong></td><td>${item.first}</td><td>${item.restart}</td><td>${item.top}</td><td>${item.lesson}</td></tr>`).join("")}</tbody></table></div>
      <div class="tech-grid">
        ${sectors.map((sector) => `
          <article class="tech-card">
            <div class="tech-card-head">
              <span class="tech-chip">${sector.icon}</span>
              <div><strong>${sector.name}</strong><small>${sector.phase} · 置信度${sector.confidence}</small></div>
              <div class="tech-prob">${sector.probability}%<small>见顶风险</small></div>
            </div>
            <div class="tech-window"><div><span>业绩斜率峰值</span><b>${sector.earningsPeak}</b></div><div><span>股价高风险窗口</span><b>${sector.priceWindow}</b></div></div>
            ${spark(sector.series)}
            ${outlookBlock(sector)}
            <p>${sector.thesis}</p>
            <div class="tech-checks">${sector.confirm.map((item) => `<div><i></i><span>${item}</span></div>`).join("")}</div>
          </article>`).join("")}
      </div>
      <section class="panel">
        <div class="section-head"><div><p class="eyebrow">Peak Matrix</p><h3>产业链见顶顺序与证伪条件</h3></div><span class="pill">实际值与预测值已分列</span></div>
        <div class="tech-matrix"><table><thead><tr><th>顺序</th><th>环节</th><th>当前阶段</th><th>斜率峰值</th><th>价格风险窗</th><th>需要证伪的核心变量</th></tr></thead><tbody>
          ${sectors.map((sector, index) => `<tr><td>${index + 1}</td><td><strong>${sector.name}</strong></td><td>${sector.phase}</td><td>${sector.earningsPeak}</td><td>${sector.priceWindow}</td><td>${sector.confirm[0]}</td></tr>`).join("")}
        </tbody></table></div>
        <div class="tech-method"><strong>口径说明：</strong>光模块采用Lumentum代表性公司收入，存储采用Micron公司收入，高阶PCB已披露季度采用沪电股份(002463)单季营收环比（2026三季报，10月27日披露；行业交叉核验来自国金证券研报与TPCA，非一手来源、需核实原文）。卡片内「中期展望」另列高盛（2026-08-05，11-09重申）、摩根士丹利、Jefferies（2026-09）与Prismark的2027/2028预测，均为卖方或第三方预测、非一手来源、需核实原文，与已披露财报分列、不混算。带E的季度为公司指引中值或行业模型。12月新增「双时钟」面板：德银2026-12-02的19次GPT类技术周期类比与中金2026-11-23的「周期两段论」均为研报口径、非一手来源、需核实原文，两者分别刻画股票估值周期与产业回报周期，不可混为同一时间轴。12月10日纳入华泰证券《谋定后动，先守后攻》（2026-11-28，梁雅静，SACNO.S0570523010006）新增「三约束」面板：融资约束（97%、15%）、建设约束（33%、5–16GW/年、4年、276.3GW/345.9GW）、回报约束（10%→9.6%、24.6%）与筹码维度（2Q26公募AI仓位60.22%、3Q26结构）；数据截至2026-10-27，为卖方研报、非一手来源、需核实原文，与中金（97.4%）、摩根士丹利（5GW推迟）、高盛（15% ROIC门槛）口径来源不同、不可相加。PCB已披露端不再填预测柱（Q4尚未结束）；见顶风险衡量的是盈利斜率与供需拐点，不是2026年股价回撤幅度。时间概率是基于当前价格结构、盈利斜率、利率和历史M顶样本的情景权重，不是确定日期。只有“财报强但股价不涨、下一季预测停止上修、存货或应收快于收入”三类信号至少出现两类，才从预测窗口升级为顶部确认。</div>
      </section>`;
    const entrySection = document.getElementById("entry");
    entrySection?.parentElement?.insertBefore(section, entrySection);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();
})();
