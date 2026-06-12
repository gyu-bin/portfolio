"use client";

import { useEffect, useRef } from "react";

type Props = {
  color?: string;
  className?: string;
};

export function GradientOrb({ color = "#5b4af0", className = "" }: Props) {
  const orbRef = useRef<HTMLDivElement>(null);
  const pos = useRef({ x: 0, y: 0 });
  const target = useRef({ x: 0, y: 0 });
  const frame = useRef<number>(0);

  useEffect(() => {
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isTouch || reduced) return;

    const onMove = (e: MouseEvent) => {
      target.current = { x: e.clientX, y: e.clientY };
    };

    const animate = () => {
      pos.current.x += (target.current.x - pos.current.x) * 0.08;
      pos.current.y += (target.current.y - pos.current.y) * 0.08;
      if (orbRef.current) {
        orbRef.current.style.transform = `translate(${pos.current.x - 160}px, ${pos.current.y - 160}px)`;
      }
      frame.current = requestAnimationFrame(animate);
    };

    window.addEventListener("mousemove", onMove);
    frame.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(frame.current);
    };
  }, []);

  return (
    <div
      ref={orbRef}
      className={`pointer-events-none fixed top-0 left-0 z-0 h-80 w-80 rounded-full opacity-30 blur-[80px] max-md:hidden ${className}`}
      style={{ background: color }}
      aria-hidden
    />
  );
}
