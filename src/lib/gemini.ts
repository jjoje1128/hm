// 서버 전용: Gemini 호출을 한곳에 모읍니다. 키는 브라우저로 나가지 않아요.
// 3.8-flash는 답이 50~70초 걸리고 혼잡(503)·한도(429)가 잦아 1~3초에 답하는 3.5-flash를 씁니다.
// 첫 모델이 혼잡하거나 한도에 걸리면 기다리지 않고 바로 다음 모델로 넘어갑니다.
const MODELS = [process.env.GEMINI_MODEL ?? "gemini-3.5-flash", "gemini-3.5-flash-lite"];

type Part = { text: string } | { inline_data: { mime_type: string; data: string } };

/** 결과 텍스트를 돌려줍니다. 키가 없으면 "nokey", 실패하면 null. json=true면 JSON 응답을 요청합니다. */
export async function askGemini(parts: Part[], json = false): Promise<string | null | "nokey"> {
  const key = process.env.GEMINI_API_KEY;
  if (!key) return "nokey";
  const body = JSON.stringify({
    contents: [{ parts }],
    generationConfig: { thinkingConfig: { thinkingLevel: "low" }, ...(json ? { responseMimeType: "application/json" } : {}) },
  });
  let res: Response | undefined;
  for (const [i, model] of MODELS.entries()) {
    // 첫 모델이 붐비면 20초 넘게 걸리기도 해서, 7초 안에 답이 없으면 다음 모델로 넘어갑니다.
    const last = i === MODELS.length - 1;
    try {
      res = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`, {
        method: "POST",
        headers: { "content-type": "application/json", "x-goog-api-key": key },
        body,
        signal: last ? undefined : AbortSignal.timeout(7000),
      });
    } catch {
      continue;
    }
    if (res.ok || (res.status !== 429 && res.status < 500)) break;
  }
  if (!res?.ok) {
    console.error("Gemini error", res?.status, await res?.text());
    return null;
  }
  const data = await res.json().catch(() => null);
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
