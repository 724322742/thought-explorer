"use client";

import { Hero } from "@/components/layout/Hero";
import { ProgressNav } from "@/components/layout/ProgressNav";
import { Chapter1 } from "@/components/chapters/Chapter1";
import { Chapter2 } from "@/components/chapters/Chapter2";
import { Chapter3 } from "@/components/chapters/Chapter3";
import { Chapter4 } from "@/components/chapters/Chapter4";
import { Chapter5 } from "@/components/chapters/Chapter5";
import { Chapter6 } from "@/components/chapters/Chapter6";
import { Chapter7 } from "@/components/chapters/Chapter7";
import { Finale } from "@/components/chapters/Finale";

export default function Home() {
  return (
    <main className="relative">
      <ProgressNav />
      <Hero />
      <Chapter1 />
      <Chapter2 />
      <Chapter3 />
      <Chapter4 />
      <Chapter5 />
      <Chapter6 />
      <Chapter7 />
      <Finale />
    </main>
  );
}
