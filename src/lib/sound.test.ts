import { playCheck, playMelody, playUncheck, resetAudioForTests } from './sound';

function makeParam() {
  return {
    setValueAtTime: vi.fn(),
    exponentialRampToValueAtTime: vi.fn(),
  };
}

function makeFakeContext(state: AudioContextState = 'running') {
  const oscillators: Array<{ start: ReturnType<typeof vi.fn>; stop: ReturnType<typeof vi.fn>; type: string }> = [];
  const ctx = {
    state,
    currentTime: 1,
    destination: {},
    resume: vi.fn(() => Promise.resolve()),
    createOscillator: vi.fn(() => {
      const osc = { type: '', frequency: makeParam(), connect: vi.fn(), start: vi.fn(), stop: vi.fn() };
      oscillators.push(osc);
      return osc;
    }),
    createGain: vi.fn(() => ({ gain: makeParam(), connect: vi.fn() })),
  };
  return { ctx, oscillators };
}

const w = window as unknown as Record<string, unknown>;

beforeEach(() => {
  resetAudioForTests();
  delete w.AudioContext;
  delete w.webkitAudioContext;
});

it('does nothing when Web Audio is unavailable', () => {
  expect(playCheck()).toBe(false);
  expect(playUncheck()).toBe(false);
  expect(playMelody()).toBe(false);
});

it('plays notes and reuses a single audio context', () => {
  const { ctx, oscillators } = makeFakeContext();
  const Ctor = vi.fn(function () {
    return ctx;
  });
  w.AudioContext = Ctor;

  expect(playCheck()).toBe(true);
  expect(oscillators).toHaveLength(2);
  expect(oscillators[0].type).toBe('sine');

  expect(playUncheck()).toBe(true);
  expect(oscillators).toHaveLength(4);
  expect(oscillators[3].type).toBe('triangle');

  expect(playMelody()).toBe(true);
  expect(oscillators.length).toBeGreaterThan(10);
  expect(oscillators.every((o) => o.start.mock.calls.length === 1 && o.stop.mock.calls.length === 1)).toBe(true);

  expect(Ctor).toHaveBeenCalledTimes(1);
  expect(ctx.resume).not.toHaveBeenCalled();
});

it('resumes a suspended context (iOS Safari) and falls back to webkitAudioContext', () => {
  const { ctx } = makeFakeContext('suspended');
  w.webkitAudioContext = vi.fn(function () {
    return ctx;
  });
  expect(playCheck()).toBe(true);
  expect(ctx.resume).toHaveBeenCalled();
});

it('returns false when the audio context cannot be created', () => {
  w.AudioContext = vi.fn(function () {
    throw new Error('not allowed');
  });
  expect(playCheck()).toBe(false);
});
