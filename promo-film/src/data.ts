export const report = {
  project: "示例仓库",
  date: "2026-11-22",
  total: 74,
  verdict: "成长期 · 局部收敛",
  summary: "骨架稳、主流程已通；建议用轻量模型清理重复样式与简单热点，用高阶模型重写 1 处核心补丁模块并补全权限校验。",
};

export const kpis = [
  {val: "6", unit: "项", lbl: "建议修复"},
  {val: "1", unit: "项", lbl: "高风险高收益"},
  {val: "4", unit: "项", lbl: "轻量模型可修"},
  {val: "2", unit: "项", lbl: "高风险豁免不修"},
];

export const dims = [
  {name: "UI 控件收敛度", score: 11, max: 15},
  {name: "非补丁与模块化", score: 11, max: 15},
  {name: "性能与数学健康度", score: 14, max: 20},
  {name: "架构秩序与抗风险", score: 16, max: 20},
  {name: "安全、数据与可观测", score: 14, max: 20},
  {name: "发布就绪与可测性", score: 8, max: 10},
];

export type Model = "fast" | "opus" | "hold";

export const actions: {name: string; risk: string; payoff: string; model: Model; desc: string}[] = [
  {
    name: "合并 3 套重复扫描按钮",
    risk: "低风险",
    payoff: "中收益",
    model: "fast",
    desc: "结构完全一致，只换入参；单文件秒改。",
  },
  {
    name: "目录聚合改祖先哈希索引",
    risk: "低风险",
    payoff: "高收益",
    model: "fast",
    desc: "先锁单测快照，O(n²) 降为 O(n)。",
  },
  {
    name: "补齐删除命令窗口鉴权",
    risk: "高风险",
    payoff: "高收益",
    model: "opus",
    desc: "多窗口权限边界，先锁契约再改。",
  },
  {
    name: "为出站请求补退避与预算",
    risk: "中风险",
    payoff: "高收益",
    model: "opus",
    desc: "跨文件重试策略，涉及状态机。",
  },
];

export const evidence = [
  {loc: "src/pages/checkout.tsx:112", note: "手写按钮 ×8", tag: "draft"},
  {loc: "src/lib/scan.ts:248", note: "includes() 在循环内", tag: "draft"},
  {loc: "src/api/delete.ts:61", note: "空 catch {}", tag: "draft"},
  {loc: "src/core/scanEngine.ts:1", note: "单文件 612 行", tag: "semi"},
  {loc: "src/api/retry.ts:33", note: "重试无退避", tag: "draft"},
  {loc: "src/report/render.ts:87", note: "循环内逐条查询", tag: "draft"},
  {loc: "src/core/pricing.ts:140", note: "浮点表示金额", tag: "draft"},
  {loc: "src/ui/Button.tsx:14", note: "令牌已存在未使用", tag: "semi"},
];

export const stages = [
  {n: "01", title: "微观 / 叶子", body: "单文件逐项取证", foot: "24 条叶子信号"},
  {n: "02", title: "中层涌现", body: "按调用图聚类命名", foot: "6 类中等异味"},
  {n: "03", title: "宏观综合", body: "分层秩序与门禁", foot: "3 条交付结论"},
];

export const steps = [
  {n: "①", title: "Git 检查点", body: "干净状态 · 备份 · 独立分支"},
  {n: "②", title: "模块拆分", body: "一个子代理只负责一个模块"},
  {n: "③", title: "特征化锁定", body: "重写前先冻结可观察行为"},
  {n: "④", title: "等价验证", body: "行为等价 + 热点基准对比"},
  {n: "⑤", title: "逐模块提交", body: "一模块一提交，可单独回滚"},
  {n: "⑥", title: "Handoff", body: "给下一个 AI 的说明书"},
];

export const matrix = {
  cols: ["高收益", "中收益", "低收益"],
  rows: ["高风险", "中风险", "低风险"],
  cells: [
    [{k: "opus", label: "高阶模型", sub: "先锁快照"}, {k: "hold", label: "豁免", sub: "不修"}, {k: "hold", label: "豁免", sub: "不修"}],
    [{k: "opus", label: "按范围", sub: "跨文件升高阶"}, {k: "fast", label: "视范围", sub: "单文件下沉"}, {k: "hold", label: "豁免", sub: "不修"}],
    [{k: "fast", label: "轻量模型", sub: "行为不变"}, {k: "fast", label: "轻量模型", sub: "单文件闭合"}, {k: "fast", label: "按情况", sub: "低优先清理"}],
  ] as {k: Model; label: string; sub: string}[][],
};

export const bands = [
  {range: "85–100", label: "可交付 · 收尾"},
  {range: "70–84", label: "成长期 · 局部收敛"},
  {range: "50–69", label: "草稿态 · 先立骨架"},
  {range: "< 50", label: "高风险 · 暂停扩功能"},
];
