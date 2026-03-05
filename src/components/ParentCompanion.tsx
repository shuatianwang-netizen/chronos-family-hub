import { useState, useEffect } from "react";
import { Heart, Sparkles } from "lucide-react";

const wisdoms = [
  "你也是第一次做家长，已经做得够好了 💛",
  "如果我们在这些小细节上注意一下，孩子会感受到更多爱 🌿",
  "孩子的叛逆，其实是在试探你的爱有多坚定 💕",
  "耐心是最好的教育方式，你正在做对的事 ✨",
  "每个孩子都是独一无二的，相信他/她的节奏 🌱",
];

const ParentCompanion = () => {
  const [messageIndex, setMessageIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsAnimating(true);
      setTimeout(() => {
        setMessageIndex((prev) => (prev + 1) % wisdoms.length);
        setIsAnimating(false);
      }, 300);
    }, 6000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="rounded-2xl bg-gradient-to-br from-morandi-warm/40 to-morandi-cream/60 p-6 shadow-soft">
      <div className="flex items-start gap-4">
        {/* Wise elder character */}
        <div className="shrink-0 w-20 h-20 rounded-full bg-morandi-sand/50 flex items-center justify-center text-4xl shadow-card animate-pulse-soft">
          👵
        </div>

        <div className="flex-1 space-y-3">
          {/* Main wisdom bubble */}
          <div className="relative bg-card rounded-2xl rounded-tl-sm p-4 shadow-soft">
            <div className="absolute -left-2 top-3 w-0 h-0 border-t-[6px] border-t-transparent border-r-[8px] border-r-card border-b-[6px] border-b-transparent" />
            <div className="flex items-center gap-1.5 mb-1">
              <Heart className="h-3.5 w-3.5 text-morandi-rose" />
              <span className="text-xs font-medium text-muted-foreground">智慧长辈说</span>
            </div>
            <p
              className={`text-sm leading-relaxed transition-all duration-300 ${
                isAnimating ? "opacity-0 translate-y-1" : "opacity-100 translate-y-0"
              }`}
            >
              {wisdoms[messageIndex]}
            </p>
          </div>

          {/* Encouragement */}
          <div className="relative bg-success/5 rounded-2xl rounded-tl-sm p-3 shadow-soft">
            <div className="absolute -left-2 top-3 w-0 h-0 border-t-[6px] border-t-transparent border-r-[8px] border-r-success/5 border-b-[6px] border-b-transparent" />
            <div className="flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-success shrink-0" />
              <p className="text-xs">陪伴是最长情的告白，您的每一份耐心都在被看见</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ParentCompanion;
