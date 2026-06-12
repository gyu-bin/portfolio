type PhoneProps = {
  platform: "ios" | "android";
};

function IOSMock() {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-[1.4rem] bg-[#121212]">
      <div className="flex items-center justify-between px-4 pt-3 pb-2">
        <span className="text-[10px] text-white/50">9:41</span>
        <div className="h-5 w-16 rounded-full bg-black" />
        <span className="text-[10px] text-white/50">●●●</span>
      </div>
      <div className="px-4 pb-2">
        <p className="text-sm font-semibold text-white">오늘의 일정</p>
        <p className="text-[10px] text-white/40">3월 12일 수요일</p>
      </div>
      <div className="flex-1 space-y-2 overflow-hidden px-3">
        {[
          { time: "10:00", title: "미팅", color: "#ef9f27" },
          { time: "14:30", title: "디자인 리뷰", color: "#7c6fff" },
          { time: "18:00", title: "푸시 알림 테스트", color: "#1d9e75" },
        ].map((item) => (
          <div
            key={item.title}
            className="flex items-center gap-2 rounded-xl bg-white/[0.06] p-2.5"
          >
            <div
              className="h-8 w-1 rounded-full"
              style={{ background: item.color }}
            />
            <div>
              <p className="text-[11px] font-medium text-white">{item.title}</p>
              <p className="text-[9px] text-white/35">{item.time}</p>
            </div>
          </div>
        ))}
      </div>
      <div className="flex justify-around border-t border-white/10 py-2.5">
        {["홈", "검색", "알림", "설정"].map((tab, i) => (
          <span
            key={tab}
            className={`text-[9px] ${i === 0 ? "text-[#ef9f27]" : "text-white/30"}`}
          >
            {tab}
          </span>
        ))}
      </div>
    </div>
  );
}

function AndroidMock() {
  return (
    <div className="flex h-full flex-col overflow-hidden rounded-[1.2rem] bg-[#1a1a1a]">
      <div className="flex items-center gap-2 px-3 pt-2 pb-1">
        <div className="h-1.5 w-1.5 rounded-full bg-[#ef9f27]" />
        <span className="text-[9px] text-white/40">React Native · Expo</span>
      </div>
      <div className="mx-3 mb-2 rounded-xl bg-gradient-to-br from-[#ef9f27]/25 to-transparent p-3">
        <p className="text-xs font-semibold text-white">실시간 알림</p>
        <p className="mt-1 text-[10px] leading-relaxed text-white/50">
          백그라운드에서도 바로 전달
        </p>
      </div>
      <div className="flex-1 space-y-2 px-3">
        {["주문이 접수됐어요", "새 메시지 2건", "예약 30분 전"].map((msg) => (
          <div
            key={msg}
            className="flex items-center gap-2 rounded-lg border border-white/[0.06] bg-white/[0.04] px-2.5 py-2"
          >
            <div className="h-6 w-6 rounded-full bg-[#ef9f27]/20" />
            <p className="text-[10px] text-white/70">{msg}</p>
          </div>
        ))}
      </div>
      <div className="mx-auto mb-2 h-1 w-10 rounded-full bg-white/20" />
    </div>
  );
}

export function PhoneMockup({ platform }: PhoneProps) {
  const isIOS = platform === "ios";

  return (
    <div className="flex flex-col items-center">
      <div
        className={`relative shadow-2xl ${
          isIOS
            ? "h-[340px] w-[168px] rounded-[2.2rem] border-[3px] border-white/15 bg-[#0a0a0a] p-2"
            : "h-[340px] w-[168px] rounded-[1.6rem] border-2 border-white/10 bg-[#111] p-1.5"
        }`}
      >
        {isIOS ? <IOSMock /> : <AndroidMock />}
      </div>
      <p className="mt-3 text-xs tracking-wide text-white/35">
        {isIOS ? "iOS" : "Android"}
      </p>
    </div>
  );
}

export function MobileBrowserMockup() {
  return (
    <div className="w-[132px] overflow-hidden rounded-[1.4rem] border-2 border-[#ef9f27]/35 bg-[#111] shadow-xl">
      <div className="bg-black px-3 pt-2 pb-1 text-center">
        <div className="mx-auto h-1 w-8 rounded-full bg-white/15" />
      </div>
      <div className="border-b border-white/10 bg-white/[0.04] px-2 py-1.5 text-center text-[8px] text-white/30">
        m.yoursite.com
      </div>
      <div className="space-y-2 p-3">
        <div className="h-1.5 w-12 rounded bg-[#ef9f27]/50" />
        <div className="h-3 w-full rounded bg-white/10" />
        <div className="h-2 w-4/5 rounded bg-white/[0.06]" />
        <div className="mt-3 h-6 w-full rounded-full bg-[#ef9f27] text-center text-[8px] leading-6 text-black">
          시작
        </div>
      </div>
    </div>
  );
}

export function BrowserMockup() {
  return (
    <div className="w-full max-w-md overflow-hidden rounded-xl border border-[#ef9f27]/30 bg-[#111] shadow-xl">
      <div className="flex items-center gap-2 border-b border-white/10 bg-white/[0.04] px-4 py-3">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/15" />
        </div>
        <div className="flex-1 rounded-md bg-white/[0.06] px-3 py-1 text-center text-[10px] text-white/30">
          your-service.com
        </div>
      </div>
      <div className="p-6">
        <div className="mb-4 h-2 w-20 rounded bg-[#ef9f27]/40" />
        <div className="mb-2 h-6 w-3/4 rounded bg-white/10" />
        <div className="mb-6 h-4 w-1/2 rounded bg-white/[0.06]" />
        <div className="grid grid-cols-3 gap-2">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="aspect-video rounded-lg bg-white/[0.05]"
              style={{ opacity: 1 - n * 0.15 }}
            />
          ))}
        </div>
        <div className="mt-5 inline-flex rounded-full bg-[#ef9f27] px-4 py-2 text-xs font-medium text-black">
          시작하기
        </div>
      </div>
    </div>
  );
}

export function QuizMockup() {
  return (
    <div className="w-full max-w-sm overflow-hidden rounded-2xl border border-[#ef9f27]/25 bg-gradient-to-b from-white/[0.06] to-transparent p-6">
      <p className="text-xs text-[#ef9f27]">1 / 5</p>
      <p className="mt-3 text-xl font-bold text-white">
        나에게 맞는
        <br />
        스타일은?
      </p>
      <div className="mt-6 space-y-2">
        {["미니멀", "감성적인", "트렌디한"].map((opt, i) => (
          <div
            key={opt}
            className={`rounded-xl border px-4 py-3 text-sm ${
              i === 1
                ? "border-[#ef9f27]/50 bg-[#ef9f27]/10 text-white"
                : "border-white/10 text-white/50"
            }`}
          >
            {opt}
          </div>
        ))}
      </div>
      <p className="mt-5 text-center text-[10px] text-white/25">
        12,847명이 함께 했어요
      </p>
    </div>
  );
}
