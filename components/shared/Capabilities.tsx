"use client";

import { CAPABILITIES } from "@/lib/content";
import { RevealOnScroll } from "./RevealOnScroll";

type Props = {
  variant?: "light" | "dark";
  accent?: string;
};

export function Capabilities({ variant = "light", accent = "#5b4af0" }: Props) {
  const isDark = variant === "dark";
  const titleColor = isDark ? "text-white" : "text-[#1a1a1a]";
  const mutedColor = isDark ? "text-white/45" : "text-[#6b6b6b]";

  return (
    <section
      className={`relative overflow-hidden border-y ${
        isDark ? "border-white/[0.06]" : "border-[#ebe9e4]"
      } px-5 py-16 md:px-10 md:py-24`}
      style={{
        background: isDark
          ? "linear-gradient(180deg, #0c0c10 0%, #0f0f14 100%)"
          : "#faf9f6",
      }}
    >
      {/* Ambient top glow */}
      {isDark && (
        <div
          className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-64 w-[600px] opacity-20 blur-3xl"
          style={{ background: `${accent}` }}
          aria-hidden
        />
      )}

      <div className="relative mx-auto max-w-4xl">
        <RevealOnScroll>
          <p
            className="mb-2 text-center text-xs font-medium tracking-[0.2em] uppercase"
            style={{ color: accent }}
          >
            Capabilities
          </p>
          <h2 className={`mb-12 text-center text-2xl font-bold md:text-3xl ${titleColor}`}>
            왜 다양하게 맡길 수 있나요
          </h2>
        </RevealOnScroll>

        <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-4">
          {CAPABILITIES.map((cap, i) => (
            <RevealOnScroll key={cap.title} delay={i * 0.06}>
              <div
                className={`group relative overflow-hidden rounded-2xl border p-6 text-center transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl ${
                  isDark
                    ? "border-white/[0.08] bg-white/[0.025] hover:border-white/15"
                    : "border-[#ebe9e4] bg-white hover:border-[#d0d0d0] hover:shadow-lg"
                }`}
              >
                {/* Icon box */}
                <div
                  className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-xl text-2xl transition-transform duration-300 group-hover:scale-110"
                  style={{
                    background: `linear-gradient(135deg, ${accent}20, ${accent}10)`,
                    border: `1px solid ${accent}30`,
                  }}
                >
                  {cap.icon}
                </div>
                <h3 className={`mb-2 text-sm font-bold ${titleColor}`}>{cap.title}</h3>
                <p className={`text-xs leading-relaxed ${mutedColor}`}>{cap.desc}</p>

                {/* Hover glow */}
                <div
                  className="pointer-events-none absolute -bottom-6 left-1/2 -translate-x-1/2 h-20 w-20 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-40"
                  style={{ background: accent }}
                />
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
