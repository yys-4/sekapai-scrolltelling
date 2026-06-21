"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import { itsLayers } from "@/data/content";
import { Eyebrow, Reveal } from "@/components/ui";

export default function Bridge() {
  const [swapped, setSwapped] = useState(false);

  return (
    <section id="bridge" className="relative overflow-hidden bg-ink py-28 md:py-40">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <Reveal className="flex justify-center">
          <Eyebrow num="04">The Bridge</Eyebrow>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mx-auto mt-6 max-w-3xl font-display text-4xl leading-[1.05] md:text-6xl">
            What if the AI{" "}
            <span className="italic text-amber">guided</span> instead of{" "}
            <span className="italic text-rust">gave?</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mx-auto mt-6 max-w-xl text-pretty text-lg leading-relaxed text-paper-dim">
            Intelligent Tutoring Systems have a proven anatomy. Three models
            working together. SEKAPAI keeps the anatomy — and replaces its brain.
          </p>
        </Reveal>
      </div>

      <div className="mx-auto mt-16 max-w-2xl px-6">
        <div className="flex flex-col gap-4">
          {itsLayers.map((layer, i) => {
            const isTutoring = layer.key === "tutoring";
            return (
              <Reveal key={layer.key} delay={i * 0.12}>
                <div
                  className={`relative overflow-hidden rounded-xl border p-6 transition-colors duration-700 ${
                    isTutoring
                      ? "border-amber/50 bg-amber/[0.06]"
                      : "border-line bg-ink-2"
                  }`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <div className="text-left">
                      <p className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-paper-dim">
                        Layer {String(i + 1).padStart(2, "0")}
                      </p>
                      <h3 className="mt-1 font-display text-2xl text-paper">
                        {layer.title}
                      </h3>
                      <p className="mt-1 max-w-md text-sm leading-relaxed text-paper-dim">
                        {layer.desc}
                      </p>
                    </div>

                    {isTutoring && (
                      <div className="shrink-0 text-right">
                        <div className="relative h-10 w-32 overflow-hidden rounded-md border border-amber/40">
                          <motion.div
                            className="absolute inset-0 flex items-center justify-center font-mono text-xs text-rust"
                            animate={{ y: swapped ? "-100%" : "0%" }}
                            transition={{ duration: 0.5, ease: "easeInOut" }}
                          >
                            rigid scripts
                          </motion.div>
                          <motion.div
                            className="absolute inset-0 flex items-center justify-center bg-amber/15 font-mono text-xs text-amber"
                            animate={{ y: swapped ? "0%" : "100%" }}
                            transition={{ duration: 0.5, ease: "easeInOut" }}
                          >
                            LLM · GPT
                          </motion.div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.2}>
          <div className="mt-8 flex flex-col items-center gap-3">
            <button
              onClick={() => setSwapped((s) => !s)}
              className="group rounded-full border border-amber/40 bg-amber/10 px-6 py-3 font-mono text-xs uppercase tracking-[0.2em] text-amber transition-colors hover:bg-amber hover:text-ink"
            >
              {swapped ? "↺ Revert the brain" : "→ Swap the Tutoring Model"}
            </button>
            <p className="text-sm text-paper-dim">
              {swapped
                ? "Now generative, dialogic, context-aware — flexible in a way scripts never were."
                : "Old ITS ran on pre-programmed scripts. Tap to upgrade the brain."}
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
