"use client";

import Link from "next/link";
import { STYLE_ROUTES, type StyleTheme } from "@/lib/content";
import { getInquiryMailto, STYLE_LABELS } from "@/lib/inquiry";

type Props = {
  current: StyleTheme;
  accent?: string;
  variant?: "light" | "dark";
};

export function StyleHeader({ current, accent = "#5b4af0", variant = "dark" }: Props) {
  const textMain = variant === "light" ? "text-[#1a1a1a]" : "text-white";
  const bg = variant === "light" ? "bg-white/80" : "bg-black/40";

  return (
    <nav
      className={`fixed top-0 right-0 left-0 z-50 flex items-center justify-between px-5 py-4 backdrop-blur-md md:px-10 ${bg}`}
    >
      <Link
        href="/"
        className={`text-sm transition-opacity hover:opacity-70 ${textMain}`}
      >
        ← 다른 스타일 보기
      </Link>
      <a
        href={
          current !== "hub"
            ? getInquiryMailto({ style: STYLE_LABELS[current] })
            : getInquiryMailto()
        }
        className="flex min-h-[44px] items-center rounded-full px-5 py-2.5 text-sm font-medium text-white transition-transform hover:scale-[1.02]"
        style={{ background: accent }}
      >
        의뢰하기
      </a>
    </nav>
  );
}

export function StyleFooter({ current, variant = "dark" }: Omit<Props, "accent">) {
  const textMuted = variant === "light" ? "text-[#6b6b6b]" : "text-white/40";
  const border = variant === "light" ? "border-[#ebe9e4]" : "border-white/10";

  return (
    <div className={`border-t px-5 py-10 md:px-10 ${border}`}>
      <p className={`mb-4 text-sm ${textMuted}`}>다른 스타일도 보기</p>
      <div className="flex flex-wrap gap-3">
        {STYLE_ROUTES.map((style) => (
          <Link
            key={style.id}
            href={style.href}
            className={`flex min-h-[44px] items-center rounded-full border px-4 py-2 text-sm transition-all ${
              current === style.id ? "font-medium" : "opacity-60 hover:opacity-100"
            }`}
            style={
              current === style.id
                ? { borderColor: style.color, color: style.color }
                : variant === "light"
                  ? { borderColor: "#ebe9e4", color: "#6b6b6b" }
                  : { borderColor: "rgba(255,255,255,0.15)", color: "rgba(255,255,255,0.6)" }
            }
          >
            {style.num} {style.title}
          </Link>
        ))}
      </div>
    </div>
  );
}

/** @deprecated Use StyleHeader + StyleFooter */
export function StyleNav(props: Props) {
  return (
    <>
      <StyleHeader {...props} />
      <div className="h-16" />
    </>
  );
}
