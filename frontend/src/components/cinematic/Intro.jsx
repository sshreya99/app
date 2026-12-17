import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Volume2, VolumeX, FastForward, Music, Music2 } from 'lucide-react';
import { audio } from '@/lib/audio';
import { APPROVED, IMG, INTRO_IMG, STORY_IMG } from '@/data/wedding';
import { useJourney } from '@/context/JourneyContext';
import { Suitcase } from '@/components/suitcase/Suitcase';
import { PassportCover, InsideCover, IdentityPage } from '@/components/passport/PassportPages';
import { Stamp } from '@/components/passport/Stamp';
import { IntroWorld } from '@/components/cinematic/IntroWorld';
import { ChooseLeftPage, ChooseRightPage, ChooseSheet } from '@/components/passport/JourneyChoice';
import { FoilButton, MaskedLines } from '@/components/common/Ui';

const useDims = () => {
  const get = () => {
    const vw = window.innerWidth; const vh = window.innerHeight;
    const pageW = Math.min(290, (vw - 28) / 2, vh * 0.3);
    const pageH = pageW * 1.42; const mobile = vw < 640;
    // The journey-selection spread gets the whole stage, so the book may grow to stay legible.
    const chooseScale = mobile ? 1 : Math.max(1, Math.min(1.6, (vh * 0.8) / pageH, (vw - 80) / (2 * pageW)));
    return { vw, vh, W: Math.min(340, vw * 0.74), pageW, pageH, mobile, chooseScale };
  };
  const [d, setD] = useState(get);
  useEffect(() => { const on = () => setD(get()); window.addEventListener('resize', on); return () => window.removeEventListener('resize', on); }, []);
  return d;
};

const ORDER = ['sky', 'bless', 'fall', 'ready', 'unlock', 'rise', 'cover', 'open', 'stamp', 'stamped', 'choose', 'exit'];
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

const FLOURISH = 'M158 30 C 128 30, 116 10, 92 13 C 72 16, 72 38, 90 38 C 104 38, 104 22, 92 24 M90 38 C 60 43, 30 30, 4 31';

// The SOOR identity resolves out of the haze: emblem, a gold flourish drawn outward, a few notes of music.
const Swash = ({ dir }) => (
  <svg viewBox="0 0 160 50" className="w-24 sm:w-40" style={{ scale: `${dir} 1` }} aria-hidden="true">
    <motion.path d={FLOURISH} fill="none" stroke="#F3D27A" strokeWidth="1.4" strokeLinecap="round" initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }} transition={{ duration: 1.6, delay: 0.9, ease: 'easeInOut' }} />
    <motion.circle cx="4" cy="31" r="2.2" fill="#FBE3A1" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 2.3, duration: 0.4 }} />
  </svg>
);
const NOTES = [[Music, '-left-1 -top-3', 2.1], [Music2, '-right-2 top-0', 2.4], [Music, 'right-[18%] -bottom-4', 2.7]];

const LogoReveal = () => (
  <div className="relative flex items-center justify-center" data-testid="intro-logo-reveal">
    <Swash dir={1} />
    <motion.div className="emblem-medallion thin relative z-[1] mx-1 h-24 w-24 shrink-0 sm:h-32 sm:w-32" style={{ boxShadow: '0 0 0 5px rgba(251,227,161,.22), 0 0 60px 8px rgba(255,214,140,.55)' }}
      initial={{ opacity: 0, scale: 0.7, filter: 'blur(14px)' }} animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }} transition={{ duration: 1.5, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}>
      <img src={IMG.logo} alt="SOOR emblem" className="h-full w-full rounded-full object-cover" draggable="false" />
    </motion.div>
    <Swash dir={-1} />
    {NOTES.map(([Icon, pos, delay]) => (
      <motion.span key={pos} className={`absolute ${pos} text-[#FBE3A1]`} initial={{ opacity: 0, y: 10 }} animate={{ opacity: [0, 0.9, 0.6], y: [10, -4, -8] }} transition={{ duration: 2.4, delay, ease: 'easeOut' }} aria-hidden="true"><Icon size={14} strokeWidth={1.5} /></motion.span>
    ))}
  </div>
);

