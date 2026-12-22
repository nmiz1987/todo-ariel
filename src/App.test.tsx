import { act, fireEvent, render, screen, within } from '@testing-library/react';
import App from './App';
import { CELEBRATION_MS, SCROLL_DELAY_MS } from './components/Checklist';
import { storageKey } from './lib/storage';
import { ARIEL_TASKS as TASKS, ORI_TASKS } from './lib/tasks';
import * as sound from './lib/sound';

vi.mock('./lib/sound', () => ({
  playCheck: vi.fn(() => true),
  playUncheck: vi.fn(() => true),
  playMelody: vi.fn(() => true),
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
});

afterEach(() => vi.useRealTimers());

it('greets Ariel in Hebrew with today\'s date', () => {
  renderApp();
  expect(screen.getByRole('heading', { level: 1, name: 'בוקר טוב, אריאל!' })).toBeInTheDocument();
  expect(screen.getByText(/29 בנובמבר/)).toBeInTheDocument();
});

it('lists all eight tasks with illustrations and no checks', () => {
  renderApp();
  const list = screen.getByRole('list', { name: 'משימות הבוקר' });
  const items = within(list).getAllByRole('listitem');
  expect(items).toHaveLength(8);
  TASKS.forEach((task, i) => {
    expect(items[i]).toHaveTextContent(task.title);
    expect(items[i].querySelector('svg.illustration')).not.toBeNull();
    expect(within(items[i]).getAllByRole('button')[0]).toHaveAttribute('aria-pressed', 'false');
  });
  expect(screen.getByText('סיימת 0 מתוך 8 משימות')).toBeInTheDocument();
});

it('marks a task done with a chime and unmarks it with a softer sound', () => {
  renderApp();
  tap('teeth');
  expect(within(card('teeth')).getAllByRole('button')[0]).toHaveAttribute('aria-pressed', 'true');
  expect(card('teeth')).toHaveClass('is-done');
  expect(sound.playCheck).toHaveBeenCalledTimes(1);
  expect(screen.getByText('סיימת 1 מתוך 8 משימות')).toBeInTheDocument();

  tap('teeth');
  expect(within(card('teeth')).getAllByRole('button')[0]).toHaveAttribute('aria-pressed', 'false');
  expect(sound.playUncheck).toHaveBeenCalledTimes(1);
  expect(screen.getByText('סיימת 0 מתוך 8 משימות')).toBeInTheDocument();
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

it('has a single button per task, with no read-aloud button', () => {
  renderApp();
  TASKS.forEach((t) => expect(within(card(t.id)).getAllByRole('button')).toHaveLength(1));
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
  expect(screen.getByText('סיימת 2 מתוך 8 משימות')).toBeInTheDocument();
});

it('shows an empty list when opened on a new day', () => {
  localStorage.setItem(storageKey('ariel'), JSON.stringify({ date: '2026-11-28', done: ['wake', 'teeth'] }));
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
    storageKey('ariel'),
    JSON.stringify({ date: '2026-11-29', done: TASKS.map((t) => t.id) }),
  );
  renderApp();
  expect(screen.getByText('כל הכבוד, אריאל!')).toBeInTheDocument();
  expect(screen.queryByTestId('confetti')).toBeNull();
  expect(sound.playMelody).not.toHaveBeenCalled();
});

it('shows the done banner after the task list', () => {
  renderApp();
  TASKS.forEach((t) => tap(t.id));
  const list = screen.getByRole('list', { name: 'משימות הבוקר' });
  expect(list.nextElementSibling).toBe(screen.getByRole('status'));
});

it('works with the real clock when no clock is given', () => {
  render(<App />);
  expect(screen.getAllByRole('listitem').length).toBeGreaterThanOrEqual(8);
});

describe('switching between the children', () => {
  const option = (name: string) => screen.getByRole('radio', { name });
  const choose = (name: string) => fireEvent.click(option(name));

  it('opens on Ariel, and switches the greeting, title and list to Ori', () => {
    renderApp();
    expect(option('אריאל')).toBeChecked();
    expect(document.title).toBe('המשימות של אריאל');

    choose('אורי');
    expect(option('אורי')).toBeChecked();
    expect(option('אריאל')).not.toBeChecked();
    expect(screen.getByRole('heading', { level: 1, name: 'בוקר טוב, אורי!' })).toBeInTheDocument();
    expect(document.title).toBe('המשימות של אורי');
    ORI_TASKS.forEach((task) => expect(card(task.id)).toHaveTextContent(task.title));
  });

  it('tracks each child separately', () => {
    renderApp();
    tap('wake');
    tap('teeth');

    choose('אורי');
    expect(screen.getByText('סיימת 0 מתוך 8 משימות')).toBeInTheDocument();
    tap('shoes');
    expect(screen.getByText('סיימת 1 מתוך 8 משימות')).toBeInTheDocument();

    choose('אריאל');
    expect(screen.getByText('סיימת 2 מתוך 8 משימות')).toBeInTheDocument();
    expect(card('shoes')).not.toHaveClass('is-done');

    choose('אורי');
    expect(card('shoes')).toHaveClass('is-done');
    expect(card('wake')).not.toHaveClass('is-done');
  });

  it('remembers the selected child after a reload', () => {
    const first = renderApp();
    choose('אורי');
    first.unmount();
    renderApp();
    expect(option('אורי')).toBeChecked();
  });

  it('celebrates only for the child who finished, and does not replay on switching back', () => {
    renderApp();
    choose('אורי');
    ORI_TASKS.forEach((t) => tap(t.id));
    expect(screen.getByText('כל הכבוד, אורי!')).toBeInTheDocument();
    expect(screen.getByTestId('confetti')).toBeInTheDocument();

    choose('אריאל');
    expect(screen.queryByRole('status')).toBeNull();
    expect(screen.queryByTestId('confetti')).toBeNull();

    choose('אורי');
    expect(screen.getByText('כל הכבוד, אורי!')).toBeInTheDocument();
    expect(screen.queryByTestId('confetti')).toBeNull();
    expect(sound.playMelody).toHaveBeenCalledTimes(1);
  });
});

describe('auto-scroll to the next task', () => {
  let scrolled: { el: Element; opts: ScrollIntoViewOptions | boolean | undefined }[];

  beforeEach(() => {
    vi.useFakeTimers();
    scrolled = [];
    vi.spyOn(Element.prototype, 'scrollIntoView').mockImplementation(function (
      this: Element,
      opts?: ScrollIntoViewOptions | boolean,
    ) {
      scrolled.push({ el: this, opts });
    });
  });

  afterEach(() => {
    vi.restoreAllMocks();
    // @ts-expect-error jsdom has no matchMedia of its own
    delete window.matchMedia;
  });

  it('smoothly centres the next unfinished task a moment after a check', () => {
    renderApp();
    tap('wake');
    expect(scrolled).toHaveLength(0);
    act(() => vi.advanceTimersByTime(SCROLL_DELAY_MS));
    expect(scrolled).toHaveLength(1);
    expect(scrolled[0].el).toBe(card('toilet'));
    expect(scrolled[0].opts).toEqual({ behavior: 'smooth', block: 'center' });
  });

  it('skips ahead to the first unfinished task, even when tasks are done out of order', () => {
    renderApp();
    tap('toilet');
    act(() => vi.advanceTimersByTime(SCROLL_DELAY_MS));
    expect(scrolled.at(-1)?.el).toBe(card('wake'));

    tap('wake');
    act(() => vi.advanceTimersByTime(SCROLL_DELAY_MS));
    expect(scrolled.at(-1)?.el).toBe(card(TASKS[2].id));
  });

  it('does not scroll when a task is unchecked', () => {
    renderApp();
    tap('wake');
    act(() => vi.advanceTimersByTime(SCROLL_DELAY_MS));
    tap('wake');
    act(() => vi.advanceTimersByTime(SCROLL_DELAY_MS));
    expect(scrolled).toHaveLength(1);
  });

  it('only scrolls once when tasks are checked quickly in a row', () => {
    renderApp();
    tap('wake');
    tap('toilet');
    act(() => vi.advanceTimersByTime(SCROLL_DELAY_MS));
    expect(scrolled).toHaveLength(1);
    expect(scrolled[0].el).toBe(card(TASKS[2].id));
  });

  it('scrolls to the bottom of the page after the last task', () => {
    renderApp();
    TASKS.forEach((t) => tap(t.id));
    act(() => vi.advanceTimersByTime(SCROLL_DELAY_MS));
    expect(scrolled).toHaveLength(1);
    expect(scrolled[0].el).toBe(screen.getByRole('main'));
    expect(scrolled[0].opts).toEqual({ behavior: 'smooth', block: 'end' });
  });

  it('goes to the next task of the child who was switched to, but not on first load', () => {
    renderApp();
    act(() => vi.advanceTimersByTime(SCROLL_DELAY_MS));
    expect(scrolled).toHaveLength(0);
    tap('wake');

    fireEvent.click(screen.getByRole('radio', { name: 'אורי' }));
    expect(scrolled).toHaveLength(1);
    expect(scrolled[0].el).toBe(card('wake'));

    // The scroll that was pending for Ariel must not fire on Ori's list.
    act(() => vi.advanceTimersByTime(SCROLL_DELAY_MS));
    expect(scrolled).toHaveLength(1);

    fireEvent.click(screen.getByRole('radio', { name: 'אריאל' }));
    expect(scrolled).toHaveLength(2);
    expect(scrolled[1].el).toBe(card('toilet'));
    expect(scrolled[1].opts).toEqual({ behavior: 'smooth', block: 'center' });
  });

  it('goes to the done banner when switching to a child who finished everything', () => {
    renderApp();
    TASKS.forEach((t) => tap(t.id));
    fireEvent.click(screen.getByRole('radio', { name: 'אורי' }));
    fireEvent.click(screen.getByRole('radio', { name: 'אריאל' }));
    expect(scrolled.at(-1)?.el).toBe(screen.getByRole('main'));
    expect(scrolled.at(-1)?.opts).toEqual({ behavior: 'smooth', block: 'end' });
  });

  it('jumps without animation when the device asks for reduced motion', () => {
    window.matchMedia = vi.fn().mockReturnValue({ matches: true }) as unknown as typeof window.matchMedia;
    renderApp();
    tap('wake');
    act(() => vi.advanceTimersByTime(SCROLL_DELAY_MS));
    expect(scrolled[0].opts).toEqual({ behavior: 'auto', block: 'center' });
  });
});
