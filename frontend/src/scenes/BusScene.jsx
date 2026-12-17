import { useRef } from 'react';
import { IMG, STORY_IMG } from '@/data/wedding';
import { useJourney } from '@/context/JourneyContext';
import { useScrub } from '@/hooks/useScrub';
import { Kicker } from '@/components/common/Ui';

const HOURS = 7;

// Chapter II: Surabhi's seven-hour bus ride from Los Angeles to San José, where Rohan is waiting.
// Bus position, landscape parallax and the journey clock all read the same scroll progress.
export default function BusScene() {
  const ref = useRef(null);
  const { reduced } = useJourney();

  useScrub(ref, (tl, el) => {
    const q = (s) => el.querySelector(s);
    const stage = q('[data-stage]'); const land = q('[data-land]'); const bus = q('[data-bus]'); const rohan = q('[data-rohan]');
    const clock = q('[data-clock]'); const bar = q('[data-bar]');
    const p = { v: 0 };
    const place = () => {
      const vw = stage.offsetWidth; const t = p.v;
      land.style.transform = `translate3d(${-(land.offsetWidth - vw) * t}px,0,0)`;
      // The bus enters from the Los Angeles side and pulls up just short of Rohan.
      const from = -bus.offsetWidth * 0.35; const to = vw - bus.offsetWidth - rohan.offsetWidth - vw * 0.075;
      bus.style.transform = `translate3d(${from + (to - from) * t}px,0,0)`;
      const mins = Math.round(t * HOURS * 60);
      clock.textContent = `${Math.floor(mins / 60)}h ${String(mins % 60).padStart(2, '0')}m`;
      bar.style.transform = `scaleX(${t})`;
    };
    place();
    tl.fromTo(q('[data-copy-a]'), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.08 }, 0)
      .to(p, { v: 1, duration: 0.86, onUpdate: place }, 0.04)
      .to(q('[data-copy-a]'), { opacity: 0, y: -16, duration: 0.08 }, 0.42)
      .fromTo(q('[data-copy-b]'), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.08 }, 0.5)
      .fromTo(rohan, { xPercent: 130, opacity: 0 }, { xPercent: 0, opacity: 1, duration: 0.22, ease: 'power2.out' }, 0.5)
      .to(q('[data-copy-b]'), { opacity: 0, y: -16, duration: 0.06 }, 0.84)
      .fromTo(q('[data-copy-c]'), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.07 }, 0.9)
      .to(rohan, { y: -10, duration: 0.03, yoyo: true, repeat: 1 }, 0.9)
      .to({}, { duration: 0.06 });
  }, reduced);

  return (
    <section id="routes" ref={ref} className="relative" style={{ height: reduced ? 'auto' : '330svh' }} data-testid="bus-scene" data-plane-hide>
      <i className="wp" data-wp="l" style={{ top: '4%' }} /><i className="wp" data-wp="r" style={{ top: '96%' }} />
      <div data-stage className={`${reduced ? '' : 'sticky top-0'} relative h-[100svh] overflow-hidden bg-[#E9A098]`}>
        <img data-land src={STORY_IMG.road} alt="Illustrated California road from Los Angeles to San José at sunset" draggable="false"
          className="absolute left-0 top-0 h-full max-w-none object-cover will-change-transform" style={{ width: 'max(128vw, 149svh)', objectPosition: '50% 80%' }} />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(59,31,43,.62),rgba(59,31,43,.12)_38%,transparent_60%)]" />

        <div className="absolute inset-x-0 top-0 z-10 mx-auto max-w-3xl px-6 pt-20 text-center text-[#FFF8F0] sm:pt-24">
          <Kicker className="text-[#FBE3A1]">Chapter II · The road to San José</Kicker>
          <div className="relative mt-3 h-[5.5rem] sm:h-24">
            <p data-copy-a className="intro-ink absolute inset-x-0 font-serif-c text-2xl italic sm:text-4xl">From Los Angeles, Surabhi set out on a seven-hour bus ride.</p>
            <p data-copy-b className="intro-ink absolute inset-x-0 font-serif-c text-2xl italic sm:text-4xl">In San José, Rohan was already waiting.</p>
            <p data-copy-c className="intro-ink absolute inset-x-0 font-serif-c text-2xl italic text-[#FBE3A1] sm:text-4xl">Seven hours later, she arrived.</p>
          </div>
          <div className="mx-auto mt-2 w-full max-w-sm rounded-2xl bg-[#3B1F2B]/50 px-5 py-3 ring-1 ring-[#D9A34B]/50 backdrop-blur-md" data-testid="bus-timer">
            <div className="flex items-center justify-between font-mono-p text-[10px] tracking-[0.22em] text-[#F6D6B5]"><span>LOS ANGELES</span><span>SAN JOSÉ</span></div>
            <div className="mt-2 h-1 overflow-hidden rounded-full bg-[#FFF8F0]/25"><div data-bar className="h-full origin-left rounded-full bg-[linear-gradient(90deg,#D9A34B,#FBE3A1)]" style={{ transform: reduced ? 'none' : 'scaleX(0)' }} /></div>
            <p className="mt-2 font-regal text-xs tracking-[0.25em] text-[#F6D6B5]">JOURNEY TIME <span data-clock className="ml-2 font-mono-p text-xl font-bold tracking-normal text-[#FBE3A1]" data-testid="bus-clock">{reduced ? '7h 00m' : '0h 00m'}</span><span className="ml-1 text-[#F6D6B5]/80">/ 7h</span></p>
          </div>
        </div>

        <img data-rohan src={IMG.groom} alt="Rohan waiting in San José" draggable="false" data-testid="bus-rohan"
          className="absolute right-[4vw] top-[86%] h-[24svh] w-auto -translate-y-full drop-shadow-[0_14px_18px_rgba(59,31,43,.45)] sm:h-[40svh]" />
        <div data-bus className="absolute left-0 top-[85.5%] w-[68vw] max-w-[560px] will-change-transform sm:w-[38vw]" data-testid="bus-vehicle">
          <div className="-translate-y-full">
            <img src={STORY_IMG.bus} alt="Surabhi looking out of the bus window" draggable="false" className="bus-bob w-full drop-shadow-[0_10px_10px_rgba(59,31,43,.4)]" />
            <div className="mx-auto -mt-1 h-3 w-[86%] rounded-[50%] bg-[#2a1018]/50 blur-[5px]" />
          </div>
        </div>
      </div>
    </section>
  );
}
