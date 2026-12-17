import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { COUPLE, FOREVER, INTRO_IMG, STORY_IMG } from '@/data/wedding';
import { useJourney } from '@/context/JourneyContext';
import { audio } from '@/lib/audio';
import { Petals } from '@/components/cinematic/Petals';
import { PassportCover, InsideCover } from '@/components/passport/PassportPages';
import { Stamp } from '@/components/passport/Stamp';

const EASE = [0.22, 1, 0.36, 1];
const TRAIL = 'M-40 150 Q 300 40 620 110';
const NOTE = 'M620 110 C 650 120 668 150 640 160 C 618 166 612 140 636 134 C 650 131 656 140 656 146 L 656 52 C 680 70 700 80 692 112';
const PLANE = 'M12 0 L-2 -1.6 L-8 -9 H-11 L-7 -1.6 L-13 -1.2 L-16 -4.5 H-18 L-16.6 0 L-18 4.5 H-16 L-13 1.2 L-7 1.6 L-11 9 H-8 L-2 1.6 Z';
// Beats of the finale (ms). Each step only ever moves forward, so small scrolls never restart it.
const BEATS = [0, 2000, 5300, 6300, 7300, 8600, 9500, 10900, 12600];
const [FLY, WALK, HANDS, NAMES, QUOTE, BOOK, STAMP, CLOSE, REST] = [1, 2, 3, 4, 5, 6, 7, 8, 9];

const Plaque = ({ show, className = '', children, testid }) => (
  <motion.div initial={false} animate={{ opacity: show ? 1 : 0, y: show ? 0 : 24, filter: show ? 'blur(0px)' : 'blur(6px)' }} transition={{ duration: 1.2, ease: EASE }} data-testid={testid}
    className={`rounded-3xl bg-[#3B1F2B]/55 px-5 py-4 text-center text-[#FFF8F0] ring-1 ring-[#D9A34B]/50 backdrop-blur-[6px] sm:px-7 sm:py-6 ${className}`}>{children}</motion.div>
);

