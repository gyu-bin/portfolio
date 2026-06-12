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
  const bg = isDark ? "bg-transparent" : "bg-white";

  return (
    <section className={`px-5 py-16 md:px-10 md:py-[120px] ${bg}`}>
      <RevealOnScroll>
        <p className={`mb-3 text-sm font-medium tracking-wide uppercase ${mutedColor}`}>
          Process
        </p>
        <h2 className={`mb-12 text-3xl font-semibold md:text-4xl ${titleColor}`}>
          이렇게 진행해요
        </h2>
      </RevealOnScroll>

      <div className="flex flex-col gap-8">
        {PROCESS_STEPS.map((step, i) => (
          <RevealOnScroll key={step.num} delay={i * 0.12} direction="left">
            <div className="flex gap-6 md:gap-10">
              <span
                className="text-2xl font-semibold md:text-3xl"
                style={{ color: accent }}
              >
                {step.num}
              </span>
              <div>
                <h3 className={`mb-2 text-xl font-semibold ${titleColor}`}>
                  {step.title}
                </h3>
                <p className={`max-w-lg text-sm leading-relaxed md:text-base ${mutedColor}`}>
                  {step.desc}
                </p>
              </div>
            </div>
          </RevealOnScroll>
        ))}
      </div>
    </section>
  );
}
