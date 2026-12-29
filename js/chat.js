import { state } from "./state.js";
import { say } from "./ui.js";
import { setupAudio, play } from "./audio.js";
import { supported, listen } from "./speech.js";
import { askJarvis } from "./api.js";

let history = [];

async function answer(text) {
  state.mode = "thinking";
  say(text);
  history = [...history, { role: "user", content: text }].slice(-11);
  try {
    const { reply, audio } = await askJarvis(history);
    history.push({ role: "assistant", content: reply });
    say(reply);
    state.mode = "speaking";
    await play(audio, () => { state.mode = "idle"; });
  } catch (error) {
    history.pop();
    say(error.message);
    state.mode = "idle";
  }
}

export async function talk() {
  if (state.mode !== "idle") return;
  if (!supported) return say("Speech recognition needs Chrome or Edge.");
  state.mode = "starting";
  await setupAudio();
  state.mode = "listening";
  say("Listening…");
  listen({
    onResult: answer,
    onError: code => say("Mic error: " + code),
    onSilence: () => { state.mode = "idle"; },
  });
}
