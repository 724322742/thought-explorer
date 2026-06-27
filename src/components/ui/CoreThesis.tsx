"use client";

import { FadeIn } from "@/components/ui/FadeIn";

interface CoreThesisProps {
  thesis: string;
  thesisEn?: string;
}

export function CoreThesis({ thesis, thesisEn }: CoreThesisProps) {
  return (
    <FadeIn delay={0.1}>
      <blockquote className="relative pl-6 md:pl-8 border-l border-line">
        <p className="text-xl md:text-2xl font-light leading-relaxed text-balance">
          {thesis}
        </p>
        {thesisEn && (
          <p className="mt-4 text-base md:text-lg text-muted font-light leading-relaxed">
            {thesisEn}
          </p>
        )}
      </blockquote>
    </FadeIn>
  );
}
