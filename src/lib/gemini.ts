// 서버 전용: Gemini 호출을 한곳에 모읍니다. 키는 브라우저로 나가지 않아요.
const MODEL = process.env.GEMINI_MODEL ?? "gemini-3.8-flash";

type Part = { text: string } | { inline_data: { mime_type: string; data: string } };

/** 결과 텍스트를 돌려줍니다. 키가 없으면 "nokey", 실패하면 null. json=true면 JSON 응답을 요청합니다. */
export async function askGemini(parts: Part[], json = false): Promise<string | null | "nokey"> {
  const key = process.env.GEMINI_API_KEY;
  if (!key) return "nokey";
  const body = JSON.stringify({
    contents: [{ parts }],
    generationConfig: { thinkingConfig: { thinkingLevel: "low" }, ...(json ? { responseMimeType: "application/json" } : {}) },
  });
  // 무료 등급은 분당 요청 수 제한이 있어 429·5xx면 잠깐 쉬고 한 번 더 시도합니다.
  let res: Response | undefined;
  for (let attempt = 0; attempt < 2; attempt++) {
    res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`, {
      method: "POST",
      headers: { "content-type": "application/json", "x-goog-api-key": key },
      body,
    });
    if (res.ok || (res.status !== 429 && res.status < 500)) break;
    await new Promise((r) => setTimeout(r, 2000));
  }
  if (!res?.ok) {
    console.error("Gemini error", res?.status, await res?.text());
    return null;
  }
  const data = await res.json();
  const text: string =
    data?.candidates?.[0]?.content?.parts
      ?.filter((p: { thought?: boolean }) => !p.thought)
      .map((p: { text?: string }) => p.text ?? "")
      .join("") ?? "";
  return text.trim();
}

/** 코드 블록으로 감싸 오는 경우까지 JSON으로 읽습니다. */
export function parseJson<T>(text: string): T | null {
  try {
    return JSON.parse(text.replace(/^```(?:json)?\s*|\s*```$/g, "")) as T;
  } catch {
    return null;
  }
}
