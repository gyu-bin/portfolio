"use client";

import { useEffect, useState } from "react";

type Props = {
  text: string;
  isStreaming?: boolean;
  className?: string;
};

export function StreamingText({ text, isStreaming, className = "" }: Props) {
  const [displayed, setDisplayed] = useState("");

  useEffect(() => {
    if (!text) {
      setDisplayed("");
      return;
    }
    if (isStreaming) {
      setDisplayed(text);
      return;
    }
    let i = 0;
    setDisplayed("");
    const interval = setInterval(() => {
      i++;
      setDisplayed(text.slice(0, i));
      if (i >= text.length) clearInterval(interval);
    }, 20);
    return () => clearInterval(interval);
  }, [text, isStreaming]);

  return (
    <pre className={`whitespace-pre-wrap font-sans text-base leading-relaxed ${className}`}>
      {displayed}
      {isStreaming && (
        <span className="ml-0.5 inline-block h-4 w-0.5 animate-pulse bg-current" />
      )}
    </pre>
  );
}

export function LoadingDots({ color = "#5b4af0" }: { color?: string }) {
  return (
    <div className="flex items-center gap-1.5 py-4">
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
