import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Volume2, VolumeX, FastForward } from 'lucide-react';
import { audio } from '@/lib/audio';
import { APPROVED } from '@/data/wedding';
import { useJourney } from '@/context/JourneyContext';
import { Suitcase } from '@/components/suitcase/Suitcase';
import { PassportCover, InsideCover, IdentityPage } from '@/components/passport/PassportPages';
import { Stamp } from '@/components/passport/Stamp';
import { Petals } from '@/components/cinematic/Petals';
import { FoilButton, MaskedLines } from '@/components/common/Ui';

const useDims = () => {
  const get = () => {
    const vw = window.innerWidth; const vh = window.innerHeight;
    const pageW = Math.min(290, (vw - 28) / 2, vh * 0.3);
    return { vw, vh, W: Math.min(340, vw * 0.74), pageW, pageH: pageW * 1.42, mobile: vw < 640 };
  };
  const [d, setD] = useState(get);
  useEffect(() => { const on = () => setD(get()); window.addEventListener('resize', on); return () => window.removeEventListener('resize', on); }, []);
  return d;
};

const ORDER = ['sky', 'fall', 'ready', 'unlock', 'rise', 'cover', 'open', 'stamp', 'stamped', 'exit'];
const after = (phase, p) => ORDER.indexOf(phase) >= ORDER.indexOf(p);

const Burst = ({ n = 16, color = '#D9A34B', spread = 160, className = '' }) => (
  <div className={`pointer-events-none absolute left-1/2 top-1/2 ${className}`} aria-hidden="true">
    {Array.from({ length: n }).map((_, i) => {
      const a = (i / n) * Math.PI * 2; const r = spread * (0.5 + Math.random() * 0.5);
      return (
        <motion.span key={i} className="absolute h-1.5 w-1.5 rounded-full" style={{ background: color, boxShadow: `0 0 8px ${color}` }}
          initial={{ x: 0, y: 0, opacity: 1, scale: 1 }} animate={{ x: Math.cos(a) * r, y: Math.sin(a) * r * 0.6, opacity: 0, scale: 0.3 }}
          transition={{ duration: 1.1 + Math.random() * 0.5, ease: [0.2, 0.8, 0.3, 1] }} />
      );
    })}
  </div>
);

const RisingPetals = () => (
  <div className="pointer-events-none absolute left-1/2 top-0" aria-hidden="true">
    {Array.from({ length: 14 }).map((_, i) => (
      <motion.span key={i} className="petal-dot absolute"
        style={{ background: ['#E9A098', '#FFB703', '#F5BFA6', '#B96763'][i % 4] }}
        initial={{ x: (Math.random() - 0.5) * 120, y: 0, opacity: 0, rotate: 0 }}
        animate={{ x: (Math.random() - 0.5) * 520, y: -260 - Math.random() * 260, opacity: [0, 1, 1, 0], rotate: 360 * (Math.random() > 0.5 ? 1 : -1) }}
        transition={{ duration: 2.8 + Math.random(), delay: Math.random() * 0.6, ease: 'easeOut' }} />
    ))}
  </div>
);

const SkyBackdrop = ({ dusk }) => (
  <div className="absolute inset-0" aria-hidden="true">
    <div className="absolute inset-0 intro-sky" />
    <motion.div className="absolute inset-0 bg-[#783F54]" animate={{ opacity: dusk ? 0.18 : 0 }} transition={{ duration: 2 }} />
    <div className="sun-glow" />
    <div className="cloud drift-a" style={{ top: '14%', left: '-10%', transform: 'scale(1.4)' }} />
    <div className="cloud drift-b" style={{ top: '30%', left: '40%' }} />
    <div className="cloud drift-a" style={{ top: '52%', left: '10%', transform: 'scale(.8)', opacity: 0.7 }} />
    <div className="cloud drift-b" style={{ top: '8%', left: '70%', transform: 'scale(.9)' }} />
    <div className="distant-plane"><span className="trail" /><svg viewBox="0 0 40 14" className="w-8"><path d="M2 7 L30 7 Q38 7 38 7.5 Q36 9 30 9 L4 9Z M14 7 L8 1 H11 L20 7Z M14 9 L8 13 H11 L20 9Z M4 7 L1 3 H3 L7 7Z" fill="#783F54" opacity=".75" /></svg></div>
    <Petals count={22} />
  </div>
);

