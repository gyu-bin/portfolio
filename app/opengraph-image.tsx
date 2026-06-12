import { ImageResponse } from "next/og";
import { ShareImage, SHARE_SIZES } from "@/lib/og/shareImage";

export const alt = "문규빈 | Next.js · AI 연동 개발자 포트폴리오";
export const size = SHARE_SIZES.landscape;
export const contentType = "image/png";

export default function OpenGraphImage() {
  const { width, height } = size;
  return new ImageResponse(
    <ShareImage variant="landscape" width={width} height={height} />,
    { width, height }
  );
}
