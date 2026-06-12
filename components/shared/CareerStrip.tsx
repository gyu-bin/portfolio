"use client";

import { PROFILE } from "@/lib/content";
import { getInquiryMailto } from "@/lib/inquiry";
import { RevealOnScroll } from "./RevealOnScroll";

type Props = {
  variant?: "light" | "dark";
  accent?: string;
  id?: string;
};

export function CareerStrip({
  variant = "light",
  accent = "#5b4af0",
  id = "about",
}: Props) {
  const isDark = variant === "dark";
  const titleColor = isDark ? "text-white" : "text-[#1a1a1a]";
  const mutedColor = isDark ? "text-white/45" : "text-[#6b6b6b]";
  const cardBg = isDark
    ? "border-white/10 bg-white/[0.03]"
    : "border-[#ebe9e4] bg-[#faf9f6]";
  const lineColor = isDark ? "bg-white/10" : "bg-[#ebe9e4]";
  const dotRing = isDark ? "border-[#0a0a0c]" : "border-[#faf9f6]";

  const initials = PROFILE.name.slice(0, 1);

  return (
    <section
      id={id}
      className={`px-5 py-14 md:px-10 md:py-20 ${isDark ? "" : "bg-white"}`}
    >
      <div className="mx-auto max-w-5xl">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,300px),1fr] lg:items-start lg:gap-14">
          <RevealOnScroll>
            <p className={`mb-3 text-xs font-medium tracking-[0.2em] uppercase ${mutedColor}`}>
              About
            </p>

            <div className="mb-5 flex items-center gap-4">
              <div
                className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl text-xl font-semibold text-white"
                style={{ background: `linear-gradient(135deg, ${accent}, ${accent}99)` }}
                aria-hidden
              >
                {initials}
              </div>
              <div>
                <h2 className={`text-2xl font-semibold md:text-3xl ${titleColor}`}>
                  {PROFILE.name}
                </h2>
                <p className={`text-sm ${mutedColor}`}>{PROFILE.nameEn}</p>
              </div>
            </div>

            <p className={`mb-2 text-sm font-medium ${titleColor}`}>{PROFILE.role}</p>
            <p className={`mb-4 text-sm ${mutedColor}`}>{PROFILE.location}</p>

            <span
              className={`mb-5 inline-flex rounded-full border px-3 py-1 text-xs ${
                isDark
                  ? "border-[#5b4af0]/30 bg-[#5b4af0]/10 text-[#a89fff]"
                  : "border-[#5b4af0]/20 bg-[#5b4af0]/5 text-[#5b4af0]"
              }`}
            >
              {PROFILE.availability}
            </span>

            <p className={`mb-4 text-sm leading-relaxed ${mutedColor}`}>{PROFILE.bio}</p>
            <p
              className={`mb-6 border-l-2 pl-4 text-sm leading-relaxed italic ${
                isDark ? "border-[#5b4af0]/40 text-white/55" : "border-[#5b4af0]/30 text-[#6b6b6b]"
              }`}
            >
              {PROFILE.philosophy}
            </p>

            <a
              href={getInquiryMailto()}
              className="inline-flex min-h-[44px] items-center rounded-full px-5 py-2.5 text-sm font-medium text-white transition-transform hover:scale-[1.02]"
              style={{ background: accent }}
            >
              함께 만들기 →
            </a>
          </RevealOnScroll>

          <RevealOnScroll delay={0.08}>
            <div className={`rounded-2xl border p-5 md:p-6 ${cardBg}`}>
              <p className={`mb-4 text-xs font-semibold tracking-wide uppercase ${mutedColor}`}>
                Career
              </p>
              <ol className="relative">
                <span
                  className={`absolute top-3 bottom-3 left-[6px] w-px ${lineColor}`}
                  aria-hidden
                />
                {PROFILE.career.map((item, i) => {
                  const isLast = i === PROFILE.career.length - 1;
                  return (
                    <li
                      key={item.year}
                      className="relative flex items-start gap-4 py-3 first:pt-0 last:pb-0"
                    >
                      <span
                        className={`relative z-10 mt-1 h-3 w-3 shrink-0 rounded-full border-2 ${dotRing}`}
                        style={{
                          background: isLast ? accent : isDark ? "#141414" : "#fff",
                          borderColor: isLast
                            ? accent
                            : isDark
                              ? "rgba(255,255,255,0.25)"
                              : "#d0d0d0",
                        }}
                        aria-hidden
                      />
                      <div className="flex min-w-0 flex-1 flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-5">
                        <time
                          dateTime={item.year}
                          className="shrink-0 whitespace-nowrap text-sm font-semibold tabular-nums tracking-tight"
                          style={{ color: accent }}
                        >
                          {item.year}
                        </time>
                        <span className={`text-sm leading-snug ${mutedColor}`}>
                          {item.desc}
                        </span>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </div>
          </RevealOnScroll>
        </div>
      </div>
    </section>
  );
}
