import type { ReactElement, ReactNode } from 'react';
import type { TaskId } from '../lib/tasks';

const INK = '#7a4a5c';
const SKIN = '#ffdcc8';
const HAIR = '#8a5a44';
const BLUSH = '#ffb3c7';

function Frame({ bg, children }: { bg: string; children: ReactNode }) {
  return (
    <svg
      className="illustration"
      viewBox="0 0 120 120"
      aria-hidden="true"
      focusable="false"
      xmlns="http://www.w3.org/2000/svg"
    >
      <circle cx="60" cy="60" r="56" fill={bg} />
      {children}
    </svg>
  );
}

function Smile({ x, y, w = 8 }: { x: number; y: number; w?: number }) {
  return (
    <path
      d={`M${x - w / 2} ${y} Q${x} ${y + w * 0.7} ${x + w / 2} ${y}`}
      fill="none"
      stroke={INK}
      strokeWidth="2.2"
      strokeLinecap="round"
    />
  );
}

export function WakeUpArt() {
  return (
    <Frame bg="#d9ecfb">
      {/* sun peeking in */}
      <g stroke="#ffc34d" strokeWidth="3" strokeLinecap="round">
        <line x1="90" y1="12" x2="90" y2="18" />
        <line x1="106" y1="28" x2="100" y2="28" />
        <line x1="101" y1="17" x2="97" y2="21" />
        <line x1="79" y1="17" x2="83" y2="21" />
        <line x1="101" y1="39" x2="97" y2="35" />
      </g>
      <circle cx="90" cy="28" r="9" fill="#ffd96b" />
      {/* bed */}
      <rect x="12" y="46" width="11" height="52" rx="5" fill="#d4a27a" />
      <rect x="99" y="66" width="9" height="32" rx="4" fill="#d4a27a" />
      <rect x="18" y="76" width="86" height="14" rx="6" fill="#ffffff" />
      <ellipse cx="34" cy="73" rx="13" ry="6" fill="#ffffff" stroke="#e9d3dc" strokeWidth="2" />
      {/* girl sitting up and stretching */}
      <path d="M33 66 Q24 52 26 42" stroke={SKIN} strokeWidth="6" strokeLinecap="round" fill="none" />
      <path d="M51 66 Q60 52 58 42" stroke={SKIN} strokeWidth="6" strokeLinecap="round" fill="none" />
      <rect x="32" y="58" width="20" height="18" rx="8" fill="#c9b8f2" />
      <circle cx="42" cy="50" r="11" fill={SKIN} />
      <path d="M31 50 Q30 36 42 37 Q54 36 53 50 Q50 42 42 42 Q34 42 31 50 Z" fill={HAIR} />
      <circle cx="38" cy="50" r="1.6" fill={INK} />
      <circle cx="46" cy="50" r="1.6" fill={INK} />
      <circle cx="35" cy="54" r="2" fill={BLUSH} />
      <circle cx="49" cy="54" r="2" fill={BLUSH} />
      <Smile x={42} y={55} w={6} />
      {/* blanket */}
      <path d="M30 70 Q62 62 104 68 L104 88 Q60 92 30 88 Z" fill="#f7b6c8" />
      <path d="M30 70 Q62 62 104 68" stroke="#e98fae" strokeWidth="3" fill="none" strokeLinecap="round" />
      <circle cx="58" cy="78" r="2.4" fill="#ffffff" opacity="0.8" />
      <circle cx="74" cy="76" r="2.4" fill="#ffffff" opacity="0.8" />
      <circle cx="90" cy="78" r="2.4" fill="#ffffff" opacity="0.8" />
      <rect x="14" y="96" width="6" height="8" rx="2" fill="#b98762" />
      <rect x="100" y="96" width="6" height="8" rx="2" fill="#b98762" />
    </Frame>
  );
}

export function ToiletArt() {
  return (
    <Frame bg="#d3f0e4">
      <rect x="36" y="20" width="46" height="32" rx="7" fill="#ffffff" stroke="#a9d3c2" strokeWidth="3" />
      <circle cx="59" cy="30" r="4" fill="#f7b6c8" />
      <rect x="54" y="50" width="10" height="8" fill="#ffffff" stroke="#a9d3c2" strokeWidth="3" />
      <path
        d="M30 62 Q32 88 50 93 L48 104 H70 L68 93 Q86 88 88 62 Z"
        fill="#ffffff"
        stroke="#a9d3c2"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <ellipse cx="59" cy="62" rx="30" ry="8" fill="#fde3ec" stroke="#a9d3c2" strokeWidth="3" />
      <ellipse cx="59" cy="63" rx="20" ry="4" fill="#ffffff" />
      {/* toilet paper */}
      <rect x="92" y="44" width="16" height="4" rx="2" fill="#a9d3c2" />
      <circle cx="100" cy="58" r="10" fill="#ffffff" stroke="#a9d3c2" strokeWidth="2.5" />
      <circle cx="100" cy="58" r="3.5" fill="#d3f0e4" stroke="#a9d3c2" strokeWidth="2" />
      <path d="M90 58 V80 Q95 83 100 80 Q105 77 110 80 V58" fill="#ffffff" stroke="#a9d3c2" strokeWidth="2.5" strokeLinejoin="round" />
      <circle cx="100" cy="70" r="1.6" fill="#f7b6c8" />
    </Frame>
  );
}

