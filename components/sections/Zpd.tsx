"use client";

import { motion } from "framer-motion";
import { zpdZones, scaffoldTypes } from "@/data/content";
import { Eyebrow, Reveal } from "@/components/ui";

const ease = [0.22, 1, 0.36, 1] as const;

export default function Zpd() {
  return (
    <section id="zpd" className="relative bg-ink-3 py-28 md:py-40">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12 lg:gap-12">
          {/* left: narrative */}
          <div className="lg:col-span-5">
            <Reveal>
              <Eyebrow num="03">The Old Idea</Eyebrow>
              <h2 className="mt-6 font-display text-4xl leading-[1.05] md:text-6xl">
                Support that
                <br />
                <span className="italic text-amber">fades on purpose.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-8 max-w-md text-pretty text-lg leading-relaxed text-paper-dim">
                Decades before ChatGPT, Vygotsky described the{" "}
                <span className="text-paper">Zone of Proximal Development</span> —
                the gap between what a learner can do alone and what they can do
                with guidance.
              </p>
              <p className="mt-4 max-w-md text-pretty text-lg leading-relaxed text-paper-dim">
                <span className="text-paper">Scaffolding</span> is the temporary
                help that lives in that gap. The point is that it is temporary —
                it lifts you, then it&apos;s gone.
              </p>
            </Reveal>

            <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {scaffoldTypes.map((t, i) => (
                <Reveal key={t.key} delay={0.15 + i * 0.1}>
                  <div className="h-full rounded-xl border border-line bg-ink/60 p-5">
                    <p className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-amber">
                      {t.title}
                    </p>
                    <p className="mt-2 font-display text-lg italic text-paper">
                      {t.q}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-paper-dim">
                      {t.desc}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* right: diagram */}
          <div className="lg:col-span-7">
            <ScaffoldDiagram />
          </div>
        </div>
      </div>
    </section>
  );
}

function ScaffoldDiagram() {
  const bands = [
    { ...zpdZones[2], color: "rgba(212,98,58,0.10)", top: true },
    { ...zpdZones[1], color: "rgba(230,162,60,0.16)" },
    { ...zpdZones[0], color: "rgba(101,214,196,0.10)" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-15% 0px" }}
      transition={{ duration: 0.8 }}
      className="relative overflow-hidden rounded-2xl border border-line bg-ink p-6 md:p-8"
    >
      <div className="relative flex h-[460px] flex-col">
        {bands.map((b, i) => (
          <div
            key={b.key}
            className="relative flex-1 border-b border-line last:border-b-0"
            style={{ background: b.color }}
          >
            <div className="absolute left-4 top-3">
              <p className="font-mono text-[0.58rem] uppercase tracking-[0.18em] text-paper">
                {b.title}
              </p>
              <p className="mt-1 max-w-[260px] text-xs leading-snug text-paper-dim">
                {b.desc}
              </p>
            </div>
            {/* scaffold bars only in the ZPD band */}
            {i === 1 && (
              <div className="absolute inset-0 flex items-end justify-end gap-2 px-6 pb-6">
                {[...Array(6)].map((_, j) => (
                  <motion.span
                    key={j}
                    className="w-3 rounded-t bg-amber"
                    initial={{ height: 0, opacity: 0 }}
                    whileInView={{
                      height: [0, 30 + j * 14, 30 + j * 14, 8],
                      opacity: [0, 1, 1, 0.25],
                    }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 2.4,
                      ease,
                      delay: 0.5 + j * 0.12,
                      times: [0, 0.4, 0.7, 1],
                    }}
                  />
                ))}
              </div>
            )}
          </div>
        ))}

        {/* learner dot rising */}
        <motion.span
          className="absolute left-10 z-10 h-4 w-4 rounded-full bg-paper shadow-[0_0_24px_rgba(244,236,224,0.6)]"
          initial={{ bottom: "8%" }}
          whileInView={{ bottom: ["8%", "8%", "52%"] }}
          viewport={{ once: true }}
          transition={{ duration: 3, ease, delay: 0.6, times: [0, 0.3, 1] }}
        />
      </div>

      <p className="mt-5 text-center font-mono text-[0.6rem] uppercase tracking-[0.2em] text-paper-dim">
        The learner rises through the zone — support builds, then dissolves
      </p>
    </motion.div>
  );
}
