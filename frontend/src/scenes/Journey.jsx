import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { useJourney } from '@/context/JourneyContext';
import { setLenis, getLenis, scrollToId } from '@/lib/scroll';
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
  const { stage, reduced, pending, clearPending, journey, anchorRef } = useJourney();
  const mounted = useRef(false);
  const active = stage === 'journey';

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

  // Pre-mounted behind the intro: hold at the top and frozen until the guest enters.
  useEffect(() => {
    const lenis = getLenis();
    if (active) { lenis?.start(); ScrollTrigger.refresh(); return; }
    if (lenis) { lenis.scrollTo(0, { immediate: true, force: true }); lenis.stop(); }
    window.scrollTo(0, 0);
  }, [active, reduced]);

  useEffect(() => {
    const r = () => ScrollTrigger.refresh();
    const t1 = setTimeout(r, 700); const t2 = setTimeout(r, 2500);
    window.addEventListener('load', r);
    document.fonts?.ready?.then(r);
    return () => { clearTimeout(t1); clearTimeout(t2); window.removeEventListener('load', r); };
  }, []);

  // Journey mode changed: chapters were added/removed, so re-measure every scroll timeline and the flight
  // route, then keep the guest on the section they were viewing (or the first chapter if it is now hidden).
  useEffect(() => {
    if (!mounted.current) { mounted.current = true; return; }
    getLenis()?.resize();
    ScrollTrigger.refresh();
    if (!active) return;
    const a = anchorRef.current; anchorRef.current = null;
    const el = a && document.getElementById(a.id);
    if (el) scrollToId(a.id, { immediate: true, force: true, offset: Math.min(a.offset, el.offsetHeight - 10) });
    else scrollToId(`flight-${journey.destinations[0].id}`, { immediate: true, force: true });
    ScrollTrigger.update();
  }, [journey]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!pending || !active) return undefined;
    const t = setTimeout(() => {
      // Direct links to a chapter hidden in this mode fall back to that mode's first chapter.
      scrollToId(document.getElementById(pending) ? pending : (journey.isChapter(pending) ? `flight-${journey.destinations[0].id}` : 'welcome'), { immediate: true });
      clearPending();
    }, 150);
    return () => clearTimeout(t);
  }, [pending, active, clearPending, journey]);

  return (
    <main ref={ref} className="journey relative paper" aria-hidden={!active} style={{ visibility: active ? 'visible' : 'hidden' }} data-testid="journey-main">
      {!reduced && <FlightLayer containerRef={ref} />}
      <JourneyHero />
      <CaliforniaScene />
      <RoutesScene />
      <FirstMeetingScene />
      <MontageScene />
      {journey.destinations.map((d) => (
        <div key={d.id}>
          <FlightInterlude id={`flight-${d.id}`} flight={d.flight} />
          <DestinationScene dest={d} />
          {d.id === 'baraat' && <WeddingScene />}
        </div>
      ))}
      <PassportCompleteScene />
      <RsvpScene />
      <ClosingScene />
    </main>
  );
}
