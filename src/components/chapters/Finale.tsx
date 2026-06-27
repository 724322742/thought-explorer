"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export function Finale() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end end"],
  });

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.2, 0.85, 0.7]);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.8, 1], [0.3, 0.6, 1, 1]);
  const canvasOpacity = useTransform(scrollYProgress, [0, 0.4], [0.35, 0.08]);

  const nodes = [
    { x: 50, y: 30, label: "Community" },
    { x: 20, y: 60, label: "Relationships" },
    { x: 80, y: 55, label: "Practice" },
    { x: 35, y: 80, label: "Governance" },
    { x: 65, y: 75, label: "Belonging" },
    { x: 50, y: 50, label: "Public Life" },
  ];

  return (
    <section
      id="finale"
      ref={ref}
      className="relative min-h-[150vh] flex items-end justify-center pb-32 bg-background"
    >
      {/* Shrinking canvas background */}
      <motion.div
        style={{ scale, opacity: canvasOpacity }}
        className="fixed inset-0 flex items-center justify-center pointer-events-none z-0"
      >
        <svg className="w-full max-w-2xl h-auto opacity-[0.15]" viewBox="0 0 100 100">
          {nodes.map((n, i) =>
            nodes.slice(i + 1).map((n2, j) => (
              <line
                key={`${i}-${j}`}
                x1={n.x}
                y1={n.y}
                x2={n2.x}
                y2={n2.y}
                stroke="rgba(0,0,0,0.06)"
                strokeWidth="0.3"
              />
            ))
          )}
          {nodes.map((n) => (
            <g key={n.label}>
              <circle cx={n.x} cy={n.y} r="2" fill="rgba(0,113,227,0.2)" />
              <text
                x={n.x}
                y={n.y - 4}
                textAnchor="middle"
                className="text-[3px] fill-muted"
              >
                {n.label}
              </text>
            </g>
          ))}
        </svg>
      </motion.div>

      <motion.div
        style={{ opacity }}
        className="relative z-10 text-center max-w-3xl px-6 py-12 rounded-3xl bg-white/95 border border-line shadow-sm"
      >
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }}
          className="text-3xl md:text-5xl lg:text-6xl font-light tracking-tight leading-[1.15] text-balance mb-10"
        >
          The goal of urban regeneration is not rebuilding buildings.
          <br />
          <span className="text-accent">It is rebuilding public life.</span>
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.4 }}
          className="space-y-3"
        >
          <p className="text-base md:text-lg font-light text-muted tracking-tight">
            Architecture creates spaces.
          </p>
          <p className="text-base md:text-lg font-light text-muted tracking-tight">
            Communities create places.
          </p>
          <p className="text-base md:text-lg font-light text-foreground/80 tracking-tight">
            Relationships create cities.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.8 }}
          className="mt-20 pt-8 border-t border-line"
        >
          <p className="text-xs text-muted tracking-[0.2em] uppercase">
            Thought Explorer · Rebuilding Public Life
          </p>
        </motion.div>
      </motion.div>
    </section>
  );
}
