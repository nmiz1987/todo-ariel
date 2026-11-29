import { act, fireEvent, render, screen, within } from '@testing-library/react';
import App, { CELEBRATION_MS } from './App';
import { STORAGE_KEY } from './lib/storage';
import { TASKS } from './lib/tasks';
import * as sound from './lib/sound';
import * as speech from './lib/speech';

vi.mock('./lib/sound', () => ({
  playCheck: vi.fn(() => true),
  playUncheck: vi.fn(() => true),
  playMelody: vi.fn(() => true),
}));

vi.mock('./lib/speech', () => ({
  canSpeak: vi.fn(() => true),
  speak: vi.fn(() => true),
}));

const MORNING = new Date(2026, 10, 29, 7, 30);
const getNow = () => MORNING;

function renderApp() {
  return render(<App getNow={getNow} />);
}


function card(id: string) {
  return screen.getByTestId(`task-${id}`);
}

function tap(id: string) {
  fireEvent.click(within(card(id)).getAllByRole('button')[0]);
}

beforeEach(() => {
  vi.clearAllMocks();
  vi.mocked(speech.canSpeak).mockReturnValue(true);
});

afterEach(() => vi.useRealTimers());

it('greets Ariel in Hebrew with today\'s date', () => {
  renderApp();
  expect(screen.getByRole('heading', { level: 1, name: 'בוקר טוב, אריאל!' })).toBeInTheDocument();
  expect(screen.getByText(/29 בנובמבר/)).toBeInTheDocument();
});

it('lists all seven tasks with illustrations and no checks', () => {
  renderApp();
  const list = screen.getByRole('list', { name: 'משימות הבוקר' });
  const items = within(list).getAllByRole('listitem');
  expect(items).toHaveLength(7);
  TASKS.forEach((task, i) => {
    expect(items[i]).toHaveTextContent(task.title);
    expect(items[i].querySelector('svg.illustration')).not.toBeNull();
    expect(within(items[i]).getAllByRole('button')[0]).toHaveAttribute('aria-pressed', 'false');
  });
  expect(screen.getByText('סיימת 0 מתוך 7 משימות')).toBeInTheDocument();
});

it('marks a task done with a chime and unmarks it with a softer sound', () => {
  renderApp();
  tap('teeth');
  expect(within(card('teeth')).getAllByRole('button')[0]).toHaveAttribute('aria-pressed', 'true');
  expect(card('teeth')).toHaveClass('is-done');
  expect(sound.playCheck).toHaveBeenCalledTimes(1);
  expect(screen.getByText('סיימת 1 מתוך 7 משימות')).toBeInTheDocument();

  tap('teeth');
  expect(within(card('teeth')).getAllByRole('button')[0]).toHaveAttribute('aria-pressed', 'false');
  expect(sound.playUncheck).toHaveBeenCalledTimes(1);
  expect(screen.getByText('סיימת 0 מתוך 7 משימות')).toBeInTheDocument();
});

it('highlights the first unfinished task as the next one, in any order', () => {
  renderApp();
  expect(card('wake')).toHaveClass('is-next');
  expect(within(card('wake')).getAllByRole('button')[0]).toHaveAccessibleDescription('המשימה הבאה');

  tap('shoes');
  expect(card('wake')).toHaveClass('is-next');

  tap('wake');
  expect(card('wake')).not.toHaveClass('is-next');
  expect(card('toilet')).toHaveClass('is-next');
  expect(document.querySelectorAll('.is-next')).toHaveLength(1);
});

it('reads a task aloud when the speaker button is pressed', () => {
  renderApp();
  fireEvent.click(screen.getByRole('button', { name: 'הקראה: אוכל לקרמבו' }));
  expect(speech.speak).toHaveBeenCalledWith('אוכל לקרמבו');
  expect(card('krembo')).not.toHaveClass('is-done');
});

it('hides speaker buttons when the browser cannot speak', () => {
  vi.mocked(speech.canSpeak).mockReturnValue(false);
  renderApp();
  expect(screen.queryByRole('button', { name: /הקראה/ })).toBeNull();
});

it('keeps progress after a reload on the same day', () => {
  const first = renderApp();
  tap('wake');
  tap('hair');
  first.unmount();

  renderApp();
  expect(card('wake')).toHaveClass('is-done');
  expect(card('hair')).toHaveClass('is-done');
  expect(screen.getByText('סיימת 2 מתוך 7 משימות')).toBeInTheDocument();
});

it('shows an empty list when opened on a new day', () => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ date: '2026-11-28', done: ['wake', 'teeth'] }));
  renderApp();
  expect(document.querySelectorAll('.is-done')).toHaveLength(0);
});

it('celebrates with confetti and a melody when every task is done', () => {
  vi.useFakeTimers();
  renderApp();
  TASKS.slice(0, -1).forEach((t) => tap(t.id));
  expect(screen.queryByTestId('confetti')).toBeNull();
  expect(screen.queryByText('כל הכבוד, אריאל!')).toBeNull();

  tap(TASKS[TASKS.length - 1].id);
  expect(screen.getByTestId('confetti')).toBeInTheDocument();
  expect(sound.playMelody).toHaveBeenCalledTimes(1);
  expect(screen.getByRole('status')).toHaveTextContent('כל הכבוד, אריאל!');
  expect(screen.getByText('כל המשימות הושלמו!')).toBeInTheDocument();
  expect(document.querySelectorAll('.is-next')).toHaveLength(0);

  act(() => vi.advanceTimersByTime(CELEBRATION_MS));
  expect(screen.queryByTestId('confetti')).toBeNull();
  expect(screen.getByText('כל הכבוד, אריאל!')).toBeInTheDocument();
});

it('stops the celebration if a task is unmarked, and celebrates again when redone', () => {
  renderApp();
  TASKS.forEach((t) => tap(t.id));
  expect(screen.getByTestId('confetti')).toBeInTheDocument();

  tap('breakfast');
  expect(screen.queryByTestId('confetti')).toBeNull();
  expect(screen.queryByText('כל הכבוד, אריאל!')).toBeNull();

  tap('breakfast');
  expect(screen.getByTestId('confetti')).toBeInTheDocument();
  expect(sound.playMelody).toHaveBeenCalledTimes(2);
});

it('shows the done banner without replaying confetti when reopened after finishing', () => {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({ date: '2026-11-29', done: TASKS.map((t) => t.id) }),
  );
  renderApp();
  expect(screen.getByText('כל הכבוד, אריאל!')).toBeInTheDocument();
  expect(screen.queryByTestId('confetti')).toBeNull();
  expect(sound.playMelody).not.toHaveBeenCalled();
});

it('works with the real clock when no clock is given', () => {
  render(<App />);
  expect(screen.getAllByRole('listitem').length).toBeGreaterThanOrEqual(7);
});

