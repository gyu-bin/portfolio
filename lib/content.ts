export const PROFILE = {
  name: "문규빈",
  nameEn: "GYUBIN MOON",
  role: "Next.js · AI 연동 개발자",
  location: "용인 · 전국 원격",
  email: "rbqls6651@naver.com",
  availability: "의뢰 가능 · 원격·대면 모두 OK",
  bio: "LG·GS·신한은행에서 쌓은 프론트엔드 경험으로, 지금은 아이디어만 있어도 기획·개발·배포까지 혼자 끝내는 프리랜서로 일하고 있어요.",
  philosophy:
    "랜딩 하나만 만드는 개발자가 아니에요. 3D·AI·필름·체험형까지 — 말이 아니라 페이지에서 직접 보여드립니다.",
  career: [
    { year: "2021–23", desc: "LG 프론트엔드" },
    { year: "2024", desc: "GS홈쇼핑 프론트엔드" },
    { year: "2025~", desc: "프리랜서 외주 개발" },
    { year: "2026", desc: "신한은행 프론트엔드" },
  ],
} as const;

export type CaseStudy = {
  id: string;
  title: string;
  subtitle: string;
  role: string;
  period: string;
  stack: string[];
  status: "live" | "wip";
  url?: string;
  styleHref?: string;
  appStoreUrl?: string;
  playStoreUrl?: string;
  color: string;
  discovery: string;
  solution: string;
  impact: string;
  metrics: string[];
};

/** 케이스 스터디 — 발견 → 해결 → 임팩트 (Conor O'Hollaren식) */
export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "see-on",
    title: "시온 See-on",
    subtitle: "교회 커뮤니티 앱 · App Store · Play Store 출시",
    role: "React Native · Expo · 프론트 단독",
    period: "2026",
    stack: ["React Native", "Expo", "Firebase", "PASS 인증"],
    status: "live",
    playStoreUrl:
      "https://play.google.com/store/apps/details?id=com.rbqls6651.churchappexpo",
    appStoreUrl: "https://apps.apple.com/app/id6755681473",
    color: "#3b82f6",
    discovery:
      "2개 캠퍼스·부서별로 나뉜 교회에서 공지·소모임·묵상 나눔이 카톡·문자로 흩어져 있었어요. 성도들이 한곳에서 소통할 전용 앱이 필요했습니다.",
    solution:
      "Expo·React Native로 홈·공지·나눔·모임 탭·스택 네비게이션을 전면 구현했어요. 캠퍼스/부서별 공지, 소모임 개설·승인, 하루묵상·감사 나눔, PASS 가입, 역할별 관리자 기능까지 포함합니다.",
    impact:
      "실제 성도들이 매주 쓰는 앱으로 스토어에 출시됐어요. 커뮤니티 앱·조직형 서비스도 기획부터 스토어까지 맡길 수 있다는 실물 증명입니다.",
    metrics: ["iOS · Android 출시", "2캠퍼스 · 부서별 공지", "소모임 · 묵상 · 감사"],
  },
  {
    id: "multistyle-portfolio",
    title: "멀티 스타일 포트폴리오",
    subtitle: "하나의 개발자, 네 가지 완전히 다른 경험",
    role: "기획 · 디자인 · 풀스택 개발",
    period: "2026",
    stack: ["Next.js", "Three.js", "GSAP", "OpenAI"],
    status: "live",
    styleHref: "/style/intelligent",
    color: "#5b4af0",
    discovery:
      "외주 의뢰자는 개발 실력보다 '내 브랜드에 맞는 느낌'을 먼저 보고 싶어 해요. 정적인 이력서형 포트폴리오로는 차별화가 어려웠습니다.",
    solution:
      "허브에서 4가지 스타일(3D·AI·필름·놀이)을 고르게 하고, 각 페이지에서 해당 기술을 직접 체험하도록 구성했습니다. AI 카피 생성, 가로 스크롤, 드래그 UI까지 모두 실제 동작합니다.",
    impact:
      "방문자가 스크롤만 하는 게 아니라 '이 개발자가 만들 수 있는 것'을 몸으로 느끼게 됩니다. 마음에 드는 스타일을 고르면 그대로 의뢰할 수 있어요.",
    metrics: ["4가지 인터랙티브 스타일", "AI 실시간 데모", "모바일 퍼스트"],
  },
  {
    id: "ai-landing-demo",
    title: "AI 랜딩 카피 생성기",
    subtitle: "업종 + 느낌 → 카피 & 레이아웃 미리보기",
    role: "OpenAI 연동 · UI 개발",
    period: "2026",
    stack: ["OpenAI", "Streaming", "Framer Motion"],
    status: "live",
    url: "/style/intelligent#ai-demo",
    color: "#1d9e75",
    discovery:
      "랜딩 의뢰 전에 '어떤 톤이 맞는지' 말로 설명하기 어렵고, 와이어프레임만으로는 감이 안 와요.",
    solution:
      "업종과 6가지 느낌(미니멀·고급·친근 등)을 고르면 OpenAI가 카피를 스트리밍 생성하고, 선택한 느낌에 맞는 랜딩 레이아웃으로 즉시 미리보기합니다.",
    impact:
      "클라이언트가 의뢰 전에 결과물 분위기를 체험할 수 있어요. 같은 패턴을 실제 서비스 챗봇·카피 도구에 붙일 수 있습니다.",
    metrics: ["6가지 비주얼 톤", "스트리밍 응답", "3초 내 첫 결과"],
  },
  {
    id: "interactive-landing",
    title: "인터랙티브 외주 랜딩",
    subtitle: "스크롤·3D·가로 스크롤로 브랜드 기억 남기기",
    role: "인터랙션 · 프론트엔드",
    period: "2025–26",
    stack: ["Framer Motion", "Three.js", "GSAP"],
    status: "live",
    styleHref: "/style/immersive",
    color: "#7c6fff",
    discovery:
      "링크 하나로 유입되는 스레드·인스타 방문자는 3초 안에 이탈합니다. 평범한 원페이지로는 기억에 남지 않아요.",
    solution:
      "스크롤 반응 3D, 시네마틱 가로 스크롤, 체험형 UI 등 브랜드에 맞는 인터랙션을 골라 랜딩에 적용합니다. 모바일 속도까지 같이 맞춥니다.",
    impact:
      "체류 시간과 공유율이 올라가고, '그 사이트 기억나?' 하는 브랜드 인지로 이어집니다.",
    metrics: ["모바일 90% 유입 대응", "2~5일 첫 버전", "Vercel 배포까지"],
  },
];

