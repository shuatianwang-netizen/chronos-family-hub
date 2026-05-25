import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Activity, Watch, Hand, Info } from "lucide-react";
import { saveMoodLog } from "@/lib/supabase";

const emotions = [
  { id: "anxious", label: "焦虑", emoji: "😰", color: "bg-morandi-lavender/30 border-morandi-lavender" },
  { id: "calm", label: "平静", emoji: "😌", color: "bg-morandi-green/20 border-morandi-green" },
  { id: "happy", label: "喜悦", emoji: "😊", color: "bg-morandi-warm/40 border-morandi-sand" },
  { id: "sad", label: "沮丧", emoji: "😢", color: "bg-morandi-blue/20 border-morandi-blue" },
  { id: "angry", label: "愤怒", emoji: "😤", color: "bg-morandi-rose/20 border-morandi-rose" },
  { id: "tired", label: "疲惫", emoji: "😩", color: "bg-morandi-sky/30 border-morandi-sky" },
];

const severityLevels = [
  { value: "light", label: "轻度", description: "有一点感觉" },
  { value: "moderate", label: "中度", description: "比较明显" },
  { value: "severe", label: "重度", description: "非常强烈" },
];

interface EmotionTrackerProps {
  onEmotionChange?: (emotion: string, severity: string) => void;
  onMoodSaved?: () => void;
}

const EmotionTracker = ({ onEmotionChange, onMoodSaved }: EmotionTrackerProps) => {
  const [selectedEmotion, setSelectedEmotion] = useState<string | null>(null);
  const [severity, setSeverity] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  const handleSubmit = async () => {
    if (!selectedEmotion || !severity) return;
    setIsSaving(true);
    setSaveError(null);
    try {
      await saveMoodLog(selectedEmotion, severity);
      setSubmitted(true);
      onEmotionChange?.(selectedEmotion, severity);
      onMoodSaved?.();
    } catch (err) {
      setSaveError("保存失败，请稍后重试");
      console.error(
        "[EmotionTracker] 保存情绪到 Supabase mood_logs 表失败:",
        err instanceof Error ? err.message : err,
        "\n完整错误:",
        err
      );
    } finally {
      setIsSaving(false);
    }
  };

  const handleReset = () => {
    setSelectedEmotion(null);
    setSeverity(null);
    setSubmitted(false);
    setSaveError(null);
    onEmotionChange?.("default", "");
  };

  return (
    <div className="rounded-2xl bg-card p-6 shadow-card space-y-5">
      {/* Header */}
      <div className="flex items-center gap-2">
        <Activity className="h-5 w-5 text-primary" />
        <h3 className="text-lg font-semibold">情绪与心境管理</h3>
      </div>

      {/* Knowledge tip */}
      <div className="flex items-start gap-2 rounded-xl bg-morandi-cream/60 p-3">
        <Info className="h-4 w-4 text-morandi-blue shrink-0 mt-0.5" />
        <p className="text-xs text-muted-foreground leading-relaxed">
          <span className="font-medium text-foreground">情绪</span>是短期的波动，
          <span className="font-medium text-foreground">心境</span>是长期的底色。
          记录每天的情绪变化，帮助你更好地了解自己。
        </p>
      </div>

      {/* Data source buttons */}
      <div className="flex gap-2">
        <Button variant="outline" size="sm" className="rounded-full text-xs gap-1.5">
          <Watch className="h-3.5 w-3.5" />
          连接智能手表监测
        </Button>
        <Button variant="outline" size="sm" className="rounded-full text-xs gap-1.5">
          <Hand className="h-3.5 w-3.5" />
          手动勾选
        </Button>
      </div>

      {submitted ? (
        <div className="text-center py-4 animate-fade-in space-y-3">
          <div className="text-4xl">
            {emotions.find((e) => e.id === selectedEmotion)?.emoji}
          </div>
          <p className="text-sm text-success font-medium">✓ 情绪已记录</p>
          <p className="text-xs text-muted-foreground">
            {emotions.find((e) => e.id === selectedEmotion)?.label} ·{" "}
            {severityLevels.find((s) => s.value === severity)?.label}
          </p>
          <Button variant="ghost" size="sm" onClick={handleReset} className="text-xs">
            更新状态
          </Button>
        </div>
      ) : (
        <>
          {/* Emotion selection */}
          <div className="space-y-2">
            <p className="text-sm font-medium">现在的感受是？</p>
            <div className="grid grid-cols-3 gap-2">
              {emotions.map((emotion) => (
                <button
                  key={emotion.id}
                  onClick={() => setSelectedEmotion(emotion.id)}
                  className={`flex flex-col items-center gap-1 rounded-xl border-2 p-3 transition-all duration-200 hover:scale-105 ${
                    selectedEmotion === emotion.id
                      ? `${emotion.color} border-2 shadow-soft`
                      : "border-transparent bg-muted/50 hover:bg-muted"
                  }`}
                >
                  <span className="text-2xl">{emotion.emoji}</span>
                  <span className="text-xs font-medium">{emotion.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Severity selection */}
          {selectedEmotion && (
            <div className="space-y-2 animate-fade-in">
              <p className="text-sm font-medium">程度如何？</p>
              <div className="grid grid-cols-3 gap-2">
                {severityLevels.map((level) => (
                  <button
                    key={level.value}
                    onClick={() => setSeverity(level.value)}
                    className={`rounded-xl border-2 p-3 transition-all duration-200 ${
                      severity === level.value
                        ? "border-primary bg-primary/5 shadow-soft"
                        : "border-transparent bg-muted/50 hover:bg-muted"
                    }`}
                  >
                    <p className="text-sm font-medium">{level.label}</p>
                    <p className="text-xs text-muted-foreground">{level.description}</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Submit */}
          {selectedEmotion && severity && (
            <div className="space-y-2 animate-fade-in">
              {saveError && (
                <p className="text-xs text-destructive">{saveError}</p>
              )}
              <Button
                onClick={handleSubmit}
                disabled={isSaving}
                className="w-full rounded-xl"
              >
                {isSaving ? "保存中..." : "记录这份感受"}
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default EmotionTracker;
