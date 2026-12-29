import { WORKER_URL } from "./config.js";

export async function askJarvis(history) {
  const res = await fetch(WORKER_URL, { method: "POST", body: JSON.stringify(history) });
  if (!res.ok) throw new Error(await res.text());
  return {
    reply: decodeURIComponent(res.headers.get("X-Reply")),
    audio: await res.arrayBuffer(),
  };
}
