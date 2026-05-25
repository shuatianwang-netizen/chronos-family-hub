import { useState } from "react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { CheckCircle, Clock, Brain, Sun, Moon } from "lucide-react";
import { Input } from "@/components/ui/input";
import { saveStudentPreferences } from "@/lib/supabase";

const SUBJECT_OPTIONS = [
  { value: "math", label: "数学" },
  { value: "chinese", label: "语文" },
  { value: "english", label: "英语" },
  { value: "physics", label: "物理" },
  { value: "chemistry", label: "化学" },
  { value: "biology", label: "生物" },
  { value: "geography", label: "地理" },
  { value: "politics", label: "政治" },
  { value: "history", label: "历史" },
];

const PEAK_TIME_OPTIONS = [
  { value: "morning", label: "清晨 (6:00-9:00)" },
  { value: "midday", label: "上午 (9:00-12:00)" },
  { value: "afternoon", label: "下午 (14:00-17:00)" },
  { value: "evening", label: "晚上 (19:00-22:00)" },
];

export interface QuestionnairePrefsPayload {
  learning_type: string;
  tough_subjects: string[];
  peak_hours: string[];
  school_start: string;
  school_end: string;
  lunch_time: string;
  dinner_time: string;
}

interface LearningQuestionnaireProps {
  onSaveSuccess?: (prefs: QuestionnairePrefsPayload) => Promise<void>;
  onReset?: () => void;
  onSaveError?: () => void;
}

