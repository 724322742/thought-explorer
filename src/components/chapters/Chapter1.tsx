"use client";

import { ChapterLayout } from "@/components/layout/ChapterLayout";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { CoreThesis } from "@/components/ui/CoreThesis";
import { ExplanationBlock } from "@/components/ui/ExplanationBlock";
import { CaseStudy } from "@/components/ui/CaseStudy";
import { ReflectionPrompt } from "@/components/ui/ReflectionPrompt";
import { FlowNode, FlowArrow, FlowColumn } from "@/components/diagrams/FlowNode";
import { FadeIn } from "@/components/ui/FadeIn";
import { GlassCard } from "@/components/ui/GlassCard";

export function Chapter1() {
  return (
    <ChapterLayout id="chapter-1">
      <SectionTitle
        chapter="01"
        title="为什么传统城市更新容易失败？"
        titleEn="Why does traditional urban renewal often fail?"
      />

      <CoreThesis
        thesis="很多城市更新关注的是空间，而不是生活。"
        thesisEn="Most urban renewal focuses on space, not life."
      />

      <FadeIn delay={0.15}>
        <GlassCard className="p-8 md:p-12">
          <div className="grid md:grid-cols-2 gap-12 md:gap-16">
            <FlowColumn label="路径 A · 以游客为中心">
              <FlowNode label="游客" delay={0.1} />
              <FlowArrow delay={0.2} />
              <FlowNode label="商业" sublabel="Tourist-oriented" delay={0.3} />
              <FlowArrow delay={0.4} />
              <FlowNode label="商业衰退" variant="danger" delay={0.5} />
            </FlowColumn>

            <FlowColumn label="路径 B · 以居民为中心">
              <FlowNode label="居民" delay={0.2} variant="accent" />
              <FlowArrow delay={0.3} />
              <FlowNode label="日常消费" delay={0.4} />
              <FlowArrow delay={0.5} />
              <FlowNode label="稳定商业" delay={0.6} />
              <FlowArrow delay={0.7} />
              <FlowNode label="游客增量" variant="accent" delay={0.8} />
            </FlowColumn>
          </div>

          <p className="text-center text-xs text-muted mt-10 tracking-wider uppercase">
            Hover nodes · Scroll to reveal
          </p>
        </GlassCard>
      </FadeIn>

      <ExplanationBlock>
        <p>
          传统城市更新往往从&quot;吸引游客&quot;出发，通过打造网红空间、引入短期商业来激活区域。
          但这种模式忽略了城市的根本——居民的日常需求。
        </p>
        <p>
          当商业只为游客服务，缺乏本地消费支撑时，一旦热度消退，商业便迅速衰退。
          而以居民日常消费为基础的路径，反而能形成稳定的商业生态，并自然吸引游客增量。
        </p>
      </ExplanationBlock>

      <CaseStudy
        title="某历史街区的更新困境"
        description="一个南方城市的历史街区投入数亿改造，引入大量网红餐饮和文创店铺。初期游客蜂拥而至，但本地居民因物价上涨和生活不便逐渐搬离。三年后，街区失去生活气息，商业业态单一，游客量下降60%。"
      />

      <ReflectionPrompt
        prompts={[
          "你所在的城市，有哪些更新项目是以游客为导向的？",
          "本地居民在这些项目中的角色是什么？",
          "如果重新设计，你会如何让居民成为更新的起点？",
        ]}
      />
    </ChapterLayout>
  );
}
