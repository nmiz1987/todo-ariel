export function canSpeak(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window &&
    typeof window.SpeechSynthesisUtterance === 'function';
}

function findHebrewVoice(): SpeechSynthesisVoice | undefined {
  const voices = window.speechSynthesis.getVoices();
  return voices.find((v) => v.lang.toLowerCase().startsWith('he') || v.lang.toLowerCase().startsWith('iw'));
}

/** Reads the text aloud in Hebrew. Returns false when the browser cannot speak. */
export function speak(text: string): boolean {
  if (!canSpeak()) return false;
  const synth = window.speechSynthesis;
  synth.cancel();
  const utterance = new window.SpeechSynthesisUtterance(text);
  utterance.lang = 'he-IL';
  utterance.rate = 0.9;
  utterance.pitch = 1.1;
  const voice = findHebrewVoice();
  if (voice) utterance.voice = voice;
  synth.speak(utterance);
  return true;
}