export default function Intro({ onDone }) {
  const { muted, toggleMute } = useJourney();
  const [phase, setPhase] = useState('sky');
  const [landed, setLanded] = useState(false);
  const [buckles, setBuckles] = useState([false, false]);
  const [lidOpen, setLidOpen] = useState(false);
  const d = useDims();
  const timers = useRef([]);
  const later = (fn, ms) => { timers.current.push(setTimeout(fn, ms)); };
  useEffect(() => () => { timers.current.forEach(clearTimeout); }, []);

  const begin = () => {
    audio.startMusic(); audio.sfx('whoosh'); setPhase('fall');
    later(() => { setLanded(true); audio.sfx('thud'); }, 1000);
    later(() => setPhase('ready'), 2100);
  };
  const unlock = () => {
    setPhase('unlock');
    later(() => { setBuckles([true, false]); audio.sfx('unlock'); }, 250);
    later(() => { setBuckles([true, true]); audio.sfx('unlock'); }, 700);
    later(() => { setLidOpen(true); audio.sfx('open'); }, 1150);
    later(() => setPhase('rise'), 1650);
    later(() => setPhase('cover'), 3700);
  };
  const openPassport = () => {
    if (phase !== 'cover') return;
    audio.sfx('page'); setPhase('open');
    later(() => setPhase('stamp'), 2100);
    later(() => { audio.sfx('stamp'); setPhase('stamped'); }, 2100 + 1150);
  };
  const enter = () => {
    if (phase === 'exit') return;
    audio.sfx('whoosh'); setPhase('exit'); onDone();
  };

  const caseTop = d.vh * 0.28 - d.W * 0.64;
  const bookCenterY = -d.vh * 0.04;
  const passportAnim = (() => {
    if (!after(phase, 'rise')) return { y: caseTop + 60, scale: 0.36, opacity: 0, rotateX: 30 };
    if (phase === 'rise') return { y: caseTop - 120, scale: 0.46, opacity: 1, rotateX: 18 };
    if (phase === 'exit') return { y: bookCenterY + 40, scale: 3.4, opacity: 0, rotateX: 0 };
    return { y: bookCenterY, scale: phase === 'cover' && d.mobile ? 1.3 : 1, opacity: 1, rotateX: 0 };
  })();
  const open = after(phase, 'open');

  return (
    <motion.div className={`fixed inset-0 z-[60] overflow-hidden ${phase === 'exit' ? 'pointer-events-none' : ''}`} data-testid="intro-overlay"
      exit={{ opacity: 0 }} transition={{ duration: 0.45, ease: 'easeOut' }}>
      <SkyBackdrop dusk={after(phase, 'cover')} />

      <motion.div className="floor" initial={{ opacity: 0, y: 60 }} animate={{ opacity: after(phase, 'fall') ? 1 : 0, y: after(phase, 'fall') ? 0 : 60 }} transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }} />

      {/* Suitcase */}
      <div className="absolute inset-x-0 bottom-[22%] flex justify-center">
      <motion.div className="relative"
        animate={after(phase, 'cover') ? { scale: 0.82, y: 70, opacity: 0.5, filter: 'blur(7px)' } : { scale: 1, y: 0, opacity: 1, filter: 'blur(0px)' }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}>
        <motion.div className="absolute left-1/2 -bottom-4 h-8 -translate-x-1/2 rounded-[50%] bg-[#5a2f33] blur-md" style={{ width: d.W * 1.05 }}
          initial={{ scale: 0.2, opacity: 0 }}
          animate={after(phase, 'fall') ? { scale: [0.2, 1, 0.8, 1, 0.95, 1], opacity: [0, 0.55, 0.4, 0.55, 0.5, 0.55] } : {}}
          transition={{ duration: 1.9, times: [0, 0.53, 0.68, 0.8, 0.9, 1] }} />
        <motion.div initial={{ y: '-130vh', rotate: -8 }}
          animate={after(phase, 'fall') ? { y: ['-130vh', '0vh', '-3.5vh', '0vh', '-0.8vh', '0vh'], rotate: [-8, 0, 1.4, 0, 0.3, 0] } : {}}
          transition={{ duration: 1.9, times: [0, 0.53, 0.68, 0.8, 0.9, 1], ease: ['easeIn', 'easeOut', 'easeIn', 'easeOut', 'easeIn'] }}>
          <Suitcase W={d.W} buckles={buckles} lidOpen={lidOpen} jiggle={landed && phase === 'fall'} />
        </motion.div>
        {landed && <Burst n={18} color="#E8C9A0" spread={d.W * 0.7} className="!top-auto bottom-0" />}
        {lidOpen && (
          <>
            <motion.div className="light-spill" initial={{ opacity: 0, scale: 0.4 }} animate={{ opacity: after(phase, 'cover') ? 0 : 1, scale: 1 }} transition={{ duration: 1.4 }} />
            <RisingPetals />
          </>
        )}
      </motion.div>
      </div>

      {/* Passport */}
      <div className="absolute left-1/2 top-1/2" style={{ perspective: 2200 }}>
        <motion.div className="relative" style={{ width: d.pageW * 2, height: d.pageH, marginLeft: -d.pageW, marginTop: -d.pageH / 2, transformStyle: 'preserve-3d' }}
          initial={false} animate={passportAnim} transition={{ duration: phase === 'rise' ? 1.8 : 1.4, ease: [0.22, 1, 0.36, 1] }}>
          <motion.div className="relative h-full w-full" style={{ transformStyle: 'preserve-3d' }}
            animate={{ x: open ? 0 : -d.pageW / 2, ...(phase === 'stamped' ? { y: [0, 5, -2, 0] } : {}) }}
            transition={{ duration: phase === 'stamped' ? 0.35 : 1.4, ease: [0.6, 0.05, 0.2, 1] }}>
            <div className="absolute right-0 top-0 h-full page-stack cq" style={{ width: d.pageW }}>
              <IdentityPage />
              {after(phase, 'stamp') && (
                <motion.div className="absolute right-[4%] bottom-[16%]" style={{ width: d.pageW * 0.56 }}
                  initial={{ y: -340, scale: 2.4, rotate: -24, opacity: 0 }}
                  animate={{ y: [-340, -90, -90, 0], scale: [2.4, 1.35, 1.35, 1], rotate: [-24, -14, -14, -9], opacity: [0, 1, 1, 1] }}
                  transition={{ duration: 1.15, times: [0, 0.45, 0.75, 1], ease: ['easeOut', 'linear', 'easeIn'] }}>
                  <motion.div initial={{ clipPath: 'circle(18% at 50% 50%)' }} animate={phase === 'stamped' ? { clipPath: 'circle(75% at 50% 50%)' } : {}} transition={{ duration: 0.7 }}>
                    <Stamp stamp={APPROVED} size={d.pageW * 0.56} testid="approved-stamp" />
                  </motion.div>
                  {phase === 'stamped' && <Burst n={20} spread={d.pageW * 0.7} />}
                </motion.div>
              )}
            </div>
            <div role="button" tabIndex={0} aria-label="Open the passport" data-testid="passport-cover-button"
              onClick={openPassport} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && openPassport()}
              className={`absolute right-0 top-0 h-full cq ${phase === 'cover' ? 'cursor-pointer' : ''}`}
              style={{ width: d.pageW, transformStyle: 'preserve-3d', transformOrigin: 'left center', transform: `rotateY(${open ? -178 : 0}deg)`, transition: 'transform 1.6s cubic-bezier(.6,.05,.2,1)' }}>
              <motion.div className="face cq" drag={phase === 'cover' ? 'x' : false} dragConstraints={{ left: 0, right: 0 }} dragElastic={0.15}
                onDragEnd={(e, info) => { if (info.offset.x < -30) openPassport(); }}><PassportCover /></motion.div>
              <div className="face cq" style={{ transform: 'rotateY(180deg)' }}><InsideCover /></div>
              <div className={`page-curl ${open ? 'run' : ''}`} />
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Copy & controls */}
      <div className="absolute inset-x-0 top-[13%] sm:top-[15%] flex flex-col items-center px-6 text-center">
        <AnimatePresence mode="popLayout">
          {phase === 'sky' && (
            <motion.div key="sky" exit={{ opacity: 0, y: -20 }} className="flex flex-col items-center gap-8">
              <p className="font-deva text-5xl sm:text-6xl text-[#8C4F50]/90">सुर</p>
              <MaskedLines onLoad lines={['An extraordinary', 'journey awaits…']} className="font-serif-c italic text-4xl sm:text-5xl lg:text-6xl text-[#5a2f33] leading-[1.05]" delay={0.4} testid="intro-message" />
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.4, duration: 0.9 }}>
                <FoilButton onClick={begin} testid="begin-journey-button" className="pulse-ring">Begin the Journey</FoilButton>
              </motion.div>
              <p className="text-xs text-[#5a2f33]/80 max-w-xs">Gentle music and sound will play. You can mute anytime.</p>
            </motion.div>
          )}
          {(phase === 'ready' || phase === 'unlock') && (
            <motion.div key="ready" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex flex-col items-center gap-6">
              <MaskedLines onLoad lines={['Your invitation', 'has arrived.']} className="font-serif-c italic text-4xl sm:text-5xl text-[#5a2f33] leading-[1.05]" testid="invitation-arrived-text" />
              {phase === 'ready' && (
                <FoilButton onClick={unlock} testid="unlock-journey-button">Unlock Your Journey</FoilButton>
              )}
            </motion.div>
          )}
          {phase === 'cover' && (
            <motion.p key="hint" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="font-regal text-xs tracking-[0.35em] text-[#5a2f33] mt-2" data-testid="passport-open-hint">
              TAP OR SWIPE THE PASSPORT TO OPEN
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {phase === 'stamped' && (
          <motion.div key="enter" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ delay: 0.6, duration: 0.8 }}
            className="absolute inset-x-0 bottom-[7%] flex flex-col items-center gap-4 px-6 text-center">
            <p className="font-regal text-sm tracking-[0.3em] text-[#5a2f33]">JOURNEY APPROVED</p>
            <FoilButton onClick={enter} testid="enter-journey-button">Enter the Journey</FoilButton>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="absolute left-4 top-4 sm:left-6 sm:top-6 z-10">
        <button onClick={toggleMute} className="icon-chip" aria-label={muted ? 'Unmute sound' : 'Mute sound'} data-testid="intro-music-toggle">
          {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
        </button>
      </div>
      <div className="absolute right-4 top-4 sm:right-6 sm:top-6 z-10">
        <button onClick={() => { setPhase('exit'); onDone(); }} className="icon-chip !w-auto px-4 gap-2 text-xs font-semibold tracking-wider" data-testid="skip-intro-button">
          Skip intro <FastForward size={14} />
        </button>
      </div>
    </motion.div>
  );
}
