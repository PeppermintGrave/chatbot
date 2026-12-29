import { CHAT_MODEL, PERSONA } from "./config.js";

export async function think(history, key) {
  const res = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      model: CHAT_MODEL,
      reasoning_effort: "low",
      max_completion_tokens: 1000,
      messages: [{ role: "system", content: PERSONA }, ...history],
    }),
  });
  if (!res.ok) throw new Error(`Groq ${res.status}: ${(await res.text()).slice(0, 200)}`);
  return (await res.json()).choices[0].message.content;
}
