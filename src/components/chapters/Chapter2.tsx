"use client";

import { useCallback, useEffect, useState } from "react";
import {
  ReactFlow,
  Background,
  useNodesState,
  useEdgesState,
  Node,
  Edge,
  ConnectionMode,
} from "@xyflow/react";
import { motion } from "framer-motion";
import { ChapterLayout } from "@/components/layout/ChapterLayout";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { CoreThesis } from "@/components/ui/CoreThesis";
import { ExplanationBlock } from "@/components/ui/ExplanationBlock";
import { CaseStudy } from "@/components/ui/CaseStudy";
import { ReflectionPrompt } from "@/components/ui/ReflectionPrompt";
import { FadeIn } from "@/components/ui/FadeIn";
import { GlassCard } from "@/components/ui/GlassCard";

const ENTITY_NODES = [
  "居民", "商户", "游客", "运营组织",
  "政府", "艺术家", "学校", "老人", "儿童",
];

const initialNodes: Node[] = [
  { id: "center", type: "default", position: { x: 250, y: 200 }, data: { label: "?" }, style: { opacity: 0, width: 1, height: 1, border: "none", background: "transparent" } },
  ...ENTITY_NODES.map((label, i) => {
    const angle = (i / ENTITY_NODES.length) * 2 * Math.PI - Math.PI / 2;
    const radius = 180;
    return {
      id: `node-${i}`,
      type: "default" as const,
      position: {
        x: 250 + Math.cos(angle) * radius - 50,
        y: 200 + Math.sin(angle) * radius - 20,
      },
      data: { label },
      style: {
        background: "rgba(255,255,255,0.96)",
        backdropFilter: "blur(20px)",
        border: "1px solid rgba(255,255,255,0.9)",
        borderRadius: "12px",
        padding: "10px 16px",
        fontSize: "13px",
        fontWeight: 500,
        boxShadow: "0 4px 16px rgba(0,0,0,0.06)",
        opacity: 0,
        transition: "all 0.6s cubic-bezier(0.25, 0.1, 0.25, 1)",
      },
    };
  }),
  {
    id: "community",
    type: "default",
    position: { x: 210, y: 175 },
    data: { label: "Community" },
    style: {
      background: "rgba(0, 113, 227, 0.06)",
      border: "1px solid rgba(0, 113, 227, 0.2)",
      borderRadius: "16px",
      padding: "16px 28px",
      fontSize: "18px",
      fontWeight: 600,
      color: "#0071e3",
      boxShadow: "0 8px 32px rgba(0, 113, 227, 0.12)",
      opacity: 0,
      transform: "scale(0.8)",
      transition: "all 1s cubic-bezier(0.25, 0.1, 0.25, 1)",
    },
  },
];

function buildEdges(visibleCount: number, showCommunity: boolean): Edge[] {
  const edges: Edge[] = [];
  for (let i = 0; i < visibleCount; i++) {
    for (let j = i + 1; j < visibleCount; j++) {
      edges.push({
        id: `e-${i}-${j}`,
        source: `node-${i}`,
        target: `node-${j}`,
        style: { stroke: "rgba(0,0,0,0.08)", strokeWidth: 1 },
        animated: false,
      });
    }
  }
  if (showCommunity) {
    for (let i = 0; i < ENTITY_NODES.length; i++) {
      edges.push({
        id: `ec-${i}`,
        source: `node-${i}`,
        target: "community",
        style: { stroke: "rgba(0, 113, 227, 0.25)", strokeWidth: 1.5 },
        animated: true,
      });
    }
  }
  return edges;
}

function RejectedAnswer({ label, delay }: { label: string; delay: number }) {
  return (
    <motion.span
      initial={{ opacity: 0, scale: 0.9 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.5 }}
      className="inline-block px-4 py-2 rounded-full glass text-sm text-muted line-through decoration-red-300/60 mr-3 mb-3"
    >
      {label}
    </motion.span>
  );
}

