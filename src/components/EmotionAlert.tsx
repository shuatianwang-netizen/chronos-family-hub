import { AlertTriangle, Heart, MessageCircle } from "lucide-react";

const alerts = [
  {
    level: "yellow",
    student: "小明",
    mood: "有些焦虑",
    time: "今天 15:30",
    suggestion: "试试对孩子说：'我注意到你最近很努力，周末一起去公园走走吧？'",
  },
  {
    level: "green",
    student: "小红",
    mood: "还不错",
    time: "今天 20:00",
    suggestion: "可以在晚餐时表扬孩子今天的学习态度，增强正向反馈。",
  },
];

const levelStyles: Record<string, string> = {
  yellow: "border-l-4 border-l-warning bg-warning/5",
  green: "border-l-4 border-l-success bg-success/5",
  red: "border-l-4 border-l-destructive bg-destructive/5",
};

const levelIcons: Record<string, string> = {
  yellow: "⚠️",
  green: "✅",
  red: "🚨",
};

const EmotionAlert = () => {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-2">
        <AlertTriangle className="h-5 w-5 text-warning" />
        <h3 className="text-lg font-semibold">情绪预警系统</h3>
      </div>
      <div className="space-y-3">
        {alerts.map((alert, i) => (
          <div
            key={i}
            className={`rounded-lg p-4 shadow-soft animate-fade-in ${levelStyles[alert.level]}`}
            style={{ animationDelay: `${i * 100}ms` }}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-semibold flex items-center gap-2">
                {levelIcons[alert.level]} {alert.student}
              </span>
              <span className="text-xs text-muted-foreground">{alert.time}</span>
            </div>
            <p className="text-xs text-muted-foreground mb-2">
              当前情绪：{alert.mood}
            </p>
            <div className="flex items-start gap-2 bg-card/60 rounded-md p-3">
              <MessageCircle className="h-4 w-4 text-morandi-green shrink-0 mt-0.5" />
              <p className="text-xs">{alert.suggestion}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="rounded-lg bg-morandi-warm/30 p-4">
        <div className="flex items-center gap-2 mb-2">
          <Heart className="h-4 w-4 text-morandi-rose" />
          <p className="text-sm font-medium">冲突规避指南</p>
        </div>
        <ul className="text-xs text-muted-foreground space-y-1">
          <li>• 避免在孩子学习时频繁进出房间</li>
          <li>• 成绩下降时先倾听，后分析</li>
          <li>• 使用"我们一起想办法"替代"你应该..."</li>
        </ul>
      </div>
    </div>
  );
};

export default EmotionAlert;
