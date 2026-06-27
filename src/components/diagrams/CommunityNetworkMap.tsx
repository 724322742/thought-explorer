"use client";

import { useCallback, useMemo, useState } from "react";
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  Node,
  Edge,
  NodeProps,
  Handle,
  Position,
} from "@xyflow/react";
import { motion, AnimatePresence } from "framer-motion";
import {
  STAKEHOLDERS,
  COO_RESPONSIBILITIES,
  OUTCOMES,
  polarToCartesian,
} from "@/data/chapter5";
import { GlassCard } from "@/components/ui/GlassCard";

interface StakeholderData extends Record<string, unknown> {
  label: string;
  labelEn?: string;
  responsibilities: string[];
  isCenter?: boolean;
  isOutcome?: boolean;
}

function StakeholderNodeComponent({ data, selected }: NodeProps) {
  const d = data as StakeholderData;
  const isCenter = d.isCenter;
  const isOutcome = d.isOutcome;

  return (
    <div
      className={`relative transition-all duration-500 cursor-pointer ${
        selected ? "scale-110" : "hover:scale-105"
      }`}
    >
      <Handle type="target" position={Position.Top} className="opacity-0" />
      <Handle type="source" position={Position.Bottom} className="opacity-0" />

      <div
        className={`rounded-2xl px-4 py-3 text-center transition-all duration-500 ${
          isCenter
            ? "glass-strong border-accent/20 min-w-[200px]"
            : isOutcome
            ? "glass border-accent/10 min-w-[160px]"
            : "glass min-w-[100px]"
        } ${selected ? "ring-2 ring-accent/30 shadow-lg" : ""}`}
      >
        <p
          className={`font-medium tracking-tight ${
            isCenter
              ? "text-sm md:text-base text-accent"
              : isOutcome
              ? "text-xs md:text-sm"
              : "text-xs md:text-sm"
          }`}
        >
          {d.label}
        </p>
        {(isCenter || selected) && d.labelEn && (
          <p className="text-[10px] text-muted mt-0.5">{d.labelEn}</p>
        )}
      </div>
    </div>
  );
}

const nodeTypes = {
  stakeholder: StakeholderNodeComponent,
};

function buildInitialNodes(): Node[] {
  const centerX = 400;
  const centerY = 300;

  const nodes: Node[] = [
    {
      id: "coo",
      type: "stakeholder",
      position: { x: centerX - 100, y: centerY - 30 },
      data: {
        label: "社区运营组织",
        labelEn: "Community Operating Organization",
        responsibilities: COO_RESPONSIBILITIES,
        isCenter: true,
      },
    },
  ];

  STAKEHOLDERS.forEach((s) => {
    const pos = polarToCartesian(s.angle, s.distance, centerX, centerY);
    nodes.push({
      id: s.id,
      type: "stakeholder",
      position: { x: pos.x - 50, y: pos.y - 20 },
      data: {
        label: s.label,
        labelEn: s.labelEn,
        responsibilities: s.responsibilities,
      },
    });
  });

  OUTCOMES.forEach((o, i) => {
    nodes.push({
      id: o.id,
      type: "stakeholder",
      position: { x: centerX - 80, y: centerY + 280 + i * 90 },
      data: {
        label: o.label,
        responsibilities: [],
        isOutcome: true,
      },
    });
  });

  return nodes;
}

function buildInitialEdges(): Edge[] {
  const edges: Edge[] = [];

  STAKEHOLDERS.forEach((s) => {
    edges.push({
      id: `coo-${s.id}`,
      source: "coo",
      target: s.id,
      style: { stroke: "rgba(0,0,0,0.1)", strokeWidth: 1.5 },
      animated: false,
    });
  });

  const outcomeChain = ["coo", ...OUTCOMES.map((o) => o.id)];
  for (let i = 0; i < outcomeChain.length - 1; i++) {
    edges.push({
      id: `outcome-${i}`,
      source: outcomeChain[i],
      target: outcomeChain[i + 1],
      style: { stroke: "rgba(0, 113, 227, 0.3)", strokeWidth: 2 },
      animated: true,
    });
  }

  return edges;
}

