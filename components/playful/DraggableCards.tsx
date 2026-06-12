"use client";

import { useState } from "react";
import { DndContext, DragEndEvent, useDraggable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import { SERVICES } from "@/lib/content";

type CardPos = { id: string; x: number; y: number };

const initialPositions: CardPos[] = [
  { id: "web", x: 0, y: 0 },
  { id: "mobile", x: 20, y: 120 },
  { id: "ai", x: 280, y: 40 },
  { id: "viral", x: 100, y: 240 },
];

function DraggableCard({
  id,
  x,
  y,
  accent,
}: CardPos & { accent: string }) {
  const service = SERVICES.find((s) => s.id === id)!;
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({ id });

  const style = {
    transform: CSS.Translate.toString(transform),
    left: x,
    top: y,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`absolute w-64 rounded-[14px] border border-white/[0.08] bg-white/[0.05] p-5 backdrop-blur-sm transition-shadow ${
        isDragging ? "z-50 scale-105 shadow-2xl" : ""
      }`}
      {...listeners}
      {...attributes}
    >
      <div className="mb-2 flex items-center justify-between">
        <h3 className="font-semibold text-white">{service.title}</h3>
        <span className="text-white/30">⠿</span>
      </div>
      <p className="mb-3 text-sm text-white/40">{service.desc}</p>
      <span className="text-xs" style={{ color: accent }}>
        {service.stack}
      </span>
    </div>
  );
}

export function DraggableCards({ accent }: { accent: string }) {
  const [positions, setPositions] = useState(initialPositions);
  const [sorted, setSorted] = useState(false);

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, delta } = event;
    setPositions((prev) =>
      prev.map((p) =>
        p.id === active.id
          ? { ...p, x: p.x + delta.x, y: p.y + delta.y }
          : p
      )
    );
    setSorted(false);
  };

  const handleSort = () => {
    setPositions([
      { id: "web", x: 0, y: 0 },
      { id: "mobile", x: 280, y: 0 },
      { id: "ai", x: 0, y: 180 },
      { id: "viral", x: 280, y: 180 },
    ]);
    setSorted(true);
  };

  return (
    <section className="px-5 py-16 md:px-10 md:py-[120px]">
      <div className="mb-8 flex items-end justify-between">
        <div>
          <p className="mb-2 text-sm text-white/40 uppercase">Services</p>
          <h2 className="text-3xl font-semibold text-white">드래그해보세요</h2>
          <p className="mt-2 text-sm text-white/40">
            서비스 카드를 드래그해서 마음대로 배치해보세요
          </p>
        </div>
        <button
          onClick={handleSort}
          className="flex min-h-[44px] items-center rounded-full border border-white/15 px-4 py-2 text-sm text-white/60 transition-colors hover:text-white"
        >
          {sorted ? "다시 섞기" : "정렬하기"}
        </button>
      </div>

      <DndContext onDragEnd={handleDragEnd}>
        <div className="relative h-[420px] w-full max-w-3xl rounded-2xl border border-white/[0.06] bg-white/[0.02]">
          {positions.map((pos) => (
            <DraggableCard key={pos.id} {...pos} accent={accent} />
          ))}
        </div>
      </DndContext>
    </section>
  );
}
