import { StarFace } from '../illustrations/Icons';

export function DoneBanner() {
  return (
    <section className="done-banner" role="status">
      <StarFace className="done-star" />
      <div>
        <h2>כל הכבוד, אריאל!</h2>
        <p>סיימת את כל משימות הבוקר</p>
      </div>
    </section>
  );
}
