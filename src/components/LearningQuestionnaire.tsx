import { useState } from "react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { CheckCircle, Clock, Brain, BookOpen, Sun, Moon, Zap, Timer } from "lucide-react";
import { Slider } from "@/components/ui/slider";

const questions = [
  {
    id: "chronotype",
    question: "你是哪种作息类型？",
    icon: Sun,
    options: [
      { value: "early_bird", label: "🌅 早起型 (5:30-6:30起床)" },
      { value: "moderate", label: "☀️ 正常型 (6:30-8:30起床)" },
      { value: "night_owl", label: "🌙 夜猫子型 (8:30后起床)" },
    ],
  },
  {
    id: "peak_time",
    question: "你觉得什么时候学习效率最高？",
    icon: Clock,
    options: [
      { value: "morning", label: "清晨 (6:00-9:00)" },
      { value: "midday", label: "上午 (9:00-12:00)" },
      { value: "afternoon", label: "下午 (14:00-17:00)" },
      { value: "evening", label: "晚上 (19:00-22:00)" },
    ],
  },
  {
    id: "hard_subject",
    question: "哪些科目最需要你集中注意力？(选择最难的)",
    icon: Brain,
    options: [
      { value: "math", label: "数学" },
      { value: "chinese", label: "语文" },
      { value: "english", label: "英语" },
      { value: "physics", label: "物理" },
      { value: "chemistry", label: "化学" },
      { value: "biology", label: "生物" },
      { value: "geography", label: "地理" },
      { value: "politics", label: "政治" },
      { value: "history", label: "历史" },
    ],
  },
  {
    id: "easy_subject",
    question: "哪些科目对你来说相对轻松？",
    icon: Zap,
    options: [
      { value: "math", label: "数学" },
      { value: "chinese", label: "语文" },
      { value: "english", label: "英语" },
      { value: "physics", label: "物理" },
      { value: "chemistry", label: "化学" },
      { value: "biology", label: "生物" },
      { value: "geography", label: "地理" },
      { value: "politics", label: "政治" },
      { value: "history", label: "历史" },
    ],
  },
  {
    id: "study_style",
    question: "你更偏好哪种学习方式？",
    icon: BookOpen,
    options: [
      { value: "reading", label: "📖 阅读书籍" },
      { value: "practice", label: "✍️ 刷题练习" },
      { value: "discussion", label: "💬 讨论交流" },
      { value: "video", label: "🎥 视频/音频学习" },
    ],
  },
  {
    id: "break_style",
    question: "学习间隙你喜欢怎样休息？",
    icon: Moon,
    options: [
      { value: "nap", label: "😴 小睡一会" },
      { value: "walk", label: "🚶 散步走动" },
      { value: "music", label: "🎵 听音乐" },
      { value: "social", label: "💬 和朋友聊天" },
    ],
  },
];

const LearningQuestionnaire = () => {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [focusDuration, setFocusDuration] = useState([45]);
  const [submitted, setSubmitted] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);

  const handleSubmit = () => {
    if (Object.keys(answers).length === questions.length) {
      setSubmitted(true);
    }
  };

  if (submitted) {
    return (
      <div className="rounded-2xl bg-card p-8 shadow-card animate-fade-in text-center space-y-4">
        <CheckCircle className="mx-auto h-14 w-14 text-success" />
        <h3 className="text-lg font-semibold">问卷已提交！</h3>
        <p className="text-muted-foreground text-sm">
          AI 正在根据你的学习偏好生成个性化日程...
        </p>
        <Button
          variant="outline"
          className="mt-4 rounded-xl"
          onClick={() => {
            setSubmitted(false);
            setAnswers({});
            setCurrentStep(0);
          }}
        >
          重新填写
        </Button>
      </div>
    );
  }

  const progress = (Object.keys(answers).length / (questions.length + 1)) * 100;

  return (
    <div className="space-y-5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Brain className="h-5 w-5 text-primary" />
          <h3 className="text-lg font-semibold">学习偏好问卷</h3>
        </div>
        <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-full">
          {Object.keys(answers).length}/{questions.length + 1} 已完成
        </span>
      </div>

      {/* Progress bar */}
      <div className="w-full h-1.5 bg-muted rounded-full overflow-hidden">
        <div
          className="h-full bg-primary rounded-full transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Questions */}
      {questions.map((q, i) => {
        const Icon = q.icon;
        return (
          <div
            key={q.id}
            className="rounded-2xl bg-card p-5 shadow-soft animate-fade-in"
            style={{ animationDelay: `${i * 80}ms` }}
          >
            <div className="flex items-center gap-2 mb-3">
              <Icon className="h-4 w-4 text-morandi-blue" />
              <p className="font-medium text-sm">{q.question}</p>
            </div>
            <RadioGroup
              value={answers[q.id] || ""}
              onValueChange={(v) => setAnswers({ ...answers, [q.id]: v })}
              className={`grid gap-2 ${q.options.length <= 3 ? "grid-cols-1 sm:grid-cols-3" : "grid-cols-2"}`}
            >
              {q.options.map((opt) => (
                <div
                  key={opt.value}
                  className={`flex items-center space-x-2 rounded-xl border p-3 transition-all cursor-pointer ${
                    answers[q.id] === opt.value
                      ? "border-primary bg-primary/5"
                      : "border-transparent bg-muted/40 hover:bg-muted/70"
                  }`}
                >
                  <RadioGroupItem value={opt.value} id={`${q.id}-${opt.value}`} />
                  <Label
                    htmlFor={`${q.id}-${opt.value}`}
                    className="text-sm cursor-pointer flex-1"
                  >
                    {opt.label}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </div>
        );
      })}

      {/* Focus duration slider */}
      <div className="rounded-2xl bg-card p-5 shadow-soft animate-fade-in">
        <div className="flex items-center gap-2 mb-3">
          <Timer className="h-4 w-4 text-morandi-blue" />
          <p className="font-medium text-sm">你一次能集中注意力多久？</p>
        </div>
        <div className="px-2 space-y-3">
          <Slider
            value={focusDuration}
            onValueChange={(v) => {
              setFocusDuration(v);
              setAnswers({ ...answers, focus_duration: String(v[0]) });
            }}
            min={15}
            max={120}
            step={5}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-muted-foreground">
            <span>15分钟</span>
            <span className="font-semibold text-primary text-sm">{focusDuration[0]} 分钟</span>
            <span>120分钟</span>
          </div>
        </div>
      </div>

      <Button
        onClick={handleSubmit}
        disabled={Object.keys(answers).length < questions.length + 1}
        className="w-full rounded-xl"
      >
        提交问卷，生成专属日程
      </Button>
    </div>
  );
};

export default LearningQuestionnaire;
