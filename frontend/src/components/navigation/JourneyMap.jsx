import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, Check } from 'lucide-react';
import { MAP_STOPS, STAMPS } from '@/data/wedding';
import { useJourney } from '@/context/JourneyContext';

const ROUTE = 'M10 34 C 12 42, 14 47, 16 52 C 30 40, 50 30, 66 50 C 72 40, 76 34, 82 30 C 88 34, 90 38, 90 44 C 80 60, 70 66, 62 72 C 70 80, 78 80, 84 76';

export const JourneyMap = ({ open, onClose }) => {
  const { travelTo, stamps } = useJourney();
  useEffect(() => {
    if (!open) return undefined;
    const k = (e) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [open, onClose]);

  const has = (id) => {
    const s = STAMPS.find((x) => x.section === id);
    return s ? stamps.includes(s.id) : false;
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[75] flex items-center justify-center bg-[#3B1F2B]/70 p-3 backdrop-blur-md" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} role="dialog" aria-modal="true" aria-label="Journey map" data-testid="journey-map-modal">
          <motion.div onClick={(e) => e.stopPropagation()} initial={{ y: 40, scale: 0.96 }} animate={{ y: 0, scale: 1 }} exit={{ y: 30, opacity: 0 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="paper relative w-full max-w-4xl rounded-[28px] p-5 sm:p-8 shadow-2xl ring-1 ring-[#D9A34B]/50">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-regal text-[11px] tracking-[0.35em] text-[#8C4F50]">THE ROUTE</p>
                <h2 className="font-serif-c text-3xl sm:text-4xl text-[#3B1F2B]">Journey Map</h2>
              </div>
              <button onClick={onClose} className="icon-chip" aria-label="Close map" data-testid="journey-map-close"><X size={16} /></button>
            </div>
            <div className="relative mt-5 aspect-[4/5] sm:aspect-[16/9] w-full overflow-hidden rounded-2xl bg-[#F6D6B5]/60 ring-1 ring-[#8C4F50]/20">
              <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
                <path d="M2 20 Q8 30 6 45 Q4 60 12 72 Q18 80 26 86 L0 100 L0 0 Z" fill="#E9A098" opacity=".35" />
                <path d="M58 30 Q64 22 74 20 Q86 18 94 26 Q98 40 92 54 Q86 70 78 86 Q72 92 66 80 Q60 66 58 54 Q54 44 58 30Z" fill="#E9A098" opacity=".35" />
                <path d={ROUTE} fill="none" stroke="#8C4F50" strokeOpacity=".2" strokeWidth=".5" vectorEffect="non-scaling-stroke" />
                <motion.path d={ROUTE} fill="none" stroke="#D9A34B" strokeWidth="2.4" strokeDasharray="1 6" strokeLinecap="round" vectorEffect="non-scaling-stroke"
                  initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 2.2, ease: 'easeInOut', delay: 0.3 }} />
              </svg>
              <p className="absolute left-[4%] top-[6%] font-regal text-[10px] sm:text-xs tracking-[0.3em] text-[#8C4F50]">CALIFORNIA</p>
              <p className="absolute right-[6%] top-[6%] font-regal text-[10px] sm:text-xs tracking-[0.3em] text-[#8C4F50]">INDIA</p>
              <p className="absolute left-[34%] top-[54%] font-serif-c italic text-sm text-[#8C4F50]/70">across the oceans</p>
              {MAP_STOPS.map((s, i) => (
                <motion.button key={s.id} onClick={() => travelTo(s.id, s.label)} data-testid={`map-stop-${s.id}`}
                  initial={{ scale: 0, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ delay: 0.4 + i * 0.18, type: 'spring', stiffness: 260, damping: 18 }}
                  className="group absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center" style={{ left: `${s.x}%`, top: `${s.y}%` }}>
                  <span className={`flex h-6 w-6 items-center justify-center rounded-full ring-2 ring-[#FFF8F0] transition-transform duration-300 group-hover:scale-125 ${has(s.id) ? 'bg-[#8C4F50] text-[#FBE3A1]' : 'bg-[#D9A34B]'}`}>
                    {has(s.id) ? <Check size={12} /> : <span className="h-2 w-2 rounded-full bg-[#FFF8F0]" />}
                  </span>
                  <span className={`absolute top-7 whitespace-nowrap rounded-full bg-[#FFF8F0]/90 px-2 py-0.5 text-[10px] sm:text-xs font-semibold text-[#3B1F2B] shadow ${s.x > 70 ? 'right-0' : s.x < 20 ? 'left-0' : 'left-1/2 -translate-x-1/2'}`}>{s.label}</span>
                </motion.button>
              ))}
            </div>
            <p className="mt-4 text-sm text-[#5a2f33]">Tap any stop to fly there. Stamps you have collected are marked.</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
