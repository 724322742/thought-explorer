"use client";

import { FadeIn } from "@/components/ui/FadeIn";

interface ReflectionPromptProps {
  prompts: string[];
}

export function ReflectionPrompt({ prompts }: ReflectionPromptProps) {
  return (
    <FadeIn delay={0.4}>
      <div>
        <p className="text-xs font-medium tracking-[0.15em] text-muted uppercase mb-6">
          延伸思考
        </p>
        <ul className="space-y-4 max-w-2xl">
          {prompts.map((prompt, i) => (
            <li
              key={i}
              className="flex gap-4 text-base md:text-lg font-normal leading-relaxed text-foreground/90"
            >
              <span className="text-muted shrink-0 font-mono text-sm mt-1">
                {String(i + 1).padStart(2, "0")}
              </span>
              <span>{prompt}</span>
            </li>
          ))}
        </ul>
      </div>
    </FadeIn>
  );
}
