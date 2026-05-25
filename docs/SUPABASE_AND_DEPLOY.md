# 晴语岛 · Supabase 与 Vercel 部署说明

## 一、环境变量（本地 `.env`）

在项目根目录创建 `.env`（已加入 `.gitignore`，不会提交到 GitHub）：

```env
VITE_SUPABASE_URL=https://xxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

| 变量 | 说明 | 在 Supabase 哪里找 |
|------|------|-------------------|
| `VITE_SUPABASE_URL` | 项目 API 地址 | Settings → API → **Project URL** |
| `VITE_SUPABASE_ANON_KEY` | 匿名公钥（前端用） | Settings → API → **anon public** |

修改 `.env` 后需**重启** `npm run dev`。

## 二、数据库表与代码对应关系

| 学生端功能 | 数据表 | 写入时机 | 主要字段 |
|------------|--------|----------|----------|
| 情绪监测 | `mood_logs` | 点击「记录情绪与心境」 | `mood_type`（当前情绪）、`intensity`（长时间心境） |
| 学习习惯问卷 | `student_preferences` | 提交评测 | `learning_type`, `peak_hours`, `tough_subjects`；可选 `school_*`, `dinner_time`, `learning_goal` |
| 动态学习规划 | `schedules` | 问卷提交成功后自动生成 | `time`, `activity`, `type` |

### 建议的 SQL 表结构（若尚未创建）

```sql
-- 情绪记录
create table mood_logs (
  id uuid primary key default gen_random_uuid(),
  mood_type text not null,
  intensity text not null,
  created_at timestamptz default now()
);

-- 学习偏好问卷
create table student_preferences (
  id uuid primary key default gen_random_uuid(),
  learning_type text not null,
  peak_hours text[] not null,
  tough_subjects text[] not null,
  school_start text,
  school_end text,
  lunch_time text,
  dinner_time text,
  learning_goal text,
  created_at timestamptz default now()
);

-- 日程条目（每行一条任务）
create table schedules (
  id uuid primary key default gen_random_uuid(),
  time text not null,
  activity text not null,
  type text not null,
  created_at timestamptz default now()
);
```

### RLS 策略（开发阶段可先用宽松策略）

```sql
alter table mood_logs enable row level security;
alter table student_preferences enable row level security;
alter table schedules enable row level security;

create policy "anon insert mood_logs" on mood_logs for insert with check (true);
create policy "anon select mood_logs" on mood_logs for select using (true);

create policy "anon insert student_preferences" on student_preferences for insert with check (true);
create policy "anon select student_preferences" on student_preferences for select using (true);

create policy "anon insert schedules" on schedules for insert with check (true);
create policy "anon select schedules" on schedules for select using (true);
```

若 `student_preferences` 没有 `school_start` 等列，可删掉问卷保存中的对应字段，或执行 `alter table` 补列。

## 三、Vercel 部署（https://chronos-family-hub.vercel.app/）

1. 推送代码到 GitHub 后，Vercel 会自动构建（若已关联仓库）。
2. 在 **Vercel 项目 → Settings → Environment Variables** 添加与本地相同的两项：
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
3. 保存后 **Redeploy** 一次，否则线上仍读不到 Supabase。

## 四、自检清单

- [ ] 本地 `.env` 已填写且 dev 服务器已重启
- [ ] Supabase 三张表已创建，RLS 允许 insert/select
- [ ] 学生端提交情绪后，`mood_logs` 有新行
- [ ] 提交问卷后，`student_preferences` 与 `schedules` 有新数据
- [ ] Vercel 环境变量已配置并重新部署
