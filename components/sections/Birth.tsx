"use client";

import { motion } from "framer-motion";
import { researchQuestions, modulesPreview } from "@/data/content";
import { Eyebrow, Reveal, SplitHeadline } from "@/components/ui";

export default function Birth() {
  return (
    <section id="birth" className="relative overflow-hidden bg-ink-2 py-28 md:py-40">
      <div
        className="pointer-events-none absolute inset-0 blueprint opacity-40"
        style={{ maskImage: "radial-gradient(ellipse 60% 60% at 50% 40%, black, transparent)" }}
      />
      <div className="relative mx-auto max-w-6xl px-6">
        <Reveal className="flex justify-center">
          <Eyebrow num="05">The Answer</Eyebrow>
        </Reveal>

        <h2 className="mx-auto mt-8 text-center font-display text-5xl leading-[0.95] md:text-8xl">
          <SplitHeadline text="Meet SEKAPAI" />
        </h2>
        <Reveal delay={0.3}>
          <p className="mx-auto mt-6 max-w-2xl text-center text-pretty text-lg leading-relaxed text-paper-dim">
            A web-based intelligent learning system that wraps ChatGPT in
            explicit pedagogy. It guides through computational thinking —
            decomposition, patterns, abstraction, algorithms — without ever
            short-circuiting the struggle.
          </p>
        </Reveal>

        {/* research questions */}
        <div className="mx-auto mt-16 grid max-w-3xl grid-cols-1 gap-4 sm:grid-cols-2">
          {researchQuestions.map((q, i) => (
            <Reveal key={i} delay={0.1 + i * 0.1}>
              <div className="h-full rounded-xl border border-line bg-ink/60 p-6">
                <span className="font-display text-4xl text-amber/40">
                  Q{i + 1}
                </span>
                <p className="mt-2 text-pretty leading-relaxed text-paper">
                  {q}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* module preview */}
        <div className="mt-20">
          <Reveal>
            <p className="text-center font-mono text-[0.62rem] uppercase tracking-[0.24em] text-paper-dim">
              Three modules, one principle: guide, never hand over
            </p>
          </Reveal>
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {modulesPreview.map((m, i) => (
              <motion.div
                key={m.tag}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{ duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="group relative overflow-hidden rounded-2xl border border-line bg-ink p-7 transition-colors hover:border-amber/40"
              >
                <div className="absolute -right-6 -top-8 font-display text-[7rem] leading-none text-amber/[0.06] transition-all group-hover:text-amber/[0.12]">
                  {m.tag}
                </div>
                <span className="relative font-mono text-xs uppercase tracking-[0.2em] text-amber">
                  {m.tag}
                </span>
                <h3 className="relative mt-3 font-display text-2xl text-paper">
                  {m.name}
                </h3>
                <p className="relative mt-3 text-sm leading-relaxed text-paper-dim">
                  {m.blurb}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
