import { ImageResponse } from "next/og";
import { ShareImage, SHARE_SIZES, type ShareVariant } from "@/lib/og/shareImage";

export const runtime = "edge";

function parseVariant(raw: string | null): ShareVariant {
  if (raw === "square" || raw === "portrait" || raw === "landscape") {
    return raw;
  }
  return "landscape";
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const variant = parseVariant(searchParams.get("variant"));
  const { width, height } = SHARE_SIZES[variant];

  return new ImageResponse(
    <ShareImage variant={variant} width={width} height={height} />,
    { width, height }
  );
}
