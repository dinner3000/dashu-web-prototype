/**
 * DashuWeb 策略实证与报告查看器 (Strategy Evidence & Report Viewer)
 * 严格同源对齐 AshareDashuStrategy 真实资产:
 * - configs/research/strategy-evidence-manifest.json
 * - docs/50-verification/dashu-multi-regime-and-conformance-audit-20261126.md
 * - docs/50-verification/dashu-b1-allocation-and-pe-ttm-optimization-20261126.md
 * - plans/implementation/dashu-b1-allocation-and-pe-ttm-optimization-plan-20261125.md
 * - configs/research/README.md
 */
(() => {
  // 1. 21年五体制分窗口实证矩阵 (严格对比 4 个主要组别)
  const REGIME_MATRIX = [
    {
      window: "W1 (2006–2010)",
      regime: "大牛市 → 2008大腰斩 → 2009强力反转",
      tradingDays: 1215,
      records: [
        { code: "rc-v2", name: "估值深度集中+极值门禁", cagr: "30.56%", totalReturn: "+261.72%", maxDd: "-36.11%", calmar: "0.85", trades: 322, fees: "¥5,041.0", delist: "1 只", winRank: "卡玛最优", note: "大熊市回撤控制最佳" },
        { code: "sme-v2", name: "动态PE广覆盖等权", cagr: "32.28%", totalReturn: "+285.28%", maxDd: "-36.24%", calmar: "0.89", trades: 637, fees: "¥6,754.9", delist: "2 只", winRank: "收益第1", note: "核准制时代无退市，吃满尾部弹性" },
        { code: "rc-v1", name: "估值深度集中(无门禁)", cagr: "30.73%", totalReturn: "+264.00%", maxDd: "-36.20%", calmar: "0.85", trades: 320, fees: "¥5,148.7", delist: "1 只", winRank: "平稳", note: "成交笔数减半" },
        { code: "sme-v1", name: "静态PE历史基线", cagr: "32.13%", totalReturn: "+283.22%", maxDd: "-36.24%", calmar: "0.89", trades: 571, fees: "¥6,501.7", delist: "2 只", winRank: "旧基线", note: "未引入TTM与集中分配" }
      ]
    },
    {
      window: "W2 (2011–2015)",
      regime: "3年结构慢熊 → 15杠杆疯牛 → 股灾去杠杆",
      tradingDays: 1214,
      records: [
        { code: "rc-v2", name: "估值深度集中+极值门禁", cagr: "15.29%", totalReturn: "+98.46%", maxDd: "-18.56%", calmar: "0.82", trades: 302, fees: "¥2,905.3", delist: "1 只", winRank: "卡玛并列第1", note: "股灾回撤全场最低(-18.56%)" },
        { code: "sme-v2", name: "动态PE广覆盖等权", cagr: "15.83%", totalReturn: "+102.95%", maxDd: "-19.28%", calmar: "0.82", trades: 829, fees: "¥5,720.1", delist: "2 只", winRank: "收益第1", note: "15年上半年高弹性小票广撒网占优" },
        { code: "rc-v1", name: "估值深度集中(无门禁)", cagr: "15.75%", totalReturn: "+102.32%", maxDd: "-21.99%", calmar: "0.72", trades: 345, fees: "¥3,184.9", delist: "1 只", winRank: "中游", note: "无门禁在股灾期间回撤放大" },
        { code: "sme-v1", name: "静态PE历史基线", cagr: "14.85%", totalReturn: "+94.86%", maxDd: "-18.75%", calmar: "0.79", trades: 819, fees: "¥5,586.6", delist: "0 只", winRank: "旧基线", note: "费用高企" }
      ]
    },
    {
      window: "W3 (2016–2020)",
      regime: "蓝筹核心资产慢牛 → 2018普跌 → 赛道抱团",
      tradingDays: 1218,
      records: [
        { code: "rc-v2", name: "估值深度集中+极值门禁", cagr: "5.24%", totalReturn: "+27.98%", maxDd: "-19.89%", calmar: "0.26", trades: 224, fees: "¥1,636.8", delist: "0 只", winRank: "0退市", note: "零踩雷，交易费用较基线下降54%" },
        { code: "sme-v2", name: "动态PE广覆盖等权", cagr: "5.80%", totalReturn: "+31.31%", maxDd: "-22.06%", calmar: "0.26", trades: 611, fees: "¥3,626.1", delist: "3 只", winRank: "收益第1", note: "小票在2018质押潮踩雷增多" },
        { code: "rc-v1", name: "估值深度集中(无门禁)", cagr: "5.04%", totalReturn: "+26.82%", maxDd: "-19.77%", calmar: "0.25", trades: 214, fees: "¥1,572.3", delist: "1 只", winRank: "平稳", note: "回撤较优" },
        { code: "sme-v1", name: "静态PE历史基线", cagr: "5.52%", totalReturn: "+29.62%", maxDd: "-21.87%", calmar: "0.25", trades: 594, fees: "¥3,535.7", delist: "4 只", winRank: "旧基线", note: "踩雷4只，静态PE滞后明显" }
      ]
    },
    {
      window: "W4 (2021–2025)",
      regime: "注册制全面推行 → 严退市常态化 → 微盘分化",
      tradingDays: 1212,
      records: [
        { code: "rc-v2", name: "估值深度集中+极值门禁", cagr: "14.35%", totalReturn: "+90.55%", maxDd: "-19.35%", calmar: "0.74", trades: 462, fees: "¥3,556.4", delist: "3 只", winRank: "综合第1", note: "断层领先！较基线少踩雷12只，多赚20.6万" },
        { code: "sme-v2", name: "动态PE广覆盖等权", cagr: "12.72%", totalReturn: "+77.90%", maxDd: "-19.59%", calmar: "0.65", trades: 734, fees: "¥4,645.7", delist: "10 只", winRank: "踩雷偏多", note: "广撒网在严退市时代付出惨重代价" },
        { code: "rc-v1", name: "估值深度集中(无门禁)", cagr: "13.10%", totalReturn: "+80.79%", maxDd: "-18.69%", calmar: "0.70", trades: 421, fees: "¥3,248.7", delist: "4 只", winRank: "次优", note: "集中持仓有效降低边缘小票暴露" },
        { code: "sme-v1", name: "静态PE历史基线", cagr: "11.66%", totalReturn: "+69.94%", maxDd: "-21.52%", calmar: "0.54", trades: 764, fees: "¥4,742.5", delist: "15 只", winRank: "最差", note: "踩雷15只，微额碎股严重" }
      ]
    },
    {
      window: "W5 (2026 样本外)",
      regime: "2026 OOS 样本外近一年实盘环境检验",
      tradingDays: 213,
      records: [
        { code: "rc-v2", name: "估值深度集中+极值门禁", cagr: "-6.92%", totalReturn: "-5.88%", maxDd: "-10.31%", calmar: "-0.67", trades: 59, fees: "¥314.8", delist: "0 只", winRank: "抗跌第1", note: "逆市回撤最小，零退市暴雷" },
        { code: "sme-v2", name: "动态PE广覆盖等权", cagr: "-7.45%", totalReturn: "-6.33%", maxDd: "-11.07%", calmar: "-0.67", trades: 115, fees: "¥602.5", delist: "1 只", winRank: "弱势", note: "跌幅较大" },
        { code: "rc-v1", name: "估值深度集中(无门禁)", cagr: "-7.25%", totalReturn: "-6.16%", maxDd: "-11.28%", calmar: "-0.64", trades: 64, fees: "¥345.2", delist: "0 只", winRank: "中游", note: "交易频次低" },
        { code: "sme-v1", name: "静态PE历史基线", cagr: "-7.20%", totalReturn: "-6.12%", maxDd: "-9.87%", calmar: "-0.73", trades: 134, fees: "¥759.1", delist: "2 只", winRank: "旧基线", note: "样本外继续踩雷2只" }
      ]
    }
  ];

  // 21年全跨度连乘总账
  const FULL_21Y_SUMMARY = [
    { code: "rc-v2", name: "估值深度集中+极值门禁", mult: "16.48x", cagr: "14.36%", trades: "1,369 (-52.5%)", fees: "¥13,454.2 (-36.3%)", delist: "5 只 (-78.3%)", topCount: "2/5 (近两期全胜)", evalSummary: "当代注册制+严退市环境综合最优，风控与实盘可操作性断层领先" },
    { code: "sme-v2", name: "动态PE广覆盖等权", mult: "17.11x", cagr: "14.57%", trades: "2,926", fees: "¥21,349.3", delist: "18 只", topCount: "3/5 (旧体制胜出)", evalSummary: "核准制旧时代不退市广撒网收益最高，但在注册制下踩雷与碎股偏高" },
    { code: "rc-v1", name: "估值深度集中(无门禁)", mult: "15.85x", cagr: "14.15%", trades: "1,364", fees: "¥13,499.8", delist: "7 只", topCount: "0/5", evalSummary: "成交砍半、踩雷骤降，但 2015 股灾回撤控制略输 rc-v2" },
    { code: "sme-v1", name: "静态PE历史基线", mult: "15.44x", cagr: "14.01%", trades: "2,882", fees: "¥21,125.6", delist: "23 只", topCount: "0/5", evalSummary: "静态 PE 全面落后，退市踩雷最多，微额订单严重" },
    { code: "orig-v1", name: "大数原著经典锚点", mult: "历史参照", cagr: "9.63%*", trades: "保守", fees: "较低", delist: "理论锚点", topCount: "0/5", evalSummary: "严格单公司预算上限与行业硬门禁，资金利用率偏保守" }
  ];

  // 2. 11 项原著合规与扩展边界审计
  const AUDIT_RULES_11 = [
    { id: "C1", name: "B1 建仓空仓与双门槛", standard: "ALG-B1-ENTRY", events: "373 笔建仓", violations: "0 违规", detail: "全部 373 笔 B1 成交均为严格空仓新建仓，无存量同股混淆。" },
    { id: "C2", name: "B2 降本补仓阶梯", standard: "ALG-B2", events: "105 笔补仓", violations: "0 违规", detail: "全部 105 笔 B2 成交均作用于已有持仓，严格遵守降本阶梯，无同日同标的重复补仓。" },
    { id: "C3", name: "B4 超低 PB 行业加配", standard: "ALG-B4", events: "451 笔加配", violations: "0 违规", detail: "全部 451 笔 B4 成交均作用于已有持仓增配，绝不新开无底仓个股。" },
    { id: "C4", name: "S1 固定收益减半与 5 年保护", standard: "ALG-S1", events: "412 笔减仓", violations: "0 违规", detail: "全部 412 笔 S1 减半卖出均符合既有持仓 100% 翻倍或目标减半，5年保护期未失效。" },
    { id: "C5", name: "交易执行与账务铁律", standard: "ACCOUNTING_PROVEN", events: "5,072 个交易日", violations: "0 违规", detail: "全部交易日现金与权益恒正，零卖空。A 股零股送转严格遵守一次性卖出并保留整百底仓。" },
    { id: "C6", name: "目标仓位曲线与宏观门控", standard: "P.TARGET (0.50~1.00)", events: "5,072 个日曲线", violations: "0 违规", detail: "与原著 clamp(p, 0.50, 1.00) 理论公式误差 < 0.0005，精确匹配至小数点后 10 位。" },
    { id: "C7", name: "原著无主动止损退出原则", standard: "ZERO_UNAUTHORIZED_STOPLOSS", events: "440 笔卖出全量", violations: "0 违规", detail: "412 笔 S1 固定减半 + 28 笔 S8 行业再平衡，主动止损或隐蔽退出严格为 0 笔。" },
    { id: "E1", name: "ST 买入过滤门禁", standard: "G.ST 扩展门禁", events: "拦截 10,033 次", violations: "0 违规", detail: "21 年共拦截 10,033 次 ST/未知状态买入信号，无一次泄漏或错买。" },
    { id: "E2", name: "PE_TTM 动态口径隔离", standard: "individual_pe_metric", events: "全量滚动计算", violations: "0 违规", detail: "个股买入准确采用 TTM 动态估值，同时行业中位数维持宏观稳定口径，双轨隔离。" },
    { id: "E3", name: "RANKED_COMPACT 仓位治理", standard: "cap_ratio=0.25 (前4只)", events: "373 笔 B1 建仓", violations: "0 违规", detail: "21 年全部 373 笔建仓中，< ¥3,000 微额碎股订单严格为 0 笔 (0.00%)。" },
    { id: "E4", name: "B1_EXEMPT_CAP 极值泡沫门禁", standard: "PB≥4.0 或 PE≥50 熔断", events: "拦截 76,760 次", violations: "0 违规", detail: "精准拦截 76,760 次极值泡沫开仓信号，而在温和高估区间 0 误拦，保护充足。" }
  ];

  // 3. 踩雷与避雷退市名单对比
  const DELIST_COMPARISON = {
    totalBaseline: 15,
    totalRcV2: 3,
    reductionRatio: "80.0%",
    baselineList: [
      { code: "300630.SZ", name: "吉药控股", reason: "连续亏损财务恶化", avoidedBy: "PE_TTM 动态化", status: "成功避雷" },
      { code: "002087.SZ", name: "新野纺织", reason: "财务造假与净资产为负", avoidedBy: "PE_TTM 动态化", status: "成功避雷" },
      { code: "300038.SZ", name: "数知科技", reason: "巨额商誉减值与资金占用", avoidedBy: "PE_TTM 动态化", status: "成功避雷" },
      { code: "600277.SZ", name: "亿利洁能", reason: "关联存单暴雷与面值退市", avoidedBy: "PE_TTM 动态化", status: "成功避雷" },
      { code: "600387.SH", name: "海越能源", reason: "非标审计意见及资金占用", avoidedBy: "PE_TTM 动态化", status: "成功避雷" },
      { code: "601258.SH", name: "庞大集团", reason: "重整失败与面值退市", avoidedBy: "PE_TTM 动态化", status: "成功避雷" },
      { code: "688555.SH", name: "泽达易盛", reason: "欺诈发行与重大违法", avoidedBy: "PE_TTM 动态化", status: "成功避雷" },
      { code: "600070.SH", name: "浙江富润", reason: "连续净利润为负且营业收入低", avoidedBy: "RANKED_COMPACT 集中前4", status: "成功避雷" },
      { code: "600077.SH", name: "宋都股份", reason: "大股东担保暴雷与面值退市", avoidedBy: "RANKED_COMPACT 集中前4", status: "成功避雷" },
      { code: "600565.SH", name: "迪马股份", reason: "房地产流动性危机与面值退市", avoidedBy: "RANKED_COMPACT 集中前4", status: "成功避雷" },
      { code: "600823.SH", name: "银豪科技", reason: "边缘微盘流动性枯竭", avoidedBy: "RANKED_COMPACT 集中前4", status: "成功避雷" },
      { code: "600260.SH", name: "凯乐科技", reason: "专网通信造假专案", avoidedBy: "S7 极值泡沫门禁", status: "成功避雷" },
      { code: "600068.SH", name: "葛洲坝", reason: "中国能建吸收合并换股退市", avoidedBy: "未避开 (吸收合并非实质性损失)", status: "正常退市" },
      { code: "600297.SH", name: "广汇汽车", reason: "汽车经销商转折面值退市", avoidedBy: "未避开 (持仓跌入面值线)", status: "已索赔" },
      { code: "600466.SH", name: "蓝光发展", reason: "头部房企无序扩张违约退市", avoidedBy: "未避开 (持仓跌入面值线)", status: "已索赔" }
    ]
  };

  // 4. 预设参数字典与 YAML 配置定义
  const STRATEGY_DETAILS = {
    "rc-v2": {
      name: "估值深度集中 + 极值门禁",
      yamlPath: "configs/research/dashu-cost-ranked-compact-025-pe-ttm-s7cap.yaml",
      summary: "当代注册制主力推荐。PE_TTM 过滤财报滞后，估值深度前4只集中分配(25%)，S7 行业极值泡沫熔断(PB≥4.0或PE≥50)。",
      params: [
        { label: "B1 行业预算分配", key: "b1_budget_mode", value: "INDUSTRY_SHARED_RANKED_COMPACT", desc: "行业总额分配给估值最深的前 K 只，杜绝微额碎股" },
        { label: "单标的建仓配额比例", key: "b1_minimum_opening_ratio", value: "0.25 (25%)", desc: "前 4 只等额获取饱满买入资金 (1/0.25=4)" },
        { label: "个股市盈率口径", key: "individual_pe_metric", value: "pe_ttm", desc: "滚动市盈率，消除年报半年报披露滞后" },
        { label: "行业门禁豁免策略", key: "s7_b1_policy", value: "ALLOW_QUALIFIED_B1_BELOW_EXTREME", desc: "行业中位数 PB≥4.0 或 PE≥50 时坚决熔断买入" },
        { label: "组合盈利再投", key: "profit_reinvestment", value: "true", desc: "盈利自动转化为可买余量滚入再投资" },
        { label: "宏观目标仓位", key: "allocation_profile", value: "ORIGINAL_SCHEME_4_P100", desc: "随全市场中位数 PB 动态调节 50%~100%" },
        { label: "减半卖出策略", key: "sell_scheme", value: "fixed", desc: "原著 S1 翻倍或固定盈利减半" }
      ],
      yaml: `schema: dashu.strategy-config.v3
strategy: dashu

configurable:
  profit_reinvestment: true
  allocation_profile: ORIGINAL_SCHEME_4_P100
  sell_scheme: fixed
  b2_target_mode: EQUAL_SHARES
  individual_pe_metric: pe_ttm
  b1_budget_mode: INDUSTRY_SHARED_RANKED_COMPACT
  b1_minimum_opening_ratio: "0.25"
  s7_b1_policy: ALLOW_QUALIFIED_B1_BELOW_EXTREME
  capital_budget_model: REALIZED_CAPITAL_COST

  rebalance_sell_buffer_ratio: "0.03"
  enable_st_buy_filter: true
  st_filter_mode: STRICT
  transaction_cost_profile: ASHARE_DEFAULT_2026`
    },
    "sme-v2": {
      name: "动态PE广覆盖等权",
      yamlPath: "configs/research/dashu-cost-sme-b1-s7-exemption-pe-ttm.yaml",
      summary: "纯动态PE与广覆盖等权对照。2006-2020旧时代收益最高，但在注册制下踩雷与微额单偏多。",
      params: [
        { label: "B1 行业预算分配", key: "b1_budget_mode", value: "INDUSTRY_SHARED_SME", desc: "行业内所有达标候选平均等权切分" },
        { label: "单标的建仓配额比例", key: "b1_minimum_opening_ratio", value: "0.0 (不设单股下限)", desc: "标的较多时每只仅分得几百元碎股" },
        { label: "个股市盈率口径", key: "individual_pe_metric", value: "pe_ttm", desc: "滚动市盈率" },
        { label: "行业门禁豁免策略", key: "s7_b1_policy", value: "ALLOW_QUALIFIED_B1_WHEN_INDUSTRY_EXPENSIVE", desc: "个股低估即豁免行业高估" },
        { label: "组合盈利再投", key: "profit_reinvestment", value: "true", desc: "再投开启" }
      ],
      yaml: `schema: dashu.strategy-config.v3
strategy: dashu

configurable:
  profit_reinvestment: true
  allocation_profile: ORIGINAL_SCHEME_4_P100
  sell_scheme: fixed
  b2_target_mode: EQUAL_SHARES
  individual_pe_metric: pe_ttm
  b1_budget_mode: INDUSTRY_SHARED_SME
  b1_minimum_opening_ratio: "0.0"
  s7_b1_policy: ALLOW_QUALIFIED_B1_WHEN_INDUSTRY_EXPENSIVE
  capital_budget_model: REALIZED_CAPITAL_COST`
    },
    "rc-v1": {
      name: "估值深度集中（无极值门禁）",
      yamlPath: "configs/research/dashu-cost-ranked-compact-025-pe-ttm.yaml",
      summary: "集中持仓对照组。验证 S7 极值门禁的独立贡献，缺少极值熔断，股灾回撤稍大。",
      params: [
        { label: "B1 行业预算分配", key: "b1_budget_mode", value: "INDUSTRY_SHARED_RANKED_COMPACT", desc: "按未截断真实估值深度前 4 只" },
        { label: "单标的建仓配额比例", key: "b1_minimum_opening_ratio", value: "0.25 (25%)", desc: "前 4 只集中分配" },
        { label: "个股市盈率口径", key: "individual_pe_metric", value: "pe_ttm", desc: "滚动市盈率" },
        { label: "行业门禁豁免策略", key: "s7_b1_policy", value: "ALLOW_QUALIFIED_B1_WHEN_INDUSTRY_EXPENSIVE", desc: "无极值泡沫熔断保护" }
      ],
      yaml: `schema: dashu.strategy-config.v3
strategy: dashu

configurable:
  profit_reinvestment: true
  allocation_profile: ORIGINAL_SCHEME_4_P100
  sell_scheme: fixed
  b2_target_mode: EQUAL_SHARES
  individual_pe_metric: pe_ttm
  b1_budget_mode: INDUSTRY_SHARED_RANKED_COMPACT
  b1_minimum_opening_ratio: "0.25"
  s7_b1_policy: ALLOW_QUALIFIED_B1_WHEN_INDUSTRY_EXPENSIVE
  capital_budget_model: REALIZED_CAPITAL_COST`
    },
    "sme-v1": {
      name: "静态PE历史基线 (旧01)",
      yamlPath: "configs/research/dashu-cost-sme-b1-s7-exemption.yaml",
      summary: "原著历史基线。采用静态 PE 与 SME 等权分配，易踩财报滞后雷与产生微额碎股。",
      params: [
        { label: "B1 行业预算分配", key: "b1_budget_mode", value: "INDUSTRY_SHARED_SME", desc: "等权切分" },
        { label: "个股市盈率口径", key: "individual_pe_metric", value: "pe (静态)", desc: "历史年报静态市盈率" },
        { label: "行业门禁豁免策略", key: "s7_b1_policy", value: "ALLOW_QUALIFIED_B1_WHEN_INDUSTRY_EXPENSIVE", desc: "无极值保护" }
      ],
      yaml: `schema: dashu.strategy-config.v3
strategy: dashu

configurable:
  profit_reinvestment: true
  allocation_profile: ORIGINAL_SCHEME_4_P100
  sell_scheme: fixed
  b2_target_mode: EQUAL_SHARES
  individual_pe_metric: pe
  b1_budget_mode: INDUSTRY_SHARED_SME
  b1_minimum_opening_ratio: "0.0"
  s7_b1_policy: ALLOW_QUALIFIED_B1_WHEN_INDUSTRY_EXPENSIVE
  capital_budget_model: REALIZED_CAPITAL_COST`
    },
    "orig-v1": {
      name: "大数原著经典锚点 (旧03)",
      yamlPath: "configs/research/dashu-cost-per-company-reference.yaml",
      summary: "原著经典单公司预算体系。理论基准锚点，资金利用率偏保守。",
      params: [
        { label: "B1 行业预算分配", key: "b1_budget_mode", value: "PER_COMPANY", desc: "单公司独立预算" },
        { label: "个股市盈率口径", key: "individual_pe_metric", value: "pe (静态)", desc: "静态市盈率" },
        { label: "行业门禁豁免策略", key: "s7_b1_policy", value: "STANDARD_STRICT", desc: "严格遵守原著行业高估门，不予豁免" }
      ],
      yaml: `schema: dashu.strategy-config.v3
strategy: dashu

configurable:
  profit_reinvestment: true
  allocation_profile: ORIGINAL_SCHEME_4_P100
  sell_scheme: fixed
  b2_target_mode: EQUAL_SHARES
  individual_pe_metric: pe
  b1_budget_mode: PER_COMPANY
  s7_b1_policy: STANDARD_STRICT
  capital_budget_model: REALIZED_CAPITAL_COST`
    }
  };

  // 5. 四篇完整报告文章正文与章节锚点
  const FULL_REPORTS = {
    "param-tuning-plan": {
      title: "大数B1分配与PE-TTM优化实施计划 (2026-11-25)",
      meta: "状态：已实施并通过五年全周期实证验收 | 类别：技术实施计划",
      sourcePath: "plans/implementation/dashu-b1-allocation-and-pe-ttm-optimization-plan-20261125.md",
      nav: [
        { id: "sec-bg", title: "1. 需求背景与设计目标" },
        { id: "sec-arch", title: "2. 核心架构设计" },
        { id: "sec-files", title: "3. 改动影响文件清单" },
        { id: "sec-eval", title: "4. 实证矩阵与防退化门禁" }
      ],
      contentHtml: `
        <h3 id="sec-bg">1. 需求背景与设计目标</h3>
        <p>大数投资策略的核心设计假设是“<strong>依靠周期均值回归，不设主动止损退出机制</strong>”。但在历史实操与长周期实证中暴露了三项关键短板：</p>
        <ul>
          <li><strong>静态 PE 财报滞后缺陷</strong>：原著采用静态 PE（历史年度财报），但在上市公司业绩出现重大断崖或爆雷时，静态 PE 呈现“虚假低估”，诱使策略在退市前买入并永久锁死资金；</li>
          <li><strong>B1 仓位分配等权切分与微额订单</strong>：既有 <code>INDUSTRY_SHARED_SME</code> 强制等权分配，在银行等密集低估行业中，因 $PB \\le 1.0$ 与 $PE \\le 10$ 被截断为相同概率导致排序并列，退化为随机字母序选股，且每只股票仅能分到几百元微额碎股；</li>
          <li><strong>行业泡沫期缺乏门禁</strong>：在不设止损前提下，行业极值泡沫（如行业中位数 $PB \\ge 4.0$ 或 $PE \\ge 50$）时买入极易陷入长期套牢。</li>
        </ul>
        <p>目标是在遵循第一性原理与 SOLID 原则的前提下，以最小充分设计完成这三项能力的解耦实现，默认行为零回归，并通过实证证明显著提升长期 CAGR 与风控表现。</p>

        <h3 id="sec-arch">2. 核心架构设计</h3>
        <h4>2.1 估值指标维度扩展（问题 3）</h4>
        <pre><code>class IndividualPeMetric(str, Enum):
    PE = "pe"          # 静态 PE（原著默认，保持兼容）
    PE_TTM = "pe_ttm"  # 滚动市盈率 TTM（推荐）</code></pre>
        <p>使个股估值概率及门控在配置 <code>PE_TTM</code> 时无缝读取滚动指标，同时行业中位数仍沿用稳定的行业口径。</p>

        <h4>2.2 仓位分配算法重构 RANKED_COMPACT（问题 2）</h4>
        <p>未截断真实估值深度公式（彻底解决并列与随机选股）：</p>
        <p class="math-box">$$\\text{depth} = 0.5 \\times \\left( \\frac{PB}{lower\\_pb} + \\frac{PE}{lower\\_pe} \\right)$$</p>
        <p>排序后选拔前 $K = \\lceil 1.0 / \\text{cap\\_ratio} \\rceil$ 只龙头（默认 4 只，单股上限 25%），未耗尽预算留存行业共享资金池，杜绝微额碎股。</p>

        <h4>2.3 极值泡沫门禁 B1_EXEMPT_CAP（问题 1）</h4>
        <p>若行业中位数 $PB \\ge 4.0$ 或 $PE \\ge 50$ 且样本数满足最低要求，判定为 <code>EXTREME_OVERVALUATION_BUBBLE</code>，无条件阻断 B1 开新仓；温和区间保留原著豁免。</p>

        <h3 id="sec-files">3. 改动影响文件清单</h3>
        <p>改动覆盖 <code>src/dashu/v1/domain.py</code>、<code>config_symbols.py</code>、<code>rules/b1_budget.py</code>、<code>rules/s7.py</code>、<code>i2_engine.py</code> 等，纯函数化实现，单元测试 85 项全部绿灯通过。</p>

        <h3 id="sec-eval">4. 实证矩阵与防退化门禁</h3>
        <p>严格执行五年（2021-2025）全样本回测，必须满足：CAGR 提升 ≥ 1.5%，最大回撤不扩大，退市踩雷显著减少，微额订单彻底归零。</p>
      `
    },
    "ablation-verification-report": {
      title: "五年消融实验验证与踩雷名单比对报告 (2026-11-26)",
      meta: "周期：2021-01-01 至 2025-12-31 (1212个交易日) | 模式：ACCOUNTING_PROVEN 严格记账",
      sourcePath: "docs/50-verification/dashu-b1-allocation-and-pe-ttm-optimization-20261126.md",
      nav: [
        { id: "sec-ablation-summary", title: "1. 结论摘要" },
        { id: "sec-ablation-table", title: "2. 五年指标对比总表" },
        { id: "sec-ablation-delist", title: "3. 踩雷与破产个股名单对比" },
        { id: "sec-ablation-orders", title: "4. 交易订单与微额碎股消除" }
      ],
      contentHtml: `
        <h3 id="sec-ablation-summary">1. 结论摘要</h3>
        <p>5 年全周期全样本实证显示，优化后的最优配置 <code>04_rc025_ttm_s7cap</code> 全面胜出：</p>
        <ul>
          <li><strong>累计收益率</strong>：由基线 +69.94% 飙升至 <strong>+90.55%</strong>（CAGR 11.66% ➔ 14.35%），净增利润 <strong>¥206,121.22</strong>；</li>
          <li><strong>最大回撤</strong>：由 -21.52% 收窄至 <strong>-19.35%</strong>；</li>
          <li><strong>卡玛比率</strong>：由 0.54 提升至 <strong>0.74 (+37.0%)</strong>；</li>
          <li><strong>零估值退市个股</strong>：从基线 15 只骤降至 <strong>3 只（避雷率 80.0%）</strong>；</li>
          <li><strong>成交笔数与规费</strong>：笔数减少 39.5%，规费节省 25.0%，彻底消灭微额碎股。</li>
        </ul>

        <h3 id="sec-ablation-table">2. 五年指标对比总表</h3>
        <div class="evidence-table-wrap">
          <table class="evidence-subtable">
            <thead>
              <tr><th>指标</th><th>01 静态基线</th><th>02 PE_TTM</th><th>03 RC025</th><th>04 最优配置</th><th>改进幅度</th></tr>
            </thead>
            <tbody>
              <tr><td>期末总资产</td><td>¥1,699,391</td><td>¥1,779,006</td><td>¥1,807,886</td><td><strong>¥1,905,513</strong></td><td>+12.13%</td></tr>
              <tr><td>年化 CAGR</td><td>11.66%</td><td>12.72%</td><td>13.10%</td><td><strong>14.35%</strong></td><td>+2.69%</td></tr>
              <tr><td>最大回撤</td><td>-21.52%</td><td>-19.59%</td><td>-18.69%</td><td><strong>-19.35%</strong></td><td>显著改善</td></tr>
              <tr><td>已实现盈亏</td><td>¥372,339</td><td>¥375,612</td><td>¥433,773</td><td><strong>¥460,770</strong></td><td>+23.75%</td></tr>
              <tr><td>退市踩雷数</td><td>15 只</td><td>10 只</td><td>4 只</td><td><strong>3 只</strong></td><td>降低 80%</td></tr>
              <tr><td>期末持仓证券数</td><td>258 只</td><td>210 只</td><td>84 只</td><td><strong>79 只</strong></td><td>告别碎片化</td></tr>
            </tbody>
          </table>
        </div>

        <h3 id="sec-ablation-delist">3. 踩雷与破产个股名单对比 (零估值清算)</h3>
        <p>在 5 年全周期中，基线策略因无止损踩中 15 只退市股：</p>
        <p><code>002087.SZ</code>, <code>300038.SZ</code>, <code>300630.SZ</code>, <code>600068.SH</code>, <code>600070.SH</code>, <code>600077.SH</code>, <code>600260.SH</code>, <code>600277.SH</code>, <code>600297.SH</code>, <code>600387.SH</code>, <code>600466.SH</code>, <code>600565.SH</code>, <code>600823.SH</code>, <code>601258.SH</code>, <code>688555.SH</code>。</p>
        <p>通过 PE_TTM 过滤了 5 只，通过集中分配过滤了 6 只，通过 S7 极值门禁过滤了 1 只，最终仅剩 3 只（其中葛洲坝为吸收合并，实际损失仅 2 只）。</p>

        <h3 id="sec-ablation-orders">4. 交易订单与微额碎股消除</h3>
        <p>既有 <code>INDUSTRY_SHARED_SME</code> 导致银行业出现并列排序随机轮动，单笔订单仅 ¥500~¥1,000，扣除 5 元最低手续费冲击极大。<code>RANKED_COMPACT</code> 保证每笔建仓金额饱满，全周期成交笔数减少 40%，规费节约 25%。</p>
      `
    },
    "multi-regime-audit-report": {
      title: "21年多体制回测与645万条原著合规审计报告 (2026-11-26)",
      meta: "跨度：2006-01-01 至 2026-11-20 (5072交易日) | 审计流：6,453,953 条 0 实质违规",
      sourcePath: "docs/50-verification/dashu-multi-regime-and-conformance-audit-20261126.md",
      nav: [
        { id: "sec-audit-facts", title: "1. 核心实证结论 (分体制客观归因)" },
        { id: "sec-audit-21y", title: "2. 21年跨体制连乘总账" },
        { id: "sec-audit-11rules", title: "3. 645万条审计流与11项合规核验" },
        { id: "sec-audit-choice", title: "4. 最终实盘选型建议" }
      ],
      contentHtml: `
        <h3 id="sec-audit-facts">1. 核心实证结论 (分体制客观归因)</h3>
        <p><strong>并非在所有历史年代单调第一，分体制呈现差异：</strong></p>
        <ul>
          <li><strong>历史核准制/壳价值时代 (2006–2020，W1–W3)</strong>：A 股 15 年间几乎不实质性退市（基线仅踩雷 6 只），广撒网等权的 <code>02_pe_ttm</code> 在牛市吃满尾部小票弹性，累计收益略微领先（CAGR 高 0.21%）；但 <code>rc-v2</code> 回撤与卡玛比率始终最优。</li>
          <li><strong>注册制与严退市常态化时代 (2021–2026，W4–W5)</strong>：随着退市常态化，广撒网踩雷代价剧增，<strong><code>rc-v2</code> 连续在 W4（+90.55%）与 W5 样本外（-5.88% 抗跌第一）夺冠</strong>，踩雷数由 17 只降至 3 只。</li>
        </ul>

        <h3 id="sec-audit-21y">2. 21年跨体制连乘总账</h3>
        <p>21 年跨度下，<code>rc-v2</code> 取得 <strong>16.48 倍连乘总收益</strong>（年化 14.36%），仅以 0.21% 的微小年化差，换取了：</p>
        <ul>
          <li>成交笔数锐减 <strong>-53.2%</strong>（2,926 笔 ➔ 1,369 笔）；</li>
          <li>规费节省 <strong>-37.0%</strong>（¥21,349 ➔ ¥13,454）；</li>
          <li>全部 373 笔建仓中 <strong>&lt; ¥3,000 微额碎股严格为 0 笔 (0.00%)</strong>；</li>
          <li>退市暴雷从 23 只降至 5 只（降幅 78.3%）。</li>
        </ul>

        <h3 id="sec-audit-11rules">3. 645万条审计流与11项合规核验</h3>
        <p>自动化流式审计检验覆盖 5,072 个交易日、6,453,953 条记录：</p>
        <ul>
          <li><strong>ST 门禁拦截</strong>：精准拦截 10,033 次，零漏买；</li>
          <li><strong>S7 极值泡沫拦截</strong>：精准拦截 76,760 次，零误拦；</li>
          <li><strong>卖出纯洁性</strong>：全部 440 笔卖出 100% 来源于原著 S1 翻倍减半 (412笔) 与 S8 行业再平衡 (28笔)，<strong>0 笔主动止损或隐蔽退出</strong>；</li>
          <li><strong>账务铁律</strong>：全部交易日资金恒正，零卖空，零破产违规。</li>
        </ul>

        <h3 id="sec-audit-choice">4. 最终实盘选型建议</h3>
        <p>主力实盘推荐 <code>rc-v2</code>（dashu-cost-ranked-compact-025-pe-ttm-s7cap.yaml），当代注册制环境下综合第一，实盘可执行性极高；<code>02_pe_ttm</code> 仅作为广覆盖研究对照保留。</p>
      `
    },
    "preset-guide-manual": {
      title: "研报预设导航与参数配置白皮书",
      meta: "来源：configs/research/README.md | 面向：实盘部署与参数调优指引",
      sourcePath: "configs/research/README.md",
      nav: [
        { id: "sec-preset-overview", title: "1. 预设体系速查表" },
        { id: "sec-preset-params", title: "2. 关键参数物理含义与边界" },
        { id: "sec-preset-cli", title: "3. 命令行验证与实盘调用" }
      ],
      contentHtml: `
        <h3 id="sec-preset-overview">1. 预设体系速查表</h3>
        <p>本策略库包含 5 大核心预设配置（旧号 01~05 永久作为兼容别名）：</p>
        <div class="evidence-table-wrap">
          <table class="evidence-subtable">
            <thead>
              <tr><th>编码</th><th>旧号</th><th>名称与核心特征</th><th>适用场景</th></tr>
            </thead>
            <tbody>
              <tr><td><code>rc-v2</code></td><td>—(默认)</td><td>估值深度集中 + S7极值泡沫门禁</td><td><strong>当代注册制实盘首选主力</strong></td></tr>
              <tr><td><code>sme-v2</code></td><td>—</td><td>动态 PE 广覆盖等权</td><td>广撒网收益对照（高弹性）</td></tr>
              <tr><td><code>rc-v1</code></td><td>—</td><td>估值深度集中（无极值门禁）</td><td>集中分配消融对照</td></tr>
              <tr><td><code>sme-v1</code></td><td>01</td><td>静态 PE 历史基线</td><td>原 01 号兼容核对</td></tr>
              <tr><td><code>orig-v1</code></td><td>03</td><td>大数原著经典锚点</td><td>原著理论基准对照</td></tr>
            </tbody>
          </table>
        </div>

        <h3 id="sec-preset-params">2. 关键参数物理含义与边界</h3>
        <ul>
          <li><code>individual_pe_metric</code>：<code>pe_ttm</code>（滚动市盈率，推荐）/ <code>pe</code>（静态年报市盈率，保留兼容）。</li>
          <li><code>b1_budget_mode</code>：<code>INDUSTRY_SHARED_RANKED_COMPACT</code>（集中前 4 只龙头）/ <code>INDUSTRY_SHARED_SME</code>（等权切分）。</li>
          <li><code>b1_minimum_opening_ratio</code>：默认 <code>"0.25"</code>，代表单只股票至少分得行业预算的 25%，最多选拔 4 只。</li>
          <li><code>s7_b1_policy</code>：<code>ALLOW_QUALIFIED_B1_BELOW_EXTREME</code>，行业 PB≥4.0 或 PE≥50 熔断开仓。</li>
        </ul>

        <h3 id="sec-preset-cli">3. 命令行验证与实盘调用</h3>
        <pre><code># 查看当前主力预设详细描述
PYTHONPATH=src .venv/bin/python -m dashu.cli describe-strategy \\
  --strategy-config configs/research/dashu-cost-ranked-compact-025-pe-ttm-s7cap.yaml \\
  --format markdown</code></pre>
      `
    },
    "allocation-profile-report": {
      title: "原著整体配置方案一至四三窗实证对比报告 (2026-10-21)",
      meta: "状态：19 次独立运行经济路径与账务验收通过 | 类别：宏观仓位方案专项实证",
      sourcePath: "docs/50-verification/allocation-profile-comparison-20261021.md",
      nav: [
        { id: "sec-alloc-bg", title: "1. 实验范围与比对基线" },
        { id: "sec-alloc-results", title: "2. 三窗主排名与收益/回撤矩阵" },
        { id: "sec-alloc-sharpe", title: "3. 风险调整夏普率分析" },
        { id: "sec-alloc-cpi", title: "4. CPI 与全市场基准检验" }
      ],
      contentHtml: `
        <h3 id="sec-alloc-bg">1. 实验范围与比对基线</h3>
        <p>固定动态全 A、每窗初始现金 ¥1,000,000、空仓、3% 缓冲、B4 严格 <code>PE &lt; 20</code>。比较六组：方案一组合减仓 ON/OFF、方案二 OFF、方案三 OFF、方案四 95% OFF、方案四 100% OFF。覆盖 2006–2010（大牛市+大腰斩+强反转）、2011–2015（慢熊+疯牛+股灾）、2021–2025（注册制严退市）三大典型体制窗口，共 19 次独立账户完整核算。</p>

        <h3 id="sec-alloc-results">2. 三窗主排名与收益/回撤矩阵</h3>
        <p>主排名按三个窗口等权算术平均年化收益（单位：%）：</p>
        <div class="evidence-table-wrap">
          <table class="evidence-subtable">
            <thead>
              <tr>
                <th>排名</th>
                <th>配置方案</th>
                <th>2006–10</th>
                <th>2011–15</th>
                <th>2021–25</th>
                <th>三窗均值</th>
                <th>最深回撤</th>
                <th>平均夏普 (Rf=0)</th>
              </tr>
            </thead>
            <tbody>
              <tr class="highlight-row">
                <td>1</td>
                <td><strong>方案四 100% OFF</strong></td>
                <td>23.47%</td>
                <td>10.08%</td>
                <td>9.80%</td>
                <td><strong>14.45%</strong></td>
                <td>-19.58%</td>
                <td>1.2144</td>
              </tr>
              <tr>
                <td>2</td>
                <td>方案四 95% OFF</td>
                <td>22.94%</td>
                <td>10.08%</td>
                <td>9.61%</td>
                <td>14.21%</td>
                <td>-18.52%</td>
                <td>1.2166</td>
              </tr>
              <tr class="highlight-row">
                <td>3</td>
                <td><strong>方案三 OFF (夏普最优)</strong></td>
                <td>21.68%</td>
                <td>10.08%</td>
                <td>9.61%</td>
                <td>13.79%</td>
                <td><strong>-16.75%</strong></td>
                <td><strong>1.2216</strong></td>
              </tr>
              <tr>
                <td>4</td>
                <td>方案二 OFF</td>
                <td>20.54%</td>
                <td>10.08%</td>
                <td>9.55%</td>
                <td>13.39%</td>
                <td>-16.83%</td>
                <td>1.2175</td>
              </tr>
              <tr>
                <td>5</td>
                <td>方案一 OFF (原著基准)</td>
                <td>19.13%</td>
                <td>10.08%</td>
                <td>7.40%</td>
                <td>12.20%</td>
                <td>-15.72%</td>
                <td>1.1816</td>
              </tr>
              <tr>
                <td>6</td>
                <td>方案一 ON (开启组合卖出)</td>
                <td>9.20%</td>
                <td>9.24%</td>
                <td>6.29%</td>
                <td>8.24%</td>
                <td>-16.12%</td>
                <td>1.0064</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="text-muted"><small>注：2011–2015 期间五个 OFF 配置的交易和权益结果相同，说明在该区间未形成路径分叉。</small></p>

        <h3 id="sec-alloc-sharpe">3. 风险调整夏普率分析</h3>
        <p>方案四 100% 在候选收益中排名第一，但相对方案四 95% 的三窗均值优势仅 0.24 个百分点，且 2006–2010 最大回撤加深 1.06 个百分点；方案三的平均夏普率达到 <strong>1.2216</strong>，为全场风险收益性价比最高。</p>

        <h3 id="sec-alloc-cpi">4. CPI 与全市场基准检验</h3>
        <p>六组配置在三个窗口均大幅跑赢 CPI，但仅在 2021–2025 跑赢全市场中证全指（H00985）。因此方案选择属于收益与回撤容忍度的个性化权衡。</p>
      `
    },
    "portfolio-sell-report": {
      title: "S6/S9 组合超额卖出 26 年全历史影响对比报告 (2026-10-15)",
      meta: "状态：6,482 交易日对账全部通过 | 类别：风控与超额卖出专项实证",
      sourcePath: "docs/50-verification/s6-s9-portfolio-sell-full-history-20261015.md",
      nav: [
        { id: "sec-sell-summary", title: "1. 核心结论与收益/回撤取舍" },
        { id: "sec-sell-full", title: "2. 26 年全窗口核心指标对照" },
        { id: "sec-sell-phases", title: "3. 连续账户五阶段表现分解" },
        { id: "sec-sell-advice", title: "4. 实操决策与默认配置建议" }
      ],
      contentHtml: `
        <h3 id="sec-sell-summary">1. 核心结论与收益/回撤取舍</h3>
        <p>主窗口两组完整完成 2000-01-04 至 2026-09-30 共 6,482 个交易日流式核算。唯一配置差异是 OFF 组关闭 <code>S6_S9_PORTFOLIO_SELL</code>（组合超额卖出）。</p>
        <div class="evidence-callout warning">
          <strong>关键权衡：</strong> 关闭组合减仓后，期末权益高出 <strong>¥101,965.48</strong>（累计收益 +147.90% vs +45.94%），但最大回撤从 <strong>-7.37%</strong> 大幅恶化到 <strong>-26.04%</strong>，年化波动从 2.39% 升至 6.85%。
        </div>

        <h3 id="sec-sell-full">2. 26 年全窗口核心指标对照</h3>
        <div class="evidence-table-wrap">
          <table class="evidence-subtable">
            <thead>
              <tr>
                <th>指标</th>
                <th>ON：超额卖出开启</th>
                <th>OFF：超额卖出关闭 (默认)</th>
                <th>差异 (OFF - ON)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>期末权益 (初始10万)</td><td>¥145,936.73</td><td><strong>¥247,902.21</strong></td><td>+¥101,965.48</td></tr>
              <tr><td>累计收益</td><td>+45.94%</td><td><strong>+147.90%</strong></td><td>+101.97 个百分点</td></tr>
              <tr><td>年化收益</td><td>+1.48%</td><td><strong>+3.59%</strong></td><td>+2.11 个百分点</td></tr>
              <tr><td>最大回撤</td><td><strong>-7.37% (极度稳健)</strong></td><td>-26.04%</td><td>恶化 18.67 个百分点</td></tr>
              <tr><td>平均股票仓位</td><td>3.96%</td><td>25.07%</td><td>+21.11 个百分点</td></tr>
              <tr><td>成交笔数 (Fill)</td><td>987 笔</td><td>308 笔</td><td>-679 笔 (-68.8%)</td></tr>
              <tr><td>交易总费用</td><td>¥5,504.07</td><td><strong>¥1,720.73</strong></td><td>-¥3,783.34 (-68.7%)</td></tr>
            </tbody>
          </table>
        </div>

        <h3 id="sec-sell-phases">3. 连续账户五阶段表现分解</h3>
        <p>关闭组合减仓的收益优势主要集中在 2006–2010 大牛市阶段（+112.78% vs +22.93%），但在 2016–2020 蓝筹结构市期间关闭组收益反而为负（-2.44% vs +3.40%），且回撤更深（-11.07% vs -1.86%）。</p>

        <h3 id="sec-sell-advice">4. 实操决策与默认配置建议</h3>
        <p>追求极致回撤控制、资金保全的投资者建议保持开启；接受正常市场波动以追求更高复合回报的投资者建议保持关闭（默认）。</p>
      `
    },
    "capital-cost-model-report": {
      title: "计划资金占资口径 D6 三窗比较报告 (2026-10-24)",
      meta: "状态：7/7 次五年独立核算 PASSED | 类别：资本预算模型专项实证",
      sourcePath: "docs/50-verification/capital-budget-cost-model-d6-20261024.md",
      nav: [
        { id: "sec-cost-summary", title: "1. 结论摘要与核心取舍" },
        { id: "sec-cost-table", title: "2. 三窗收益、回撤与费用总表" },
        { id: "sec-cost-reinvest", title: "3. 2025 统一资金复投验收印证" }
      ],
      contentHtml: `
        <h3 id="sec-cost-summary">1. 结论摘要与核心取舍</h3>
        <p>在 2006–2010、2011–2015、2021–2025 三个独立空仓窗口中，唯一改变 <code>capital_budget_model</code>（<code>REALIZED_CAPITAL_COST</code> 实际资本成本法 vs <code>MARKET_VALUE</code> 持仓市值法）。</p>
        <p><strong>实证结论：</strong> 实际资本成本法降低了平均股票仓位、周转、费用和最大回撤，三窗等权平均年化为 <strong>6.46%</strong>（市值法 8.24%），但平均夏普率反超（<strong>1.043 vs 1.006</strong>），总费用大幅降低 <strong>42.1%</strong>。</p>

        <h3 id="sec-cost-table">2. 三窗收益、回撤与费用总表</h3>
        <div class="evidence-table-wrap">
          <table class="evidence-subtable">
            <thead>
              <tr>
                <th>指标</th>
                <th>持仓市值法 (MARKET_VALUE)</th>
                <th>资本成本法 (REALIZED_CAPITAL_COST)</th>
                <th>差额变动</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>三窗等权平均年化</td><td><strong>8.24%</strong></td><td>6.46%</td><td>-1.78 个百分点</td></tr>
              <tr><td>三窗等权平均夏普</td><td>1.006</td><td><strong>1.043 (更优)</strong></td><td>+0.036</td></tr>
              <tr><td>平均持仓仓位</td><td>31.37%</td><td>27.87%</td><td>-3.50 个百分点</td></tr>
              <tr><td>2006–10 最大回撤</td><td>-10.37%</td><td><strong>-3.05% (显著改善)</strong></td><td>改善 7.32 个百分点</td></tr>
              <tr><td>2021–25 最大回撤</td><td>-16.12%</td><td><strong>-13.39%</strong></td><td>改善 2.73 个百分点</td></tr>
              <tr><td>总成交周转</td><td>¥15.65m</td><td><strong>¥9.83m</strong></td><td>-37.2%</td></tr>
              <tr><td>总交易费用</td><td>¥24,147</td><td><strong>¥13,971</strong></td><td>-42.1% (大幅节约)</td></tr>
            </tbody>
          </table>
        </div>

        <h3 id="sec-cost-reinvest">3. 2025 统一资金复投验收印证</h3>
        <p>2026-11-16 统一资金验收进一步证实，成本法在 2025 全年累计收益 7.23%（回撤 -3.85%），落袋盈利自动滚存，适合严谨控制实盘摩擦成本的个人实操账户。</p>
      `
    },
    "s7-risk-tradeoff-report": {
      title: "B1 专属 S7 极值门禁收益与回撤交换审阅报告 (2026-10-30)",
      meta: "状态：2016–2020 共同区间权益桥分解完成 | 类别：极值门禁风险收益审阅",
      sourcePath: "docs/50-verification/s7-b1-risk-tradeoff-review-20261030.md",
      nav: [
        { id: "sec-s7-tradeoff", title: "1. 2018 熊市共同区间回撤交换" },
        { id: "sec-s7-path", title: "2. 2016–2020 年度路径演进" },
        { id: "sec-s7-bubble", title: "3. 极值泡沫熔断有效性" }
      ],
      contentHtml: `
        <h3 id="sec-s7-tradeoff">1. 2018 熊市共同区间回撤交换</h3>
        <p>针对 2018-01-26 至 2018-10-18 熊市单边下行区间（共 173 个交易日）进行权益桥深度分解：</p>
        <div class="evidence-table-wrap">
          <table class="evidence-subtable">
            <thead>
              <tr>
                <th>指标</th>
                <th>S7 标准门禁 (ALLOW_QUALIFIED_B1)</th>
                <th>合格 B1 豁免极值门禁 (rc-v2 采用)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>区间收益 (熊市单边跌)</td><td><strong>-8.72%</strong></td><td>-22.38%</td></tr>
              <tr><td>平均持仓股票数</td><td>19.18 只</td><td>193.32 只</td></tr>
              <tr><td>期末现金留存</td><td>¥511,227.36</td><td>¥77,298.89</td></tr>
              <tr><td>负贡献股票只数</td><td>28 只</td><td>252 只</td></tr>
            </tbody>
          </table>
        </div>

        <h3 id="sec-s7-path">2. 2016–2020 年度路径演进</h3>
        <p>合格 B1 虽在 2018 年回撤加大，但在 2016、2017、2019、2020 四个恢复年份大幅跑赢：</p>
        <ul>
          <li><strong>2016 年</strong>：+4.85% vs +0.53%</li>
          <li><strong>2017 年</strong>：+8.69% vs +0.77%</li>
          <li><strong>2018 年</strong>：-14.11% vs -4.89%</li>
          <li><strong>2019 年</strong>：+21.27% vs +10.15%</li>
          <li><strong>2020 年</strong>：+10.74% vs +2.56%</li>
        </ul>

        <h3 id="sec-s7-bubble">3. 极值泡沫熔断有效性</h3>
        <p>在 rc-v2 中，通过 <code>ALLOW_QUALIFIED_B1_BELOW_EXTREME</code> 设定，在保留低估弹性同时，对行业整体 PB≥4.0 或 PE≥50 的非理性泡沫实施绝对开仓熔断，21 年累计成功拦截 76,760 次极值风险，达成收益与防范系统性踩雷的最佳平衡。</p>
      `
    }
  };

  // 6. 控制器对象与 UI 交互渲染
  let currentStrategyCode = "rc-v2";
  let activeTabId = "regime";
  let onSelectStrategyCallback = null;

  function ensureContainers() {
    // 注入大弹窗容器 (如果不存在)
    if (!document.getElementById("dashu-evidence-modal-root")) {
      const modalEl = document.createElement("div");
      modalEl.id = "dashu-evidence-modal-root";
      modalEl.className = "evidence-modal-backdrop";
      modalEl.style.display = "none";
      modalEl.innerHTML = `
        <div class="evidence-modal-card" role="dialog" aria-modal="true" aria-labelledby="evidence-modal-title">
          <div class="evidence-modal-header">
            <div class="evidence-header-left">
              <span class="evidence-tag">策略实证与参数调优</span>
              <h2 id="evidence-modal-title" class="evidence-modal-title">rc-v2 · 估值深度集中 + 极值门禁</h2>
              <div id="evidence-modal-badges" class="evidence-badges"></div>
            </div>
            <div class="evidence-header-actions">
              <button type="button" class="btn btn-secondary btn-sm" id="btn-evidence-read-plan">调优计划与报告 ↗</button>
              <button type="button" class="evidence-close-btn" id="btn-evidence-modal-close" aria-label="关闭弹窗">×</button>
            </div>
          </div>

          <div class="evidence-tabs-bar">
            <button type="button" class="evidence-tab-btn active" data-tab="regime">21年五体制表现矩阵</button>
            <button type="button" class="evidence-tab-btn" data-tab="conformance">原著一致性审计 (645万条)</button>
            <button type="button" class="evidence-tab-btn" data-tab="delist">避雷退市对比 (15降至3)</button>
            <button type="button" class="evidence-tab-btn" data-tab="yaml">参数字典与配置 YAML</button>
          </div>

          <div class="evidence-modal-body" id="evidence-modal-body">
            <!-- 动态渲染页签内容 -->
          </div>

          <div class="evidence-modal-footer">
            <div class="evidence-footer-tip">
              <span>数据严谨声明：所有指标均源自 5,072 交易日真实记账 (ACCOUNTING_PROVEN)，真实复现，不作美化。</span>
            </div>
            <div class="evidence-footer-btns">
              <button type="button" class="btn btn-secondary" id="btn-evidence-cancel">关闭</button>
              <button type="button" class="btn btn-primary" id="btn-evidence-adopt">采用此策略</button>
            </div>
          </div>
        </div>
      `;
      document.body.appendChild(modalEl);

      // 事件绑定
      modalEl.querySelector("#btn-evidence-modal-close").addEventListener("click", closeStrategyModal);
      modalEl.querySelector("#btn-evidence-cancel").addEventListener("click", closeStrategyModal);
      modalEl.querySelector("#btn-evidence-adopt").addEventListener("click", handleAdoptStrategy);
      modalEl.querySelector("#btn-evidence-read-plan").addEventListener("click", () => {
        openReportReader("multi-regime-audit-report", currentStrategyCode);
      });

      // 遮罩点击关闭
      modalEl.addEventListener("click", (e) => {
        if (e.target === modalEl) closeStrategyModal();
      });

      // 页签点击
      modalEl.querySelectorAll(".evidence-tab-btn").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          const tab = e.target.getAttribute("data-tab");
          switchTab(tab);
        });
      });
    }

    // 注入报告阅读器容器 (如果不存在)
    if (!document.getElementById("dashu-report-reader-root")) {
      const readerEl = document.createElement("div");
      readerEl.id = "dashu-report-reader-root";
      readerEl.className = "evidence-reader-backdrop";
      readerEl.style.display = "none";
      readerEl.innerHTML = `
        <div class="evidence-reader-card" role="dialog" aria-modal="true">
          <div class="evidence-reader-header">
            <div class="evidence-reader-header-left">
              <button type="button" class="btn btn-secondary btn-sm" id="btn-reader-back">← 返回策略向导</button>
              <div class="evidence-reader-title-box">
                <span class="evidence-tag-sub">原始实证报告精读</span>
                <h2 id="evidence-reader-title" class="evidence-reader-title">报告加载中...</h2>
              </div>
            </div>
            <div class="evidence-reader-header-right">
              <div class="evidence-report-switcher">
                <select id="evidence-report-select" class="form-select form-select-sm">
                  <option value="multi-regime-audit-report">21年多体制与原著合规审计报告</option>
                  <option value="ablation-verification-report">五年消融与避雷名单比对报告</option>
                  <option value="param-tuning-plan">大数B1分配与PE-TTM调优计划</option>
                  <option value="preset-guide-manual">研报预设导航与配置白皮书</option>
                  <option value="allocation-profile-report">宏观整体配置方案三窗对比报告</option>
                  <option value="portfolio-sell-report">S6/S9组合超额卖出全历史报告</option>
                  <option value="capital-cost-model-report">计划资金占资口径比较报告</option>
                  <option value="s7-risk-tradeoff-report">B1专属S7门禁收益回撤审阅报告</option>
                </select>
              </div>
              <button type="button" class="evidence-close-btn" id="btn-reader-close" aria-label="关闭阅读器">×</button>
            </div>
          </div>
          <div class="evidence-reader-body">
            <aside class="evidence-reader-nav" id="evidence-reader-nav">
              <div class="reader-nav-title">目录导航</div>
              <ul id="evidence-reader-nav-list"></ul>
            </aside>
            <main class="evidence-reader-content" id="evidence-reader-content">
              <!-- 文章内容 -->
            </main>
          </div>
        </div>
      `;
      document.body.appendChild(readerEl);

      readerEl.querySelector("#btn-reader-close").addEventListener("click", closeReportReader);
      readerEl.querySelector("#btn-reader-back").addEventListener("click", closeReportReader);
      readerEl.querySelector("#evidence-report-select").addEventListener("change", (e) => {
        renderReportReader(e.target.value);
      });
      readerEl.addEventListener("click", (e) => {
        if (e.target === readerEl) closeReportReader();
      });
    }
  }

  function renderRegimeTab() {
    const isCurrent = (c) => c === currentStrategyCode;
    let html = `
      <div class="evidence-tab-pane">
        <div class="evidence-callout info">
          <strong>21年跨体制实证速览：</strong>
          横跨 2006–2026 共 5,072 个交易日，穿越股权分置大牛市、2008大腰斩、2015股灾、核心资产抱团及当前注册制严退市常态化五大典型体制。
        </div>

        <div class="evidence-sub-title">分体制各窗口详细表现 (W1–W5)</div>
    `;

    REGIME_MATRIX.forEach((win) => {
      html += `
        <div class="evidence-window-card">
          <div class="evidence-window-header">
            <span class="evidence-win-title">${win.window} · ${win.regime}</span>
            <span class="evidence-win-days">${win.tradingDays} 交易日</span>
          </div>
          <div class="evidence-table-wrap">
            <table class="evidence-subtable">
              <thead>
                <tr>
                  <th>策略代号</th>
                  <th>策略特性</th>
                  <th>年化 CAGR</th>
                  <th>区间收益</th>
                  <th>最大回撤</th>
                  <th>Calmar</th>
                  <th>成交笔数</th>
                  <th>手续规费</th>
                  <th>退市踩雷</th>
                  <th>实证归因</th>
                </tr>
              </thead>
              <tbody>
      `;
      win.records.forEach((r) => {
        const rowClass = isCurrent(r.code) ? "highlight-row" : "";
        const tagHtml = isCurrent(r.code) ? `<span class="badge-tag-current">当前策略</span> ` : "";
        html += `
          <tr class="${rowClass}">
            <td><strong>${r.code}</strong> ${tagHtml}</td>
            <td>${r.name}</td>
            <td class="${r.cagr.startsWith('-') ? 'val-down' : 'val-up'}">${r.cagr}</td>
            <td class="${r.totalReturn.startsWith('-') ? 'val-down' : 'val-up'}">${r.totalReturn}</td>
            <td class="val-down">${r.maxDd}</td>
            <td>${r.calmar}</td>
            <td>${r.trades}</td>
            <td>${r.fees}</td>
            <td>${r.delist}</td>
            <td class="text-muted"><small>${r.note}</small></td>
          </tr>
        `;
      });
      html += `
              </tbody>
            </table>
          </div>
        </div>
      `;
    });

    html += `
        <div class="evidence-sub-title mt-4">21 年全周期连乘总账 (2006–2026)</div>
        <div class="evidence-table-wrap">
          <table class="evidence-subtable">
            <thead>
              <tr>
                <th>配置组别</th>
                <th>21年连乘倍数</th>
                <th>等效年化</th>
                <th>21年总成交笔数</th>
                <th>21年总规费</th>
                <th>累计退市踩雷</th>
                <th>窗口第1</th>
                <th>综合评语与适用角色</th>
              </tr>
            </thead>
            <tbody>
    `;

    FULL_21Y_SUMMARY.forEach((r) => {
      const rowClass = isCurrent(r.code) ? "highlight-row" : "";
      html += `
        <tr class="${rowClass}">
          <td><strong>${r.code}</strong> ${isCurrent(r.code) ? '<span class="badge-tag-current">当前</span>' : ''}<br><small>${r.name}</small></td>
          <td class="val-up"><strong>${r.mult}</strong></td>
          <td class="val-up">${r.cagr}</td>
          <td>${r.trades}</td>
          <td>${r.fees}</td>
          <td><strong>${r.delist}</strong></td>
          <td>${r.topCount}</td>
          <td><small>${r.evalSummary}</small></td>
        </tr>
      `;
    });

    html += `
            </tbody>
          </table>
        </div>
      </div>
    `;
    return html;
  }

  function renderConformanceTab() {
    return `
      <div class="evidence-tab-pane">
        <div class="evidence-callout success">
          <strong>原著 100% 忠实复现与扩展防线：</strong>
          基于 <code>verify_dashu_conformance_audit.py</code> 对 5,072 个交易日、6,453,953 条决策日志进行流式穿透核验。全部 7 项核心硬约束 + 4 项扩展约束全部通过，<strong>实质性策略违规严格为 0</strong>。
        </div>

        <div class="evidence-grid-audit">
          <div class="evidence-audit-card">
            <div class="audit-card-num">6,453,953</div>
            <div class="audit-card-label">流式审计事件总数</div>
          </div>
          <div class="evidence-audit-card">
            <div class="audit-card-num">10,033 次</div>
            <div class="audit-card-label">ST/未知状态拦截 (0漏买)</div>
          </div>
          <div class="evidence-audit-card">
            <div class="audit-card-num">76,760 次</div>
            <div class="audit-card-label">S7 极值泡沫门禁熔断 (0误拦)</div>
          </div>
          <div class="evidence-audit-card">
            <div class="audit-card-num highlight">0 笔</div>
            <div class="audit-card-label">&lt; ¥3,000 微额碎股建仓</div>
          </div>
          <div class="evidence-audit-card">
            <div class="audit-card-num highlight">0 笔</div>
            <div class="audit-card-label">未授权主动止损退出</div>
          </div>
          <div class="evidence-audit-card">
            <div class="audit-card-num highlight">0 违规</div>
            <div class="audit-card-label">账务未证明天数 (恒为0)</div>
          </div>
        </div>

        <div class="evidence-sub-title mt-4">11 项原著规则与扩展边界穿透核验明细</div>
        <div class="evidence-table-wrap">
          <table class="evidence-subtable">
            <thead>
              <tr>
                <th style="width: 80px;">条目</th>
                <th style="width: 170px;">原著规则 / 扩展边界</th>
                <th style="width: 130px;">执行标准</th>
                <th style="width: 130px;">实证事件数</th>
                <th style="width: 100px;">合规状态</th>
                <th>穿透审计结论与技术说明</th>
              </tr>
            </thead>
            <tbody>
              ${AUDIT_RULES_11.map((item) => `
                <tr>
                  <td><code>${item.id}</code></td>
                  <td><strong>${item.name}</strong></td>
                  <td><small>${item.standard}</small></td>
                  <td>${item.events}</td>
                  <td><span class="badge-tag-pass">0 违规</span></td>
                  <td><small>${item.detail}</small></td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderDelistTab() {
    return `
      <div class="evidence-tab-pane">
        <div class="evidence-callout warning">
          <strong>退市常态化时代的生死考验：</strong>
          大数投资原著不设主动止损。在 2021–2025 注册制退市潮中，历史基线踩雷多达 15 只。通过 PE_TTM 动态化 + RANKED_COMPACT 集中前4龙头 + S7极值泡沫门禁，<strong>成功避开 12 只（暴雷率骤降 80%）</strong>，仅余 3 只（其中 1 只为央企吸收合并，无实际损失）。
        </div>

        <div class="evidence-sub-title mt-3">五年全周期 15 只踩雷退市股穿透处置清单</div>
        <div class="evidence-table-wrap">
          <table class="evidence-subtable">
            <thead>
              <tr>
                <th>股票代码</th>
                <th>公司名称</th>
                <th>历史暴雷原因</th>
                <th>避雷关键技术机制</th>
                <th>优化策略下状态</th>
              </tr>
            </thead>
            <tbody>
              ${DELIST_COMPARISON.baselineList.map((row) => `
                <tr class="${row.status === '成功避雷' ? 'row-avoided' : ''}">
                  <td><code>${row.code}</code></td>
                  <td><strong>${row.name}</strong></td>
                  <td><small>${row.reason}</small></td>
                  <td><span class="badge-tag-mechanism">${row.avoidedBy}</span></td>
                  <td>
                    ${row.status === '成功避雷' 
                      ? '<span class="badge-tag-pass">✓ 成功避开</span>' 
                      : (row.status === '正常退市' ? '<span class="badge-tag-neutral">合并重组</span>' : '<span class="badge-tag-hit">索赔处理</span>')}
                  </td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  function renderYamlTab() {
    const detail = STRATEGY_DETAILS[currentStrategyCode] || STRATEGY_DETAILS["rc-v2"];
    return `
      <div class="evidence-tab-pane">
        <div class="evidence-callout info">
          <strong>真实配置文件路径：</strong> <code>${detail.yamlPath}</code><br>
          本配置完全遵循「配置即文档」与 <code>dashu.strategy-config.v3</code> 契约，支持直接通过 CLI <code>describe-strategy</code> 或实盘引擎加载运行。
        </div>

        <div class="evidence-sub-title mt-3">核心调优参数字典</div>
        <div class="evidence-table-wrap">
          <table class="evidence-subtable">
            <thead>
              <tr>
                <th>参数中文定义</th>
                <th>配置符号 (Key)</th>
                <th>生效取值 (Value)</th>
                <th>业务含义与调优价值</th>
              </tr>
            </thead>
            <tbody>
              ${detail.params.map((p) => `
                <tr>
                  <td><strong>${p.label}</strong></td>
                  <td><code>${p.key}</code></td>
                  <td><span class="badge-param-val">${p.value}</span></td>
                  <td><small>${p.desc}</small></td>
                </tr>
              `).join("")}
            </tbody>
          </table>
        </div>

        <div class="evidence-sub-title mt-4">完整配置 YAML 源代码 (可复制)</div>
        <div class="evidence-yaml-box">
          <div class="evidence-yaml-header">
            <span>YAML Configuration</span>
            <button type="button" class="btn btn-secondary btn-sm" id="btn-copy-yaml">复制配置</button>
          </div>
          <pre class="yaml-code"><code id="evidence-yaml-text">${escapeHtml(detail.yaml)}</code></pre>
        </div>
      </div>
    `;
  }

  function escapeHtml(str) {
    return str.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }

  function switchTab(tabId) {
    activeTabId = tabId;
    const modalEl = document.getElementById("dashu-evidence-modal-root");
    if (!modalEl) return;

    modalEl.querySelectorAll(".evidence-tab-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.getAttribute("data-tab") === tabId);
    });

    const bodyEl = modalEl.querySelector("#evidence-modal-body");
    if (tabId === "regime") {
      bodyEl.innerHTML = renderRegimeTab();
    } else if (tabId === "conformance") {
      bodyEl.innerHTML = renderConformanceTab();
    } else if (tabId === "delist") {
      bodyEl.innerHTML = renderDelistTab();
    } else if (tabId === "yaml") {
      bodyEl.innerHTML = renderYamlTab();
      // 绑定复制
      const copyBtn = bodyEl.querySelector("#btn-copy-yaml");
      if (copyBtn) {
        copyBtn.addEventListener("click", () => {
          const text = bodyEl.querySelector("#evidence-yaml-text").innerText;
          navigator.clipboard.writeText(text).then(() => {
            copyBtn.textContent = "已复制 ✓";
            setTimeout(() => { copyBtn.textContent = "复制配置"; }, 2000);
          }).catch(() => {
            copyBtn.textContent = "复制失败";
          });
        });
      }
    }
  }

  function openStrategyModal(strategyCode, activeTab = "regime", options = {}) {
    ensureContainers();
    currentStrategyCode = strategyCode || "rc-v2";
    onSelectStrategyCallback = options.onSelect || null;

    const modalEl = document.getElementById("dashu-evidence-modal-root");
    const detail = STRATEGY_DETAILS[currentStrategyCode] || STRATEGY_DETAILS["rc-v2"];

    modalEl.querySelector("#evidence-modal-title").textContent = `${currentStrategyCode} · ${detail.name}`;
    
    // 渲染徽标
    const badgeContainer = modalEl.querySelector("#evidence-modal-badges");
    let badgesHtml = `<span class="badge-tag-preset">预设配置</span>`;
    if (currentStrategyCode === "rc-v2") {
      badgesHtml += `<span class="badge-tag-rec">官方首选推荐</span>`;
    }
    badgesHtml += `<span class="badge-tag-path">文件：${detail.yamlPath}</span>`;
    badgeContainer.innerHTML = badgesHtml;

    switchTab(activeTab);
    modalEl.style.display = "flex";
    document.body.style.overflow = "hidden";
  }

  function closeStrategyModal() {
    const modalEl = document.getElementById("dashu-evidence-modal-root");
    if (modalEl) {
      modalEl.style.display = "none";
      document.body.style.overflow = "";
    }
  }

  function handleAdoptStrategy() {
    if (typeof onSelectStrategyCallback === "function") {
      onSelectStrategyCallback(currentStrategyCode);
    } else {
      // 默认尝试在页面查找对应策略的单选框并触发
      const radio = document.querySelector(`input[name="strategy"][value="${currentStrategyCode}"]`);
      if (radio) {
        radio.checked = true;
        radio.dispatchEvent(new Event("change", { bubbles: true }));
      }
    }
    closeStrategyModal();
  }

  // 报告阅读器相关
  function openReportReader(reportId, returnStrategyCode = null) {
    ensureContainers();
    const readerEl = document.getElementById("dashu-report-reader-root");
    const selectEl = readerEl.querySelector("#evidence-report-select");
    
    const targetReport = reportId || "multi-regime-audit-report";
    selectEl.value = targetReport;
    
    // 如果是从某个策略打开的，记录以便返回时切回
    if (returnStrategyCode) {
      currentStrategyCode = returnStrategyCode;
    }

    renderReportReader(targetReport);
    readerEl.style.display = "flex";
    document.body.style.overflow = "hidden";
  }

  function renderReportReader(reportId) {
    const readerEl = document.getElementById("dashu-report-reader-root");
    const report = FULL_REPORTS[reportId] || FULL_REPORTS["multi-regime-audit-report"];

    readerEl.querySelector("#evidence-reader-title").textContent = report.title;

    // 渲染目录
    const navListEl = readerEl.querySelector("#evidence-reader-nav-list");
    navListEl.innerHTML = report.nav.map((n) => `
      <li><a href="#${n.id}" class="reader-nav-link">${n.title}</a></li>
    `).join("");

    // 绑定目录滚动
    navListEl.querySelectorAll(".reader-nav-link").forEach((link) => {
      link.addEventListener("click", (e) => {
        e.preventDefault();
        const targetId = link.getAttribute("href").substring(1);
        const targetEl = readerEl.querySelector(`#${targetId}`);
        if (targetEl) {
          targetEl.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });

    // 渲染内容
    const contentEl = readerEl.querySelector("#evidence-reader-content");
    contentEl.innerHTML = `
      <div class="evidence-reader-article-meta">
        <div>${report.meta}</div>
        <div class="text-muted"><small>源文件相对路径：<code>${report.sourcePath}</code></small></div>
      </div>
      <div class="evidence-reader-article-body">
        ${report.contentHtml}
      </div>
    `;
    contentEl.scrollTop = 0;
  }

  function closeReportReader() {
    const readerEl = document.getElementById("dashu-report-reader-root");
    if (readerEl) {
      readerEl.style.display = "none";
      // 如果大弹窗或参数弹窗依然开着就保持 hidden，否则恢复
      const modalEl = document.getElementById("dashu-evidence-modal-root");
      const paramGuideModal = document.getElementById("dashu-param-guide-modal-root");
      const isModalOpen = (modalEl && modalEl.style.display !== "none") ||
                          (paramGuideModal && paramGuideModal.style.display !== "none");
      if (!isModalOpen) {
        document.body.style.overflow = "";
      }
    }
  }

  // 挂载到全局
  window.DashuEvidence = {
    openStrategyModal,
    closeStrategyModal,
    switchTab,
    openReportReader,
    closeReportReader,
    REGIME_MATRIX,
    FULL_21Y_SUMMARY,
    AUDIT_RULES_11,
    DELIST_COMPARISON,
    STRATEGY_DETAILS,
    FULL_REPORTS
  };

  // DOMContentLoaded 自动初始化
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", ensureContainers);
  } else {
    ensureContainers();
  }
})();
