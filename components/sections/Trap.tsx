"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { thinkingSteps } from "@/data/content";
import { Eyebrow } from "@/components/ui";

export default function Trap() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  return (
    <section id="trap" ref={ref} className="relative bg-ink-2">
      <div className="relative h-[280vh]">
        <div className="sticky top-0 flex min-h-screen items-center overflow-hidden">
          <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-12 px-6 py-20 md:grid-cols-2 md:gap-20">
            {/* narrative */}
            <div>
              <Eyebrow num="01">The Trap</Eyebrow>
              <h2 className="mt-6 font-display text-4xl leading-[1.05] md:text-6xl">
                AI is everywhere.
                <br />
                <span className="text-paper-dim">Learning is still</span>{" "}
                <span className="italic text-rust">breaking.</span>
              </h2>
              <p className="mt-8 max-w-md text-pretty text-lg leading-relaxed text-paper-dim">
                Students reach for ChatGPT and get the answer instantly. The
                problem isn&apos;t the answer — it&apos;s everything the answer
                lets them skip.
              </p>
              <p className="mt-4 max-w-md text-pretty text-lg leading-relaxed text-paper-dim">
                Trial and error. Reading the mistake. Building real
                understanding. The exact moments where learning actually
                happens — quietly deleted.
              </p>
            </div>

            {/* scene */}
            <div className="relative">
              <Scene progress={scrollYProgress} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Scene({ progress }: { progress: ReturnType<typeof useScroll>["scrollYProgress"] }) {
  const askOpacity = useTransform(progress, [0, 0.12], [0, 1]);
  const answerOpacity = useTransform(progress, [0.18, 0.32], [0, 1]);
  const answerY = useTransform(progress, [0.18, 0.32], [16, 0]);

  return (
    <div className="rounded-2xl border border-line bg-ink p-5 shadow-2xl md:p-7">
      <div className="mb-5 flex items-center gap-2">
        <span className="h-2.5 w-2.5 rounded-full bg-rust/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-amber/70" />
        <span className="h-2.5 w-2.5 rounded-full bg-cyan/60" />
        <span className="ml-2 font-mono text-[0.62rem] uppercase tracking-[0.2em] text-paper-dim">
          ungrounded chat
        </span>
      </div>

      <motion.div style={{ opacity: askOpacity }} className="mb-4 flex justify-end">
        <div className="max-w-[80%] rounded-2xl rounded-tr-sm bg-ink-3 px-4 py-3 text-sm text-paper">
          How do I build a login system?
        </div>
      </motion.div>

      <motion.div
        style={{ opacity: answerOpacity, y: answerY }}
        className="mb-6 flex justify-start"
      >
        <div className="max-w-[88%] rounded-2xl rounded-tl-sm border border-amber/20 bg-amber/5 px-4 py-3 text-sm leading-relaxed text-paper">
          Sure — here&apos;s the complete working code. Just copy, paste, and
          you&apos;re done. <span className="text-amber">✓</span>
        </div>
      </motion.div>

      <div className="space-y-3 border-t border-line pt-5">
        <p className="font-mono text-[0.6rem] uppercase tracking-[0.24em] text-paper-dim">
          What just got skipped
        </p>
        {thinkingSteps.map((step, i) => {
          const start = 0.4 + i * 0.13;
          return <SkipStep key={step} label={step} progress={progress} start={start} />;
        })}
      </div>
    </div>
  );
}

function SkipStep({
  label,
  progress,
  start,
}: {
  label: string;
  progress: ReturnType<typeof useScroll>["scrollYProgress"];
  start: number;
}) {
  const opacity = useTransform(progress, [start, start + 0.1], [1, 0.22]);
  const x = useTransform(progress, [start, start + 0.1], [0, 10]);
  const lineW = useTransform(progress, [start, start + 0.1], ["0%", "100%"]);

  return (
    <motion.div style={{ opacity, x }} className="relative flex items-center gap-3">
      <span className="h-1.5 w-1.5 rounded-full bg-rust" />
      <span className="relative text-sm text-paper">
        {label}
        <motion.span
          style={{ width: lineW }}
          className="absolute left-0 top-1/2 h-px bg-rust"
        />
      </span>
    </motion.div>
  );
}
