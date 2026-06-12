import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";

const pretendard = localFont({
  src: [
    {
      path: "../public/fonts/PretendardVariable.woff2",
      weight: "45 920",
      style: "normal",
    },
  ],
  variable: "--font-pretendard",
  display: "swap",
  fallback: [
    "-apple-system",
    "BlinkMacSystemFont",
    "system-ui",
    "sans-serif",
  ],
});

export const metadata: Metadata = {
  title: "문규빈 | Next.js · AI 연동 개발자",
  description:
    "하나의 사이트, 네 가지 얼굴. Next.js · AI 연동 프리랜서 개발자 포트폴리오.",
  openGraph: {
    title: "문규빈 | Next.js · AI 연동 개발자",
    description: "스크롤하면 반응하고, 클릭하면 살아나는 웹을 만들어요.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className={`${pretendard.variable} h-full`}>
      <body className="min-h-full antialiased">{children}</body>
    </html>
  );
}
