import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { STAMPS, COUPLE } from '@/data/wedding';
import { useJourney } from '@/context/JourneyContext';
import { audio } from '@/lib/audio';
import { Stamp } from '@/components/passport/Stamp';
import { InsideCover, IdentityPage } from '@/components/passport/PassportPages';

const StampPage = ({ ids, title, onGo }) => {
  const { stamps } = useJourney();
  return (
    <div className="passport-page h-full w-full p-[6%] flex flex-col">
      <p className="font-regal text-[#8C4F50] tracking-[0.2em] text-[clamp(7px,2.8cqw,11px)] border-b border-[#8C4F50]/30 pb-[3%]">{title}</p>
      <div className="grid flex-1 grid-cols-2 place-items-center gap-[4%] pt-[4%]">
        {ids.map((id, i) => {
          const s = STAMPS.find((x) => x.id === id); const got = stamps.includes(id);
          return (
            <button key={id} onClick={() => onGo(s)} className="flex flex-col items-center transition-transform duration-300 hover:scale-105" data-testid={`passport-stamp-${id}`} aria-label={`${s.title} — ${got ? 'collected' : 'not yet collected'}. Go there.`}>
              <Stamp stamp={s} inked={got} size="100%" className={`w-[90%] ${got ? '' : 'opacity-70'}`} style={{ rotate: `${(i % 2 ? 6 : -7)}deg` }} />
              <span className="font-mono-p text-[clamp(6px,2.4cqw,10px)] text-[#5a2f33]">{got ? s.sub : 'Not yet stamped'}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

const NotesPage = () => {
  const { stamps } = useJourney();
  return (
    <div className="passport-page h-full w-full p-[8%] flex flex-col justify-center text-center gap-3">
      <p className="font-regal text-[#8C4F50] tracking-[0.2em] text-[clamp(7px,2.8cqw,11px)]">NOTES</p>
      <p className="font-serif-c italic text-[#3B1F2B] text-[clamp(11px,4.6cqw,20px)] leading-snug">“Every journey has a destination. Ours begins with forever.”</p>
      <p className="font-script text-[#8C4F50] text-[clamp(16px,7cqw,30px)]">{COUPLE.short}</p>
      <p className="font-mono-p text-[#5a2f33] text-[clamp(7px,2.8cqw,11px)]">{stamps.length} of {STAMPS.length} stamps collected</p>
    </div>
  );
};

const Back = () => <div className="endpaper h-full w-full" />;

export const PassportDrawer = ({ open, onClose }) => {
  const { travelTo } = useJourney();
  const [spread, setSpread] = useState(0);
  const [flip, setFlip] = useState(null);
  const [pw, setPw] = useState(280);

  useEffect(() => {
    if (!open) return undefined;
    const size = () => setPw(Math.min(300, (window.innerWidth - 24) / 2, (window.innerHeight - 200) / 1.42));
    size();
    const k = (e) => { if (e.key === 'Escape') onClose(); if (e.key === 'ArrowRight') go(1); if (e.key === 'ArrowLeft') go(-1); };
    window.addEventListener('resize', size); window.addEventListener('keydown', k);
    return () => { window.removeEventListener('resize', size); window.removeEventListener('keydown', k); };
  });

  const onGo = (s) => travelTo(s.section, s.title);
  const pages = [
    <InsideCover key="a" />, <IdentityPage key="b" />,
    <StampPage key="c" ids={['sf', 'la', 'sj', 'lucknow']} title="VISAS · I" onGo={onGo} />,
    <StampPage key="d" ids={['vadodara', 'wedding', 'reception', 'rajahmundry']} title="VISAS · II" onGo={onGo} />,
    <NotesPage key="e" />, <Back key="f" />,
  ];
  const last = pages.length / 2 - 1;

  function go(dir) {
    if (flip || spread + dir < 0 || spread + dir > last) return;
    audio.sfx('page'); setFlip(dir);
    setTimeout(() => { setSpread((s) => s + dir); setFlip(null); }, 900);
  }

  const leftIdx = flip === -1 ? 2 * (spread - 1) : 2 * spread;
  const rightIdx = flip === 1 ? 2 * (spread + 1) + 1 : 2 * spread + 1;
  const ph = pw * 1.42;

  return (
    <AnimatePresence>
      {open && (
        <motion.div className="fixed inset-0 z-[75] flex flex-col items-center justify-center gap-5 bg-[#3B1F2B]/75 p-3 backdrop-blur-md" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onClick={onClose} role="dialog" aria-modal="true" aria-label="Your SOOR passport" data-testid="passport-drawer">
          <div className="text-center" onClick={(e) => e.stopPropagation()}>
            <p className="font-regal text-[11px] tracking-[0.4em] text-[#F6D6B5]">YOUR PASSPORT</p>
            <p className="font-serif-c italic text-2xl text-[#FBE3A1]">Collected stamps & destinations</p>
          </div>
          <motion.div onClick={(e) => e.stopPropagation()} initial={{ y: 60, rotateX: 30, opacity: 0 }} animate={{ y: 0, rotateX: 0, opacity: 1 }} exit={{ y: 40, opacity: 0 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            onPanEnd={(e, info) => { if (info.offset.x < -40) go(1); else if (info.offset.x > 40) go(-1); }}
            className="relative touch-pan-y" style={{ width: pw * 2, height: ph, perspective: 2200 }}>
            <div className="absolute left-0 top-0 h-full cq overflow-hidden rounded-l-xl shadow-2xl" style={{ width: pw }}>{pages[leftIdx]}</div>
            <div className="absolute right-0 top-0 h-full cq overflow-hidden rounded-r-xl shadow-2xl" style={{ width: pw }}>{pages[rightIdx]}</div>
            <div className="pointer-events-none absolute left-1/2 top-0 h-full w-8 -translate-x-1/2 bg-[linear-gradient(90deg,transparent,rgba(59,31,43,.25),transparent)]" />
            {flip && (
              <motion.div className="absolute right-0 top-0 h-full" style={{ width: pw, transformStyle: 'preserve-3d', transformOrigin: 'left center' }}
                initial={{ rotateY: flip === 1 ? 0 : -180 }} animate={{ rotateY: flip === 1 ? -180 : 0 }} transition={{ duration: 0.9, ease: [0.6, 0.05, 0.25, 1] }}>
                <div className="face cq">{flip === 1 ? pages[2 * spread + 1] : pages[2 * (spread - 1) + 1]}</div>
                <div className="face cq" style={{ transform: 'rotateY(180deg)' }}>{flip === 1 ? pages[2 * spread + 2] : pages[2 * spread]}</div>
                <div className="page-curl run" />
              </motion.div>
            )}
          </motion.div>
          <div className="flex items-center gap-3" onClick={(e) => e.stopPropagation()}>
            <button className="icon-chip" onClick={() => go(-1)} disabled={spread === 0} aria-label="Previous page" data-testid="passport-prev-page"><ChevronLeft size={18} /></button>
            <span className="font-mono-p text-xs text-[#F6D6B5]" data-testid="passport-page-indicator">{spread + 1} / {last + 1}</span>
            <button className="icon-chip" onClick={() => go(1)} disabled={spread === last} aria-label="Next page" data-testid="passport-next-page"><ChevronRight size={18} /></button>
            <button className="icon-chip ml-4" onClick={onClose} aria-label="Close passport" data-testid="passport-close"><X size={16} /></button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
