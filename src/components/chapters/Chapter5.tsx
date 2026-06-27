"use client";

import { ChapterLayout } from "@/components/layout/ChapterLayout";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { CoreThesis } from "@/components/ui/CoreThesis";
import { ExplanationBlock } from "@/components/ui/ExplanationBlock";
import { CaseStudy } from "@/components/ui/CaseStudy";
import { ReflectionPrompt } from "@/components/ui/ReflectionPrompt";
import { CommunityNetworkMap } from "@/components/diagrams/CommunityNetworkMap";
import { FadeIn } from "@/components/ui/FadeIn";

export function Chapter5() {
  return (
    <ChapterLayout id="chapter-5" fullWidth>
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <SectionTitle
          chapter="05"
          title="中国城市更新模型"
          titleEn="China's Urban Regeneration Model"
        />

        <CoreThesis
          thesis="社区运营组织是连接一切的核心节点。"
          thesisEn="The Community Operating Organization is the central node connecting everything."
        />
      </div>

      <FadeIn delay={0.15}>
        <CommunityNetworkMap />
      </FadeIn>

      <div className="mx-auto max-w-5xl px-6 md:px-8 space-y-16 md:space-y-24 mt-16 md:mt-24">
        <ExplanationBlock>
          <p>
            这张关系图展示了中国城市更新的核心架构。
            社区运营组织（COO）不是简单的物业管理方，而是连接政府、国企、
            居民、商户、艺术家、学校、NGO 和游客的核心节点。
          </p>
          <p>
            它负责运营、策展、协调、治理、冲突管理、品牌建设、招商、
            社区活动和公共实践——这些职能共同作用，最终汇聚到
            Repeated Encounters → Belonging → Public Life → City Vitality
            的价值链上。
          </p>
        </ExplanationBlock>

        <CaseStudy
          title="成都麓湖 · 社区运营实践"
          description="麓湖生态城设立了专门的社区运营团队，不直接参与商业开发，而是专注于组织社区活动、协调各方利益、管理公共空间和培育社区文化。五年间，举办了超过2000场社区活动，形成了独特的社区认同。"
        />

        <ReflectionPrompt
          prompts={[
            "你的项目中，是否存在这样的核心运营组织？",
            "各利益相关方的职责是否清晰？",
            "最终的价值流向是'公共生活'还是'商业回报'？",
          ]}
        />
      </div>
    </ChapterLayout>
  );
}
