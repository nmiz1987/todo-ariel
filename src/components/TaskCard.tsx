import type { Task } from '../lib/tasks';
import { TASK_ART } from '../illustrations/TaskIllustrations';
import { CheckIcon, SpeakerIcon } from '../illustrations/Icons';

interface Props {
  task: Task;
  index: number;
  done: boolean;
  isNext: boolean;
  canSpeak: boolean;
  onToggle: () => void;
  onSpeak: () => void;
}

export function TaskCard({ task, index, done, isNext, canSpeak, onToggle, onSpeak }: Props) {
  const Art = TASK_ART[task.id];
  const classes = ['task-card', done && 'is-done', isNext && 'is-next'].filter(Boolean).join(' ');
  return (
    <li className={classes} data-testid={`task-${task.id}`}>
      <button
        type="button"
        className="task-toggle"
        aria-pressed={done}
        aria-describedby={isNext ? 'next-hint' : undefined}
        onClick={onToggle}
      >
        <span className="task-number" aria-hidden="true">
          {index + 1}
        </span>
        <span className="task-art">
          <Art />
        </span>
        <span className="task-title">{task.title}</span>
        <CheckIcon className="task-check" />
      </button>
      {canSpeak && (
        <button
          type="button"
          className="task-speak"
          aria-label={`הקראה: ${task.title}`}
          onClick={onSpeak}
        >
          <SpeakerIcon className="speak-icon" />
        </button>
      )}
    </li>
  );
}
