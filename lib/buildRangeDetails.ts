export type BuildRangeDetail = {
  summary: string;
  deliver: string[];
  require: string[];
  caution?: string[];
};

export const BUILD_RANGE_DETAILS: Record<string, BuildRangeDetail> = {
  "3d-scroll": {
    summary: "Three.js로 스크롤·마우스에 반응하는 3D 히어로와 섹션 전환을 넣어요.",
    deliver: ["3D 오브젝트 및 스크롤 연동", "모바일 fallback(정적/경량)", "성능 최적화"],
    require: ["브랜드 톤·참고 사이트", "로고·대표 이미지(있으면)"],
    caution: ["저사양 모바일에서는 3D를 줄이거나 끌 수 있어요."],
  },
  "custom-cursor": {
    summary: "브랜드에 맞는 커스텀 커서, 호버, 카드 틸트 등 마이크로 인터랙션을 붙여요.",
    deliver: ["커스텀 커서", "호버·전환 애니메이션", "터치 기기 자동 비활성"],
    require: ["원하는 느낌(미니멀/플레이풀 등)"],
    caution: ["모바일·접근성 모드에서는 기본 UI로 전환돼요."],
  },
  "horizontal-film": {
    summary: "세로 스크롤이 가로 패널로 이어지는 시네마틱 스토리텔링 페이지예요.",
    deliver: ["GSAP ScrollTrigger 가로 스크롤", "패널별 목업·카피", "모바일 세로 fallback"],
    require: ["섹션별 전달할 스토리(경력·서비스·작업물)", "이미지·영상(있으면)"],
    caution: ["데스크톱 체험이 가장 좋고, 모바일은 세로 스택으로 보여요."],
  },
  "ai-copy": {
    summary: "OpenAI로 업종·톤에 맞는 카피를 만들고, 랜딩 레이아웃으로 미리보기까지 보여줘요.",
    deliver: ["OpenAI API 연동", "스트리밍 카피 생성", "톤별 UI 미리보기"],
    require: ["OpenAI API 키(의뢰인 계정 권장)", "서비스 설명·금지어(있으면)"],
    caution: ["API 사용량은 의뢰인 계정으로 과금돼요.", "생성 문구는 검수 후 사용을 권장해요."],
  },
  "ai-chatbot": {
    summary: "사이트 안에서 AI 챗봇·FAQ·맞춤 응답을 스트리밍으로 보여줘요.",
    deliver: ["챗 UI", "OpenAI 연동·프롬프트 설계", "대화 로그(선택)"],
    require: ["OpenAI API 키", "봇이 답해야 할 범위·톤 가이드"],
    caution: ["할루시네이션 방지용 가드레일은 함께 설계해요.", "API 비용은 별도예요."],
  },
  "ai-proposal": {
    summary: "입력한 정보로 맞춤 제안서를 AI가 생성하는 체험형 UI예요.",
    deliver: ["입력 폼·제안서 출력 UI", "OpenAI 연동", "템플릿 커스터마이즈"],
    require: ["제안서에 넣을 기본 항목·단가 정책"],
    caution: ["실무 제안서는 반드시 사람이 최종 검토해야 해요."],
  },
  "drag-play": {
    summary: "드래그·클릭·색상 변경 등 직접 만져보는 인터랙티브 UI예요.",
    deliver: ["드래그 앤 드롭", "테마·색상 변경", "클릭 카운터 등 체류형 UI"],
    require: ["브랜드 컬러·허용 인터랙션 범위"],
    caution: [],
  },
  "viral-quiz": {
    summary: "성향 테스트·퀴즈형 랜딩으로 공유·재방문을 유도해요.",
    deliver: ["질문·결과 UI", "공유 OG 메타", "카카오/링크 공유(선택)"],
    require: ["질문·결과 카피(초안)", "결과 이미지·캐릭터(있으면)"],
    caution: ["바이럴은 콘텐츠 기획이 반 이상이에요. 함께 잡아요."],
  },
  particles: {
    summary: "마우스·스크롤에 반응하는 파티클·배경 효과예요.",
    deliver: ["Canvas/WebGL 배경", "성능 튜닝", "모바일 경량 모드"],
    require: ["브랜드 컬러"],
    caution: ["배터리·발열을 위해 모바일에서는 입자 수를 줄여요."],
  },
  "mobile-link": {
    summary: "스레드·인스타 링크 유입에 맞춘 모바일 퍼스트 랜딩이에요.",
    deliver: ["반응형·터치 UI", "LCP·속도 최적화", "OG·공유 미리보기"],
    require: ["한 줄 가치 제안", "CTA(문의·예약 등)"],
    caution: [],
  },
  "mobile-app": {
    summary: "React Native·Expo로 iOS·Android 앱을 만들어요. 시온 See-on 교회 커뮤니티 앱 출시 경험이 있어요.",
    deliver: ["앱 UI·기능 개발", "스토어 빌드·제출 지원", "푸시·딥링크(범위 내)"],
    require: [
      "Apple Developer · Google Play 개발자 계정",
      "앱 아이콘·스크린샷·개인정보 처리방침",
    ],
    caution: [
      "스토어 심사·반려 대응으로 웹보다 일정이 더 걸릴 수 있어요.",
      "심사 통과는 스토어 정책에 따라 달라요.",
    ],
  },
  booking: {
    summary: "문의 폼·예약 캘린더·결제까지 연결하는 비즈니스 플로우예요.",
    deliver: [
      "문의·예약 폼 UI",
      "이메일/슬랙 알림 연동",
      "토스페이먼츠·PG 연동 코드(가맹 승인 후)",
    ],
    require: [
      "사업자등록증(결제 연동 시 필수)",
      "토스페이먼츠(또는 PG) 가맹점 신청·심사 — 의뢰인 명의",
      "환불·개인정보 처리 정책 문구",
    ],
    caution: [
      "PG 가맹·심사·정산 계좌는 제가 대신 신청할 수 없어요. 의뢰인이 진행해 주세요.",
      "가맹 승인 전까지는 결제 UI 목업 또는 테스트 모드로 진행해요.",
      "본인 명의 사업자가 없으면 우선 문의·예약만, 결제는 나중에 붙이는 것도 가능해요.",
    ],
  },
  admin: {
    summary: "운영자가 콘텐츠·회원·통계를 볼 수 있는 관리 화면이에요.",
    deliver: ["관리자 UI", "CRUD API", "로그인·권한(범위 내)"],
    require: ["관리해야 할 데이터 목록", "관리자 계정 정책"],
    caution: ["범위가 크면 1차는 핵심 기능만, 이후 확장을 권장해요."],
  },
  deploy: {
    summary: "도메인 연결부터 Vercel 배포, SEO 메타까지 마무리해요.",
    deliver: ["Vercel 배포", "도메인 DNS 연결 가이드", "메타·OG·sitemap"],
    require: ["도메인(구매 또는 기존)", "배포용 환경 변수"],
    caution: ["도메인·호스팅 비용은 의뢰인 부담이에요."],
  },
};
