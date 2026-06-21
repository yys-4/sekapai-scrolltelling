"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { meta } from "@/data/content";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const yTitle = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section
      id="hook"
      ref={ref}
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden blueprint"
    >
      {/* radial glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 50% at 50% 42%, rgba(230,162,60,0.13), transparent 70%)",
        }}
      />
      {/* drifting nodes */}
      {[...Array(14)].map((_, i) => (
        <motion.span
          key={i}
          className="absolute rounded-full bg-amber/40"
          style={{
            left: `${(i * 67) % 100}%`,
            top: `${(i * 41) % 100}%`,
            width: i % 3 === 0 ? 4 : 2,
            height: i % 3 === 0 ? 4 : 2,
          }}
          animate={{ y: [0, -22, 0], opacity: [0.15, 0.6, 0.15] }}
          transition={{
            duration: 5 + (i % 5),
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.3,
          }}
        />
      ))}

      <motion.div
        style={{ y: yTitle, opacity }}
        className="relative z-10 flex flex-col items-center px-6 text-center"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease, delay: 0.2 }}
          className="eyebrow mb-8"
        >
          A Thesis, Retold · {meta.year}
        </motion.div>

        <h1 className="display-xl text-[18vw] leading-[0.82] sm:text-[15vw] md:text-[12rem]">
          {"SEKAPAI".split("").map((c, i) => (
            <span key={i} className="inline-block overflow-hidden align-bottom">
              <motion.span
                className="inline-block"
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.9, ease, delay: 0.35 + i * 0.07 }}
              >
                {c}
              </motion.span>
            </span>
          ))}
        </h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.1 }}
          className="mt-6 font-display text-2xl italic text-amber md:text-3xl"
        >
          Scaffolding with AI
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 1.3 }}
          className="mt-8 max-w-xl text-pretty text-base leading-relaxed text-paper-dim md:text-lg"
        >
          {meta.tagline}
        </motion.p>
      </motion.div>

      {/* scroll cue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.8, duration: 1 }}
        className="absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2"
      >
        <span className="font-mono text-[0.6rem] uppercase tracking-[0.3em] text-paper-dim">
          Scroll
        </span>
        <motion.span
          className="block h-10 w-px bg-gradient-to-b from-amber to-transparent"
          animate={{ scaleY: [0.3, 1, 0.3], originY: 0 }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
      </motion.div>

      <div className="absolute bottom-8 left-6 z-10 hidden font-mono text-[0.62rem] uppercase tracking-[0.2em] text-paper-dim md:block">
        {meta.author}
      </div>
      <div className="absolute bottom-8 right-6 z-10 hidden max-w-[220px] text-right font-mono text-[0.62rem] uppercase tracking-[0.2em] text-paper-dim md:block">
        {meta.institution}
      </div>
    </section>
  );
}
