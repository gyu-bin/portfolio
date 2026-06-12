"use client";

import { TESTIMONIALS } from "@/lib/content";
import { RevealOnScroll } from "./RevealOnScroll";

type Props = {
  variant?: "light" | "dark";
  accent?: string;
};

export function Testimonials({ variant = "dark", accent = "#5b4af0" }: Props) {
  const isDark = variant === "dark";
  const titleColor = isDark ? "text-white" : "text-[#1a1a1a]";
  const mutedColor = isDark ? "text-white/45" : "text-[#6b6b6b]";

  return (
    <section
      className={`border-y px-5 py-14 md:px-10 md:py-20 ${
        isDark ? "border-white/[0.06] bg-white/[0.02]" : "border-[#ebe9e4] bg-[#faf9f6]"
      }`}
    >
      <div className="mx-auto max-w-5xl">
        <RevealOnScroll>
          <p className={`mb-3 text-xs font-medium tracking-[0.2em] uppercase ${mutedColor}`}>
            Trust
          </p>
          <h2 className={`mb-10 text-2xl font-semibold md:text-3xl ${titleColor}`}>
            함께한 분들의 이야기
          </h2>
        </RevealOnScroll>

        <div className="grid gap-4 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <RevealOnScroll key={t.context} delay={i * 0.06}>
              <blockquote
                className={`flex h-full flex-col rounded-2xl border p-5 md:p-6 ${
                  isDark
                    ? "border-white/10 bg-[#0a0a0c]/50"
                    : "border-[#ebe9e4] bg-white"
                }`}
              >
                <span
                  className="mb-3 text-2xl leading-none"
                  style={{ color: accent }}
                  aria-hidden
                >
                  "
                </span>
                <p className={`mb-6 flex-1 text-sm leading-relaxed ${mutedColor}`}>
                  {t.quote}
                </p>
                <footer>
                  <p className={`text-sm font-medium ${titleColor}`}>{t.role}</p>
                  <p className={`text-xs ${mutedColor}`}>{t.context}</p>
                </footer>
              </blockquote>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
