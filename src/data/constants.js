export const HALL_POOL = [
  { id: 1,  title: "一键生成会议纪要", content: "希望开完会议后智能体能自动整理并发送纪要给所有参会人员。", category: "自动化", author: "张 **", date: "8月29日", likes: 128, status: "evaluating" },
  { id: 2,  title: "Excel 报表直接生成", content: "对话结果可以一键导出为带图表的 Excel 文件。", category: "数据分析", author: "李 **", date: "8月27日", likes: 96,  status: "pending" },
  { id: 3,  title: "跨系统数据打通", content: "希望智能体能直接读取 OA 和核心系统数据，不用手动复制粘贴。", category: "数据分析", author: "王 **", date: "8月25日", likes: 214, status: "done" },
  { id: 4,  title: "智能周报生成", content: "每周五自动汇总本周工作内容，生成规范的周报模板。", category: "文档与办公", author: "刘 **", date: "8月24日", likes: 87,  status: "evaluating" },
  { id: 5,  title: "代码审查辅助", content: "提交代码时能帮忙做初步的代码质量检查和安全审计。", category: "代码与开发", author: "陈 **", date: "8月22日", likes: 63,  status: "pending" },
  { id: 6,  title: "内部知识库问答", content: "能够检索公司内部文档、规章制度，快速给出准确答案。", category: "知识库", author: "赵 **", date: "8月20日", likes: 175, status: "done" },
  { id: 7,  title: "智能排班助手", content: "根据人员可用性和业务需求自动生成最优排班方案。", category: "自动化", author: "孙 **", date: "8月18日", likes: 52,  status: "pending" },
  { id: 8,  title: "合同风险扫描", content: "上传合同后能自动标注潜在法律风险点并给出修改建议。", category: "文档与办公", author: "周 **", date: "8月16日", likes: 143, status: "evaluating" },
  { id: 9,  title: "多语言翻译润色", content: "金融术语翻译后能结合上下文做专业润色，不只是机器直译。", category: "文档与办公", author: "吴 **", date: "8月14日", likes: 38,  status: "pending" },
  { id: 10, title: "客户意图识别", content: "通话录音转文字后能分析客户意图，自动标注服务机会。", category: "数据分析", author: "郑 **", date: "8月12日", likes: 201, status: "done" },
  { id: 11, title: "SQL 自然语言查询", content: "用中文描述需求，智能体自动生成 SQL 并返回查询结果。", category: "代码与开发", author: "冯 **", date: "8月10日", likes: 119, status: "evaluating" },
  { id: 12, title: "政策文件解读", content: "上传监管政策后，能快速总结要点并给出合规建议。", category: "知识库", author: "蒋 **", date: "8月8日", likes: 76,  status: "done" },
  { id: 13, title: "智能客服话术推荐", content: "客服对话时实时推荐最佳应答话术，提升服务质量。", category: "自动化", author: "沈 **", date: "8月6日", likes: 92,  status: "pending" },
  { id: 14, title: "贷款材料预审", content: "客户提交材料后智能体先做完整性和合规性预检。", category: "数据分析", author: "韩 **", date: "8月4日", likes: 167, status: "evaluating" },
  { id: 15, title: "API 文档自动生成", content: "根据代码注释自动生成规范的 API 接口文档。", category: "代码与开发", author: "杨 **", date: "8月2日", likes: 44,  status: "pending" },
  { id: 16, title: "情绪分析报告", content: "分析客户反馈，生成情绪趋势和满意度分析报告。", category: "数据分析", author: "朱 **", date: "7月30日", likes: 83,  status: "done" },
  { id: 17, title: "定期任务提醒", content: "设定关键节点后智能体自动发提醒并跟踪完成情况。", category: "自动化", author: "秦 **", date: "7月28日", likes: 59,  status: "evaluating" },
  { id: 18, title: "跨部门协同文档", content: "多人编辑时能实时同步，并追踪每处修改的责任人。", category: "文档与办公", author: "尤 **", date: "7月26日", likes: 71,  status: "pending" },
  { id: 19, title: "个性化学习路径", content: "根据员工技能评估结果推荐定制化培训内容和资料。", category: "知识库", author: "许 **", date: "7月24日", likes: 108, status: "done" },
  { id: 20, title: "实时汇率换算", content: "对话中提到金额时自动换算并标注当前汇率来源。", category: "数据分析", author: "何 **", date: "7月22日", likes: 31,  status: "pending" },
]

