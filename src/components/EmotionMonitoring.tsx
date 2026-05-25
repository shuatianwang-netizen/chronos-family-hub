import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Activity, Watch, MessageCircle, Hand } from "lucide-react";
import { saveMoodLog } from "@/lib/supabase";
import { useStudent } from "@/context/StudentContext";

/** 当前情绪 — 短期波动 */
const currentEmotions = [
  { id: "anxious", label: "焦虑不安", emoji: "😰", color: "bg-morandi-lavender/30 border-morandi-lavender" },
  { id: "overwhelmed", label: "压力大", emoji: "😣", color: "bg-morandi-lavender/20 border-morandi-lavender" },
  { id: "calm", label: "平静放松", emoji: "😌", color: "bg-morandi-green/20 border-morandi-green" },
  { id: "content", label: "满足安心", emoji: "🙂", color: "bg-morandi-green/30 border-morandi-green" },
  { id: "happy", label: "开心愉悦", emoji: "😊", color: "bg-morandi-warm/40 border-morandi-sand" },
  { id: "excited", label: "兴奋期待", emoji: "🤩", color: "bg-morandi-warm/50 border-morandi-sand" },
  { id: "sad", label: "低落难过", emoji: "😢", color: "bg-morandi-blue/20 border-morandi-blue" },
  { id: "lonely", label: "孤独落寞", emoji: "🥺", color: "bg-morandi-blue/30 border-morandi-blue" },
  { id: "angry", label: "烦躁生气", emoji: "😤", color: "bg-morandi-rose/20 border-morandi-rose" },
  { id: "frustrated", label: "挫败沮丧", emoji: "😩", color: "bg-morandi-rose/30 border-morandi-rose" },
  { id: "tired", label: "疲惫困倦", emoji: "😴", color: "bg-morandi-sky/30 border-morandi-sky" },
  { id: "numb", label: "麻木平淡", emoji: "😶", color: "bg-muted/60 border-muted-foreground/30" },
];

/** 长时间心境 — 长期状态 */
const longTermMoods = [
  { id: "steady", label: "平稳踏实", emoji: "🌿", desc: "整体状态比较稳定" },
  { id: "hopeful", label: "充满希望", emoji: "🌅", desc: "对未来有正向期待" },
  { id: "stressed", label: "持续紧绷", emoji: "⚡", desc: "最近一直处在高压中" },
  { id: "low", label: "低沉消沉", emoji: "🌧️", desc: "较长时间情绪低落" },
  { id: "restless", label: "躁动不安", emoji: "🌀", desc: "难以静下心来" },
  { id: "burnout", label: "倦怠耗竭", emoji: "🔋", desc: "感到精力被掏空" },
  { id: "growing", label: "成长蜕变", emoji: "🦋", desc: "在挑战中慢慢进步" },
  { id: "confused", label: "迷茫徘徊", emoji: "🌫️", desc: "方向感还不太清晰" },
];

interface EmotionMonitoringProps {
  onEmotionChange?: (emotion: string, mood: string) => void;
  onMoodSaved?: () => void;
}

