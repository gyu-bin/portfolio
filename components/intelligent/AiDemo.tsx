"use client";

import { useMemo, useState } from "react";
import { LoadingDots } from "@/components/ui/StreamingText";
import { RevealOnScroll } from "@/components/shared/RevealOnScroll";
import { getInquiryMailto } from "@/lib/inquiry";
import { hasAnyCopy, parseCopy } from "@/lib/parseCopy";
import {
  DEFAULT_VIBE,
  getVibeById,
  VIBE_STYLES,
  type VibeId,
} from "@/lib/vibeStyles";
import { LandingPreview } from "./LandingPreview";

type Props = {
  accent?: string;
  compact?: boolean;
};

export function AiDemo({ accent = "#5b4af0", compact = false }: Props) {
  const [business, setBusiness] = useState("");
  const [vibe, setVibe] = useState<VibeId>(DEFAULT_VIBE);
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [done, setDone] = useState(false);

  const parsed = useMemo(() => parseCopy(result), [result]);
  const showPreview = loading || hasAnyCopy(parsed);
  const selectedVibe = getVibeById(vibe);

  const generate = async () => {
    if (!business.trim() || loading) return;
    setLoading(true);
    setError("");
    setResult("");
    setDone(false);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ business: business.trim(), vibe }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error ?? "생성에 실패했어요. 다시 시도해주세요.");
      }

      const reader = res.body?.getReader();
      const decoder = new TextDecoder();
      let accumulated = "";

      if (reader) {
        while (true) {
          const { done: streamDone, value } = await reader.read();
          if (streamDone) break;
          accumulated += decoder.decode(value, { stream: true });
          setResult(accumulated);
        }
      }

      setDone(true);
    } catch (e) {
      setError(e instanceof Error ? e.message : "오류가 발생했어요.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section
      className={`px-5 md:px-10 ${compact ? "py-0" : "py-10 md:py-16"}`}
      id="ai-demo"
    >
      {!compact && (
        <RevealOnScroll>
          <p className="mb-3 text-sm font-medium tracking-wide text-[#6b6b6b] uppercase">
            AI Live Demo
          </p>
          <h2 className="mb-4 text-3xl font-semibold text-[#1a1a1a] md:text-4xl">
            홈페이지 카피, 3초 만에
          </h2>
          <p className="mb-8 max-w-lg text-[#6b6b6b]">
            업종과 <strong className="font-medium text-[#1a1a1a]">원하는 느낌</strong>을 고르면
            AI가 문구를 만들고, 선택한 느낌에 맞는 랜딩페이지 레이아웃으로 미리보기해줘요.
          </p>
        </RevealOnScroll>
      )}

      <RevealOnScroll delay={0.1}>
        <div className="mx-auto max-w-2xl rounded-2xl border border-[#ebe9e4] bg-white p-6 shadow-sm md:p-8">
          <p className="mb-3 text-sm font-medium text-[#1a1a1a]">1. 업종</p>
          <input
            type="text"
            value={business}
            onChange={(e) => setBusiness(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && generate()}
            placeholder="예: 일본어 과외, 강남 헬스장, 한식 배달..."
            className="mb-6 min-h-[48px] w-full rounded-[10px] border border-[#ebe9e4] bg-[#faf9f6] px-4 text-[#1a1a1a] placeholder:text-[#a0a0a0] focus:border-[#5b4af0] focus:outline-none"
            disabled={loading}
          />

          <p className="mb-3 text-sm font-medium text-[#1a1a1a]">2. 어떤 느낌으로?</p>
          <div className="mb-6 flex flex-wrap gap-2">
            {VIBE_STYLES.map((v) => {
              const active = vibe === v.id;
              return (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => setVibe(v.id)}
                  disabled={loading}
                  className={`flex min-h-[44px] flex-col items-start rounded-xl border px-3 py-2 text-left transition-all ${
                    active
                      ? "border-[#5b4af0] bg-[#5b4af0]/5"
                      : "border-[#ebe9e4] bg-[#faf9f6] hover:border-[#d0d0d0]"
                  }`}
                >
                  <span className="flex items-center gap-1.5 text-sm font-medium text-[#1a1a1a]">
                    <span
                      className="h-2.5 w-2.5 shrink-0 rounded-full"
                      style={{ background: v.preview.accent }}
                    />
                    {v.label}
                  </span>
                  <span className="text-xs text-[#a0a0a0]">{v.desc}</span>
                </button>
              );
            })}
          </div>

          <button
            onClick={generate}
            disabled={loading || !business.trim()}
            className="min-h-[48px] w-full rounded-full px-6 py-3 text-sm font-medium text-white transition-opacity disabled:opacity-40 sm:w-auto"
            style={{ background: accent }}
          >
            {loading ? "만드는 중..." : "미리보기 만들기"}
          </button>

          <div className="mt-2 min-h-[32px]">
            {loading && !result && <LoadingDots color={accent} />}
            {error && (
              <div className="text-sm text-red-500">
                {error}
                <button
                  onClick={generate}
                  className="ml-3 underline"
                  style={{ color: accent }}
                >
                  다시 시도
                </button>
              </div>
            )}
          </div>

          {(business.trim() || showPreview) && (
            <LandingPreview
              business={business.trim() || "your-site.com"}
              copy={parsed}
              vibe={vibe}
              isStreaming={loading}
            />
          )}

          {done && !loading && (
            <a
              href={getInquiryMailto({
                style: "AI 데모형",
                subject: `[외주 문의] ${selectedVibe.label} 느낌 홈페이지 상담`,
              })}
              className="mt-5 inline-block text-sm transition-opacity hover:opacity-70"
              style={{ color: accent }}
            >
              {selectedVibe.label} 느낌으로 사이트 만들고 싶다면 → 의뢰 메일 보내기
            </a>
          )}
        </div>
      </RevealOnScroll>
    </section>
  );
}
