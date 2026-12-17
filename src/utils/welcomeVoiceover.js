/**
 * Speaks the "Welcome to Veyronix" voiceover using the browser Web Speech API.
 * Uses mixed-case "Veyronix" so speech engines pronounce the brand name naturally
 * rather than spelling out uppercase letters.
 */
export function speakWelcome(onStartCallback) {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    return false;
  }

  try {
    const synth = window.speechSynthesis;
    synth.cancel();

    const utterance = new SpeechSynthesisUtterance("Welcome to Veyronix.");
    utterance.lang = "en-US";
    utterance.rate = 0.95;
    utterance.pitch = 1.0;
    utterance.volume = 1.0;

    const voices = synth.getVoices();
    if (voices && voices.length > 0) {
      const preferred =
        voices.find(
          (v) =>
            v.lang.startsWith("en") &&
            /natural|google|samantha|jenny|aria|daniel|zira/i.test(v.name)
        ) || voices.find((v) => v.lang.startsWith("en"));
      if (preferred) {
        utterance.voice = preferred;
      }
    }

    if (onStartCallback) {
      utterance.onstart = onStartCallback;
    }

    synth.speak(utterance);
    return true;
  } catch {
    return false;
  }
}
