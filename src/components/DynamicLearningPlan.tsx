import SchedulePlanner from "@/components/SchedulePlanner";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Target } from "lucide-react";
import { useStudent } from "@/context/StudentContext";
import type { ScheduleItem } from "@/lib/scheduleGenerator";

const emotionPlanHints: Record<string, string> = {
  anxious: "检测到近期偏紧张，规划已自动减少连续高强度任务，并预留放松时段。",
  overwhelmed: "压力较大时，建议分段学习；规划已加入更多休息节点。",
  tired: "疲惫状态下，规划优先安排轻量复习与睡眠准备时间。",
  sad: "情绪低落时，规划减少挑战科目密度，增加可完成的小目标。",
  low: "整体心境偏低沉，规划侧重稳定节奏与成就感积累。",
  stressed: "持续紧绷时，规划避免晚间过晚的难点任务。",
  default: "结合你的目标与当前状态，动态调整学习节奏。",
};

interface DynamicLearningPlanProps {
  isLoading?: boolean;
  scheduleGenerated?: boolean;
  generatedSchedule?: ScheduleItem[] | null;
}

const DynamicLearningPlan = ({
  isLoading,
  scheduleGenerated,
  generatedSchedule,
}: DynamicLearningPlanProps) => {
  const { currentEmotion, longTermMood, learningGoal, setLearningGoal } = useStudent();
  const hint =
    emotionPlanHints[currentEmotion] ||
    emotionPlanHints[longTermMood] ||
    emotionPlanHints.default;

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2">
        <Target className="h-5 w-5 text-primary" />
        <h3 className="text-lg font-semibold">动态学习规划</h3>
      </div>

      <div className="rounded-2xl bg-morandi-cream/40 p-4 space-y-3">
        <div>
          <Label htmlFor="learning-goal" className="text-xs text-muted-foreground">
            学习目标（选填）
          </Label>
          <Input
            id="learning-goal"
            placeholder="例如：本周完成数学错题整理"
            value={learningGoal}
            onChange={(e) => setLearningGoal(e.target.value)}
            className="rounded-xl text-sm mt-1 h-9"
          />
        </div>
        <p className="text-xs text-muted-foreground leading-relaxed">{hint}</p>
      </div>

      <SchedulePlanner
        isLoading={isLoading}
        scheduleGenerated={scheduleGenerated}
        generatedSchedule={generatedSchedule}
      />
    </div>
  );
};

export default DynamicLearningPlan;
