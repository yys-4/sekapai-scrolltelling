"use client";

import { useEffect, useState } from "react";
import { sections } from "@/data/content";

export default function SectionNav() {
  const [active, setActive] = useState(sections[0].id);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });

    const onScroll = () => setShown(window.scrollY > window.innerHeight * 0.6);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <nav
      aria-label="Section navigation"
      className={`fixed right-5 top-1/2 z-[80] hidden -translate-y-1/2 flex-col gap-3 transition-opacity duration-500 lg:flex ${
        shown ? "opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      {sections.map((s, i) => {
        const isActive = active === s.id;
        return (
          <a
            key={s.id}
            href={`#${s.id}`}
            className="group flex items-center justify-end gap-3"
          >
            <span
              className={`font-mono text-[0.62rem] uppercase tracking-[0.2em] transition-all duration-300 ${
                isActive
                  ? "text-amber opacity-100"
                  : "text-paper-dim opacity-0 group-hover:opacity-70"
              }`}
            >
              {i === 0 ? "00" : String(i).padStart(2, "0")} {s.label}
            </span>
            <span
              className={`block h-[2px] rounded-full transition-all duration-300 ${
                isActive
                  ? "w-8 bg-amber"
                  : "w-4 bg-paper-dim/40 group-hover:bg-paper-dim"
              }`}
            />
          </a>
        );
      })}
    </nav>
  );
}