export type Testimonial = {
  quote: string;
  role: string;
  context: string;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "기획서 없이 '이런 느낌이요'만 전달했는데, 중간에 계속 보여주면서 5일 만에 랜딩이 나왔어요.",
    role: "1인 사업자",
    context: "카페 랜딩 제작",
  },
  {
    quote:
      "AI 붙이는 부분이 말로만이 아니라 페이지에서 직접 돌아가니까, 뭘 맡기는지 바로 이해됐어요.",
    role: "스타트업 대표",
    context: "AI 기능 상담",
  },
  {
    quote:
      "스토어 심사 일정이 더 걸릴 수 있다고 미리 말해줘서 일정 계획이 수월했어요.",
    role: "프리랜서 클라이언트",
    context: "모바일 웹 · 앱 상담",
  },
];

/** @deprecated CASE_STUDIES 사용 */
export const PROJECTS = CASE_STUDIES.map((c) => ({
  name: c.title,
  desc: c.subtitle,
  stack: c.stack,
  period: c.period,
  status: c.status,
  url: c.playStoreUrl ?? c.appStoreUrl ?? c.url ?? c.styleHref ?? "",
  color: c.color,
}));

export const SHOW_PROJECTS = true;

export type SideProject = {
  id: string;
  title: string;
  hook: string;
  tags: string[];
  url: string;
  color: string;
};

