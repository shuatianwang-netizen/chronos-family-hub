import { createClient } from "@supabase/supabase-js";

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey);

if (!isSupabaseConfigured) {
  console.warn(
    "[晴语岛] Supabase 未配置：请在 .env 中设置 VITE_SUPABASE_URL 和 VITE_SUPABASE_ANON_KEY"
  );
}

export const supabase = createClient(supabaseUrl || "", supabaseAnonKey || "");

/** mood_logs 表：mood_type=当前情绪，intensity=长时间心境 */
export interface MoodLogInsert {
  mood_type: string;
  intensity: string;
}

export async function saveMoodLog(currentEmotion: string, longTermMood: string) {
  const { data, error } = await supabase
    .from("mood_logs")
    .insert({
      mood_type: currentEmotion,
      intensity: longTermMood,
    })
    .select()
    .single();

  if (error) {
    console.error("[saveMoodLog] mood_logs 保存失败:", error.message, error);
    throw error;
  }
  return data;
}

/** student_preferences 表 */
export interface StudentPreferencesInsert {
  learning_type: string;
  peak_hours: string[];
  tough_subjects: string[];
  school_start?: string;
  school_end?: string;
  lunch_time?: string;
  dinner_time?: string;
  learning_goal?: string;
}

export async function saveStudentPreferences(prefs: StudentPreferencesInsert) {
  const core = {
    learning_type: prefs.learning_type,
    peak_hours: prefs.peak_hours,
    tough_subjects: prefs.tough_subjects,
  };
  const extended = {
    ...core,
    ...(prefs.school_start && { school_start: prefs.school_start }),
    ...(prefs.school_end && { school_end: prefs.school_end }),
    ...(prefs.lunch_time && { lunch_time: prefs.lunch_time }),
    ...(prefs.dinner_time && { dinner_time: prefs.dinner_time }),
    ...(prefs.learning_goal && { learning_goal: prefs.learning_goal }),
  };

  let result = await supabase.from("student_preferences").insert(extended).select().single();
  if (result.error) {
    console.warn("[saveStudentPreferences] 扩展字段写入失败，尝试仅保存核心字段:", result.error.message);
    result = await supabase.from("student_preferences").insert(core).select().single();
  }
  if (result.error) {
    console.error("[saveStudentPreferences] 保存失败:", result.error.message, result.error);
    throw result.error;
  }
  return result.data;
}

/** schedules 表：每行一条日程 time, activity, type */
export async function saveSchedule(items: { time: string; activity: string; type: string }[]) {
  if (items.length === 0) return [];
  const { data, error } = await supabase.from("schedules").insert(items).select();

  if (error) {
    console.error("[saveSchedule] schedules 保存失败:", error.message, error);
    throw error;
  }
  return data ?? [];
}

export async function fetchSchedules() {
  const { data, error } = await supabase
    .from("schedules")
    .select("id, time, activity, type")
    .order("time", { ascending: true });

  if (error) {
    console.error("[fetchSchedules] 读取失败:", error.message, error);
    throw error;
  }
  return data || [];
}
