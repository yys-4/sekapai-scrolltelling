"use client";

import { animate, motion, useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { Check, ExternalLink } from "lucide-react";
import {
  testSummary,
  swot,
  contributions,
  futureDirections,
  meta,
} from "@/data/content";
import { Eyebrow, Reveal } from "@/components/ui";

export default function Verdict() {
  return (
    <section id="verdict" className="relative bg-ink py-28 md:py-40">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="flex justify-center">
          <Eyebrow num="10">The Verdict</Eyebrow>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mx-auto mt-6 max-w-3xl text-center font-display text-4xl leading-[1.05] md:text-7xl">
            Every scenario,
            <br />
            <span className="italic text-amber">passed.</span>
          </h2>
        </Reveal>

        {/* big count */}
        <div className="mt-14 flex flex-col items-center">
          <Counter to={12} />
          <p className="mt-2 font-mono text-[0.62rem] uppercase tracking-[0.24em] text-paper-dim">
            black-box scenarios · all &ldquo;Berhasil&rdquo;
          </p>
        </div>

        {/* per-module result cards */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-3">
          {testSummary.map((m, i) => (
            <Reveal key={m.tag} delay={i * 0.1}>
              <div className="rounded-2xl border border-line bg-ink-2 p-7 text-center">
                <span className="font-mono text-xs uppercase tracking-[0.2em] text-amber">
                  {m.tag}
                </span>
                <p className="mt-2 font-display text-lg text-paper">{m.label}</p>
                <div className="mt-5 flex justify-center gap-2">
                  {[...Array(m.total)].map((_, j) => (
                    <motion.span
                      key={j}
                      initial={{ scale: 0, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.2 + j * 0.12, type: "spring", stiffness: 300 }}
                      className="flex h-7 w-7 items-center justify-center rounded-full bg-cyan/15 text-cyan"
                    >
                      <Check size={14} strokeWidth={3} />
                    </motion.span>
                  ))}
                </div>
                <p className="mt-4 font-mono text-[0.6rem] uppercase tracking-[0.2em] text-paper-dim">
                  {m.total}/{m.total} passed
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        {/* SWOT */}
        <div className="mt-24">
          <Reveal>
            <p className="text-center font-mono text-[0.62rem] uppercase tracking-[0.24em] text-paper-dim">
              An honest reckoning · SWOT
            </p>
          </Reveal>
          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {(Object.keys(swot) as (keyof typeof swot)[]).map((k, i) => {
              const accent =
                k === "Strengths"
                  ? "text-cyan border-cyan/30"
                  : k === "Weaknesses"
                  ? "text-rust border-rust/30"
                  : k === "Opportunities"
                  ? "text-amber border-amber/30"
                  : "text-paper-dim border-line";
              return (
                <Reveal key={k} delay={i * 0.08}>
                  <div className={`h-full rounded-2xl border bg-ink-2 p-6 ${accent.split(" ")[1]}`}>
                    <h3 className={`font-display text-2xl ${accent.split(" ")[0]}`}>
                      {k}
                    </h3>
                    <ul className="mt-4 space-y-2.5">
                      {swot[k].map((item, j) => (
                        <li key={j} className="flex gap-2.5 text-sm leading-relaxed text-paper-dim">
                          <span className={accent.split(" ")[0]}>—</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* contributions */}
        <div className="mt-24">
          <Reveal>
            <h3 className="font-display text-3xl text-paper md:text-4xl">
              What it contributes
            </h3>
          </Reveal>
          <div className="mt-8 space-y-px overflow-hidden rounded-2xl border border-line">
            {contributions.map((c, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-8% 0px" }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="flex items-baseline gap-5 bg-ink-2 p-6"
              >
                <span className="font-display text-3xl text-amber/40">
                  0{i + 1}
                </span>
                <p className="text-pretty text-lg leading-relaxed text-paper">
                  {c}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* future */}
        <div className="mt-24">
          <Reveal>
            <h3 className="font-display text-3xl text-paper md:text-4xl">
              Where it goes next
            </h3>
          </Reveal>
          <div className="mt-8 flex flex-wrap gap-3">
            {futureDirections.map((f, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                className="rounded-full border border-line bg-ink-2 px-5 py-3 text-sm text-paper-dim transition-colors hover:border-amber/40 hover:text-paper"
              >
                {f}
              </motion.span>
            ))}
          </div>
        </div>
      </div>

      {/* closing */}
      <footer className="mt-32 border-t border-line">
        <div className="mx-auto max-w-4xl px-6 py-24 text-center">
          <Reveal>
            <p
              dir="rtl"
              lang="ar"
              className="mx-auto font-display text-4xl leading-snug text-amber md:text-6xl"
            >
              خَيْرُ النَّاسِ أَنْفَعُهُمْ لِلنَّاسِ
            </p>
            <p className="mx-auto mt-7 max-w-2xl text-balance font-display text-2xl italic leading-snug text-paper md:text-4xl">
              &ldquo;The best of people are those most beneficial to
              people.&rdquo;
            </p>
            <p className="mt-5 font-mono text-[0.62rem] uppercase tracking-[0.2em] text-paper-dim">
              Narrated by Jabir ibn Abdullah · graded hasan by al-Albani ·
              Sahih al-Jami&rsquo; as-Saghir no. 3289
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-12 font-mono text-xs uppercase tracking-[0.2em] text-paper-dim">
              {meta.author} · {meta.year}
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
              <a
                href="https://repository.upi.edu/136537/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-amber/40 bg-amber/10 px-7 py-3.5 font-mono text-xs uppercase tracking-[0.2em] text-amber transition-colors hover:bg-amber hover:text-ink"
              >
                Read the full thesis <ExternalLink size={14} strokeWidth={2.5} />
              </a>
              <a
                href="#hook"
                className="inline-block rounded-full border border-line px-7 py-3.5 font-mono text-xs uppercase tracking-[0.2em] text-paper-dim transition-colors hover:border-paper-dim hover:text-paper"
              >
                ↑ Back to the beginning
              </a>
            </div>
          </Reveal>
        </div>
      </footer>
    </section>
  );
}

function Counter({ to }: { to: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20% 0px" });
  const [val, setVal] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, to, {
      duration: 1.4,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (v) => setVal(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to]);

  return (
    <span
      ref={ref}
      className="font-display text-[6rem] leading-none text-amber md:text-[10rem]"
    >
      {val}
      <span className="text-paper-dim">/12</span>
    </span>
  );
}