const LearningQuestionnaire = ({ onSaveSuccess, onReset, onSaveError }: LearningQuestionnaireProps) => {
  const [learningStyle, setLearningStyle] = useState<"early_bird" | "night_owl" | "">("");
  const [peakTimes, setPeakTimes] = useState<string[]>([]);
  const [challengingSubjects, setChallengingSubjects] = useState<string[]>([]);
  const [isSaving, setIsSaving] = useState(false);
  const [schoolStart, setSchoolStart] = useState("07:30");
  const [schoolEnd, setSchoolEnd] = useState("17:00");
  const [lunchTime, setLunchTime] = useState("12:00");
  const [dinnerTime, setDinnerTime] = useState("18:00");
  const [submitted, setSubmitted] = useState(false);

  const togglePeakTime = (value: string) => {
    setPeakTimes((prev) =>
      prev.includes(value) ? prev.filter((t) => t !== value) : [...prev, value]
    );
  };

  const toggleSubject = (value: string) => {
    setChallengingSubjects((prev) =>
      prev.includes(value) ? prev.filter((s) => s !== value) : [...prev, value]
    );
  };

  const canSubmit =
    learningStyle && peakTimes.length > 0 && challengingSubjects.length > 0;

  const handleSubmit = async () => {
    if (!canSubmit) return;
    setIsSaving(true);
    const learningType = learningStyle as "early_bird" | "night_owl";
    try {
      const payload: QuestionnairePrefsPayload = {
        learning_type: learningType,
        peak_hours: peakTimes,
        tough_subjects: challengingSubjects,
        school_start: schoolStart,
        school_end: schoolEnd,
        lunch_time: lunchTime,
        dinner_time: dinnerTime,
      };
      await saveStudentPreferences({
        learning_type: payload.learning_type,
        peak_hours: payload.peak_hours,
        tough_subjects: payload.tough_subjects,
        school_start: payload.school_start,
        school_end: payload.school_end,
        lunch_time: payload.lunch_time,
        dinner_time: payload.dinner_time,
      });
      await onSaveSuccess?.(payload);
      setSubmitted(true);
    } catch (err) {
      console.error(
        "[LearningQuestionnaire] 提交问卷失败，未保存到 student_preferences:",
        err instanceof Error ? err.message : err,
        "\n完整错误:",
        err
      );
      onSaveError?.();
    } finally {
      setIsSaving(false);
    }
  };

  const handleReset = () => {
    setLearningStyle("");
    setPeakTimes([]);
    setChallengingSubjects([]);
    setSchoolStart("07:30");
    setSchoolEnd("17:00");
    setLunchTime("12:00");
    setDinnerTime("18:00");
    setSubmitted(false);
    onReset?.();
  };

  if (submitted) {
    return (
      <div className="rounded-2xl bg-card p-8 shadow-card animate-fade-in text-center space-y-4">
        <CheckCircle className="mx-auto h-14 w-14 text-success" />
        <h3 className="text-lg font-semibold">问卷已提交！</h3>
        <p className="text-muted-foreground text-sm">
          已根据你的学习习惯生成动态学习规划
        </p>
        <Button
          variant="outline"
          className="mt-4 rounded-xl"
          onClick={handleReset}
        >
          重新填写
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex items-center gap-2">
        <Brain className="h-5 w-5 text-primary" />
        <h3 className="text-lg font-semibold">学习资料与习惯评测</h3>
      </div>
      <p className="text-xs text-muted-foreground -mt-2">
        了解你的学习节奏与资料使用习惯，为动态规划提供依据
      </p>

      <div className="rounded-2xl bg-card p-5 shadow-soft space-y-4">
        {/* 1. 学习风格 */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Sun className="h-4 w-4 text-morandi-blue" />
            <p className="font-medium text-sm">你的学习风格是什么？</p>
          </div>
          <RadioGroup
            value={learningStyle}
            onValueChange={(v) => setLearningStyle(v as "early_bird" | "night_owl")}
            className="grid grid-cols-2 gap-2"
          >
            <div
              className={`flex items-center space-x-2 rounded-xl border p-3 transition-all cursor-pointer ${
                learningStyle === "early_bird"
                  ? "border-primary bg-primary/5"
                  : "border-transparent bg-muted/40 hover:bg-muted/70"
              }`}
            >
              <RadioGroupItem value="early_bird" id="early_bird" />
              <Label htmlFor="early_bird" className="cursor-pointer flex-1">
                🌅 早起型
              </Label>
            </div>
            <div
              className={`flex items-center space-x-2 rounded-xl border p-3 transition-all cursor-pointer ${
                learningStyle === "night_owl"
                  ? "border-primary bg-primary/5"
                  : "border-transparent bg-muted/40 hover:bg-muted/70"
              }`}
            >
              <RadioGroupItem value="night_owl" id="night_owl" />
              <Label htmlFor="night_owl" className="cursor-pointer flex-1">
                🌙 深夜型
              </Label>
            </div>
          </RadioGroup>
        </div>

        {/* 2. 脑子最清醒时段 */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-morandi-blue" />
            <p className="font-medium text-sm">你通常在哪些时段感觉脑子最清醒？</p>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {PEAK_TIME_OPTIONS.map((opt) => (
              <div
                key={opt.value}
                className={`flex items-center space-x-2 rounded-xl border p-3 transition-all cursor-pointer ${
                  peakTimes.includes(opt.value)
                    ? "border-primary bg-primary/5"
                    : "border-transparent bg-muted/40 hover:bg-muted/70"
                }`}
                onClick={() => togglePeakTime(opt.value)}
              >
                <Checkbox
                  id={`peak-${opt.value}`}
                  checked={peakTimes.includes(opt.value)}
                  onCheckedChange={() => togglePeakTime(opt.value)}
                />
                <Label htmlFor={`peak-${opt.value}`} className="cursor-pointer flex-1 text-sm">
                  {opt.label}
                </Label>
              </div>
            ))}
          </div>
        </div>

        {/* 3. 最有挑战科目 */}
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <Moon className="h-4 w-4 text-morandi-blue" />
            <p className="font-medium text-sm">目前哪几个科目让你感到最有挑战？</p>
          </div>
          <div className="grid grid-cols-3 gap-2">
            {SUBJECT_OPTIONS.map((opt) => (
              <div
                key={opt.value}
                className={`flex items-center space-x-2 rounded-xl border p-2.5 transition-all cursor-pointer ${
                  challengingSubjects.includes(opt.value)
                    ? "border-primary bg-primary/5"
                    : "border-transparent bg-muted/40 hover:bg-muted/70"
                }`}
                onClick={() => toggleSubject(opt.value)}
              >
                <Checkbox
                  id={`subj-${opt.value}`}
                  checked={challengingSubjects.includes(opt.value)}
                  onCheckedChange={() => toggleSubject(opt.value)}
                />
                <Label htmlFor={`subj-${opt.value}`} className="cursor-pointer flex-1 text-xs">
                  {opt.label}
                </Label>
              </div>
            ))}
          </div>
        </div>

        {/* 固定时间 */}
        <div className="space-y-2 pt-2 border-t">
          <p className="font-medium text-sm">学校固定时间</p>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            <div>
              <label className="text-xs text-muted-foreground">上学</label>
              <Input
                type="time"
                value={schoolStart}
                onChange={(e) => setSchoolStart(e.target.value)}
                className="rounded-xl text-xs h-8"
              />
            </div>
            <div>
              <label className="text-xs text-muted-foreground">放学</label>
              <Input
                type="time"
                value={schoolEnd}
                onChange={(e) => setSchoolEnd(e.target.value)}
                className="rounded-xl text-xs h-8"
              />
            </div>
            <div>
              <label className="text-xs text-muted-foreground">午餐</label>
              <Input
                type="time"
                value={lunchTime}
                onChange={(e) => setLunchTime(e.target.value)}
                className="rounded-xl text-xs h-8"
              />
            </div>
            <div>
              <label className="text-xs text-muted-foreground">晚餐</label>
              <Input
                type="time"
                value={dinnerTime}
                onChange={(e) => setDinnerTime(e.target.value)}
                className="rounded-xl text-xs h-8"
              />
            </div>
          </div>
        </div>
      </div>

      <Button
        onClick={handleSubmit}
        disabled={!canSubmit || isSaving}
        className="w-full rounded-xl"
      >
        {isSaving ? "保存中..." : "提交评测，生成学习规划"}
      </Button>
    </div>
  );
};

export default LearningQuestionnaire;
