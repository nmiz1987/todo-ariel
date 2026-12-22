import { useEffect, useRef, useState } from 'react';
import { TASKS, TASK_IDS, type TaskId } from './lib/tasks';
import { useDailyTasks } from './lib/useDailyTasks';
import { playCheck, playMelody, playUncheck } from './lib/sound';
import { Greeting } from './components/Greeting';
import { ProgressBar } from './components/ProgressBar';
import { TaskCard } from './components/TaskCard';
import { Confetti } from './components/Confetti';
import { DoneBanner } from './components/DoneBanner';

export const CELEBRATION_MS = 7000;
/** Pause after a check so the tick animation is seen before the page moves. */
export const SCROLL_DELAY_MS = 450;

function prefersReducedMotion() {
  return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
}

export default function App({ getNow }: { getNow?: () => Date }) {
  const { day, done, toggle, isDone } = useDailyTasks(TASK_IDS, getNow);
  const total = TASKS.length;
  const allDone = done.length === total;
  const [celebrating, setCelebrating] = useState(false);
  const wasAllDone = useRef(allDone);
  const pageRef = useRef<HTMLElement>(null);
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

  // After a task is checked, bring the next unfinished task to the middle of
  // the screen. Once everything is finished, go to the bottom of the page,
  // where the done banner is.
  useEffect(() => {
    if (!scrollRequest) return;
    const timer = window.setTimeout(() => {
      const page = pageRef.current;
      const nextCard = page?.querySelector('.task-card.is-next');
      (nextCard ?? page)?.scrollIntoView({
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
        block: nextCard ? 'center' : 'end',
      });
    }, SCROLL_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [scrollRequest]);

  const nextTask = TASKS.find((t) => !isDone(t.id));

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
    <div className="app">
      <main className="page" ref={pageRef}>
        <Greeting now={new Date(y, m - 1, d)} />
        <ProgressBar completed={done.length} total={total} />
        <p id="next-hint" className="visually-hidden">
          המשימה הבאה
        </p>
        <ul className="task-grid" aria-label="משימות הבוקר">
          {TASKS.map((task, index) => (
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
        {allDone && <DoneBanner />}
      </main>
      {celebrating && <Confetti />}
    </div>
  );
}
