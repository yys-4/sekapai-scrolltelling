"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Eyebrow } from "@/components/ui";

export default function Evidence() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end end"],
  });

  const usageDraw = useTransform(scrollYProgress, [0.1, 0.55], [0, 1]);
  const skillDraw = useTransform(scrollYProgress, [0.25, 0.7], [0, 1]);
  const crossOpacity = useTransform(scrollYProgress, [0.55, 0.7], [0, 1]);
  const captionOpacity = useTransform(scrollYProgress, [0.6, 0.8], [0, 1]);

  return (
    <section id="evidence" ref={ref} className="relative bg-ink">
      <div className="h-[260vh]">
        <div className="sticky top-0 flex min-h-screen items-center">
          <div className="mx-auto w-full max-w-6xl px-6 py-20">
            <div className="mx-auto max-w-2xl text-center">
              <div className="flex justify-center">
                <Eyebrow num="02">The Evidence</Eyebrow>
              </div>
              <h2 className="mt-6 font-display text-4xl leading-[1.05] md:text-6xl">
                The more they leaned in,
                <br />
                <span className="italic text-rust">the less they could solve.</span>
              </h2>
              <p className="mx-auto mt-6 max-w-lg text-pretty text-base leading-relaxed text-paper-dim">
                Liao et al. built IPSSC — a ChatGPT scaffolding system. Usage
                soared. But problem-solving ability <em>dropped</em>. The cause:
                over-reliance. Students asked for answers instead of thinking.
              </p>
            </div>

            <div className="relative mt-12">
              <svg
                viewBox="0 0 800 360"
                className="w-full"
                role="img"
                aria-label="Illustrative chart: AI usage rising while problem-solving skill falls"
              >
                {/* axes */}
                <line x1="60" y1="20" x2="60" y2="300" stroke="rgba(244,236,224,0.18)" strokeWidth="1" />
                <line x1="60" y1="300" x2="760" y2="300" stroke="rgba(244,236,224,0.18)" strokeWidth="1" />
                {[80, 160, 240].map((y) => (
                  <line key={y} x1="60" y1={y} x2="760" y2={y} stroke="rgba(244,236,224,0.06)" strokeWidth="1" />
                ))}

                {/* usage rising */}
                <motion.path
                  d="M60,280 C220,250 360,150 500,90 S720,50 760,40"
                  fill="none"
                  stroke="var(--color-amber)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  style={{ pathLength: usageDraw }}
                />
                {/* skill falling */}
                <motion.path
                  d="M60,90 C220,110 360,180 500,230 S720,280 760,290"
                  fill="none"
                  stroke="var(--color-rust)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  style={{ pathLength: skillDraw }}
                />

                {/* crossover marker */}
                <motion.g style={{ opacity: crossOpacity }}>
                  <circle cx="400" cy="172" r="6" fill="var(--color-paper)" />
                  <circle cx="400" cy="172" r="14" fill="none" stroke="var(--color-paper)" strokeWidth="1" opacity="0.4" />
                </motion.g>

                {/* labels */}
                <motion.text style={{ opacity: usageDraw }} x="600" y="64" fill="var(--color-amber)" fontSize="15" fontFamily="var(--font-mono)">
                  AI usage ↑
                </motion.text>
                <motion.text style={{ opacity: skillDraw }} x="600" y="312" fill="var(--color-rust)" fontSize="15" fontFamily="var(--font-mono)">
                  Problem-solving ↓
                </motion.text>
              </svg>

              <motion.p
                style={{ opacity: captionOpacity }}
                className="mt-4 text-center font-mono text-[0.62rem] uppercase tracking-[0.2em] text-paper-dim"
              >
                Illustrative — directional trend from Liao et al. (2024), not exact figures
              </motion.p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
