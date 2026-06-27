"use client";

import { motion } from "framer-motion";
import { CHAPTERS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function ProgressNav() {
  return (
    <nav className="fixed right-6 top-1/2 -translate-y-1/2 z-50 hidden lg:flex flex-col gap-3">
      {CHAPTERS.map((chapter) => (
        <a
          key={chapter.id}
          href={`#${chapter.id}`}
          className="group relative flex items-center justify-end gap-3"
          aria-label={chapter.label}
        >
          <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-xs text-muted tracking-wider">
            {chapter.label}
          </span>
          <motion.span
            whileHover={{ scale: 1.4 }}
            className={cn(
              "block w-1.5 h-1.5 rounded-full bg-foreground/15",
              "group-hover:bg-accent transition-colors duration-300"
            )}
          />
        </a>
      ))}
    </nav>
  );
}
