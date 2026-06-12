"use client";

import { useLayoutEffect, useRef, useState } from "react";
import { PROFILE, SERVICES, STACK_ITEMS } from "@/lib/content";
import { getInquiryMailto } from "@/lib/inquiry";
import { StyleFooter, StyleHeader } from "@/components/shared/StyleNav";
import { FilmProgress } from "./FilmProgress";
import { BrowserMockup, MobileBrowserMockup, QuizMockup } from "./DeviceMockups";

const PANELS = 7;

function IntroPanel({ className = "" }: { className?: string }) {
  return (
    <section
      className={`relative flex min-h-[100dvh] flex-col justify-center px-6 pt-16 pb-12 md:px-16 ${className}`}
    >
      <div className="absolute top-1/2 left-4 hidden h-3/4 w-px -translate-y-1/2 bg-[#ef9f27]/30 md:left-8 md:block" />
      <div className="absolute top-1/2 right-4 hidden h-3/4 w-px -translate-y-1/2 bg-[#ef9f27]/30 md:right-8 md:block" />
      <div className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
        <div>
          <p className="mb-4 text-sm text-[#ef9f27]">{PROFILE.role}</p>
          <h1 className="text-5xl font-bold leading-[1.05] md:text-7xl">
            문규빈
            <br />
            <span className="text-[#ef9f27]">DEV.</span>
          </h1>
        </div>
        <div className="flex flex-col justify-center gap-4 border-white/10 text-sm text-white/40 md:gap-5 md:border-l md:pl-12">
          {["Mobile First", "Next.js", "AI Integration", "From Idea to Deploy"].map(
            (item) => (
              <span key={item} className="flex items-center gap-3">
                <span className="h-px w-6 bg-[#ef9f27]/50" />
                {item}
              </span>
            )
          )}
        </div>
      </div>
      <span className="absolute right-6 bottom-10 hidden animate-[film-blink_2s_ease-in-out_infinite] text-sm text-[#ef9f27] md:right-16 md:bottom-16 md:block">
        SCROLL →
      </span>
    </section>
  );
}

function MobileFallback() {
  return (
    <div className="overflow-x-hidden bg-[#0c0c0c] text-[#f0f0f0]">
      <StyleHeader current="cinematic" accent="#ef9f27" variant="dark" />
      <div className="pt-16">
        <IntroPanel />
        {SERVICES.map((s, i) => (
          <section
            key={s.id}
            className="min-h-[70vh] border-t border-white/5 px-6 py-20 md:px-16"
          >
            <p className="text-[#ef9f27]">0{i + 2}</p>
            <h2 className="mt-4 text-3xl font-bold">{s.title}</h2>
            <p className="mt-4 text-white/40">{s.desc}</p>
            <p className="mt-2 text-sm text-white/25">{s.stack}</p>
          </section>
        ))}
        <StyleFooter current="cinematic" variant="dark" />
        <section className="bg-[#ef9f27] px-6 py-20 text-black md:px-16">
          <h2 className="text-4xl font-bold">
            만들고 싶은 거
            <br />
            있으세요?
          </h2>
          <a
            href={getInquiryMailto({ style: "필름형" })}
            className="mt-8 inline-flex min-h-[48px] items-center rounded-full bg-black px-6 py-3 text-white"
          >
            의뢰 메일 보내기
          </a>
        </section>
      </div>
    </div>
  );
}

