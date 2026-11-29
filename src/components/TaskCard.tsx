import type { Task } from '../lib/tasks';
import { TASK_ART } from '../illustrations/TaskIllustrations';
import { CheckIcon } from '../illustrations/Icons';

interface Props {
  task: Task;
  index: number;
  done: boolean;
  isNext: boolean;
  onToggle: () => void;
}

export function TaskCard({ task, index, done, isNext, onToggle }: Props) {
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
    </li>
  );
}
