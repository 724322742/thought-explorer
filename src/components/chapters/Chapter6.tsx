"use client";

import { motion } from "framer-motion";
import { ChapterLayout } from "@/components/layout/ChapterLayout";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { CoreThesis } from "@/components/ui/CoreThesis";
import { ExplanationBlock } from "@/components/ui/ExplanationBlock";
import { CaseStudy } from "@/components/ui/CaseStudy";
import { ReflectionPrompt } from "@/components/ui/ReflectionPrompt";
import { FadeIn } from "@/components/ui/FadeIn";
import { GlassCard } from "@/components/ui/GlassCard";

const BUILDING_FLOWS = [
  {
    building: "剧场",
    steps: ["居民排练", "共同演出", "社区记忆"],
    icon: "🎭",
  },
  {
    building: "图书馆",
    steps: ["读书会", "交流", "社区关系"],
    icon: "📚",
  },
  {
    building: "社区厨房",
    steps: ["共同做饭", "共同吃饭", "共同生活"],
    icon: "🍳",
  },
];

function BuildingFlow({
  building,
  steps,
  icon,
  index,
}: {
  building: string;
  steps: string[];
  icon: string;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.2, duration: 0.7 }}
      className="flex flex-col items-center"
    >
      <div className="glass rounded-2xl p-6 w-full max-w-[240px] text-center">
        <span className="text-2xl mb-3 block">{icon}</span>
        <p className="text-sm font-medium mb-4">{building}</p>

        <div className="space-y-2">
          {steps.map((step, i) => (
            <div key={step}>
              <motion.div
                initial={{ opacity: 0, y: 8 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 + i * 0.15 }}
                className="text-xs font-normal text-foreground/90 py-1.5 px-3 rounded-lg bg-white/90 border border-line"
              >
                {step}
              </motion.div>
              {i < steps.length - 1 && (
                <div className="flex justify-center py-1">
                  <div className="w-px h-3 bg-line" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export function Chapter6() {
  return (
    <ChapterLayout id="chapter-6">
      <SectionTitle
        chapter="06"
        title="精神性建筑"
        titleEn="Spiritual Architecture"
      />

      <CoreThesis
        thesis="建筑只是容器。真正重要的是 Practice。"
        thesisEn="Buildings are merely containers. What matters is practice."
      />

      <FadeIn delay={0.15}>
        <GlassCard className="p-8 md:p-12">
          <div className="grid md:grid-cols-3 gap-8 md:gap-6">
            {BUILDING_FLOWS.map((flow, i) => (
              <BuildingFlow key={flow.building} {...flow} index={i} />
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.8, duration: 0.8 }}
            className="mt-12 flex flex-col items-center"
          >
            <div className="flex gap-4 mb-4">
              {[0, 1, 2].map((i) => (
                <motion.div
                  key={i}
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.9 + i * 0.1 }}
                  className="h-px w-16 md:w-24 bg-gradient-to-r from-transparent via-accent/30 to-accent/30 origin-left"
                />
              ))}
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 1.2, duration: 0.6 }}
              className="glass-strong px-8 py-4 rounded-2xl"
            >
              <span className="text-lg font-medium text-accent tracking-tight">
                Public Practice
              </span>
            </motion.div>
          </motion.div>
        </GlassCard>
      </FadeIn>

      <ExplanationBlock>
        <p>
          精神性建筑——剧场、图书馆、社区厨房——之所以&quot;精神性&quot;，
          不是因为建筑本身的美学，而是因为其中发生的实践。
        </p>
        <p>
          一个空的剧场只是混凝土；但当居民在其中排练、共同演出、
          创造属于社区的记忆时，它才成为真正的精神性空间。
          所有的建筑，最终都应流向 Public Practice。
        </p>
      </ExplanationBlock>

      <CaseStudy
        title="杭州 · 社区图书馆的转型"
        description="一个原本门可罗雀的社区图书馆，引入居民主导的读书会、故事会和工作坊。空间没有改造，但使用率提升了300%。馆长说：'我们不再是一个借书的地方，而是一个人们相遇的地方。'"
      />

      <ReflectionPrompt
        prompts={[
          "你社区中的'精神性建筑'里，正在发生什么实践？",
          "有没有被闲置的空间可以激活为公共实践的场所？",
          "如何衡量一个建筑的成功——面积还是实践？",
        ]}
      />
    </ChapterLayout>
  );
}
