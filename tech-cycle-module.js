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
      phase: "财报确认再加速",
      phaseClass: "green",
      earningsPeak: "2026 Q3-Q4仍未确认",
      priceWindow: "2026 Q4-2027 Q2",
      probability: 48,
      confidence: "中高",
      series: { labels: ["NV FY27Q1", "NV FY27Q2", "NV FY27Q3E", "AVGO FY26Q3", "AVGO FY26Q4E"], values: [20.0, 17.9, 12.2, 54.0, 29.9], actualCount: 4, source: "NVIDIA总收入；Broadcom AI半导体收入，E为公司指引中值" },
      thesis: "英伟达Q2收入环比增长17.9%，Q3指引中值仍隐含约12.2%；博通Q3 AI半导体收入环比增长54%，Q4指引再隐含约29.9%。这组数据否定了“AI硬件景气已经坍塌”，但也显示GPU斜率温和放缓、ASIC仍在强加速，板块内部会继续分化。",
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
    { window: "盈利硬扛", probability: 35, note: "订单与现金流继续上修、强财报获得买盘，仍可维持选择性第二浪" },
    { window: "长端压顶", probability: 50, note: "30Y维持5.5%以上、CCC利差扩大，行情收缩到现金流最强的硬件龙头" },
    { window: "融资事故", probability: 15, note: "SOFR-IORB持续升破20bp或央行回购显著使用，才从估值调整升级为去杠杆" },
  ];

  const peakWindows = [
    { window: "2026 Q4-2027 Q1", probability: 40, note: "30Y持续高于5.5%、CCC继续走阔，强财报后股价不再创新高" },
    { window: "2027年Q2-Q3", probability: 45, note: "基准情景：融资管道仍稳，股价领先资本开支和盈利斜率一至两个季度见顶" },
    { window: "2027年Q4以后", probability: 15, note: "30Y回到5.2%下方，AI收入和现金流追上资本开支" },
  ];

  const analogs = [
    { cycle: "2000互联网", first: "首轮急跌约35%", restart: "约2个月后反弹约41%-43%", top: "反弹未创新高，随后继续长期下行", lesson: "只有价格反弹、盈利预期继续下修时，是熊市陷阱" },
    { cycle: "2021半导体", first: "首次见顶后回撤约23%", restart: "约3个月后由缺芯与业绩兑现推动", top: "约5个月后形成第二高点", lesson: "高景气延续可产生M顶，但第二浪宽度通常收窄" },
    { cycle: "2021-22光伏", first: "首次见顶后最大回撤约26%", restart: "2022年4月重启", top: "2022年8月再创新高后见顶", lesson: "技术升级与需求上修能推新高，产能过剩决定最终顶部" },
  ];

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
      @media(max-width:900px){.tech-grid,.window-grid{grid-template-columns:1fr}.cycle-facts{grid-template-columns:1fr}.cycle-callout-head{display:grid}.cycle-score{text-align:left}.tech-hero-copy{padding:28px 22px}.tech-hero{min-height:430px}.tech-hero img{opacity:.35}.tech-hero-copy h3{font-size:25px}}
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
        <span class="pill">数据核验：2026-11-27 · 权重为主观情景</span>
      </div>
      <div class="tech-hero">
        <img src="./tech-earnings-cycle.png" alt="AI硬件产业链业绩周期传导视觉图" />
        <div class="tech-hero-copy">
          <p class="eyebrow">核心结论</p>
          <h3>第二浪仍在，但高实际利率与加息预期下只能靠盈利、不能再靠估值</h3>
          <p>存储的极端环比增速大概率已经过去，光模块、ASIC和AI服务器仍在增长。美联储维持充裕准备金让融资管道暂时平稳，但准备金管理不是QE，无法压住期限溢价；股票顶部要等盈利上修停止、CCC信用继续恶化和强财报不再推动股价。</p>
          <div class="tech-hero-kpis"><span>长债：30Y 5.323%，仍在压力区</span><span>管道：SOFR-IORB 0bp</span><span>基准顶部：2027 Q2-Q3</span></div>
        </div>
      </div>
      <section class="cycle-callout">
        <div class="cycle-callout-head"><div><p class="eyebrow">REGIME SHIFT</p><h3>长端高压、弱信用恶化，硬件进入盈利验证阶段</h3><p>11月27日30年美债5.323%（+7.55bp）、10年期4.931%（+9.74bp），长端重回压力区；11月26日CCC利差1417bp、处有记录以来最高分位，核心PCE 3.3%把12月加息定价推至99%+。但SOFR 3.95%与IORB基本持平、央行回购代理用量极低，暂不支持雷曼判断。11/23黄仁勋复职与11/27政策脉冲推动股票反弹，但股债背离说明这是估值修复而非景气重启。</p></div><div class="cycle-score">45%<small>2027 Q2-Q3顶部情景权重</small></div></div>
        <div class="cycle-facts"><div class="cycle-fact"><b>价格层</b><span>纳指11月27日收24,129.50点（全周+6.68%），11/20曾单日−5.28%；台积电10月营收同比59.7%创新高，股价与基本面在剧烈震荡中出现背离。</span></div><div class="cycle-fact"><b>管道层</b><span>SOFR-IORB 0bp，H.4.1回购代理约500万美元，尚未确认美元融资失灵。</span></div><div class="cycle-fact"><b>信用层</b><span>HY利差372bp、CCC利差1417bp（历史极值）；弱信用尾部恶化比股指反弹更值得跟踪。</span></div></div>
      </section>
      <div class="window-grid">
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
        <div class="tech-method"><strong>口径说明：</strong>光模块采用Lumentum代表性公司收入，存储采用Micron公司收入，高阶PCB已披露季度采用沪电股份(002463)单季营收环比（2026三季报，10月27日披露；行业交叉核验来自国金证券研报与TPCA，非一手来源、需核实原文）。卡片内「中期展望」另列高盛（2026-08-05，11-09重申）、摩根士丹利、Jefferies（2026-09）与Prismark的2027/2028预测，均为卖方或第三方预测、非一手来源、需核实原文，与已披露财报分列、不混算。带E的季度为公司指引中值或行业模型。PCB已披露端不再填预测柱（Q4尚未结束）；见顶风险衡量的是盈利斜率与供需拐点，不是2026年股价回撤幅度。时间概率是基于当前价格结构、盈利斜率、利率和历史M顶样本的情景权重，不是确定日期。只有“财报强但股价不涨、下一季预测停止上修、存货或应收快于收入”三类信号至少出现两类，才从预测窗口升级为顶部确认。</div>
      </section>`;
    const entrySection = document.getElementById("entry");
    entrySection?.parentElement?.insertBefore(section, entrySection);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", mount);
  else mount();
})();
