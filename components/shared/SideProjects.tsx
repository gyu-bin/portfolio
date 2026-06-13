"use client";

import { SIDE_PROJECTS } from "@/lib/content";
import { RevealOnScroll } from "./RevealOnScroll";

type Props = {
  variant?: "light" | "dark";
  accent?: string;
  id?: string;
};

export function SideProjects({
  variant = "dark",
  accent = "#5b4af0",
  id = "side-projects",
}: Props) {
  const isDark = variant === "dark";
  const titleColor = isDark ? "text-white" : "text-[#1a1a1a]";
  const mutedColor = isDark ? "text-white/40" : "text-[#6b6b6b]";

  return (
    <section
      id={id}
      className={`px-5 py-14 md:px-10 md:py-20 ${
        isDark
          ? "border-t border-white/[0.06]"
          : "border-t border-[#ebe9e4] bg-[#faf9f6]"
      }`}
    >
      <div className="mx-auto max-w-5xl">
        <RevealOnScroll>
          <p
            className={`mb-2 text-xs font-medium tracking-[0.2em] uppercase`}
            style={{ color: accent }}
          >
            Side Projects
          </p>
          <h2 className={`mb-2 text-xl font-bold md:text-2xl ${titleColor}`}>
            이런 것도 만들어봤어요
          </h2>
          <p className={`mb-10 max-w-lg text-sm leading-relaxed ${mutedColor}`}>
            의뢰 작업 말고, 아이디어 나면 혼자 뚝딱 만드는 편이에요. 클릭하면 바로 체험할 수 있어요.
          </p>
        </RevealOnScroll>

        <div className="grid gap-4 sm:grid-cols-2">
          {SIDE_PROJECTS.map((project, i) => (
            <RevealOnScroll key={project.id} delay={i * 0.05}>
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border p-5 transition-all duration-300 hover:-translate-y-1 ${
                  isDark
                    ? "border-white/[0.08] bg-white/[0.025] hover:border-white/15 hover:bg-white/[0.04] hover:shadow-[0_12px_40px_rgba(0,0,0,0.3)]"
                    : "border-[#ebe9e4] bg-white hover:border-[#d8d6d1] hover:shadow-lg"
                }`}
                data-cursor-hover
              >
                {/* Top color accent bar */}
                <div
                  className="absolute top-0 left-0 right-0 h-[2px] rounded-t-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{
                    background: `linear-gradient(90deg, ${project.color}, transparent 70%)`,
                  }}
                />

                <div className="mb-4 flex items-center justify-between gap-3">
                  {/* Color pill badge */}
                  <span
                    className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide"
                    style={{
                      background: `${project.color}20`,
                      color: project.color,
                    }}
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ background: project.color }}
                    />
                    Side Project
                  </span>
                  <span
                    className="text-xs opacity-50 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-1"
                    style={{ color: accent }}
                  >
                    열기 →
                  </span>
                </div>

                <h3 className={`mb-1.5 text-base font-bold ${titleColor}`}>
                  {project.title}
                </h3>
                <p className={`mb-4 flex-1 text-sm leading-relaxed ${mutedColor}`}>
                  {project.hook}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`rounded-md px-2 py-0.5 text-[11px] ${
                        isDark
                          ? "bg-white/[0.05] text-white/40"
                          : "bg-[#faf9f6] text-[#8a8a8a]"
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Hover glow */}
                <div
                  className="pointer-events-none absolute -bottom-6 -right-6 h-24 w-24 rounded-full opacity-0 blur-2xl transition-opacity duration-500 group-hover:opacity-30"
                  style={{ background: project.color }}
                />
              </a>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
