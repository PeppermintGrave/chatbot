import { cors, text } from "./http.js";
import { cleanHistory } from "./history.js";
import { think } from "./groq.js";
import { speak } from "./fish.js";

export default {
  async fetch(req, env) {
    if (req.method === "OPTIONS") return new Response(null, { headers: cors });
    if (req.method !== "POST") return text("JARVIS is online.", 200);
    const body = await req.text();
    if (body.length > 6000) return text("That conversation is too long. Refresh the page.", 413);
    try {
      const reply = await think(cleanHistory(body), env.GROQ_API_KEY);
      const audio = await speak(reply, env.FISH_API_KEY);
      return new Response(audio, {
        headers: { ...cors, "Content-Type": "audio/mpeg", "X-Reply": encodeURIComponent(reply) },
      });
    } catch (error) {
      return text(error.message, 502);
    }
  },
};
