"use client";

import { PROFILE } from "@/lib/content";
import { getInquiryMailto } from "@/lib/inquiry";
import { useEffect, useState } from "react";

const LINKS = [
  { href: "#demo", label: "체험" },
  { href: "#styles", label: "스타일" },
  { href: "#range", label: "범위" },
  { href: "#works", label: "작업" },
  { href: "#about", label: "소개" },
] as const;

export function HubNav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 border-b transition-all duration-500 ${
        scrolled
          ? "border-white/[0.08] bg-[#0a0a0c]/90 backdrop-blur-2xl shadow-[0_1px_0_0_rgba(255,255,255,0.04)]"
          : "border-transparent bg-transparent backdrop-blur-0"
      }`}
    >
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 md:px-10">
        {/* Logo */}
        <a href="#" className="group flex shrink-0 items-center gap-2.5">
          <span
            className="flex h-7 w-7 items-center justify-center rounded-lg text-xs font-bold text-white shadow-lg"
            style={{
              background: "linear-gradient(135deg, #5b4af0, #8b5cf6)",
              boxShadow: "0 0 12px rgba(91,74,240,0.5)",
            }}
          >
            문
          </span>
          <span className="font-semibold text-white group-hover:text-white/90 transition-colors">
            {PROFILE.name}
          </span>
          <span className="hidden text-xs font-normal text-white/30 sm:inline">
            {PROFILE.role}
          </span>
        </a>

        {/* Nav links */}
        <nav className="hidden items-center gap-6 md:flex">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="group relative text-sm text-white/45 transition-colors hover:text-white"
            >
              {link.label}
              <span className="absolute -bottom-0.5 left-0 h-px w-0 rounded-full bg-[#5b4af0] transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* CTA */}
        <a
          href={getInquiryMailto()}
          className="shimmer-btn inline-flex min-h-[40px] shrink-0 items-center rounded-full px-5 py-2 text-sm font-medium text-white transition-all hover:scale-[1.04] hover:shadow-[0_0_20px_rgba(91,74,240,0.5)]"
          style={{
            background:
              "linear-gradient(90deg, #5b4af0, #7c6af5, #5b4af0)",
            backgroundSize: "200% auto",
          }}
          data-cursor-hover
        >
          의뢰하기
        </a>
      </div>
    </header>
  );
}