/** 가볍게 만든 사이드 프로젝트 — 퀴즈·유틸 위주 */
export const SIDE_PROJECTS: SideProject[] = [
  {
    id: "my-travel",
    title: "MyTravel",
    hook: "질문 몇 개로 나한테 맞는 국내 여행지 추천",
    tags: ["퀴즈", "React"],
    url: "https://my-travel-flax.vercel.app",
    color: "#0ea5e9",
  },
  {
    id: "faith-test",
    title: "나는 어떤 신앙인일까?",
    hook: "12문항 성향 테스트 · 카톡으로 퍼지게",
    tags: ["성향 테스트", "Next.js"],
    url: "https://faith-test-mu.vercel.app",
    color: "#d4a853",
  },
  {
    id: "my-home",
    title: "집 유형 테스트",
    hook: "10문항으로 알아보는 내 공간 성향",
    tags: ["성향 테스트", "Next.js"],
    url: "https://my-home-five-kappa.vercel.app",
    color: "#c97b63",
  },
  {
    id: "whatnumber",
    title: "몇번이야",
    hook: "급할 때 쓰는 공공 전화번호 모음 · PWA",
    tags: ["유틸", "React"],
    url: "https://whatnumber-mu.vercel.app",
    color: "#22c55e",
  },
];

export type BuildRangeCategory =
  | "인터랙션"
  | "AI"
  | "스토리"
  | "체험"
  | "비즈니스"
  | "모바일";

export type BuildRangeItem = {
  id: string;
  category: BuildRangeCategory;
  title: string;
  hook: string;
  href?: string;
  color: string;
  /** bento 그리드 span */
  span?: "normal" | "wide" | "tall";
};

/** "이것까지 가능" — 구체적 제작 범위 */
export const BUILD_RANGE: BuildRangeItem[] = [
  {
    id: "3d-scroll",
    category: "인터랙션",
    title: "3D + 스크롤 반응",
    hook: "스크롤하면 오브젝트가 움직이는 몰입형 히어로",
    href: "/style/immersive",
    color: "#7c6fff",
    span: "wide",
  },
  {
    id: "custom-cursor",
    category: "인터랙션",
    title: "커스텀 커서 · 마이크로 UX",
    hook: "브랜드만의 커서, 호버, 틸트 카드",
    href: "/style/immersive",
    color: "#7c6fff",
  },
  {
    id: "horizontal-film",
    category: "스토리",
    title: "가로 스크롤 필름",
    hook: "세로 스크롤이 가로 패널로 바뀌는 시네마틱",
    href: "/style/cinematic",
    color: "#ef9f27",
    span: "tall",
  },
  {
    id: "ai-copy",
    category: "AI",
    title: "AI 카피 · 레이아웃 생성",
    hook: "업종 입력 → 톤별 랜딩 미리보기",
    href: "/style/intelligent#ai-demo",
    color: "#1d9e75",
    span: "wide",
  },
  {
    id: "ai-chatbot",
    category: "AI",
    title: "AI 챗봇 · 스트리밍",
    hook: "OpenAI 연동, 실시간 타이핑 응답",
    href: "/style/intelligent",
    color: "#1d9e75",
  },
  {
    id: "ai-proposal",
    category: "AI",
    title: "AI 맞춤 제안서",
    hook: "입력만 하면 프로젝트 제안서 자동 생성",
    href: "/style/playful#proposal",
    color: "#d85a30",
  },
  {
    id: "drag-play",
    category: "체험",
    title: "드래그 · 클릭 체험",
    hook: "카드를 직접 옮기고 색을 바꿔보는 UI",
    href: "/style/playful",
    color: "#d85a30",
  },
  {
    id: "viral-quiz",
    category: "체험",
    title: "성향 테스트 · 퀴즈",
    hook: "공유하고 싶어지는 바이럴 랜딩",
    href: "/style/cinematic",
    color: "#ef9f27",
  },
  {
    id: "particles",
    category: "체험",
    title: "파티클 · 배경 인터랙션",
    hook: "마우스를 따라 반응하는 배경 효과",
    href: "/style/playful",
    color: "#d85a30",
  },
  {
    id: "mobile-link",
    category: "모바일",
    title: "스레드·인스타 링크 랜딩",
    hook: "모바일 90% 유입, 터치·속도 최적화",
    color: "#5b4af0",
  },
  {
    id: "mobile-app",
    category: "모바일",
    title: "iOS · Android 앱",
    hook: "React Native · Expo — 시온 See-on 출시 사례",
    href: "/#works",
    color: "#5b4af0",
  },
  {
    id: "booking",
    category: "비즈니스",
    title: "예약 · 문의 · 결제",
    hook: "캘린더, 폼, 토스페이먼츠 연동까지",
    color: "#5b4af0",
  },
  {
    id: "admin",
    category: "비즈니스",
    title: "관리자 대시보드",
    hook: "콘텐츠 수정, 통계, 회원 관리 화면",
    color: "#5b4af0",
  },
  {
    id: "deploy",
    category: "비즈니스",
    title: "도메인 · 배포 · SEO",
    hook: "Vercel 배포, 메타태그, OG 이미지까지",
    color: "#5b4af0",
    span: "wide",
  },
];

