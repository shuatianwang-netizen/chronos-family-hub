import { useState } from "react";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { CheckCircle, Clock, Brain, BookOpen } from "lucide-react";

const questions = [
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
    question: "你觉得哪类科目最需要集中注意力？",
    icon: Brain,
    options: [
      { value: "math", label: "数学/物理" },
      { value: "language", label: "语文/英语" },
      { value: "science", label: "化学/生物" },
      { value: "social", label: "历史/政治/地理" },
    ],
  },
  {
    id: "study_style",
    question: "你更偏好哪种学习方式？",
    icon: BookOpen,
    options: [
      { value: "reading", label: "阅读笔记" },
      { value: "practice", label: "刷题练习" },
      { value: "discussion", label: "讨论交流" },
      { value: "video", label: "视频/音频学习" },
    ],
  },
];

const LearningQuestionnaire = () => {
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = () => {
    if (Object.keys(answers).length === questions.length) {
      setSubmitted(true);
    }
  };

  if (submitted) {
    return (
      <div className="rounded-lg bg-card p-6 shadow-card animate-fade-in text-center">
        <CheckCircle className="mx-auto mb-3 h-12 w-12 text-success" />
        <h3 className="text-lg font-semibold mb-2">问卷已提交！</h3>
        <p className="text-muted-foreground text-sm">AI 正在根据你的学习偏好生成个性化日程...</p>
        <Button
          variant="outline"
          className="mt-4"
          onClick={() => { setSubmitted(false); setAnswers({}); }}
        >
          重新填写
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-2 mb-2">
        <Brain className="h-5 w-5 text-primary" />
        <h3 className="text-lg font-semibold">学习效率问卷</h3>
      </div>
      {questions.map((q, i) => {
        const Icon = q.icon;
        return (
          <div
            key={q.id}
            className="rounded-lg bg-card p-5 shadow-soft animate-fade-in"
            style={{ animationDelay: `${i * 100}ms` }}
          >
            <div className="flex items-center gap-2 mb-3">
              <Icon className="h-4 w-4 text-morandi-blue" />
              <p className="font-medium text-sm">{q.question}</p>
            </div>
            <RadioGroup
              value={answers[q.id] || ""}
              onValueChange={(v) => setAnswers({ ...answers, [q.id]: v })}
              className="grid grid-cols-2 gap-2"
            >
              {q.options.map((opt) => (
                <div key={opt.value} className="flex items-center space-x-2">
                  <RadioGroupItem value={opt.value} id={`${q.id}-${opt.value}`} />
                  <Label htmlFor={`${q.id}-${opt.value}`} className="text-sm cursor-pointer">
                    {opt.label}
                  </Label>
                </div>
              ))}
            </RadioGroup>
          </div>
        );
      })}
      <Button
        onClick={handleSubmit}
        disabled={Object.keys(answers).length < questions.length}
        className="w-full"
      >
        提交问卷
      </Button>
    </div>
  );
};

export default LearningQuestionnaire;
