import { useMemo, type CSSProperties } from 'react';

const COLORS = ['#f7b6c8', '#f28bb0', '#c9b8f2', '#ffd96b', '#bfeee0', '#d9ecfb', '#ffffff'];

interface Piece {
  left: number;
  delay: number;
  duration: number;
  drift: number;
  spin: number;
  size: number;
  color: string;
  round: boolean;
}

export function makePieces(count: number, random: () => number = Math.random): Piece[] {
  return Array.from({ length: count }, (_, i) => ({
    left: random() * 100,
    delay: random() * 1.2,
    duration: 2.8 + random() * 2.2,
    drift: (random() - 0.5) * 160,
    spin: 360 + random() * 720,
    size: 8 + random() * 8,
    color: COLORS[i % COLORS.length],
    round: random() > 0.6,
  }));
}

export function Confetti({ count = 120 }: { count?: number }) {
  const pieces = useMemo(() => makePieces(count), [count]);
  return (
    <div className="confetti" aria-hidden="true" data-testid="confetti">
      {pieces.map((p, i) => (
        <span
          key={i}
          className={p.round ? 'confetti-piece round' : 'confetti-piece'}
          style={
            {
              left: `${p.left}%`,
              width: `${p.size}px`,
              height: `${p.round ? p.size : p.size * 0.5}px`,
              background: p.color,
              animationDelay: `${p.delay}s`,
              animationDuration: `${p.duration}s`,
              '--drift': `${p.drift}px`,
              '--spin': `${p.spin}deg`,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}
