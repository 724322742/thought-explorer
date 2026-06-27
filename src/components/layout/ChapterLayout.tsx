"use client";

import { ReactNode } from "react";

interface ChapterLayoutProps {
  id: string;
  children: ReactNode;
  fullWidth?: boolean;
}

export function ChapterLayout({ id, children, fullWidth }: ChapterLayoutProps) {
  return (
    <section
      id={id}
      className="relative min-h-screen py-24 md:py-32 lg:py-40"
    >
      <div
        className={
          fullWidth
            ? "w-full px-4 md:px-8"
            : "mx-auto max-w-5xl px-6 md:px-8"
        }
      >
        <div className="space-y-16 md:space-y-24">{children}</div>
      </div>
    </section>
  );
}
