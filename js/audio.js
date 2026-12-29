let context, analyser, samples;

export async function setupAudio() {
  if (context) return context.resume();
  context = new AudioContext();
  analyser = context.createAnalyser();
  analyser.fftSize = 256;
  samples = new Uint8Array(analyser.fftSize);
  // Android can't share the mic with speech recognition, so only tap it on desktop
  if (!/Android/i.test(navigator.userAgent)) {
    try {
      const mic = await navigator.mediaDevices.getUserMedia({ audio: true });
      context.createMediaStreamSource(mic).connect(analyser);
    } catch {}
  }
}

// Loudness from 0 to 1
export function volume() {
  if (!analyser) return 0;
  analyser.getByteTimeDomainData(samples);
  let sum = 0;
  for (const x of samples) sum += ((x - 128) / 128) ** 2;
  return Math.min(1, Math.sqrt(sum / samples.length) * 4);
}

export async function play(buffer, onEnd) {
  const source = context.createBufferSource();
  source.buffer = await context.decodeAudioData(buffer);
  source.connect(analyser);
  source.connect(context.destination);
  source.onended = onEnd;
  source.start();
}