export function CommunityNetworkMap() {
  const initialNodes = useMemo(() => buildInitialNodes(), []);
  const initialEdges = useMemo(() => buildInitialEdges(), []);
  const [nodes, , onNodesChange] = useNodesState(initialNodes);
  const [edges, , onEdgesChange] = useEdgesState(initialEdges);
  const [selectedId, setSelectedId] = useState<string | null>(null);

  const selectedData = useMemo(() => {
    if (!selectedId) return null;
    const node = nodes.find((n) => n.id === selectedId);
    if (!node) return null;
    return node.data as StakeholderData;
  }, [selectedId, nodes]);

  const displayNodes = useMemo(
    () =>
      nodes.map((node) => ({
        ...node,
        selected: node.id === selectedId,
      })),
    [nodes, selectedId]
  );

  const onNodeClick = useCallback((_: React.MouseEvent, node: Node) => {
    const data = node.data as StakeholderData;
    if (!data.responsibilities?.length) {
      setSelectedId(null);
      return;
    }
    setSelectedId((prev) => (prev === node.id ? null : node.id));
  }, []);

  const onPaneClick = useCallback(() => {
    setSelectedId(null);
  }, []);

  const onEdgeClick = useCallback(() => {
    setSelectedId(null);
  }, []);

  return (
    <div className="relative">
      <GlassCard className="overflow-hidden">
        <div className="h-[600px] md:h-[700px] lg:h-[750px] bg-[#fafafa]">
          <ReactFlow
            nodes={displayNodes}
            edges={edges}
            onNodesChange={onNodesChange}
            onEdgesChange={onEdgesChange}
            onNodeClick={onNodeClick}
            onPaneClick={onPaneClick}
            onEdgeClick={onEdgeClick}
            nodeTypes={nodeTypes}
            fitView
            fitViewOptions={{ padding: 0.15 }}
            minZoom={0.3}
            maxZoom={2}
            proOptions={{ hideAttribution: true }}
            nodesConnectable={false}
            className="bg-transparent"
          >
            <Background color="rgba(0,0,0,0.03)" gap={20} size={1} />
            <Controls showInteractive={false} />
            <MiniMap
              nodeColor={() => "rgba(0, 113, 227, 0.15)"}
              maskColor="rgba(255,255,255,0.8)"
              className="!glass !rounded-xl"
            />
          </ReactFlow>
        </div>
      </GlassCard>

      <AnimatePresence>
        {selectedData && selectedData.responsibilities.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
            className="absolute bottom-6 left-6 right-6 md:left-auto md:right-6 md:w-80 z-10"
          >
            <div className="glass-strong rounded-2xl p-6 relative">
              <button
                type="button"
                onClick={() => setSelectedId(null)}
                className="absolute top-4 right-4 w-6 h-6 flex items-center justify-center rounded-full text-muted hover:text-foreground hover:bg-black/5 transition-colors cursor-pointer"
                aria-label="关闭"
              >
                ×
              </button>
              <h4 className="text-base font-medium mb-1 pr-6">{selectedData.label}</h4>
              {selectedData.labelEn && (
                <p className="text-xs text-muted mb-4">{selectedData.labelEn}</p>
              )}
              <ul className="space-y-2">
                {selectedData.responsibilities.map((r) => (
                  <li
                    key={r}
                    className="flex items-center gap-2 text-sm font-light text-foreground/80"
                  >
                    <span className="w-1 h-1 rounded-full bg-accent shrink-0" />
                    {r}
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <p className="text-center text-xs text-muted mt-4 tracking-wider">
        点击节点探索职责 · 点击空白处关闭 · 缩放与拖拽浏览全景
      </p>
    </div>
  );
}
