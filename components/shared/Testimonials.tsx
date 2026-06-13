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
  const mutedColor = isDark ? "text-white/50" : "text-[#6b6b6b]";

  return (
    <section
      className={`relative overflow-hidden border-y px-5 py-16 md:px-10 md:py-24 ${
        isDark ? "border-white/[0.06] bg-[#0c0c10]" : "border-[#ebe9e4] bg-[#faf9f6]"
      }`}
    >
      {/* Ambient background */}
      {isDark && (
        <div
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            background: `radial-gradient(ellipse 60% 40% at 50% 100%, ${accent}22, transparent 70%)`,
          }}
          aria-hidden
        />
      )}

      <div className="relative mx-auto max-w-5xl">
        <RevealOnScroll>
          <p
            className={`mb-3 text-xs font-medium tracking-[0.2em] uppercase`}
            style={{ color: accent }}
          >
            Trust
          </p>
          <h2 className={`mb-12 text-2xl font-bold md:text-3xl ${titleColor}`}>
            함께한 분들의 이야기
          </h2>
        </RevealOnScroll>

        <div className="grid gap-5 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <RevealOnScroll key={t.context} delay={i * 0.08}>
              <blockquote
                className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 ${
                  isDark
                    ? "border-white/[0.08] bg-white/[0.025] hover:border-white/15 hover:bg-white/[0.04]"
                    : "border-[#ebe9e4] bg-white hover:shadow-lg"
                }`}
              >
                {/* Top accent */}
                <div
                  className="absolute top-0 left-0 right-0 h-[2px] rounded-t-2xl opacity-60"
                  style={{
                    background: `linear-gradient(90deg, ${accent}, transparent 60%)`,
                  }}
                />

                {/* Quote mark */}
                <div
                  className="mb-4 text-4xl font-serif leading-none select-none"
                  style={{ color: accent, opacity: 0.6 }}
                  aria-hidden
                >
                  &ldquo;
                </div>

                <p className={`mb-6 flex-1 text-sm leading-relaxed ${mutedColor}`}>
                  {t.quote}
                </p>

                <footer className="flex items-center gap-3">
                  {/* Avatar */}
                  <div
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white"
                    style={{
                      background: `linear-gradient(135deg, ${accent}, ${accent}80)`,
                    }}
                    aria-hidden
                  >
                    {t.role.slice(0, 1)}
                  </div>
                  <div>
                    <p className={`text-sm font-semibold ${titleColor}`}>{t.role}</p>
                    <p className={`text-xs ${mutedColor}`}>{t.context}</p>
                  </div>
                </footer>

                {/* Hover glow */}
                <div
                  className="pointer-events-none absolute -bottom-8 -right-8 h-24 w-24 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-25"
                  style={{ background: accent }}
                />
              </blockquote>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
