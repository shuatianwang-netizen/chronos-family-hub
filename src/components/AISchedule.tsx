import { Clock, BookOpen, Coffee, Dumbbell } from "lucide-react";

const scheduleData = [
  { time: "06:30", activity: "晨间运动", type: "exercise", icon: Dumbbell },
  { time: "07:00", activity: "数学 · 高效时段", type: "study-hard", icon: BookOpen },
  { time: "08:30", activity: "英语阅读", type: "study", icon: BookOpen },
  { time: "10:00", activity: "休息 · 冥想", type: "break", icon: Coffee },
  { time: "10:20", activity: "物理刷题", type: "study-hard", icon: BookOpen },
  { time: "12:00", activity: "午餐 & 午休", type: "break", icon: Coffee },
  { time: "14:00", activity: "语文 · 作文练习", type: "study", icon: BookOpen },
  { time: "15:30", activity: "化学复习", type: "study", icon: BookOpen },
  { time: "17:00", activity: "自由活动", type: "break", icon: Dumbbell },
  { time: "19:00", activity: "历史/政治", type: "study", icon: BookOpen },
  { time: "20:30", activity: "错题整理", type: "study", icon: BookOpen },
  { time: "21:30", activity: "放松 · 准备休息", type: "break", icon: Coffee },
];

const typeStyles: Record<string, string> = {
  "study-hard": "border-l-4 border-l-morandi-blue bg-morandi-cream/50",
  study: "border-l-4 border-l-morandi-green bg-card",
  break: "border-l-4 border-l-morandi-sand bg-morandi-warm/30",
  exercise: "border-l-4 border-l-morandi-rose bg-card",
};

const AISchedule = () => {
  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <Clock className="h-5 w-5 text-primary" />
          <h3 className="text-lg font-semibold">AI 动态日程</h3>
        </div>
        <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-full">
          基于效率曲线生成
        </span>
      </div>
      <div className="space-y-2">
        {scheduleData.map((item, i) => {
          const Icon = item.icon;
          return (
            <div
              key={i}
              className={`flex items-center gap-3 rounded-lg p-3 transition-all hover:shadow-soft animate-fade-in ${typeStyles[item.type]}`}
              style={{ animationDelay: `${i * 50}ms` }}
            >
              <span className="text-xs font-mono text-muted-foreground w-12 shrink-0">
                {item.time}
              </span>
              <Icon className="h-4 w-4 text-muted-foreground shrink-0" />
              <span className="text-sm font-medium">{item.activity}</span>
            </div>
          );
        })}
      </div>
      <div className="flex gap-3 text-xs text-muted-foreground mt-4">
        <span className="flex items-center gap-1">
          <span className="w-3 h-3 rounded bg-morandi-blue/30" /> 高效学习
        </span>
        <span className="flex items-center gap-1">
          <span className="w-3 h-3 rounded bg-morandi-green/30" /> 常规学习
        </span>
        <span className="flex items-center gap-1">
          <span className="w-3 h-3 rounded bg-morandi-sand/30" /> 休息
        </span>
      </div>
    </div>
  );
};

export default AISchedule;