export default function Intro({ onDone, savedMode }) {
  const { muted, toggleMute, reduced } = useJourney();
  const [lit, setLit] = useState(false);
  const [picked, setPicked] = useState(null);
  const [phase, setPhase] = useState('sky');
  const [landed, setLanded] = useState(false);
  const [buckles, setBuckles] = useState([false, false]);
  const [lidOpen, setLidOpen] = useState(false);
  const d = useDims();
  const timers = useRef([]);
  const later = (fn, ms) => { timers.current.push(setTimeout(fn, ms)); };
  useEffect(() => () => { timers.current.forEach(clearTimeout); }, []);

  // One intentional click starts the whole opening; every later beat plays on its own until the journey choice.
  const begin = () => {
    if (lit) return;
    setLit(true); audio.startMusic();
    const at = (ms, fn) => later(fn, ms);
    if (reduced) { at(240, () => setPhase('bless')); at(2200, () => setPhase('choose')); return; }
    at(240, () => { setPhase('bless'); audio.sfx('chime'); });
    const T = 3500; // Ganpati blessing
    at(T, () => { audio.sfx('whoosh'); setPhase('fall'); });
    at(T + 1000, () => { setLanded(true); audio.sfx('thud'); });
    at(T + 2100, () => setPhase('ready'));
    at(T + 2900, () => setPhase('unlock'));
    at(T + 3150, () => { setBuckles([true, false]); audio.sfx('unlock'); });
    at(T + 3600, () => { setBuckles([true, true]); audio.sfx('unlock'); });
    at(T + 4050, () => { setLidOpen(true); audio.sfx('open'); });
    at(T + 4550, () => setPhase('rise'));
    at(T + 6500, () => setPhase('cover'));
    at(T + 7300, () => { audio.sfx('page'); setPhase('open'); });
    at(T + 9300, () => setPhase('stamp'));
    at(T + 10450, () => { audio.sfx('stamp'); setPhase('stamped'); });
    at(T + 12200, () => { audio.sfx('page'); setPhase('choose'); });
  };
  const pick = (m) => {
    if (picked || phase !== 'choose') return;
    setPicked(m);
    later(() => audio.sfx('stamp'), 720);
    later(() => { audio.sfx('whoosh'); setPhase('exit'); onDone(m); }, 1900);
  };
  // Skipping never silently picks a side: without a saved preference it jumps to the selection spread.
  const skip = () => {
    if (phase === 'exit' || picked) return;
    timers.current.forEach(clearTimeout); timers.current = [];
    if (savedMode) { setPhase('exit'); onDone(); return; }
    setPhase('choose');
  };

  const caseTop = d.vh * 0.28 - d.W * 0.64;
  const bookCenterY = -d.vh * 0.04;
  const passportAnim = (() => {
    if (!after(phase, 'rise')) return { y: caseTop + 60, scale: 0.36, opacity: 0, rotateX: 30 };
    if (phase === 'rise') return { y: caseTop - 120, scale: 0.46, opacity: 1, rotateX: 18 };
    if (phase === 'exit') return { y: bookCenterY + 40, scale: 3.4, opacity: 0, rotateX: 0 };
    if (phase === 'choose') return d.mobile ? { y: bookCenterY - 40, scale: 0.7, opacity: 0, rotateX: 0 } : { y: 0, scale: d.chooseScale, opacity: 1, rotateX: 0 };
    return { y: bookCenterY, scale: phase === 'cover' && d.mobile ? 1.3 : 1, opacity: 1, rotateX: 0 };
  })();
  const open = after(phase, 'open');
  const chose = after(phase, 'choose');
  const choiceProps = { picked, current: savedMode, onPick: pick };

  return (
    <motion.div className={`fixed inset-0 z-[60] overflow-hidden ${phase === 'exit' ? 'pointer-events-none' : ''}`} data-testid="intro-overlay"
      exit={{ opacity: 0 }} transition={{ duration: 0.45, ease: 'easeOut' }}>
      <IntroWorld begun={phase !== 'sky'} dusk={after(phase, 'cover')} reduced={reduced} />

      <motion.div className="floor" style={{ backgroundImage: `url(${INTRO_IMG.terrace})` }} initial={{ opacity: 0, y: 60 }} animate={{ opacity: after(phase, 'fall') ? 1 : 0, y: after(phase, 'fall') ? 0 : 60 }} transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }} />

      {/* Suitcase */}
      <div className="absolute inset-x-0 bottom-[22%] flex justify-center">
      <motion.div className="relative"
        animate={after(phase, 'cover') ? { scale: 0.82, y: 70, opacity: 0.5, filter: 'blur(7px)' } : { scale: 1, y: 0, opacity: 1, filter: 'blur(0px)' }}
        transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}>
        {landed && <motion.div className="case-glow" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.6 }} />}
        <motion.div className="absolute left-1/2 -bottom-1 h-4 -translate-x-1/2 rounded-[50%] bg-[#2a1018] blur-[5px]" style={{ width: d.W * 0.9 }}
          initial={{ opacity: 0 }} animate={{ opacity: landed ? 0.75 : 0 }} transition={{ duration: 0.4 }} />
        <motion.div className="absolute left-1/2 -bottom-6 h-12 -translate-x-1/2 rounded-[50%] bg-[#4A2635] blur-xl" style={{ width: d.W * 1.25 }}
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
              {!d.mobile && <ChooseRightPage {...choiceProps} />}
            </div>
            {/* Identity leaf: turns to reveal the journey-selection spread */}
            <div className="absolute right-0 top-0 h-full" data-testid="passport-identity-leaf"
              style={{ width: d.pageW, transformStyle: 'preserve-3d', transformOrigin: 'left center', transform: `rotateY(${chose ? -176 : 0}deg) translateZ(0.5px)`, transition: 'transform 1.5s cubic-bezier(.6,.05,.2,1)' }}>
              <div className="face cq"><IdentityPage /></div>
              <div className="face cq" style={{ transform: 'rotateY(180deg)', borderRadius: '12px 4px 4px 12px' }}>{!d.mobile && <ChooseLeftPage {...choiceProps} />}</div>
              {after(phase, 'stamp') && (
                <motion.div className="absolute right-[4%] bottom-[16%]" style={{ width: d.pageW * 0.56, z: 2, backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
                  initial={{ y: -340, scale: 2.4, rotate: -24, opacity: 0 }}
                  animate={{ y: [-340, -90, -90, 0], scale: [2.4, 1.35, 1.35, 1], rotate: [-24, -14, -14, -9], opacity: [0, 1, 1, 1] }}
                  transition={{ duration: 1.15, times: [0, 0.45, 0.75, 1], ease: ['easeOut', 'linear', 'easeIn'] }}>
                  <motion.div initial={{ clipPath: 'circle(18% at 50% 50%)' }} animate={after(phase, 'stamped') ? { clipPath: 'circle(75% at 50% 50%)' } : {}} transition={{ duration: 0.7 }}>
                    <Stamp stamp={APPROVED} size={d.pageW * 0.56} testid="approved-stamp" />
                  </motion.div>
                  {phase === 'stamped' && <Burst n={20} spread={d.pageW * 0.7} />}
                </motion.div>
              )}
              <div className={`page-curl ${chose ? 'run' : ''}`} />
            </div>
            <div data-testid="passport-cover" className="absolute right-0 top-0 h-full cq"
              style={{ width: d.pageW, transformStyle: 'preserve-3d', transformOrigin: 'left center', transform: `rotateY(${open ? -178 : 0}deg) translateZ(1px)`, transition: 'transform 1.6s cubic-bezier(.6,.05,.2,1)' }}>
              <div className="face cq"><PassportCover /></div>
              <div className="face cq" style={{ transform: 'rotateY(180deg)' }}><InsideCover /></div>
              <div className={`page-curl ${open ? 'run' : ''}`} />
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Phones: the selection as one tall passport page */}
      <AnimatePresence>
        {d.mobile && phase === 'choose' && (
          <motion.div key="sheet" className="absolute inset-0 flex items-center justify-center overflow-y-auto px-4 pb-6 pt-20" style={{ perspective: 1400 }}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: 1.2 }} transition={{ duration: 0.5 }}>
            <motion.div className="w-full max-w-[420px]" style={{ transformOrigin: '50% 0%' }} initial={{ rotateX: -70, y: 30 }} animate={{ rotateX: 0, y: 0 }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}>
              <ChooseSheet {...choiceProps} />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Copy & controls */}
      <div className={`absolute inset-x-0 flex flex-col items-center px-6 text-center ${phase === 'sky' || phase === 'bless' ? 'top-[15%] sm:top-[8%]' : 'top-[13%] sm:top-[15%]'}`}>
        <AnimatePresence mode="popLayout">
          {phase === 'sky' && (
            <motion.div key="sky" exit={{ opacity: 0, y: -60, filter: 'blur(6px)' }} transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }} className="relative flex flex-col items-center">
              <div className="intro-scrim" />
              <LogoReveal />
              <motion.p className="intro-ink mt-5 flex items-center gap-4 font-regal text-2xl tracking-[0.45em] sm:text-3xl" initial={{ opacity: 0, letterSpacing: '0.9em' }} animate={{ opacity: 1, letterSpacing: '0.45em' }} transition={{ duration: 1.4, delay: 1 }} data-testid="intro-wordmark">
                <span className="pl-[0.45em]">SOOR</span><span className="h-px w-8 bg-[#F3D27A]" /><span className="font-deva text-3xl tracking-normal text-[#FBE3A1] sm:text-4xl">सुर</span>
              </motion.p>
              <MaskedLines onLoad lines={['Two hearts.', 'One melody.']} className="intro-ink mt-5 font-serif-c italic text-[2.6rem] leading-[1.02] sm:text-6xl lg:text-7xl" delay={1.3} testid="intro-message" />
              <motion.p className="intro-ink mt-4 max-w-md font-serif-c text-lg sm:text-xl" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.9, duration: 0.9 }} data-testid="intro-subline">A journey across skies, cities, and forever.</motion.p>
              <motion.div className="mt-8" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 2.2, duration: 0.9 }}>
                <FoilButton onClick={begin} testid="begin-journey-button" className={lit ? 'lit' : 'pulse-ring'}>Begin Our Journey</FoilButton>
              </motion.div>
              <motion.p className="intro-ink mt-5 max-w-xs text-xs opacity-90" initial={{ opacity: 0 }} animate={{ opacity: 0.9 }} transition={{ delay: 2.6 }}>Gentle music will play. You can mute anytime.</motion.p>
            </motion.div>
          )}
          {phase === 'bless' && (
            <motion.div key="bless" initial={{ opacity: 0, scale: 0.92 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, y: -40, filter: 'blur(6px)' }} transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }} className="relative flex flex-col items-center" data-testid="ganpati-blessing">
              <div className="relative h-[42svh] max-h-[380px] min-h-[220px] aspect-square">
                <div className="ganpati-rays" />
                <motion.img src={STORY_IMG.ganpati} alt="Lord Ganesha" draggable="false" className="ganpati-img relative h-full w-full rounded-full object-cover"
                  initial={{ filter: 'brightness(1.6) blur(8px)' }} animate={{ filter: 'brightness(1) blur(0px)' }} transition={{ duration: 1.4 }} />
              </div>
              <motion.p className="intro-ink mt-5 font-deva text-3xl text-[#FBE3A1] sm:text-4xl" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.9 }}>॥ श्री गणेशाय नमः ॥</motion.p>
              <motion.p className="intro-ink mt-2 font-serif-c text-lg italic sm:text-xl" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1, duration: 0.9 }}>With the blessings of Lord Ganesha, our journey begins.</motion.p>
            </motion.div>
          )}
          {(phase === 'ready' || phase === 'unlock') && (
            <motion.div key="ready" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="flex flex-col items-center gap-6">
              <MaskedLines onLoad lines={['Your invitation', 'has arrived.']} className="intro-ink font-serif-c italic text-4xl sm:text-5xl leading-[1.05]" testid="invitation-arrived-text" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <AnimatePresence>
        {phase === 'stamped' && (
          <motion.div key="enter" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ delay: 0.6, duration: 0.8 }}
            className="absolute inset-x-0 bottom-[7%] flex flex-col items-center gap-4 px-6 text-center">
            <p className="intro-ink font-regal text-sm tracking-[0.3em]" data-testid="journey-approved-text">JOURNEY APPROVED</p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="absolute left-4 top-4 sm:left-6 sm:top-6 z-10">
        <button onClick={toggleMute} className="icon-chip" aria-label={muted ? 'Unmute sound' : 'Mute sound'} data-testid="intro-music-toggle">
          {muted ? <VolumeX size={16} /> : <Volume2 size={16} />}
        </button>
      </div>
      <div className="absolute right-4 top-4 sm:right-6 sm:top-6 z-10">
        {(phase !== 'choose' || savedMode) && (
          <button onClick={skip} className="icon-chip !w-auto px-4 gap-2 text-xs font-semibold tracking-wider" data-testid="skip-intro-button">
            Skip intro <FastForward size={14} />
          </button>
        )}
      </div>
    </motion.div>
  );
}
