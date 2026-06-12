import {
  PROPOSAL_SYSTEM,
  createStreamResponse,
  streamChat,
} from "@/lib/openai";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";

export async function POST(req: Request) {
  const ip = getClientIp(req);
  if (!checkRateLimit(ip)) {
    return Response.json(
      { error: "잠시 후 다시 시도해주세요. (1분에 5회 제한)" },
      { status: 429 }
    );
  }

  if (!process.env.OPENAI_API_KEY) {
    return Response.json(
      { error: "AI 서비스가 아직 설정되지 않았어요." },
      { status: 503 }
    );
  }

  try {
    const { name, business, features, budget } = await req.json();
    const prompt = `이름: ${name || "고객"}
업종: ${business || "미정"}
원하는 기능: ${features?.join?.(", ") || "미정"}
예산: ${budget || "미정"}만원`;

    const stream = await streamChat(PROPOSAL_SYSTEM, prompt, 500);
    return createStreamResponse(stream);
  } catch {
    return Response.json({ error: "생성 중 오류가 발생했어요." }, { status: 500 });
  }
}