// The passport returns: final stamp, then the cover closes like a real book and it settles into the corner.
const FinalPassport = ({ step, mobile }) => {
  const pageW = mobile ? 150 : 190; const pageH = pageW * 1.42;
  const closed = step >= CLOSE; const rest = step >= REST;
  return (
    <div className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center" style={{ perspective: 1800 }}>
      <motion.div initial={false} data-testid="closing-passport"
        animate={step < BOOK ? { opacity: 0, scale: 0.5, x: '0vw', y: '14svh' } : rest ? { opacity: 1, scale: mobile ? 0.34 : 0.5, x: mobile ? '37vw' : '40vw', y: mobile ? '7svh' : '24svh' } : { opacity: 1, scale: 1, x: '0vw', y: '0svh' }}
        transition={{ duration: 1.3, ease: EASE }} style={{ width: pageW * 2, height: pageH, transformStyle: 'preserve-3d' }}>
        <motion.div className="relative h-full w-full" style={{ transformStyle: 'preserve-3d', filter: 'drop-shadow(0 30px 30px rgba(40,10,20,.55))' }} initial={false} animate={{ x: closed ? -pageW / 2 : 0 }} transition={{ duration: 1.5, ease: [0.6, 0.05, 0.2, 1] }}>
          <div className="absolute right-0 top-0 h-full cq" style={{ width: pageW }}><div className="passport-page flex h-full w-full flex-col items-center justify-center" style={{ borderRadius: '2px 10px 10px 2px' }}>
            <p className="font-regal tracking-[0.3em] text-[#8C4F50] text-[7cqw]">FINAL ENTRY</p>
            <div className="relative mt-[4%] w-[78%]">
              {step >= STAMP && (
                <motion.div initial={{ y: -160, scale: 2.2, rotate: -22, opacity: 0 }} animate={{ y: [-160, -40, -40, 0], scale: [2.2, 1.3, 1.3, 1], rotate: [-22, -12, -12, -8], opacity: [0, 1, 1, 1] }} transition={{ duration: 1, times: [0, 0.45, 0.75, 1] }}>
                  <Stamp stamp={FOREVER} size="100%" className="w-full" testid="forever-stamp" />
                </motion.div>
              )}
              {step < STAMP && <div className="aspect-square w-full rounded-full border border-dashed border-[#8C4F50]/40" />}
            </div>
            <p className="mt-[5%] font-mono-p font-bold text-[#8C4F50] text-[6.5cqw]" style={{ opacity: step >= STAMP ? 0.9 : 0.25 }} data-testid="forever-stamp-text">DESTINATION: FOREVER<br />26 JAN 2027</p>
          </div></div>
          <div className="absolute right-0 top-0 h-full cq" style={{ width: pageW, transformStyle: 'preserve-3d', transformOrigin: 'left center', transform: `rotateY(${closed ? 0 : -178}deg) translateZ(1px)`, transition: 'transform 1.5s cubic-bezier(.6,.05,.2,1)' }}>
            <div className="face cq"><PassportCover /></div>
            <div className="face cq" style={{ transform: 'rotateY(180deg)' }}><InsideCover /></div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default function ClosingScene() {
  const { reduced, stage } = useJourney();
  const ref = useRef(null);
  const [step, setStep] = useState(0);
  const [mobile, setMobile] = useState(() => window.innerWidth < 768);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] });
  const bgY = useTransform(scrollYProgress, [0, 1], ['-5%', '0%']);
  const cloudY = useTransform(scrollYProgress, [0, 1], ['-22%', '0%']);
  const foreY = useTransform(scrollYProgress, [0, 1], ['-45%', '0%']);

  useEffect(() => { const r = () => setMobile(window.innerWidth < 768); window.addEventListener('resize', r); return () => window.removeEventListener('resize', r); }, []);
  // Replaying the journey rewinds the finale.
  const timers = useRef([]);
  useEffect(() => { if (stage === 'intro') { timers.current.forEach(clearTimeout); setStep(0); } }, [stage]);
  useEffect(() => () => timers.current.forEach(clearTimeout), []);
  // Starts once when the garden is properly in view, then plays through on its own and stays.
  useEffect(() => {
    if (step !== 0 || stage !== 'journey') return undefined;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      if (reduced) { setStep(REST); return; }
      timers.current = BEATS.map((ms, i) => setTimeout(() => {
        setStep(i + 1);
        if (i + 1 === HANDS) audio.sfx('finale');
        if (i + 1 === STAMP) setTimeout(() => audio.sfx('stamp'), 700);
        if (i + 1 === CLOSE) audio.sfx('page');
      }, ms));
    }, { threshold: 0.55 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, [step === 0, stage, reduced]); // eslint-disable-line react-hooks/exhaustive-deps

  const walked = step >= WALK; const together = step >= HANDS;
  const walk = (dir) => ({
    initial: false,
    animate: walked ? { x: '0%', y: reduced ? 0 : [0, -7, 0, -7, 0, -6, 0, -5, 0, -3, 0], rotate: reduced ? 0 : [0, dir, 0, -dir * 0.6, 0, dir, 0, -dir * 0.6, 0, 0, 0], opacity: 1 } : { x: `${dir * -190}%`, y: 0, rotate: 0, opacity: 0 },
    transition: { x: { duration: 3.3, ease: [0.3, 0.1, 0.25, 1] }, y: { duration: 3.3, ease: 'easeInOut' }, rotate: { duration: 3.3, ease: 'easeInOut' }, opacity: { duration: 0.8 } },
  });

  return (
    <section id="closing" ref={ref} className="relative h-[100svh] min-h-[620px] overflow-hidden bg-[#783F54]" data-testid="closing-scene" data-step={step} data-plane-hide>
      <i className="wp" data-wp="l" style={{ top: '2%' }} />
      {/* World: the garden painting and the couple share one coordinate space so they stay under the arch at any size */}
      <motion.div className="absolute left-1/2 top-1/2 aspect-[1264/848]" style={{ width: 'max(100%, calc(100svh * 1.4906), 924px)', x: '-50%', y: '-50%' }}>
        <motion.img src={STORY_IMG.garden} alt="A royal Indian garden at golden hour with a floral wedding arch, lotus pond and swans" draggable="false" className="absolute inset-0 h-full w-full scale-[1.06] object-cover" style={{ y: bgY }} />
        <motion.div className="absolute left-1/2 top-[47%] h-[34%] w-[34%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,232,170,.95),transparent)] mix-blend-screen" initial={false} animate={{ opacity: together ? 0.9 : 0.35, scale: together ? 1.15 : 0.8 }} transition={{ duration: 2 }} />
        <div className="absolute bottom-[29%] left-1/2 flex h-[31%] -translate-x-1/2 items-end" data-testid="closing-couple">
          <motion.img {...walk(1)} src={STORY_IMG.groomWed} alt="Rohan in an ivory and gold sherwani" draggable="false" data-testid="closing-groom" className="h-full w-auto origin-bottom drop-shadow-[0_18px_18px_rgba(59,31,43,.45)]" />
          <motion.img {...walk(-1)} src={STORY_IMG.brideWed} alt="Surabhi in a rose and gold bridal lehenga" draggable="false" data-testid="closing-bride" className="-ml-[3.2%] h-full w-auto origin-bottom drop-shadow-[0_18px_18px_rgba(59,31,43,.45)]" />
        </div>
      </motion.div>

      <motion.div className="pointer-events-none absolute inset-x-0 top-[4%]" style={{ y: cloudY }} aria-hidden="true">
        <img src={INTRO_IMG.cloud} alt="" className="drift-a absolute -left-[14%] -top-[5svh] w-[34vw] min-w-[220px] opacity-60" />
        <img src={INTRO_IMG.cloud} alt="" className="drift-b absolute -right-[12%] top-[1svh] w-[28vw] min-w-[190px] opacity-50" style={{ scale: '-1 1' }} />
      </motion.div>

      {/* The last flight: the plane slips into the sunset and its golden trail resolves into a note of music */}
      <svg viewBox="0 0 1000 260" className="pointer-events-none absolute left-1/2 top-[3%] w-full min-w-[620px] -translate-x-1/2 overflow-visible" aria-hidden="true" data-testid="closing-flight">
        <motion.path d={TRAIL} fill="none" stroke="#FBE3A1" strokeWidth="2" strokeLinecap="round" strokeDasharray="1 7" initial={false} animate={{ pathLength: step >= FLY ? 1 : 0, opacity: step >= HANDS ? 0.35 : step >= FLY ? 0.95 : 0 }} transition={{ pathLength: { duration: 2.6, ease: 'easeInOut' }, opacity: { duration: 1.5 } }} />
        <motion.path d={NOTE} fill="none" stroke="#FFE7AA" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" style={{ filter: 'drop-shadow(0 0 8px rgba(255,214,140,.95))' }} data-testid="closing-note"
          initial={false} animate={{ pathLength: step >= FLY ? 1 : 0, opacity: step >= FLY ? 1 : 0 }} transition={{ pathLength: { duration: 1.8, delay: step >= FLY && !reduced ? 2.5 : 0, ease: 'easeInOut' }, opacity: { duration: 0.3, delay: step >= FLY && !reduced ? 2.5 : 0 } }} />
        {step >= FLY && !reduced && step < REST && (
          <motion.g initial={{ x: -40, y: 150, rotate: -18, scale: 1.5, opacity: 0 }} animate={{ x: [-40, 129, 295, 459, 620, 700], y: [150, 106, 85, 86, 110, 60], rotate: [-18, -11, -3, 5, 12, -30], scale: [1.5, 1.5, 1.4, 1.3, 1.1, 0.2], opacity: [0, 1, 1, 1, 1, 0] }} transition={{ duration: 3.6, times: [0, 0.18, 0.36, 0.54, 0.72, 1], ease: 'linear' }}>
            <path d={PLANE} fill="#FFF8F0" stroke="#783F54" strokeWidth=".6" />
          </motion.g>
        )}
      </svg>

      <Petals count={22} />
      <motion.div className="pointer-events-none absolute inset-0" style={{ y: foreY }} aria-hidden="true">
        <img src={INTRO_IMG.branch} alt="" className="branch-sway absolute left-0 top-0 w-[34vw] max-w-[380px]" />
        <div className="absolute right-0 top-0 w-[28vw] max-w-[320px]" style={{ scale: '-1 1' }}><img src={INTRO_IMG.branch} alt="" className="branch-sway b w-full" /></div>
      </motion.div>

      {/* Words: beside the couple on wide screens, above and below them on phones — never across their faces */}
      <div className="pointer-events-none absolute inset-0 z-20 flex flex-col items-center justify-between px-4 pb-28 pt-[4.5rem] md:flex-row md:items-center md:justify-between md:px-[4vw] md:pb-24 md:pt-16">
        <Plaque show={together} className="w-full max-w-sm md:w-[24vw] md:max-w-[340px]" testid="closing-message">
          <p className="font-serif-c text-2xl italic leading-tight md:text-3xl lg:text-4xl" data-testid="closing-text">“The flights may end.<br />Our melody is just beginning.”</p>
          <motion.div initial={false} animate={{ opacity: step >= NAMES ? 1 : 0, y: step >= NAMES ? 0 : 12 }} transition={{ duration: 1.1 }} className="hidden md:block">
            <p className="mt-4 font-script text-5xl text-[#FBE3A1] lg:text-6xl">{COUPLE.short}</p>
            <p className="mt-1 font-regal text-sm tracking-[0.3em] text-[#F6D6B5]">{COUPLE.date.toUpperCase()}</p>
          </motion.div>
        </Plaque>
        <Plaque show={step >= (mobile ? NAMES : QUOTE)} className="w-full max-w-sm md:w-[24vw] md:max-w-[340px]" testid="closing-invite">
          <div className="md:hidden">
            <p className="font-script text-4xl text-[#FBE3A1]" data-testid="closing-names">{COUPLE.short}</p>
            <p className="font-regal text-xs tracking-[0.3em] text-[#F6D6B5]">{COUPLE.date.toUpperCase()}</p>
          </div>
          <motion.p initial={false} animate={{ opacity: step >= QUOTE ? 1 : 0 }} transition={{ duration: 1.1 }} className="mt-2 font-serif-c text-xl italic leading-snug md:mt-0 md:text-2xl lg:text-3xl" data-testid="closing-invite-text">“Your presence is our favorite stamp.<br />Join us as we tie the knot!”</motion.p>
        </Plaque>
      </div>

      <FinalPassport step={step} mobile={mobile} />
    </section>
  );
}
