import {
  COPY_SYSTEM,
  createStreamResponse,
  streamChat,
} from "@/lib/openai";
import { checkRateLimit, getClientIp } from "@/lib/rateLimit";
import { getVibeById, type VibeId } from "@/lib/vibeStyles";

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
      { error: "AI 서비스가 아직 설정되지 않았어요. 관리자에게 문의해주세요." },
      { status: 503 }
    );
  }

  try {
    const { business, vibe } = await req.json();
    if (!business?.trim()) {
      return Response.json({ error: "업종을 입력해주세요." }, { status: 400 });
    }

    const vibeStyle = getVibeById((vibe as VibeId) || "minimal");
    const prompt = `업종: ${business.trim()}
원하는 홈페이지 느낌: ${vibeStyle.label} (${vibeStyle.desc})
톤 가이드: ${vibeStyle.prompt}`;

    const stream = await streamChat(COPY_SYSTEM, prompt, 300);
    return createStreamResponse(stream);
  } catch {
    return Response.json(
      { error: "생성 중 오류가 발생했어요. 다시 시도해주세요." },
      { status: 500 }
    );
  }
}
