import { BookOpen, Coffee } from "lucide-react";

const SUBJECT_LABELS: Record<string, string> = {
  math: "数学",
  chinese: "语文",
  english: "英语",
  physics: "物理",
  chemistry: "化学",
  biology: "生物",
  geography: "地理",
  politics: "政治",
  history: "历史",
};

export interface ScheduleItem {
  time: string;
  activity: string;
  type: "study-hard" | "study" | "break" | "exercise";
  icon: typeof BookOpen;
}

export interface ScheduleInput {
  learning_type: string;
  tough_subjects: string[];
}

export interface QuestionnaireAnswers {
  learningStyle: "early_bird" | "night_owl";
  peakTimes: string[];
  challengingSubjects: string[];
  schoolStart: string;
  schoolEnd: string;
  lunchTime: string;
  dinnerTime: string;
}

/** 将 "07:30" 转为分钟数便于比较 */
function toMinutes(t: string): number {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + (m ?? 0);
}

/**
 * 硬编码规则生成日程：
 * night_owl -> 20:00 挑战科目
 * morning_bird / early_bird -> 08:30 挑战科目
 * 固定：12:00 午休，18:00 晚饭
 */
export function buildScheduleForDb(prefs: { learning_type: string; tough_subjects: string[] }) {
  const subjectStr =
    (prefs.tough_subjects || [])
      .map((s) => SUBJECT_LABELS[s] || s)
      .join("/") || "数学/物理";

  const isNightOwl = prefs.learning_type === "night_owl";

  const toMin = (t: string) => {
    const [h, m] = t.split(":").map(Number);
    return h * 60 + (m ?? 0);
  };

  const tasks: { time: string; activity: string; type: string }[] = [
    {
      time: isNightOwl ? "20:00" : "08:30",
      activity: `挑战科目：${subjectStr}`,
      type: "study-hard",
    },
    { time: "12:00", activity: "午休", type: "break" },
    { time: "18:00", activity: "晚饭", type: "break" },
  ];

  return tasks.sort((a, b) => toMin(a.time) - toMin(b.time));
}

/**
 * 转为前端 ScheduleItem（带 icon）
 */
export function toScheduleItems(
  rows: { time: string; activity: string; type: string }[]
): ScheduleItem[] {
  const iconMap: Record<string, typeof BookOpen> = {
    "study-hard": BookOpen,
    study: BookOpen,
    break: Coffee,
    exercise: Coffee,
  };
  return rows.map((r) => ({
    ...r,
    type: r.type as ScheduleItem["type"],
    icon: iconMap[r.type] || Coffee,
  }));
}

export function generateScheduleFromPrefs(prefs: ScheduleInput): ScheduleItem[] {
  const rows = buildScheduleForDb(prefs);
  return toScheduleItems(rows);
}

export function generateSchedule(answers: QuestionnaireAnswers): ScheduleItem[] {
  return generateScheduleFromPrefs({
    learning_type: answers.learningStyle,
    tough_subjects: answers.challengingSubjects,
  });
}
