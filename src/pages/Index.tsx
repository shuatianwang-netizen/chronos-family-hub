import { useState, useEffect } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { Switch } from "@/components/ui/switch";
import { generateAndSaveSchedule } from "@/lib/generateAndSaveSchedule";
import type { ScheduleItem } from "@/lib/scheduleGenerator";
import { Label } from "@/components/ui/label";
import { GraduationCap, Users } from "lucide-react";
import { BRAND } from "@/lib/brand";
import AIPetCompanion from "@/components/AIPetCompanion";
import EmotionMonitoring from "@/components/EmotionMonitoring";
import LearningQuestionnaire from "@/components/LearningQuestionnaire";
import DynamicLearningPlan from "@/components/DynamicLearningPlan";
import ParentCompanion from "@/components/ParentCompanion";
import EmotionAlert from "@/components/EmotionAlert";
import BehaviorGuide from "@/components/BehaviorGuide";
import ParentPositiveFeedback from "@/components/ParentPositiveFeedback";
import ResourceRecommendation from "@/components/ResourceRecommendation";
import { useStudent } from "@/context/StudentContext";
import type { QuestionnairePrefsPayload } from "@/components/LearningQuestionnaire";

const Index = () => {
  const queryClient = useQueryClient();
  const { learningGoal } = useStudent();
  const [isParentMode, setIsParentMode] = useState(false);
  const [moodSaveSuccess, setMoodSaveSuccess] = useState(false);
  const [scheduleGenerating, setScheduleGenerating] = useState(false);
  const [scheduleGenSuccess, setScheduleGenSuccess] = useState(false);
  const [scheduleCompanionMessage, setScheduleCompanionMessage] = useState<string | null>(null);
  const [generatedSchedule, setGeneratedSchedule] = useState<ScheduleItem[] | null>(null);

  const handlePreferenceSaveSuccess = async (prefs: QuestionnairePrefsPayload) => {
    setScheduleGenerating(true);
    setScheduleCompanionMessage("AI 正在计算你的黄金时间...");
    setScheduleGenSuccess(true);
    try {
      const schedule = await generateAndSaveSchedule(
        {
          learning_type: prefs.learning_type,
          tough_subjects: prefs.tough_subjects,
          learning_goal: learningGoal || undefined,
        },
        queryClient
      );
      setGeneratedSchedule(schedule);
      setScheduleCompanionMessage("搞定啦！");
    } catch (err) {
      console.error("[Index] generateAndSaveSchedule 失败:", err);
      setScheduleGenSuccess(false);
      setScheduleCompanionMessage(null);
    } finally {
      setScheduleGenerating(false);
    }
  };

  const handleQuestionnaireReset = () => {
    setScheduleGenSuccess(false);
    setScheduleCompanionMessage(null);
    setGeneratedSchedule(null);
  };

  useEffect(() => {
    if (!moodSaveSuccess) return;
    const t = setTimeout(() => setMoodSaveSuccess(false), 5000);
    return () => clearTimeout(t);
  }, [moodSaveSuccess]);

  useEffect(() => {
    if (!scheduleGenSuccess) return;
    const t = setTimeout(() => {
      setScheduleGenSuccess(false);
      setScheduleCompanionMessage(null);
    }, 5000);
    return () => clearTimeout(t);
  }, [scheduleGenSuccess]);

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-md">
        <div className="container mx-auto flex items-center justify-between px-4 py-3">
          <div>
            <h1 className="text-xl font-display font-bold tracking-tight text-primary">
              {BRAND.name}
            </h1>
            <p className="text-xs text-muted-foreground hidden sm:block">{BRAND.slogan}</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 rounded-full bg-muted px-4 py-2">
              <GraduationCap
                className={`h-4 w-4 transition-colors ${!isParentMode ? "text-primary" : "text-muted-foreground"}`}
              />
              <Label htmlFor="mode-switch" className="text-xs cursor-pointer select-none">
                {isParentMode ? "家长模式" : "学生模式"}
              </Label>
              <Switch id="mode-switch" checked={isParentMode} onCheckedChange={setIsParentMode} />
              <Users
                className={`h-4 w-4 transition-colors ${isParentMode ? "text-primary" : "text-muted-foreground"}`}
              />
            </div>
          </div>
        </div>
      </header>

      <div className="gradient-hero border-b">
        <div className="container mx-auto px-4 py-5 text-center">
          <p className="text-sm text-muted-foreground">{BRAND.tagline}</p>
        </div>
      </div>

      <main className="container mx-auto px-4 py-8 max-w-6xl">
        {!isParentMode ? (
          <div className="animate-fade-in space-y-8">
            <div>
              <h2 className="text-2xl font-display font-bold mb-1">学生工作台</h2>
              <p className="text-sm text-muted-foreground">
                情绪监测 · AI 宠物 · 习惯评测 · 动态学习规划
              </p>
            </div>

            <AIPetCompanion
              moodSavedSuccess={moodSaveSuccess}
              scheduleGenerated={scheduleGenSuccess}
              scheduleMessage={scheduleCompanionMessage}
            />

            <div className="grid gap-8 lg:grid-cols-2">
              <div className="space-y-8">
                <EmotionMonitoring onMoodSaved={() => setMoodSaveSuccess(true)} />
                <LearningQuestionnaire
                  onSaveSuccess={handlePreferenceSaveSuccess}
                  onReset={handleQuestionnaireReset}
                />
              </div>
              <div className="space-y-8">
                <DynamicLearningPlan
                  isLoading={scheduleGenerating}
                  scheduleGenerated={scheduleGenSuccess}
                  generatedSchedule={generatedSchedule}
                />
              </div>
            </div>
          </div>
        ) : (
          <div className="animate-fade-in space-y-8">
            <div>
              <h2 className="text-2xl font-display font-bold mb-1">家长引导台</h2>
              <p className="text-sm text-muted-foreground">以沟通建议为主，守护孩子隐私</p>
            </div>

            <ParentCompanion />

            <div className="grid gap-8 lg:grid-cols-2">
              <div className="space-y-8">
                <BehaviorGuide />
                <EmotionAlert />
              </div>
              <div className="space-y-8">
                <ParentPositiveFeedback />
                <ResourceRecommendation />
              </div>
            </div>
          </div>
        )}
      </main>

      <footer className="border-t mt-12">
        <div className="container mx-auto px-4 py-6 text-center">
          <p className="text-xs text-muted-foreground">{BRAND.footer}</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
