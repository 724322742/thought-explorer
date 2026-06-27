"use client";

import { FadeIn } from "@/components/ui/FadeIn";
import { GlassCard } from "@/components/ui/GlassCard";

interface CaseStudyProps {
  title: string;
  description: string;
}

export function CaseStudy({ title, description }: CaseStudyProps) {
  return (
    <FadeIn delay={0.3}>
      <div>
        <p className="text-xs font-medium tracking-[0.15em] text-muted uppercase mb-4">
          案例
        </p>
        <GlassCard hover strong className="p-6 md:p-8 max-w-2xl">
          <h4 className="text-lg font-medium mb-3">{title}</h4>
          <p className="text-base font-normal leading-relaxed text-foreground/90">
            {description}
          </p>
        </GlassCard>
      </div>
    </FadeIn>
  );
}
