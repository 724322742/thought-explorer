"use client";

import { useEffect, useState } from "react";
import { CHAPTERS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function MobileChapterNav() {
  const [activeId, setActiveId] = useState("intro");

  useEffect(() => {
    const sections = CHAPTERS.map((c) => document.getElementById(c.id)).filter(
      Boolean
    ) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: "-40% 0px -45% 0px", threshold: [0, 0.25, 0.5] }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      className="fixed bottom-0 inset-x-0 z-50 lg:hidden glass-strong border-t border-line pb-[env(safe-area-inset-bottom)]"
      aria-label="章节导航"
    >
      <div className="flex overflow-x-auto gap-1 px-3 py-2.5 scrollbar-none">
        {CHAPTERS.map((chapter) => (
          <a
            key={chapter.id}
            href={`#${chapter.id}`}
            className={cn(
              "shrink-0 px-3 py-1.5 rounded-full text-xs font-medium tracking-wide transition-colors",
              activeId === chapter.id
                ? "bg-accent text-white"
                : "text-muted hover:text-foreground"
            )}
          >
            {chapter.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
