"use client";

import { useState } from "react";
import { LoadingDots, StreamingText } from "@/components/ui/StreamingText";
import { RevealOnScroll } from "@/components/shared/RevealOnScroll";

const FEATURES = [
  "홈페이지",
  "모바일 웹",
  "모바일 앱",
  "AI 챗봇",
  "예약/결제",
  "관리자 대시보드",
];

export function ProposalSection({ accent }: { accent: string }) {
  const [name, setName] = useState("");
  const [business, setBusiness] = useState("");
  const [features, setFeatures] = useState<string[]>([]);
  const [budget, setBudget] = useState(150);
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const toggleFeature = (f: string) => {
    setFeatures((prev) =>
      prev.includes(f) ? prev.filter((x) => x !== f) : [...prev, f]
    );
  };

  const generate = async () => {
    if (!business.trim() || loading) return;
    setLoading(true);
    setError("");
    setResult("");

    try {
      const res = await fetch("/api/proposal", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, business, features, budget }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error ?? "생성 실패");
      }

      const reader = res.body?.getReader();
      const decoder = new TextDecoder();
      let acc = "";
      if (reader) {
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          acc += decoder.decode(value, { stream: true });
          setResult(acc);
        }
      }
    } catch (e) {
      setError(e instanceof Error ? e.message : "오류 발생");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="px-5 py-16 md:px-10 md:py-[120px]">
      <RevealOnScroll>
        <p className="mb-2 text-sm text-white/40 uppercase">Proposal</p>
        <h2 className="mb-10 text-3xl font-semibold text-white">맞춤 제안서 받기</h2>
      </RevealOnScroll>

      <div className="grid gap-8 lg:grid-cols-2">
        <div className="space-y-4 rounded-2xl border border-white/[0.08] bg-white/[0.03] p-6">
          <input
            type="text"
            placeholder="이름"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-[10px] border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/30 focus:outline-none min-h-[48px]"
          />
          <input
            type="text"
            placeholder="업종 (예: 강남 헬스장)"
            value={business}
            onChange={(e) => setBusiness(e.target.value)}
            className="w-full rounded-[10px] border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/30 focus:outline-none min-h-[48px]"
          />
          <div className="flex flex-wrap gap-2">
            {FEATURES.map((f) => (
              <button
                key={f}
                onClick={() => toggleFeature(f)}
                className={`rounded-full border px-3 py-1.5 text-sm transition-colors min-h-[36px] ${
                  features.includes(f)
                    ? "text-white"
                    : "border-white/15 text-white/40"
                }`}
                style={
                  features.includes(f)
                    ? { borderColor: accent, background: `${accent}20` }
                    : undefined
                }
              >
                {f}
              </button>
            ))}
          </div>
          <div>
            <label className="mb-2 block text-sm text-white/40">
              예산: {budget}만원
            </label>
            <input
              type="range"
              min={50}
              max={500}
              step={10}
              value={budget}
              onChange={(e) => setBudget(Number(e.target.value))}
              className="w-full"
            />
          </div>
          <button
            onClick={generate}
            disabled={loading || !business.trim()}
            className="w-full rounded-full py-3 text-sm font-medium text-white disabled:opacity-40 min-h-[48px]"
            style={{ background: accent }}
          >
            {loading ? "생성 중..." : "제안서 받기"}
          </button>
        </div>

        <div className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-6 min-h-[300px]">
          {loading && !result && <LoadingDots color={accent} />}
          {error && <p className="text-sm text-red-400">{error}</p>}
          {result && (
            <StreamingText text={result} isStreaming={loading} className="text-white/80" />
          )}
          {!loading && !result && !error && (
            <p className="text-white/25">입력 후 제안서를 생성해보세요</p>
          )}
        </div>
      </div>
    </section>
  );
}
