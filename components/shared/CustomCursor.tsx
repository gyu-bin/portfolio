"use client";

import { useEffect, useState } from "react";

type Props = {
  color?: string;
  enabled?: boolean;
};

export function CustomCursor({ color = "#ffffff", enabled = true }: Props) {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [hovering, setHovering] = useState(false);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (!enabled) return;
    const isTouch = window.matchMedia("(pointer: coarse)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (isTouch || reduced) return;

    document.body.classList.add("custom-cursor-none");

    const onMove = (e: MouseEvent) => {
      setPos({ x: e.clientX, y: e.clientY });
      setVisible(true);
    };
    const onLeave = () => setVisible(false);
    const onOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      setHovering(!!target.closest("a, button, [data-cursor-hover]"));
    };

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mousemove", onOver);
    document.addEventListener("mouseleave", onLeave);

    return () => {
      document.body.classList.remove("custom-cursor-none");
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mousemove", onOver);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [enabled]);

  if (!enabled || !visible) return null;

  return (
    <>
      <div
        className="pointer-events-none fixed z-[9999] hidden h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full md:block"
        style={{
          left: pos.x,
          top: pos.y,
          background: color,
          transition: "transform 0.15s ease",
          transform: `translate(-50%, -50%) scale(${hovering ? 3.5 : 1})`,
        }}
        aria-hidden
      />
      <div
        className="pointer-events-none fixed z-[9998] hidden h-8 w-8 -translate-x-1/2 -translate-y-1/2 rounded-full border md:block"
        style={{
          left: pos.x,
          top: pos.y,
          borderColor: `${color}40`,
          transition: "transform 0.2s ease, opacity 0.2s",
          transform: `translate(-50%, -50%) scale(${hovering ? 1.8 : 1})`,
          opacity: hovering ? 0.6 : 0.3,
        }}
        aria-hidden
      />
    </>
  );
}
