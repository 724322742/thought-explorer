"use client";

import { motion } from "framer-motion";
import { ChapterLayout } from "@/components/layout/ChapterLayout";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { CoreThesis } from "@/components/ui/CoreThesis";
import { ExplanationBlock } from "@/components/ui/ExplanationBlock";
import { CaseStudy } from "@/components/ui/CaseStudy";
import { ReflectionPrompt } from "@/components/ui/ReflectionPrompt";
import { FlowNode, FlowArrow, FlowColumn } from "@/components/diagrams/FlowNode";
import { FadeIn } from "@/components/ui/FadeIn";
import { GlassCard } from "@/components/ui/GlassCard";

const COMMUNITY_PRACTICES = [
  "共同戏剧",
  "共同阅读",
  "共同音乐",
  "共同节日",
];

function WrongPath() {
  return (
    <div className="opacity-50">
      <p className="text-xs tracking-[0.15em] text-red-400 uppercase mb-6 text-center">
        传统路径
      </p>
      <FlowColumn>
        <FlowNode label="Property" variant="muted" delay={0.1} active />
        <FlowArrow delay={0.2} />
        <FlowNode label="Tourism" variant="muted" delay={0.3} active />
        <FlowArrow delay={0.3} />
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="mt-2 text-xs text-red-400/60 text-center"
        >
          ✕ 不可持续
        </motion.div>
      </FlowColumn>
    </div>
  );
}

function RightPath() {
  return (
    <div>
      <p className="text-xs tracking-[0.15em] text-accent uppercase mb-6 text-center">
        Community First
      </p>
      <div className="flex flex-wrap justify-center gap-2 mb-4">
        {COMMUNITY_PRACTICES.map((p, i) => (
          <motion.span
            key={p}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="glass px-3 py-1.5 rounded-lg text-xs font-medium"
          >
            {p}
          </motion.span>
        ))}
      </div>
      <FlowColumn>
        <FlowNode label="Community" variant="accent" delay={0.2} />
        <FlowArrow delay={0.3} />
        <FlowNode label="Brand" delay={0.4} />
        <FlowArrow delay={0.5} />
        <FlowNode label="Tourism" delay={0.6} />
        <FlowArrow delay={0.7} />
        <FlowNode label="Property Value" variant="accent" delay={0.8} />
      </FlowColumn>
    </div>
  );
}

export function Chapter4() {
  return (
    <ChapterLayout id="chapter-4">
      <SectionTitle
        chapter="04"
        title="阿那亚为什么成功？"
        titleEn="Why did Aranya succeed?"
      />

      <FadeIn>
        <div className="flex gap-4 mb-4">
          <span className="text-sm text-muted line-through decoration-red-300/50">不是文旅</span>
          <span className="text-sm text-muted line-through decoration-red-300/50">不是房地产</span>
        </div>
      </FadeIn>

      <CoreThesis
        thesis="而是 Community First."
        thesisEn="It succeeded because community came first."
      />

      <FadeIn delay={0.15}>
        <GlassCard className="p-8 md:p-12">
          <div className="grid md:grid-cols-2 gap-12 md:gap-16 items-start">
            <WrongPath />
            <RightPath />
          </div>
        </GlassCard>
      </FadeIn>

      <ExplanationBlock>
        <p>
          阿那亚的成功常被归因于文旅运营或地产开发，但这只是结果，不是原因。
          它的起点是社区——戏剧节、读书会、音乐节、艺术驻留，这些共同实践
          先凝聚了一群人，形成了真实的社区认同。
        </p>
        <p>
          社区产生了独特的品牌气质，品牌吸引了志同道合的访客，
          访客带来了旅游价值，最终提升了物业价值。
          这是一个从&quot;人&quot;出发的正向循环，而非从&quot;物&quot;出发的逆向工程。
        </p>
      </ExplanationBlock>

      <CaseStudy
        title="阿那亚戏剧节"
        description="每年夏季的戏剧节不是商业活动，而是社区成员共同参与的文化实践。居民、艺术家、访客在同一空间中共创、共看、共讨论。这种深度参与体验，是任何旅游营销无法复制的。"
      />

      <ReflectionPrompt
        prompts={[
          "你的项目是从'物'出发还是从'人'出发？",
          "有哪些共同实践可以凝聚你的社区？",
          "如果去掉商业目标，你的社区还剩下什么？",
        ]}
      />
    </ChapterLayout>
  );
}
