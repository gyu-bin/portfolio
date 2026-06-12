"use client";

import { PROJECTS, SHOW_PROJECTS } from "@/lib/content";
import { RevealOnScroll } from "./RevealOnScroll";
import { TiltCard } from "./TiltCard";

type Props = {
  variant?: "light" | "dark";
  accent?: string;
};

export function Works({ variant = "light", accent = "#5b4af0" }: Props) {
  if (!SHOW_PROJECTS) return null;

  const isDark = variant === "dark";
  const sectionBg = isDark ? "bg-transparent" : "bg-[#faf9f6]";
  const titleColor = isDark ? "text-white" : "text-[#1a1a1a]";
  const mutedColor = isDark ? "text-white/45" : "text-[#6b6b6b]";

  return (
    <section className={`px-5 py-16 md:px-10 md:py-[120px] ${sectionBg}`}>
      <RevealOnScroll>
        <p className={`mb-3 text-sm font-medium tracking-wide uppercase ${mutedColor}`}>
          Works
        </p>
        <h2 className={`mb-12 text-3xl font-semibold md:text-4xl ${titleColor}`}>
          실제로 만든 것들
        </h2>
      </RevealOnScroll>

      <div className="grid gap-5 md:grid-cols-2">
        {PROJECTS.map((project, i) => (
          <RevealOnScroll key={project.name} delay={i * 0.1}>
            <TiltCard enabled={!isDark}>
              <article
                className={`group relative overflow-hidden rounded-2xl border p-6 transition-shadow hover:shadow-lg ${
                  isDark
                    ? "border-white/10 bg-white/[0.04]"
                    : "border-[#ebe9e4] bg-white"
                }`}
              >
                <div className="mb-4 flex items-center justify-between">
                  <h3 className={`text-xl font-semibold ${titleColor}`}>
                    {project.name}
                  </h3>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                      project.status === "live"
                        ? "text-white"
                        : isDark
                          ? "border border-white/20 text-white/50"
                          : "border border-[#ebe9e4] text-[#a0a0a0]"
                    }`}
                    style={
                      project.status === "live"
                        ? { background: accent }
                        : undefined
                    }
                  >
                    {project.status === "live" ? "배포됨" : "개발중"}
                  </span>
                </div>
                <p className={`mb-4 text-sm leading-relaxed ${mutedColor}`}>
                  {project.desc}
                </p>
                <div className="mb-5 flex flex-wrap gap-2">
                  {project.stack.map((tag) => (
                    <span
                      key={tag}
                      className={`rounded-md px-2.5 py-1 text-xs ${
                        isDark ? "bg-white/5 text-white/50" : "bg-[#faf9f6] text-[#6b6b6b]"
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                  <span className={`rounded-md px-2.5 py-1 text-xs ${mutedColor}`}>
                    {project.period}
                  </span>
                </div>
                {project.url && (
                  <a
                    href={project.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium transition-opacity hover:opacity-70"
                    style={{ color: accent }}
                    data-cursor-hover
                  >
                    실제 사이트 보기 →
                  </a>
                )}
              </article>
            </TiltCard>
          </RevealOnScroll>
        ))}
      </div>
    </section>
  );
}
