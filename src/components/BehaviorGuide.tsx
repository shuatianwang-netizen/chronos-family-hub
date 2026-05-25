import { Shield, CheckCircle, Lightbulb, Heart } from "lucide-react";

const guidelines = [
  {
    title: "先倾听，再回应",
    description: "当孩子愿意说话时，先说「我听到了」，避免立刻给建议或追问成绩。",
    type: "rule",
  },
  {
    title: "每天 5 分钟非学习话题",
    description: "聊聊兴趣、朋友或日常小事，让关系不只围绕学习。",
    type: "tip",
  },
  {
    title: "固定时间关心，而非随时追问",
    description: "例如晚餐时轻松聊几句即可，避免频繁进出房间或反复问作业。",
    type: "rule",
  },
  {
    title: "管理好自己的焦虑",
    description: "您的情绪稳定是孩子安全感的重要来源；感到焦虑时先深呼吸再开口。",
    type: "tip",
  },
  {
    title: "用「我们一起」代替「你应该」",
    description: "邀请式沟通比命令式更容易让孩子感到被支持，而非被监控。",
    type: "rule",
  },
];

const BehaviorGuide = () => {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Shield className="h-5 w-5 text-primary" />
          <h3 className="text-lg font-semibold">行为指南 · 沟通建议</h3>
        </div>
        <span className="text-xs bg-primary/10 text-primary px-2 py-0.5 rounded-full">
          重点参考
        </span>
      </div>

      <div className="rounded-2xl bg-morandi-cream/40 p-4 flex items-start gap-3">
        <Heart className="h-4 w-4 text-morandi-rose shrink-0 mt-0.5" />
        <p className="text-xs text-muted-foreground leading-relaxed">
          以下建议基于整体陪伴节奏生成，<span className="font-medium text-foreground">不涉及孩子具体情绪记录</span>，帮助您在尊重隐私的前提下更好地支持孩子。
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
