"use client";

import { FadeIn } from "@/components/ui/FadeIn";

interface SectionTitleProps {
  chapter: string;
  title: string;
  titleEn?: string;
}

export function SectionTitle({ chapter, title, titleEn }: SectionTitleProps) {
  return (
    <FadeIn className="mb-16 md:mb-24">
      <p className="text-xs font-medium tracking-[0.2em] text-muted uppercase mb-4">
        Chapter {chapter}
      </p>
      <h2 className="text-3xl md:text-5xl font-light tracking-tight text-balance leading-[1.15]">
        {title}
      </h2>
      {titleEn && (
        <p className="mt-3 text-lg md:text-xl text-muted font-light tracking-tight">
          {titleEn}
        </p>
      )}
    </FadeIn>
  );
}
