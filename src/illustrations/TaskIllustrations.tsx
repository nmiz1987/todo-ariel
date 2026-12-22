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
      {/* window with the sun rising */}
      <rect x="38" y="12" width="44" height="28" rx="4" fill="#fff1c2" stroke="#ffffff" strokeWidth="3" />
      <path d="M48 40 A12 12 0 0 1 72 40 Z" fill="#ffd96b" />
      <line x1="60" y1="12" x2="60" y2="40" stroke="#ffffff" strokeWidth="2.5" />
      <line x1="38" y1="26" x2="82" y2="26" stroke="#ffffff" strokeWidth="2.5" />
      {/* headboard with a heart */}
      <path d="M18 104 V60 Q18 48 30 48 H90 Q102 48 102 60 V104 Z" fill="#d4a27a" />
      <path d="M60 58 C56 54 54 51 56 49 C58 48 60 49 60 50 C60 49 62 48 64 49 C66 51 64 54 60 58 Z" fill="#f7b6c8" />
      <ellipse cx="60" cy="74" rx="30" ry="10" fill="#ffffff" />
      {/* girl peeking out, one eye open */}
      <ellipse cx="60" cy="72" rx="18" ry="15" fill={HAIR} />
      <circle cx="60" cy="74" r="12.5" fill={SKIN} />
      <path d="M47.5 72 Q47 60 60 61 Q73 60 72.5 72 Q69 65 60 65 Q51 65 47.5 72 Z" fill={HAIR} />
      <circle cx="55" cy="74" r="2" fill={INK} />
      <circle cx="55.7" cy="73.3" r="0.7" fill="#ffffff" />
      <path d="M63 74 Q65 72 67 74" fill="none" stroke={INK} strokeWidth="2" strokeLinecap="round" />
      <circle cx="51" cy="78" r="2.3" fill={BLUSH} />
      <circle cx="69" cy="78" r="2.3" fill={BLUSH} />
      <Smile x={60} y={79} w={6} />
      {/* blanket pulled up, hands on the edge */}
      <path d="M14 86 Q60 80 106 86 L106 104 Q60 110 14 104 Z" fill="#f7b6c8" />
      <path d="M14 86 Q60 80 106 86" stroke="#ffffff" strokeWidth="4" fill="none" strokeLinecap="round" />
      <circle cx="50" cy="85" r="4.2" fill={SKIN} />
      <circle cx="70" cy="85" r="4.2" fill={SKIN} />
      <circle cx="34" cy="96" r="2.4" fill="#ffffff" opacity="0.8" />
      <circle cx="60" cy="96" r="2.4" fill="#ffffff" opacity="0.8" />
      <circle cx="86" cy="96" r="2.4" fill="#ffffff" opacity="0.8" />
      <path d="M96 24 L98 19 L100 24 L105 26 L100 28 L98 33 L96 28 L91 26 Z" fill="#ffd96b" />
      <circle cx="22" cy="34" r="3" fill="#f7b6c8" />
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

export function ShoesArt() {
  return (
    <Frame bg="#ffe8dc">
      {/* tongue */}
      <path
        d="M44 46 Q46 36 54 38 Q58 40 56 50 Z"
        fill="#fde3ec"
        stroke="#d96690"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* upper */}
      <path
        d="M18 80 L18 54 Q18 46 26 46 L44 46 Q50 46 53 52 L60 62 Q66 67 78 67 L94 69 Q106 71 106 80 Z"
        fill="#f28bb0"
        stroke="#d96690"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      {/* toe cap */}
      <path
        d="M86 68 Q104 70 106 80 L86 80 Q84 74 86 68 Z"
        fill="#ffffff"
        stroke="#d96690"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* laces and bow */}
      <g stroke="#ffffff" strokeWidth="3" strokeLinecap="round">
        <line x1="47" y1="54" x2="54" y2="49" />
        <line x1="51" y1="60" x2="58" y2="55" />
        <line x1="56" y1="65" x2="62" y2="60" />
      </g>
      <path
        d="M52 49 Q42 38 48 36 Q54 36 52 49 Q60 40 64 44 Q64 50 52 49"
        fill="none"
        stroke="#ffffff"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* heart on the side */}
      <path d="M33 66 C29 62 27 58 30 56 C32 55 33 57 33 58 C33 57 34 55 36 56 C39 58 37 62 33 66 Z" fill="#ffd96b" />
      {/* sole */}
      <rect x="14" y="78" width="94" height="12" rx="6" fill="#ffffff" stroke="#c9b8f2" strokeWidth="2.5" />
      <line x1="22" y1="84" x2="100" y2="84" stroke="#c9b8f2" strokeWidth="2" strokeDasharray="4 4" strokeLinecap="round" />
      <path d="M92 34 L94 29 L96 34 L101 36 L96 38 L94 43 L92 38 L87 36 Z" fill="#ffd96b" />
      <circle cx="24" cy="32" r="3" fill="#f7b6c8" />
    </Frame>
  );
}

