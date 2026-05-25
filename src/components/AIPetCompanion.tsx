import { useState, useEffect } from "react";
import { Heart, Sparkles, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useStudent, type PetId } from "@/context/StudentContext";

const pets: { id: PetId; emoji: string; name: string }[] = [
  { id: "cat", emoji: "🐱", name: "小喵" },
  { id: "dog", emoji: "🐶", name: "阿黄" },
  { id: "rabbit", emoji: "🐰", name: "团子" },
  { id: "panda", emoji: "🐼", name: "团团" },
];

const petAnimations: Record<PetId, Record<string, string>> = {
  cat: {
    default: "animate-pulse-soft",
    anxious: "animate-bounce",
    happy: "animate-pulse-soft scale-110",
    sad: "opacity-90",
    angry: "animate-pulse",
  },
  dog: {
    default: "animate-pulse-soft",
    anxious: "animate-bounce",
    happy: "animate-bounce",
    sad: "opacity-80",
    angry: "animate-pulse",
  },
  rabbit: {
    default: "animate-pulse-soft",
    anxious: "animate-bounce",
    happy: "animate-bounce",
    sad: "scale-95",
    angry: "animate-pulse",
  },
  panda: {
    default: "animate-pulse-soft",
    happy: "animate-bounce",
    sad: "opacity-85",
    calm: "animate-pulse-soft",
  },
};

const emotionResponses: Record<string, { text: string; action: string }> = {
  default: { text: "今天想和我聊聊吗？我一直在这里陪着你。", action: "轻轻歪头" },
  anxious: { text: "感受到你的压力了，深呼吸三次，我陪你慢慢来。", action: "轻轻蹭蹭你" },
  overwhelmed: { text: "事情多的时候确实很难，先歇一小会儿也没关系。", action: "递上虚拟温水" },
  calm: { text: "你现在很平静，真好，保持这份松弛感吧。", action: "舒服地趴在你身边" },
  content: { text: "这种安心的感觉很棒，记得也对自己说声谢谢。", action: "眯眼微笑" },
  happy: { text: "为你开心！把这份快乐分享给在乎你的人吧。", action: "开心地转圈" },
  excited: { text: "有期待的事情真棒！也别忘了给自己留点休息。", action: "兴奋地摇尾巴" },
  sad: { text: "难过的时候哭出来也没关系，我陪着你。", action: "安静守在旁边" },
  lonely: { text: "你不是一个人，我在这里，也愿意听你说。", action: "靠近你" },
  angry: { text: "生气是正常的，试试把感受写下来或出去走走。", action: "陪你冷静" },
  frustrated: { text: "挫败感说明你在乎，我们一步一步来。", action: "鼓励地点头" },
  tired: { text: "累了就休息一下，明天又是新的一天。", action: "打个小哈欠陪你" },
  numb: { text: "平淡也是一种状态，不用逼自己立刻振作。", action: "温柔陪伴" },
};

const chatKeywords: Record<string, string> = {
  累: "tired",
  烦: "angry",
  焦虑: "anxious",
  难过: "sad",
  开心: "happy",
  压力: "overwhelmed",
  孤独: "lonely",
  兴奋: "excited",
};

interface AIPetCompanionProps {
  moodSavedSuccess?: boolean;
  scheduleGenerated?: boolean;
  scheduleMessage?: string | null;
}

const AIPetCompanion = ({
  moodSavedSuccess,
  scheduleGenerated,
  scheduleMessage,
}: AIPetCompanionProps) => {
  const {
    currentEmotion,
    selectedPet,
    setSelectedPet,
    setCurrentEmotion,
    setEmotionSource,
  } = useStudent();
  const [chatInput, setChatInput] = useState("");
  const [chatReply, setChatReply] = useState<string | null>(null);
  const [showPetPicker, setShowPetPicker] = useState(false);

  const pet = pets.find((p) => p.id === selectedPet) || pets[0];
  const response = emotionResponses[currentEmotion] || emotionResponses.default;
  const animClass =
    petAnimations[selectedPet]?.[currentEmotion] ||
    petAnimations[selectedPet]?.default ||
    "animate-pulse-soft";

  const mainText = scheduleGenerated
    ? scheduleMessage || "你的偏好我记下啦，正在为你量身定制日程..."
    : moodSavedSuccess
      ? "我已经收到你的小情绪啦，抱抱你！"
      : chatReply || response.text;

  const handleChatSend = () => {
    const text = chatInput.trim();
    if (!text) return;
    let detected = "default";
    for (const [kw, id] of Object.entries(chatKeywords)) {
      if (text.includes(kw)) {
        detected = id;
        break;
      }
    }
    setCurrentEmotion(detected);
    setEmotionSource("chat");
    const r = emotionResponses[detected] || emotionResponses.default;
    setChatReply(`听你这么说，我觉得你可能有些${r.text.slice(0, 20)}… ${r.text}`);
    setChatInput("");
  };

  useEffect(() => {
    if (currentEmotion !== "default") setChatReply(null);
  }, [currentEmotion]);

  return (
    <div className="rounded-2xl bg-gradient-to-br from-morandi-warm/40 to-morandi-cream/60 p-6 shadow-soft">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">AI 宠物陪伴</h3>
        <Button
          variant="ghost"
          size="sm"
          className="text-xs rounded-full"
          onClick={() => setShowPetPicker(!showPetPicker)}
        >
          换宠物
        </Button>
      </div>

      {showPetPicker && (
        <div className="grid grid-cols-4 gap-2 mb-4 p-3 rounded-xl bg-card/80">
          {pets.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                setSelectedPet(p.id);
                setShowPetPicker(false);
              }}
              className={`flex flex-col items-center gap-1 rounded-xl p-2 border-2 transition-all ${
                selectedPet === p.id ? "border-primary bg-primary/5" : "border-transparent"
              }`}
            >
              <span className="text-2xl">{p.emoji}</span>
              <span className="text-[10px] font-medium">{p.name}</span>
            </button>
          ))}
        </div>
      )}

      <div className="flex items-start gap-4">
        <div
          className={`shrink-0 w-20 h-20 rounded-full bg-morandi-sand/50 flex flex-col items-center justify-center shadow-card ${animClass}`}
        >
          <span className="text-4xl">{pet.emoji}</span>
          <span className="text-[10px] text-muted-foreground mt-0.5">{response.action}</span>
        </div>

        <div className="flex-1 space-y-3">
          <div className="relative bg-card rounded-2xl rounded-tl-sm p-4 shadow-soft">
            <div className="flex items-center gap-1.5 mb-1">
              <Heart className="h-3.5 w-3.5 text-morandi-rose" />
              <span className="text-xs font-medium text-muted-foreground">{pet.name}说</span>
            </div>
            <p className="text-sm leading-relaxed">{mainText}</p>
          </div>

          <div className="flex gap-2">
            <Input
              placeholder="和宠物说说你的感受…"
              value={chatInput}
              onChange={(e) => setChatInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleChatSend()}
              className="rounded-xl text-sm h-9"
            />
            <Button size="icon" className="rounded-xl shrink-0 h-9 w-9" onClick={handleChatSend}>
              <Send className="h-4 w-4" />
            </Button>
          </div>

          <div className="relative bg-primary/5 rounded-2xl rounded-tl-sm p-3 shadow-soft">
            <div className="flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-warning shrink-0" />
              <p className="text-xs text-muted-foreground">
                对话中的情绪词会被识别，并同步到情绪监测
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AIPetCompanion;