export const RANGE_CATEGORIES: { id: BuildRangeCategory; label: string; color: string }[] = [
  { id: "인터랙션", label: "인터랙션", color: "#7c6fff" },
  { id: "AI", label: "AI 연동", color: "#1d9e75" },
  { id: "스토리", label: "스토리텔링", color: "#ef9f27" },
  { id: "체험", label: "체험형", color: "#d85a30" },
  { id: "모바일", label: "모바일", color: "#5b4af0" },
  { id: "비즈니스", label: "비즈니스", color: "#8899aa" },
];

export const SERVICES = [
  {
    id: "web",
    title: "인터랙티브 웹사이트",
    desc: "스크롤 애니메이션, 3D 효과, 커스텀 커서",
    stack: "Next.js / Framer Motion / Three.js",
  },
  {
    id: "mobile",
    title: "모바일 웹 · 앱",
    desc: "링크 유입엔 모바일 웹이 빠르고, iOS·Android 앱도 가능해요. 앱은 스토어 심사·반려 대응 등으로 웹보다 일정이 더 걸릴 수 있어요.",
    stack: "Next.js / React Native · Expo",
  },
  {
    id: "ai",
    title: "AI 기능 연동",
    desc: "OpenAI 챗봇, 콘텐츠 생성, 개인화",
    stack: "OpenAI / Streaming",
  },
  {
    id: "viral",
    title: "바이럴 랜딩페이지",
    desc: "공유하고 싶어지는 테스트, 퀴즈",
    stack: "Next.js / Kakao SDK / OpenAI",
  },
];

export type StyleTheme = "hub" | "immersive" | "intelligent" | "cinematic" | "playful";

export const CAPABILITIES = [
  {
    title: "2~5일 랜딩",
    desc: "AI 보조 개발로 빠른 첫 버전",
    icon: "⚡",
  },
  {
    title: "모바일 퍼스트",
    desc: "웹은 빠르게, 앱도 가능 — 심사 일정은 별도",
    icon: "📱",
  },
  {
    title: "AI 붙이기",
    desc: "카피 생성, 챗봇, 맞춤 제안",
    icon: "✦",
  },
  {
    title: "배포까지",
    desc: "도메인 · Vercel 배포까지",
    icon: "🚀",
  },
];

export const STYLE_HIGHLIGHTS: Record<
  Exclude<StyleTheme, "hub">,
  { title: string; subtitle: string; points: string[] }
> = {
  immersive: {
    title: "이 페이지가 보여주는 것",
    subtitle: "3D · 스크롤 · 몰입형 인터랙션",
    points: [
      "Three.js 3D 오브젝트와 커스텀 커서",
      "스크롤에 반응하는 섹션 전환",
      "브랜드가 기억에 남는 몰입형 웹",
    ],
  },
  intelligent: {
    title: "이 페이지가 보여주는 것",
    subtitle: "AI를 직접 체험하는 랜딩",
    points: [
      "업종 + 느낌 입력 → 카피 & 레이아웃 미리보기",
      "OpenAI 스트리밍으로 실시간 생성",
      "내 서비스에도 붙일 수 있는 AI 기능 데모",
    ],
  },
  cinematic: {
    title: "이 페이지가 보여주는 것",
    subtitle: "영화 같은 가로 스크롤 스토리",
    points: [
      "세로 스크롤이 가로 패널로 전환",
      "서비스·경력을 필름처럼 전달",
      "브랜드 스토리텔링형 포트폴리오",
    ],
  },
  playful: {
    title: "이 페이지가 보여주는 것",
    subtitle: "직접 만지고 노는 인터랙티브",
    points: [
      "드래그 · 클릭 · 색상 변경 체험",
      "AI 맞춤 제안서 생성",
      "체류 시간이 길어지는 체험형 사이트",
    ],
  },
};