function DesktopPanels() {
  return (
    <>
      <section className="cinematic-panel relative flex h-[100dvh] w-screen shrink-0 flex-col justify-center px-16 pt-14">
        <div className="absolute top-1/2 left-8 h-3/4 w-px -translate-y-1/2 bg-[#ef9f27]/30" />
        <div className="absolute top-1/2 right-8 h-3/4 w-px -translate-y-1/2 bg-[#ef9f27]/30" />
        <div className="grid grid-cols-2 items-center gap-16">
          <div>
            <p className="mb-4 text-sm text-[#ef9f27]">{PROFILE.role}</p>
            <h1 className="text-7xl font-bold leading-[1.05]">
              문규빈
              <br />
              <span className="text-[#ef9f27]">DEV.</span>
            </h1>
          </div>
          <div className="flex flex-col justify-center gap-5 border-l border-white/10 pl-12 text-sm text-white/40">
            {["Mobile First", "Next.js", "AI Integration", "From Idea to Deploy"].map(
              (item) => (
                <span key={item} className="flex items-center gap-3">
                  <span className="h-px w-6 bg-[#ef9f27]/50" />
                  {item}
                </span>
              )
            )}
          </div>
        </div>
        <span className="absolute right-16 bottom-16 animate-[film-blink_2s_ease-in-out_infinite] text-sm text-[#ef9f27]">
          SCROLL →
        </span>
      </section>

      <section className="cinematic-panel relative flex h-[100dvh] w-screen shrink-0 items-center px-16 pt-14">
        <span className="pointer-events-none absolute top-32 left-16 text-8xl font-bold text-white/[0.03]">
          WEB
        </span>
        <div className="grid w-full grid-cols-2 items-center gap-16">
          <div>
            <p className="text-[#ef9f27]">02</p>
            <h2 className="mt-4 text-4xl font-bold">{SERVICES[0].title}</h2>
            <p className="mt-4 max-w-md leading-relaxed text-white/45">
              {SERVICES[0].desc}
            </p>
            <p className="mt-4 text-sm text-white/25">{SERVICES[0].stack}</p>
            <div className="mt-8 flex flex-wrap gap-2">
              {["스크롤 애니메이션", "3D 효과", "반응형"].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-white/10 px-3 py-1 text-xs text-white/40"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <BrowserMockup />
        </div>
      </section>

      <section className="cinematic-panel relative flex h-[100dvh] w-screen shrink-0 items-center px-16 pt-14">
        <span className="pointer-events-none absolute top-32 right-16 text-8xl font-bold text-white/[0.03]">
          MOBILE
        </span>
        <div className="grid w-full grid-cols-2 items-center gap-16">
          <div className="flex items-end justify-center gap-6">
            <MobileBrowserMockup />
            <MobileBrowserMockup />
          </div>
          <div>
            <p className="text-[#ef9f27]">03</p>
            <h2 className="mt-4 text-4xl font-bold">{SERVICES[1].title}</h2>
            <p className="mt-4 leading-relaxed text-white/45">{SERVICES[1].desc}</p>
            <p className="mt-4 text-sm text-white/25">{SERVICES[1].stack}</p>
            <ul className="mt-8 space-y-3 text-sm text-white/40">
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#ef9f27]" />
                스레드·인스타 링크 유입 최적화
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#ef9f27]" />
                터치 친화 UI · 빠른 로딩
              </li>
              <li className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#ef9f27]" />
                앱도 가능 — 심사·반려 대응으로 일정 추가 소요
              </li>
            </ul>
          </div>
        </div>
      </section>

      <section className="cinematic-panel relative flex h-[100dvh] w-screen shrink-0 items-center justify-center px-16 pt-14">
        <span className="pointer-events-none absolute top-32 left-1/2 -translate-x-1/2 text-8xl font-bold text-[#ef9f27]/10">
          AI
        </span>
        <div className="max-w-lg rounded-2xl border border-white/10 bg-white/[0.04] p-8">
          <p className="text-[#ef9f27]">04</p>
          <h2 className="mt-4 text-3xl font-bold">{SERVICES[2].title}</h2>
          <p className="mt-4 text-white/45">{SERVICES[2].desc}</p>
          <div className="mt-6 space-y-3">
            <div className="rounded-xl bg-white/[0.04] p-4">
              <p className="text-xs text-white/30">AI 응답 예시</p>
              <p className="mt-2 text-sm text-white/70">
                안녕하세요! 어떤 서비스를 만들고 싶으신가요?
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {["OpenAI", "Streaming", "챗봇", "콘텐츠 생성"].map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-[#ef9f27]/30 px-3 py-1 text-xs text-[#ef9f27]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="cinematic-panel relative flex h-[100dvh] w-screen shrink-0 items-center px-16 pt-14">
        <span className="pointer-events-none absolute top-32 right-16 text-8xl font-bold text-white/[0.03]">
          VIRAL
        </span>
        <div className="grid w-full grid-cols-2 items-center gap-16">
          <QuizMockup />
          <div>
            <p className="text-[#ef9f27]">05</p>
            <h2 className="mt-4 text-4xl font-bold">{SERVICES[3].title}</h2>
            <p className="mt-4 leading-relaxed text-white/45">{SERVICES[3].desc}</p>
            <p className="mt-4 text-sm text-white/25">{SERVICES[3].stack}</p>
          </div>
        </div>
      </section>

      <section className="cinematic-panel relative flex h-[100dvh] w-screen shrink-0 items-center px-16 pt-14">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        />
        <div className="relative grid w-full grid-cols-2 gap-16">
          <div>
            <p className="text-[#ef9f27]">06</p>
            <h2 className="mt-4 mb-8 text-3xl font-bold">경력</h2>
            <div className="space-y-3">
              {PROFILE.career.map((c) => (
                <div key={c.year} className="flex items-baseline gap-5 text-sm">
                  <span className="w-[5.5rem] shrink-0 whitespace-nowrap font-medium tabular-nums text-[#ef9f27]">
                    {c.year}
                  </span>
                  <span className="text-white/50">{c.desc}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h3 className="mb-6 text-xl font-semibold">스택</h3>
            <div className="grid grid-cols-2 gap-3">
              {STACK_ITEMS.map((item) => (
                <span
                  key={item}
                  className="rounded-lg border border-white/10 bg-white/[0.04] px-4 py-3 text-sm text-white/50"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="cinematic-panel flex h-[100dvh] w-screen shrink-0 flex-col justify-center bg-[#ef9f27] px-16 pt-14 text-black">
        <p className="mb-4 text-sm opacity-60">문규빈 · {PROFILE.location}</p>
        <h2 className="text-6xl font-bold leading-tight">
          만들고
          <br />
          싶은 거
          <br />
          있으세요?
        </h2>
        <a
          href={getInquiryMailto({ style: "필름형" })}
          className="mt-10 inline-flex min-h-[52px] w-fit items-center rounded-full bg-black px-8 py-3 font-medium text-white transition-transform hover:scale-[1.02]"
        >
          의뢰 메일 보내기
        </a>
      </section>
    </>
  );
}

export function CinematicPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [current, setCurrent] = useState(0);
  const [isMobile, setIsMobile] = useState<boolean | null>(null);

  useLayoutEffect(() => {
    setIsMobile(window.matchMedia("(max-width: 768px)").matches);
  }, []);

  useLayoutEffect(() => {
    if (isMobile !== false) return;

    let ctx: { revert: () => void } | null = null;
    let cancelled = false;

    const init = async () => {
      const gsap = (await import("gsap")).default;
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");
      gsap.registerPlugin(ScrollTrigger);

      if (cancelled || !containerRef.current || !trackRef.current) return;

      const track = trackRef.current;
      const getScrollDistance = () => track.scrollWidth - window.innerWidth;

      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;
      const panelSnap = 1 / (PANELS - 1);

      ctx = gsap.context(() => {
        gsap.to(track, {
          x: () => -getScrollDistance(),
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            pin: true,
            anticipatePin: 1,
            scrub: reducedMotion ? 0.5 : 2.2,
            ...(reducedMotion
              ? {}
              : {
                  snap: {
                    snapTo: panelSnap,
                    duration: { min: 0.35, max: 0.85 },
                    delay: 0.08,
                    ease: "power2.inOut",
                  },
                }),
            end: () => `+=${getScrollDistance()}`,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              setCurrent(Math.round(self.progress * (PANELS - 1)));
            },
          },
        });
      }, containerRef);

      ScrollTrigger.refresh();
    };

    init();

    return () => {
      cancelled = true;
      ctx?.revert();
    };
  }, [isMobile]);

  if (isMobile === null) {
    return (
      <div className="overflow-x-hidden bg-[#0c0c0c] text-[#f0f0f0]">
        <FilmProgress current={0} total={PANELS} />
        <a
          href="/"
          className="fixed top-14 left-5 z-[100] text-sm text-white/50 md:left-10"
        >
          ← 다른 스타일 보기
        </a>
        <IntroPanel />
      </div>
    );
  }

  if (isMobile) return <MobileFallback />;

  return (
    <div className="overflow-x-hidden bg-[#0c0c0c] text-[#f0f0f0]">
      <FilmProgress current={current} total={PANELS} />
      <a
        href="/"
        className="fixed top-14 left-5 z-[100] text-sm text-white/50 transition-opacity hover:text-white md:left-10"
      >
        ← 다른 스타일 보기
      </a>

      <div ref={containerRef} className="h-[100dvh] w-full overflow-hidden">
        <div
          ref={trackRef}
          className="flex h-full w-max will-change-transform"
          style={{ backfaceVisibility: "hidden" }}
        >
          <DesktopPanels />
        </div>
      </div>
    </div>
  );
}