const EmotionMonitoring = ({ onEmotionChange, onMoodSaved }: EmotionMonitoringProps) => {
  const { setCurrentEmotion, setLongTermMood, setEmotionSource } = useStudent();
  const [selectedEmotion, setSelectedEmotion] = useState<string | null>(null);
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [activeMethod, setActiveMethod] = useState<"manual" | "device" | null>("manual");

  const handleSubmit = async () => {
    if (!selectedEmotion || !selectedMood) return;
    setIsSaving(true);
    setSaveError(null);
    try {
      await saveMoodLog(selectedEmotion, selectedMood);
      setSubmitted(true);
      setCurrentEmotion(selectedEmotion);
      setLongTermMood(selectedMood);
      setEmotionSource(activeMethod || "manual");
      onEmotionChange?.(selectedEmotion, selectedMood);
      onMoodSaved?.();
    } catch (err) {
      setSaveError("保存失败，请稍后重试");
      console.error("[EmotionMonitoring] 保存失败:", err);
    } finally {
      setIsSaving(false);
    }
  };

  const handleReset = () => {
    setSelectedEmotion(null);
    setSelectedMood(null);
    setSubmitted(false);
    setSaveError(null);
    onEmotionChange?.("default", "steady");
  };

  const simulateDeviceSync = () => {
    setActiveMethod("device");
    setSelectedEmotion("calm");
    setSelectedMood("steady");
  };

  return (
    <div className="rounded-2xl bg-card p-6 shadow-card space-y-5">
      <div className="flex items-center gap-2">
        <Activity className="h-5 w-5 text-primary" />
        <h3 className="text-lg font-semibold">情绪监测</h3>
        <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
          多元识别
        </span>
      </div>

      <div className="flex flex-wrap gap-2">
        <Button
          variant={activeMethod === "manual" ? "default" : "outline"}
          size="sm"
          className="rounded-full text-xs gap-1.5"
          onClick={() => setActiveMethod("manual")}
        >
          <Hand className="h-3.5 w-3.5" />
          主动选择
        </Button>
        <Button
          variant="outline"
          size="sm"
          className="rounded-full text-xs gap-1.5"
          onClick={() => setActiveMethod("manual")}
          title="与 AI 宠物对话时自动识别，请前往上方宠物区"
        >
          <MessageCircle className="h-3.5 w-3.5" />
          对话识别
        </Button>
        <Button
          variant={activeMethod === "device" ? "default" : "outline"}
          size="sm"
          className="rounded-full text-xs gap-1.5"
          onClick={simulateDeviceSync}
        >
          <Watch className="h-3.5 w-3.5" />
          设备同步（模拟）
        </Button>
      </div>

      {submitted ? (
        <div className="text-center py-4 animate-fade-in space-y-3">
          <div className="text-4xl">
            {currentEmotions.find((e) => e.id === selectedEmotion)?.emoji}
          </div>
          <p className="text-sm text-success font-medium">✓ 已记录当前情绪与心境</p>
          <p className="text-xs text-muted-foreground">
            情绪：{currentEmotions.find((e) => e.id === selectedEmotion)?.label} · 心境：
            {longTermMoods.find((m) => m.id === selectedMood)?.label}
          </p>
          <Button variant="ghost" size="sm" onClick={handleReset} className="text-xs">
            更新状态
          </Button>
        </div>
      ) : (
        <>
          <div className="space-y-2">
            <p className="text-sm font-medium">① 当前情绪（此刻的感受）</p>
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
              {currentEmotions.map((emotion) => (
                <button
                  key={emotion.id}
                  type="button"
                  onClick={() => setSelectedEmotion(emotion.id)}
                  className={`flex flex-col items-center gap-1 rounded-xl border-2 p-2.5 transition-all duration-200 hover:scale-[1.02] ${
                    selectedEmotion === emotion.id
                      ? `${emotion.color} border-2 shadow-soft`
                      : "border-transparent bg-muted/50 hover:bg-muted"
                  }`}
                >
                  <span className="text-xl">{emotion.emoji}</span>
                  <span className="text-[10px] sm:text-xs font-medium text-center leading-tight">
                    {emotion.label}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-sm font-medium">② 长时间心境（这段时间的整体状态）</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {longTermMoods.map((mood) => (
                <button
                  key={mood.id}
                  type="button"
                  onClick={() => setSelectedMood(mood.id)}
                  className={`flex flex-col items-start gap-0.5 rounded-xl border-2 p-3 text-left transition-all ${
                    selectedMood === mood.id
                      ? "border-primary bg-primary/5 shadow-soft"
                      : "border-transparent bg-muted/50 hover:bg-muted"
                  }`}
                >
                  <span className="text-lg">{mood.emoji}</span>
                  <span className="text-xs font-medium">{mood.label}</span>
                  <span className="text-[10px] text-muted-foreground">{mood.desc}</span>
                </button>
              ))}
            </div>
          </div>

          {selectedEmotion && selectedMood && (
            <div className="space-y-2 animate-fade-in">
              {saveError && <p className="text-xs text-destructive">{saveError}</p>}
              <Button onClick={handleSubmit} disabled={isSaving} className="w-full rounded-xl">
                {isSaving ? "保存中..." : "记录情绪与心境"}
              </Button>
            </div>
          )}
        </>
      )}
    </div>
  );
};

export default EmotionMonitoring;
