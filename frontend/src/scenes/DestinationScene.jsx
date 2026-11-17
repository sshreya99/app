import { useRef } from 'react';
import { motion } from 'framer-motion';
import { IMG, STAMPS } from '@/data/wedding';
import { useJourney } from '@/context/JourneyContext';
import { useScrub } from '@/hooks/useScrub';
import { Stamp } from '@/components/passport/Stamp';
import { EventScene } from '@/components/events/EventScene';
import { Kicker, Ornament } from '@/components/common/Ui';

const CHIKAN = 'M0 50 C20 10 40 10 50 40 C60 10 80 10 100 50 C80 90 60 90 50 60 C40 90 20 90 0 50Z M50 40 V60 M30 50 a4 4 0 1 0 0.1 0 M70 50 a4 4 0 1 0 0.1 0';
const Flower = ({ className }) => (
  <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
    {[0, 60, 120, 180, 240, 300].map((r) => <ellipse key={r} cx="50" cy="28" rx="12" ry="22" fill="#E9A098" opacity=".9" transform={`rotate(${r} 50 50)`} />)}
    {[30, 90, 150, 210, 270, 330].map((r) => <ellipse key={r} cx="50" cy="34" rx="8" ry="16" fill="#C2185B" opacity=".55" transform={`rotate(${r} 50 50)`} />)}
    <circle cx="50" cy="50" r="9" fill="#FFB703" />
  </svg>
);

