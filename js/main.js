import { Orb } from "./orb.js";
import { SpeechRecognizer } from "./speech.js";
import { ChatClient } from "./chat.js";

const canvas = document.querySelector("#orb");
const status = document.querySelector("#status");
const orb = new Orb(canvas);
const chat = new ChatClient();
let recognizer;
let listening = false;
let speaking = false;
let analyser;
let audioContext;

function setStatus(text) {
  status.textContent = text;
}

async function startListening() {
  if (listening || speaking) return;
  try {
    recognizer ||= new SpeechRecognizer(
      async (text, isFinal) => {
        if (!isFinal) {
          setStatus(text);
          return;
        }
        setStatus(`Heard: ${text}`);
        try {
          const answer = await chat.send(text);
          await playSpeech(answer);
        } catch (error) {
          setStatus(error.message);
        }
      },
      () => {
        listening = true;
        orb.setListening(true);
        setStatus("Listening...");
      },
      () => {
        listening = false;
        orb.setListening(false);
      },
      (error) => setStatus(error === "not-allowed"
        ? "Microphone permission was denied."
        : `Speech error: ${error}`)
    );
    recognizer.start();
  } catch (error) {
    setStatus(error.message);
  }
}

async function playSpeech(text) {
  try {
    setStatus("Speaking...");
    const url = await chat.speak(text);
    const audio = new Audio(url);
    speaking = true;
    orb.setSpeaking(true);

    try {
      audioContext ||= new AudioContext();
      const source = audioContext.createMediaElementSource(audio);
      analyser ||= audioContext.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);
      analyser.connect(audioContext.destination);
      const levels = new Uint8Array(analyser.frequencyBinCount);
      const updateLevel = () => {
        if (!speaking) return;
        analyser.getByteFrequencyData(levels);
        const average = levels.reduce((sum, value) => sum + value, 0) / levels.length;
        orb.setLevel(average / 255);
        requestAnimationFrame(updateLevel);
      };
      updateLevel();
    } catch {
      // Visual playback still works even if Web Audio visualization is unavailable.
    }

    audio.onended = () => {
      speaking = false;
      orb.setSpeaking(false);
      orb.setLevel(0);
      URL.revokeObjectURL(url);
      setStatus("Tap the orb and speak.");
    };
    await audio.play();
  } catch (error) {
    speaking = false;
    orb.setSpeaking(false);
    setStatus(error.message);
  }
}

canvas.addEventListener("click", startListening);
canvas.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    startListening();
  }
});

canvas.addEventListener("dblclick", () => {
  if (window.speechSynthesis) window.speechSynthesis.cancel();
});
