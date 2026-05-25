import { useState, useEffect } from "react";
import { Heart, Sparkles } from "lucide-react";

const encouragements = [
  "即使是小小的进步也值得庆祝 🎉",
  "爸爸妈妈其实很爱你，只是有时表达得笨拙 💕",
  "今天也要抱抱自己 🤗",
  "你比你想象的更坚强",
  "累了就休息一下，明天又是新的一天 ☀️",
  "每一份努力都不会被辜负",
  "做你自己就好，你已经很棒了 ✨",
];

const emotionResponses: Record<string, string> = {
  default: "今天感觉怎么样呀？我一直在这里陪着你 💛",
  anxious: "感受到你的压力了，抱抱你 🫂 深呼吸，慢慢来",
  calm: "很高兴你现在很平静，保持这份好心情吧 🌿",
  happy: "为你感到开心！把快乐分享出去吧 🌟",
  sad: "难过的时候哭出来也没关系，我陪着你 💙",
  angry: "生气是正常的情绪，试试深呼吸三次 🌬️",
};

interface AICompanionProps {
  currentEmotion?: string;
  moodSavedSuccess?: boolean;
  scheduleGenerated?: boolean;
  scheduleMessage?: string | null;
}

const AICompanion = ({ currentEmotion, moodSavedSuccess, scheduleGenerated, scheduleMessage }: AICompanionProps) => {
  const [messageIndex, setMessageIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setMessageIndex((prev) => (prev + 1) % encouragements.length);
        setIsAnimating(false);
      }, 300);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const responseText = scheduleGenerated
    ? (scheduleMessage || "你的偏好我记下啦，正在为你量身定制日程...")
    : moodSavedSuccess
      ? "我已经收到你的小情绪啦，抱抱你！"
      : currentEmotion
        ? emotionResponses[currentEmotion] || emotionResponses.default
        : emotionResponses.default;

  return (
    <div className="rounded-2xl bg-gradient-to-br from-morandi-warm/40 to-morandi-cream/60 p-6 shadow-soft">
      <div className="flex items-start gap-4">
        {/* Cute character */}
        <div className="shrink-0 w-20 h-20 rounded-full bg-morandi-sand/50 flex items-center justify-center text-4xl shadow-card animate-pulse-soft">
          🐱
        </div>

        <div className="flex-1 space-y-3">
          {/* Emotion response bubble */}
          <div className="relative bg-card rounded-2xl rounded-tl-sm p-4 shadow-soft">
            <div className="absolute -left-2 top-3 w-0 h-0 border-t-[6px] border-t-transparent border-r-[8px] border-r-card border-b-[6px] border-b-transparent" />
            <div className="flex items-center gap-1.5 mb-1">
              <Heart className="h-3.5 w-3.5 text-morandi-rose" />
              <span className="text-xs font-medium text-muted-foreground">小喵说</span>
            </div>
            <p className="text-sm leading-relaxed">{responseText}</p>
          </div>

          {/* Rotating encouragement bubble */}
          <div className="relative bg-primary/5 rounded-2xl rounded-tl-sm p-3 shadow-soft">
            <div className="absolute -left-2 top-3 w-0 h-0 border-t-[6px] border-t-transparent border-r-[8px] border-r-primary/5 border-b-[6px] border-b-transparent" />
            <div className="flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-warning shrink-0" />
              <p
                className={`text-xs transition-all duration-300 ${
                  isAnimating ? "opacity-0 translate-y-1" : "opacity-100 translate-y-0"
                }`}
              >
                {encouragements[messageIndex]}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AICompanion;