export const PROCESS_STEPS = [
  {
    num: "01",
    title: "아이디어만 가져오세요",
    desc: '기획서 없어도 괜찮아요. "이런 거 만들고 싶어요" 한 문장이면 같이 구체화해드려요.',
  },
  {
    num: "02",
    title: "빠르게 만들어요",
    desc: "AI 보조 개발로 일반 외주보다 빠르게. 중간중간 보여드리면서 진행해요.",
  },
  {
    num: "03",
    title: "배포까지 한 번에",
    desc: "도메인 연결, Vercel 배포까지. 받아서 바로 쓸 수 있게 넘겨드려요.",
  },
];

export const STYLE_ROUTES = [
  {
    id: "immersive",
    num: "01",
    title: "3D 몰입형",
    subtitle: "스크롤에 반응하는 3D",
    href: "/style/immersive",
    color: "#7c6fff",
    desc: "Three.js 오브젝트가 스크롤과 함께 움직이는 몰입형 경험",
    also: ["Three.js 3D", "커스텀 커서", "스크롤 패럴랙스", "틸트 카드"],
  },
  {
    id: "intelligent",
    num: "02",
    title: "AI 데모형",
    subtitle: "직접 써보는 AI",
    href: "/style/intelligent",
    color: "#1d9e75",
    desc: "페이지 안에서 OpenAI를 직접 체험하는 실력 증명형",
    also: ["카피 생성", "6가지 톤 미리보기", "스트리밍 응답", "챗봇 연동"],
  },
  {
    id: "cinematic",
    num: "03",
    title: "필름형",
    subtitle: "영화 같은 가로 스크롤",
    href: "/style/cinematic",
    color: "#ef9f27",
    desc: "세로 스크롤이 가로 패널로 전환되는 시네마틱 구조",
    also: ["GSAP 가로 스크롤", "필름 진행 바", "디바이스 목업", "브랜드 스토리"],
  },
  {
    id: "playful",
    num: "04",
    title: "놀이형",
    subtitle: "직접 조작하는 인터랙티브",
    href: "/style/playful",
    color: "#d85a30",
    desc: "드래그, 클릭, 테마 변경으로 노는 체험형 쇼케이스",
    also: ["드래그 UI", "파티클 배경", "색상 테마 변경", "AI 제안서"],
  },
] as const;

export const STACK_ITEMS = [
  "Next.js",
  "React Native",
  "TypeScript",
  "OpenAI",
  "Framer Motion",
  "Three.js",
  "Tailwind CSS",
  "Vercel",
  "Supabase",
];

export const THEME_COLORS: Record<
  StyleTheme,
  { bg: string; accent: string; text: string; muted: string }
> = {
  hub: { bg: "#0a0a0c", accent: "#5b4af0", text: "#ffffff", muted: "rgba(255,255,255,0.4)" },
  immersive: { bg: "#080808", accent: "#7c6fff", text: "#ffffff", muted: "rgba(255,255,255,0.45)" },
  intelligent: { bg: "#faf9f6", accent: "#5b4af0", text: "#1a1a1a", muted: "#6b6b6b" },
  cinematic: { bg: "#0c0c0c", accent: "#ef9f27", text: "#f0f0f0", muted: "rgba(255,255,255,0.35)" },
  playful: { bg: "#0f0f0f", accent: "#d85a30", text: "#ffffff", muted: "rgba(255,255,255,0.4)" },
};