export function Chapter2() {
  const [phase, setPhase] = useState(0);
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>([]);

  const advancePhase = useCallback(() => {
    setPhase((p) => Math.min(p + 1, 3));
  }, []);

  useEffect(() => {
    const visibleCount = phase >= 1 ? ENTITY_NODES.length : Math.min(phase * 3, ENTITY_NODES.length);
    const showCommunity = phase >= 3;

    setNodes((nds) =>
      nds.map((node) => {
        if (node.id === "community") {
          return {
            ...node,
            style: {
              ...node.style,
              opacity: showCommunity ? 1 : 0,
              transform: showCommunity ? "scale(1)" : "scale(0.8)",
            },
          };
        }
        const idx = parseInt(node.id.replace("node-", ""), 10);
        if (isNaN(idx)) return node;
        return {
          ...node,
          style: {
            ...node.style,
            opacity: idx < visibleCount ? 1 : 0,
          },
        };
      })
    );
    setEdges(buildEdges(visibleCount, showCommunity));
  }, [phase, setNodes, setEdges]);

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase(1), 800),
      setTimeout(() => setPhase(2), 2400),
      setTimeout(() => setPhase(3), 4000),
    ];
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <ChapterLayout id="chapter-2">
      <SectionTitle
        chapter="02"
        title="真正运营的是什么？"
        titleEn="What does an Operator really operate?"
      />

      <FadeIn>
        <div className="mb-8">
          <RejectedAnswer label="商业" delay={0.1} />
          <RejectedAnswer label="物业" delay={0.2} />
        </div>
      </FadeIn>

      <CoreThesis
        thesis="运营的本质，是人与人的关系。"
        thesisEn="What an operator truly operates is relationships between people."
      />

      <FadeIn delay={0.15}>
        <GlassCard className="overflow-hidden">
          <div className="h-[420px] md:h-[480px] relative bg-[#fafafa]">
            <ReactFlow
              nodes={nodes}
              edges={edges}
              onNodesChange={onNodesChange}
              onEdgesChange={onEdgesChange}
              connectionMode={ConnectionMode.Loose}
              fitView
              fitViewOptions={{ padding: 0.3 }}
              proOptions={{ hideAttribution: true }}
              nodesDraggable={false}
              nodesConnectable={false}
              elementsSelectable={false}
              panOnDrag={false}
              zoomOnScroll={false}
              zoomOnPinch={false}
              preventScrolling={false}
            >
              <Background color="rgba(0,0,0,0.03)" gap={24} size={1} />
            </ReactFlow>

            {phase < 3 && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute bottom-4 left-1/2 -translate-x-1/2"
              >
                <button
                  onClick={advancePhase}
                  className="text-xs text-muted tracking-wider uppercase hover:text-accent transition-colors cursor-pointer"
                >
                  Click to connect →
                </button>
              </motion.div>
            )}

            {phase >= 3 && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="absolute bottom-4 left-1/2 -translate-x-1/2 text-center"
              >
                <span className="text-xs tracking-[0.2em] text-accent uppercase font-medium">
                  Relationships → Community
                </span>
              </motion.div>
            )}
          </div>
        </GlassCard>
      </FadeIn>

      <ExplanationBlock>
        <p>
          当我们问&quot;运营组织在运营什么&quot;，最常见的答案是商业或物业。
          但这两个答案都停留在物的层面——空间、租金、业态。
        </p>
        <p>
          真正被运营的，是居民与商户之间的信任、艺术家与社区之间的共创、
          政府与居民之间的协商——这些看不见的关系网络，才是社区的生命线。
        </p>
      </ExplanationBlock>

      <CaseStudy
        title="一个社区运营者的日常"
        description="某社区运营组织的负责人，80%的时间不在开会或看报表，而是在调解商户与居民关于噪音的纠纷、组织老人与年轻人的对话、协调艺术家驻地与社区活动的冲突。她说：'我的工作是维护关系，不是维护物业。'"
      />

      <ReflectionPrompt
        prompts={[
          "在你的社区，哪些关系是最脆弱的？",
          "谁是关系的连接者？谁又是关系的破坏者？",
          "如果没有运营组织，这些关系会如何演化？",
        ]}
      />
    </ChapterLayout>
  );
}
