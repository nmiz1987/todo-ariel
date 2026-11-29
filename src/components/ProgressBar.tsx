export function ProgressBar({ completed, total }: { completed: number; total: number }) {
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);
  const label =
    completed === total ? 'כל המשימות הושלמו!' : `סיימת ${completed} מתוך ${total} משימות`;
  return (
    <section className="progress" aria-label="התקדמות">
      <div
        className="progress-track"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={total}
        aria-valuenow={completed}
        aria-valuetext={label}
        aria-label="התקדמות משימות הבוקר"
      >
        <div className="progress-fill" style={{ width: `${percent}%` }} data-testid="progress-fill" />
        <ol className="progress-dots" aria-hidden="true">
          {Array.from({ length: total }, (_, i) => (
            <li key={i} className={i < completed ? 'dot dot-on' : 'dot'} />
          ))}
        </ol>
      </div>
      <p className="progress-label" aria-live="polite">
        {label}
      </p>
    </section>
  );
}
