import { PROFILE } from "@/lib/content";

export type ShareVariant = "landscape" | "square" | "portrait";

const STYLES = [
  { label: "3D 몰입", color: "#7c6fff" },
  { label: "AI 연동", color: "#1d9e75" },
  { label: "시네마", color: "#ef9f27" },
  { label: "체험형", color: "#e54d4d" },
];

type Props = {
  variant?: ShareVariant;
  width: number;
  height: number;
};

export function ShareImage({ variant = "landscape", width, height }: Props) {
  const isPortrait = variant === "portrait";
  const isSquare = variant === "square";
  const compact = isSquare || isPortrait;

  return (
    <div
      style={{
        width,
        height,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#0a0a0c",
        padding: compact ? 56 : 64,
        fontFamily: "sans-serif",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* gradient orb */}
      <div
        style={{
          position: "absolute",
          top: compact ? -120 : -80,
          right: compact ? -100 : -60,
          width: compact ? 420 : 520,
          height: compact ? 420 : 520,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(91,74,240,0.45) 0%, rgba(91,74,240,0.08) 55%, transparent 70%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -160,
          left: -80,
          width: 400,
          height: 400,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(124,111,255,0.2) 0%, transparent 65%)",
        }}
      />

      <div style={{ display: "flex", flexDirection: "column", gap: 16, zIndex: 1 }}>
        <p
          style={{
            margin: 0,
            fontSize: compact ? 22 : 26,
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: "rgba(255,255,255,0.4)",
            fontWeight: 600,
          }}
        >
          {PROFILE.name} · Portfolio
        </p>
        <h1
          style={{
            margin: 0,
            fontSize: compact ? (isPortrait ? 64 : 56) : 72,
            fontWeight: 700,
            lineHeight: 1.05,
            color: "#ffffff",
            letterSpacing: "-0.03em",
          }}
        >
          {compact ? (
            <>
              같은 개발자,
              <br />
              완전히 다른
              <br />
              <span style={{ color: "#5b4af0" }}>14가지 이상.</span>
            </>
          ) : (
            <>
              같은 개발자, 완전히 다른{" "}
              <span style={{ color: "#5b4af0" }}>14가지 이상.</span>
            </>
          )}
        </h1>
        <p
          style={{
            margin: 0,
            fontSize: compact ? 26 : 30,
            color: "rgba(255,255,255,0.55)",
            lineHeight: 1.45,
            maxWidth: compact ? 900 : 980,
          }}
        >
          {PROFILE.role} · 랜딩 · AI · 3D · 앱까지
        </p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 28, zIndex: 1 }}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
          {STYLES.map((s) => (
            <div
              key={s.label}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                padding: "12px 22px",
                borderRadius: 999,
                border: "1px solid rgba(255,255,255,0.12)",
                background: "rgba(255,255,255,0.04)",
              }}
            >
              <div
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: "50%",
                  background: s.color,
                }}
              />
              <span
                style={{
                  fontSize: compact ? 22 : 24,
                  color: "rgba(255,255,255,0.75)",
                  fontWeight: 500,
                }}
              >
                {s.label}
              </span>
            </div>
          ))}
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255,255,255,0.08)",
            paddingTop: 24,
          }}
        >
          <span style={{ fontSize: 22, color: "rgba(255,255,255,0.35)" }}>
            {PROFILE.availability}
          </span>
          <span
            style={{
              fontSize: 22,
              color: "#5b4af0",
              fontWeight: 600,
            }}
          >
            portfolio · 문규빈
          </span>
        </div>
      </div>
    </div>
  );
}

export const SHARE_SIZES: Record<
  ShareVariant,
  { width: number; height: number; filename: string }
> = {
  landscape: { width: 1200, height: 630, filename: "og-landscape.png" },
  square: { width: 1080, height: 1080, filename: "threads-square.png" },
  portrait: { width: 1080, height: 1350, filename: "threads-portrait.png" },
};
