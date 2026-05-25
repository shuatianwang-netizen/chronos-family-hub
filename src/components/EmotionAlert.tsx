import { Shield, MessageCircle } from "lucide-react";

/** 极简预警：不展示学生具体情绪，仅一条核心提示 + 沟通建议 */
const EmotionAlert = () => {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 mb-2">
        <Shield className="h-5 w-5 text-primary" />
        <h3 className="text-lg font-semibold">陪伴提醒</h3>
      </div>

      <div className="rounded-2xl border-l-4 border-l-warning bg-warning/5 p-5 shadow-soft animate-fade-in">
        <p className="text-sm font-semibold text-foreground mb-2">
          近期需要多一些温柔陪伴
        </p>
        <p className="text-xs text-muted-foreground mb-4 leading-relaxed">
          系统检测到孩子近期可能需要额外关注。为保护隐私，此处不展示具体情绪细节，请优先参考右侧行为指南进行沟通。
        </p>
        <div className="flex items-start gap-2 bg-card/80 rounded-xl p-4">
          <MessageCircle className="h-4 w-4 text-morandi-green shrink-0 mt-0.5" />
          <p className="text-sm leading-relaxed">
            建议今晚减少学习相关话题，以倾听和陪伴为主；可以准备孩子喜欢的食物，用「我们一起放松一下」开启对话。
          </p>
        </div>
      </div>
    </div>
  );
};

export default EmotionAlert;
