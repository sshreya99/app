import { useRef } from 'react';
import { motion, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion';
import { ArrowDown, CalendarHeart } from 'lucide-react';
import { COUPLE, IMG } from '@/data/wedding';
import { useJourney } from '@/context/JourneyContext';
import { FoilButton, GhostButton, Kicker, MaskedLines, Ornament } from '@/components/common/Ui';

const CALIFORNIA = ['San Francisco', 'Los Angeles', 'San Jose'];

// Cities come from the chapters visible in the chosen journey, so a hidden destination is never named.
const Marquee = ({ cities }) => (
  <div className="relative overflow-hidden border-y border-[#8C4F50]/20 py-4 sm:py-5" aria-hidden="true">
    <div className="marquee-track">
      {[0, 1].map((k) => (
        <div key={k} className="flex shrink-0 items-center">
          {cities.map((c) => (
            <span key={c + k} className="flex items-center font-regal text-3xl sm:text-5xl outline-text px-6 sm:px-10">
              {c}<span className="ml-12 sm:ml-20 text-[#D9A34B] text-xl" style={{ WebkitTextStroke: 0 }}>✦</span>
            </span>
          ))}
        </div>
      ))}
    </div>
  </div>
);

export default function JourneyHero() {
  const { travelTo, stage, journey } = useJourney();
  const on = stage === 'journey';
  const ref = useRef(null);
  const mx = useMotionValue(0); const my = useMotionValue(0);
  const rx = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 80, damping: 15 });
  const ry = useSpring(useTransform(mx, [-0.5, 0.5], [-10, 10]), { stiffness: 80, damping: 15 });
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);

  const onMove = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    mx.set((e.clientX - r.left) / r.width - 0.5); my.set((e.clientY - r.top) / r.height - 0.5);
  };

  return (
    <section id="welcome" ref={ref} className="relative overflow-hidden" data-testid="journey-hero">
      <i className="wp" data-wp="l" style={{ top: '14%' }} /><i className="wp" data-wp="l" style={{ top: '62%' }} /><i className="wp" data-wp="r" style={{ top: '99%' }} />
      <div className="absolute inset-0 bg-[radial-gradient(70%_60%_at_80%_30%,#F5BFA6_0%,transparent_70%),radial-gradient(60%_50%_at_10%_90%,#E9A098_0%,transparent_70%)] opacity-80" />
      <div className="relative mx-auto grid min-h-[100svh] max-w-7xl items-center gap-12 px-6 pb-16 pt-28 sm:px-10 lg:grid-cols-[1.1fr_.9fr]">
        <div className="relative z-10">
          <Kicker className="text-[#8C4F50]">सुर · An invitation in flight</Kicker>
          <MaskedLines onLoad active={on} lines={COUPLE.tagline} className="mt-6 font-regal text-4xl sm:text-5xl lg:text-6xl leading-[1.04] text-[#3B1F2B]" lineClass="[&:nth-child(1)]:text-[#8C4F50]" delay={0.05} testid="hero-tagline" />
          <motion.div initial={{ opacity: 0, y: 20 }} animate={on ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }} transition={{ delay: on ? 0.45 : 0, duration: 0.8 }}>
            <Ornament className="mt-8 w-48" />
            <p className="mt-5 font-serif-c text-xl sm:text-2xl italic text-[#5a2f33]">{COUPLE.secondary}</p>
            <p className="mt-6 font-script text-5xl sm:text-6xl text-[#8C4F50]" data-testid="hero-couple-names">{COUPLE.short}</p>
            <p className="mt-2 font-mono-p text-sm tracking-[0.3em] text-[#5a2f33]" data-testid="hero-date">{COUPLE.dateShort} · LUCKNOW</p>
            <div className="mt-10 flex flex-wrap gap-4">
              <FoilButton onClick={() => travelTo('california', 'California')} testid="hero-begin-story-button">Begin the story <ArrowDown size={16} /></FoilButton>
              <GhostButton onClick={() => travelTo(journey.itineraryId, 'The itinerary')} testid="hero-itinerary-button"><CalendarHeart size={16} /> Jump to itinerary</GhostButton>
            </div>
          </motion.div>
        </div>

        <motion.div style={{ y }} className="relative mx-auto w-full max-w-[460px]" onMouseMove={onMove} onMouseLeave={() => { mx.set(0); my.set(0); }}>
          <motion.div style={{ rotateX: rx, rotateY: ry, transformPerspective: 1000 }} initial={{ opacity: 0, scale: 0.9, y: 40 }} animate={on ? { opacity: 1, scale: 1, y: 0 } : { opacity: 0, scale: 0.9, y: 40 }} transition={{ delay: on ? 0.1 : 0, duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative">
            <div className="arch-border absolute -inset-3 border border-[#D9A34B]/70" />
            <div className="arch-border absolute -inset-6 border border-[#D9A34B]/30" />
            <div className="arch-frame relative aspect-[4/5] bg-[#f8efe6] shadow-[0_50px_100px_-40px_rgba(120,63,84,.8)]">
              <motion.img style={{ scale }} src={IMG.logo} alt="SOOR emblem — Surabhi & Rohan" className="h-full w-full object-contain" data-testid="hero-soor-emblem" />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_75%,rgba(120,63,84,.18))]" />
            </div>
            <motion.div className="absolute -left-6 top-10 h-16 w-10 bob" aria-hidden="true">
              <div className="mx-auto h-4 w-px bg-[#D9A34B]" />
              <div className="h-10 w-10 rounded-t-full rounded-b-lg bg-[radial-gradient(circle_at_50%_60%,#FFE7AA,#D9A34B_60%,#8a5a1c)] shadow-[0_0_30px_8px_rgba(255,200,120,.55)] flicker" />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
      <Marquee cities={[...CALIFORNIA, ...new Set(journey.destinations.map((d) => d.city))]} />
    </section>
  );
}
