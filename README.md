# 大数投资 (齐东平原著) HTML 交互原型

这是前端需求确认阶段的高保真静态原型，默认采用已确认的“浅色数据密集”方向，并保留“浅色简洁”供对照。

本原型已全面结合 `AshareDashuStrategy` 与 `BrokerAccount` 的真实后端业务能力完成系统性重构：
1. **单一实盘实例视角**：消除旧原型账号与实例割裂及双预算冲突，以「实盘策略组合」为核心动线；
2. **四大高频核心闭环**：
   - **今日工作台 (`home.html`)**：下一步行动引导、策略资金图形化全景（方案 A 水位条 / 方案 B 双柱与表盘双视图对比）、组合净值曲线（实际执行 vs 按需缓存的理论影子曲线与可选沪深 300 基准）、政策自愈状态、最新买卖建议速览与页内手动扫描确认模态框；
   - **扫描与持仓报告 (`scans.html`)**：多日切换、买卖建议全字段表（含 0 建议空状态）、当前持仓全景（策略 A 股 vs 非 A 股/基金豁免）、信号漏斗与残余原因诊断；
   - **账单与成交关联 (`association.html`)**：交割单上传、差额 ≤ ¥100 自动自愈与 > ¥100 安全阻断演示、建议—成交主从批量勾选工作台、非建议交易披露；
   - **实例与策略管理 (`instances.html`)**：实例列表生命周期管理、Top 5 预置方案 21 年权威实证对照、底层资金账号源维护与删除保护；
3. **新建实例三步向导 (`setup.html`) 与策略实证查看器**：选 Top 5 策略 ➔ 空仓现金起步 (对齐 `init-empty`) / 传交割单 ➔ 别名与固定计划预算；支持在向导与策略库中一键穿透查阅 W1–W5 五体制回测矩阵、645万条流式审计零违规结论、15降至3避雷名单及原始研报精读。

## 打开方式

在仓库根目录运行：

```bash
python3 -m http.server 4173 --directory docs/interactive-prototype
```

访问 `http://127.0.0.1:4173/`，将自动进入 `home.html` 工作台。

## 页面清单（共 10 个 HTML 页面）

- `index.html`：默认重定向入口与静态索引导航
- `home.html`：主导航 1 · 今日工作台
- `scans.html`：主导航 2 · 扫描与持仓报告
- `association.html`：主导航 3 · 账单与成交关联
- `instances.html`：主导航 4 · 实例与策略管理
- `setup.html`：新建实盘实例三步渐进向导
- `login.html`：受邀用户登录页
- `invite.html`：接受邀请激活页
- `invite-invalid.html`：邀请链接失效提示页
- `design.html`：完整前端交互文字设计稿

## 交互冒烟检查

使用已安装的 Playwright 和 Chromium 运行全链路冒烟测试（覆盖全站链接有效性、桌面端核心动线、移动端手风琴与建号流程）：

```bash
CHROMIUM_PATH="/path/to/Chromium" .venv/bin/python docs/interactive-prototype/interaction-smoke.py
```
