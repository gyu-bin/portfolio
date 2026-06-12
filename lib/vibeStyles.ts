export type VibeId =
  | "minimal"
  | "premium"
  | "friendly"
  | "bold"
  | "cinematic"
  | "playful";

export type VibeStyle = {
  id: VibeId;
  label: string;
  desc: string;
  prompt: string;
  preview: {
    bg: string;
    text: string;
    muted: string;
    accent: string;
    eyebrow: string;
    buttonRadius: string;
    fontWeight: string;
  };
};

export const VIBE_STYLES: VibeStyle[] = [
  {
    id: "minimal",
    label: "미니멀",
    desc: "깔끔 · 여백",
    prompt: "미니멀하고 절제된 톤. 짧고 명확한 문장. 불필요한 수식어 없이.",
    preview: {
      bg: "#faf9f6",
      text: "#1a1a1a",
      muted: "#6b6b6b",
      accent: "#1a1a1a",
      eyebrow: "#a0a0a0",
      buttonRadius: "rounded-full",
      fontWeight: "font-semibold",
    },
  },
  {
    id: "premium",
    label: "고급",
    desc: "신뢰 · 프리미엄",
    prompt: "고급스럽고 신뢰감 있는 톤. 차분하고 품격 있는 표현.",
    preview: {
      bg: "#0f0f0f",
      text: "#f5f0e8",
      muted: "rgba(255,255,255,0.5)",
      accent: "#c9a962",
      eyebrow: "#c9a962",
      buttonRadius: "rounded-sm",
      fontWeight: "font-medium",
    },
  },
  {
    id: "friendly",
    label: "친근",
    desc: "따뜻 · 편안",
    prompt: "친근하고 따뜻한 톤. 옆에서 말 걸어주는 느낌. 부담 없게.",
    preview: {
      bg: "#fff8f0",
      text: "#2d2420",
      muted: "#7a6558",
      accent: "#e07a4d",
      eyebrow: "#e07a4d",
      buttonRadius: "rounded-full",
      fontWeight: "font-semibold",
    },
  },
  {
    id: "bold",
    label: "임팩트",
    desc: "강렬 · 눈에 띄게",
    prompt: "강렬하고 임팩트 있는 톤. 짧고 힘 있는 문장. 확신 있게.",
    preview: {
      bg: "#5b4af0",
      text: "#ffffff",
      muted: "rgba(255,255,255,0.75)",
      accent: "#ffffff",
      eyebrow: "rgba(255,255,255,0.6)",
      buttonRadius: "rounded-full",
      fontWeight: "font-bold",
    },
  },
  {
    id: "cinematic",
    label: "영화감",
    desc: "시네마 · 감성",
    prompt: "영화 포스터처럼 감성적이고 여운 있는 톤. 짧은 호흡.",
    preview: {
      bg: "#0c0c0c",
      text: "#f0f0f0",
      muted: "rgba(255,255,255,0.45)",
      accent: "#ef9f27",
      eyebrow: "#ef9f27",
      buttonRadius: "rounded-sm",
      fontWeight: "font-bold",
    },
  },
  {
    id: "playful",
    label: "활기",
    desc: "재미 · 에너지",
    prompt: "활기차고 재미있는 톤. 가볍지만 기억에 남게.",
    preview: {
      bg: "#1a1412",
      text: "#ffffff",
      muted: "rgba(255,255,255,0.55)",
      accent: "#d85a30",
      eyebrow: "#d85a30",
      buttonRadius: "rounded-2xl",
      fontWeight: "font-bold",
    },
  },
];

export const DEFAULT_VIBE: VibeId = "minimal";

export function getVibeById(id: VibeId): VibeStyle {
  return VIBE_STYLES.find((v) => v.id === id) ?? VIBE_STYLES[0];
}
