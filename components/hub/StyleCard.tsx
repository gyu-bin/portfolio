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
      <div className="relative flex h-16 w-16 items-center justify-center">
        <div
          className="h-10 w-10 animate-spin"
          style={{
            animationDuration: "8s",
            border: `1px solid ${color}`,
            transform: "rotateX(45deg) rotateZ(45deg)",
          }}
        />
        <div
          className="absolute h-6 w-6"
          style={{
            border: `1px solid ${color}60`,
            transform: "rotateX(45deg) rotateZ(45deg)",
          }}
        />
      </div>
    );
  }
  if (id === "intelligent") {
    return (
      <div className="flex gap-1.5">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className="loading-dot h-2 w-2 rounded-full"
            style={{ background: color }}
          />
        ))}
      </div>
    );
  }
  if (id === "cinematic") {
    return (
      <div className="flex gap-1">
        {Array.from({ length: 8 }).map((_, i) => (
          <span
            key={i}
            className="h-3 w-1.5 rounded-sm"
            style={{ background: i === 3 ? color : `${color}30` }}
          />
        ))}
      </div>
    );
  }
  return (
    <div className="relative h-12 w-12">
      {Array.from({ length: 5 }).map((_, i) => (
        <span
          key={i}
          className="absolute h-2 w-2 rounded-full"
          style={{
            background: color,
            left: `${20 + i * 12}%`,
            top: `${30 + (i % 3) * 20}%`,
            opacity: 0.4 + i * 0.12,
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
    >
      <Link
        href={style.href}
        className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.06] md:p-8"
        data-cursor-hover
      >
        <div className="mb-8 flex items-start justify-between">
          <div>
            <span className="text-xs font-medium tracking-widest text-white/30">
              {style.num}
            </span>
            <h3 className="mt-2 text-xl font-semibold text-white md:text-2xl">
              {style.title}
            </h3>
            <p className="mt-1 text-sm" style={{ color: style.color }}>
              {style.subtitle}
            </p>
          </div>
          <CardPreview id={style.id} color={style.color} />
        </div>

        <p className="mb-4 text-sm leading-relaxed text-white/40">{style.desc}</p>

        {style.also && style.also.length > 0 && (
          <div className="mb-6 flex flex-wrap gap-1.5">
            {style.also.map((tag) => (
              <span
                key={tag}
                className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-1 text-[10px] text-white/50"
              >
                {tag}
              </span>
            ))}
          </div>
        )}

        <div className="mt-auto flex items-center justify-between">
          <span className="text-sm text-white/30">체험하기</span>
          <span
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white/60 transition-all duration-300 group-hover:rotate-45 group-hover:text-white"
            style={{ background: `${style.color}15` }}
          >
            →
          </span>
        </div>

        <div
          className="pointer-events-none absolute -right-8 -bottom-8 h-32 w-32 rounded-full opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-30"
          style={{ background: style.color }}
        />
      </Link>
    </motion.div>
  );
}
