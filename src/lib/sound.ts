type AudioCtor = typeof AudioContext;

let ctx: AudioContext | null = null;
let listening = false;

/**
 * iOS Safari breaks the audio context when the screen is locked or the app is
 * backgrounded: the context becomes "interrupted" (or "suspended"), and often
 * stays silent even after resume() reports "running". The reliable fix is to
 * drop the context whenever the page is hidden and build a fresh one on the
 * next tap, which is a user gesture iOS accepts for starting audio.
 */
function dropContext(): void {
  const old = ctx;
  ctx = null;
  if (old && old.state !== 'closed') {
    try {
      void old.close().catch(() => undefined);
    } catch {
      // ignore: some browsers throw if close() is unsupported
    }
  }
}

function onVisibilityChange(): void {
  if (document.visibilityState === 'hidden') dropContext();
}

function onPageShow(e: PageTransitionEvent): void {
  // Restored from the back/forward cache: the old context is stale.
  if (e.persisted) dropContext();
}

function listenForLifecycle(): void {
  if (listening) return;
  listening = true;
  document.addEventListener('visibilitychange', onVisibilityChange);
  window.addEventListener('pagehide', dropContext);
  window.addEventListener('pageshow', onPageShow);
}

function getContext(): AudioContext | null {
  if (ctx && ctx.state !== 'closed') return ctx;
  ctx = null;
  const w = window as Window & { webkitAudioContext?: AudioCtor };
  const Ctor: AudioCtor | undefined = window.AudioContext ?? w.webkitAudioContext;
  if (!Ctor) return null;
  try {
    ctx = new Ctor();
  } catch {
    return null;
  }
  listenForLifecycle();
  return ctx;
}

/** Test helper: forget the cached audio context and lifecycle listeners. */
export function resetAudioForTests(): void {
  ctx = null;
  if (listening) {
    document.removeEventListener('visibilitychange', onVisibilityChange);
    window.removeEventListener('pagehide', dropContext);
    window.removeEventListener('pageshow', onPageShow);
    listening = false;
  }
}

interface Note {
  freq: number;
  at: number;
  dur: number;
}

function playNotes(notes: readonly Note[], type: OscillatorType, volume: number): boolean {
  const c = getContext();
  if (!c) return false;
  // Anything other than "running" (e.g. "suspended", or iOS's "interrupted")
  // needs a resume. Schedule the notes once it resolves so they start from the
  // live clock instead of a frozen one.
  if (c.state !== 'running') {
    try {
      c.resume().then(
        () => scheduleNotes(c, notes, type, volume),
        () => dropContext(),
      );
    } catch {
      dropContext();
      return false;
    }
    return true;
  }
  scheduleNotes(c, notes, type, volume);
  return true;
}

function scheduleNotes(c: AudioContext, notes: readonly Note[], type: OscillatorType, volume: number): void {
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
