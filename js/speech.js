export class SpeechRecognizer {
  constructor(onResult, onStart, onEnd, onError) {
    const Recognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!Recognition) {
      throw new Error("Speech recognition is not supported. Use Chrome or Edge.");
    }

    this.recognition = new Recognition();
    this.recognition.continuous = false;
    this.recognition.interimResults = true;
    this.recognition.lang = "en-US";
    this.recognition.onresult = (event) => {
      let finalText = "";
      let interimText = "";
      for (let i = event.resultIndex; i < event.results.length; i++) {
        const text = event.results[i][0].transcript;
        if (event.results[i].isFinal) finalText += text;
        else interimText += text;
      }
      onResult(finalText || interimText, Boolean(finalText));
    };
    this.recognition.onstart = onStart;
    this.recognition.onend = onEnd;
    this.recognition.onerror = (event) => onError(event.error);
  }

  start() {
    this.recognition.start();
  }

  stop() {
    this.recognition.stop();
  }
}
