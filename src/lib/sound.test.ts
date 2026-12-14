import { playCheck, playMelody, playUncheck, resetAudioForTests } from './sound';

function makeParam() {
  return {
    setValueAtTime: vi.fn(),
    exponentialRampToValueAtTime: vi.fn(),
  };
}

function makeFakeContext(state: AudioContextState | 'interrupted' = 'running') {
  const oscillators: Array<{ start: ReturnType<typeof vi.fn>; stop: ReturnType<typeof vi.fn>; type: string }> = [];
  const ctx = {
    state: state as string,
    currentTime: 1,
    destination: {},
    resume: vi.fn(() => Promise.resolve()),
    close: vi.fn(() => {
      ctx.state = 'closed';
      return Promise.resolve();
    }),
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

it('resumes a suspended context (iOS Safari) and falls back to webkitAudioContext', async () => {
  const { ctx, oscillators } = makeFakeContext('suspended');
  w.webkitAudioContext = vi.fn(function () {
    return ctx;
  });
  expect(playCheck()).toBe(true);
  expect(ctx.resume).toHaveBeenCalled();
  await Promise.resolve();
  expect(oscillators).toHaveLength(2);
});

it('resumes an iOS "interrupted" context before playing', async () => {
  const { ctx, oscillators } = makeFakeContext('interrupted');
  w.AudioContext = vi.fn(function () {
    return ctx;
  });
  expect(playCheck()).toBe(true);
  expect(ctx.resume).toHaveBeenCalledTimes(1);
  await Promise.resolve();
  expect(oscillators).toHaveLength(2);
});

function setVisibility(state: DocumentVisibilityState) {
  Object.defineProperty(document, 'visibilityState', { configurable: true, get: () => state });
  document.dispatchEvent(new Event('visibilitychange'));
}

it('builds a fresh context after the screen is locked and unlocked', () => {
  const first = makeFakeContext();
  const second = makeFakeContext();
  const Ctor = vi.fn().mockImplementationOnce(function () {
    return first.ctx;
  }).mockImplementationOnce(function () {
    return second.ctx;
  });
  w.AudioContext = Ctor;

  expect(playCheck()).toBe(true);
  setVisibility('hidden');
  expect(first.ctx.close).toHaveBeenCalledTimes(1);
  setVisibility('visible');

  expect(playCheck()).toBe(true);
  expect(Ctor).toHaveBeenCalledTimes(2);
  expect(second.oscillators).toHaveLength(2);
});

it('drops the context on pagehide and on a back/forward cache restore', () => {
  const contexts = [makeFakeContext(), makeFakeContext(), makeFakeContext()];
  let i = 0;
  const Ctor = vi.fn(function () {
    return contexts[i++].ctx;
  });
  w.AudioContext = Ctor;

  playCheck();
  window.dispatchEvent(new Event('pagehide'));
  expect(contexts[0].ctx.close).toHaveBeenCalled();

  playCheck();
  const notPersisted = Object.assign(new Event('pageshow'), { persisted: false });
  window.dispatchEvent(notPersisted);
  expect(contexts[1].ctx.close).not.toHaveBeenCalled();
  const persisted = Object.assign(new Event('pageshow'), { persisted: true });
  window.dispatchEvent(persisted);
  expect(contexts[1].ctx.close).toHaveBeenCalled();

  playCheck();
  expect(Ctor).toHaveBeenCalledTimes(3);
});

it('replaces a context that was closed by the browser', () => {
  const first = makeFakeContext();
  const second = makeFakeContext();
  const Ctor = vi.fn().mockImplementationOnce(function () {
    return first.ctx;
  }).mockImplementationOnce(function () {
    return second.ctx;
  });
  w.AudioContext = Ctor;
  playCheck();
  first.ctx.state = 'closed';
  expect(playCheck()).toBe(true);
  expect(Ctor).toHaveBeenCalledTimes(2);
  expect(second.oscillators).toHaveLength(2);
});

it('forgets a context whose resume fails, so the next tap starts fresh', async () => {
  const broken = makeFakeContext('interrupted');
  broken.ctx.resume = vi.fn(() => Promise.reject(new Error('nope')));
  const fresh = makeFakeContext();
  const Ctor = vi.fn().mockImplementationOnce(function () {
    return broken.ctx;
  }).mockImplementationOnce(function () {
    return fresh.ctx;
  });
  w.AudioContext = Ctor;

  expect(playCheck()).toBe(true);
  await Promise.resolve();
  await Promise.resolve();
  expect(broken.oscillators).toHaveLength(0);
  expect(broken.ctx.close).toHaveBeenCalled();

  expect(playCheck()).toBe(true);
  expect(fresh.oscillators).toHaveLength(2);
});

it('copes with resume() or close() throwing synchronously', () => {
  const bad = makeFakeContext('suspended');
  bad.ctx.resume = vi.fn(() => {
    throw new Error('sync');
  });
  bad.ctx.close = vi.fn(() => {
    throw new Error('sync');
  });
  w.AudioContext = vi.fn(function () {
    return bad.ctx;
  });
  expect(playCheck()).toBe(false);
  expect(bad.ctx.close).toHaveBeenCalled();
});

it('returns false when the audio context cannot be created', () => {
  w.AudioContext = vi.fn(function () {
    throw new Error('not allowed');
  });
  expect(playCheck()).toBe(false);
});
