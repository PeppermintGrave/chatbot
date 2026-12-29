const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers": "Content-Type",
  "Access-Control-Allow-Methods": "POST, OPTIONS"
};

export default {
  async fetch(request, env) {
    if (request.method === "OPTIONS") {
      return new Response(null, { headers: corsHeaders });
    }

    const url = new URL(request.url);
    if (request.method !== "POST") {
      return json({ error: "Method not allowed" }, 405);
    }

    try {
      if (url.pathname === "/chat") {
        if (!env.GROQ_API_KEY) throw new Error("GROQ_API_KEY is not configured.");
        const body = await request.json();
        const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${env.GROQ_API_KEY}`,
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            model: "llama-3.3-70b-versatile",
            messages: body.messages
          })
        });
        if (!response.ok) {
          throw new Error(await upstreamError(response));
        }
        return new Response(await response.text(), {
          headers: { ...corsHeaders, "Content-Type": "application/json" }
        });
      }

      if (url.pathname === "/tts") {
        if (!env.FISH_API_KEY) throw new Error("FISH_API_KEY is not configured.");
        const body = await request.json();
        const response = await fetch("https://api.fish.audio/v1/tts", {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${env.FISH_API_KEY}`,
            "Content-Type": "application/json",
            "Accept": "audio/mpeg"
          },
          body: JSON.stringify({
            text: body.text,
            format: "mp3"
          })
        });
        if (!response.ok) {
          throw new Error(await upstreamError(response));
        }
        return new Response(await response.arrayBuffer(), {
          headers: { ...corsHeaders, "Content-Type": "audio/mpeg" }
        });
      }

      return json({ error: "Not found" }, 404);
    } catch (error) {
      return json({ error: error.message || "Unexpected server error" }, 500);
    }
  }
};

function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: { ...corsHeaders, "Content-Type": "application/json" }
  });
}

async function upstreamError(response) {
  try {
    const data = await response.json();
    return data.error?.message || data.message || `Upstream returned ${response.status}`;
  } catch {
    return `Upstream returned ${response.status}`;
  }
}
