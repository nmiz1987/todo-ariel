type AudioCtor = typeof AudioContext;

let ctx: AudioContext | null = null;

function getContext(): AudioContext | null {
  if (ctx) return ctx;
  const w = window as Window & { webkitAudioContext?: AudioCtor };
  const Ctor: AudioCtor | undefined = window.AudioContext ?? w.webkitAudioContext;
  if (!Ctor) return null;
  try {
    ctx = new Ctor();
  } catch {
    return null;
  }
  return ctx;
}

/** Test helper: forget the cached audio context. */
export function resetAudioForTests(): void {
  ctx = null;
}

interface Note {
  freq: number;
  at: number;
  dur: number;
}

function playNotes(notes: readonly Note[], type: OscillatorType, volume: number): boolean {
  const c = getContext();
  if (!c) return false;
  if (c.state === 'suspended') void c.resume();
  const start = c.currentTime + 0.01;
  for (const note of notes) {
    const osc = c.createOscillator();
    const gain = c.createGain();
    const t0 = start + note.at;
    const t1 = t0 + note.dur;
    osc.type = type;
    osc.frequency.setValueAtTime(note.freq, t0);
    gain.gain.setValueAtTime(0.0001, t0);
    gain.gain.exponentialRampToValueAtTime(volume, t0 + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, t1);
    osc.connect(gain);
    gain.connect(c.destination);
    osc.start(t0);
    osc.stop(t1 + 0.05);
  }
  return true;
}

/** Bright two-note chime when a task is marked done. */
export function playCheck(): boolean {
  return playNotes(
    [
      { freq: 880, at: 0, dur: 0.18 },
      { freq: 1318.51, at: 0.09, dur: 0.32 },
    ],
    'sine',
    0.2,
  );
}

/** Soft descending tone when a task is unmarked. */
export function playUncheck(): boolean {
  return playNotes(
    [
      { freq: 523.25, at: 0, dur: 0.14 },
      { freq: 392, at: 0.08, dur: 0.2 },
    ],
    'triangle',
    0.14,
  );
}

/** A short, cheerful original tune for finishing every task. */
export function playMelody(): boolean {
  const C5 = 523.25;
  const D5 = 587.33;
  const E5 = 659.25;
  const G5 = 783.99;
  const A5 = 880;
  const C6 = 1046.5;
  const beat = 0.16;
  const tune: [number, number][] = [
    [C5, 1], [E5, 1], [G5, 1], [C6, 2],
    [A5, 1], [G5, 1], [E5, 1], [G5, 2],
    [D5, 1], [E5, 1], [G5, 1], [C6, 4],
  ];
  const notes: Note[] = [];
  let at = 0.35;
  for (const [freq, beats] of tune) {
    notes.push({ freq, at, dur: beat * beats * 0.95 });
    at += beat * beats;
  }
  return playNotes(notes, 'triangle', 0.18);
}
