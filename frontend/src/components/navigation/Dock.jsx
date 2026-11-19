import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Map, CalendarHeart, Ticket, Volume2, VolumeX, Wind, RotateCcw } from 'lucide-react';
import { useJourney } from '@/context/JourneyContext';
import { STAMPS } from '@/data/wedding';

const Item = ({ icon: Icon, label, onClick, testid, active, badge }) => (
  <motion.button whileHover={{ y: -3 }} whileTap={{ scale: 0.92 }} onClick={onClick} data-testid={testid} aria-label={label} aria-pressed={active}
    className={`group relative flex flex-col items-center gap-1 rounded-full px-2.5 py-2 sm:px-3 text-[#F6D6B5] transition-colors duration-300 hover:text-[#FBE3A1] ${active ? 'text-[#FBE3A1]' : ''}`}>
    <Icon size={18} strokeWidth={1.6} />
    <span className="hidden sm:block text-[10px] font-semibold tracking-[0.14em] uppercase">{label}</span>
    {badge != null && <span className="absolute -right-0.5 -top-0.5 min-w-[18px] rounded-full bg-[#D9A34B] px-1 text-[10px] font-bold text-[#3B1F2B]">{badge}</span>}
  </motion.button>
);

const Progress = () => {
  const [p, setP] = useState(0);
  useEffect(() => {
    const on = () => { const h = document.documentElement.scrollHeight - window.innerHeight; setP(h > 0 ? window.scrollY / h : 0); };
    on(); window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  return (
    <div className="relative h-px w-24 sm:w-40 bg-[#F6D6B5]/30" data-testid="journey-progress" aria-label={`Journey ${Math.round(p * 100)}% complete`}>
      <div className="absolute inset-y-0 left-0 bg-[#D9A34B]" style={{ width: `${p * 100}%` }} />
      <svg viewBox="0 0 24 24" className="absolute -top-[7px] h-[15px] w-[15px] -translate-x-1/2 text-[#FBE3A1]" style={{ left: `${p * 100}%` }}><path fill="currentColor" d="M21 12l-7-2-4-7H8l2 7-5 0-2-2H2l1 4-1 4h1l2-2h5l-2 7h2l4-7z" /></svg>
    </div>
  );
};

export const Dock = () => {
  const { setPanel, panel, travelTo, muted, toggleMute, reduced, setReduced, replayIntro, stamps } = useJourney();
  return (
    <>
      <motion.header initial={{ y: -40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.6, duration: 0.8 }}
        className="fixed left-3 right-3 top-3 sm:left-6 sm:right-6 sm:top-5 z-50 flex items-center justify-between pointer-events-none">
        <button onClick={() => travelTo('welcome', 'Welcome')} className="pointer-events-auto flex items-center gap-2.5 rounded-full bg-[#4A2635]/60 py-1.5 pl-1.5 pr-4 backdrop-blur-xl ring-1 ring-[#D9A34B]/40" data-testid="brand-home-button">
          <img src="/favicon.svg" alt="" className="h-8 w-8" />
          <span className="font-regal text-sm tracking-[0.35em] text-[#F6D6B5]">SOOR</span>
        </button>
        <div className="pointer-events-auto hidden sm:flex items-center gap-3 rounded-full bg-[#4A2635]/60 px-4 py-3 backdrop-blur-xl ring-1 ring-[#D9A34B]/40">
          <span className="font-mono-p text-[10px] tracking-widest text-[#F6D6B5]">SJC</span><Progress /><span className="font-mono-p text-[10px] tracking-widest text-[#F6D6B5]">RJA</span>
        </div>
        <button onClick={toggleMute} className="icon-chip pointer-events-auto" aria-label={muted ? 'Unmute music' : 'Mute music'} data-testid="music-toggle-button">
          {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
        </button>
      </motion.header>

      <div className="pointer-events-none fixed inset-x-0 bottom-3 z-50 flex justify-center sm:bottom-5">
      <motion.nav initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.9, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-auto" aria-label="Journey navigation" data-testid="journey-dock">
        <div className="flex items-center gap-0.5 sm:gap-1 rounded-full bg-[#3B1F2B]/75 px-2 py-1 sm:px-3 backdrop-blur-xl ring-1 ring-[#D9A34B]/50 shadow-[0_20px_50px_-15px_rgba(59,31,43,.8)]">
          <Item icon={BookOpen} label="Passport" testid="dock-passport-button" onClick={() => setPanel('passport')} active={panel === 'passport'} badge={`${stamps.length}/${STAMPS.length}`} />
          <Item icon={Map} label="Map" testid="dock-map-button" onClick={() => setPanel('map')} active={panel === 'map'} />
          <Item icon={CalendarHeart} label="Itinerary" testid="dock-itinerary-button" onClick={() => travelTo('lucknow-events', 'The itinerary')} />
          <Item icon={Ticket} label="RSVP" testid="dock-rsvp-button" onClick={() => travelTo('rsvp', 'Boarding')} />
          <span className="mx-0.5 sm:mx-1 h-6 w-px bg-[#D9A34B]/30" />
          <Item icon={Wind} label={reduced ? 'Calm on' : 'Calm'} testid="dock-reduce-motion-button" onClick={() => setReduced(!reduced)} active={reduced} />
          <Item icon={RotateCcw} label="Replay" testid="dock-replay-intro-button" onClick={replayIntro} />
        </div>
      </motion.nav>
      </div>
    </>
  );
};
