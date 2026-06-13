"use client";

import type { StyleTheme } from "@/lib/content";
import { getInquiryMailto, STYLE_LABELS } from "@/lib/inquiry";
import { motion, useReducedMotion } from "framer-motion";
import { RevealOnScroll } from "./RevealOnScroll";

type Props = {
  variant?: "light" | "dark";
  accent?: string;
  showCounter?: boolean;
  style?: StyleTheme;
};

export function Contact({
  variant = "dark",
  accent = "#5b4af0",
  showCounter = false,
  style,
}: Props) {
  const mailto =
    style && style !== "hub"
      ? getInquiryMailto({ style: STYLE_LABELS[style] })
      : getInquiryMailto();
  const reduced = useReducedMotion();
  const isDark = variant === "dark";

  return (
    <section
      className={`relative overflow-hidden px-5 py-24 text-center md:px-10 md:py-[140px] ${
        isDark ? "bg-[#080810] text-white" : "bg-[#faf9f6] text-[#1a1a1a]"
      }`}
    >
      {/* Ambient background orbs */}
      <div
        className="pointer-events-none absolute top-[-80px] left-1/2 -translate-x-1/2 h-[400px] w-[700px] rounded-full opacity-20 blur-[100px]"
        style={{ background: `radial-gradient(ellipse, ${accent}, transparent 70%)` }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute bottom-[-60px] left-1/4 h-[300px] w-[300px] rounded-full opacity-15 blur-[80px]"
        style={{ background: `rgba(139, 92, 246, 0.8)` }}
        aria-hidden
      />
      <div
        className="pointer-events-none absolute bottom-[-40px] right-1/4 h-[250px] w-[250px] rounded-full opacity-10 blur-[80px]"
        style={{ background: `${accent}` }}
        aria-hidden
      />

      {/* Grid overlay */}
      {isDark && (
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)`,
            backgroundSize: "48px 48px",
          }}
          aria-hidden
        />
      )}

      <RevealOnScroll>
        {/* Eyebrow */}
        <p
          className="mb-6 text-xs font-medium tracking-[0.25em] uppercase"
          style={{ color: accent }}
        >
          Let&apos;s Build Together
        </p>

        <h2 className="mb-6 text-4xl font-bold leading-[1.06] tracking-tight md:text-6xl lg:text-7xl">
          만들고 싶은 게
          <br />
          <span className="text-gradient-purple">있으세요?</span>
        </h2>

        <p
          className={`mb-10 text-base md:text-lg ${
            isDark ? "text-white/50" : "text-[#6b6b6b]"
          }`}
        >
          웹이든 AI든.
          <br />
          <span className="relative inline-block">
            <motion.span
              className="relative z-10"
              initial={reduced ? {} : { opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
            >
              같이
            </motion.span>
            {!reduced && (
              <motion.span
                className="absolute bottom-0 left-0 h-[3px] rounded-full"
                style={{ background: accent }}
                initial={{ width: 0 }}
                whileInView={{ width: "100%" }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
              />
            )}
            {" "}만들어요.
          </span>
        </p>

        {showCounter && (
          <p
            className={`mb-6 text-sm ${
              isDark ? "text-white/30" : "text-[#a0a0a0]"
            }`}
          >
            오늘 이 페이지를 방문한 분들이 AI를 직접 체험하고 있어요
          </p>
        )}

        {/* CTA Button */}
        <a
          href={mailto}
          className="shimmer-btn inline-flex min-h-[56px] items-center justify-center rounded-full px-10 py-4 text-base font-semibold text-white transition-all hover:scale-[1.04] hover:shadow-[0_0_48px_rgba(91,74,240,0.55)]"
          style={{
            background:
              "linear-gradient(90deg, #4a39d9, #5b4af0, #7c6af5, #5b4af0, #4a39d9)",
            backgroundSize: "200% auto",
            boxShadow: "0 0 28px rgba(91,74,240,0.35)",
          }}
          data-cursor-hover
        >
          의뢰 메일 보내기 →
        </a>

        <p
          className={`mt-5 text-sm ${
            isDark ? "text-white/30" : "text-[#a0a0a0]"
          }`}
        >
          가이드 양식이 채워진 메일이 열려요. 보통 24시간 안에 답장해요.
        </p>
      </RevealOnScroll>
    </section>
  );
}
