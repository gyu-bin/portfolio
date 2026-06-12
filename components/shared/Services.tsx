"use client";

import { SERVICES } from "@/lib/content";
import { RevealOnScroll } from "./RevealOnScroll";
import { TiltCard } from "./TiltCard";

type Props = {
  variant?: "light" | "dark";
  accent?: string;
  id?: string;
};

export function Services({ variant = "light", accent = "#5b4af0", id }: Props) {
  const isDark = variant === "dark";
  const titleColor = isDark ? "text-white" : "text-[#1a1a1a]";
  const mutedColor = isDark ? "text-white/45" : "text-[#6b6b6b]";
  const bg = isDark ? "bg-transparent" : "bg-white";

  return (
    <section id={id} className={`px-5 py-16 md:px-10 md:py-[120px] ${bg}`}>
      <RevealOnScroll>
        <p className={`mb-3 text-sm font-medium tracking-wide uppercase ${mutedColor}`}>
          Services
        </p>
        <h2 className={`mb-4 text-3xl font-semibold md:text-4xl ${titleColor}`}>
          이런 걸 만들어요
        </h2>
        <p className={`mb-12 max-w-lg text-sm md:text-base ${mutedColor}`}>
          웹·AI·랜딩, 필요한 것만 골라서 의뢰하셔도 돼요. 앱은 스토어 심사 등으로
          일정이 더 걸릴 수 있어요.
        </p>
      </RevealOnScroll>

      <div className="grid gap-4 md:grid-cols-2">
        {SERVICES.map((service, i) => (
          <RevealOnScroll key={service.id} delay={i * 0.08}>
            <TiltCard enabled={!isDark}>
              <article
                className={`h-full rounded-2xl border p-6 transition-colors ${
                  isDark
                    ? "border-white/10 bg-white/[0.04] hover:border-white/20"
                    : "border-[#ebe9e4] bg-[#faf9f6] hover:border-[#d0d0d0]"
                }`}
              >
                <span className="text-sm font-medium" style={{ color: accent }}>
                  0{i + 1}
                </span>
                <h3 className={`mt-2 mb-2 text-lg font-semibold ${titleColor}`}>
                  {service.title}
                </h3>
                <p className={`mb-3 text-sm leading-relaxed ${mutedColor}`}>
                  {service.desc}
                </p>
                <p className={`text-xs ${isDark ? "text-white/25" : "text-[#a0a0a0]"}`}>
                  {service.stack}
                </p>
              </article>
            </TiltCard>
          </RevealOnScroll>
        ))}
      </div>
    </section>
  );
}
