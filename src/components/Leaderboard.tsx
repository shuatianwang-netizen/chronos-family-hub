import { Trophy, TrendingUp, Clock, Flame } from "lucide-react";

const leaderboardData = [
  { rank: 1, name: "小明", hours: 42, streak: 15, badge: "🔥 连续学习王" },
  { rank: 2, name: "小红", hours: 38, streak: 12, badge: "📚 阅读达人" },
  { rank: 3, name: "小华", hours: 35, streak: 10, badge: "💡 效率之星" },
  { rank: 4, name: "小李", hours: 33, streak: 8, badge: "🎯 目标达成者" },
  { rank: 5, name: "你", hours: 30, streak: 7, badge: "🌱 稳步前进" },
];

const rankColors: Record<number, string> = {
  1: "bg-morandi-warm text-foreground",
  2: "bg-morandi-sky/50 text-foreground",
  3: "bg-morandi-green/30 text-foreground",
};

const Leaderboard = () => {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-2">
        <Trophy className="h-5 w-5 text-warning" />
        <h3 className="text-lg font-semibold">学习激励排行榜</h3>
      </div>
      <p className="text-xs text-muted-foreground">
        本周好友学习时长排名 · 非成绩排名，鼓励持续学习
      </p>
      <div className="space-y-2">
        {leaderboardData.map((item, i) => (
          <div
            key={i}
            className={`flex items-center gap-3 rounded-lg p-3 transition-all animate-fade-in ${
              item.name === "你" ? "ring-1 ring-primary/30 bg-primary/5" : "bg-card shadow-soft"
            }`}
            style={{ animationDelay: `${i * 80}ms` }}
          >
            <span
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                rankColors[item.rank] || "bg-muted text-muted-foreground"
              }`}
            >
              {item.rank}
            </span>
            <div className="flex-1">
              <p className="text-sm font-medium">{item.name}</p>
              <p className="text-xs text-muted-foreground">{item.badge}</p>
            </div>
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <span className="flex items-center gap-1">
                <Clock className="h-3 w-3" />
                {item.hours}h
              </span>
              <span className="flex items-center gap-1">
                <Flame className="h-3 w-3" />
                {item.streak}天
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Leaderboard;
