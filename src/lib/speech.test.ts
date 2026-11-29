import { canSpeak, speak } from './speech';

class FakeUtterance {
  lang = '';
  rate = 1;
  pitch = 1;
  voice: unknown = null;
  constructor(public text: string) {}
}

const w = window as unknown as Record<string, unknown>;

function install(voices: Array<{ lang: string; name: string }>) {
  const synth = {
    cancel: vi.fn(),
    speak: vi.fn(),
    getVoices: vi.fn(() => voices),
  };
  w.speechSynthesis = synth;
  w.SpeechSynthesisUtterance = FakeUtterance;
  return synth;
}

afterEach(() => {
  delete w.speechSynthesis;
  delete w.SpeechSynthesisUtterance;
});

it('reports no speech support when the API is missing', () => {
  expect(canSpeak()).toBe(false);
  expect(speak('שלום')).toBe(false);
});

it('reports no speech support without the utterance constructor', () => {
  w.speechSynthesis = {};
  expect(canSpeak()).toBe(false);
});

it('speaks in Hebrew with a Hebrew voice when available', () => {
  const synth = install([
    { lang: 'en-US', name: 'Samantha' },
    { lang: 'he-IL', name: 'Carmit' },
  ]);
  expect(canSpeak()).toBe(true);
  expect(speak('להתעורר')).toBe(true);
  expect(synth.cancel).toHaveBeenCalled();
  const utterance = synth.speak.mock.calls[0][0] as FakeUtterance;
  expect(utterance.text).toBe('להתעורר');
  expect(utterance.lang).toBe('he-IL');
  expect(utterance.voice).toEqual({ lang: 'he-IL', name: 'Carmit' });
});

it('accepts the legacy "iw" Hebrew language code', () => {
  const synth = install([{ lang: 'iw-IL', name: 'Old' }]);
  speak('שיניים');
  expect((synth.speak.mock.calls[0][0] as FakeUtterance).voice).toEqual({ lang: 'iw-IL', name: 'Old' });
});

it('still speaks with lang he-IL when no Hebrew voice is installed', () => {
  const synth = install([{ lang: 'en-US', name: 'Samantha' }]);
  speak('נעליים');
  const utterance = synth.speak.mock.calls[0][0] as FakeUtterance;
  expect(utterance.voice).toBeNull();
  expect(utterance.lang).toBe('he-IL');
});
