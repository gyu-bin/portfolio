import { PROFILE } from "./content";

export const INQUIRY_EMAIL = "rbqls6651@naver.com";

type InquiryOptions = {
  /** 허브에서 고른 스타일 (예: 필름형, AI 데모형) */
  style?: string;
  subject?: string;
};

export function getInquiryMailto({ style, subject }: InquiryOptions = {}) {
  const mailSubject =
    subject ??
    (style
      ? `[외주 문의] ${style} 스타일 참고 · 상담 요청`
      : "[외주 문의] 프로젝트 상담 요청");

  const styleLine = style
    ? `\n■ 참고한 포트폴리오 스타일\n${style}\n`
    : "";

  const body = `안녕하세요, ${PROFILE.name}님.

아래 내용으로 외주 상담을 요청드립니다.
${styleLine}
■ 프로젝트 이름 (또는 한 줄 설명)


■ 만들고 싶은 것 (해당 항목에 ○ 표시)
○ 웹사이트 / 랜딩페이지
○ 모바일 웹 (링크 유입·빠른 출시)
○ 모바일 앱 (스토어 심사 등으로 일정 추가 소요 가능)
○ AI 기능 연동 (챗봇, 카피 생성 등)
○ 기타:


■ 참고 사이트 (있으면)


■ 예산 범위
○ 50~100만원
○ 100~200만원
○ 200~500만원
○ 미정 / 상담 후 결정

■ 희망 일정
○ 2주 이내
○ 1개월 이내
○ 유연함

■ 추가로 전달할 내용


감사합니다.`;

  const params = new URLSearchParams({
    subject: mailSubject,
    body,
  });

  return `mailto:${INQUIRY_EMAIL}?${params.toString()}`;
}

/** 스타일 페이지 id → 한글 이름 */
export const STYLE_LABELS: Record<string, string> = {
  immersive: "3D 몰입형",
  intelligent: "AI 데모형",
  cinematic: "필름형",
  playful: "놀이형",
};
