import { LANGUAGE } from "./config.js";

const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
export const supported = Boolean(Recognition);

export function listen({ onResult, onError, onSilence }) {
  const recognition = new Recognition();
  let heard = "";
  recognition.lang = LANGUAGE;
  recognition.onresult = e => { heard = e.results[0][0].transcript; };
  recognition.onerror = e => onError(e.error);
  recognition.onend = () => (heard ? onResult(heard) : onSilence());
  recognition.start();
}
