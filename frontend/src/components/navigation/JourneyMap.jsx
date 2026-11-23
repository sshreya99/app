import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Check } from 'lucide-react';
import { MAP_CITIES, JOURNEY_MODES } from '@/data/wedding';
import { useJourney } from '@/context/JourneyContext';

// Route drawn through the visible chapters' cities, in itinerary order. Legs bow to alternating sides so
// return trips (Lucknow ⇄ Vadodara) stay readable instead of retracing the same line.
const buildRoute = (pts) => pts.slice(1).reduce((d, b, i) => {
  const a = pts[i]; const dx = b.x - a.x; const dy = b.y - a.y; const len = Math.hypot(dx, dy) || 1;
  const bow = (i % 2 ? 1 : -1) * Math.min(12, len * 0.28);
  return `${d} Q ${(a.x + b.x) / 2 - (dy / len) * bow} ${(a.y + b.y) / 2 + (dx / len) * bow}, ${b.x} ${b.y}`;
}, `M${pts[0].x} ${pts[0].y}`);

export const JourneyMap = ({ open, onClose }) => {
  const { travelTo, stamps, journey } = useJourney();
  useEffect(() => {
    if (!open) return undefined;
    const k = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [open, onClose]);

  const stops = journey.stops;
  const done = (id) => { const st = journey.stamps.filter((x) => x.section === id); return st.length > 0 && st.every((x) => stamps.includes(x.id)); };
  // One marker per city, even when several chapters happen there.
  const cities = [...new Set(stops.map((s) => s.city))].map((key) => {
    const mine = stops.filter((s) => s.city === key);
    return { key, ...MAP_CITIES[key], first: mine[0], visits: mine.length, done: mine.every((s) => done(s.id)) };
  });
  const ROUTE = buildRoute(stops.map((s) => MAP_CITIES[s.city]).filter((c, i, arr) => i === 0 || c !== arr[i - 1]));
  const modeTitle = JOURNEY_MODES.find((m) => m.id === journey.mode).title;

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[75] flex items-center justify-center bg-[#3B1F2B]/70 p-3 backdrop-blur-md" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} role="dialog" aria-modal="true" aria-label="Journey map" data-testid="journey-map-modal">
          <motion.div onClick={(e) => e.stopPropagation()} initial={{ y: 40, scale: 0.96 }} animate={{ y: 0, scale: 1 }} exit={{ y: 30, opacity: 0 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="paper relative max-h-full w-full max-w-4xl overflow-y-auto rounded-[28px] p-5 sm:p-8 shadow-2xl ring-1 ring-[#D9A34B]/50">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-regal text-[11px] tracking-[0.35em] text-[#8C4F50]">THE ROUTE</p>
                <h2 className="font-serif-c text-3xl sm:text-4xl text-[#3B1F2B]">Journey Map</h2>
                <p className="font-serif-c italic text-[#5a2f33]" data-testid="journey-map-mode">Viewing: {modeTitle}</p>
              </div>
              <button onClick={onClose} className="icon-chip" aria-label="Close map" data-testid="journey-map-close"><X size={16} /></button>
            </div>
            <div className="relative mt-5 aspect-square sm:aspect-[2/1] w-full overflow-hidden rounded-2xl bg-[#F6D6B5]/60 ring-1 ring-[#8C4F50]/20">
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
                <path d="M2 20 Q8 30 6 45 Q4 60 12 72 Q18 80 26 86 L0 100 L0 0 Z" fill="#E9A098" opacity=".35" />
                <path d="M58 30 Q64 22 74 20 Q86 18 94 26 Q98 40 92 54 Q88 72 82 90 Q74 96 66 82 Q60 66 58 54 Q54 44 58 30Z" fill="#E9A098" opacity=".35" />
                <path d={ROUTE} fill="none" stroke="#8C4F50" strokeOpacity=".2" strokeWidth=".5" vectorEffect="non-scaling-stroke" />
                <motion.path key={ROUTE} d={ROUTE} fill="none" stroke="#D9A34B" strokeWidth="2.4" strokeDasharray="1 6" strokeLinecap="round" vectorEffect="non-scaling-stroke"
                  initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2.2, ease: 'easeInOut', delay: 0.3 }} />
              </svg>
              <p className="absolute left-[4%] top-[6%] font-regal text-[10px] sm:text-xs tracking-[0.3em] text-[#8C4F50]">CALIFORNIA</p>
              <p className="absolute right-[6%] top-[6%] font-regal text-[10px] sm:text-xs tracking-[0.3em] text-[#8C4F50]">INDIA</p>
              <p className="absolute left-[34%] top-[54%] font-serif-c italic text-sm text-[#8C4F50]/70">across the oceans</p>
              {cities.map((c, i) => (
                <motion.button key={c.key} onClick={() => travelTo(c.first.id, c.label)} data-testid={`map-city-${c.key}`}
                  initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.4 + i * 0.18, type: 'spring', stiffness: 260, damping: 18 }}
                  className="group absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center" style={{ left: `${c.x}%`, top: `${c.y}%` }}>
                  <span className={`flex h-6 w-6 items-center justify-center rounded-full ring-2 ring-[#FFF8F0] transition-transform duration-300 group-hover:scale-125 ${c.done ? 'bg-[#8C4F50] text-[#FBE3A1]' : 'bg-[#D9A34B]'}`}>
                    {c.done ? <Check size={12} /> : <span className="h-2 w-2 rounded-full bg-[#FFF8F0]" />}
                  </span>
                  <span className={`absolute top-7 whitespace-nowrap rounded-full bg-[#FFF8F0]/90 px-2 py-0.5 text-[10px] sm:text-xs font-semibold text-[#3B1F2B] shadow ${c.x > 70 ? 'right-0' : c.x < 20 ? 'left-0' : 'left-1/2 -translate-x-1/2'}`}>{c.label}{c.visits > 1 ? ` · ${c.visits} visits` : ''}</span>
                </motion.button>
              ))}
            </div>
            <ol className="mt-4 flex flex-wrap items-center gap-x-1.5 gap-y-2" data-testid="journey-map-route">
              {stops.map((st, i) => (
                <li key={st.id} className="flex items-center gap-1.5">
                  {i > 0 && <span className="text-[#D9A34B]" aria-hidden="true">→</span>}
                  <button onClick={() => travelTo(st.id, st.label)} data-testid={`map-stop-${st.id}`}
                    className={`rounded-full px-3 py-1.5 text-[11px] font-semibold ring-1 transition-colors duration-200 hover:bg-[#8C4F50] hover:text-[#FFF8F0] sm:text-xs ${done(st.id) ? 'bg-[#8C4F50]/15 text-[#5a2f33] ring-[#8C4F50]/40' : 'bg-[#FFF8F0]/70 text-[#3B1F2B] ring-[#D9A34B]/60'}`}>
                    <span className="mr-1.5 font-mono-p text-[#8C4F50]">{String(i + 1).padStart(2, '0')}</span>{st.label}
                  </button>
                </li>
              ))}
            </ol>
            <p className="mt-3 text-sm text-[#5a2f33]">Tap any stop to fly there. Stamps you have collected are marked.</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
