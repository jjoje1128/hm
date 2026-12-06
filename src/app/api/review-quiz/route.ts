import { getLevelMeta } from "@/data/levels";
import { getThingBySlug, type QuizQuestion } from "@/data/things";
import { askGemini, parseJson } from "@/lib/gemini";

// AI 맞춤 복습 퀴즈: 내가 읽은 주제와 AI에게 한 질문으로 객관식 3문제를 만듭니다.
// 기록은 브라우저가 본인 것만(RLS) 읽어서 보내고, 서버는 저장하지 않아요.
type Q = QuizQuestion & { slug?: string };

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as { slugs?: unknown; questions?: unknown };
  const things = (Array.isArray(body.slugs) ? body.slugs : [])
    .slice(0, 8)
    .map((s) => (typeof s === "string" ? getThingBySlug(s) : undefined))
    .filter((t) => t !== undefined);
  const asked = (Array.isArray(body.questions) ? body.questions : [])
    .filter((q): q is string => typeof q === "string")
    .slice(0, 5)
    .map((q) => q.slice(0, 300));
  if (!things.length) {
    return Response.json({ error: "먼저 주제를 몇 개 읽어 보세요. 읽은 주제로 퀴즈를 만들어요." }, { status: 400 });
  }

  const prompt = [
    "너는 과학 박물관의 친절한 선생님이야. 학생이 최근 공부한 주제로 복습 퀴즈를 내 줘.",
    "학생이 공부한 주제:",
    ...things.map((t) => `- ${t.slug} | ${t.name} (${getLevelMeta(t.level).label}): ${t.summary} ${t.steps.join(" ")}`),
    asked.length ? `학생이 AI 선생님에게 했던 질문(헷갈려한 부분): ${asked.join(" / ")}` : "",
    "규칙: 객관식 3문제. 서로 다른 주제에서 내되, 질문 기록이 있으면 그 헷갈린 부분을 한 문제 이상 다뤄.",
    "각 주제의 학년 수준에 맞는 말로, 보기 4개 중 정답은 1개, 해설은 1~2문장. 과학적으로 정확하게 써.",
    '반드시 JSON으로만 답해: {"questions":[{"slug":"주제 slug","question":"…","options":["…","…","…","…"],"answerIndex":0,"explanation":"…"}]}',
  ].join("\n");

  const text = await askGemini([{ text: prompt }], true);
  if (text === "nokey") return Response.json({ error: "AI 선생님이 아직 준비 중이에요 (API 키 없음)." }, { status: 503 });
  const out = (text ? parseJson<{ questions?: Q[] }>(text) : null)?.questions ?? [];
  const valid = out
    .filter(
      (q) =>
        typeof q?.question === "string" &&
        Array.isArray(q.options) &&
        q.options.length === 4 &&
        q.options.every((o) => typeof o === "string") &&
        Number.isInteger(q.answerIndex) &&
        q.answerIndex >= 0 &&
        q.answerIndex < 4,
    )
    .slice(0, 3)
    .map((q) => ({ ...q, explanation: String(q.explanation ?? ""), slug: getThingBySlug(q.slug ?? "") ? q.slug : undefined }));
  if (valid.length < 3) {
    return Response.json({ error: "퀴즈를 만들지 못했어요. 다시 눌러 주세요." }, { status: 502 });
  }
  return Response.json({ questions: valid });
}
