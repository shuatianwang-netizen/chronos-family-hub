import { useState } from "react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { GraduationCap, Users } from "lucide-react";
import AICompanion from "@/components/AICompanion";
import EmotionTracker from "@/components/EmotionTracker";
import LearningQuestionnaire from "@/components/LearningQuestionnaire";
import SchedulePlanner from "@/components/SchedulePlanner";
import Leaderboard from "@/components/Leaderboard";
import ParentCompanion from "@/components/ParentCompanion";
import EmotionAlert from "@/components/EmotionAlert";
import BehaviorGuide from "@/components/BehaviorGuide";
import ParentPositiveFeedback from "@/components/ParentPositiveFeedback";
import ResourceRecommendation from "@/components/ResourceRecommendation";

const Index = () => {
  const [isParentMode, setIsParentMode] = useState(false);
  const [currentEmotion, setCurrentEmotion] = useState<string>("default");

  const handleEmotionChange = (emotion: string) => {
    setCurrentEmotion(emotion);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-md">
        <div className="container mx-auto flex items-center justify-between px-4 py-3">
          <div>
            <h1 className="text-xl font-display font-bold tracking-tight">
              Chronos<span className="text-primary">+</span>
            </h1>
            <p className="text-xs text-muted-foreground hidden sm:block">
              用 AI 的理性，守护家庭的感性
            </p>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 rounded-full bg-muted px-4 py-2">
              <GraduationCap
                className={`h-4 w-4 transition-colors ${!isParentMode ? "text-primary" : "text-muted-foreground"}`}
              />
              <Label htmlFor="mode-switch" className="text-xs cursor-pointer select-none">
                {isParentMode ? "家长模式" : "学生模式"}
              </Label>
              <Switch
                id="mode-switch"
                checked={isParentMode}
                onCheckedChange={setIsParentMode}
              />
              <Users
                className={`h-4 w-4 transition-colors ${isParentMode ? "text-primary" : "text-muted-foreground"}`}
              />
            </div>
          </div>
        </div>
      </header>

      {/* Slogan Banner */}
      <div className="gradient-hero border-b">
        <div className="container mx-auto px-4 py-6 text-center">
          <p className="text-sm text-muted-foreground italic font-display">
            "用 AI 的理性，守护家庭的感性。"
          </p>
        </div>
      </div>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 max-w-6xl">
        {!isParentMode ? (
          /* Student Dashboard */
          <div className="animate-fade-in space-y-8">
            <div>
              <h2 className="text-2xl font-display font-bold mb-1">🎓 学生工作台</h2>
              <p className="text-sm text-muted-foreground">
                管理你的学习节奏，记录你的情绪状态
              </p>
            </div>

            {/* AI Companion - Full width */}
            <AICompanion currentEmotion={currentEmotion} />

            {/* Main content grid */}
            <div className="grid gap-8 lg:grid-cols-2">
              <div className="space-y-8">
                <EmotionTracker onEmotionChange={handleEmotionChange} />
                <LearningQuestionnaire />
              </div>
              <div className="space-y-8">
                <SchedulePlanner />
                <Leaderboard />
              </div>
            </div>
          </div>
        ) : (
          /* Parent Dashboard */
          <div className="animate-fade-in space-y-8">
            <div>
              <h2 className="text-2xl font-display font-bold mb-1">👨‍👩‍👧 家长引导台</h2>
              <p className="text-sm text-muted-foreground">科学陪伴，温暖守护</p>
            </div>

            {/* Parent Companion - Full width */}
            <ParentCompanion />

            {/* Main content grid */}
            <div className="grid gap-8 lg:grid-cols-2">
              <div className="space-y-8">
                <EmotionAlert />
                <BehaviorGuide />
              </div>
              <div className="space-y-8">
                <ParentPositiveFeedback />
                <ResourceRecommendation />
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t mt-12">
        <div className="container mx-auto px-4 py-6 text-center">
          <p className="text-xs text-muted-foreground">
            Chronos+ · AI驱动的家庭情绪管理及学习日程平台 · 预留后端接口
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
