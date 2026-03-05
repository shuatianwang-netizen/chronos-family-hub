import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Clock, BookOpen, Coffee, Dumbbell, Plus, Sparkles, CalendarDays } from "lucide-react";

const defaultSchedule = [
  { time: "06:30", activity: "晨间运动", type: "exercise", icon: Dumbbell },
  { time: "07:00", activity: "数学 · 高效时段", type: "study-hard", icon: BookOpen },
  { time: "08:30", activity: "英语阅读", type: "study", icon: BookOpen },
  { time: "10:00", activity: "休息 · 冥想放松", type: "break", icon: Coffee },
  { time: "10:20", activity: "物理刷题", type: "study-hard", icon: BookOpen },
  { time: "12:00", activity: "午餐 & 午休", type: "break", icon: Coffee },
  { time: "14:00", activity: "语文 · 作文练习", type: "study", icon: BookOpen },
  { time: "15:30", activity: "自由活动 / 运动", type: "break", icon: Dumbbell },
  { time: "17:00", activity: "晚餐", type: "break", icon: Coffee },
  { time: "19:00", activity: "错题整理", type: "study", icon: BookOpen },
  { time: "20:30", activity: "轻松复习", type: "study", icon: BookOpen },
  { time: "21:30", activity: "放松 · 准备休息", type: "break", icon: Coffee },
];

const typeStyles: Record<string, string> = {
  "study-hard": "border-l-4 border-l-morandi-blue bg-morandi-cream/50",
  study: "border-l-4 border-l-morandi-green bg-card",
  break: "border-l-4 border-l-morandi-sand bg-morandi-warm/30",
  exercise: "border-l-4 border-l-morandi-rose bg-card",
};

const SchedulePlanner = () => {
  const [showInput, setShowInput] = useState(false);
  const [schoolStart, setSchoolStart] = useState("07:30");
  const [schoolEnd, setSchoolEnd] = useState("17:00");
  const [dinnerTime, setDinnerTime] = useState("18:00");
  const [extraTask, setExtraTask] = useState("");

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <Clock className="h-5 w-5 text-primary" />
          <h3 className="text-lg font-semibold">AI 动态日程</h3>
        </div>
        <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-full">
          基于效率曲线生成
        </span>
      </div>

      {/* Info input area */}
      <div className="rounded-2xl bg-morandi-cream/40 p-4 space-y-3">
        <div className="flex items-center gap-2">
          <CalendarDays className="h-4 w-4 text-morandi-blue" />
          <p className="text-sm font-medium">课程信息录入</p>
        </div>
        <div className="grid grid-cols-3 gap-2">
          <div>
            <label className="text-xs text-muted-foreground">上学时间</label>
            <Input
              type="time"
              value={schoolStart}
              onChange={(e) => setSchoolStart(e.target.value)}
              className="rounded-xl text-xs h-8"
            />
          </div>
          <div>
            <label className="text-xs text-muted-foreground">放学时间</label>
            <Input
              type="time"
              value={schoolEnd}
              onChange={(e) => setSchoolEnd(e.target.value)}
              className="rounded-xl text-xs h-8"
            />
          </div>
          <div>
            <label className="text-xs text-muted-foreground">晚餐时间</label>
            <Input
              type="time"
              value={dinnerTime}
              onChange={(e) => setDinnerTime(e.target.value)}
              className="rounded-xl text-xs h-8"
            />
          </div>
        </div>
        <div className="flex gap-2">
          <Input
            placeholder="添加临时事项（如：周三模考复习）"
            value={extraTask}
            onChange={(e) => setExtraTask(e.target.value)}
            className="rounded-xl text-xs h-8 flex-1"
          />
          <Button variant="outline" size="sm" className="rounded-xl h-8 text-xs gap-1">
            <Plus className="h-3 w-3" />
            添加
          </Button>
        </div>
        <Button size="sm" className="w-full rounded-xl text-xs gap-1.5">
          <Sparkles className="h-3.5 w-3.5" />
          重新生成日程
        </Button>
      </div>

      {/* Schedule */}
      <div className="space-y-1.5">
        {defaultSchedule.map((item, i) => {
          const Icon = item.icon;
          return (
            <div
              key={i}
              className={`flex items-center gap-3 rounded-xl p-3 transition-all hover:shadow-soft animate-fade-in ${typeStyles[item.type]}`}
              style={{ animationDelay: `${i * 40}ms` }}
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

      {/* Legend */}
      <div className="flex flex-wrap gap-3 text-xs text-muted-foreground mt-2">
        <span className="flex items-center gap-1">
          <span className="w-3 h-3 rounded bg-morandi-blue/30" /> 高效学习
        </span>
        <span className="flex items-center gap-1">
          <span className="w-3 h-3 rounded bg-morandi-green/30" /> 常规学习
        </span>
        <span className="flex items-center gap-1">
          <span className="w-3 h-3 rounded bg-morandi-sand/30" /> 休息
        </span>
        <span className="flex items-center gap-1">
          <span className="w-3 h-3 rounded bg-morandi-rose/30" /> 运动
        </span>
      </div>
    </div>
  );
};

export default SchedulePlanner;
