import { useState } from "react";
import { Slider } from "@/components/ui/slider";
import { Button } from "@/components/ui/button";
import { Heart, CloudRain, Sun, Cloud, Zap } from "lucide-react";

const moods = [
  { value: 1, label: "很低落", icon: CloudRain, color: "text-morandi-blue" },
  { value: 2, label: "有些焦虑", icon: Cloud, color: "text-morandi-lavender" },
  { value: 3, label: "一般", icon: Sun, color: "text-morandi-sand" },
  { value: 4, label: "还不错", icon: Zap, color: "text-morandi-green" },
  { value: 5, label: "很开心", icon: Heart, color: "text-morandi-rose" },
];

const MoodBarometer = () => {
  const [moodValue, setMoodValue] = useState([3]);
  const [submitted, setSubmitted] = useState(false);

  const currentMood = moods[moodValue[0] - 1];
  const Icon = currentMood.icon;

  return (
    <div className="rounded-lg bg-card p-6 shadow-card">
      <div className="flex items-center gap-2 mb-4">
        <Heart className="h-5 w-5 text-morandi-rose" />
        <h3 className="text-lg font-semibold">情绪晴雨表</h3>
      </div>

      <div className="flex flex-col items-center gap-4">
        <div className={`transition-all duration-300 ${currentMood.color}`}>
          <Icon className="h-16 w-16 animate-pulse-soft" />
        </div>
        <p className="text-sm font-medium">{currentMood.label}</p>

        <div className="w-full px-4">
          <Slider
            value={moodValue}
            onValueChange={setMoodValue}
            min={1}
            max={5}
            step={1}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-muted-foreground mt-1">
            <span>😢</span>
            <span>😐</span>
            <span>😊</span>
          </div>
        </div>

        {submitted ? (
          <p className="text-sm text-success animate-fade-in">✓ 今日情绪已记录</p>
        ) : (
          <Button
            variant="outline"
            size="sm"
            onClick={() => setSubmitted(true)}
          >
            记录今日心情
          </Button>
        )}
      </div>
    </div>
  );
};

export default MoodBarometer;
