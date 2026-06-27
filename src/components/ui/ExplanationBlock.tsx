"use client";

import { ReactNode } from "react";
import { FadeIn } from "@/components/ui/FadeIn";

interface ExplanationBlockProps {
  children: ReactNode;
  label?: string;
}

export function ExplanationBlock({ children, label = "解释" }: ExplanationBlockProps) {
  return (
    <FadeIn delay={0.2}>
      <div className="max-w-2xl reading-surface rounded-2xl p-6 md:p-8">
        <p className="text-xs font-medium tracking-[0.15em] text-muted uppercase mb-4">
          {label}
        </p>
        <div className="text-base md:text-lg font-normal leading-[1.8] text-foreground/90 space-y-4">
          {children}
        </div>
      </div>
    </FadeIn>
  );
}
