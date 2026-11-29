import { formatHebrewDate } from '../lib/date';
import { SunFace } from '../illustrations/Icons';

export function Greeting({ now }: { now: Date }) {
  return (
    <header className="greeting">
      <SunFace className="greeting-sun" />
      <div>
        <h1>בוקר טוב, אריאל!</h1>
        <p className="greeting-date">{formatHebrewDate(now)}</p>
      </div>
    </header>
  );
}
