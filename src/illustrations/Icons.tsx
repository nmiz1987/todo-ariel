export function SunFace({ className }: { className?: string }) {
  const rays = Array.from({ length: 10 }, (_, i) => (i * 360) / 10);
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <g stroke="#ffc34d" strokeWidth="5" strokeLinecap="round">
        {rays.map((deg) => (
          <line key={deg} x1="50" y1="8" x2="50" y2="17" transform={`rotate(${deg} 50 50)`} />
        ))}
      </g>
      <circle cx="50" cy="50" r="27" fill="#ffd96b" />
      <circle cx="41" cy="46" r="3" fill="#7a4a5c" />
      <circle cx="59" cy="46" r="3" fill="#7a4a5c" />
      <circle cx="36" cy="55" r="4" fill="#ffb3c7" />
      <circle cx="64" cy="55" r="4" fill="#ffb3c7" />
      <path d="M42 56 Q50 64 58 56" fill="none" stroke="#7a4a5c" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function StarFace({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 100 100" aria-hidden="true" focusable="false">
      <path
        d="M50 6 L62 36 L94 38 L69 58 L78 90 L50 72 L22 90 L31 58 L6 38 L38 36 Z"
        fill="#ffd96b"
        stroke="#f5b83d"
        strokeWidth="4"
        strokeLinejoin="round"
      />
      <circle cx="42" cy="50" r="3" fill="#7a4a5c" />
      <circle cx="58" cy="50" r="3" fill="#7a4a5c" />
      <circle cx="37" cy="58" r="3.5" fill="#ffb3c7" />
      <circle cx="63" cy="58" r="3.5" fill="#ffb3c7" />
      <path d="M43 58 Q50 66 57 58" fill="none" stroke="#7a4a5c" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function CheckIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 40" aria-hidden="true" focusable="false">
      <circle cx="20" cy="20" r="18" />
      <path d="M11 21 L17.5 27.5 L29.5 14" fill="none" stroke="#ffffff" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function SpeakerIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 40 40" aria-hidden="true" focusable="false">
      <path d="M8 16 H14 L22 9 V31 L14 24 H8 Z" fill="currentColor" strokeLinejoin="round" />
      <path d="M27 14 Q31 20 27 26" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      <path d="M31 10 Q38 20 31 30" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}
