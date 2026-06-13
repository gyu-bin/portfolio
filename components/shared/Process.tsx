"use client";

import { PROCESS_STEPS } from "@/lib/content";
import { RevealOnScroll } from "./RevealOnScroll";

type Props = {
  variant?: "light" | "dark";
  accent?: string;
};

export function Process({ variant = "light", accent = "#5b4af0" }: Props) {
  const isDark = variant === "dark";
  const titleColor = isDark ? "text-white" : "text-[#1a1a1a]";
  const mutedColor = isDark ? "text-white/45" : "text-[#6b6b6b]";

  return (
    <section
      className={`relative px-5 py-16 md:px-10 md:py-[100px] ${
        isDark ? "bg-transparent" : "bg-white"
      }`}
    >
      <div className="mx-auto max-w-3xl">
        <RevealOnScroll>
          <p
            className={`mb-3 text-xs font-medium tracking-[0.2em] uppercase`}
            style={{ color: accent }}
          >
            Process
          </p>
          <h2 className={`mb-14 text-3xl font-bold md:text-4xl ${titleColor}`}>
            이렇게 진행해요
          </h2>
        </RevealOnScroll>

        <div className="relative flex flex-col gap-0">
          {PROCESS_STEPS.map((step, i) => {
            const isLast = i === PROCESS_STEPS.length - 1;
            return (
              <RevealOnScroll key={step.num} delay={i * 0.12} direction="left">
                <div className="group relative flex gap-6 md:gap-10">
                  {/* Step indicator column */}
                  <div className="flex flex-col items-center">
                    {/* Circle */}
                    <div
                      className="relative z-10 flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white shadow-lg transition-transform duration-300 group-hover:scale-110"
                      style={{
                        background: `linear-gradient(135deg, ${accent}, ${accent}aa)`,
                        boxShadow: `0 0 16px ${accent}40`,
                      }}
                    >
                      {step.num}
                    </div>
                    {/* Connector line */}
                    {!isLast && (
                      <div
                        className="mt-1 w-px flex-1 opacity-20"
                        style={{
                          minHeight: "48px",
                          background: `linear-gradient(180deg, ${accent}, transparent)`,
                        }}
                      />
                    )}
                  </div>

                  {/* Content */}
                  <div className={`pb-10 ${isLast ? "pb-0" : ""}`}>
                    <div
                      className={`rounded-xl border p-5 transition-all duration-300 group-hover:border-white/15 group-hover:bg-white/[0.04] ${
                        isDark
                          ? "border-white/[0.06] bg-transparent"
                          : "border-[#ebe9e4] bg-[#faf9f6]"
                      }`}
                    >
                      <h3 className={`mb-2 text-lg font-bold ${titleColor}`}>
                        {step.title}
                      </h3>
                      <p className={`text-sm leading-relaxed md:text-base ${mutedColor}`}>
                        {step.desc}
                      </p>
                    </div>
                  </div>
                </div>
              </RevealOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
