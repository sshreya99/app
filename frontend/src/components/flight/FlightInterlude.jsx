import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { Plane } from 'lucide-react';
import gsap from 'gsap';
import { useJourney } from '@/context/JourneyContext';
import { useScrub } from '@/hooks/useScrub';
import { audio } from '@/lib/audio';
import { IMG } from '@/data/wedding';

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
const SplitFlap = ({ text, run }) => {
  const [out, setOut] = useState(text.replace(/[A-Z]/g, ' '));
  useEffect(() => {
    if (!run) return undefined;
    let f = 0;
    const iv = setInterval(() => {
      f += 1;
      setOut(text.split('').map((c, i) => (c === ' ' || f > 6 + i * 2 ? c : CHARS[Math.floor(Math.random() * 26)])).join(''));
      if (f > 8 + text.length * 2) clearInterval(iv);
    }, 45);
    return () => clearInterval(iv);
  }, [run, text]);
  return (
    <span className="inline-flex gap-[3px]" aria-label={text}>
      {out.split('').map((c, i) => (
        <span key={i} className="inline-flex h-9 w-6 sm:h-11 sm:w-8 items-center justify-center rounded-[4px] bg-[#3B1F2B] font-mono-p text-lg sm:text-2xl font-bold text-[#FBE3A1] shadow-[inset_0_-1px_0_rgba(255,255,255,.1),inset_0_18px_0_rgba(255,255,255,.04)]">{c}</span>
      ))}
    </span>
  );
};

// Boarding announcement + big aircraft crossing sunset clouds on a GSAP MotionPath, scrubbed by scroll.
export const FlightInterlude = ({ id, flight }) => {
  const ref = useRef(null);
  const { reduced } = useJourney();
  const [seen, setSeen] = useState(false);

  useScrub(ref, (tl, el) => {
    const plane = el.querySelector('[data-big-plane]');
    tl.fromTo(plane, { opacity: 0 }, { opacity: 1, duration: 0.08 }, 0)
      .to(plane, { duration: 1, motionPath: { path: [{ x: -0.15, y: 0.62 }, { x: 0.35, y: 0.42 }, { x: 0.7, y: 0.38 }, { x: 1.15, y: 0.12 }].map((p) => ({ x: p.x * window.innerWidth, y: p.y * window.innerHeight })), curviness: 1.4, autoRotate: false }, ease: 'none' }, 0)
      .to(plane, { rotate: -8, duration: 1 }, 0)
      .to(el.querySelectorAll('[data-cloud-l]'), { xPercent: -70, duration: 1 }, 0)
      .to(el.querySelectorAll('[data-cloud-r]'), { xPercent: 70, duration: 1 }, 0)
      .fromTo(el.querySelector('[data-sky-tint]'), { opacity: 0 }, { opacity: 0.55, duration: 1 }, 0);
  }, reduced, { start: 'top bottom', end: 'bottom top' });

  useEffect(() => { gsap.set(ref.current.querySelector('[data-big-plane]'), { x: -300, y: window.innerHeight * 0.6 }); }, []);

  return (
    <section ref={ref} id={id} className="relative h-[150svh] overflow-clip" data-testid={`flight-interlude-${flight.to.toLowerCase()}`} data-plane-hide>
      <i className="wp" data-wp="l" style={{ top: '6%' }} /><i className="wp" data-wp="r" style={{ top: '94%' }} />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#F6D6B5_0%,#F5BFA6_40%,#E9A098_75%,#B96763_100%)]" />
      <div data-sky-tint className="absolute inset-0 bg-[linear-gradient(180deg,transparent,#783F54)] opacity-0" />
      <div className="absolute inset-0">
        <div data-cloud-l className="cloud" style={{ top: '18%', left: '-6%', transform: 'scale(1.8)' }} />
        <div data-cloud-r className="cloud warm" style={{ top: '30%', right: '-8%', transform: 'scale(2)' }} />
        <div data-cloud-l className="cloud warm" style={{ top: '70%', left: '0%', transform: 'scale(1.5)' }} />
      </div>
      <div className="sticky top-0 h-[100svh] w-full">
        <img data-big-plane src={IMG.plane} alt="" aria-hidden="true" className="pointer-events-none absolute left-0 top-0 z-[5] w-[46vw] max-w-[560px] min-w-[220px] -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_30px_30px_rgba(120,63,84,.35)]" />
        <div className="relative z-10 flex h-full items-center justify-center px-5">
          <motion.div initial={{ y: 80, opacity: 0, rotateX: -25 }} whileInView={{ y: 0, opacity: 1, rotateX: 0 }} viewport={{ once: true, amount: 0.3 }}
            onViewportEnter={() => { if (!seen) { setSeen(true); audio.sfx('chime'); } }}
            transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }} style={{ transformPerspective: 900 }}
            className="card-paper ticket-notch w-full max-w-xl rounded-3xl p-6 sm:p-8 shadow-[0_40px_80px_-30px_rgba(59,31,43,.6)] ring-1 ring-[#D9A34B]/50" data-testid={`boarding-announcement-${flight.to.toLowerCase()}`}>
            <div className="flex items-center justify-between font-mono-p text-[11px] tracking-[0.2em] text-[#8C4F50]">
              <span>BOARDING ANNOUNCEMENT</span><span>{flight.code}</span>
            </div>
            <div className="mt-5 flex items-center justify-between gap-3">
              <div><p className="font-regal text-3xl sm:text-4xl text-[#3B1F2B]">{flight.from}</p><p className="text-xs text-[#5a2f33]">{flight.fromCity}</p></div>
              <div className="relative flex-1 border-t-2 border-dashed border-[#D9A34B]/70"><Plane className="absolute left-1/2 -top-[11px] -translate-x-1/2 rotate-45 text-[#8C4F50]" size={20} /></div>
              <div className="text-right"><p className="font-regal text-3xl sm:text-4xl text-[#3B1F2B]">{flight.to}</p><p className="text-xs text-[#5a2f33]">{flight.toCity}</p></div>
            </div>
            <div className="mt-6 overflow-x-auto"><SplitFlap text={flight.toCity.toUpperCase()} run={seen} /></div>
            <div className="mt-6 space-y-1">
              {flight.lines.map((l, i) => (
                <motion.p key={l} initial={{ opacity: 0, x: -10 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.5 + i * 0.35 }}
                  className={i === 0 ? 'font-serif-c text-2xl sm:text-3xl italic text-[#8C4F50]' : 'font-serif-c text-lg sm:text-xl text-[#3B1F2B]'}>{l}</motion.p>
              ))}
              {flight.note && <p className="pt-2 text-sm text-[#5a2f33]">{flight.note}</p>}
            </div>
          </motion.div>
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0 z-20 h-40 pointer-events-none">
        <div data-cloud-l className="cloud" style={{ bottom: '0', left: '-10%', transform: 'scale(2.2)' }} />
        <div data-cloud-r className="cloud" style={{ bottom: '-20px', right: '-12%', transform: 'scale(2.4)' }} />
      </div>
    </section>
  );
};
