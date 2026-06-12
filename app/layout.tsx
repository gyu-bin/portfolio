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

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://portfolio-eta-lake-60.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "문규빈 | Next.js · AI 연동 개발자",
  description:
    "하나의 사이트, 네 가지 얼굴. Next.js · AI 연동 프리랜서 개발자 포트폴리오.",
  openGraph: {
    title: "문규빈 | Next.js · AI 연동 개발자",
    description: "스크롤하면 반응하고, 클릭하면 살아나는 웹을 만들어요.",
    type: "website",
    url: SITE_URL,
    locale: "ko_KR",
    siteName: "문규빈 Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "문규빈 | Next.js · AI 연동 개발자",
    description: "스크롤하면 반응하고, 클릭하면 살아나는 웹을 만들어요.",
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