export function HairArt() {
  return (
    <Frame bg="#d9ecfb">
      {/* purple paddle brush */}
      <g transform="rotate(-30 60 62)">
        <rect x="52" y="64" width="16" height="46" rx="8" fill="#8a6fd6" />
        <rect x="57" y="72" width="6" height="28" rx="3" fill="#a894e6" />
        <ellipse cx="60" cy="40" rx="25" ry="30" fill="#a894e6" stroke="#8a6fd6" strokeWidth="3" />
        <ellipse cx="60" cy="40" rx="19" ry="23" fill="#e6dffa" />
        {[
          [51, 26], [60, 24], [69, 26],
          [49, 35], [60, 34], [71, 35],
          [49, 45], [60, 44], [71, 45],
          [52, 54], [60, 54], [68, 54],
        ].map(([cx, cy]) => (
          <circle key={`${cx}:${cy}`} cx={cx} cy={cy} r="2.4" fill="#8a6fd6" />
        ))}
        <path d="M44 28 Q46 20 52 17" fill="none" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" opacity="0.8" />
      </g>
      <path d="M98 26 C93 21 90 16 94 13 C97 11 98 14 98 15 C98 14 99 11 102 13 C106 16 103 21 98 26 Z" fill="#f7b6c8" />
      <path d="M92 80 L94 75 L96 80 L101 82 L96 84 L94 89 L92 84 L87 82 Z" fill="#ffd96b" />
    </Frame>
  );
}

/** Krembo the dog, shared by the food and the water illustrations. */
function KremboDog() {
  return (
    <>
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
    </>
  );
}

export function KremboArt() {
  return (
    <Frame bg="#fff1d6">
      <KremboDog />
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

export function KremboWaterArt() {
  return (
    <Frame bg="#fff1d6">
      <KremboDog />
      {/* bowl of water */}
      <path d="M24 80 H96 L89 102 Q60 108 31 102 Z" fill="#a894e6" />
      <ellipse cx="60" cy="80" rx="36" ry="7" fill="#c9b8f2" />
      <ellipse cx="60" cy="80" rx="30" ry="5" fill="#6fc3e8" />
      <path d="M40 79.5 Q46 77 52 79.5 T64 79.5" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
      <path d="M68 82 Q73 80 78 82" fill="none" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
      {/* drop on the bowl */}
      <path transform="translate(60 94)" d={DROP} fill="#ffffff" />
      {/* splashing drops */}
      <g fill="#8fd3f0" stroke="#5fb4db" strokeWidth="1.5">
        <path transform="translate(24 66)" d={DROP} />
        <path transform="translate(97 65)" d={DROP} />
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

export function MedicineArt() {
  return (
    <Frame bg="#fde8f0">
      {/* smiling medicine bottle */}
      <rect x="48" y="26" width="24" height="11" rx="4" fill="#c9b8f2" />
      <rect x="52" y="36" width="16" height="10" fill="#f7b6c8" />
      <circle cx="60" cy="72" r="27" fill="#fff5f8" stroke="#f28bb0" strokeWidth="2.5" />
      <path d="M34 76 A26 26 0 0 0 86 76 Z" fill="#f7b6c8" />
      <circle cx="52" cy="64" r="2.2" fill={INK} />
      <circle cx="68" cy="64" r="2.2" fill={INK} />
      <circle cx="52.7" cy="63.3" r="0.7" fill="#ffffff" />
      <circle cx="68.7" cy="63.3" r="0.7" fill="#ffffff" />
      <circle cx="46" cy="70" r="3" fill={BLUSH} />
      <circle cx="74" cy="70" r="3" fill={BLUSH} />
      <Smile x={60} y={69} w={10} />
      <path d="M42 56 Q44 50 50 48" fill="none" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" />
      <path d="M60 92 C56 88 54 85 56 83 C58 82 60 83 60 84.5 C60 83 62 82 64 83 C66 85 64 88 60 92 Z" fill="#ffffff" />
      {/* floating drops */}
      <g fill="#bfe6f5" stroke="#8ccbe6" strokeWidth="1.5">
        <path transform="translate(24 52)" d={DROP} />
        <path transform="translate(98 48) scale(0.8)" d={DROP} />
        <path transform="translate(97 90) scale(0.7)" d={DROP} />
      </g>
      <path d="M26 86 L28 81 L30 86 L35 88 L30 90 L28 95 L26 90 L21 88 Z" fill="#ffd96b" />
      <circle cx="88" cy="24" r="3" fill="#c9b8f2" />
    </Frame>
  );
}

const DROP = 'M0 -7 C3 -2 5 1 5 3.5 A5 5 0 0 1 -5 3.5 C-5 1 -3 -2 0 -7 Z';

export const TASK_ART: Record<TaskId, () => ReactElement> = {
  wake: WakeUpArt,
  toilet: ToiletArt,
  teeth: TeethArt,
  shoes: ShoesArt,
  hair: HairArt,
  krembo: KremboArt,
  'krembo-water': KremboWaterArt,
  breakfast: BreakfastArt,
  medicine: MedicineArt,
};
