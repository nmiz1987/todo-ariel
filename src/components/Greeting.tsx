import { formatHebrewDate } from '../lib/date';
import { SunFace } from '../illustrations/Icons';

export function Greeting({ name, now }: { name: string; now: Date }) {
  return (
    <header className="greeting">
      <SunFace className="greeting-sun" />
      <div>
        <h1>בוקר טוב, {name}!</h1>
        <p className="greeting-date">{formatHebrewDate(now)}</p>
      </div>
    </header>
  );
}
