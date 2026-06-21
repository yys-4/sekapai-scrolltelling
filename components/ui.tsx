"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

const ease = [0.22, 1, 0.36, 1] as const;

export function Reveal({
  children,
  delay = 0,
  y = 28,
  className,
}: {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-12% 0px" }}
      transition={{ duration: 0.85, ease, delay }}
    >
      {children}
    </motion.div>
  );
}

export function Eyebrow({
  children,
  num,
}: {
  children: ReactNode;
  num?: string;
}) {
  return (
    <div className="flex items-center gap-3">
      {num && (
        <span className="font-mono text-xs text-amber-deep">{num}</span>
      )}
      <span className="eyebrow">{children}</span>
      <span className="h-px flex-1 max-w-[120px] bg-line" />
    </div>
  );
}

export function Section({
  id,
  children,
  className = "",
  tone = "ink",
}: {
  id: string;
  children: ReactNode;
  className?: string;
  tone?: "ink" | "ink-2" | "ink-3";
}) {
  const bg =
    tone === "ink-2" ? "bg-ink-2" : tone === "ink-3" ? "bg-ink-3" : "bg-ink";
  return (
    <section
      id={id}
      className={`relative w-full ${bg} ${className}`}
    >
      {children}
    </section>
  );
}

/** Animated word-by-word headline reveal */
export function SplitHeadline({
  text,
  className = "",
  delay = 0,
}: {
  text: string;
  className?: string;
  delay?: number;
}) {
  const words = text.split(" ");
  return (
    <span className={className}>
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden align-bottom">
          <motion.span
            className="inline-block"
            initial={{ y: "110%" }}
            whileInView={{ y: 0 }}
            viewport={{ once: true, margin: "-8% 0px" }}
            transition={{
              duration: 0.8,
              ease,
              delay: delay + i * 0.06,
            }}
          >
            {w}
            {i < words.length - 1 ? " " : ""}
          </motion.span>
        </span>
      ))}
    </span>
  );
}
