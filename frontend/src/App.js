import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import '@/App.css';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { JourneyContext } from '@/context/JourneyContext';
import { audio } from '@/lib/audio';
import { scrollToId } from '@/lib/scroll';
import { STAMPS, IMG } from '@/data/wedding';
import Loader from '@/components/cinematic/Loader';
import Intro from '@/components/cinematic/Intro';
import Journey from '@/scenes/Journey';
import { Dock } from '@/components/navigation/Dock';
import { JourneyMap } from '@/components/navigation/JourneyMap';
import { RouteTransition } from '@/components/navigation/RouteTransition';
import { PassportDrawer } from '@/components/passport/PassportDrawer';
import { StampToast } from '@/components/passport/StampToast';

const load = (k, f) => { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? f; } catch { return f; } };

export default function App() {
  const [stage, setStage] = useState('loading');
  const [stamps, setStamps] = useState(() => (Array.isArray(load('soor-stamps', [])) ? load('soor-stamps', []) : []));
  const [muted, setMuted] = useState(false);
  const [reduced, setReduced] = useState(() => load('soor-reduced', window.matchMedia('(prefers-reduced-motion: reduce)').matches));
  const [panel, setPanel] = useState(null);
  const [toast, setToast] = useState(null);
  const [route, setRoute] = useState(null);
  const [pending, setPending] = useState(null);
  const stampsRef = useRef(stamps);

  useEffect(() => { localStorage.setItem('soor-stamps', JSON.stringify(stamps)); }, [stamps]);
  useEffect(() => { localStorage.setItem('soor-reduced', JSON.stringify(reduced)); document.documentElement.classList.toggle('calm', reduced); }, [reduced]);

  // The journey is mounted behind the loader/intro so entering it is instant; lock scrolling until then.
  useEffect(() => { document.documentElement.style.overflow = stage === 'journey' ? '' : 'hidden'; }, [stage]);

  // Warm every illustration in the background (one at a time) so no scene waits on the network.
  useEffect(() => {
    if (stage === 'loading') return undefined;
    let alive = true;
    (async () => {
      for (const src of Object.values(IMG)) {
        if (!alive) return;
        const i = new Image(); i.src = src;
        try { await i.decode(); } catch { /* ignore */ }
      }
    })();
    return () => { alive = false; };
  }, [stage === 'loading']); // eslint-disable-line react-hooks/exhaustive-deps

  const collect = useCallback((id) => {
    if (stampsRef.current.includes(id)) return;
    stampsRef.current = [...stampsRef.current, id];
    setStamps(stampsRef.current);
    const s = STAMPS.find((x) => x.id === id);
    if (s) { setToast({ ...s, key: Date.now() }); audio.sfx('stamp'); }
  }, []);

  const toggleMute = useCallback(() => {
    setMuted((m) => { const next = !m; audio.setMuted(next); if (!next) audio.startMusic(); return next; });
  }, []);

  const finishIntro = useCallback(() => { localStorage.setItem('soor-intro-seen', '1'); setStage('journey'); }, []);
  const replayIntro = useCallback(() => { setPanel(null); setStage('intro'); }, []);
  const clearPending = useCallback(() => setPending(null), []);

  const travelTo = useCallback((id, label) => {
    setPanel(null);
    if (stage !== 'journey') { setPending(id); setStage('journey'); return; }
    if (reduced) { scrollToId(id, { immediate: true }); return; }
    audio.sfx('whoosh');
    setRoute({ id, label, key: Date.now() });
    setTimeout(() => scrollToId(id, { immediate: true }), 700);
    setTimeout(() => setRoute(null), 1500);
  }, [stage, reduced]);

  const ctx = useMemo(() => ({
    stage, stamps, collect, muted, toggleMute, reduced, setReduced, panel, setPanel, travelTo, replayIntro, pending, clearPending,
  }), [stage, stamps, collect, muted, toggleMute, reduced, panel, travelTo, replayIntro, pending, clearPending]);

  return (
    <JourneyContext.Provider value={ctx}>
      <MotionConfig reducedMotion={reduced ? 'always' : 'never'}>
        <div className="grain min-h-screen" data-testid="soor-app">
          <AnimatePresence>
            {stage === 'loading' && <Loader key="loader" onDone={() => setStage('intro')} />}
            {stage === 'intro' && <Intro key="intro" onDone={finishIntro} />}
          </AnimatePresence>
          <Journey />
          {stage === 'journey' && <Dock />}
          <PassportDrawer open={panel === 'passport'} onClose={() => setPanel(null)} />
          <JourneyMap open={panel === 'map'} onClose={() => setPanel(null)} />
          <StampToast toast={toast} onDone={() => setToast(null)} />
          <RouteTransition route={route} />
        </div>
      </MotionConfig>
    </JourneyContext.Provider>
  );
}
