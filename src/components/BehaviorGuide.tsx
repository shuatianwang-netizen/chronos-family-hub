import { Shield, CheckCircle, Lightbulb, TrendingUp } from "lucide-react";

const guidelines = [
  {
    title: "多倾听、少反问",
    description: "当孩子倾诉时，先说\"我理解\"，而不是\"为什么你不...\"",
    type: "rule",
  },
  {
    title: "保持每天5分钟非学习话题聊天",
    description: "聊聊孩子的兴趣爱好、朋友趣事，让关系不仅仅围绕学习。",
    type: "tip",
  },
  {
    title: "仅在固定时间检查作业",
    description: "建议晚上 21:00 进行一次确认即可，避免频繁打扰和过度监控。",
    type: "rule",
  },
  {
    title: "在孩子面前管理好自己的焦虑",
    description: "您的情绪稳定是孩子安全感的来源，焦虑时先深呼吸。",
    type: "tip",
  },
  {
    title: "周末确保半天自由时间",
    description: "不安排任何学习任务，让孩子有空间做自己喜欢的事。",
    type: "rule",
  },
];

const BehaviorGuide = () => {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Shield className="h-5 w-5 text-primary" />
          <h3 className="text-lg font-semibold">动态行为准则</h3>
        </div>
        <span className="text-xs bg-muted px-2 py-0.5 rounded-full text-muted-foreground">
          基于近期心境生成
        </span>
      </div>

      <div className="rounded-2xl bg-morandi-cream/40 p-4 flex items-start gap-3">
        <TrendingUp className="h-4 w-4 text-morandi-green shrink-0 mt-0.5" />
        <p className="text-xs text-muted-foreground">
          孩子近一周心境状态：<span className="font-medium text-foreground">偏低沉</span>，
          以下准则会帮助您更好地陪伴和支持。
        </p>
      </div>

      <div className="space-y-2.5">
        {guidelines.map((g, i) => (
          <div
            key={i}
            className="flex gap-3 rounded-2xl bg-card p-4 shadow-soft animate-fade-in"
            style={{ animationDelay: `${i * 80}ms` }}
          >
            {g.type === "rule" ? (
              <CheckCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
            ) : (
              <Lightbulb className="h-5 w-5 text-warning shrink-0 mt-0.5" />
            )}
            <div>
              <p className="text-sm font-semibold">{g.title}</p>
              <p className="text-xs text-muted-foreground mt-1 leading-relaxed">{g.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BehaviorGuide;
