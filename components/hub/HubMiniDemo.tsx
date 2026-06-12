"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { LoadingDots } from "@/components/ui/StreamingText";
import { hasAnyCopy, parseCopy } from "@/lib/parseCopy";
import { DEFAULT_VIBE, getVibeById, type VibeId } from "@/lib/vibeStyles";
import { LandingPreview } from "@/components/intelligent/LandingPreview";

const PRESETS = ["동네 카페", "필라테스 스튜디오", "일본어 과외"] as const;
const HUB_VIBES: VibeId[] = ["minimal", "premium", "friendly"];

const accent = "#5b4af0";

export function HubMiniDemo() {
  const [business, setBusiness] = useState("");
  const [vibe, setVibe] = useState<VibeId>(DEFAULT_VIBE);
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const parsed = useMemo(() => parseCopy(result), [result]);
  const showPreview = loading || hasAnyCopy(parsed);

  const generate = async (input?: string, vibeOverride?: VibeId) => {
    const text = (input ?? business).trim();
    if (!text || loading) return;
    const activeVibe = vibeOverride ?? vibe;
    setBusiness(text);
    setLoading(true);
    setError("");
    setResult("");

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ business: text, vibe: activeVibe }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error ?? "생성에 실패했어요.");
      }

      const reader = res.body?.getReader();
      const decoder = new TextDecoder();
      if (!reader) throw new Error("스트림을 읽을 수 없어요.");

      let acc = "";
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        acc += decoder.decode(value, { stream: true });
        setResult(acc);
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "오류가 발생했어요.");
    } finally {
      setLoading(false);
    }
  };

  const selectVibe = (id: VibeId) => {
    setVibe(id);
    if (business.trim() && !loading) {
      generate(business, id);
    }
  };

  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-[#111114] shadow-2xl shadow-[#5b4af0]/10">
      <div className="flex items-center gap-2 border-b border-white/10 bg-white/[0.03] px-4 py-3">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        </div>
        <div className="flex-1 rounded-md bg-white/[0.05] px-3 py-1 text-center text-[10px] text-white/30">
          your-landing.com — live demo
        </div>
      </div>

      <div className="p-4 md:p-5">
        {!showPreview ? (
          <>
            <p className="mb-3 text-xs font-medium tracking-wide text-[#5b4af0] uppercase">
              Try it · 3초 체험
            </p>
            <p className="mb-4 text-sm leading-relaxed text-white/55">
              업종을 고르면 AI가 카피를 만들고 랜딩 미리보기를 보여줘요.
            </p>

            <div className="mb-4 flex flex-wrap gap-2">
              {PRESETS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => generate(preset)}
                  disabled={loading}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-white/60 transition-colors hover:border-[#5b4af0]/40 hover:text-white disabled:opacity-40"
                >
                  {preset}
                </button>
              ))}
            </div>

            <div className="mb-4 flex flex-wrap gap-2">
              {HUB_VIBES.map((id) => {
                const v = getVibeById(id);
                const active = vibe === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => selectVibe(id)}
                    disabled={loading}
                    className={`rounded-full border px-3 py-1.5 text-xs transition-all ${
                      active
                        ? "border-[#5b4af0] bg-[#5b4af0]/15 text-white"
                        : "border-white/10 text-white/45 hover:text-white/70"
                    }`}
                  >
                    {v.label}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              disabled={loading || !business.trim()}
              className="mb-3 min-h-[44px] w-full rounded-full text-sm font-medium text-white opacity-40"
              style={{ background: accent }}
            >
              위에서 업종을 골라보세요
            </button>
          </>
        ) : (
          <div className="mb-3 flex flex-wrap items-center gap-2">
            {HUB_VIBES.map((id) => {
              const v = getVibeById(id);
              const active = vibe === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => selectVibe(id)}
                  disabled={loading}
                  className={`rounded-full border px-2.5 py-1 text-[11px] transition-all ${
                    active
                      ? "border-[#5b4af0] bg-[#5b4af0]/15 text-white"
                      : "border-white/10 text-white/40 hover:text-white/65"
                  }`}
                >
                  {v.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => generate()}
              disabled={loading}
              className="ml-auto text-[11px] text-white/35 transition-colors hover:text-[#5b4af0] disabled:opacity-40"
            >
              {loading ? "생성 중…" : "다시 만들기"}
            </button>
          </div>
        )}

        <div className="min-h-[20px]">
          {loading && !result && <LoadingDots color={accent} />}
          {error && <p className="text-xs text-red-400">{error}</p>}
        </div>

        {showPreview && (
          <div className="relative mt-1 max-h-[min(520px,70vh)] overflow-y-auto overflow-x-hidden rounded-xl border border-white/10 bg-[#0a0a0c]/50 [scrollbar-width:thin] [scrollbar-color:rgba(255,255,255,0.15)_transparent]">
            <LandingPreview
              embed
              business={business.trim() || "your-site.com"}
              copy={parsed}
              vibe={vibe}
              isStreaming={loading}
            />
          </div>
        )}

        <Link
          href="/style/intelligent#ai-demo"
          className="mt-4 inline-flex text-xs text-white/40 transition-colors hover:text-[#5b4af0]"
        >
          6가지 느낌 · 전체 화면 체험 →
        </Link>
      </div>
    </div>
  );
}
