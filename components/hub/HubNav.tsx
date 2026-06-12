"use client";

import { PROFILE } from "@/lib/content";
import { getInquiryMailto } from "@/lib/inquiry";

const LINKS = [
  { href: "#demo", label: "체험" },
  { href: "#styles", label: "스타일" },
  { href: "#range", label: "범위" },
  { href: "#works", label: "작업" },
  { href: "#about", label: "소개" },
] as const;

export function HubNav() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.06] bg-[#0a0a0c]/80 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3 md:px-10">
        <a href="#" className="shrink-0 font-semibold text-white">
          {PROFILE.name}
          <span className="ml-2 hidden text-xs font-normal text-white/35 sm:inline">
            {PROFILE.role}
          </span>
        </a>

        <nav className="hidden items-center gap-6 md:flex">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-white/45 transition-colors hover:text-white"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href={getInquiryMailto()}
          className="inline-flex min-h-[40px] shrink-0 items-center rounded-full bg-[#5b4af0] px-4 py-2 text-sm font-medium text-white transition-transform hover:scale-[1.02]"
          data-cursor-hover
        >
          의뢰하기
        </a>
      </div>
    </header>
  );
}
