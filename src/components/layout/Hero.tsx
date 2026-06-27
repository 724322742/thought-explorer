"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { APP_SUBTITLE, APP_SUBTITLE_EN, APP_TITLE } from "@/lib/constants";

export function Hero() {
  const { scrollYProgress } = useScroll();
  const opacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
  const y = useTransform(scrollYProgress, [0, 0.15], [0, -60]);
  const scale = useTransform(scrollYProgress, [0, 0.15], [1, 0.95]);

  return (
    <section
      id="intro"
      className="relative min-h-screen flex flex-col items-center justify-center px-6"
    >
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-blue-50/20 blur-3xl animate-pulse-soft" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-purple-50/15 blur-3xl animate-pulse-soft" style={{ animationDelay: "1.5s" }} />
      </div>

      <motion.div
        style={{ opacity, y, scale }}
        className="relative z-10 text-center max-w-3xl"
      >
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-xs font-medium tracking-[0.25em] text-muted uppercase mb-8"
        >
          {APP_TITLE}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.4 }}
          className="text-4xl md:text-6xl lg:text-7xl font-light tracking-tight leading-[1.1] text-balance mb-6"
        >
          {APP_SUBTITLE}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.7 }}
          className="text-lg md:text-xl text-muted font-light tracking-tight"
        >
          {APP_SUBTITLE_EN}
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="mt-20 flex flex-col items-center gap-3"
        >
          <span className="text-xs text-muted tracking-widest uppercase">
            Scroll to explore
          </span>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-px h-12 bg-gradient-to-b from-transparent via-muted/40 to-muted/60"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}
