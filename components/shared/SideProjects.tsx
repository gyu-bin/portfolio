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
  const cardBg = isDark
    ? "border-white/[0.08] bg-white/[0.02] hover:border-white/15 hover:bg-white/[0.04]"
    : "border-[#ebe9e4] bg-white hover:border-[#d8d6d1]";

  return (
    <section
      id={id}
      className={`px-5 py-12 md:px-10 md:py-16 ${isDark ? "border-t border-white/[0.06]" : "border-t border-[#ebe9e4] bg-[#faf9f6]"}`}
    >
      <div className="mx-auto max-w-5xl">
        <RevealOnScroll>
          <p className={`mb-2 text-xs font-medium tracking-[0.2em] uppercase ${mutedColor}`}>
            Side Projects
          </p>
          <h2 className={`mb-2 text-xl font-semibold md:text-2xl ${titleColor}`}>
            이런 것도 만들어봤어요
          </h2>
          <p className={`mb-8 max-w-lg text-sm leading-relaxed ${mutedColor}`}>
            의뢰 작업 말고, 아이디어 나면 혼자 뚝딱 만드는 편이에요. 클릭하면 바로 체험할 수 있어요.
          </p>
        </RevealOnScroll>

        <div className="grid gap-3 sm:grid-cols-2">
          {SIDE_PROJECTS.map((project, i) => (
            <RevealOnScroll key={project.id} delay={i * 0.05}>
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`group flex h-full flex-col rounded-xl border p-4 transition-colors ${cardBg}`}
                data-cursor-hover
              >
                <div className="mb-3 flex items-start justify-between gap-3">
                  <div
                    className="mt-0.5 h-2 w-2 shrink-0 rounded-full"
                    style={{ background: project.color }}
                    aria-hidden
                  />
                  <span
                    className="text-xs opacity-60 transition-opacity group-hover:opacity-100"
                    style={{ color: accent }}
                  >
                    열기 →
                  </span>
                </div>
                <h3 className={`mb-1 text-base font-medium ${titleColor}`}>
                  {project.title}
                </h3>
                <p className={`mb-3 flex-1 text-sm leading-relaxed ${mutedColor}`}>
                  {project.hook}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className={`rounded-md px-2 py-0.5 text-[11px] ${
                        isDark ? "bg-white/5 text-white/40" : "bg-[#faf9f6] text-[#8a8a8a]"
                      }`}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </a>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}