export function TeethArt() {
  return (
    <Frame bg="#e6dffa">
      {/* happy tooth */}
      <path
        d="M24 42 C24 28 40 26 46 32 C52 26 68 28 68 42 C68 56 62 62 60 78 C59 86 52 86 51 78 L48 66 C47 62 45 62 44 66 L41 78 C40 86 33 86 32 78 C30 62 24 56 24 42 Z"
        fill="#ffffff"
        stroke="#c6b6f0"
        strokeWidth="3"
        strokeLinejoin="round"
      />
      <circle cx="39" cy="44" r="2.2" fill={INK} />
      <circle cx="53" cy="44" r="2.2" fill={INK} />
      <circle cx="40" cy="43.3" r="0.7" fill="#ffffff" />
      <circle cx="54" cy="43.3" r="0.7" fill="#ffffff" />
      <circle cx="34" cy="51" r="3" fill={BLUSH} />
      <circle cx="58" cy="51" r="3" fill={BLUSH} />
      <Smile x={46} y={51} w={9} />
      <path d="M70 26 L72 21 L74 26 L79 28 L74 30 L72 35 L70 30 L65 28 Z" fill="#ffd96b" />
      {/* toothbrush */}
      <g transform="rotate(-38 88 72)">
        <rect x="82" y="58" width="12" height="52" rx="6" fill="#f28bb0" />
        <rect x="85" y="66" width="6" height="30" rx="3" fill="#f9c1d4" />
        <rect x="80" y="32" width="16" height="28" rx="5" fill="#f28bb0" />
        <rect x="72" y="34" width="9" height="24" rx="2" fill="#ffffff" stroke="#c6b6f0" strokeWidth="1.5" />
        <path d="M66 36 Q62 42 68 46 Q62 50 68 54 Q72 52 72 46 Q72 38 66 36 Z" fill="#bfeee0" />
      </g>
    </Frame>
  );
}

function Shoe({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <path
        d="M2 30 C2 18 12 14 22 16 L32 18 C42 19 50 24 52 34 L52 38 H2 Z"
        fill="#f28bb0"
        stroke="#d96690"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M14 18 Q24 12 34 19" fill="none" stroke="#d96690" strokeWidth="5" strokeLinecap="round" />
      <circle cx="34" cy="19" r="3" fill="#ffd96b" stroke="#d96690" strokeWidth="1.5" />
      <rect x="0" y="37" width="54" height="7" rx="3.5" fill="#c9b8f2" />
      <path d="M8 28 Q14 24 22 26" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
    </g>
  );
}

export function ShoesArt() {
  return (
    <Frame bg="#ffe8dc">
      <Shoe x={8} y={40} />
      <Shoe x={58} y={52} />
      <path d="M22 30 L24 25 L26 30 L31 32 L26 34 L24 39 L22 34 L17 32 Z" fill="#ffd96b" />
      <circle cx="96" cy="34" r="3" fill="#f7b6c8" />
    </Frame>
  );
}

export function HairArt() {
  return (
    <Frame bg="#d9ecfb">
      <g transform="rotate(-32 56 60)">
        <rect x="49" y="60" width="14" height="50" rx="7" fill="#e17ea0" />
        <rect x="53" y="68" width="6" height="30" rx="3" fill="#f4a9c2" />
        <ellipse cx="56" cy="38" rx="22" ry="27" fill="#f28bb0" />
        <ellipse cx="56" cy="38" rx="16" ry="21" fill="#fde3ec" />
        {[-8, 0, 8].map((dx) =>
          [-12, -4, 4, 12].map((dy) => (
            <circle key={`${dx}:${dy}`} cx={56 + dx} cy={38 + dy} r="2" fill="#c9b8f2" />
          )),
        )}
      </g>
      {/* hair bow */}
      <g transform="translate(88 30)">
        <path d="M0 0 L-17 -11 Q-21 0 -17 11 Z" fill="#c9b8f2" stroke="#a894e6" strokeWidth="2" strokeLinejoin="round" />
        <path d="M0 0 L17 -11 Q21 0 17 11 Z" fill="#c9b8f2" stroke="#a894e6" strokeWidth="2" strokeLinejoin="round" />
        <circle cx="0" cy="0" r="5" fill="#a894e6" />
      </g>
      <path d="M92 78 L94 73 L96 78 L101 80 L96 82 L94 87 L92 82 L87 80 Z" fill="#ffd96b" />
    </Frame>
  );
}

