// Top-down ivory jet, nose pointing right (+x) so rotation equals travel angle.
export const PlaneTop = ({ className = '' }) => (
  <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
    <ellipse cx="66" cy="70" rx="44" ry="8" fill="#3B1F2B" opacity=".18" />
    <path d="M58 54 L44 14 L55 14 L78 54Z M58 66 L44 106 L55 106 L78 66Z" fill="#F6D6B5" stroke="#8C4F50" strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M22 55 L13 38 L20 38 L33 55Z M22 65 L13 82 L20 82 L33 65Z" fill="#F6D6B5" stroke="#8C4F50" strokeWidth="1.5" strokeLinejoin="round" />
    <path d="M12 60 C12 55 20 53 32 53 L92 53 C104 53 114 57 116 60 C114 63 104 67 92 67 L32 67 C20 67 12 65 12 60Z" fill="#FFF8F0" stroke="#8C4F50" strokeWidth="1.5" />
    <path d="M28 60 H106" stroke="#D9A34B" strokeWidth="2.4" strokeLinecap="round" />
    <path d="M104 56.5 Q110 60 104 63.5" fill="none" stroke="#597D72" strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);
