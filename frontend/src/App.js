import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import '@/App.css';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { JourneyContext } from '@/context/JourneyContext';
import { audio } from '@/lib/audio';
import { scrollToId } from '@/lib/scroll';
import { STAMPS, IMG, STORY_IMG, getJourney, isJourneyMode } from '@/data/wedding';
import Loader from '@/components/cinematic/Loader';
import Intro from '@/components/cinematic/Intro';
import Journey from '@/scenes/Journey';
import { Dock } from '@/components/navigation/Dock';
import { JourneyMap } from '@/components/navigation/JourneyMap';
import { RouteTransition } from '@/components/navigation/RouteTransition';
import { PassportDrawer } from '@/components/passport/PassportDrawer';
import { StampToast } from '@/components/passport/StampToast';

const load = (k, f) => { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? f; } catch { return f; } };

// Journey mode is a viewing preference: ?journey=groom|bride|complete, else the last choice, else ask.
const initialMode = () => {
  const q = new URLSearchParams(window.location.search).get('journey');
  if (isJourneyMode(q)) return q;
  const saved = localStorage.getItem('soor-journey');
  return isJourneyMode(saved) ? saved : null;
};

export default function App() {
  const [stage, setStage] = useState('loading');
  const [mode, setModeState] = useState(initialMode);
  const journey = useMemo(() => getJourney(mode || 'complete'), [mode]);
  const anchorRef = useRef(null);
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
      for (const src of [...Object.values(IMG), ...Object.values(STORY_IMG), ...journey.events.map((e) => e.image)]) {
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

  const setMode = useCallback((m) => {
    if (!isJourneyMode(m)) return;
    // Remember which section the guest is looking at so the page can stay there after chapters are filtered.
    let cur = null;
    document.querySelectorAll('[data-testid="journey-main"] section[id]').forEach((s) => { const top = s.getBoundingClientRect().top; if (top <= window.innerHeight * 0.5) cur = { id: s.id, offset: -top }; });
    anchorRef.current = cur;
    localStorage.setItem('soor-journey', m);
    const url = new URL(window.location.href); url.searchParams.set('journey', m); window.history.replaceState(null, '', url);
    setModeState(m);
  }, []);

  const finishIntro = useCallback((m) => {
    localStorage.setItem('soor-intro-seen', '1');
    if (m) setMode(m);
    anchorRef.current = { id: 'welcome', offset: 0 };
    const hash = window.location.hash.slice(1);
    if (hash) setPending(hash);
    setStage('journey');
  }, [setMode]);
  const replayIntro = useCallback(() => { setPanel(null); setStage('intro'); }, []);
  const clearPending = useCallback(() => setPending(null), []);

  const travelTo = useCallback((id, label) => {
    setPanel(null);
    if (stage !== 'journey') { setPending(id); setStage('journey'); return; }
    // A chapter that is filtered out of the current mode: show the complete journey rather than a dead link.
    if (!journey.has(id) && journey.isChapter(id)) { setMode('complete'); anchorRef.current = { id, offset: 0 }; return; }
    if (reduced) { scrollToId(id, { immediate: true }); return; }
    audio.sfx('whoosh');
    setRoute({ id, label, key: Date.now() });
    setTimeout(() => scrollToId(id, { immediate: true }), 700);
    setTimeout(() => setRoute(null), 1500);
  }, [stage, reduced, journey, setMode]);

  const ctx = useMemo(() => ({
    stage, mode, setMode, journey, anchorRef, stamps, collect, muted, toggleMute, reduced, setReduced, panel, setPanel, travelTo, replayIntro, pending, clearPending,
  }), [stage, mode, setMode, journey, stamps, collect, muted, toggleMute, reduced, panel, travelTo, replayIntro, pending, clearPending]);

  return (
    <JourneyContext.Provider value={ctx}>
      <MotionConfig reducedMotion={reduced ? 'always' : 'never'}>
        <div className="grain min-h-screen" data-testid="soor-app">
          <AnimatePresence>
            {stage === 'loading' && <Loader key="loader" onDone={() => setStage('intro')} />}
            {stage === 'intro' && <MotionConfig key="intro" reducedMotion="never"><Intro onDone={finishIntro} savedMode={mode} /></MotionConfig>}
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