export const MY_WISHES = [
  {
    id: 1,
    date: "2026年8月28日",
    category: "数据分析",
    title: "Excel 报表自动生成",
    content: "希望智能体能够直接从对话结果生成 Excel 报表，包含图表和数据透视表。",
    status: "pending",
  },
  {
    id: 2,
    date: "2026年8月14日",
    category: "工作流自动化",
    title: "定期任务与周报自动化",
    content: "希望能够设置定期任务，让智能体每周一早上自动发送工作摘要报告。",
    status: "evaluating",
    reply: {
      author: "官方指挥中心",
      date: "2026年8月20日",
      text: "这个想法非常棒！我们已与核心团队完成评审，并将其纳入第 42 个迭代计划。预计交付时间：2026年9月15日，敬请期待！🚀",
    },
  },
  {
    id: 3,
    date: "2026年7月30日",
    category: "知识库",
    title: "跨会话持久知识记忆",
    content: "希望智能体能够从企业内部文档中学习，并在跨会话时保持专属领域上下文记忆。",
    status: "done",
    reply: {
      author: "官方指挥中心",
      date: "2026年8月12日",
      text: "任务完成！持久化知识库功能已正式上线。前往「设置 → 知识库管理」即可上传您的文档，智能体将永久记住所有内容。✨",
    },
  },
]

export const STATUS_CONFIG = {
  pending:    { label: "待审核",    dot: "bg-amber-400",   badge: "bg-amber-50 text-amber-600 border border-amber-200",       ring: "shadow-[0_0_10px_rgba(251,191,36,0.35)]",   nodeBg: "bg-amber-400",   nodeRing: "ring-4 ring-amber-100 shadow-[0_0_14px_rgba(251,191,36,0.4)]" },
  evaluating: { label: "评估中",    dot: "bg-sky-400",     badge: "bg-sky-50 text-sky-600 border border-sky-200",             ring: "shadow-[0_0_10px_rgba(56,189,248,0.35)]",   nodeBg: "bg-sky-400",     nodeRing: "ring-4 ring-sky-100 shadow-[0_0_14px_rgba(56,189,248,0.4)]" },
  done:       { label: "愿望成真 ✦", dot: "bg-emerald-400", badge: "bg-emerald-50 text-emerald-600 border border-emerald-200", ring: "shadow-[0_0_10px_rgba(52,211,153,0.35)]",   nodeBg: "bg-emerald-400", nodeRing: "ring-4 ring-emerald-100 shadow-[0_0_14px_rgba(52,211,153,0.4)]" },
}

export const CATEGORY_DOT = {
  "文档与办公":  "bg-violet-400",
  "代码与开发":  "bg-blue-500",
  "数据分析":    "bg-cyan-500",
  "工作流自动化":"bg-cyan-500",
  "自动化":      "bg-orange-400",
  "知识库":      "bg-emerald-500",
  "其他":        "bg-slate-400",
}

export const CATEGORIES = ["文档与办公", "代码与开发", "数据分析", "自动化", "知识库", "其他"]

export const CATEGORY_COLORS = {
  "文档与办公": "bg-violet-100 text-violet-600 border-violet-200 hover:bg-violet-200",
  "代码与开发": "bg-blue-100 text-blue-600 border-blue-200 hover:bg-blue-200",
  "数据分析":   "bg-cyan-100 text-cyan-600 border-cyan-200 hover:bg-cyan-200",
  "自动化":     "bg-orange-100 text-orange-600 border-orange-200 hover:bg-orange-200",
  "知识库":     "bg-emerald-100 text-emerald-600 border-emerald-200 hover:bg-emerald-200",
  "其他":       "bg-slate-100 text-slate-500 border-slate-200 hover:bg-slate-200",
}
