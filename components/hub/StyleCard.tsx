"use client";

import Link from "next/link";
import { motion } from "framer-motion";

type Style = {
  id: string;
  num: string;
  title: string;
  subtitle: string;
  href: string;
  color: string;
  desc: string;
  also?: readonly string[];
};

function CardPreview({ id, color }: { id: string; color: string }) {
  if (id === "immersive") {
    return (
      <div className="relative flex h-20 w-20 items-center justify-center">
        {/* Outer rotating ring */}
        <div
          className="absolute h-16 w-16 rounded-full border border-dashed opacity-50 animate-rotate-slow"
          style={{ borderColor: color }}
        />
        {/* Inner cube */}
        <div
          className="h-8 w-8"
          style={{
            border: `2px solid ${color}`,
            transform: "rotateX(45deg) rotateZ(45deg)",
            boxShadow: `0 0 12px ${color}50`,
          }}
        />
        {/* Center dot */}
        <div
          className="absolute h-2 w-2 rounded-full"
          style={{ background: color, boxShadow: `0 0 8px ${color}` }}
        />
      </div>
    );
  }
  if (id === "intelligent") {
    return (
      <div className="flex flex-col gap-1.5 w-20">
        {/* Fake chat bubbles */}
        <div
          className="h-2.5 rounded-full opacity-60"
          style={{ background: color, width: "75%" }}
        />
        <div
          className="h-2.5 rounded-full opacity-40 self-end"
          style={{ background: `${color}90`, width: "55%" }}
        />
        <div
          className="h-2.5 rounded-full opacity-70"
          style={{ background: color, width: "85%" }}
        />
        {/* Loading dots */}
        <div className="mt-1 flex gap-1">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className="loading-dot h-1.5 w-1.5 rounded-full"
              style={{ background: color }}
            />
          ))}
        </div>
      </div>
    );
  }
  if (id === "cinematic") {
    return (
      <div className="flex flex-col gap-1 w-20">
        {/* Film strip */}
        <div className="flex gap-0.5 mb-1">
          {Array.from({ length: 5 }).map((_, i) => (
            <span
              key={i}
              className="h-1.5 w-1.5 rounded-[2px]"
              style={{ background: i === 2 ? color : `${color}30` }}
            />
          ))}
        </div>
        {/* Scene bars */}
        {[90, 60, 75].map((w, i) => (
          <div
            key={i}
            className="h-2 rounded-sm"
            style={{
              width: `${w}%`,
              background:
                i === 1
                  ? `linear-gradient(90deg, ${color}, ${color}60)`
                  : `${color}25`,
            }}
          />
        ))}
      </div>
    );
  }
  // playful
  return (
    <div className="relative h-20 w-20">
      {/* Floating colored dots */}
      {[
        { size: 14, x: 10, y: 15, delay: 0 },
        { size: 10, x: 45, y: 5, delay: 0.4 },
        { size: 16, x: 30, y: 35, delay: 0.8 },
        { size: 8, x: 65, y: 20, delay: 0.2 },
        { size: 12, x: 55, y: 55, delay: 1.1 },
        { size: 6, x: 15, y: 55, delay: 0.6 },
      ].map((dot, i) => (
        <span
          key={i}
          className="absolute rounded-full"
          style={{
            width: dot.size,
            height: dot.size,
            left: `${dot.x}%`,
            top: `${dot.y}%`,
            background: color,
            opacity: 0.3 + i * 0.1,
            animation: `float-slow ${3 + dot.delay}s ease-in-out infinite`,
            animationDelay: `${dot.delay}s`,
          }}
        />
      ))}
    </div>
  );
}

export function StyleCard({ style, index }: { style: Style; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 + index * 0.1, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="h-full"
    >
      <Link
        href={style.href}
        className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/[0.08] bg-white/[0.025] p-6 transition-all duration-400 hover:-translate-y-1.5 hover:border-white/20 hover:bg-white/[0.05] hover:shadow-[0_20px_60px_rgba(0,0,0,0.4)] md:p-8"
        data-cursor-hover
      >
        {/* Colored top accent bar */}
        <div
          className="absolute top-0 left-0 right-0 h-[2px] rounded-t-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{ background: `linear-gradient(90deg, ${style.color}, transparent 70%)` }}
        />

        {/* Gradient border on hover */}
        <div
          className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `radial-gradient(ellipse at top left, ${style.color}15, transparent 60%)`,
          }}
        />

        <div className="relative mb-8 flex items-start justify-between">
          <div>
            <span className="text-xs font-medium tracking-widest text-white/25">
              {style.num}
            </span>
            <h3 className="mt-2 text-xl font-bold text-white group-hover:text-gradient-purple md:text-2xl transition-all duration-300">
              {style.title}
            </h3>
            <p
              className="mt-1 text-sm font-medium"
              style={{ color: style.color }}
            >
              {style.subtitle}
            </p>
          </div>
          <CardPreview id={style.id} color={style.color} />
        </div>

        <p className="relative mb-5 text-sm leading-relaxed text-white/40">{style.desc}</p>

        {style.also && style.also.length > 0 && (
          <div className="relative mb-6 flex flex-wrap gap-1.5">
            {style.also.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-1 text-[10px] text-white/40 transition-colors group-hover:border-white/15"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        <div className="relative mt-auto flex items-center justify-between">
          <span className="text-sm font-medium text-white/40 group-hover:text-white/70 transition-colors">
            체험하기
          </span>
          <span
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/60 transition-all duration-300 group-hover:rotate-45 group-hover:scale-110 group-hover:border-white/30 group-hover:text-white group-hover:shadow-lg"
            style={{
              background: `${style.color}18`,
            }}
          >
            →
          </span>
        </div>

        {/* Bottom glow */}
        <div
          className="pointer-events-none absolute -right-10 -bottom-10 h-40 w-40 rounded-full opacity-0 blur-3xl transition-all duration-500 group-hover:opacity-40"
          style={{ background: style.color }}
        />
      </Link>
    </motion.div>
  );
}
