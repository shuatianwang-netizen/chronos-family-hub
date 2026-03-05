import { BookOpen, ExternalLink } from "lucide-react";

const resources = [
  {
    title: "青少年心理健康指南",
    source: "中国心理学会",
    tag: "心理健康",
    tagColor: "bg-morandi-lavender/30 text-foreground",
  },
  {
    title: "高效学习法：费曼技巧入门",
    source: "学习科学研究院",
    tag: "学习方法",
    tagColor: "bg-morandi-blue/20 text-foreground",
  },
  {
    title: "亲子沟通的 7 个黄金法则",
    source: "家庭教育协会",
    tag: "亲子关系",
    tagColor: "bg-morandi-rose/20 text-foreground",
  },
  {
    title: "如何帮助孩子缓解考试焦虑",
    source: "教育部心理辅导中心",
    tag: "考试压力",
    tagColor: "bg-morandi-green/20 text-foreground",
  },
];

const ResourceRecommendation = () => {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-2">
        <BookOpen className="h-5 w-5 text-primary" />
        <h3 className="text-lg font-semibold">资源推荐</h3>
      </div>
      <div className="grid gap-3">
        {resources.map((r, i) => (
          <div
            key={i}
            className="flex items-center justify-between rounded-lg bg-card p-4 shadow-soft hover:shadow-card transition-shadow cursor-pointer animate-fade-in"
            style={{ animationDelay: `${i * 80}ms` }}
          >
            <div className="flex-1">
              <p className="text-sm font-medium">{r.title}</p>
              <p className="text-xs text-muted-foreground mt-1">{r.source}</p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <span className={`text-xs px-2 py-0.5 rounded-full ${r.tagColor}`}>
                {r.tag}
              </span>
              <ExternalLink className="h-3.5 w-3.5 text-muted-foreground" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ResourceRecommendation;
