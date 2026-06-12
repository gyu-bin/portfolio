"use client";

import { useState } from "react";
import Link from "next/link";
import { CASE_STUDIES } from "@/lib/content";
import { RevealOnScroll } from "./RevealOnScroll";

type Props = {
  variant?: "light" | "dark";
  accent?: string;
  id?: string;
};

const STEPS = [
  { key: "discovery" as const, label: "왜", num: "01" },
  { key: "solution" as const, label: "뭘 했는지", num: "02" },
  { key: "impact" as const, label: "결과", num: "03" },
];

export function CaseStudies({
  variant = "dark",
  accent = "#5b4af0",
  id = "works",
}: Props) {
  const [activeId, setActiveId] = useState(CASE_STUDIES[0]?.id ?? "");
  const active = CASE_STUDIES.find((c) => c.id === activeId) ?? CASE_STUDIES[0];
  const isDark = variant === "dark";
  const titleColor = isDark ? "text-white" : "text-[#1a1a1a]";
  const mutedColor = isDark ? "text-white/45" : "text-[#6b6b6b]";
  const cardBg = isDark
    ? "border-white/10 bg-white/[0.03]"
    : "border-[#ebe9e4] bg-white";
  const tabInactive = isDark
    ? "border-white/10 text-white/40 hover:text-white/70"
    : "border-[#ebe9e4] text-[#a0a0a0] hover:text-[#6b6b6b]";

  if (!active) return null;

  return (
    <section id={id} className={`px-5 py-16 md:px-10 md:py-24 ${isDark ? "" : "bg-white"}`}>
      <div className="mx-auto max-w-5xl">
        <RevealOnScroll>
          <p className={`mb-3 text-xs font-medium tracking-[0.2em] uppercase ${mutedColor}`}>
            Case Studies
          </p>
          <h2 className={`mb-4 text-3xl font-semibold md:text-4xl ${titleColor}`}>
            작업 사례
          </h2>
          <p className={`mb-10 max-w-xl text-sm leading-relaxed md:text-base ${mutedColor}`}>
            각 프로젝트마다{" "}
            <strong className={`font-medium ${isDark ? "text-white/70" : "text-[#1a1a1a]"}`}>
              왜 만들었는지 → 뭘 했는지 → 결과
            </strong>{" "}
            순으로 정리했어요. 시온처럼 스토어에 올린 앱도 있고, 이 사이트처럼 웹·데모도 있어요.
          </p>
        </RevealOnScroll>

        <div className="mb-6 flex flex-wrap gap-2">
          {CASE_STUDIES.map((study) => {
            const selected = study.id === activeId;
            return (
              <button
                key={study.id}
                type="button"
                onClick={() => setActiveId(study.id)}
                className={`rounded-full border px-4 py-2 text-sm transition-all ${
                  selected
                    ? "font-medium text-white"
                    : tabInactive
                }`}
                style={
                  selected
                    ? { background: study.color, borderColor: study.color }
                    : undefined
                }
              >
                {study.title}
              </button>
            );
          })}
        </div>

        <RevealOnScroll delay={0.05}>
          <article className={`overflow-hidden rounded-2xl border ${cardBg}`}>
            <div
              className="h-1.5 w-full"
              style={{ background: `linear-gradient(90deg, ${active.color}, transparent)` }}
            />

            <div className="grid gap-8 p-6 md:grid-cols-[1fr,1.2fr] md:p-8">
              <div>
                <div className="mb-4 flex flex-wrap items-center gap-2">
                  <span
                    className="rounded-full px-3 py-1 text-xs font-medium text-white"
                    style={{ background: active.color }}
                  >
                    {active.status === "live" ? "배포됨" : "진행중"}
                  </span>
                  <span className={`text-xs ${mutedColor}`}>{active.period}</span>
                </div>

                <h3 className={`mb-1 text-2xl font-semibold ${titleColor}`}>
                  {active.title}
                </h3>
                <p className={`mb-4 text-sm ${mutedColor}`}>{active.subtitle}</p>
                <p className={`mb-4 text-xs ${mutedColor}`}>{active.role}</p>

                <div className="mb-6 flex flex-wrap gap-2">
                  {active.stack.map((tag) => (
                    <span
                      key={tag}
                      className={`rounded-md px-2.5 py-1 text-xs ${
                        isDark ? "bg-white/5 text-white/50" : "bg-[#faf9f6] text-[#6b6b6b]"
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2">
                  {active.metrics.map((m) => (
                    <span
                      key={m}
                      className={`rounded-lg border px-3 py-2 text-xs ${
                        isDark ? "border-white/10 text-white/55" : "border-[#ebe9e4] text-[#6b6b6b]"
                      }`}
                    >
                      {m}
                    </span>
                  ))}
                </div>

                {(active.url || active.styleHref || active.appStoreUrl || active.playStoreUrl) && (
                  <div className="mt-6 flex flex-wrap gap-4">
                    {active.playStoreUrl && (
                      <a
                        href={active.playStoreUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-medium transition-opacity hover:opacity-70"
                        style={{ color: accent }}
                      >
                        Google Play →
                      </a>
                    )}
                    {active.appStoreUrl && (
                      <a
                        href={active.appStoreUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-medium transition-opacity hover:opacity-70"
                        style={{ color: accent }}
                      >
                        App Store →
                      </a>
                    )}
                    {active.url && (
                      <Link
                        href={active.url}
                        className="text-sm font-medium transition-opacity hover:opacity-70"
                        style={{ color: accent }}
                      >
                        직접 보기 →
                      </Link>
                    )}
                    {active.styleHref && active.styleHref !== active.url && (
                      <Link
                        href={active.styleHref}
                        className={`text-sm transition-opacity hover:opacity-70 ${mutedColor}`}
                      >
                        스타일 페이지 →
                      </Link>
                    )}
                  </div>
                )}
              </div>

              <div className="space-y-3">
                {STEPS.map((step) => (
                  <div
                    key={step.key}
                    className={`rounded-xl border p-4 ${
                      isDark ? "border-white/[0.08] bg-white/[0.02]" : "border-[#ebe9e4] bg-[#faf9f6]"
                    }`}
                  >
                    <div className="mb-2 flex items-center gap-2">
                      <span
                        className="text-xs font-bold tabular-nums"
                        style={{ color: active.color }}
                      >
                        {step.num}
                      </span>
                      <span className={`text-xs font-semibold tracking-wide uppercase ${titleColor}`}>
                        {step.label}
                      </span>
                    </div>
                    <p className={`text-sm leading-relaxed ${mutedColor}`}>
                      {active[step.key]}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </article>
        </RevealOnScroll>
      </div>
    </section>
  );
}
