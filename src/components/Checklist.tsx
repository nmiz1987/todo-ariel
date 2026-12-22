import { useEffect, useMemo, useRef, useState, type RefObject } from 'react';
import type { Child } from '../lib/children';
import type { TaskId } from '../lib/tasks';
import { storageKey } from '../lib/storage';
import { useDailyTasks } from '../lib/useDailyTasks';
import { playCheck, playMelody, playUncheck } from '../lib/sound';
import { Greeting } from './Greeting';
import { ProgressBar } from './ProgressBar';
import { TaskCard } from './TaskCard';
import { Confetti } from './Confetti';
import { DoneBanner } from './DoneBanner';

export const CELEBRATION_MS = 7000;
/** Pause after a check so the tick animation is seen before the page moves. */
export const SCROLL_DELAY_MS = 450;

function prefersReducedMotion() {
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
}

/**
 * Brings the next unfinished task to the middle of the screen. Once everything
 * is finished, goes to the bottom of the page, where the done banner is.
 */
function scrollToNext(page: HTMLElement | null) {
  const nextCard = page?.querySelector('.task-card.is-next');
  (nextCard ?? page)?.scrollIntoView({
    behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    block: nextCard ? 'center' : 'end',
  });
}

interface Props {
  child: Child;
  /** The scrolling page element that contains this checklist. */
  pageRef: RefObject<HTMLElement | null>;
  /** Scroll to the next task as soon as the list appears, for example after switching child. */
  scrollOnMount?: boolean;
  getNow?: () => Date;
}

/** One child's checklist. Render it with a `key` per child, so each child has its own state. */
export function Checklist({ child, pageRef, scrollOnMount = false, getNow }: Props) {
  const { tasks } = child;
  const taskIds = useMemo(() => tasks.map((t) => t.id), [tasks]);
  const { day, done, toggle, isDone } = useDailyTasks(storageKey(child.id), taskIds, getNow);
  const total = tasks.length;
  const allDone = done.length === total;
  const [celebrating, setCelebrating] = useState(false);
  const wasAllDone = useRef(allDone);
  const [scrollRequest, setScrollRequest] = useState(0);

  useEffect(() => {
    if (allDone && !wasAllDone.current) {
      setCelebrating(true);
      playMelody();
    }
    if (!allDone) setCelebrating(false);
    wasAllDone.current = allDone;
  }, [allDone]);

  useEffect(() => {
    if (!celebrating) return;
    const timer = window.setTimeout(() => setCelebrating(false), CELEBRATION_MS);
    return () => window.clearTimeout(timer);
  }, [celebrating]);

  useEffect(() => {
    if (scrollOnMount) scrollToNext(pageRef.current);
  }, [scrollOnMount, pageRef]);

  // Also move to the next task after one is checked.
  useEffect(() => {
    if (!scrollRequest) return;
    const timer = window.setTimeout(() => scrollToNext(pageRef.current), SCROLL_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [scrollRequest, pageRef]);

  const nextTask = tasks.find((t) => !isDone(t.id));

  const handleToggle = (id: TaskId) => {
    if (isDone(id)) {
      playUncheck();
    } else {
      playCheck();
      setScrollRequest((n) => n + 1);
    }
    toggle(id);
  };

  const [y, m, d] = day.split('-').map(Number);

  return (
    <>
      <Greeting name={child.name} now={new Date(y, m - 1, d)} />
      <ProgressBar completed={done.length} total={total} />
      <p id="next-hint" className="visually-hidden">
        המשימה הבאה
      </p>
      <ul className="task-grid" aria-label="משימות הבוקר">
        {tasks.map((task, index) => (
          <TaskCard
            key={task.id}
            task={task}
            index={index}
            done={isDone(task.id)}
            isNext={nextTask?.id === task.id}
            onToggle={() => handleToggle(task.id)}
          />
        ))}
      </ul>
      {allDone && <DoneBanner name={child.name} />}
      {celebrating && <Confetti />}
    </>
  );
}
