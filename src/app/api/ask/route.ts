import { getThingBySlug } from "@/data/things";
import { getLevelMeta } from "@/data/levels";

// 키는 서버에서만 읽습니다. 브라우저 코드에는 절대 들어가지 않아요.
const MODEL = process.env.GEMINI_MODEL ?? "gemini-3.8-flash";

export async function POST(request: Request) {
  const key = process.env.GEMINI_API_KEY;
  if (!key) {
    return Response.json({ error: "AI 선생님이 아직 준비 중이에요 (API 키 없음)." }, { status: 503 });
  }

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
    `${level.label} 학생이 이해할 수 있는 말로, 일상 비유 하나를 넣어 3~5문장 한국어로 답해. 마크다운 기호(**, # 등) 없이 평문으로 써. 모르는 건 지어내지 말고 모른다고 해. 과학과 관계없는 질문이면 주제로 돌아오도록 부드럽게 안내해.`,
  ].join("\n");

  // 무료 등급은 분당 요청 수 제한이 있어 429·5xx면 잠깐 쉬고 한 번 더 시도합니다.
  let res: Response | undefined;
  for (let attempt = 0; attempt < 2; attempt++) {
    res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`,
      {
        method: "POST",
        headers: { "content-type": "application/json", "x-goog-api-key": key },
        body: JSON.stringify({ contents: [{ parts: [{ text: prompt }] }] }),
      },
    );
    if (res.ok || (res.status !== 429 && res.status < 500)) break;
    await new Promise((r) => setTimeout(r, 2000));
  }
  if (!res?.ok) {
    console.error("Gemini error", res?.status, await res?.text());
    return Response.json({ error: "AI 선생님이 잠시 답하기 어려워요. 다시 시도해 주세요." }, { status: 502 });
  }
  const data = await res.json();

  const answer: string =
    data?.candidates?.[0]?.content?.parts
      ?.filter((p: { thought?: boolean }) => !p.thought)
      .map((p: { text?: string }) => p.text ?? "")
      .join("") ?? "";
  return Response.json({ answer: answer.replace(/\*\*/g, "").trim() || "답을 만들지 못했어요. 질문을 조금 바꿔 볼까요?" });
}
