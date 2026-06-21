# SEKAPAI — Scrollytelling

This is an interactive, long-form retelling of my thesis, _"Rancang Bangun Sistem
Pembelajaran SEKAPAI (Scaffolding with AI) Berbasis ChatGPT"_ (Muhammad Ayyas,
UPI Purwakarta, 2025).

I did not want to just paste the PDF onto a web page. I built a scroll-driven
story instead: why AI tutors push students toward over-reliance, how scaffolding
theory answers that, and how I designed, built, and tested SEKAPAI.

You can read the full thesis here: https://repository.upi.edu/136537/

## Stack

- **Next.js 15** (App Router) + **TypeScript**, fully static output
- **Tailwind CSS v4** with CSS-first `@theme` tokens
- **Framer Motion** for reveals, scroll-scrubbed scenes, and count-ups
- **Lenis** for smooth scrolling
- **lucide-react** for icons
- Fonts: **Fraunces** (display), **Spline Sans** (body), **JetBrains Mono** (labels/code)

## The 11 acts

Hook → The Trap → The Evidence → The Old Idea (ZPD) → The Bridge (ITS) → Meet
SEKAPAI → Inside the Machine → Three Tutors (SA/CA/FI) → The Method (prompt
engineering) → The Build (4D + Agile) → The Verdict (results, SWOT,
contributions, future).

## Running it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static production build
```

## Layout

```
app/            layout, page, globals.css (design tokens), icon.svg
components/     SmoothScroll, ScrollProgress, SectionNav, shared UI
  sections/    one component per act
data/content.ts everything I write lives here — copy plus the real test transcripts
lib/fonts.ts   font setup
```

## A note on the data

Every dialogue in "Three Tutors" is a real black-box test transcript from the
thesis (Tables 4.1–4.3). The over-reliance chart in "The Evidence" is marked
**illustrative** on purpose — the thesis only reports the direction of the
finding (Liao et al. 2024), not exact numbers, so I did not want to fake a
precise curve.

## Accessibility

Honors `prefers-reduced-motion` (animation and Lenis switch off), anchors are
keyboard-navigable, landmarks are semantic, and metadata/OG tags are set.

## Still to add

When I have them, I want to drop in the real product screenshots (Gambar
4.9–4.11), the prompt-engineering code shot (4.13), and the Postman shot (4.14)
into "Inside the Machine", "The Build", and "The Method".
