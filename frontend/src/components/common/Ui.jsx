import { motion } from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1];

// Masked line-by-line reveal. Observer sits on the unclipped wrapper.
export const MaskedLines = ({ lines, className = '', lineClass = '', delay = 0, onLoad = false, active = true, testid }) => (
  <motion.div
    className={className}
    data-testid={testid}
    initial="hide"
    {...(onLoad ? { animate: active ? 'show' : 'hide' } : { whileInView: 'show', viewport: { once: true, amount: 0.1 } })}
  >
    {lines.map((l, i) => (
      <span key={i} className="block overflow-hidden pb-[0.1em] -mb-[0.06em]">
        <motion.span
          className={`block ${lineClass}`}
          variants={{ hide: { y: '115%', rotate: 2 }, show: { y: '0%', rotate: 0, transition: { duration: 1.15, delay: delay + i * 0.13, ease: EASE } } }}
        >
          {l}
        </motion.span>
      </span>
    ))}
  </motion.div>
);

export const FadeUp = ({ children, className = '', delay = 0, testid }) => (
  <motion.div
    className={className}
    data-testid={testid}
    initial={{ opacity: 0, y: 28 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, amount: 0.1 }}
    transition={{ duration: 0.9, delay, ease: EASE }}
  >
    {children}
  </motion.div>
);

export const FoilButton = ({ children, className = '', testid, ...rest }) => (
  <motion.button
    whileHover={{ y: -2 }}
    whileTap={{ scale: 0.96 }}
    className={`foil-btn ${className}`}
    data-testid={testid}
    {...rest}
  >
    <span className="relative z-[1] flex items-center gap-2">{children}</span>
  </motion.button>
);

export const GhostButton = ({ children, className = '', testid, ...rest }) => (
  <motion.button whileHover={{ y: -2 }} whileTap={{ scale: 0.96 }} className={`ghost-btn ${className}`} data-testid={testid} {...rest}>
    {children}
  </motion.button>
);

export const Kicker = ({ children, className = '' }) => (
  <p className={`font-regal text-[11px] sm:text-xs tracking-[0.35em] uppercase ${className}`}>{children}</p>
);

export const Ornament = ({ className = '', color = '#D9A34B' }) => (
  <svg viewBox="0 0 240 24" className={className} aria-hidden="true">
    <path d="M4 12 H96 M144 12 H236" stroke={color} strokeWidth="1" />
    <path d="M100 12 Q110 2 120 12 Q130 22 140 12 Q130 2 120 12 Q110 22 100 12Z" fill="none" stroke={color} strokeWidth="1.2" />
    <circle cx="120" cy="12" r="2.4" fill={color} />
    <circle cx="90" cy="12" r="1.6" fill={color} /><circle cx="150" cy="12" r="1.6" fill={color} />
  </svg>
);

export const Note = ({ className = '', style }) => (
  <svg viewBox="0 0 24 32" className={className} style={style} aria-hidden="true">
    <path d="M9 24 V5 L21 2 V20" fill="none" stroke="currentColor" strokeWidth="2" />
    <ellipse cx="6" cy="25" rx="5" ry="3.6" fill="currentColor" transform="rotate(-20 6 25)" />
    <ellipse cx="18" cy="21" rx="5" ry="3.6" fill="currentColor" transform="rotate(-20 18 21)" />
  </svg>
);
