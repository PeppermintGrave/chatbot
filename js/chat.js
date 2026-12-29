import { WORKER_URL } from "./config.js";

export class ChatClient {
  constructor() {
    this.messages = [
      {
        role: "system",
        content: "You are JARVIS, a concise, calm, capable AI assistant. Answer clearly and briefly."
      }
    ];
  }

  async send(text) {
    this.messages.push({ role: "user", content: text });
    const response = await fetch(`${WORKER_URL.replace(/\/$/, "")}/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: this.messages })
    });

    if (!response.ok) {
      throw new Error(await this.readError(response));
    }

    const data = await response.json();
    const answer = data.choices?.[0]?.message?.content?.trim();
    if (!answer) throw new Error("The assistant returned an empty response.");
    this.messages.push({ role: "assistant", content: answer });
    return answer;
  }

  async speak(text) {
    const response = await fetch(`${WORKER_URL.replace(/\/$/, "")}/tts`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ text })
    });
    if (!response.ok) {
      throw new Error(await this.readError(response));
    }
    return URL.createObjectURL(await response.blob());
  }

  async readError(response) {
    try {
      const data = await response.json();
      return data.error || `Request failed (${response.status})`;
    } catch {
      return `Request failed (${response.status})`;
    }
  }
}
