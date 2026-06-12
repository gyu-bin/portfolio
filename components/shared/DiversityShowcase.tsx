"use client";

import { useMemo, useState } from "react";
import {
  BUILD_RANGE,
  RANGE_CATEGORIES,
  type BuildRangeCategory,
  type BuildRangeItem,
} from "@/lib/content";
import { BUILD_RANGE_DETAILS } from "@/lib/buildRangeDetails";
import { RevealOnScroll } from "./RevealOnScroll";
import { RangeDetailModal } from "./RangeDetailModal";

type Props = {
  variant?: "light" | "dark";
  accent?: string;
  id?: string;
};

function RangeCard({
  item,
  isDark,
  onOpen,
}: {
  item: BuildRangeItem;
  isDark: boolean;
  onOpen: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onOpen}
      className={`group relative flex h-full min-h-[120px] w-full flex-col justify-between overflow-hidden rounded-2xl border p-4 text-left transition-all duration-300 md:p-5 ${
        isDark
          ? "border-white/[0.14] bg-[#18181f] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] hover:border-white/30 hover:bg-[#1e1e28] hover:shadow-[0_8px_32px_rgba(0,0,0,0.35)]"
          : "border-[#ebe9e4] bg-white hover:border-[#d0d0d0] hover:shadow-md"
      }`}
      data-cursor-hover
    >
      <div
        className="pointer-events-none absolute -right-6 -top-6 h-28 w-28 rounded-full opacity-[0.28] blur-2xl transition-opacity group-hover:opacity-50"
        style={{ background: item.color }}
      />

      <div>
        <span
          className="mb-2 inline-block rounded-full px-2.5 py-0.5 text-[10px] font-medium tracking-wide uppercase"
          style={{
            background: `${item.color}28`,
            color: item.color,
          }}
        >
          {item.category}
        </span>
        <h3
          className={`mb-1.5 text-sm font-semibold md:text-base ${
            isDark ? "text-white" : "text-[#1a1a1a]"
          }`}
        >
          {item.title}
        </h3>
        <p
          className={`text-xs leading-relaxed md:text-sm ${
            isDark ? "text-white/58" : "text-[#6b6b6b]"
          }`}
        >
          <span className="font-medium" style={{ color: item.color }}>
            이것까지 →{" "}
          </span>
          {item.hook}
        </p>
      </div>

      <span
        className="mt-3 inline-flex items-center gap-1 text-xs font-medium opacity-70 transition-opacity group-hover:opacity-100"
        style={{ color: item.color }}
      >
        자세히 · 필요한 준비물 →
      </span>
    </button>
  );
}

export function DiversityShowcase({
  variant = "dark",
  accent = "#5b4af0",
  id = "range",
}: Props) {
  const [filter, setFilter] = useState<BuildRangeCategory | "all">("all");
  const [selected, setSelected] = useState<BuildRangeItem | null>(null);
  const isDark = variant === "dark";
  const titleColor = isDark ? "text-white" : "text-[#1a1a1a]";
  const mutedColor = isDark ? "text-white/55" : "text-[#6b6b6b]";

  const filtered = useMemo(
    () =>
      filter === "all"
        ? BUILD_RANGE
        : BUILD_RANGE.filter((item) => item.category === filter),
    [filter]
  );

  const selectedDetail = selected ? BUILD_RANGE_DETAILS[selected.id] : null;

  return (
    <section
      id={id}
      className={`relative overflow-hidden px-5 py-16 md:px-10 md:py-24 ${
        isDark
          ? "bg-gradient-to-b from-[#14141c] via-[#101016] to-[#0a0a0c]"
          : "bg-white"
      }`}
    >
      {isDark && (
        <div
          className="pointer-events-none absolute inset-0 opacity-40"
          style={{
            background:
              "radial-gradient(ellipse 80% 50% at 50% 0%, rgba(91,74,240,0.12), transparent 70%)",
          }}
          aria-hidden
        />
      )}
      <div className="relative mx-auto max-w-6xl">
        <RevealOnScroll>
          <p
            className="mb-3 text-xs font-medium tracking-[0.2em] uppercase"
            style={{ color: accent }}
          >
            What I Build
          </p>
          <h2 className={`mb-3 text-3xl font-semibold md:text-4xl ${titleColor}`}>
            이것까지 만들어요
          </h2>
          <p className={`mb-8 max-w-2xl text-sm leading-relaxed md:text-base ${mutedColor}`}>
            카드를 누르면{" "}
            <strong className={isDark ? "font-medium text-white/70" : "font-medium text-[#1a1a1a]"}>
              필요한 준비물
            </strong>
            과{" "}
            <strong className={isDark ? "font-medium text-white/70" : "font-medium text-[#1a1a1a]"}>
              제한 사항
            </strong>
            을 알려드려요. (예: 결제 연동은 사업자등록·PG 가맹이 필요해요)
          </p>
        </RevealOnScroll>

        <RevealOnScroll delay={0.05}>
          <div className="mb-8 flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setFilter("all")}
              className={`rounded-full border px-4 py-2 text-xs font-medium transition-all ${
                filter === "all"
                  ? "border-transparent text-white"
                  : isDark
                    ? "border-white/10 text-white/40 hover:text-white/70"
                    : "border-[#ebe9e4] text-[#a0a0a0] hover:text-[#6b6b6b]"
              }`}
              style={filter === "all" ? { background: accent } : undefined}
            >
              전체 {BUILD_RANGE.length}
            </button>
            {RANGE_CATEGORIES.map((cat) => {
              const count = BUILD_RANGE.filter((b) => b.category === cat.id).length;
              const active = filter === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setFilter(cat.id)}
                  className={`rounded-full border px-4 py-2 text-xs font-medium transition-all ${
                    active
                      ? "border-transparent text-white"
                      : isDark
                        ? "border-white/10 text-white/40 hover:text-white/70"
                        : "border-[#ebe9e4] text-[#a0a0a0] hover:text-[#6b6b6b]"
                  }`}
                  style={active ? { background: cat.color } : undefined}
                >
                  {cat.label} {count}
                </button>
              );
            })}
          </div>
        </RevealOnScroll>

        <div className="grid auto-rows-fr grid-cols-1 gap-3 sm:grid-cols-2 md:grid-cols-4 md:gap-4 md:auto-rows-[minmax(120px,auto)]">
          {filtered.map((item, i) => (
            <RevealOnScroll
              key={item.id}
              delay={i * 0.03}
              className={
                item.span === "wide"
                  ? "md:col-span-2"
                  : item.span === "tall"
                    ? "md:row-span-2"
                    : undefined
              }
            >
              <RangeCard
                item={item}
                isDark={isDark}
                onOpen={() => setSelected(item)}
              />
            </RevealOnScroll>
          ))}
        </div>

        <div className="mt-10 overflow-hidden">
          <div className="flex w-max animate-[marquee-left_40s_linear_infinite] gap-3">
            {[...BUILD_RANGE, ...BUILD_RANGE].map((item, i) => (
              <span
                key={`${item.id}-${i}`}
                className={`shrink-0 rounded-full border px-4 py-2 text-xs ${
                  isDark
                    ? "border-white/[0.12] bg-[#1a1a22] text-white/50"
                    : "border-[#ebe9e4] bg-[#faf9f6] text-[#6b6b6b]"
                }`}
              >
                {item.title}
              </span>
            ))}
          </div>
        </div>
      </div>

      {selected && selectedDetail && (
        <RangeDetailModal
          item={selected}
          detail={selectedDetail}
          isDark={isDark}
          onClose={() => setSelected(null)}
        />
      )}
    </section>
  );
}
