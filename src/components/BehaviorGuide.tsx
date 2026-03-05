import { Shield, CheckCircle, AlertTriangle } from "lucide-react";

const guidelines = [
  {
    title: "作业检查时间",
    description: "仅在晚上 21:00 进行一次作业完成情况的确认，避免频繁打扰。",
    type: "rule",
  },
  {
    title: "鼓励而非批评",
    description: "发现进步时及时表扬，发现问题时用\"我注意到...\"而非\"你怎么又...\"来开启对话。",
    type: "tip",
  },
  {
    title: "尊重学习节奏",
    description: "不同学生有不同的高效时段，尊重 AI 生成的个性化日程安排。",
    type: "rule",
  },
  {
    title: "周末放松时间",
    description: "确保每周至少半天完全自由的时间，不安排任何学习任务。",
    type: "tip",
  },
];

const BehaviorGuide = () => {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-2">
        <Shield className="h-5 w-5 text-primary" />
        <h3 className="text-lg font-semibold">行为准则手册</h3>
      </div>
      <p className="text-sm text-muted-foreground">
        以下准则帮助您在陪伴孩子学习的过程中，保持适度的关注与支持。
      </p>
      <div className="space-y-3">
        {guidelines.map((g, i) => (
          <div
            key={i}
            className="flex gap-3 rounded-lg bg-card p-4 shadow-soft animate-fade-in"
            style={{ animationDelay: `${i * 80}ms` }}
          >
            {g.type === "rule" ? (
              <CheckCircle className="h-5 w-5 text-primary shrink-0 mt-0.5" />
            ) : (
              <AlertTriangle className="h-5 w-5 text-warning shrink-0 mt-0.5" />
            )}
            <div>
              <p className="text-sm font-semibold">{g.title}</p>
              <p className="text-xs text-muted-foreground mt-1">{g.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BehaviorGuide;
