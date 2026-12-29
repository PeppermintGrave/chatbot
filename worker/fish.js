import { VOICE_ID, VOICE_MODEL } from "./config.js";

export async function speak(words, key) {
  const res = await fetch("https://api.fish.audio/v1/tts", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json", model: VOICE_MODEL },
    body: JSON.stringify({ text: words, reference_id: VOICE_ID, format: "mp3" }),
  });
  if (!res.ok) throw new Error(`Fish ${res.status}: ${(await res.text()).slice(0, 200)}`);
  return res.body;
}
