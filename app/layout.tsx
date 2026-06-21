import type { Metadata } from "next";
import { fraunces, splineSans, jetbrains } from "@/lib/fonts";
import { meta } from "@/data/content";
import "./globals.css";

export const metadata: Metadata = {
  title: `${meta.title} — ${meta.subtitle}`,
  description: meta.tagline,
  authors: [{ name: meta.author }],
  keywords: ["ChatGPT", "Scaffolding", "AI", "Intelligent Tutoring System", "Education", "SEKAPAI"],
  openGraph: {
    title: `${meta.title} — ${meta.subtitle}`,
    description: meta.tagline,
    type: "article",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${splineSans.variable} ${jetbrains.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
