"use client";

import { setAccentColor } from "@/lib/theme";

type Props = {
  value: number;
  onChange: (hue: number) => void;
};

export function ColorSlider({ value, onChange }: Props) {
  return (
    <div className="fixed top-20 right-5 z-50 flex items-center gap-3 rounded-full border border-white/10 bg-black/60 px-4 py-2 backdrop-blur-md md:right-10">
      <span className="text-xs text-white/40">색상</span>
      <input
        type="range"
        min={0}
        max={360}
        value={value}
        onChange={(e) => {
          const hue = Number(e.target.value);
          onChange(hue);
          setAccentColor(hue);
        }}
        className="h-1 w-24 cursor-pointer accent-[var(--accent)]"
        aria-label="포인트 색상 변경"
      />
    </div>
  );
}
