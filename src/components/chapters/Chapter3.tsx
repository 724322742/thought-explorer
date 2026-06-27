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

const PLATFORMS = ["微信", "小红书", "抖音"];

const PRACTICES = [
  "社区厨房",
  "社区戏剧",
  "共同种植",
  "音乐排练",
  "公共厨房",
  "儿童活动",
];

function PlatformNode({ label, index }: { label: string; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.15, duration: 0.6 }}
      whileHover={{ scale: 1.05 }}
      className="glass px-4 py-2 rounded-lg text-sm font-medium"
    >
      {label}
    </motion.div>
  );
}

function ConnectionWeb() {
  const lines = Array.from({ length: 12 }, (_, i) => ({
    id: i,
    x1: 20 + Math.random() * 60,
    y1: 20 + Math.random() * 60,
    x2: 20 + Math.random() * 60,
    y2: 20 + Math.random() * 60,
  }));

  return (
    <div className="relative w-full h-32 flex items-center justify-center">
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100">
        {lines.map((line) => (
          <motion.line
            key={line.id}
            x1={line.x1}
            y1={line.y1}
            x2={line.x2}
            y2={line.y2}
            stroke="rgba(0,0,0,0.06)"
            strokeWidth="0.5"
            initial={{ pathLength: 0, opacity: 0 }}
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: line.id * 0.08, duration: 0.8 }}
          />
        ))}
      </svg>
      <div className="flex gap-3 relative z-10">
        {PLATFORMS.map((p, i) => (
          <PlatformNode key={p} label={p} index={i} />
        ))}
      </div>
    </div>
  );
}

function PracticeGrid() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
      {PRACTICES.map((practice, i) => (
        <motion.div
          key={practice}
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: i * 0.1, duration: 0.5 }}
          whileHover={{ y: -3, boxShadow: "0 8px 24px rgba(0,0,0,0.08)" }}
          className="glass px-4 py-3 rounded-xl text-sm font-medium text-center cursor-default"
        >
          {practice}
        </motion.div>
      ))}
    </div>
  );
}

export function Chapter3() {
  return (
    <ChapterLayout id="chapter-3">
      <SectionTitle
        chapter="03"
        title="消失的附近"
        titleEn="The Disappearing Nearby"
      />

      <CoreThesis
        thesis="现代社会失去的不是连接，而是「附近」。"
        thesisEn="What modern society has lost is not connection, but the 'nearby'."
      />

      <FadeIn delay={0.1}>
        <p className="text-sm text-muted font-light italic mb-8">
          — 项飙
        </p>
      </FadeIn>

      <FadeIn delay={0.15}>
        <GlassCard className="p-8 md:p-12 space-y-12">
          <div>
            <p className="text-xs tracking-[0.15em] text-muted uppercase mb-6 text-center">
              很多连接
            </p>
            <ConnectionWeb />
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <span className="text-2xl md:text-3xl font-light text-muted">
              但是，附近越来越少。
            </span>
          </motion.div>

          <div>
            <p className="text-xs tracking-[0.15em] text-muted uppercase mb-6 text-center">
              共同实践
            </p>
            <PracticeGrid />
          </div>

          <div className="flex flex-col items-center pt-4">
            <FlowColumn>
              <FlowNode label="Repeated Encounters" variant="accent" delay={0.1} />
              <FlowArrow delay={0.2} />
              <FlowNode label="Belonging" delay={0.3} />
              <FlowArrow delay={0.4} />
              <FlowNode label="Neighbourhood" variant="accent" delay={0.5} />
            </FlowColumn>
          </div>
        </GlassCard>
      </FadeIn>

      <ExplanationBlock>
        <p>
          社交媒体让我们与远方的人紧密连接，却疏远了物理空间中的邻居。
          我们拥有上千个微信好友，却不认识住在隔壁的人。
        </p>
        <p>
          &quot;附近&quot;的重建，需要的不是更多的线上连接，而是重复的线下相遇——
          在社区厨房一起做饭、在戏剧排练中协作、在共同种植中分享季节。
          这些看似微小的实践，才是归属感和邻里关系的土壤。
        </p>
      </ExplanationBlock>

      <CaseStudy
        title="上海某弄堂的「附近」实验"
        description="一个老弄堂里，居民自发组织每周一次的公共厨房。最初只有三户人家参与，半年后扩展到二十户。参与者说：'我在这里住了十年，但第一次知道隔壁住的是谁。'"
      />

      <ReflectionPrompt
        prompts={[
          "你最后一次与邻居产生有意义的互动是什么时候？",
          "你的社区有哪些促进'重复相遇'的空间？",
          "如果设计一个社区活动，你会选择什么形式的共同实践？",
        ]}
      />
    </ChapterLayout>
  );
}
