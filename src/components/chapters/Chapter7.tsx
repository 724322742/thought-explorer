"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChapterLayout } from "@/components/layout/ChapterLayout";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { CoreThesis } from "@/components/ui/CoreThesis";
import { ExplanationBlock } from "@/components/ui/ExplanationBlock";
import { CaseStudy } from "@/components/ui/CaseStudy";
import { ReflectionPrompt } from "@/components/ui/ReflectionPrompt";
import { FadeIn } from "@/components/ui/FadeIn";
import { GlassCard } from "@/components/ui/GlassCard";

const ACTORS = [
  { id: "residents", label: "居民", angle: 0 },
  { id: "art-committee", label: "艺术委员会", angle: 60 },
  { id: "visitors", label: "游客", angle: 120 },
  { id: "business", label: "商业", angle: 180 },
  { id: "operator", label: "运营", angle: 240 },
  { id: "government", label: "政府", angle: 300 },
];

const CONFLICTS = [
  { from: 0, to: 2, label: "噪音" },
  { from: 1, to: 3, label: "空间" },
  { from: 0, to: 4, label: "规则" },
  { from: 2, to: 3, label: "价格" },
  { from: 4, to: 5, label: "权限" },
  { from: 1, to: 0, label: "审美" },
];

function HexagonDiagram() {
  const [showConflicts, setShowConflicts] = useState(false);
  const [showGovernance, setShowGovernance] = useState(false);
  const radius = 140;
  const cx = 200;
  const cy = 200;

  useEffect(() => {
    const t1 = setTimeout(() => setShowConflicts(true), 1000);
    const t2 = setTimeout(() => setShowGovernance(true), 3500);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, []);

  return (
    <div className="relative w-full max-w-[400px] mx-auto">
      <svg viewBox="0 0 400 400" className="w-full h-auto">
        {/* Hexagon outline */}
        <motion.polygon
          points={ACTORS.map((a) => {
            const rad = ((a.angle - 90) * Math.PI) / 180;
            return `${cx + Math.cos(rad) * radius},${cy + Math.sin(rad) * radius}`;
          }).join(" ")}
          fill="none"
          stroke="rgba(0,0,0,0.06)"
          strokeWidth="1"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5 }}
        />

        {/* Conflict lines */}
        <AnimatePresence>
          {showConflicts &&
            CONFLICTS.map((conflict, i) => {
              const from = ACTORS[conflict.from];
              const to = ACTORS[conflict.to];
              const rad1 = ((from.angle - 90) * Math.PI) / 180;
              const rad2 = ((to.angle - 90) * Math.PI) / 180;
              const x1 = cx + Math.cos(rad1) * radius;
              const y1 = cy + Math.sin(rad1) * radius;
              const x2 = cx + Math.cos(rad2) * radius;
              const y2 = cy + Math.sin(rad2) * radius;

              return (
                <g key={i}>
                  <motion.line
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke="rgba(239, 68, 68, 0.25)"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                    initial={{ pathLength: 0, opacity: 0 }}
                    animate={{ pathLength: 1, opacity: 1 }}
                    transition={{ delay: i * 0.3, duration: 0.6 }}
                  />
                  <motion.text
                    x={(x1 + x2) / 2}
                    y={(y1 + y2) / 2}
                    textAnchor="middle"
                    className="text-[8px] fill-red-400/60"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 0.3 + 0.3 }}
                  >
                    {conflict.label}
                  </motion.text>
                </g>
              );
            })}
        </AnimatePresence>

        {/* Actor nodes */}
        {ACTORS.map((actor, i) => {
          const rad = ((actor.angle - 90) * Math.PI) / 180;
          const x = cx + Math.cos(rad) * radius;
          const y = cy + Math.sin(rad) * radius;

          return (
            <motion.g
              key={actor.id}
              initial={{ opacity: 0, scale: 0 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15, duration: 0.5 }}
            >
              <circle
                cx={x}
                cy={y}
                r="28"
                fill="rgba(255,255,255,0.9)"
                stroke="rgba(0,0,0,0.06)"
                strokeWidth="1"
              />
              <text
                x={x}
                y={y + 1}
                textAnchor="middle"
                dominantBaseline="middle"
                className="text-[10px] fill-foreground font-medium"
              >
                {actor.label}
              </text>
            </motion.g>
          );
        })}

        {/* Center: Governance */}
        <AnimatePresence>
          {showGovernance && (
            <motion.g
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <circle
                cx={cx}
                cy={cy}
                r="40"
                fill="rgba(0, 113, 227, 0.08)"
                stroke="rgba(0, 113, 227, 0.2)"
                strokeWidth="1.5"
              />
              <text
                x={cx}
                y={cy + 1}
                textAnchor="middle"
                dominantBaseline="middle"
                className="text-[11px] fill-accent font-semibold"
              >
                Governance
              </text>
            </motion.g>
          )}
        </AnimatePresence>
      </svg>

      <AnimatePresence>
        {showGovernance && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mt-6"
          >
            <p className="text-xs text-muted tracking-wider uppercase mb-2">
              Not Consensus
            </p>
            <p className="text-sm font-light text-foreground/70 italic max-w-xs mx-auto">
              A good community is not one without conflict.
              <br />
              A good community is one that knows how to manage conflict.
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Chapter7() {
  return (
    <ChapterLayout id="chapter-7">
      <SectionTitle
        chapter="07"
        title="最大的挑战"
        titleEn="Conflict is not Failure"
      />

      <CoreThesis
        thesis="冲突不是失败，而是社区成熟的标志。"
        thesisEn="Conflict is not failure — it is a sign of a mature community."
      />

      <FadeIn delay={0.15}>
        <GlassCard className="p-8 md:p-12">
          <HexagonDiagram />
        </GlassCard>
      </FadeIn>

      <ExplanationBlock>
        <p>
          一个真实的社区不可能没有冲突。居民与游客对"噪音"的容忍度不同，
          艺术委员会与商业对空间使用的诉求不同，运营与政府對权限的理解不同。
        </p>
        <p>
          关键不在于消除冲突，而在于建立 Governance——
          一套让冲突可以被表达、被讨论、被管理的机制。
          好的社区不是没有冲突，而是知道如何管理冲突。
        </p>
      </ExplanationBlock>

      <CaseStudy
        title="深圳某社区的多方协商机制"
        description="一个混合社区设立了'社区议事会'，每月邀请居民、商户、运营方和政府代表坐下来，专门讨论过去一个月的冲突和诉求。没有一次达成完全一致，但每一次都让各方更理解彼此的底线。"
      />

      <ReflectionPrompt
        prompts={[
          "你的社区有哪些典型的冲突？",
          "目前有没有冲突管理的机制？",
          "谁在做 Governance 的工作？",
        ]}
      />
    </ChapterLayout>
  );
}
