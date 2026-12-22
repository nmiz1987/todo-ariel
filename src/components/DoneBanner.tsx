import { StarFace } from '../illustrations/Icons';

export function DoneBanner({ name }: { name: string }) {
  return (
    <section className="done-banner" role="status">
      <StarFace className="done-star" />
      <div>
        <h2>כל הכבוד, {name}!</h2>
        <p>סיימת את כל משימות הבוקר</p>
      </div>
    </section>
  );
}
