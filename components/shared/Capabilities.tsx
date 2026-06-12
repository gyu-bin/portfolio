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
  const bg = isDark ? "bg-white/[0.02]" : "bg-[#faf9f6]";

  return (
    <section className={`border-y ${isDark ? "border-white/10" : "border-[#ebe9e4]"} ${bg} px-5 py-14 md:px-10 md:py-20`}>
      <RevealOnScroll>
        <h2 className={`mb-10 text-center text-2xl font-semibold md:text-3xl ${titleColor}`}>
          왜 다양하게 맡길 수 있나요
        </h2>
      </RevealOnScroll>
      <div className="mx-auto grid max-w-4xl gap-4 sm:grid-cols-2 md:grid-cols-4">
        {CAPABILITIES.map((cap, i) => (
          <RevealOnScroll key={cap.title} delay={i * 0.06}>
            <div
              className={`rounded-2xl border p-5 text-center ${
                isDark ? "border-white/10 bg-white/[0.03]" : "border-[#ebe9e4] bg-white"
              }`}
            >
              <span className="mb-3 block text-2xl">{cap.icon}</span>
              <h3 className={`mb-1 text-sm font-semibold ${titleColor}`}>{cap.title}</h3>
              <p className={`text-xs leading-relaxed ${mutedColor}`}>{cap.desc}</p>
            </div>
          </RevealOnScroll>
        ))}
      </div>
    </section>
  );
}
