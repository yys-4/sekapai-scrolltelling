"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { moduleTests } from "@/data/content";
import { Eyebrow, Reveal } from "@/components/ui";

type Key = keyof typeof moduleTests;
const keys = Object.keys(moduleTests) as Key[];

export default function Modules() {
  const [active, setActive] = useState<Key>("SA");
  const mod = moduleTests[active];

  return (
    <section id="modules" className="relative bg-ink-3 py-28 md:py-40">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="flex justify-center">
          <Eyebrow num="07">Three Tutors</Eyebrow>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mx-auto mt-6 max-w-3xl text-center font-display text-4xl leading-[1.05] md:text-6xl">
            Watch it{" "}
            <span className="italic text-amber">teach</span> — with real test
            transcripts.
          </h2>
        </Reveal>

        {/* tabs */}
        <Reveal delay={0.1}>
          <div className="mt-12 flex justify-center gap-2 sm:gap-3">
            {keys.map((k) => {
              const isActive = k === active;
              return (
                <button
                  key={k}
                  onClick={() => setActive(k)}
                  className={`group relative rounded-full border px-5 py-3 transition-colors sm:px-7 ${
                    isActive
                      ? "border-amber bg-amber text-ink"
                      : "border-line bg-ink text-paper-dim hover:border-amber/40"
                  }`}
                >
                  <span className="font-mono text-xs font-bold tracking-[0.15em]">
                    {k}
                  </span>
                  <span className="ml-2 hidden text-sm sm:inline">
                    {moduleTests[k].name}
                  </span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* panel */}
        <div className="mt-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <p className="mx-auto mb-8 max-w-xl text-center text-pretty leading-relaxed text-paper-dim">
                {mod.role}
              </p>

              <div className="mx-auto max-w-2xl rounded-2xl border border-line bg-ink p-5 md:p-8">
                <div className="mb-6 flex items-center gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-cyan/60" />
                  <span className="h-2.5 w-2.5 rounded-full bg-amber/60" />
                  <span className="h-2.5 w-2.5 rounded-full bg-rust/60" />
                  <span className="ml-2 font-mono text-[0.62rem] uppercase tracking-[0.2em] text-paper-dim">
                    SEKAPAI · {active} module
                  </span>
                </div>

                <div className="space-y-7">
                  {mod.cases.map((c, i) => (
                    <Exchange key={c.id} c={c} index={i} />
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

function Exchange({
  c,
  index,
}: {
  c: { id: string; user: string; ai: string };
  index: number;
}) {
  const isCode = c.user.includes("\n") || c.user.includes("{") || c.user.includes("=");
  return (
    <motion.div
      initial={{ opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-8% 0px" }}
      transition={{ duration: 0.6, delay: index * 0.08 }}
      className="space-y-3"
    >
      <div className="flex items-center gap-2">
        <span className="font-mono text-[0.58rem] uppercase tracking-[0.2em] text-paper-dim/60">
          {c.id}
        </span>
        <span className="h-px flex-1 bg-line" />
      </div>

      {/* user */}
      <div className="flex justify-end">
        <div
          className={`max-w-[85%] rounded-2xl rounded-tr-sm bg-ink-3 px-4 py-3 text-sm text-paper ${
            isCode ? "whitespace-pre font-mono text-[0.78rem] leading-relaxed text-cyan/90" : ""
          }`}
        >
          {c.user}
        </div>
      </div>

      {/* ai */}
      <div className="flex justify-start">
        <div className="max-w-[88%] rounded-2xl rounded-tl-sm border border-amber/20 bg-amber/[0.06] px-4 py-3 text-sm leading-relaxed text-paper">
          {c.ai}
        </div>
      </div>
    </motion.div>
  );
}
