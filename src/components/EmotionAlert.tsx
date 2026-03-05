import { AlertTriangle, Heart, MessageCircle, ShieldAlert } from "lucide-react";

const alerts = [
  {
    level: "red",
    student: "小明",
    mood: "极度焦虑",
    severity: "重度",
    time: "今天 15:30",
    suggestion: "孩子目前处于极度焦虑，请务必停止询问作业，给予静默的陪伴。可以默默端一杯温水放在书桌上。",
    mandatory: true,
  },
  {
    level: "yellow",
    student: "小明",
    mood: "有些疲惫",
    severity: "中度",
    time: "今天 12:00",
    suggestion: "孩子今天有点累，晚上可以准备点他爱吃的，不要主动提及学习。",
    mandatory: false,
  },
  {
    level: "green",
    student: "小明",
    mood: "心情不错",
    severity: "轻度",
    time: "昨天 20:00",
    suggestion: "孩子状态不错！可以在晚餐时表扬他今天的学习态度，增强正向反馈。",
    mandatory: false,
  },
];

const levelStyles: Record<string, string> = {
  yellow: "border-l-4 border-l-warning bg-warning/5",
  green: "border-l-4 border-l-success bg-success/5",
  red: "border-l-4 border-l-destructive bg-destructive/5 animate-[pulse_2s_ease-in-out_infinite] ring-2 ring-destructive/30",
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
        <span className="text-xs bg-muted px-2 py-0.5 rounded-full text-muted-foreground">
          基于学生端实时数据
        </span>
      </div>
      <div className="space-y-3">
        {alerts.map((alert, i) => (
          <div
            key={i}
            className={`rounded-2xl p-4 shadow-soft animate-fade-in ${levelStyles[alert.level]}`}
            style={{ animationDelay: `${i * 100}ms` }}
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-semibold flex items-center gap-2">
                {levelIcons[alert.level]} {alert.student}
                {alert.mandatory && (
                  <span className="text-xs bg-destructive text-destructive-foreground px-2 py-0.5 rounded-full flex items-center gap-1">
                    <ShieldAlert className="h-3 w-3" />
                    必须遵守
                  </span>
                )}
              </span>
              <span className="text-xs text-muted-foreground">{alert.time}</span>
            </div>
            <p className="text-xs text-muted-foreground mb-2">
              当前情绪：{alert.mood} · {alert.severity}
            </p>
            <div className="flex items-start gap-2 bg-card/60 rounded-xl p-3">
              <MessageCircle className="h-4 w-4 text-morandi-green shrink-0 mt-0.5" />
              <p className="text-xs leading-relaxed">{alert.suggestion}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Conflict avoidance guide */}
      <div className="rounded-2xl bg-morandi-warm/30 p-4">
        <div className="flex items-center gap-2 mb-2">
          <Heart className="h-4 w-4 text-morandi-rose" />
          <p className="text-sm font-medium">冲突规避指南</p>
        </div>
        <ul className="text-xs text-muted-foreground space-y-1.5">
          <li>• 避免在孩子学习时频繁进出房间</li>
          <li>• 成绩下降时先倾听，后分析</li>
          <li>• 使用"我们一起想办法"替代"你应该..."</li>
          <li>• 永远不要拿孩子和别人比较</li>
        </ul>
      </div>
    </div>
  );
};

export default EmotionAlert;
