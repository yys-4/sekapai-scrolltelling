"use client";

import { motion } from "framer-motion";
import { archNodes, techStack } from "@/data/content";
import { Eyebrow, Reveal } from "@/components/ui";

export default function Architecture() {
  return (
    <section id="architecture" className="relative bg-ink py-28 md:py-40">
      <div className="mx-auto max-w-7xl px-6">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <Reveal>
              <Eyebrow num="06">Inside the Machine</Eyebrow>
              <h2 className="mt-6 font-display text-4xl leading-[1.05] md:text-6xl">
                One request,
                <br />
                <span className="italic text-amber">four moving parts.</span>
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-8 text-pretty text-lg leading-relaxed text-paper-dim">
                A modern monolith in full-stack Next.js. The frontend stays
                responsive while the backend engineers a prompt, calls OpenAI,
                and persists every exchange.
              </p>
            </Reveal>
            <Reveal delay={0.2}>
              <div className="mt-10">
                <p className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-paper-dim">
                  Built with
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {techStack.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-line bg-ink-2 px-3 py-1.5 font-mono text-[0.68rem] text-paper-dim"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            <FlowDiagram />
          </div>
        </div>
      </div>
    </section>
  );
}

function FlowDiagram() {
  return (
    <div className="relative rounded-2xl border border-line bg-ink-2 p-6 md:p-10">
      <div className="flex flex-col gap-0">
        {archNodes.map((node, i) => (
          <div key={node.key}>
            <motion.div
              initial={{ opacity: 0, x: i % 2 ? 24 : -24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-15% 0px" }}
              transition={{ duration: 0.6, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex items-center gap-5 rounded-xl border border-line bg-ink p-5"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg border border-amber/30 bg-amber/10 font-mono text-amber">
                {String(i + 1)}
              </div>
              <div className="flex-1">
                <h3 className="font-display text-xl text-paper">{node.title}</h3>
                <p className="mt-0.5 text-sm leading-snug text-paper-dim">
                  {node.desc}
                </p>
              </div>
              <span className="hidden shrink-0 font-mono text-[0.62rem] uppercase tracking-[0.16em] text-amber/70 sm:block">
                {node.tech}
              </span>
            </motion.div>

            {/* connector with traveling packet */}
            {i < archNodes.length - 1 && (
              <div className="relative ml-11 h-10 w-px overflow-hidden bg-line">
                <motion.span
                  className="absolute left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-amber shadow-[0_0_10px_var(--color-amber)]"
                  animate={{ top: ["-10%", "110%"] }}
                  transition={{
                    duration: 1.4,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: i * 0.4,
                  }}
                />
              </div>
            )}
          </div>
        ))}
      </div>
      <p className="mt-6 text-center font-mono text-[0.6rem] uppercase tracking-[0.2em] text-paper-dim">
        User input flows down · scaffolding flows back up
      </p>
    </div>
  );
}
