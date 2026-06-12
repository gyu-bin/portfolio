export function setAccentColor(hue: number) {
  if (typeof document === "undefined") return;
  document.documentElement.style.setProperty(
    "--accent",
    `hsl(${hue}, 70%, 55%)`
  );
  document.documentElement.style.setProperty(
    "--accent-dim",
    `hsl(${hue}, 70%, 55%, 0.15)`
  );
  document.documentElement.style.setProperty(
    "--accent-glow",
    `hsl(${hue}, 70%, 55%, 0.35)`
  );
}

export function hueToHex(hue: number): string {
  const s = 70;
  const l = 55;
  const a = (s * Math.min(l, 100 - l)) / 100;
  const f = (n: number) => {
    const k = (n + hue / 30) % 12;
    const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
    return Math.round(255 * color)
      .toString(16)
      .padStart(2, "0");
  };
  return `#${f(0)}${f(8)}${f(4)}`;
}
