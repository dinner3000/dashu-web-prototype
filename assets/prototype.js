(() => {
  const stateKey = "dashu-prototype-state-v6";
  const query = new URLSearchParams(window.location.search);
  const style = query.get("style") === "airy" ? "airy" : "dense";
  document.documentElement.dataset.style = style;

  // 1. Top 5 预置策略权威实证表（严格对齐 Strategy 21年与5年注册制实证报告）
  const STRATEGIES = [
    {
      code: "rc-v2", legacy: "—", recommended: true,
      name: "估值深度集中 + 极值门禁",
      features: "PE_TTM + 估值深度前4龙头(单股上限25%) + S7极值泡沫门禁(行业中位数PB≥4或PE≥50熔断) + ST买入门禁",
      w4Cagr: "14.35%", w4Drawdown: "-19.35%", delistCount: "3 只", mult21y: "16.48x",
      usage: "当代注册制实盘主力（成交笔数减半、规费节省36.3%、0微额碎股）",
      regimes: "2021–2025 累计收益 +90.55%，2026 样本外抗跌第一；21年5,072交易日审计0违规"
    },
    {
      code: "sme-v2", legacy: "—", recommended: false,
      name: "动态PE广覆盖等权",
      features: "PE_TTM + 行业共享SME等权 + S7合格个股豁免 + ST买入门禁",
      w4Cagr: "12.72%", w4Drawdown: "-19.59%", delistCount: "10 只", mult21y: "17.11x",
      usage: "21年广覆盖纯收益上界对照（持仓较分散）",
      regimes: "2006–2020 核准制旧时代尾部小票弹性领先，注册制时代踩雷多于 rc-v2"
    },
    {
      code: "rc-v1", legacy: "—", recommended: false,
      name: "估值深度集中（无极值门禁）",
      features: "PE_TTM + 估值深度前4(25%) + S7豁免（无极值熔断）",
      w4Cagr: "13.10%", w4Drawdown: "-18.69%", delistCount: "4 只", mult21y: "15.85x",
      usage: "集中持仓无极值门禁消融对照",
      regimes: "回撤稳健，用于对照 S7 极值泡沫门禁的净增贡献"
    },
    {
      code: "sme-v1", legacy: "01", recommended: false,
      name: "静态PE历史基线",
      features: "静态PE + SME等权 + S7豁免",
      w4Cagr: "11.66%", w4Drawdown: "-21.52%", delistCount: "15 只", mult21y: "15.44x",
      usage: "原 01 号历史基线归档（兼容旧实例）",
      regimes: "财报空窗期存在静态PE滞后缺陷，仅供历史基线核对"
    },
    {
      code: "orig-v1", legacy: "03", recommended: false,
      name: "大数原著经典锚点",
      features: "静态PE + PER_COMPANY单公司预算 + 原著S7严格门",
      w4Cagr: "9.63%*", w4Drawdown: "-13.42%*", delistCount: "理论锚点", mult21y: "历史参照",
      usage: "原著经典理论基准锚点",
      regimes: "严格单公司上限与行业门禁，资金利用率偏保守"
    }
  ];

  // 2. 默认底层账号（严格不包含计划资金字段）
  const DEFAULT_ACCOUNTS = [
    { id: "acct-gj", name: "国金主账户", broker: "国金证券", externalId: "GK-2048", note: "日常实盘主力账户", coverage: "2025.12.01 — 2026.11.27" },
    { id: "acct-sim", name: "模拟空仓起点", broker: "仿真模拟", externalId: "SIM-EMPTY", note: "由 init-empty 创建的空仓起步源", coverage: "2026.05.20 起" },
    { id: "acct-unused", name: "备用中性账号", broker: "中性 CSV", externalId: "CSV-STANDBY", note: "暂无绑定实例的备用账号", coverage: "暂无流水" }
  ];

  // 3. 默认实盘实例数据（对齐真实资金重建与对账自愈防线）
  const DEFAULT_INSTANCES = [
    {
      id: "inst-morning",
      name: "晨星实盘",
      strategy: "rc-v2",
      accountId: "acct-gj",
      status: "RUNNING",
      createdDate: "2026-07-14",
      baselineDate: "2026-07-13",
      latestScanDate: "2026-11-27",
      snapshotDate: "2026-11-27",
      snapshotAgeDays: 0,
      kpis: {
        planningCapital: "¥500,000.00",
        currentCapital: "¥542,100.00",
        investedCost: "¥335,180.00",
        realizedProfit: "+¥42,100.00",
        availableBudget: "¥206,920.00",
        portfolioHeadroom: "¥98,500.00",
        brokerCash: "¥206,938.50",
        cashDifference: "+¥18.50",
        autoRepairStatus: "≤ ¥100 自动自愈 (已更新 policy.yaml)",
        targetRatio: "80.00%",
        stratPosCount: 4,
        exemptPosCount: 2
      },
      // 扫描记录与建议（严格仅 BUY / SELL）
      scans: [
        {
          date: "2026-11-27",
          status: "COMPLETED",
          summary: "5 笔交易建议（3 买入 / 2 卖出），其中 4 笔就绪、1 笔待核对",
          evalCount: 5216,
          signalsCount: 744,
          adviceCount: 5,
          advices: [
            { id: "adv-20261127-01", direction: "BUY", symbol: "600036.SH", name: "招商银行", industry: "银行", refPrice: "38.50", qty: "300", amount: "¥11,550.00", pb: "0.85", peTtm: "5.82", rule: "B1 初始建仓", status: "READY", reviewNote: "估值深度排名前 4 头部龙头" },
            { id: "adv-20261127-02", direction: "BUY", symbol: "601398.SH", name: "工商银行", industry: "银行", refPrice: "5.40", qty: "2,000", amount: "¥10,800.00", pb: "0.58", peTtm: "5.10", rule: "B1 初始建仓", status: "READY", reviewNote: "估值深度前列" },
            { id: "adv-20261127-03", direction: "BUY", symbol: "601988.SH", name: "中国银行", industry: "银行", refPrice: "4.80", qty: "2,200", amount: "¥10,560.00", pb: "0.54", peTtm: "4.95", rule: "B1 初始建仓", status: "NEEDS_REVIEW", reviewNote: "扫描日参考收盘价资料待核对" },
            { id: "adv-20261127-04", direction: "SELL", symbol: "600519.SH", name: "贵州茅台", industry: "食品饮料", refPrice: "1550.00", qty: "100", amount: "¥155,000.00", pb: "8.90", peTtm: "26.50", rule: "S1 周期目标达成", status: "READY", reviewNote: "持仓满期收益达标减持" },
            { id: "adv-20261127-05", direction: "SELL", symbol: "000002.SZ", name: "万科A", industry: "房地产", refPrice: "8.20", qty: "1,000", amount: "¥8,200.00", pb: "0.62", peTtm: "—", rule: "S8 风险退市保护", status: "READY", reviewNote: "触发特定风险门禁卖出" }
          ],
          holdings: [
            { symbol: "600036.SH", name: "招商银行", category: "策略范围A股", industry: "银行", qty: 3000, price: "38.50", mktVal: "¥115,500.00", weight: "21.31%", avgCost: "¥33.71", pnl: "+¥14,370.00", pnlPct: "+14.20%", pb: "0.85", peTtm: "5.82" },
            { symbol: "601398.SH", name: "工商银行", category: "策略范围A股", industry: "银行", qty: 20000, price: "5.40", mktVal: "¥108,000.00", weight: "19.92%", avgCost: "¥5.12", pnl: "+¥5,600.00", pnlPct: "+5.47%", pb: "0.58", peTtm: "5.10" },
            { symbol: "000725.SZ", name: "京东方A", category: "策略范围A股", industry: "电子", qty: 25000, price: "4.08", mktVal: "¥102,000.00", weight: "18.82%", avgCost: "¥4.38", pnl: "-¥7,500.00", pnlPct: "-6.85%", pb: "1.12", peTtm: "18.40" },
            { symbol: "600019.SH", name: "宝钢股份", category: "策略范围A股", industry: "钢铁", qty: 12000, price: "6.52", mktVal: "¥78,240.00", weight: "14.43%", avgCost: "—", pnl: "未知", pnlPct: "—", pb: "0.64", peTtm: "11.20", note: "期初建仓成本依据未记录" },
            { symbol: "510300.SH", name: "沪深300ETF", category: "非A股/场内ETF", industry: "场内基金", qty: 15000, price: "3.92", mktVal: "¥58,800.00", weight: "10.85%", avgCost: "¥3.80", pnl: "+¥1,800.00", pnlPct: "+3.16%", pb: "—", peTtm: "—", note: "规则自动豁免 · 预算外持仓" },
            { symbol: "00700", name: "腾讯控股", category: "港股通豁免", industry: "通信服务", qty: 200, price: "395.00", mktVal: "¥79,000.00", weight: "14.57%", avgCost: "¥360.00", pnl: "+¥7,000.00", pnlPct: "+9.72%", pb: "3.80", peTtm: "19.50", note: "港股通5位代码规则级识别豁免" }
          ],
          funnel: {
            evaluated: 5216,
            signals: 744,
            gatePassed: 18,
            intents: 5,
            residuals: [
              { reason: "INDUSTRY_VALUATION_TARGET_LIMIT", count: 9, desc: "申万一级行业估值加权上限限制" },
              { reason: "PORTFOLIO_LIMIT", count: 3, desc: "组合买入上限/总体持仓上限限制" },
              { reason: "CAPITAL_LIMIT", count: 1, desc: "当前可用规划资金已占满" }
            ]
          }
        },
        {
          date: "2026-11-26",
          status: "COMPLETED",
          summary: "0 笔交易建议（全市场估值极值门禁触发或行业上限已满）",
          evalCount: 5214,
          signalsCount: 710,
          adviceCount: 0,
          advices: [],
          holdings: [],
          funnel: {
            evaluated: 5214,
            signals: 710,
            gatePassed: 0,
            intents: 0,
            residuals: [
              { reason: "INDUSTRY_VALUATION_TARGET_LIMIT", count: 12, desc: "申万一级行业估值加权上限限制" }
            ]
          }
        }
      ],
      // 可关联标准成交流水（含系统交易编号）
      candidateFills: [
        { fillId: "TRD-20261128-001", symbol: "600036.SH", direction: "BUY", date: "2026-11-28", qty: 300, price: "38.45", amount: "¥11,535.00", matchedAdviceId: "adv-20261127-01" },
        { fillId: "TRD-20261128-002", symbol: "601398.SH", direction: "BUY", date: "2026-11-28", qty: 2000, price: "5.38", amount: "¥10,760.00", matchedAdviceId: "adv-20261127-02" },
        { fillId: "TRD-20261128-003", symbol: "600519.SH", direction: "SELL", date: "2026-11-28", qty: 100, price: "1552.00", amount: "¥155,200.00", matchedAdviceId: "adv-20261127-04" },
        { fillId: "TRD-20261128-004", symbol: "000002.SZ", direction: "SELL", date: "2026-11-28", qty: 1000, price: "8.15", amount: "¥8,150.00", matchedAdviceId: "adv-20261127-05" }
      ],
      // 现有关联关系 adviceId -> [fillIds]
      associations: {
        "adv-20261127-01": ["TRD-20261128-001"],
        "adv-20261127-04": ["TRD-20261128-003"]
      },
      // 非建议交易披露（未关联成交）
      unlinkedFills: [
        { fillId: "TRD-20261120-099", symbol: "600887.SH", name: "伊利股份", direction: "BUY", date: "2026-11-20", qty: 500, amount: "¥13,500.00", note: "用户自主买入 · 计入资金占用，不推进 S1" },
        { fillId: "TRD-20261115-045", symbol: "601899.SH", name: "紫金矿业", direction: "BUY", date: "2026-11-15", qty: 800, amount: "¥12,428.00", note: "用户自主买入 · 计入资金占用，不推进 S1" }
      ],
      // 组合净值曲线（实际执行 vs 严格按建议理论影子 vs 沪深300基准）
      navPerformance: {
        shadowStatus: "STALE", // READY | STALE | NOT_GENERATED
        shadowAsOfDate: "2026-11-20",
        actualAsOfDate: "2026-11-27",
        metrics: {
          actualReturn: "+8.42%",
          actualMaxDd: "-4.15%",
          shadowReturn: "+9.35%",
          shadowMaxDd: "-3.62%",
          executionGap: "-0.93%",
          benchmarkReturn: "+3.65%"
        },
        shadowReadyMetrics: {
          shadowReturn: "+10.18%",
          shadowMaxDd: "-3.62%",
          executionGap: "-1.76%"
        },
        points: [
          { date: "2026-07-13", actual: 1.0000, shadow: 1.0000, hs300: 1.0000, actualEquity: "¥500,000", shadowEquity: "¥500,000" },
          { date: "2026-07-24", actual: 1.0120, shadow: 1.0145, hs300: 1.0090, actualEquity: "¥506,000", shadowEquity: "¥507,250" },
          { date: "2026-08-03", actual: 1.0215, shadow: 1.0260, hs300: 1.0160, actualEquity: "¥510,750", shadowEquity: "¥513,000" },
          { date: "2026-08-14", actual: 1.0310, shadow: 1.0375, hs300: 1.0225, actualEquity: "¥515,500", shadowEquity: "¥518,750" },
          { date: "2026-08-25", actual: 1.0240, shadow: 1.0320, hs300: 1.0110, actualEquity: "¥512,000", shadowEquity: "¥516,000" },
          { date: "2026-09-04", actual: 1.0385, shadow: 1.0460, hs300: 1.0195, actualEquity: "¥519,250", shadowEquity: "¥523,000" },
          { date: "2026-09-15", actual: 1.0160, shadow: 1.0265, hs300: 0.9960, actualEquity: "¥508,000", shadowEquity: "¥513,250" },
          { date: "2026-09-25", actual: 0.9954, shadow: 1.0082, hs300: 0.9840, actualEquity: "¥497,700", shadowEquity: "¥504,100" },
          { date: "2026-10-09", actual: 1.0185, shadow: 1.0340, hs300: 1.0020, actualEquity: "¥509,250", shadowEquity: "¥517,000" },
          { date: "2026-10-16", actual: 1.0350, shadow: 1.0510, hs300: 1.0145, actualEquity: "¥517,500", shadowEquity: "¥525,500" },
          { date: "2026-10-23", actual: 1.0470, shadow: 1.0635, hs300: 1.0190, actualEquity: "¥523,500", shadowEquity: "¥531,750" },
          { date: "2026-10-30", actual: 1.0410, shadow: 1.0590, hs300: 1.0120, actualEquity: "¥520,500", shadowEquity: "¥529,500" },
          { date: "2026-11-06", actual: 1.0580, shadow: 1.0740, hs300: 1.0240, actualEquity: "¥529,000", shadowEquity: "¥537,000" },
          { date: "2026-11-13", actual: 1.0695, shadow: 1.0845, hs300: 1.0295, actualEquity: "¥534,750", shadowEquity: "¥542,250" },
          { date: "2026-11-20", actual: 1.0760, shadow: 1.0935, hs300: 1.0320, actualEquity: "¥538,000", shadowEquity: "¥546,750" },
          { date: "2026-11-27", actual: 1.0842, shadow: null, hs300: 1.0365, actualEquity: "¥542,100", shadowEquity: null }
        ],
        shadowPendingPoints: {
          "2026-11-27": { shadow: 1.1018, shadowEquity: "¥550,900" }
        }
      }
    },
    {
      id: "inst-empty",
      name: "模拟跟单",
      strategy: "sme-v2",
      accountId: "acct-sim",
      status: "RUNNING",
      createdDate: "2026-11-20",
      baselineDate: "2026-11-20",
      latestScanDate: "—",
      snapshotDate: "2026-11-20",
      snapshotAgeDays: 8,
      kpis: {
        planningCapital: "¥1,000,000.00",
        currentCapital: "¥1,000,000.00",
        investedCost: "¥0.00",
        realizedProfit: "¥0.00",
        availableBudget: "¥1,000,000.00",
        portfolioHeadroom: "¥800,000.00",
        brokerCash: "¥1,000,000.00",
        cashDifference: "¥0.00",
        autoRepairStatus: "账户资金账目完全守恒",
        targetRatio: "80.00%",
        stratPosCount: 0,
        exemptPosCount: 0
      },
      scans: [],
      candidateFills: [],
      associations: {},
      unlinkedFills: [],
      navPerformance: {
        shadowStatus: "NOT_GENERATED",
        shadowAsOfDate: null,
        actualAsOfDate: "2026-11-20",
        metrics: {
          actualReturn: "0.00%",
          actualMaxDd: "0.00%",
          shadowReturn: "—",
          shadowMaxDd: "—",
          executionGap: "—",
          benchmarkReturn: "—"
        },
        points: []
      }
    }
  ];

  function readState() {
    try {
      const saved = JSON.parse(localStorage.getItem(stateKey));
      if (saved && saved.instances) return saved;
    } catch (_) {}
    return {
      activeInstanceId: "inst-morning",
      instances: DEFAULT_INSTANCES,
      accounts: DEFAULT_ACCOUNTS,
      onboarding: null,
      lastTask: null,
      demoBlockedMode: false
    };
  }

  function writeState(st) {
    try {
      localStorage.setItem(stateKey, JSON.stringify(st));
    } catch (_) {}
  }

  const state = readState();

  // 当前活跃实例与底层账号解析
  let currentInstance = state.instances.find(item => item.id === state.activeInstanceId) || state.instances[0];
  const urlInst = query.get("instance");
  if (urlInst && state.instances.some(i => i.id === urlInst)) {
    currentInstance = state.instances.find(i => i.id === urlInst);
    state.activeInstanceId = currentInstance.id;
    writeState(state);
  }

  // 4. 视觉方案切换同步（A · 简洁 vs B · 数据密集）
  document.querySelectorAll("[data-style-option]").forEach(link => {
    link.setAttribute("aria-current", link.dataset.styleOption === style ? "page" : "false");
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const targetStyle = link.dataset.styleOption;
      const u = new URL(window.location.href);
      u.searchParams.set("style", targetStyle);
      window.location.href = u.toString();
    });
  });

  // 5. 顶栏导航与实例切换器构建
  const currentPage = location.pathname.split("/").pop() || "home.html";
  const authPages = ["login.html", "invite.html", "invite-invalid.html", "index.html"];

  // 非登录页挂载导航与切换器
  if (!authPages.includes(currentPage)) {
    // 注入顶栏切换器与移动端 Bottom Sheet 实例选择器
    const topActions = document.querySelector(".top-actions");
    const topbar = document.querySelector(".topbar");
    if (topbar && !document.querySelector(".instance-switcher")) {
      const switcher = document.createElement("div");
      switcher.className = "instance-switcher";
      switcher.innerHTML = `
        <select data-global-instance-select aria-label="切换当前实盘实例">
          ${state.instances.map(i => `<option value="${i.id}" ${i.id === currentInstance.id ? "selected" : ""}>${i.name} (${i.strategy})</option>`).join("")}
        </select>
        <span class="strategy-badge">${currentInstance.strategy}</span>
      `;
      const brand = topbar.querySelector(".brand");
      if (brand && brand.nextSibling) {
        topbar.insertBefore(switcher, brand.nextSibling);
      }
      switcher.querySelector("select").addEventListener("change", (e) => {
        state.activeInstanceId = e.target.value;
        writeState(state);
        const u = new URL(window.location.href);
        u.searchParams.set("instance", e.target.value);
        window.location.href = u.toString();
      });

      // 移动端完整实例胶囊按钮 -> 打开 Bottom Sheet 实例切换面板
      const mobPill = document.createElement("button");
      mobPill.type = "button";
      mobPill.className = "mobile-instance-pill";
      mobPill.setAttribute("aria-label", "切换当前实盘实例");
      mobPill.innerHTML = `<span class="pill-name">${currentInstance.name}</span><span class="pill-caret">▾</span>`;
      topbar.insertBefore(mobPill, switcher.nextSibling);

      const pickerDialog = document.createElement("dialog");
      pickerDialog.className = "modal-sheet";
      pickerDialog.id = "instance-picker-dialog";
      pickerDialog.innerHTML = `
        <h2>切换当前实盘实例</h2>
        <p>每个实盘实例独立绑定策略算法、固定计划预算与持仓账本。</p>
        <div class="instance-sheet-list">
          ${state.instances.map(i => {
            const acc = state.accounts.find(a => a.id === i.accountId) || { name: "默认账号" };
            const isActive = i.id === currentInstance.id;
            return `
              <button type="button" class="instance-sheet-item ${isActive ? "active" : ""}" data-pick-instance="${i.id}">
                <div>
                  <strong>${i.name} ${isActive ? "· 当前" : ""}</strong>
                  <small>${acc.name} · 预算 ${i.kpis?.planningCapital || "—"}</small>
                </div>
                <span class="badge badge-strat">${i.strategy}</span>
              </button>
            `;
          }).join("")}
        </div>
        <div class="modal-actions">
          <button type="button" class="button button-secondary" id="close-instance-picker-btn">关闭</button>
          <a class="button button-primary" href="setup.html?style=${style}">＋ 新建实盘实例</a>
        </div>
      `;
      document.body.appendChild(pickerDialog);

      mobPill.addEventListener("click", () => pickerDialog.showModal());
      pickerDialog.querySelector("#close-instance-picker-btn").addEventListener("click", () => pickerDialog.close());
      pickerDialog.addEventListener("click", (e) => {
        if (e.target === pickerDialog) pickerDialog.close();
      });
      pickerDialog.querySelectorAll("[data-pick-instance]").forEach(item => {
        item.addEventListener("click", () => {
          const targetId = item.dataset.pickInstance;
          state.activeInstanceId = targetId;
          writeState(state);
          const u = new URL(window.location.href);
          u.searchParams.set("instance", targetId);
          window.location.href = u.toString();
        });
      });
    }

    // 活跃导航点亮
    const navLinks = [
      { href: "home.html", title: "今日工作台", icon: '<svg viewBox="0 0 24 24"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>' },
      { href: "scans.html", title: "扫描与持仓", icon: '<svg viewBox="0 0 24 24"><path d="M19 3H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zM9 17H7v-7h2v7zm4 0h-2V7h2v10zm4 0h-2v-4h2v4z"/></svg>' },
      { href: "association.html", title: "账单与关联", icon: '<svg viewBox="0 0 24 24"><path d="M6.99 11L3 15l3.99 4v-3H14v-2H6.99v-3zM21 9l-3.99-4v3H10v2h7.01v3L21 9z"/></svg>' },
      { href: "instances.html", title: "实例与策略", icon: '<svg viewBox="0 0 24 24"><path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z"/></svg>' }
    ];

    document.querySelectorAll(".desktop-nav a").forEach(a => {
      const h = a.getAttribute("href")?.split("?")[0];
      if (h === currentPage) a.classList.add("active");
      else a.classList.remove("active");
    });

    // 注入手机端底部固定导航
    if (!document.querySelector(".mobile-nav")) {
      const mob = document.createElement("nav");
      mob.className = "mobile-nav";
      mob.setAttribute("aria-label", "移动端主导航");
      mob.innerHTML = navLinks.map(item => `
        <a href="${item.href}?style=${style}&instance=${currentInstance.id}" class="${currentPage === item.href ? "active" : ""}">
          ${item.icon}
          <span>${item.title.split("与")[0].replace("今日", "")}</span>
        </a>
      `).join("");
      document.body.appendChild(mob);
    }

    // 注入移动端侧边抽屉与遮罩（含视觉方案切换）
    if (!document.querySelector(".mobile-menu-drawer")) {
      const backdrop = document.createElement("div");
      backdrop.className = "mobile-menu-backdrop";
      document.body.appendChild(backdrop);

      const drawer = document.createElement("aside");
      drawer.className = "mobile-menu-drawer";
      drawer.setAttribute("aria-label", "移动端快捷功能菜单");
      drawer.innerHTML = `
        <div class="drawer-header">
          <h3>DashuWeb 菜单</h3>
          <button type="button" class="drawer-close" aria-label="关闭菜单">✕</button>
        </div>
        <div class="drawer-links">
          <a href="home.html?style=${style}&instance=${currentInstance.id}" class="${currentPage === "home.html" ? "active" : ""}">今日工作台</a>
          <a href="scans.html?style=${style}&instance=${currentInstance.id}" class="${currentPage === "scans.html" ? "active" : ""}">扫描与持仓</a>
          <a href="association.html?style=${style}&instance=${currentInstance.id}" class="${currentPage === "association.html" ? "active" : ""}">账单与成交关联</a>
          <a href="instances.html?style=${style}&instance=${currentInstance.id}" class="${currentPage === "instances.html" ? "active" : ""}">实例与策略管理</a>
          <hr style="border:0;border-top:1px solid var(--line);margin:8px 0;">
          <a href="setup.html?style=${style}">＋ 新建实盘实例</a>
          <a href="design.html?style=${style}">📐 文字设计稿对照</a>
          <a href="instances.html?style=${style}#accounts">🏛 资金账号源维护</a>
          <a href="login.html?style=${style}" style="color:var(--red);">⏏ 退出演示</a>
        </div>
        <div class="drawer-style-box">
          <small>视觉密度</small>
          <div class="drawer-style-pills">
            <a href="?style=dense" data-drawer-style="dense" aria-current="${style === "dense" ? "page" : "false"}">B · 密集</a>
            <a href="?style=airy" data-drawer-style="airy" aria-current="${style === "airy" ? "page" : "false"}">A · 简洁</a>
          </div>
        </div>
      `;
      document.body.appendChild(drawer);

      drawer.querySelectorAll("[data-drawer-style]").forEach(link => {
        link.addEventListener("click", (e) => {
          e.preventDefault();
          const u = new URL(window.location.href);
          u.searchParams.set("style", link.dataset.drawerStyle);
          window.location.href = u.toString();
        });
      });

      const closeDrawer = () => {
        drawer.classList.remove("open");
        backdrop.classList.remove("open");
        document.body.style.overflow = "";
      };
      const openDrawer = () => {
        drawer.classList.add("open");
        backdrop.classList.add("open");
        document.body.style.overflow = "hidden";
      };

      drawer.querySelector(".drawer-close").addEventListener("click", closeDrawer);
      backdrop.addEventListener("click", closeDrawer);

      if (topActions && !topActions.querySelector(".mobile-menu-toggle")) {
        const toggleBtn = document.createElement("button");
        toggleBtn.type = "button";
        toggleBtn.className = "mobile-menu-toggle";
        toggleBtn.setAttribute("aria-label", "打开全局菜单");
        toggleBtn.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/></svg>`;
        toggleBtn.addEventListener("click", openDrawer);
        topActions.insertBefore(toggleBtn, topActions.firstChild);
      }
    }
  }

  // 保证所有同域站内链接携带当前 style 和 instance
  document.querySelectorAll("a[href]").forEach(link => {
    const href = link.getAttribute("href");
    if (!href || href.startsWith("#") || href.startsWith("javascript:") || href.startsWith("mailto:")) return;
    try {
      const target = new URL(link.href);
      if (target.origin === location.origin && target.pathname.endsWith(".html")) {
        if (!target.searchParams.has("style")) target.searchParams.set("style", style);
        if (!target.searchParams.has("instance") && currentInstance?.id) target.searchParams.set("instance", currentInstance.id);
        link.setAttribute("href", target.pathname.split("/").pop() + target.search + target.hash);
      }
    } catch (_) {}
  });

  // 用户头像菜单
  document.querySelectorAll(".avatar").forEach(btn => {
    btn.addEventListener("click", () => {
      const old = document.querySelector(".user-menu");
      if (old) { old.remove(); return; }
      const menu = document.createElement("div");
      menu.className = "user-menu";
      menu.innerHTML = `
        <a href="instances.html?style=${style}#accounts">资金账号源</a>
        <a href="design.html?style=${style}">文字设计稿</a>
        <a href="login.html?style=${style}">退出演示</a>
      `;
      btn.parentElement.appendChild(menu);
      document.addEventListener("click", (e) => {
        if (!btn.contains(e.target) && !menu.contains(e.target)) menu.remove();
      }, { once: true });
    });
  });

  // 重置演示数据按钮
  document.querySelectorAll("[data-reset-demo]").forEach(btn => {
    btn.addEventListener("click", () => {
      localStorage.removeItem(stateKey);
      alert("演示数据已重置为系统默认状态。");
      location.reload();
    });
  });

  // 导出全局命名空间供具体页面驱动使用
  window.DashuApp = {
    STRATEGIES,
    state,
    currentInstance,
    style,
    query: new URLSearchParams(window.location.search),
    writeState,
    readState
  };
})();
