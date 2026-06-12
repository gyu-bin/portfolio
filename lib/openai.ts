import OpenAI from "openai";

export const OPENAI_MODEL = "gpt-5.4-mini";

function getOpenAI() {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    throw new Error("OPENAI_API_KEY is not set");
  }
  return new OpenAI({ apiKey });
}

export const COPY_SYSTEM = `당신은 마케팅 카피라이터입니다.
업종과 원하는 홈페이지 느낌(톤)을 받으면 그 비즈니스의 홈페이지 히어로 카피를 만듭니다.
느낌에 맞는 단어 선택과 문장 길이를 반드시 따르세요.
형식:
- 메인 헤드라인 (12자 이내, 임팩트)
- 서브 헤드라인 (20자 이내, 혜택)
- 버튼 문구 (6자 이내)
한국어. 마크다운 금지. 군더더기 금지. 라벨 외 설명 금지.`;

export const PROPOSAL_SYSTEM = `당신은 Next.js + React Native + AI 연동 전문 프리랜서 개발자입니다.
클라이언트 정보를 받아 현실적이고 친절한 프로젝트 제안서를 작성합니다.
- 예산 범위: 랜딩·웹 50~200만원, 앱 100~500만원
- 앱은 스토어 심사·반려 대응으로 웹보다 일정이 더 걸릴 수 있음을 솔직히 안내
- AI 연동 추가 시 +30~50만원
- 언제나 현실적이고 솔직하게
형식:
[이름]님을 위한 제안서
프로젝트명: ...
핵심 기능 3가지: ...
예상 기간: ...
예상 단가: ...
권장 스택: ...
다음 단계: 의뢰 메일로 상세 상담
한국어. 마크다운 금지. 짧고 명확하게.`;

export async function streamChat(
  system: string,
  user: string,
  maxTokens: number
) {
  return getOpenAI().chat.completions.create({
    model: OPENAI_MODEL,
    messages: [
      { role: "system", content: system },
      { role: "user", content: user },
    ],
    max_completion_tokens: maxTokens,
    stream: true,
  });
}

export function createStreamResponse(
  stream: AsyncIterable<OpenAI.Chat.Completions.ChatCompletionChunk>
) {
  const encoder = new TextEncoder();
  const readable = new ReadableStream({
    async start(controller) {
      try {
        for await (const chunk of stream) {
          const text = chunk.choices[0]?.delta?.content;
          if (text) controller.enqueue(encoder.encode(text));
        }
        controller.close();
      } catch (error) {
        controller.error(error);
      }
    },
  });

  return new Response(readable, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-cache",
    },
  });
}
