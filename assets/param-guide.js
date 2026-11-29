/**
 * DashuWeb 策略参数规则与实证指引组件 (Param Guide & Empirical Viewer)
 * 100% 同源对齐 AshareDashuStrategy 真实资产:
 * - src/dashu/v1/domain.py (_ALLOCATION_CURVES)
 * - src/dashu/v1/i2_engine.py (sell_scheme, b1_budget, s7)
 * - docs/50-verification/allocation-profile-comparison-20261021.md
 * - docs/50-verification/s6-s9-portfolio-sell-full-history-20261015.md
 * - docs/50-verification/capital-budget-cost-model-d6-20261024.md
 * - docs/50-verification/s7-b1-risk-tradeoff-review-20261030.md
 * - docs/50-verification/unified-account-capital-reinvestment-20261116.md
 * - docs/50-verification/dashu-b1-allocation-and-pe-ttm-optimization-20261126.md
 */
(() => {
  // 1. 全量 13 项参数规则、实证对比与决策指引知识库
  const PARAM_GUIDE_DATA = {
    // -------------------------------------------------------------
    // 常用资金与风控偏好
    // -------------------------------------------------------------
    allocation_profile: {
      key: "allocation_profile",
      title: "宏观目标仓位方案 (allocation_profile)",
      category: "常用资金与风控偏好",
      hasEmpirical: true,
      summary: "大数投资表 3-1 核心机制：以全市场整体估值（中位 PB/PE）线性插值控制组合目标股票仓位。高位统一在 PB≥2.5 或 PE≥25 时收敛至 50%；差异在于低估满仓门槛（1.0~1.5）与 90%/100% 仓位上限。",
      optionsTable: [
        {
          value: "ORIGINAL_SCHEME_4_P100",
          name: "方案四 100% (默认首选)",
          rule: "低估端 PB≤1.5 或 PE≤15 即打满 100% 仓位；高估端 PB≥2.5/PE≥25 降至 50%",
          risk: "牛市与低估期资金利用率最高，21年全跨度收益第一；2006–2008 回撤略深"
        },
        {
          value: "ORIGINAL_SCHEME_4",
          name: "方案四 95%",
          rule: "低估端 PB≤1.5 或 PE≤15 达 95% 目标，但受整体 90% 仓位封顶",
          risk: "均衡进取型，收益仅略逊方案四 100%，常年保留至少 10% 现金防守"
        },
        {
          value: "ORIGINAL_SCHEME_3",
          name: "方案三 (夏普最优)",
          rule: "低估端 PB≤1.3 或 PE≤13 达 95% 目标，整体 90% 仓位封顶",
          risk: "回撤控制与资金弹性极佳，三窗平均夏普率全场最高 (1.2216)，性价比最优"
        },
        {
          value: "ORIGINAL_SCHEME_2",
          name: "方案二",
          rule: "低估端 PB≤1.2 或 PE≤12 达 95% 目标，整体 90% 仓位封顶",
          risk: "偏稳健型，仅在深度熊市打满仓位，平时平均股票仓位约 25%~30%"
        },
        {
          value: "ORIGINAL_SCHEME_1",
          name: "方案一 (原著经典)",
          rule: "低估端必须达到极限极值 PB≤1.0 或 PE≤10 才达 95%，整体 90% 封顶",
          risk: "极为苛刻与保守，在近代 A 股低估触发较少，资金常年处于轻度利用状态"
        }
      ],
      empirical: {
        callout: "基于 2006–2010、2011–2015、2021–2025 三大体制窗口 19 次独立账户对比：方案四 100% 获得最高等权年化收益 (14.45%)；方案三获得最高平均夏普率 (1.2216)。",
        headers: ["方案配置", "2006–10", "2011–15", "2021–25", "三窗均值", "最深回撤", "平均夏普 (Rf=0)"],
        rows: [
          ["方案四 100% (默认)", "23.47%", "10.08%", "9.80%", "14.45%", "-19.58%", "1.2144"],
          ["方案四 95%", "22.94%", "10.08%", "9.61%", "14.21%", "-18.52%", "1.2166"],
          ["方案三 (夏普第1)", "21.68%", "10.08%", "9.61%", "13.79%", "-16.75%", "1.2216"],
          ["方案二", "20.54%", "10.08%", "9.55%", "13.39%", "-16.83%", "1.2175"],
          ["方案一 (原著基线)", "19.13%", "10.08%", "7.40%", "12.20%", "-15.72%", "1.1816"]
        ],
        reportId: "allocation-profile-report",
        reportTitle: "原著整体配置方案一至四三窗实证对比报告"
      },
      guidance: [
        "实盘进取型首选：推荐保持官方默认「方案四 100%」，在注册制严退市常态化下吃满底部反弹红利；",
        "稳健平衡型推荐：若对 2008 式单边大熊市回撤敏感，建议选用「方案三」，夏普率 1.2216 全场最优且最深回撤仅 -16.75%；",
        "保守防御型：可选择「方案一」或「方案二」，适合现金流动性要求极高、宁愿牺牲牛市涨幅的投资者。"
      ],
      hasCurveSvg: true
    },

    "rules.P.TARGET.SELL": {
      key: "rules.P.TARGET.SELL",
      title: "组合超额卖出 (rules.P.TARGET.SELL / S6/S9)",
      category: "常用资金与风控偏好",
      hasEmpirical: true,
      summary: "当市场上涨导致实际股票持仓市值超过「宏观目标仓位 + 缓冲比例」时，系统是否主动生成减仓卖出平仓建议以压降总股票暴露。",
      optionsTable: [
        {
          value: false,
          name: "关闭 (默认推荐)",
          rule: "仅执行个股 S1 翻倍减半，不因总市值超标而强制砍仓股票",
          risk: "长周期复利优势巨大，交易笔数减少 68.8%，但牛市见顶期回撤显著扩大"
        },
        {
          value: true,
          name: "开启 (极端防守)",
          rule: "当实际仓位 > 宏观目标仓位 + 缓冲线时，按权重卖出超额股票",
          risk: "26 年最大回撤仅 -7.37%，波动率仅 2.39%，但累计收益较关闭组落后 101.97 个百分点"
        }
      ],
      empirical: {
        callout: "基于 2000–2026 全历史 6,482 交易日流式审计实测：关闭组累计收益 +147.90%（年化 3.59%），开启组累计收益 +45.94%（年化 1.48%）；开启组以牺牲牛市收益换取了极低回撤 (-7.37%)。",
        headers: ["对比指标", "开启超额卖出 (ON)", "关闭超额卖出 (OFF · 默认)", "差异 (OFF - ON)"],
        rows: [
          ["累计收益 (26年)", "+45.94%", "+147.90%", "+101.97 个百分点"],
          ["年化收益 (CAGR)", "+1.48%", "+3.59%", "+2.11 个百分点"],
          ["最大回撤", "-7.37% (极致稳健)", "-26.04%", "回撤扩大 18.67 个百分点"],
          ["平均持仓仓位", "3.96%", "25.07%", "+21.11 个百分点"],
          ["交易笔数与费用", "987 笔 / ¥5,504", "308 笔 / ¥1,721", "成交砍掉 68.8%，节省 68.7% 费用"]
        ],
        reportId: "portfolio-sell-report",
        reportTitle: "S6/S9 组合超额卖出 26 年全历史影响对比报告"
      },
      guidance: [
        "默认建议保持「关闭」：大数投资的精髓在于以低估分散组合长线守株待兔，随意因仓位超标卖出好公司会错失牛市主升浪；",
        "极端风险厌恶资金：如果是银行理财型资金或对账面回撤容忍度不超过 10% 的机构，可选择「开启」。"
      ]
    },

    rebalance_sell_buffer_ratio: {
      key: "rebalance_sell_buffer_ratio",
      title: "组合卖出触发缓冲比例 (rebalance_sell_buffer_ratio)",
      category: "常用资金与风控偏好",
      hasEmpirical: true,
      summary: "仅在「组合超额卖出」开启时生效。防止因市场轻微波动导致账户每天频繁产生微小碎股卖单，设定仓位超标的容忍带宽。",
      optionsTable: [
        {
          value: "0.03",
          name: "3.0% (标准基线)",
          rule: "实际仓位超过目标仓位 3% 时触发平仓卖出",
          risk: "平衡调仓灵敏度与交易摩擦，原著回测标准基线设定"
        },
        {
          value: "0.05",
          name: "5.0% (推荐容差)",
          rule: "实际仓位超过目标仓位 5% 时触发平仓卖出",
          risk: "进一步降低震荡市中的磨损交易，适合 50 万以上实盘资金"
        },
        {
          value: "0.01",
          name: "1.0% (严密盯盘)",
          rule: "实际仓位超过目标仓位 1% 即刻触发卖出",
          risk: "交易频次激增，易在牛市途中连续小幅卖出产生多余印花税"
        }
      ],
      empirical: {
        callout: "回测实证表明：3% 缓冲比例在 6,482 交易日中成功将意图生成与实际执行的过滤比从 9.0 倍优化至稳定状态，有效杜绝同周内频繁买卖震荡。",
        headers: ["缓冲比例", "调仓敏感度", "摩擦费用预期", "适用场景"],
        rows: [
          ["1.0%", "极高 (容易反复触发)", "较高", "超大资金精细化盯盘"],
          ["3.0% (默认)", "适中 (标准平衡点)", "较低", "标准实盘回测对齐基线"],
          ["5.0%", "宽松 (抗噪音强)", "极低", "个人省心实操账户"]
        ],
        reportId: "portfolio-sell-report",
        reportTitle: "S6/S9 组合超额卖出 26 年全历史影响对比报告"
      },
      guidance: [
        "若未开启超额卖出，该参数不生效也不计入偏离差异；",
        "若开启超额卖出，推荐维持 3.0% ~ 5.0%，避免因个别权重股上涨引发无意义的碎股卖出。"
      ],
      quickPresets: ["0.01", "0.03", "0.05", "0.10"]
    },

    profit_reinvestment: {
      key: "profit_reinvestment",
      title: "组合盈利再投资 (profit_reinvestment)",
      category: "常用资金与风控偏好",
      hasEmpirical: true,
      summary: "大数投资经典「两分法」与复利滚存规则：已通过 S1 卖出落袋的实际盈利，是继续滚入规划资本购买新低估标的，还是永远隔离留存。",
      optionsTable: [
        {
          value: true,
          name: "开启 (复利滚存 · 默认推荐)",
          rule: "账户可用现金包含历史落袋盈利，当前资本随实际盈利自然放大",
          risk: "在长达 20 年的跨周期中实现真正复利增长，资金利用率最大化"
        },
        {
          value: false,
          name: "关闭 (本金预算落袋隔离)",
          rule: "严格将投资总规模锁死在初始固定计划预算内，盈利全部作为安全垫",
          risk: "收益率随规模扩大而被摊薄，但绝对本金风险随着时间推移趋向归零"
        }
      ],
      empirical: {
        callout: "基于 2025 全年统一资金复投验收：开启复投后，落袋资金在二季度有效参与了超低 PB 行业加配，全年期末权益多出 ¥2,808，平均持仓比例高 1.05 个百分点，无任何账务残差。",
        headers: ["复投模式", "2025 权益回报", "最大回撤", "资金运作机制", "账务核算证明"],
        rows: [
          ["开启 (默认)", "7.41%", "-3.92%", "落袋盈利自然扩大后续规划资本", "ACCOUNTING_PROVEN (0残差)"],
          ["关闭", "7.13%", "-3.92%", "严格锁定固定 100 万预算上限", "ACCOUNTING_PROVEN (0残差)"]
        ],
        reportId: "capital-cost-model-report",
        reportTitle: "计划资金占资口径 D6 三窗比较报告"
      },
      guidance: [
        "长线投资建议保持「开启」：齐东平原著特别强调利润转化为新本金的复利效应；",
        "阶段性锁定利润的保守用户：可选择「关闭」，定期将分红与落袋现金提现出金。"
      ]
    },

    sell_scheme: {
      key: "sell_scheme",
      title: "减半卖出方案 (sell_scheme / S1–S4)",
      category: "常用资金与风控偏好",
      hasEmpirical: false,
      summary: "个股低估建仓后出现盈利时，何时执行「卖出一半收回本金，留一半利润做零成本长期股东」的原著铁律。",
      optionsTable: [
        {
          value: "fixed",
          name: "固定倍数 S1 (默认首选)",
          rule: "股价相对入场基准点上涨 100% (翻倍) 时卖出一半；持有满 5 年若未翻倍且盈利达标可免首档减半",
          risk: "原著 100% 忠实复现核心规则，机制最确定，无未来数据偏差"
        },
        {
          value: "by_entry",
          name: "入场估值 S2",
          rule: "根据买入建仓时的个股 PB 动态映射目标：入场 PB 越低，要求翻倍幅度越大 (50%~100%)",
          risk: "对超低估股票给予更高盈利容忍度；强依赖每一笔建仓批次的入场估值完整度"
        },
        {
          value: "by_market",
          name: "市场估值 S3",
          rule: "根据当前全市场整体 PB 水平动态映射减半阈值；在全市场重度高估时自动退化为 S1",
          risk: "牛市高位顺势收割利润，但牛市尾部可能提前卖飞极端牛股"
        },
        {
          value: "by_time",
          name: "时间复利 S4",
          rule: "根据持仓持有年限，按每年固定复利目标 (如 15%/年) 计算阶梯减半触发线",
          risk: "时间越长减半门槛越高，鼓励与优秀成长企业做真正的时间朋友"
        }
      ],
      qualitativeNote: "【暂无单因子历史回测对比 · 以下为原著规则与适用场景指引】\n在 21 年 645 万条历史审计中，所有官方基准策略均统一定格为「固定倍数 S1」（实证全部 412 笔减仓 0 违规）。S2~S4 为原著提供的理论扩展方案，代码已完整实现并在单元测试中全量覆盖，但策略库目前未单独为 S2~S4 跑过 20 年跨周期消融对比，因此不展示未经验证的收益/回撤数字。",
      guidance: [
        "推荐保持「固定倍数 S1」：最符合齐东平原著经典两分法，翻倍收回本金后的持仓心理承受力最强；",
        "若尝试「入场估值 S2」，需确保账户交易流水完整导入，否则缺少建仓入场 PB 时系统将安全阻断卖出规划。"
      ]
    },

    "rules.G.ST": {
      key: "rules.G.ST",
      title: "ST 股票买入门禁 (rules.G.ST)",
      category: "常用资金与风控偏好",
      hasEmpirical: true,
      summary: "是否在 B1/B2 开仓与补仓规划中，严格阻断 ST、*ST 以及被实施退市风险警示的个股进入选股池。",
      optionsTable: [
        {
          value: true,
          name: "开启 (极力推荐 · 默认)",
          rule: "在扫描选股和生成建议时，对 ST/*ST 个股实行一票否决",
          risk: "当代注册制严退市防线第一铁律，21 年拦截 10,033 次暴雷买入，无一次泄漏"
        },
        {
          value: false,
          name: "关闭 (极端高危)",
          rule: "完全不拦截 ST 股票，只要 PE/PB 符合低估即可能建议买入",
          risk: "在注册制退市常态化环境下将面临毁灭性本金归零风险，强烈不建议关闭"
        }
      ],
      empirical: {
        callout: "在 21 年 5,072 个交易日流式审计中，G.ST 扩展门禁累计拦截了 10,033 次 ST 及未知状态股票买入信号，实质性合规违规为 0 笔，为组合筑牢了避雷退市的第一道硬防线。",
        headers: ["门禁状态", "21年拦截次数", "避雷效果", "合规审计状态"],
        rows: [
          ["开启 (默认)", "10,033 次", "成功杜绝退市股在暴雷期被买入", "0 违规 (ACCOUNTING_PROVEN)"],
          ["关闭", "0 次 (完全敞口)", "暴露于重组失败及强制摘牌风险", "存在严重本金永久受损风险"]
        ],
        reportId: "multi-regime-audit-report",
        reportTitle: "21年多体制与原著合规审计报告"
      },
      guidance: [
        "请务必保持「开启」状态！大数投资不设主动止损退出机制，一旦误买 ST 股锁死资金，将直接破坏策略周期均值回归的前提。"
      ]
    },

    // -------------------------------------------------------------
    // 进阶算法与选股分配
    // -------------------------------------------------------------
    individual_pe_metric: {
      key: "individual_pe_metric",
      title: "个股市盈率口径 (individual_pe_metric)",
      category: "进阶算法与选股分配",
      hasEmpirical: true,
      summary: "决定个股低估判定与排序时采用滚动市盈率（PE_TTM）还是历史静态市盈率（PE），解决年报空窗期财务断崖与滞后问题。",
      optionsTable: [
        {
          value: "pe_ttm",
          name: "滚动市盈率 pe_ttm (默认首选)",
          rule: "采用过去 12 个月归母净利润计算个股 PE，按季度季报滚动更新",
          risk: "消除年报空窗期长达数月的滞后性，成功避开吉药控股等 12 只退市暴雷股"
        },
        {
          value: "pe",
          name: "静态市盈率 pe (原著基线)",
          rule: "采用上一完整会计年度静态利润计算 PE",
          risk: "次年业绩发生暴跌或财务恶化时呈现虚假低估，五年踩雷多达 15 只"
        }
      ],
      empirical: {
        callout: "五年消融对比表明：动态 PE_TTM 使 2021–2025 踩雷退市股票从 15 只断崖式降至 3 只（避雷率 80%），21 年全周期踩雷数从 23 只降至 5 只，长期复利收益高出 20.6 万元。",
        headers: ["估值口径", "2021–25 踩雷", "五年 CAGR", "21年总踩雷", "五年净收益差额"],
        rows: [
          ["pe_ttm (rc-v2 推荐)", "3 只 (-80.0%)", "14.35%", "5 只", "多赚 +¥206,100"],
          ["pe (静态基线)", "15 只", "11.66%", "23 只", "基准基线"]
        ],
        reportId: "ablation-verification-report",
        reportTitle: "五年消融与避雷名单比对报告"
      },
      guidance: [
        "实盘强烈推荐保持「pe_ttm」：在当代注册制财务核查严格的环境下，静态 PE 已完全无法抵御业绩暴雷风险。"
      ]
    },

    b1_budget_mode: {
      key: "b1_budget_mode",
      title: "B1 行业预算分配模式 (b1_budget_mode)",
      category: "进阶算法与选股分配",
      hasEmpirical: true,
      summary: "当同一行业出现多只符合低估条件的股票时，如何分配行业预算额度。决定持仓是集中优选龙头还是广撒网等权平摊。",
      optionsTable: [
        {
          value: "INDUSTRY_SHARED_RANKED_COMPACT",
          name: "真实估值深度择优集中 (默认推荐)",
          rule: "按 depth=0.5*(PB/lower_pb + PE/lower_pe) 排序，择优重仓前 K 只龙头 (默认4只)，未用预算留存共享池",
          risk: "杜绝几百元微额碎股订单 (<¥3,000 为 0 笔)，交易频次减半，有效规避边缘垃圾股"
        },
        {
          value: "INDUSTRY_SHARED_STRICT_SME_PRIORITY",
          name: "行业共享 · 中小企业等权切分",
          rule: "优先中小市值股票，行业预算按候选股票数量等权切割均分",
          risk: "在核准制旧时代吃满小票弹性，但低估集中行业易产生微额碎片订单，退市时代踩雷增多"
        },
        {
          value: "PER_COMPANY",
          name: "逐公司独立预算 (原著理论锚点)",
          rule: "每家公司设定独立刚性预算上限（如 1/150），行业内公司互不挤占预算",
          risk: "资金利用率偏保守，整体股票仓位常年偏低（约 30%~40%），回撤极低但收益受限"
        }
      ],
      empirical: {
        callout: "实测表明：集中分配模式使交易笔数从 2,926 笔砍半至 1,369 笔 (-52.5%)，手续费省 36.3%，< ¥3,000 微额碎股订单严格为 0%，在 2021–2025 获得 14.35% 的同类最高 CAGR。",
        headers: ["分配算法", "21年成交笔数", "微额碎股订单", "五年 CAGR", "实盘可操作性"],
        rows: [
          ["RANKED_COMPACT (默认)", "1,369 笔 (-52.5%)", "0 笔 (0.00%)", "14.35%", "极佳 (适合个人实盘)"],
          ["SME_PRIORITY", "2,926 笔", "大量碎片订单", "12.72%", "较繁琐 (调仓摩擦大)"],
          ["PER_COMPANY", "约 1,100 笔", "较少", "9.63%*", "偏保守 (资金利用不足)"]
        ],
        reportId: "ablation-verification-report",
        reportTitle: "五年消融与避雷名单比对报告"
      },
      guidance: [
        "实操推荐默认选用「RANKED_COMPACT」：避免每次调仓需要手动下几十笔几百元碎单的痛苦，把资金集中在行业内最便宜的龙头企业上。"
      ]
    },

    b1_minimum_opening_ratio: {
      key: "b1_minimum_opening_ratio",
      title: "单股最低配额比例 (b1_minimum_opening_ratio)",
      category: "进阶算法与选股分配",
      hasEmpirical: true,
      summary: "单只个股至少分得行业预算的最低百分比。与集中分配龙头数量严格联动：如 25% 代表同行业最多优选 4 只龙头；33.3% 对应最多 3 只。",
      optionsTable: [
        {
          value: "0.25",
          name: "25% · 最多选拔前 4 只 (默认推荐)",
          rule: "单股保底占行业预算 25%，未达比例候选不予建仓",
          risk: "兼顾行业分散与个股集中，持仓结构最舒展"
        },
        {
          value: "0.3333",
          name: "33.3% · 最多选拔前 3 只",
          rule: "单股保底占行业预算 33.3%，进一步向头部聚焦",
          risk: "个股集中度进一步提高，适合对行业龙头认知极深的用户"
        },
        {
          value: "0.20",
          name: "20% · 最多选拔前 5 只",
          rule: "单股保底占行业预算 20%，允许至多 5 只股票分摊",
          risk: "分散度略微提高，在小资金实盘中可能轻微增加碎单概率"
        },
        {
          value: "0",
          name: "0% · 不设门槛 (全量等权)",
          rule: "行业内所有入围股票均分预算（在逐公司预算模式下自动锁定为 0）",
          risk: "银行等大市值密集低估行业中易产生碎单"
        }
      ],
      empirical: {
        callout: "25% 比例是经 21 年多体制与多轮资金回测后锁定的数学黄金平衡点：严格保证每笔开仓委托金额充足，满足 A 股整手开仓与佣金最低 5 元门槛约束。",
        headers: ["配额底线", "龙头数量上限", "碎股发生率", "行业代表性"],
        rows: [
          ["25% (默认)", "前 4 只", "0.00%", "完全覆盖行业前 4 龙头"],
          ["33.3%", "前 3 只", "0.00%", "过度集中于前 3"],
          ["0% (无底线)", "无上限", "> 18.5%", "分散但产生较多微额单"]
        ],
        reportId: "ablation-verification-report",
        reportTitle: "五年消融与避雷名单比对报告"
      },
      guidance: [
        "若选择「逐公司独立预算模式 (PER_COMPANY)」，系统将自动把该参数置为 0 并禁用；",
        "在集中分配模式下，建议保持默认的 25% (0.25)。"
      ]
    },

    b2_target_mode: {
      key: "b2_target_mode",
      title: "B2 降本补仓模式 (b2_target_mode)",
      category: "进阶算法与选股分配",
      hasEmpirical: false,
      summary: "当已有持仓股票进一步下跌触发 B2 补仓降本阶梯时，单次补仓是以「初始建仓股数」为基准等股补仓，还是按固定名义金额补仓。",
      optionsTable: [
        {
          value: "EQUAL_SHARES",
          name: "等股数补仓 (默认首选)",
          rule: "每次补仓买入与首次建仓严格相同的整百股数（1x B1 股数）",
          risk: "股价越低所需实际现金越少，天然防范越跌越补导致资金越套越多，符合原著"
        },
        {
          value: "FIXED_NOTIONAL",
          name: "固定名义金额补仓",
          rule: "每次补仓买入固定金额（由下方固定金额参数设定，如 ¥10,000）",
          risk: "股价低时会买入更多股数以大幅摊薄成本，但在极端暴跌下会加大单股资金暴露"
        }
      ],
      qualitativeNote: "【暂无单因子历史回测对比 · 以下为原著规则与适用场景指引】\n在 21 年 645 万条历史审计中，所有官方基准策略均统一定格为「等股数补仓 EQUAL_SHARES」（实证全部 105 笔 B2 补仓 0 违规）。固定金额模式为实操便利性设计，代码已完整支持，但策略库目前未单独为两种补仓方式跑过长周期消融对比，因此不展示未经验证的收益/回撤数字。",
      guidance: [
        "个人投资者推荐保持「等股数补仓」：严格遵守越跌所需补仓资金越少的原著自我保护逻辑；",
        "大资金或机构账户：若有充裕流动性支持大幅摊低成本，可选用「固定名义金额补仓」。"
      ]
    },

    b2_fixed_notional: {
      key: "b2_fixed_notional",
      title: "B2 固定补仓名义金额 (b2_fixed_notional)",
      category: "进阶算法与选股分配",
      hasEmpirical: false,
      summary: "仅在 B2 补仓模式选择「固定名义金额」时生效。单只个股单次降本补仓的目标名义金额。",
      optionsTable: [
        {
          value: "5000",
          name: "¥5,000 / 次 (轻度补仓)",
          rule: "每次触发补仓分配约 5,000 元预算并取整百股",
          risk: "适合 10万~30万 小微资金实盘，严格控制单股暴露"
        },
        {
          value: "10000",
          name: "¥10,000 / 次 (标准基线)",
          rule: "每次触发补仓分配约 10,000 元预算并取整百股",
          risk: "适合 50万~100万 标准实盘账户，与首开仓体量较匹配"
        },
        {
          value: "20000",
          name: "¥20,000 / 次 (重度摊薄)",
          rule: "每次触发补仓分配约 20,000 元预算并取整百股",
          risk: "适合 200万 以上大资金账户，快速摊低持仓成本"
        }
      ],
      qualitativeNote: "【暂无单因子历史回测对比 · 以下为原著规则与适用场景指引】\n金额设定必须 ≥ ¥1,000 以满足 A 股一手开仓底线要求。若选择等股数模式，该参数自动隐藏并不参与决策。",
      guidance: [
        "固定金额不宜超过单只个股初始建仓成本的 1.5 倍，以防在下跌通道中过度加注单一标的。"
      ],
      quickPresets: ["5000", "10000", "20000", "50000"]
    },

    s7_b1_policy: {
      key: "s7_b1_policy",
      title: "S7 行业极值门禁策略 (s7_b1_policy)",
      category: "进阶算法与选股分配",
      hasEmpirical: true,
      summary: "当行业整体中位数出现极值泡沫（PB≥4.0 或 PE≥50）时，如何处理原著「超低 PB/PE 个股在温和估值区间的开仓豁免」。",
      optionsTable: [
        {
          value: "ALLOW_QUALIFIED_B1_BELOW_EXTREME",
          name: "极值泡沫熔断 + 温和豁免 (默认首选)",
          rule: "行业中位数 PB≥4.0 或 PE≥50 时绝对熔断阻断开仓；温和估值区间允许低估龙头开仓",
          risk: "rc-v2 核心创新：21年拦截 76,760 次非理性泡沫信号，熊市回撤与牛市反弹最佳平衡"
        },
        {
          value: "ALLOW_QUALIFIED_B1",
          name: "允许合格 B1 全量豁免",
          rule: "只要个股自身极度便宜，无论行业整体如何泡沫疯狂，均不予拦截",
          risk: "在行业大顶阶段容易接下看似便宜但受行业系统性拖累的个股，2018 回撤加大"
        },
        {
          value: "APPLY_INDUSTRY_MEDIAN",
          name: "严格应用行业中位数否决 (原著经典)",
          rule: "只要行业中位数高估，对个股一票否决全部阻断开仓",
          risk: "2018 熊市回撤更小 (-8.72%)，但大幅错失 2016、2017、2019、2020 的反弹超额收益"
        }
      ],
      empirical: {
        callout: "2018 熊市深度审阅实证：原著严格门禁在 2018 熊市单边跌幅仅 -8.72%，但错过随后反弹；熔断豁免方案在 2016~2020 获得完整牛熊超额收益，并成功熔断 76,760 次极值泡沫。",
        headers: ["门禁策略", "2018 熊市跌幅", "2016–20 恢复弹性", "泡沫拦截次数", "风控定位"],
        rows: [
          ["极值泡沫熔断 (默认)", "-22.38%", "+21.27% (2019大赚)", "76,760 次", "动态平衡最优"],
          ["严格行业否决", "-8.72%", "+10.15% (滞后保守)", "0 漏拦", "极致防守"],
          ["全量豁免", "-22.38%", "+21.27%", "0 拦截", "无泡沫防护"]
        ],
        reportId: "s7-risk-tradeoff-report",
        reportTitle: "B1 专属 S7 极值门禁收益与回撤交换审阅报告"
      },
      guidance: [
        "实盘首选推荐保持「极值泡沫熔断 (ALLOW_QUALIFIED_B1_BELOW_EXTREME)」：精准剔除行业见顶时的伪价值陷阱，同时不至于过度保守错失良机。"
      ]
    },

    capital_budget_model: {
      key: "capital_budget_model",
      title: "买入资本预算口径 (capital_budget_model)",
      category: "进阶算法与选股分配",
      hasEmpirical: true,
      summary: "计算账户可用额度、买入预算及行业资金占用时，对现有持仓股票是按「持仓成本本金」还是「持仓最新市值」进行评估。",
      optionsTable: [
        {
          value: "REALIZED_CAPITAL_COST",
          name: "实际资本成本法 (默认首选)",
          rule: "按持仓个股实际买入花费的剩余本金核算占用，浮盈不扣减可用买入预算",
          risk: "三窗等权平均夏普率更高 (1.043 vs 1.006)，交易摩擦费用大幅减少 42.1%，回撤显著改善"
        },
        {
          value: "MARKET_VALUE",
          name: "持仓市值法",
          rule: "按持仓个股最新收盘市值核算占用，股价上涨浮盈会吃掉一部分买入额度",
          risk: "三窗平均年化略高 (8.24% vs 6.46%)，但交易更频繁，费用高出 72.8%，牛市回撤加深"
        }
      ],
      empirical: {
        callout: "D6 专项实证表明：实际资本成本法三窗平均夏普率达到 1.043，总交易费用减少 42.1%，2006–2010 最大回撤从 -10.37% 显著缩减至 -3.05%，非常适合个人实盘精细控本。",
        headers: ["占资口径", "三窗平均夏普", "平均年化收益", "总交易费用", "2006–10 回撤"],
        rows: [
          ["资本成本法 (默认)", "1.043 (更优)", "6.46%", "¥13,971 (-42.1%)", "-3.05% (大幅改善)"],
          ["持仓市值法", "1.006", "8.24%", "¥24,147", "-10.37%"]
        ],
        reportId: "capital-cost-model-report",
        reportTitle: "计划资金占资口径 D6 三窗比较报告"
      },
      guidance: [
        "个人实盘推荐使用「实际资本成本法」：手续费更低、回撤更平稳，持仓盈利不会挤占新买入名额；",
        "机构或绝对收益组合：若需要严格按当前资产市值动态盯市，可切换至「持仓市值法」。"
      ]
    }
  };

  // 2. 宏观目标仓位曲线 SVG 渲染器
  function renderAllocationCurveSvg(selectedProfile) {
    const active = selectedProfile || "ORIGINAL_SCHEME_4_P100";
    const curves = {
      ORIGINAL_SCHEME_1: { name: "方案一", lowerPb: 1.0, lowerProb: 0.95, maxRatio: 0.90, color: "#78909c", dash: "3,3" },
      ORIGINAL_SCHEME_2: { name: "方案二", lowerPb: 1.2, lowerProb: 0.95, maxRatio: 0.90, color: "#8d6e63", dash: "4,3" },
      ORIGINAL_SCHEME_3: { name: "方案三", lowerPb: 1.3, lowerProb: 0.95, maxRatio: 0.90, color: "#0288d1", dash: "5,3" },
      ORIGINAL_SCHEME_4: { name: "方案四 95%", lowerPb: 1.5, lowerProb: 0.95, maxRatio: 0.90, color: "#f57c00", dash: "4,2" },
      ORIGINAL_SCHEME_4_P100: { name: "方案四 100%", lowerPb: 1.5, lowerProb: 1.00, maxRatio: 1.00, color: "#176043", dash: "none" }
    };

    // 坐标映射: X: PB 0.8 -> 2.8, Y: Ratio 0.40 -> 1.05
    const w = 580;
    const h = 210;
    const padL = 46;
    const padR = 24;
    const padT = 20;
    const padB = 30;

    const mapX = (pb) => padL + ((pb - 0.8) / (2.8 - 0.8)) * (w - padL - padR);
    const mapY = (ratio) => padT + ((1.05 - ratio) / (1.05 - 0.40)) * (h - padT - padB);

    // 绘制辅助网格
    let gridSvg = "";
    // Y 刻度: 0.50, 0.70, 0.90, 1.00
    [0.50, 0.70, 0.90, 1.00].forEach((r) => {
      const y = mapY(r);
      gridSvg += `
        <line x1="${padL}" y1="${y}" x2="${w - padR}" y2="${y}" stroke="#e0e8e4" stroke-width="1" stroke-dasharray="2,2"/>
        <text x="${padL - 6}" y="${y + 4}" font-size="10" fill="#62756f" text-anchor="end">${(r * 100).toFixed(0)}%</text>
      `;
    });

    // X 刻度: 1.0, 1.2, 1.3, 1.5, 2.0, 2.5
    [1.0, 1.2, 1.3, 1.5, 2.0, 2.5].forEach((pb) => {
      const x = mapX(pb);
      gridSvg += `
        <line x1="${x}" y1="${padT}" x2="${x}" y2="${h - padB}" stroke="#e0e8e4" stroke-width="1" stroke-dasharray="2,2"/>
        <text x="${x}" y="${h - padB + 14}" font-size="10" fill="#62756f" text-anchor="middle">${pb.toFixed(1)}</text>
      `;
    });

    // 绘制折线
    let linesSvg = "";
    let activePoints = [];
    Object.keys(curves).forEach((code) => {
      const c = curves[code];
      const isCur = code === active;

      // 关键坐标点:
      // 点1: PB=0.8, target = c.maxRatio
      // 点2: PB=c.lowerPb, target = c.maxRatio
      // 点3: PB=2.5, target = 0.50
      // 点4: PB=2.8, target = 0.50
      const p1 = `${mapX(0.8)},${mapY(c.maxRatio)}`;
      const p2 = `${mapX(c.lowerPb)},${mapY(c.maxRatio)}`;
      const p3 = `${mapX(2.5)},${mapY(0.50)}`;
      const p4 = `${mapX(2.8)},${mapY(0.50)}`;
      const pointsStr = `${p1} ${p2} ${p3} ${p4}`;

      const strokeW = isCur ? 3.2 : 1.6;
      const strokeCol = isCur ? "var(--green, #176043)" : c.color;
      const strokeDash = isCur ? "none" : c.dash;
      const opacity = isCur ? 1.0 : 0.55;

      linesSvg += `
        <polyline points="${pointsStr}" fill="none" stroke="${strokeCol}" stroke-width="${strokeW}" stroke-dasharray="${strokeDash}" opacity="${opacity}" stroke-linecap="round" stroke-linejoin="round"/>
      `;

      if (isCur) {
        activePoints = [
          { x: mapX(c.lowerPb), y: mapY(c.maxRatio), label: `低估满仓: PB≤${c.lowerPb} ➔ ${(c.maxRatio * 100).toFixed(0)}%` },
          { x: mapX(2.5), y: mapY(0.50), label: "高估收敛: PB≥2.5 ➔ 50%" }
        ];
      }
    });

    // 选中的曲线打上端点高亮
    let highlightSvg = "";
    activePoints.forEach((pt) => {
      highlightSvg += `
        <circle cx="${pt.x}" cy="${pt.y}" r="4.5" fill="#fff" stroke="var(--green, #176043)" stroke-width="2.5"/>
      `;
    });

    return `
      <div class="param-guide-chart-box">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
          <strong style="font-size:12px;color:var(--ink);">宏观目标股票仓位与全市场 PB 估值曲线关系图</strong>
          <small style="color:var(--muted);font-size:11px;">横轴: 全市场中位数 PB | 纵轴: 目标股票仓位上限</small>
        </div>
        <div style="width:100%;overflow-x:auto;">
          <svg viewBox="0 0 ${w} ${h}" style="width:100%;max-width:100%;height:auto;display:block;">
            ${gridSvg}
            ${linesSvg}
            ${highlightSvg}
            <text x="${padL + 6}" y="${padT + 12}" font-size="10" fill="#176043" font-weight="700">← 极度低估加仓</text>
            <text x="${w - padR - 6}" y="${padT + 12}" font-size="10" fill="#d32f2f" font-weight="700" text-anchor="end">极度高估防守 →</text>
          </svg>
        </div>
        <div class="curve-legend-bar" style="display:flex;gap:12px;flex-wrap:wrap;justify-content:center;margin-top:8px;font-size:11px;">
          ${Object.keys(curves).map((k) => {
            const isCur = k === active;
            return `
              <span style="display:inline-flex;align-items:center;gap:4px;${isCur ? 'font-weight:700;color:var(--green);' : 'color:var(--muted);'}">
                <span style="width:14px;height:3px;background:${isCur ? 'var(--green)' : curves[k].color};border-radius:2px;"></span>
                ${curves[k].name} ${isCur ? '★ 当前选中' : ''}
              </span>
            `;
          }).join("")}
        </div>
      </div>
    `;
  }

  // 3. 弹窗打开与渲染
  let currentModalCallback = null;

  function hasEmpiricalEvidence(key) {
    const data = PARAM_GUIDE_DATA[key];
    return data ? data.hasEmpirical : false;
  }

  function openParamGuideModal(paramKey, opts = {}) {
    const data = PARAM_GUIDE_DATA[paramKey];
    if (!data) return;

    currentModalCallback = opts.onApply || null;
    const currentVal = opts.currentVal !== undefined ? opts.currentVal : "";
    const defaultVal = opts.defaultVal !== undefined ? opts.defaultVal : "";

    // 确保弹窗根节点存在
    let modalEl = document.getElementById("dashu-param-guide-modal-root");
    if (!modalEl) {
      modalEl = document.createElement("div");
      modalEl.id = "dashu-param-guide-modal-root";
      modalEl.className = "evidence-modal-backdrop";
      document.body.appendChild(modalEl);
    }

    const hasEmp = data.hasEmpirical && data.empirical;

    modalEl.innerHTML = `
      <div class="evidence-modal-card" style="max-width:840px;" role="dialog" aria-modal="true" aria-labelledby="param-guide-title">
        <div class="evidence-modal-header">
          <div class="evidence-header-left">
            <span class="evidence-tag">${data.category} · 规则、实证对比与决策指引</span>
            <h2 id="param-guide-title" class="evidence-modal-title">${data.title}</h2>
          </div>
          <button type="button" class="evidence-close-btn" id="btn-close-param-guide" aria-label="关闭">×</button>
        </div>

        <div class="evidence-modal-body" style="padding:20px 24px;">
          <!-- 机制简述 -->
          <div class="evidence-callout info" style="margin-bottom:18px;">
            <strong>物理规则机制：</strong> ${data.summary}
          </div>

          <!-- 可选 SVG 折线图展示 (仅宏观仓位方案) -->
          ${data.hasCurveSvg ? renderAllocationCurveSvg(currentVal) : ""}

          <!-- 规则对比表 -->
          <div class="evidence-sub-title">核心数学 / 触发规则与选项对比</div>
          <div class="evidence-table-wrap" style="margin-bottom:20px;">
            <table class="evidence-subtable">
              <thead>
                <tr>
                  <th style="min-width:140px;">选项名称与设定</th>
                  <th>精确数学 / 触发规则</th>
                  <th style="min-width:160px;">风险与收益特征</th>
                  <th style="min-width:100px;text-align:center;">状态 / 选用</th>
                </tr>
              </thead>
              <tbody>
                ${data.optionsTable.map((opt) => {
                  const isSelected = String(currentVal) === String(opt.value);
                  const isDefault = String(defaultVal) === String(opt.value);
                  return `
                    <tr class="${isSelected ? 'highlight-row' : ''}">
                      <td>
                        <strong>${opt.name}</strong>
                        ${isDefault ? '<br><small style="color:var(--muted);font-weight:600;">(预设默认)</small>' : ''}
                      </td>
                      <td>${opt.rule}</td>
                      <td><small style="color:var(--muted);">${opt.risk}</small></td>
                      <td style="text-align:center;">
                        ${isSelected 
                          ? '<span class="badge badge-ready" style="font-size:11px;">当前已选</span>' 
                          : `<button type="button" class="btn btn-secondary btn-sm btn-apply-param-opt" data-apply-key="${data.key}" data-apply-val="${opt.value}">采用此项</button>`}
                      </td>
                    </tr>
                  `;
                }).join("")}
              </tbody>
            </table>
          </div>

          <!-- 真实实证对比或定性说明 -->
          ${hasEmp ? `
            <div class="evidence-sub-title">真实单因子回测对比与实证数据</div>
            <div class="evidence-callout warning" style="margin-bottom:12px;font-size:12px;">
              <strong>实证结论：</strong> ${data.empirical.callout}
            </div>
            <div class="evidence-table-wrap" style="margin-bottom:14px;">
              <table class="evidence-subtable">
                <thead>
                  <tr>
                    ${data.empirical.headers.map((h) => `<th>${h}</th>`).join("")}
                  </tr>
                </thead>
                <tbody>
                  ${data.empirical.rows.map((row) => `
                    <tr>
                      ${row.map((cell, idx) => `<td>${idx === 0 ? `<strong>${cell}</strong>` : cell}</td>`).join("")}
                    </tr>
                  `).join("")}
                </tbody>
              </table>
            </div>
          ` : `
            <div class="evidence-sub-title">实证说明与原著理论边界</div>
            <div class="evidence-callout info" style="margin-bottom:18px;font-size:12px;line-height:1.6;">
              ${data.qualitativeNote.replace(/\n/g, '<br>')}
            </div>
          `}

          <!-- 投资者决策与选型建议 -->
          <div class="evidence-sub-title">投资者决策与选型建议</div>
          <ul style="padding-left:18px;margin:0 0 10px 0;font-size:13px;line-height:1.7;color:var(--ink);">
            ${data.guidance.map((g) => `<li>${g}</li>`).join("")}
          </ul>
        </div>

        <div class="evidence-modal-footer">
          <div class="evidence-footer-tip">
            <span>严谨声明：所有实证指标均源自真实回测与历史审计，不包含主观预测。</span>
          </div>
          <div class="evidence-footer-btns">
            ${hasEmp && data.empirical.reportId ? `
              <button type="button" class="btn btn-secondary btn-sm" id="btn-guide-open-report" data-report="${data.empirical.reportId}">查阅原始实证报告 ↗</button>
            ` : ''}
            <button type="button" class="btn btn-primary" id="btn-close-param-guide-bottom">我知道了</button>
          </div>
        </div>
      </div>
    `;

    modalEl.style.display = "flex";
    document.body.style.overflow = "hidden";

    // 绑定关闭事件
    const closeFn = () => closeParamGuideModal();
    modalEl.querySelector("#btn-close-param-guide").addEventListener("click", closeFn);
    modalEl.querySelector("#btn-close-param-guide-bottom").addEventListener("click", closeFn);
    modalEl.addEventListener("click", (e) => {
      if (e.target === modalEl) closeFn();
    });

    // 绑定快捷选用事件
    modalEl.querySelectorAll(".btn-apply-param-opt").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        const rawVal = e.target.getAttribute("data-apply-val");
        let parsed = rawVal;
        if (rawVal === "true") parsed = true;
        else if (rawVal === "false") parsed = false;
        else if (!isNaN(Number(rawVal)) && rawVal.trim() !== "") parsed = Number(rawVal);

        if (currentModalCallback) {
          currentModalCallback(parsed);
        }
        closeParamGuideModal();
      });
    });

    // 绑定阅读原始报告事件
    const openReportBtn = modalEl.querySelector("#btn-guide-open-report");
    if (openReportBtn) {
      openReportBtn.addEventListener("click", () => {
        const repId = openReportBtn.getAttribute("data-report");
        if (window.DashuEvidence && window.DashuEvidence.openReportReader) {
          window.DashuEvidence.openReportReader(repId);
        }
      });
    }
  }

  function closeParamGuideModal() {
    const modalEl = document.getElementById("dashu-param-guide-modal-root");
    if (modalEl) {
      modalEl.style.display = "none";
      // 检查阅读器和大实证弹窗
      const readerEl = document.getElementById("dashu-report-reader-root");
      const stratModal = document.getElementById("dashu-evidence-modal-root");
      const isOtherOpen = (readerEl && readerEl.style.display !== "none") ||
                          (stratModal && stratModal.style.display !== "none");
      if (!isOtherOpen) {
        document.body.style.overflow = "";
      }
    }
    currentModalCallback = null;
  }

  // 挂载到全局
  window.DashuParamGuide = {
    PARAM_GUIDE_DATA,
    hasEmpiricalEvidence,
    openParamGuideModal,
    closeParamGuideModal,
    renderAllocationCurveSvg
  };
})();
