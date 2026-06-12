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
      className={`px-5 py-20 text-center md:px-10 md:py-[120px] ${
        isDark ? "bg-[#0f0f0f] text-white" : "bg-[#faf9f6] text-[#1a1a1a]"
      }`}
    >
      <RevealOnScroll>
        <h2 className="mb-4 text-4xl font-semibold leading-tight md:text-6xl">
          만들고 싶은 게
          <br />
          있으세요?
        </h2>
        <p className={`mb-10 text-base md:text-lg ${isDark ? "text-white/50" : "text-[#6b6b6b]"}`}>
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
          <p className={`mb-6 text-sm ${isDark ? "text-white/30" : "text-[#a0a0a0]"}`}>
            오늘 이 페이지를 방문한 분들이 AI를 직접 체험하고 있어요
          </p>
        )}

        <a
          href={mailto}
          className="inline-flex min-h-[48px] items-center justify-center rounded-full px-8 py-3 text-base font-medium text-white transition-transform hover:scale-[1.02]"
          style={{ background: accent }}
          data-cursor-hover
        >
          의뢰 메일 보내기 →
        </a>
        <p className={`mt-4 text-sm ${isDark ? "text-white/35" : "text-[#a0a0a0]"}`}>
          가이드 양식이 채워진 메일이 열려요. 보통 24시간 안에 답장해요.
        </p>
      </RevealOnScroll>
    </section>
  );
}
