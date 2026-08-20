// Web Speech API Text-To-Speech Synthesizer for London Companion

export class LondonVoiceSynthesizer {
  private synth: SpeechSynthesis | null = null;
  private voice: SpeechSynthesisVoice | null = null;

  constructor() {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      this.synth = window.speechSynthesis;
      this.initVoice();
      if (this.synth.onvoiceschanged !== undefined) {
        this.synth.onvoiceschanged = () => this.initVoice();
      }
    }
  }

  private initVoice() {
    if (!this.synth) return;
    const voices = this.synth.getVoices();

    // Prefer British English or clear natural voice matching London persona
    const preferredVoice =
      voices.find((v) => v.lang === "en-GB" || v.name.includes("UK") || v.name.includes("British")) ||
      voices.find((v) => v.lang.startsWith("en")) ||
      voices[0];

    this.voice = preferredVoice || null;
  }

  speak(
    text: string,
    options?: {
      pitch?: number;
      rate?: number;
      onStart?: () => void;
      onEnd?: () => void;
    }
  ) {
    if (!this.synth) return;

    // Cancel any ongoing speech before starting new blurt
    this.synth.cancel();

    const cleanText = text.replace(/[*_#`[\]()]/g, ""); // Strip markdown formatting symbols for natural vocalization
    const utterance = new SpeechSynthesisUtterance(cleanText);

    if (this.voice) {
      utterance.voice = this.voice;
    }

    utterance.pitch = options?.pitch ?? 1.0;
    utterance.rate = options?.rate ?? 0.95; // Slightly measured rate for scholarly persona

    if (options?.onStart) {
      utterance.onstart = options.onStart;
    }
    if (options?.onEnd) {
      utterance.onend = options.onEnd;
    }

    this.synth.speak(utterance);
  }

  stop() {
    if (this.synth) {
      this.synth.cancel();
    }
  }
}

export const londonVoice = new LondonVoiceSynthesizer();
