import { useEffect, useRef, useState } from 'react';
import { TASKS, TASK_IDS, type TaskId } from './lib/tasks';
import { useDailyTasks } from './lib/useDailyTasks';
import { playCheck, playMelody, playUncheck } from './lib/sound';
import { canSpeak, speak } from './lib/speech';
import { Greeting } from './components/Greeting';
import { ProgressBar } from './components/ProgressBar';
import { TaskCard } from './components/TaskCard';
import { Confetti } from './components/Confetti';
import { DoneBanner } from './components/DoneBanner';

export const CELEBRATION_MS = 7000;

export default function App({ getNow }: { getNow?: () => Date }) {
  const { day, done, toggle, isDone } = useDailyTasks(TASK_IDS, getNow);
  const total = TASKS.length;
  const allDone = done.length === total;
  const [celebrating, setCelebrating] = useState(false);
  const wasAllDone = useRef(allDone);
  const speechAvailable = canSpeak();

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

  const nextTask = TASKS.find((t) => !isDone(t.id));

  const handleToggle = (id: TaskId) => {
    if (isDone(id)) playUncheck();
    else playCheck();
    toggle(id);
  };

  const [y, m, d] = day.split('-').map(Number);

  return (
    <div className="app">
      <main className="page">
        <Greeting now={new Date(y, m - 1, d)} />
        <ProgressBar completed={done.length} total={total} />
        {allDone && <DoneBanner />}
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
              canSpeak={speechAvailable}
              onToggle={() => handleToggle(task.id)}
              onSpeak={() => speak(task.title)}
            />
          ))}
        </ul>
      </main>
      {celebrating && <Confetti />}
    </div>
  );
}
