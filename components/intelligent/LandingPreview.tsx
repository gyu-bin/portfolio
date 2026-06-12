"use client";

import type { ComponentType, ReactNode } from "react";
import { ParsedCopy } from "@/lib/parseCopy";
import { getVibeById, type VibeId } from "@/lib/vibeStyles";

type Props = {
  business: string;
  copy: ParsedCopy;
  vibe: VibeId;
  isStreaming?: boolean;
  /** 허브 미니 데모 — 여백·안내 문구 축소 */
  embed?: boolean;
};

function Placeholder({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <span className={`opacity-35 ${className}`}>{children}</span>;
}

function BrowserChrome({ url, dark }: { url: string; dark?: boolean }) {
  return (
    <div
      className={`flex items-center gap-2 border-b px-3 py-2.5 ${
        dark ? "border-white/10 bg-black/40" : "border-[#ebe9e4] bg-white"
      }`}
    >
      <div className="flex gap-1.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
      </div>
      <div
        className={`mx-2 flex flex-1 items-center justify-center rounded-md px-3 py-1 text-[10px] ${
          dark ? "bg-white/5 text-white/35" : "bg-[#f5f5f5] text-[#999]"
        }`}
      >
        {url}
      </div>
    </div>
  );
}

function Nav({
  business,
  text,
  muted,
  accent,
  dark,
}: {
  business: string;
  text: string;
  muted: string;
  accent: string;
  dark?: boolean;
}) {
  return (
    <nav className="flex items-center justify-between px-5 py-3 md:px-8">
      <span className="text-xs font-semibold tracking-tight" style={{ color: text }}>
        {business}
      </span>
      <div className="hidden gap-4 text-[10px] sm:flex" style={{ color: muted }}>
        {["서비스", "가격", "문의"].map((item) => (
          <span key={item}>{item}</span>
        ))}
      </div>
      <span
        className="rounded-full px-2.5 py-1 text-[10px] font-medium"
        style={{ background: `${accent}22`, color: accent }}
      >
        상담
      </span>
    </nav>
  );
}

function FeatureRow({
  accent,
  muted,
  dark,
}: {
  accent: string;
  muted: string;
  dark?: boolean;
}) {
  const items = ["빠른 시작", "맞춤 코스", "전문 트레이너"];
  return (
    <div className="mt-auto flex gap-2 px-5 pb-5 md:px-8 md:pb-6">
      {items.map((item) => (
        <div
          key={item}
          className={`flex-1 rounded-lg border px-2 py-2 text-center text-[9px] ${
            dark ? "border-white/10 bg-white/5" : "border-black/5 bg-black/[0.02]"
          }`}
          style={{ color: muted }}
        >
          <span
            className="mb-1 block h-1 w-4 rounded-full mx-auto"
            style={{ background: accent }}
          />
          {item}
        </div>
      ))}
    </div>
  );
}

function Headline({
  copy,
  isStreaming,
  text,
  muted,
  fontWeight,
  size = "text-2xl md:text-[1.75rem]",
  align = "text-center",
}: {
  copy: ParsedCopy;
  isStreaming?: boolean;
  text: string;
  muted: string;
  fontWeight: string;
  size?: string;
  align?: string;
}) {
  return (
    <h3 className={`leading-[1.15] tracking-tight ${size} ${fontWeight} ${align}`} style={{ color: text }}>
      {copy.headline || <Placeholder>메인 헤드라인</Placeholder>}
      {isStreaming && copy.headline && (
        <span className="ml-0.5 inline-block h-4 w-0.5 animate-pulse" style={{ background: text }} />
      )}
    </h3>
  );
}

function CtaButton({
  copy,
  accent,
  textColor,
  radius,
  className = "",
}: {
  copy: ParsedCopy;
  accent: string;
  textColor: string;
  radius: string;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center justify-center px-4 py-2 text-xs font-medium ${radius} ${className}`}
      style={{
        background: copy.cta ? accent : `${accent}40`,
        color: copy.cta ? textColor : accent,
      }}
    >
      {copy.cta || "시작하기"}
    </span>
  );
}

function MinimalLayout({ business, copy, isStreaming }: Props) {
  const t = getVibeById("minimal").preview;
  const url = `${business.replace(/\s/g, "")}.com`;

  return (
    <div className="overflow-hidden rounded-xl border border-[#ebe9e4] bg-white shadow-sm">
      <BrowserChrome url={url} />
      <div style={{ background: t.bg }}>
        <Nav business={business} text={t.text} muted={t.muted} accent={t.accent} />
        <div className="grid gap-6 px-6 pb-8 pt-4 md:grid-cols-[1.2fr_0.8fr] md:px-8 md:pb-10">
          <div className="text-left">
            <p className="mb-3 text-[10px] tracking-[0.15em] uppercase" style={{ color: t.eyebrow }}>
              Welcome
            </p>
            <Headline copy={copy} isStreaming={isStreaming} text={t.text} muted={t.muted} fontWeight={t.fontWeight} align="text-left" />
            <p className="mt-3 max-w-xs text-left text-xs leading-relaxed" style={{ color: t.muted }}>
              {copy.subheadline || <Placeholder>서브 헤드라인</Placeholder>}
            </p>
            <div className="mt-5">
              <CtaButton copy={copy} accent={t.accent} textColor="#fff" radius={t.buttonRadius} />
            </div>
          </div>
          <div className="flex items-center justify-center">
            <div className="aspect-[4/3] w-full max-w-[140px] rounded-2xl border border-[#ebe9e4] bg-white p-3 shadow-sm">
              <div className="h-full w-full rounded-xl bg-gradient-to-br from-[#f0f0f0] to-[#faf9f6]" />
            </div>
          </div>
        </div>
        <FeatureRow accent={t.accent} muted={t.muted} />
      </div>
    </div>
  );
}

function PremiumLayout({ business, copy, isStreaming }: Props) {
  const t = getVibeById("premium").preview;
  const url = `${business.replace(/\s/g, "")}.com`;

  return (
    <div className="overflow-hidden rounded-xl border border-[#2a2a2a] shadow-lg">
      <BrowserChrome url={url} dark />
      <div className="relative" style={{ background: t.bg }}>
        <div className="absolute inset-0 bg-gradient-to-br from-[#c9a96208] via-transparent to-transparent" />
        <Nav business={business} text={t.text} muted={t.muted} accent={t.accent} dark />
        <div className="relative grid min-h-[240px] md:grid-cols-2">
          <div className="flex flex-col justify-center px-6 pb-6 md:px-8">
            <div className="mb-4 h-px w-8" style={{ background: t.accent }} />
            <Headline copy={copy} isStreaming={isStreaming} text={t.text} muted={t.muted} fontWeight={t.fontWeight} align="text-left" size="text-xl md:text-2xl" />
            <p className="mt-3 text-left text-xs leading-relaxed" style={{ color: t.muted }}>
              {copy.subheadline || <Placeholder>서브 헤드라인</Placeholder>}
            </p>
            <div className="mt-5">
              <CtaButton copy={copy} accent={t.accent} textColor="#0f0f0f" radius={t.buttonRadius} />
            </div>
          </div>
          <div className="relative hidden items-end justify-center overflow-hidden md:flex">
            <div
              className="h-48 w-36 rounded-t-2xl border border-[#c9a96230]"
              style={{ background: "linear-gradient(180deg, #1a1a1a 0%, #2a2520 100%)" }}
            />
          </div>
        </div>
        <FeatureRow accent={t.accent} muted={t.muted} dark />
      </div>
    </div>
  );
}

function FriendlyLayout({ business, copy, isStreaming }: Props) {
  const t = getVibeById("friendly").preview;
  const url = `${business.replace(/\s/g, "")}.com`;

  return (
    <div className="overflow-hidden rounded-xl border border-[#f0e0d0] shadow-sm">
      <BrowserChrome url={url} />
      <div className="relative overflow-hidden" style={{ background: t.bg }}>
        <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full opacity-40" style={{ background: `${t.accent}25` }} />
        <div className="absolute -bottom-6 -left-6 h-24 w-24 rounded-full opacity-30" style={{ background: `${t.accent}15` }} />
        <Nav business={business} text={t.text} muted={t.muted} accent={t.accent} />
        <div className="relative px-6 pb-4 pt-2 text-center">
          <span className="mb-3 inline-block rounded-full px-3 py-1 text-[10px]" style={{ background: `${t.accent}18`, color: t.accent }}>
            👋 반가워요
          </span>
          <Headline copy={copy} isStreaming={isStreaming} text={t.text} muted={t.muted} fontWeight={t.fontWeight} />
          <p className="mx-auto mt-3 max-w-xs text-xs leading-relaxed" style={{ color: t.muted }}>
            {copy.subheadline || <Placeholder>서브 헤드라인</Placeholder>}
          </p>
          <div className="mt-5 flex justify-center gap-2">
            <CtaButton copy={copy} accent={t.accent} textColor="#fff" radius={t.buttonRadius} />
            <span className="inline-flex items-center rounded-full border px-4 py-2 text-xs" style={{ borderColor: `${t.accent}40`, color: t.muted }}>
              더 알아보기
            </span>
          </div>
        </div>
        <FeatureRow accent={t.accent} muted={t.muted} />
      </div>
    </div>
  );
}

function BoldLayout({ business, copy, isStreaming }: Props) {
  const t = getVibeById("bold").preview;
  const url = `${business.replace(/\s/g, "")}.com`;

  return (
    <div className="overflow-hidden rounded-xl shadow-lg">
      <BrowserChrome url={url} dark />
      <div className="relative overflow-hidden" style={{ background: t.bg }}>
        <div className="absolute -right-12 top-0 h-full w-1/3 skew-x-[-12deg] bg-white/10" />
        <Nav business={business} text={t.text} muted={t.muted} accent={t.accent} dark />
        <div className="relative px-6 pb-8 pt-2 md:px-8">
          <Headline
            copy={copy}
            isStreaming={isStreaming}
            text={t.text}
            muted={t.muted}
            fontWeight={t.fontWeight}
            align="text-left"
            size="text-3xl md:text-4xl"
          />
          <p className="mt-3 max-w-sm text-left text-sm" style={{ color: t.muted }}>
            {copy.subheadline || <Placeholder>서브 헤드라인</Placeholder>}
          </p>
          <div className="mt-6 flex items-center gap-3">
            <CtaButton copy={copy} accent={t.accent} textColor="#5b4af0" radius={t.buttonRadius} />
            <span className="text-[10px]" style={{ color: t.muted }}>
              ✓ 무료 상담
            </span>
          </div>
        </div>
        <div className="flex gap-1 px-6 pb-5 md:px-8">
          {["98%", "24h", "1:1"].map((stat, i) => (
            <div key={stat} className="flex-1 rounded-lg bg-white/10 px-2 py-2 text-center">
              <p className="text-sm font-bold text-white">{stat}</p>
              <p className="text-[8px] text-white/50">{["만족도", "응답", "맞춤"][i]}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CinematicLayout({ business, copy, isStreaming }: Props) {
  const t = getVibeById("cinematic").preview;
  const url = `${business.replace(/\s/g, "")}.com`;

  return (
    <div className="overflow-hidden rounded-xl border border-[#2a2a2a] shadow-lg">
      <BrowserChrome url={url} dark />
      <div className="relative" style={{ background: t.bg }}>
        <div className="absolute top-1/2 left-3 h-3/4 w-px -translate-y-1/2 bg-[#ef9f27]/25" />
        <div className="absolute top-1/2 right-3 h-3/4 w-px -translate-y-1/2 bg-[#ef9f27]/25" />
        <div className="absolute top-0 left-0 right-0 flex justify-center gap-1 py-1.5">
          {Array.from({ length: 12 }).map((_, i) => (
            <span key={i} className="h-1 w-1 rounded-sm bg-[#ef9f27]/20" />
          ))}
        </div>
        <Nav business={business} text={t.text} muted={t.muted} accent={t.accent} dark />
        <div className="relative flex min-h-[260px] flex-col justify-center px-8 pb-6 pt-4">
          <p className="mb-2 text-[10px] tracking-[0.2em] uppercase" style={{ color: t.eyebrow }}>
            {business}
          </p>
          <Headline
            copy={copy}
            isStreaming={isStreaming}
            text={t.text}
            muted={t.muted}
            fontWeight={t.fontWeight}
            align="text-left"
            size="text-3xl md:text-[2rem]"
          />
          <p className="mt-4 max-w-xs text-left text-xs leading-relaxed" style={{ color: t.muted }}>
            {copy.subheadline || <Placeholder>서브 헤드라인</Placeholder>}
          </p>
          <div className="mt-6">
            <CtaButton copy={copy} accent={t.accent} textColor="#0c0c0c" radius={t.buttonRadius} />
          </div>
          <span className="absolute bottom-4 right-6 animate-[film-blink_2s_ease-in-out_infinite] text-[9px] tracking-widest" style={{ color: t.eyebrow }}>
            SCROLL →
          </span>
        </div>
      </div>
    </div>
  );
}

function PlayfulLayout({ business, copy, isStreaming }: Props) {
  const t = getVibeById("playful").preview;
  const url = `${business.replace(/\s/g, "")}.com`;

  return (
    <div className="overflow-hidden rounded-xl border border-white/10 shadow-lg">
      <BrowserChrome url={url} dark />
      <div className="relative overflow-hidden" style={{ background: t.bg }}>
        {[
          { top: "12%", left: "8%", size: 6 },
          { top: "20%", right: "15%", size: 4 },
          { bottom: "30%", left: "20%", size: 5 },
        ].map((dot, i) => (
          <span
            key={i}
            className="absolute rounded-full"
            style={{
              width: dot.size,
              height: dot.size,
              background: t.accent,
              opacity: 0.5,
              top: dot.top,
              left: dot.left,
              right: dot.right,
              bottom: dot.bottom,
            }}
          />
        ))}
        <Nav business={business} text={t.text} muted={t.muted} accent={t.accent} dark />
        <div className="relative mx-5 mb-5 mt-2 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm">
          <div className="mb-2 flex gap-1">
            {["🔥", "✨", "💪"].map((e) => (
              <span key={e} className="text-sm">{e}</span>
            ))}
          </div>
          <Headline copy={copy} isStreaming={isStreaming} text={t.text} muted={t.muted} fontWeight={t.fontWeight} align="text-left" size="text-2xl" />
          <p className="mt-2 text-left text-xs" style={{ color: t.muted }}>
            {copy.subheadline || <Placeholder>서브 헤드라인</Placeholder>}
          </p>
          <div className="mt-4">
            <CtaButton copy={copy} accent={t.accent} textColor="#fff" radius={t.buttonRadius} className="rotate-[-1deg]" />
          </div>
        </div>
        <FeatureRow accent={t.accent} muted={t.muted} dark />
      </div>
    </div>
  );
}

const LAYOUTS: Record<VibeId, ComponentType<Props>> = {
  minimal: MinimalLayout,
  premium: PremiumLayout,
  friendly: FriendlyLayout,
  bold: BoldLayout,
  cinematic: CinematicLayout,
  playful: PlayfulLayout,
};

export function LandingPreview({ embed = false, ...props }: Props) {
  const Layout = LAYOUTS[props.vibe];
  const vibeLabel = getVibeById(props.vibe).label;

  return (
    <div className={embed ? "" : "mt-6"}>
      <p
        className={`mb-2 font-medium tracking-wide uppercase ${
          embed ? "text-[10px] text-white/35" : "mb-3 text-xs text-[#a0a0a0]"
        }`}
      >
        랜딩 미리보기 · {vibeLabel}
      </p>
      <Layout {...props} />
      {!embed && (
        <p className="mt-2 text-xs text-[#a0a0a0]">
          실제 제작 시 레이아웃·사진·메뉴는 업종에 맞게 더 다듬어져요. 지금은 느낌과 구성을
          보는 단계예요.
        </p>
      )}
    </div>
  );
}