const Reveal = ({ dest }) => {
  const ref = useRef(null);
  const { reduced, collect } = useJourney();
  const stamp = STAMPS.find((s) => s.id === dest.stampId);
  const arch = dest.reveal === 'arch';

  useScrub(ref, (tl, el) => {
    const q = (s) => el.querySelectorAll(s);
    tl.fromTo(q('[data-window]'), { clipPath: 'inset(24% 30% 20% 30% round 300px 300px 16px 16px)' }, { clipPath: 'inset(0% 0% 0% 0% round 0px 0px 0px 0px)', duration: 0.35, ease: 'power2.inOut' }, 0)
      .fromTo(q('[data-logo]'), { opacity: 1, scale: 1 }, { opacity: 0, scale: 1.8, duration: 0.25 }, 0.05)
      .fromTo(q('[data-cl]'), { xPercent: 0 }, { xPercent: -170, duration: 0.4 }, 0)
      .fromTo(q('[data-cr]'), { xPercent: 0 }, { xPercent: 170, duration: 0.4 }, 0)
      .fromTo(q('[data-land]'), { scale: arch ? 1 : 1.35 }, { scale: arch ? 2.6 : 1.04, duration: arch ? 0.65 : 0.8, ease: arch ? 'power2.in' : 'none' }, 0.05)
      .fromTo(q('[data-sun]'), { opacity: 0 }, { opacity: 0.8, duration: 0.3 }, 0.3)
      .fromTo(q('[data-pattern]'), { strokeDashoffset: 400, opacity: 0 }, { strokeDashoffset: 0, opacity: 1, duration: 0.4 }, 0.35)
      .fromTo(q('[data-flower]'), { scale: 0, rotate: -90 }, { scale: 1, rotate: 0, duration: 0.25, stagger: 0.05, ease: 'back.out(2)' }, 0.4)
      .fromTo(q('[data-title] > div > *'), { yPercent: 110 }, { yPercent: 0, duration: 0.2, stagger: 0.05 }, 0.45)
      .fromTo(q('[data-stamp]'), { y: -260, scale: 2.4, rotate: -30, opacity: 0 }, { y: 0, scale: 1, rotate: -10, opacity: 1, duration: 0.12, ease: 'power3.in' }, 0.8)
      .call(() => collect(dest.stampId), null, 0.92)
      .to({}, { duration: 0.08 });
    if (arch) tl.fromTo(q('[data-land2]'), { opacity: 0, scale: 1.3 }, { opacity: 1, scale: 1, duration: 0.35 }, 0.5);
  }, reduced);

  return (
    <div ref={ref} className="relative" style={{ height: reduced ? 'auto' : '280svh' }}>
      <i className="wp" data-wp="l" style={{ top: '4%' }} /><i className="wp" data-wp="r" style={{ top: '50%' }} /><i className="wp" data-wp="l" style={{ top: '96%' }} />
      <div className={`${reduced ? 'h-[100svh]' : 'sticky top-0 h-[100svh]'} relative overflow-hidden bg-[#F5BFA6]`}>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#E9A098,#F6D6B5)]" />
        <div data-window className="absolute inset-0 overflow-hidden">
          <img data-land src={dest.image} alt={`Illustrated ${dest.landmark}, ${dest.city}`} className="absolute inset-0 h-full w-full object-cover" style={{ transformOrigin: arch ? '50% 58%' : '50% 50%' }} loading="lazy" />
          {arch && <img data-land2 src={dest.image2} alt="Illustrated Bara Imambara, Lucknow" className="absolute inset-0 h-full w-full object-cover opacity-0" loading="lazy" />}
          <img data-logo src={IMG.logo} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: dest.logoFocus, transformOrigin: dest.logoFocus }} />
          <div data-sun className="absolute inset-0 bg-[radial-gradient(60%_50%_at_50%_20%,rgba(255,226,150,.55),transparent)] mix-blend-screen opacity-0" />
          {dest.pattern === 'bandhani' && <div className="absolute inset-0 bandhani opacity-20 mix-blend-overlay" />}
        </div>
        <div data-cl className="cloud warm" style={{ top: '20%', left: '-20%', transform: 'scale(3)' }} />
        <div data-cl className="cloud" style={{ top: '62%', left: '-15%', transform: 'scale(2.6)' }} />
        <div data-cr className="cloud" style={{ top: '30%', right: '-20%', transform: 'scale(3)' }} />
        <div data-cr className="cloud warm" style={{ top: '70%', right: '-10%', transform: 'scale(2.4)' }} />
        {dest.pattern === 'chikankari' && (
        <svg viewBox="0 0 400 100" className="absolute inset-x-0 top-[16%] mx-auto w-[min(90vw,700px)] opacity-60" aria-hidden="true">
          {[0, 100, 200, 300].map((x) => <path key={x} data-pattern d={CHIKAN} transform={`translate(${x} 0)`} fill="none" stroke="#FFF8F0" strokeWidth="1.4" strokeDasharray="400" />)}
        </svg>
        )}
        <Flower className="absolute -left-6 -top-6 w-28 sm:w-40" /><Flower className="absolute -right-8 top-[30%] w-24 sm:w-32" />
        <Flower className="absolute -bottom-8 left-[20%] w-24 sm:w-36" /><Flower className="absolute -bottom-6 -right-6 w-28 sm:w-44" />
        <div className="absolute inset-0 scrim-b" />
        <div className="absolute inset-x-0 bottom-0 px-6 pb-32 sm:px-12 sm:pb-32">
          <div className="mx-auto flex max-w-7xl items-end justify-between gap-4">
            <div data-title className="text-[#FFF8F0]">
              <div className="overflow-hidden"><p className="font-regal text-[11px] sm:text-xs tracking-[0.35em] text-[#FBE3A1]">{dest.chapter} · {dest.kicker}</p></div>
              <div className="overflow-hidden"><h2 className="font-regal text-5xl sm:text-7xl lg:text-8xl leading-none tracking-wide" data-testid={`destination-title-${dest.id}`}>{dest.city}</h2></div>
              <div className="overflow-hidden"><p className="mt-2 font-serif-c text-lg sm:text-2xl italic">{dest.state} · {dest.landmark}</p></div>
              <div className="overflow-hidden"><p className="mt-1 text-xs text-[#F6D6B5]">Illustrated city landmark — not the event venue.</p></div>
            </div>
            <div data-stamp className="shrink-0"><Stamp stamp={stamp} size={110} className="drop-shadow-md sm:w-[150px] sm:h-[150px]" testid={`destination-stamp-${dest.id}`} /></div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function DestinationScene({ dest }) {
  const { collect } = useJourney();
  return (
    <section id={dest.id} className="relative" data-testid={`destination-${dest.id}`}>
      <Reveal dest={dest} />
      <div id={`${dest.id}-events`} className="relative px-6 py-24 sm:px-10 sm:py-32">
        <i className="wp" data-wp="r" style={{ top: '20%' }} /><i className="wp" data-wp="l" style={{ top: '60%' }} /><i className="wp" data-wp="r" style={{ top: '98%' }} />
        <motion.div className="mx-auto max-w-7xl" onViewportEnter={() => collect(dest.stampId)} viewport={{ once: true, amount: 0.05 }}>
          <div className="mb-16 max-w-2xl">
            <Kicker className="text-[#8C4F50]">{dest.city} · {dest.state}</Kicker>
            <h2 className="mt-3 font-serif-c text-4xl sm:text-5xl lg:text-6xl text-[#3B1F2B]">{dest.events.length > 1 ? 'The celebrations' : 'The celebration'}</h2>
            <Ornament className="mt-5 w-48" />
          </div>
          <div className="space-y-24 sm:space-y-32">
            {dest.events.map((ev, i) => <EventScene key={ev.id} ev={ev} index={i} city={dest.city} />)}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
