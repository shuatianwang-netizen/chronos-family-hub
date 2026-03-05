import { BookOpen, ExternalLink, Video, FileText, GraduationCap } from "lucide-react";

const resources = [
  {
    title: "青少年心理健康指南",
    source: "中国心理学会",
    tag: "心理健康",
    tagColor: "bg-morandi-lavender/30 text-foreground",
    type: "article",
  },
  {
    title: "如何与青春期孩子有效沟通",
    source: "家庭教育协会 · 视频课程",
    tag: "亲子沟通",
    tagColor: "bg-morandi-rose/20 text-foreground",
    type: "video",
  },
  {
    title: "高效学习法：费曼技巧入门",
    source: "学习科学研究院",
    tag: "学习方法",
    tagColor: "bg-morandi-blue/20 text-foreground",
    type: "article",
  },
  {
    title: "家长减压冥想 · 10分钟放松",
    source: "身心健康中心",
    tag: "家长减压",
    tagColor: "bg-morandi-green/20 text-foreground",
    type: "video",
  },
  {
    title: "亲子沟通的 7 个黄金法则",
    source: "家庭教育协会",
    tag: "亲子关系",
    tagColor: "bg-morandi-warm/40 text-foreground",
    type: "article",
  },
  {
    title: "如何帮助孩子缓解考试焦虑",
    source: "教育部心理辅导中心",
    tag: "考试压力",
    tagColor: "bg-morandi-sky/30 text-foreground",
    type: "course",
  },
];

const typeIcons: Record<string, typeof BookOpen> = {
  article: FileText,
  video: Video,
  course: GraduationCap,
};

const ResourceRecommendation = () => {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-2">
        <BookOpen className="h-5 w-5 text-primary" />
        <h3 className="text-lg font-semibold">资源库</h3>
      </div>
      <p className="text-xs text-muted-foreground">精选教育视频、减压文章与课程资源</p>
      <div className="grid gap-2.5">
        {resources.map((r, i) => {
          const TypeIcon = typeIcons[r.type] || FileText;
          return (
            <div
              key={i}
              className="flex items-center justify-between rounded-2xl bg-card p-4 shadow-soft hover:shadow-card transition-all cursor-pointer animate-fade-in hover:scale-[1.01]"
              style={{ animationDelay: `${i * 60}ms` }}
            >
              <div className="flex items-start gap-3 flex-1">
                <div className="shrink-0 w-8 h-8 rounded-lg bg-muted flex items-center justify-center">
                  <TypeIcon className="h-4 w-4 text-muted-foreground" />
                </div>
                <div>
                  <p className="text-sm font-medium">{r.title}</p>
                  <p className="text-xs text-muted-foreground mt-0.5">{r.source}</p>
                </div>
              </div>
              <div className="flex items-center gap-2 shrink-0">
                <span className={`text-xs px-2 py-0.5 rounded-full ${r.tagColor}`}>
                  {r.tag}
                </span>
                <ExternalLink className="h-3.5 w-3.5 text-muted-foreground" />
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default ResourceRecommendation;
