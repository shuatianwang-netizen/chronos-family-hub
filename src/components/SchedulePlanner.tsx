import { useQuery } from "@tanstack/react-query";
import { Clock, BookOpen, Coffee, Sparkles, Loader2 } from "lucide-react";
import { fetchSchedules } from "@/lib/supabase";
import { toScheduleItems } from "@/lib/scheduleGenerator";
import type { ScheduleItem } from "@/lib/scheduleGenerator";

const typeStyles: Record<string, string> = {
  "study-hard": "border-l-4 border-l-morandi-blue bg-morandi-cream/50",
  study: "border-l-4 border-l-morandi-green bg-card",
  break: "border-l-4 border-l-morandi-sand bg-morandi-warm/30",
  exercise: "border-l-4 border-l-morandi-rose bg-card",
};

interface SchedulePlannerProps {
  isLoading?: boolean;
  scheduleGenerated?: boolean;
  generatedSchedule?: ScheduleItem[] | null;
}

const SchedulePlanner = ({
  isLoading: externalLoading,
  scheduleGenerated,
  generatedSchedule,
}: SchedulePlannerProps) => {
  const { data: rows = [] } = useQuery({
    queryKey: ["schedules"],
    queryFn: fetchSchedules,
  });

  const scheduleFromDb = rows.length > 0 ? toScheduleItems(rows) : [];
  const schedule = (generatedSchedule && generatedSchedule.length > 0)
    ? generatedSchedule
    : scheduleFromDb;
  const showLoading = externalLoading;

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

      {showLoading ? (
        <div className="rounded-2xl bg-morandi-cream/40 p-8 flex flex-col items-center justify-center gap-4 min-h-[200px]">
          <Loader2 className="h-12 w-12 text-primary animate-spin" />
          <p className="text-sm text-muted-foreground">AI 正在计算你的黄金时间...</p>
        </div>
      ) : schedule.length > 0 ? (
        <>
          <div className="space-y-1.5">
            {schedule.map((item, i) => {
              const Icon = item.icon;
              return (
                <div
                  key={`${item.time}-${item.activity}-${i}`}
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
          </div>
        </>
      ) : (
        <div className="rounded-2xl bg-morandi-cream/40 p-8 text-center space-y-3">
          <Sparkles className="mx-auto h-10 w-10 text-morandi-blue/60" />
          <p className="text-sm text-muted-foreground">
            完成左侧学习偏好问卷后，将在这里展示你的专属日程
          </p>
          <p className="text-xs text-muted-foreground">
            我们会把最难的任务安排在你的黄金时间 ✨
          </p>
        </div>
      )}
    </div>
  );
};

export default SchedulePlanner;
