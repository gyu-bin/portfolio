"use client";

import { useEffect } from "react";
import Link from "next/link";
import type { BuildRangeItem } from "@/lib/content";
import type { BuildRangeDetail } from "@/lib/buildRangeDetails";
import { getInquiryMailto } from "@/lib/inquiry";

type Props = {
  item: BuildRangeItem;
  detail: BuildRangeDetail;
  isDark?: boolean;
  onClose: () => void;
};

export function RangeDetailModal({ item, detail, isDark = true, onClose }: Props) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const mailto = getInquiryMailto({
    subject: `[외주 문의] ${item.title} 관련 상담`,
  });

  const panelBg = isDark ? "bg-[#141418] border-white/10" : "bg-white border-[#ebe9e4]";
  const titleColor = isDark ? "text-white" : "text-[#1a1a1a]";
  const mutedColor = isDark ? "text-white/50" : "text-[#6b6b6b]";
  const listBg = isDark ? "bg-white/[0.04]" : "bg-[#faf9f6]";

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end justify-center p-0 sm:items-center sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="range-modal-title"
    >
      <button
        type="button"
        className="absolute inset-0 bg-black/60 backdrop-blur-sm"
        aria-label="닫기"
        onClick={onClose}
      />

      <div
        className={`relative z-10 flex max-h-[90vh] w-full max-w-lg flex-col overflow-hidden rounded-t-2xl border shadow-2xl sm:rounded-2xl ${panelBg}`}
      >
        <div
          className="h-1 w-full shrink-0"
          style={{ background: `linear-gradient(90deg, ${item.color}, transparent)` }}
        />

        <div className="overflow-y-auto p-5 md:p-6">
          <div className="mb-4 flex items-start justify-between gap-4">
            <div>
              <span
                className="mb-2 inline-block rounded-full px-2.5 py-0.5 text-[10px] font-medium uppercase"
                style={{ background: `${item.color}18`, color: item.color }}
              >
                {item.category}
              </span>
              <h2 id="range-modal-title" className={`text-xl font-semibold ${titleColor}`}>
                {item.title}
              </h2>
            </div>
            <button
              type="button"
              onClick={onClose}
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full border text-lg leading-none ${
                isDark
                  ? "border-white/10 text-white/50 hover:bg-white/5"
                  : "border-[#ebe9e4] text-[#6b6b6b] hover:bg-[#faf9f6]"
              }`}
              aria-label="닫기"
            >
              ×
            </button>
          </div>

          <p className={`mb-6 text-sm leading-relaxed ${mutedColor}`}>{detail.summary}</p>

          <div className="space-y-4">
            <section className={`rounded-xl border p-4 ${listBg} ${isDark ? "border-white/8" : "border-[#ebe9e4]"}`}>
              <h3 className={`mb-2 text-xs font-semibold tracking-wide uppercase ${titleColor}`}>
                제가 해드리는 것
              </h3>
              <ul className={`space-y-1.5 text-sm ${mutedColor}`}>
                {detail.deliver.map((line) => (
                  <li key={line} className="flex gap-2">
                    <span style={{ color: item.color }}>✓</span>
                    {line}
                  </li>
                ))}
              </ul>
            </section>

            <section className={`rounded-xl border p-4 ${listBg} ${isDark ? "border-white/8" : "border-[#ebe9e4]"}`}>
              <h3 className={`mb-2 text-xs font-semibold tracking-wide uppercase ${titleColor}`}>
                이런 게 필요해요
              </h3>
              <ul className={`space-y-1.5 text-sm ${mutedColor}`}>
                {detail.require.map((line) => (
                  <li key={line} className="flex gap-2">
                    <span className="text-[#ef9f27]">·</span>
                    {line}
                  </li>
                ))}
              </ul>
            </section>

            {detail.caution && detail.caution.length > 0 && (
              <section
                className={`rounded-xl border p-4 ${
                  isDark ? "border-amber-500/20 bg-amber-500/[0.06]" : "border-amber-200 bg-amber-50"
                }`}
              >
                <h3
                  className={`mb-2 text-xs font-semibold tracking-wide uppercase ${
                    isDark ? "text-amber-200/90" : "text-amber-800"
                  }`}
                >
                  미리 알아두면 좋아요
                </h3>
                <ul
                  className={`space-y-1.5 text-sm ${
                    isDark ? "text-amber-100/70" : "text-amber-900/80"
                  }`}
                >
                  {detail.caution.map((line) => (
                    <li key={line} className="flex gap-2">
                      <span>!</span>
                      {line}
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </div>

        <div
          className={`flex shrink-0 flex-wrap gap-2 border-t p-4 ${
            isDark ? "border-white/10 bg-[#0a0a0c]/50" : "border-[#ebe9e4] bg-[#faf9f6]"
          }`}
        >
          {item.href && (
            <Link
              href={item.href}
              className="inline-flex min-h-[44px] flex-1 items-center justify-center rounded-full px-4 text-sm font-medium text-white sm:flex-none"
              style={{ background: item.color }}
              onClick={onClose}
            >
              직접 체험 →
            </Link>
          )}
          <a
            href={mailto}
            className={`inline-flex min-h-[44px] flex-1 items-center justify-center rounded-full border px-4 text-sm font-medium sm:flex-none ${
              isDark
                ? "border-white/15 text-white/80 hover:bg-white/5"
                : "border-[#ebe9e4] text-[#1a1a1a] hover:bg-white"
            }`}
          >
            이 기능으로 문의
          </a>
        </div>
      </div>
    </div>
  );
}
