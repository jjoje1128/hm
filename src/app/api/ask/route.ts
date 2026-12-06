import { getThingBySlug } from "@/data/things";
import { getLevelMeta } from "@/data/levels";

import { askGemini } from "@/lib/gemini";

export async function POST(request: Request) {
  const { slug, question } = (await request.json().catch(() => ({}))) as {
    slug?: string;
    question?: string;
  };
  const thing = slug ? getThingBySlug(slug) : undefined;
  const q = question?.trim() ?? "";
  if (!thing || !q || q.length > 300) {
    return Response.json({ error: "질문을 300자 이내로 적어 주세요." }, { status: 400 });
  }

  const level = getLevelMeta(thing.level);
  const prompt = [
    `너는 과학 박물관의 친절한 해설 선생님이야. 학생 수준: ${level.label}.`,
    `주제: ${thing.name} — ${thing.summary}`,
    `참고 설명: ${thing.steps.join(" ")}`,
    `학생 질문: ${q}`,
    `${level.label} 학생이 이해할 수 있는 말로, 일상 비유 하나를 넣어 3~5문장 한국어로 답해. 마크다운 기호(**, # 등) 없이 평문으로 써. 모르는 건 지어내지 말고 모른다고 해. 과학적으로 정확하게 쓰고, 흔한 오개념(예: 전자레인지가 분자끼리의 마찰열로 데운다)은 쓰지 마. 비유도 오개념을 심지 않는 것으로 골라(예: 전자레인지를 손 비비기에 비유하지 마). 과학과 관계없는 질문이면 주제로 돌아오도록 부드럽게 안내해.`,
  ].join("\n");

  const answer = await askGemini([{ text: prompt }]);
  if (answer === "nokey") {
    return Response.json({ error: "AI 선생님이 아직 준비 중이에요 (API 키 없음)." }, { status: 503 });
  }
  if (answer === null) {
    return Response.json({ error: "AI 선생님이 잠시 답하기 어려워요. 다시 시도해 주세요." }, { status: 502 });
  }
  return Response.json({ answer: answer.replace(/\*\*/g, "").trim() || "답을 만들지 못했어요. 질문을 조금 바꿔 볼까요?" });
}
