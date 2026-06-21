"use client";

import { motion } from "framer-motion";
import { fourD, agileIterations } from "@/data/content";
import { Eyebrow, Reveal } from "@/components/ui";

export default function Build() {
  return (
    <section id="build" className="relative bg-ink-2 py-28 md:py-40">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <Eyebrow num="09">The Build</Eyebrow>
          <h2 className="mt-6 max-w-3xl font-display text-4xl leading-[1.05] md:text-6xl">
            Research as engineering:
            <br />
            <span className="italic text-amber">Define, Design, Develop, Test.</span>
          </h2>
        </Reveal>

        {/* 4D timeline */}
        <div className="relative mt-16">
          <div className="absolute left-0 right-0 top-6 hidden h-px bg-line md:block" />
          <div className="grid grid-cols-1 gap-8 md:grid-cols-4 md:gap-5">
            {fourD.map((step, i) => (
              <motion.div
                key={step.key}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{ duration: 0.6, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                className="relative"
              >
                <div className="mb-5 flex items-center gap-3 md:block">
                  <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-amber/40 bg-ink font-mono text-amber">
                    {String(i + 1)}
                  </span>
                </div>
                <h3 className="font-display text-2xl text-paper">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-paper-dim">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Agile iterations */}
        <div className="mt-24 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <Reveal>
              <p className="font-mono text-[0.62rem] uppercase tracking-[0.24em] text-amber">
                Inside Develop
              </p>
              <h3 className="mt-4 font-display text-3xl leading-tight text-paper md:text-4xl">
                Not built at once.
                <br />
                Grown in three loops.
              </h3>
              <p className="mt-5 max-w-md text-pretty leading-relaxed text-paper-dim">
                Agile, iterative, incremental. Each cycle: plan a slice, build
                it, test it internally, reflect — then feed the next loop.
                Validated endpoint-by-endpoint in Postman before any user ever
                touched it.
              </p>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <div className="space-y-4">
              {agileIterations.map((it, i) => (
                <motion.div
                  key={it.n}
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-10% 0px" }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="flex items-start gap-5 rounded-xl border border-line bg-ink p-6"
                >
                  <span className="font-display text-4xl text-amber/30">{it.n}</span>
                  <div>
                    <h4 className="font-display text-xl text-paper">{it.title}</h4>
                    <p className="mt-1 text-sm leading-relaxed text-paper-dim">
                      {it.desc}
                    </p>
                  </div>
                  {i < agileIterations.length - 1 && (
                    <motion.span
                      className="ml-auto mt-2 hidden text-amber/50 sm:block"
                      animate={{ x: [0, 6, 0] }}
                      transition={{ duration: 1.6, repeat: Infinity, delay: i * 0.3 }}
                    >
                      ↻
                    </motion.span>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
