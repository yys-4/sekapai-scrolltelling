"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { promptContrast } from "@/data/content";
import { Eyebrow, Reveal } from "@/components/ui";

export default function Sauce() {
  const [guide, setGuide] = useState(true);

  return (
    <section id="sauce" className="relative overflow-hidden bg-ink py-28 md:py-40">
      <div className="mx-auto max-w-5xl px-6">
        <Reveal className="flex justify-center">
          <Eyebrow num="08">The Method</Eyebrow>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mx-auto mt-6 max-w-3xl text-center font-display text-4xl leading-[1.05] md:text-6xl">
            The novelty isn&apos;t the AI.
            <br />
            <span className="italic text-amber">It&apos;s the prompt.</span>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="mx-auto mt-6 max-w-xl text-center text-pretty text-lg leading-relaxed text-paper-dim">
            Same model, same question. The backend never forwards your input
            raw — it wraps it in instructions that turn GPT from an answer
            machine into a guide. That single design choice is the mitigation
            for over-reliance.
          </p>
        </Reveal>

        {/* toggle */}
        <Reveal delay={0.15}>
          <div className="mt-12 flex justify-center">
            <div className="inline-flex rounded-full border border-line bg-ink-2 p-1">
              <button
                onClick={() => setGuide(false)}
                className={`rounded-full px-5 py-2.5 font-mono text-xs uppercase tracking-[0.15em] transition-colors ${
                  !guide ? "bg-rust text-ink" : "text-paper-dim"
                }`}
              >
                Answer machine
              </button>
              <button
                onClick={() => setGuide(true)}
                className={`rounded-full px-5 py-2.5 font-mono text-xs uppercase tracking-[0.15em] transition-colors ${
                  guide ? "bg-amber text-ink" : "text-paper-dim"
                }`}
              >
                SEKAPAI guide
              </button>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-[1fr_1.2fr]">
          {/* input */}
          <Reveal>
            <div className="h-full rounded-2xl border border-line bg-ink-2 p-6">
              <p className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-paper-dim">
                Learner input
              </p>
              <p className="mt-4 text-pretty leading-relaxed text-paper">
                &ldquo;{promptContrast.rawInput}&rdquo;
              </p>
              <div className="mt-6 h-px w-full bg-line" />
              <AnimatePresence mode="wait">
                {guide ? (
                  <motion.div
                    key="wrapper"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="mt-6"
                  >
                    <p className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-amber">
                      {promptContrast.guided.label}
                    </p>
                    <ol className="mt-4 space-y-3">
                      {promptContrast.guided.steps.map((s, i) => (
                        <li key={i} className="flex gap-3 text-sm text-paper-dim">
                          <span className="font-mono text-amber">{i + 1}.</span>
                          {s}
                        </li>
                      ))}
                    </ol>
                  </motion.div>
                ) : (
                  <motion.div
                    key="raw"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="mt-6"
                  >
                    <p className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-rust">
                      no wrapper
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-paper-dim">
                      Input forwarded straight to the model. Whatever comes back,
                      comes back.
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Reveal>

          {/* output */}
          <Reveal delay={0.1}>
            <AnimatePresence mode="wait">
              <motion.div
                key={guide ? "g" : "a"}
                initial={{ opacity: 0, x: 16 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -16 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className={`h-full rounded-2xl border p-6 ${
                  guide
                    ? "border-amber/40 bg-amber/[0.06]"
                    : "border-rust/40 bg-rust/[0.06]"
                }`}
              >
                <div className="flex items-center gap-2">
                  <span
                    className={`h-2 w-2 rounded-full ${guide ? "bg-amber" : "bg-rust"}`}
                  />
                  <p
                    className={`font-mono text-[0.6rem] uppercase tracking-[0.2em] ${
                      guide ? "text-amber" : "text-rust"
                    }`}
                  >
                    {guide ? "What SEKAPAI returns" : "What raw GPT returns"}
                  </p>
                </div>
                <p className="mt-5 text-pretty text-[0.95rem] leading-relaxed text-paper">
                  {guide ? sekapaiReply : promptContrast.answerMachine}
                </p>
                <p className="mt-6 text-sm italic text-paper-dim">
                  {guide
                    ? "→ The learner is pushed to think. The struggle survives."
                    : "→ The learner copies. The struggle dies."}
                </p>
              </motion.div>
            </AnimatePresence>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

const sekapaiReply =
  "Your login flow is a good start. But for security, it's important not to store passwords directly — they should be hashed first. Before we go further: where will you keep the session once a user logs in? Want to explore what hashing actually does?";
