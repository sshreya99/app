import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { useJourney } from '@/context/JourneyContext';
import { setLenis, scrollToId } from '@/lib/scroll';
import { DESTINATIONS } from '@/data/wedding';
import { FlightLayer } from '@/components/flight/FlightLayer';
import { FlightInterlude } from '@/components/flight/FlightInterlude';
import JourneyHero from '@/scenes/JourneyHero';
import CaliforniaScene from '@/scenes/CaliforniaScene';
import RoutesScene from '@/scenes/RoutesScene';
import FirstMeetingScene from '@/scenes/FirstMeetingScene';
import MontageScene from '@/scenes/MontageScene';
import DestinationScene from '@/scenes/DestinationScene';
import WeddingScene from '@/scenes/WeddingScene';
import PassportCompleteScene from '@/scenes/PassportCompleteScene';
import RsvpScene from '@/scenes/RsvpScene';
import ClosingScene from '@/scenes/ClosingScene';

export default function Journey() {
  const ref = useRef(null);
  const { reduced, pending, clearPending } = useJourney();

  useEffect(() => {
    window.scrollTo(0, 0);
    if (reduced) return undefined;
    const lenis = new Lenis({ lerp: 0.085, smoothWheel: true });
    setLenis(lenis);
    lenis.on('scroll', ScrollTrigger.update);
    const tick = (t) => { lenis.raf(t * 1000); };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => { gsap.ticker.remove(tick); lenis.destroy(); setLenis(null); };
  }, [reduced]);

  useEffect(() => {
    const r = () => ScrollTrigger.refresh();
    const t1 = setTimeout(r, 700); const t2 = setTimeout(r, 2500);
    window.addEventListener('load', r);
    document.fonts?.ready?.then(r);
    return () => { clearTimeout(t1); clearTimeout(t2); window.removeEventListener('load', r); };
  }, []);

  useEffect(() => {
    if (!pending) return undefined;
    const t = setTimeout(() => { scrollToId(pending, { immediate: true }); clearPending(); }, 900);
    return () => clearTimeout(t);
  }, [pending, clearPending]);

  return (
    <motion.main ref={ref} className="journey relative paper" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1.2 }} data-testid="journey-main">
      {!reduced && <FlightLayer containerRef={ref} />}
      <JourneyHero />
      <CaliforniaScene />
      <RoutesScene />
      <FirstMeetingScene />
      <MontageScene />
      {DESTINATIONS.map((d) => (
        <div key={d.id}>
          <FlightInterlude id={`flight-${d.id}`} flight={d.flight} />
          <DestinationScene dest={d} />
          {d.id === 'lucknow' && <WeddingScene />}
        </div>
      ))}
      <PassportCompleteScene />
      <RsvpScene />
      <ClosingScene />
    </motion.main>
  );
}
