"use client";

import { motion } from "framer-motion";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface FlowNodeProps {
  label: string;
  sublabel?: string;
  variant?: "default" | "accent" | "muted" | "danger";
  delay?: number;
  active?: boolean;
}

export function FlowNode({
  label,
  sublabel,
  variant = "default",
  delay = 0,
  active = true,
}: FlowNodeProps) {
  const variants = {
    default: "glass text-foreground",
    accent: "glass-strong text-accent border-accent/20",
    muted: "glass text-muted",
    danger: "glass text-red-500/80 border-red-100",
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16, scale: 0.95 }}
      whileInView={{ opacity: active ? 1 : 0.4, y: 0, scale: 1 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.7, delay, ease: [0.25, 0.1, 0.25, 1] }}
      whileHover={{ y: -2, boxShadow: "0 12px 32px rgba(0,0,0,0.08)" }}
      className={cn(
        "px-5 py-3 rounded-xl text-sm md:text-base font-medium tracking-tight text-center min-w-[120px]",
        variants[variant]
      )}
    >
      {label}
      {sublabel && (
        <span className="block text-xs font-light text-muted mt-0.5">
          {sublabel}
        </span>
      )}
    </motion.div>
  );
}

export function FlowArrow({ delay = 0, active = true }: { delay?: number; active?: boolean }) {
  return (
    <motion.div
      initial={{ opacity: 0, scaleY: 0 }}
      whileInView={{ opacity: active ? 1 : 0.3, scaleY: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay }}
      className="flex flex-col items-center py-2"
    >
      <div className="w-px h-6 bg-gradient-to-b from-line to-muted/30" />
      <svg width="12" height="8" viewBox="0 0 12 8" className="text-muted/40">
        <path d="M6 8L0 0h12L6 8z" fill="currentColor" />
      </svg>
    </motion.div>
  );
}

export function FlowColumn({ children, label }: { children: ReactNode; label?: string }) {
  return (
    <div className="flex flex-col items-center">
      {label && (
        <p className="text-xs tracking-[0.15em] text-muted uppercase mb-6">
          {label}
        </p>
      )}
      {children}
    </div>
  );
}
