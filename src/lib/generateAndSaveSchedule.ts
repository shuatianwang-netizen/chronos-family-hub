import type { QueryClient } from "@tanstack/react-query";
import { buildScheduleForDb, toScheduleItems } from "./scheduleGenerator";
import type { ScheduleItem } from "./scheduleGenerator";
import { saveSchedule } from "./supabase";

export interface PrefsForSchedule {
  learning_type: string;
  tough_subjects: string[];
  learning_goal?: string;
}

/**
 * 生成学习规划并写入 schedules 表
 */
export async function generateAndSaveSchedule(
  prefs: PrefsForSchedule,
  queryClient: QueryClient
): Promise<ScheduleItem[]> {
  const tasks = buildScheduleForDb(prefs);

  if (prefs.learning_goal?.trim()) {
    tasks.push({
      time: "09:00",
      activity: `学习目标：${prefs.learning_goal.trim()}`,
      type: "study",
    });
    tasks.sort((a, b) => a.time.localeCompare(b.time));
  }

  const scheduleItems = toScheduleItems(tasks);

  try {
    await saveSchedule(tasks);
    await queryClient.invalidateQueries({ queryKey: ["schedules"] });
  } catch (err) {
    console.error("[generateAndSaveSchedule] 写入 schedules 失败，仍展示本地规划:", err);
  }

  return scheduleItems;
}
