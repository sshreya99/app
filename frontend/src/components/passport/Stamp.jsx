const GLYPHS = {
  bridge: 'M15 70 H85 M28 30 V75 M72 30 V75 M24 30 h8 M68 30 h8 M28 32 Q50 62 72 32 M28 32 Q20 50 12 68 M72 32 Q80 50 88 68 M35 70 V48 M42 70 V56 M58 70 V56 M65 70 V48 M14 80 q9 -5 18 0 t18 0 t18 0 t18 0',
  palm: 'M50 80 Q47 55 54 30 M54 30 Q40 22 28 30 M54 30 Q44 16 36 12 M54 30 Q62 14 74 14 M54 30 Q68 24 78 34 M54 30 Q58 38 66 46 M18 84 q8 -5 16 0 t16 0 t16 0 t16 0',
  heart: 'M50 78 C20 58 22 34 38 34 C46 34 50 42 50 46 C50 42 54 34 62 34 C78 34 80 58 50 78Z M30 24 V12 L40 10 V22 M62 22 V10 L72 8 V20',
  palace: 'M16 78 H84 M20 78 V52 H80 V78 M44 52 V30 H56 V52 M44 30 Q50 18 56 30 M50 18 V11 M24 52 Q29 41 34 52 M66 52 Q71 41 76 52 M28 78 V65 Q32 59 36 65 V78 M64 78 V65 Q68 59 72 65 V78 M46 78 V64 Q50 58 54 64 V78',
  arch: 'M22 80 V42 Q22 20 50 15 Q78 20 78 42 V80 M34 80 V48 Q34 33 50 30 Q66 33 66 48 V80 M50 15 V8 M44 10 H56 M16 80 H84 M28 26 V18 M72 26 V18',
  lantern: 'M50 12 V20 M40 20 H60 L64 30 H36 Z M38 30 Q33 52 40 70 H60 Q67 52 62 30 M40 70 L44 78 H56 L60 70 M50 38 Q43 49 50 58 Q57 49 50 38 M20 30 l4 4 M80 30 l-4 4 M18 54 h6 M76 54 h6',
  river: 'M38 58 L42 26 H58 L62 58 Z M40 44 H60 M41 35 H59 M44 26 L46 18 H54 L56 26 M50 18 V11 M12 68 q9 -6 19 0 t19 0 t19 0 t19 0 M18 79 q8 -5 16 0 t16 0 t16 0 t16 0',
  lotus: 'M50 72 C40 62 40 44 50 30 C60 44 60 62 50 72Z M50 72 C36 68 25 57 23 44 C36 46 46 56 50 72Z M50 72 C64 68 75 57 77 44 C64 46 54 56 50 72Z M30 78 H70',
};

const Frame = ({ shape, ink, uid }) => {
  if (shape === 'rect') {
    return (
      <g>
        <rect x="6" y="6" width="188" height="188" rx="10" fill="none" stroke={ink} strokeWidth="5" strokeDasharray="3 5" />
        <rect x="18" y="18" width="164" height="164" rx="6" fill="none" stroke={ink} strokeWidth="3" />
        <path id={uid} d="M30 40 H170" fill="none" />
      </g>
    );
  }
  if (shape === 'octagon') {
    return (
      <g>
        <path d="M60 6 H140 L194 60 V140 L140 194 H60 L6 140 V60Z" fill="none" stroke={ink} strokeWidth="5" />
        <path d="M66 20 H134 L180 66 V134 L134 180 H66 L20 134 V66Z" fill="none" stroke={ink} strokeWidth="2" strokeDasharray="6 4" />
        <path id={uid} d="M100 162 A62 62 0 1 1 100.01 162" fill="none" />
      </g>
    );
  }
  if (shape === 'oval') {
    return (
      <g>
        <ellipse cx="100" cy="100" rx="94" ry="76" fill="none" stroke={ink} strokeWidth="5" />
        <ellipse cx="100" cy="100" rx="82" ry="64" fill="none" stroke={ink} strokeWidth="2" />
        <path id={uid} d="M100 156 A72 56 0 1 1 100.01 156" fill="none" />
      </g>
    );
  }
  return (
    <g>
      <circle cx="100" cy="100" r="94" fill="none" stroke={ink} strokeWidth="5" />
      <circle cx="100" cy="100" r="80" fill="none" stroke={ink} strokeWidth="2" />
      <circle cx="100" cy="100" r="56" fill="none" stroke={ink} strokeWidth="1.5" strokeDasharray="2 4" />
      <path id={uid} d="M100 168 A68 68 0 1 1 100.01 168" fill="none" />
    </g>
  );
};

// Illustrated rubber stamp; distressed with SVG turbulence for an ink feel.
export const Stamp = ({ stamp, size = 120, inked = true, className = '', testid }) => {
  const uid = `sp-${stamp.id}`;
  const ink = inked ? stamp.ink : '#B9A08C';
  const ringText = stamp.shape === 'rect' ? stamp.title.toUpperCase() : stamp.ring;
  return (
    <svg viewBox="0 0 200 200" width={size} height={size} className={className} data-testid={testid} role="img" aria-label={`${stamp.ring} stamp${inked ? '' : ' (not yet collected)'}`}>
      <defs>
        <filter id={`ink-${stamp.id}`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="3" />
          <feDisplacementMap in="SourceGraphic" scale="3.2" />
          <feComponentTransfer><feFuncA type="discrete" tableValues="0 1 1 1 1 0.85" /></feComponentTransfer>
        </filter>
      </defs>
      <g filter={`url(#ink-${stamp.id})`} opacity={inked ? 0.92 : 0.45} strokeDasharray={inked ? undefined : '4 4'}>
        <Frame shape={stamp.shape} ink={ink} uid={uid} />
        <text fill={ink} fontFamily="Cinzel, serif" fontWeight="700" fontSize={stamp.shape === 'rect' ? 15 : ringText.length > 24 ? 10.5 : 12.5} letterSpacing={ringText.length > 24 ? 1.2 : 2.2}>
          <textPath href={`#${uid}`} startOffset="50%" textAnchor="middle">{ringText}</textPath>
        </text>
        <g transform={stamp.shape === 'rect' ? 'translate(50 52)' : 'translate(64 62) scale(0.72)'}>
          <path d={GLYPHS[stamp.glyph]} fill="none" stroke={ink} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        {stamp.shape === 'rect' && (
          <text x="100" y="172" textAnchor="middle" fill={ink} fontFamily="Courier Prime, monospace" fontWeight="700" fontSize="12" letterSpacing="2">{stamp.sub.toUpperCase()}</text>
        )}
      </g>
    </svg>
  );
};
