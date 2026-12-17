import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { IMG, INTRO_IMG, STORY_IMG } from '@/data/wedding';

const PRELOAD = [IMG.logo, ...Object.values(INTRO_IMG), STORY_IMG.ganpati, IMG.coupleRef, IMG.palace, IMG.rumi];

export default function Loader({ onDone }) {
  const [p, setP] = useState(0);
  useEffect(() => {
    let done = 0; let alive = true;
    const start = Date.now();
    const tick = () => { done += 1; if (alive) setP(done / PRELOAD.length); };
    PRELOAD.forEach((src) => { const i = new Image(); i.onload = tick; i.onerror = tick; i.src = src; });
    const iv = setInterval(() => {
      if (done >= PRELOAD.length && Date.now() - start > 1600) { clearInterval(iv); if (alive) onDone(); }
    }, 150);
    const failSafe = setTimeout(() => { if (alive) onDone(); }, 9000);
    return () => { alive = false; clearInterval(iv); clearTimeout(failSafe); };
  }, [onDone]);

  const C = 2 * Math.PI * 70;
  return (
    <motion.div className="fixed inset-0 z-[70] flex flex-col items-center justify-center gap-8 bg-[#3B1F2B] text-[#F6D6B5]" exit={{ opacity: 0 }} data-testid="loading-screen">
      <div className="relative h-44 w-44">
        <svg viewBox="0 0 160 160" className="absolute inset-0 -rotate-90">
          <circle cx="80" cy="80" r="70" fill="none" stroke="#D9A34B33" strokeWidth="2" />
          <circle cx="80" cy="80" r="70" fill="none" stroke="#D9A34B" strokeWidth="2" strokeDasharray={C} strokeDashoffset={C * (1 - p)} style={{ transition: 'stroke-dashoffset .4s ease' }} />
        </svg>
        <div className="absolute inset-4 overflow-hidden rounded-full ring-1 ring-[#D9A34B]/50">
          <img src={IMG.logo} alt="SOOR" className="h-full w-full object-cover loader-breathe" />
        </div>
      </div>
      <div className="text-center">
        <p className="font-regal tracking-[0.6em] text-sm">SOOR</p>
        <p className="font-serif-c italic text-lg text-[#F5BFA6] mt-2" data-testid="loading-progress">Preparing your journey · {Math.round(p * 100)}%</p>
      </div>
    </motion.div>
  );
}