export function KremboArt() {
  return (
    <Frame bg="#fff1d6">
      {/* dog */}
      <ellipse cx="36" cy="40" rx="9" ry="17" transform="rotate(22 36 40)" fill="#a8724f" />
      <ellipse cx="84" cy="40" rx="9" ry="17" transform="rotate(-22 84 40)" fill="#a8724f" />
      <circle cx="60" cy="46" r="23" fill="#f0d3b2" />
      <ellipse cx="70" cy="38" rx="8" ry="7" fill="#d9ad85" />
      <circle cx="51" cy="42" r="3" fill={INK} />
      <circle cx="69" cy="42" r="3" fill={INK} />
      <circle cx="52" cy="41" r="1" fill="#ffffff" />
      <circle cx="70" cy="41" r="1" fill="#ffffff" />
      <ellipse cx="60" cy="52" rx="10" ry="7.5" fill="#fbe8d4" />
      <ellipse cx="60" cy="49" rx="4" ry="3" fill={INK} />
      <path d="M55 55 Q60 59 65 55" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      <path d="M58 57 Q60 64 62 57 Z" fill="#f28bb0" />
      <circle cx="45" cy="52" r="3" fill={BLUSH} />
      <circle cx="75" cy="52" r="3" fill={BLUSH} />
      {/* bowl */}
      <path d="M24 80 H96 L89 102 Q60 108 31 102 Z" fill="#e17ea0" />
      <ellipse cx="60" cy="80" rx="36" ry="7" fill="#f7b6c8" />
      <ellipse cx="60" cy="79" rx="28" ry="4" fill="#c98b5e" />
      <circle cx="46" cy="77" r="3.2" fill="#a8724f" />
      <circle cx="55" cy="75.5" r="3.2" fill="#b98762" />
      <circle cx="64" cy="76" r="3.2" fill="#a8724f" />
      <circle cx="73" cy="77" r="3.2" fill="#b98762" />
      {/* bone on the bowl */}
      <g fill="#ffffff">
        <rect x="52" y="89" width="16" height="5" rx="2.5" />
        <circle cx="52" cy="89.5" r="3" />
        <circle cx="52" cy="93.5" r="3" />
        <circle cx="68" cy="89.5" r="3" />
        <circle cx="68" cy="93.5" r="3" />
      </g>
    </Frame>
  );
}

export function BreakfastArt() {
  return (
    <Frame bg="#e4f4da">
      {/* cup of milk */}
      <path d="M94 54 Q108 54 106 66 Q104 76 94 74" fill="none" stroke="#e9c9d6" strokeWidth="4" />
      <rect x="74" y="44" width="24" height="34" rx="6" fill="#ffffff" stroke="#e9c9d6" strokeWidth="3" />
      <rect x="77" y="48" width="18" height="6" rx="3" fill="#fbf4ec" />
      <path d="M86 66 C82 62 80 58 83 56 C85 55 86 57 86 58 C86 57 87 55 89 56 C92 58 90 62 86 66 Z" fill="#f28bb0" />
      {/* plate */}
      <ellipse cx="50" cy="80" rx="40" ry="16" fill="#ffffff" stroke="#e9c9d6" strokeWidth="3" />
      <ellipse cx="50" cy="79" rx="28" ry="10" fill="#fff8fa" />
      {/* toast */}
      <path
        d="M22 76 Q16 62 26 58 Q32 52 40 58 Q50 62 44 76 Q34 82 22 76 Z"
        fill="#e7b77a"
        stroke="#c98b5e"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M25 72 Q22 64 28 62 Q33 58 38 62 Q44 65 41 72 Q33 76 25 72 Z" fill="#f6d39e" />
      {/* egg */}
      <path
        d="M50 76 Q44 66 54 64 Q60 58 68 64 Q78 66 74 76 Q66 84 56 82 Q50 82 50 76 Z"
        fill="#ffffff"
        stroke="#f0e2c8"
        strokeWidth="2"
      />
      <circle cx="62" cy="72" r="7" fill="#ffcf4d" />
      <circle cx="60" cy="70" r="2" fill="#fff1c2" />
      <path d="M14 34 L16 29 L18 34 L23 36 L18 38 L16 43 L14 38 L9 36 Z" fill="#ffd96b" />
    </Frame>
  );
}

export const TASK_ART: Record<TaskId, () => ReactElement> = {
  wake: WakeUpArt,
  toilet: ToiletArt,
  teeth: TeethArt,
  shoes: ShoesArt,
  hair: HairArt,
  krembo: KremboArt,
  breakfast: BreakfastArt,
};
