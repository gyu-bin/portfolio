"use client";

type Props = {
  current: number;
  total: number;
};

export function FilmProgress({ current, total }: Props) {
  return (
    <div className="fixed top-0 right-0 left-0 z-[100] flex items-center gap-1 border-b border-white/5 bg-[#0c0c0c]/90 px-4 py-3 backdrop-blur-sm">
      <div className="flex flex-1 gap-1 overflow-hidden">
        {Array.from({ length: total }).map((_, i) => (
          <span
            key={i}
            className="h-2 flex-1 max-w-3 rounded-sm transition-colors duration-500 ease-out"
            style={{
              background: i === current ? "#ef9f27" : "rgba(255,255,255,0.08)",
            }}
          />
        ))}
      </div>
      <span className="ml-4 font-mono text-xs text-white/40">
        {String(current + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
      </span>
    </div>
  );
}
