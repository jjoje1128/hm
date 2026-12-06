import { LEVELS, getLevelMeta, type Level } from "@/data/levels";
import { getAllThings } from "@/data/things";
import { askGemini, parseJson } from "@/lib/gemini";

// 사진 질문: 사진 속 물건의 이름과 작동 원리를 알려 주고, 관련 주제를 이어 줍니다.
const topics = getAllThings().filter((t) => t.level !== "university");
const topicList = topics.map((t) => `${t.slug}:${t.name}`).join(", ");
const slugs = new Set(topics.map((t) => t.slug));

type Answer = { name?: string; principle?: string; related?: string[] };

export async function POST(request: Request) {
  const { image, level } = (await request.json().catch(() => ({}))) as { image?: string; level?: string };
  const m = image?.match(/^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=]+)$/);
  if (!m || m[2].length > 2_000_000) {
    return Response.json({ error: "사진을 다시 골라 주세요 (2MB 이하 JPG·PNG)." }, { status: 400 });
  }
  const lv = getLevelMeta((LEVELS.some((l) => l.id === level) ? level : "middle") as Level);

  const prompt = [
    `너는 과학 박물관의 친절한 해설 선생님이야. 학생 수준: ${lv.label}.`,
    "사진 속 가장 눈에 띄는 물건이나 현상이 무엇인지 알아내고, 그것이 어떤 과학 원리로 작동하는지 설명해.",
    `${lv.label} 학생이 이해할 수 있는 말로, 일상 비유 하나를 넣어 3~5문장 한국어 평문으로 써. 확실하지 않으면 '~로 보여요'처럼 말해.`,
    "과학적으로 정확하게 쓰고, 흔한 오개념(예: 전자레인지가 분자끼리의 마찰열로 데운다)은 쓰지 마. 비유도 오개념을 심지 않는 것으로 골라(예: 전자레인지를 손 비비기에 비유하지 마).",
    "사람의 얼굴이나 개인 정보는 언급하지 마. 과학과 관계없는 사진이면 그렇다고 짧게 말해.",
    `아래 주제 목록에서 관련 깊은 주제를 0~3개 골라 slug로 적어. 목록: ${topicList}`,
    '반드시 JSON으로만 답해: {"name": "물건 이름", "principle": "설명", "related": ["slug", ...]}',
  ].join("\n");

  const text = await askGemini([{ inline_data: { mime_type: m[1], data: m[2] } }, { text: prompt }], true);
  if (text === "nokey") return Response.json({ error: "AI 선생님이 아직 준비 중이에요 (API 키 없음)." }, { status: 503 });
  const a = text ? parseJson<Answer>(text) : null;
  if (!a?.principle) {
    return Response.json({ error: "AI 선생님이 잠시 답하기 어려워요. 다시 시도해 주세요." }, { status: 502 });
  }
  return Response.json({
    name: (a.name ?? "").slice(0, 60),
    principle: a.principle.replace(/\*\*/g, "").trim(),
    related: (a.related ?? []).filter((s) => slugs.has(s)).slice(0, 3),
  });
}
