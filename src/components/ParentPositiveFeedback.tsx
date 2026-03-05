import { Star, TrendingUp, Award } from "lucide-react";

const feedbacks = [
  {
    icon: TrendingUp,
    text: "因为你这周的耐心，孩子的情绪稳定性提升了 20%，你真棒！",
    metric: "+20%",
    metricLabel: "情绪稳定性",
  },
  {
    icon: Star,
    text: "你已经连续 5 天没有在学习时打扰孩子，亲子信任度正在提升！",
    metric: "5天",
    metricLabel: "连续达标",
  },
  {
    icon: Award,
    text: "本周你主动和孩子进行了 3 次非学习话题聊天，关系更亲密了",
    metric: "3次",
    metricLabel: "有效沟通",
  },
];

const ParentPositiveFeedback = () => {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-2">
        <Star className="h-5 w-5 text-warning" />
        <h3 className="text-lg font-semibold">正面反馈激励</h3>
      </div>

      <div className="rounded-2xl bg-gradient-to-r from-success/10 to-morandi-green/10 p-4 text-center">
        <p className="text-sm font-medium">🌟 本周家长表现评级</p>
        <p className="text-3xl font-bold text-success mt-1">A+</p>
        <p className="text-xs text-muted-foreground mt-1">你的改变正在让家庭变得更温暖</p>
      </div>

      <div className="space-y-2.5">
        {feedbacks.map((fb, i) => {
          const Icon = fb.icon;
          return (
            <div
              key={i}
              className="flex items-start gap-3 rounded-2xl bg-card p-4 shadow-soft animate-fade-in"
              style={{ animationDelay: `${i * 80}ms` }}
            >
              <div className="shrink-0 w-10 h-10 rounded-xl bg-success/10 flex items-center justify-center">
                <Icon className="h-5 w-5 text-success" />
              </div>
              <div className="flex-1">
                <p className="text-sm leading-relaxed">{fb.text}</p>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-lg font-bold text-success">{fb.metric}</span>
                  <span className="text-xs text-muted-foreground">{fb.metricLabel}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ParentPositiveFeedback;
