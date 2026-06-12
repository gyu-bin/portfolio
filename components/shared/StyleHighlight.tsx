"use client";

import { STYLE_HIGHLIGHTS, type StyleTheme } from "@/lib/content";
import { RevealOnScroll } from "./RevealOnScroll";

type Props = {
  style: Exclude<StyleTheme, "hub">;
  variant?: "light" | "dark";
  accent?: string;
  /** 히어로 옆 등에 끼워 넣을 때 */
  embedded?: boolean;
};

export function StyleHighlight({
  style,
  variant = "light",
  accent = "#5b4af0",
  embedded = false,
}: Props) {
  const data = STYLE_HIGHLIGHTS[style];
  const isDark = variant === "dark";
  const titleColor = isDark ? "text-white" : "text-[#1a1a1a]";
  const mutedColor = isDark ? "text-white/45" : "text-[#6b6b6b]";

  const card = (
    <RevealOnScroll>
      <div
        className={`rounded-2xl border p-6 md:p-8 ${
          embedded ? "" : "mx-auto max-w-3xl"
        } ${
          isDark
            ? "border-white/10 bg-white/[0.04]"
            : "border-[#ebe9e4] bg-white shadow-sm"
        }`}
      >
          <p className="mb-2 text-xs font-medium tracking-wide uppercase" style={{ color: accent }}>
            {data.subtitle}
          </p>
          <h2 className={`mb-6 text-xl font-semibold md:text-2xl ${titleColor}`}>
            {data.title}
          </h2>
          <ul className="space-y-3">
            {data.points.map((point, i) => (
              <li key={point} className={`flex gap-3 text-sm leading-relaxed ${mutedColor}`}>
                <span
                  className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                  style={{ background: accent }}
                />
                {point}
              </li>
            ))}
          </ul>
      </div>
    </RevealOnScroll>
  );

  if (embedded) return card;

  return (
    <section className="px-5 py-14 md:px-10 md:py-20">
      {card}
    </section>
  );
}
