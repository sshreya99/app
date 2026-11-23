import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BookOpen, Map, CalendarHeart, Ticket, Volume2, VolumeX, Wind, RotateCcw, ChevronDown, Check } from 'lucide-react';
import { useJourney } from '@/context/JourneyContext';
import { JOURNEY_MODES } from '@/data/wedding';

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

// Discreet passport-style switcher for the viewing preference (not an invitation list).
const JourneySwitch = () => {
  const { mode, setMode } = useJourney();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const cur = JOURNEY_MODES.find((m) => m.id === (mode || 'complete'));
  useEffect(() => {
    if (!open) return undefined;
    const out = (e) => { if (!ref.current?.contains(e.target)) setOpen(false); };
    const esc = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('pointerdown', out); window.addEventListener('keydown', esc);
    return () => { document.removeEventListener('pointerdown', out); window.removeEventListener('keydown', esc); };
  }, [open]);
  return (
    <div ref={ref} className="pointer-events-auto relative">
      <button onClick={() => setOpen((o) => !o)} aria-haspopup="listbox" aria-expanded={open} aria-label={`Journey view: ${cur.short}. Change journey`} data-testid="journey-switch-button"
        className="flex h-10 items-center gap-2 rounded-full bg-[#4A2635]/60 pl-1.5 pr-3 backdrop-blur-xl ring-1 ring-[#D9A34B]/50 transition-colors duration-300 hover:bg-[#8C4F50]/80">
        <span className="flex h-7 w-5 items-center justify-center rounded-[3px] bg-[linear-gradient(160deg,#A0585A,#5E2F35)] ring-1 ring-[#D9A34B]/80"><span className="h-2 w-2 rounded-full bg-[#F3D27A]" /></span>
        <span className="font-regal text-[10px] font-bold tracking-[0.16em] text-[#F6D6B5]" data-testid="journey-switch-label">{cur.short.toUpperCase()}</span>
        <ChevronDown size={13} className={`text-[#F6D6B5] transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: -8, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -6 }} transition={{ duration: 0.25 }} className="absolute right-0 top-12 w-64 origin-top-right">
          <div role="listbox" aria-label="Choose a journey view" className="passport-page rounded-2xl p-2 shadow-[0_24px_50px_-18px_rgba(59,31,43,.8)] ring-1 ring-[#D9A34B]/70" data-testid="journey-switch-menu">
            <p className="px-3 pb-1 pt-2 font-regal text-[9px] tracking-[0.3em] text-[#8C4F50]">VIEW THE JOURNEY AS</p>
            {JOURNEY_MODES.map((m) => (
              <button key={m.id} role="option" aria-selected={m.id === cur.id} onClick={() => { setOpen(false); if (m.id !== mode) setMode(m.id); }} data-testid={`journey-switch-${m.id}`}
                className={`flex w-full items-center justify-between gap-3 rounded-xl px-3 py-2.5 text-left transition-colors duration-200 hover:bg-[#F6D6B5]/70 ${m.id === cur.id ? 'bg-[#F6D6B5]/60' : ''}`}>
                <span><span className="block font-serif-c text-lg font-semibold leading-tight text-[#3B1F2B]">{m.title}</span><span className="block font-serif-c text-sm italic text-[#5a2f33]">{m.sub}</span></span>
                {m.id === cur.id && <Check size={15} className="shrink-0 text-[#597D72]" />}
              </button>
            ))}
          </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export const Dock = () => {
  const { setPanel, panel, travelTo, muted, toggleMute, reduced, setReduced, replayIntro, stamps, journey } = useJourney();
  const got = journey.stamps.filter((s) => stamps.includes(s.id)).length;
  return (
    <>
      <motion.header initial={{ y: -40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.6, duration: 0.8 }}
        className="fixed left-3 right-3 top-3 sm:left-6 sm:right-6 sm:top-5 z-50 flex items-center justify-between pointer-events-none">
        <button onClick={() => travelTo('welcome', 'Welcome')} className="pointer-events-auto flex items-center gap-2.5 rounded-full bg-[#4A2635]/60 py-1.5 pl-1.5 pr-4 backdrop-blur-xl ring-1 ring-[#D9A34B]/40" data-testid="brand-home-button">
          <img src="/favicon.svg" alt="" className="h-8 w-8" />
          <span className="hidden font-regal text-sm tracking-[0.35em] text-[#F6D6B5] min-[400px]:block">SOOR</span>
        </button>
        <div className="pointer-events-auto hidden sm:flex items-center gap-3 rounded-full bg-[#4A2635]/60 px-4 py-3 backdrop-blur-xl ring-1 ring-[#D9A34B]/40">
          <span className="font-mono-p text-[10px] tracking-widest text-[#F6D6B5]">SJC</span><Progress /><span className="font-mono-p text-[10px] tracking-widest text-[#F6D6B5]">RJA</span>
        </div>
        <div className="flex items-center gap-2">
          <JourneySwitch />
          <button onClick={toggleMute} className="icon-chip pointer-events-auto" aria-label={muted ? 'Unmute music' : 'Mute music'} data-testid="music-toggle-button">
            {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
          </button>
        </div>
      </motion.header>

      <div className="pointer-events-none fixed inset-x-0 bottom-3 z-50 flex justify-center sm:bottom-5">
      <motion.nav initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.9, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-auto" aria-label="Journey navigation" data-testid="journey-dock">
        <div className="flex items-center gap-0.5 sm:gap-1 rounded-full bg-[#3B1F2B]/75 px-2 py-1 sm:px-3 backdrop-blur-xl ring-1 ring-[#D9A34B]/50 shadow-[0_20px_50px_-15px_rgba(59,31,43,.8)]">
          <Item icon={BookOpen} label="Passport" testid="dock-passport-button" onClick={() => setPanel('passport')} active={panel === 'passport'} badge={`${got}/${journey.stamps.length}`} />
          <Item icon={Map} label="Map" testid="dock-map-button" onClick={() => setPanel('map')} active={panel === 'map'} />
          <Item icon={CalendarHeart} label="Itinerary" testid="dock-itinerary-button" onClick={() => travelTo(journey.itineraryId, 'The itinerary')} />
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
