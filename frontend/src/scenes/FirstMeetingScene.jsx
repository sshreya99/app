import { useRef } from 'react';
import { IMG } from '@/data/wedding';
import { useJourney } from '@/context/JourneyContext';
import { useScrub } from '@/hooks/useScrub';
import { Petals } from '@/components/cinematic/Petals';

const LINES = [
  { t: 'Some journeys begin with a destination.', c: 'font-serif-c italic text-2xl sm:text-4xl' },
  { t: 'Ours began with a meeting.', c: 'font-serif-c italic text-2xl sm:text-4xl text-[#FBE3A1]' },
  { t: 'San Jose, California.', c: 'font-regal text-sm sm:text-base tracking-[0.35em] pt-2' },
];

export default function FirstMeetingScene() {
  const ref = useRef(null);
  const { reduced, collect } = useJourney();

  useScrub(ref, (tl, el) => {
    const g = el.querySelector('[data-groom]'); const b = el.querySelector('[data-bride]');
    const walk = { p: 0 };
    tl.fromTo(el.querySelector('[data-bg]'), { scale: 1.02 }, { scale: 1.2, duration: 1 }, 0)
      .fromTo(g, { x: '-58vw' }, { x: '0vw', duration: 0.55, ease: 'power1.out' }, 0)
      .fromTo(b, { x: '58vw' }, { x: '0vw', duration: 0.55, ease: 'power1.out' }, 0)
      .to(walk, { p: 1, duration: 0.55, onUpdate: () => { const bob = -Math.abs(Math.sin(walk.p * Math.PI * 9)) * 10 * (1 - walk.p); [g, b].forEach((n) => { n.style.translate = `0 ${bob}px`; }); } }, 0)
      .to(g, { rotate: 2, scale: 1.05, duration: 0.15 }, 0.58)
      .to(b, { rotate: -2, scale: 1.05, duration: 0.15 }, 0.58)
      .fromTo(el.querySelector('[data-glow]'), { opacity: 0, scale: 0.4 }, { opacity: 1, scale: 1, duration: 0.2 }, 0.62)
      .fromTo(el.querySelector('[data-sparks]'), { opacity: 0 }, { opacity: 1, duration: 0.15 }, 0.62)
      .fromTo(el.querySelectorAll('[data-line]'), { opacity: 0, y: 24, filter: 'blur(6px)' }, { opacity: 1, y: 0, filter: 'blur(0px)', stagger: 0.1, duration: 0.12 }, 0.5)
      .fromTo(el.querySelector('[data-quote]'), { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.12 }, 0.85)
      .call(() => collect('sj'), null, 0.8)
      .to({}, { duration: 0.1 });
  }, reduced);

  return (
    <section id="meeting" ref={ref} className="relative" style={{ height: reduced ? 'auto' : '260svh' }} data-testid="first-meeting-scene" data-plane-hide onPointerEnter={() => reduced && collect('sj')}>
      <i className="wp" data-wp="r" style={{ top: '5%' }} /><i className="wp" data-wp="r" style={{ top: '60%' }} /><i className="wp" data-wp="l" style={{ top: '97%' }} />
      <div className={`${reduced ? 'h-[100svh]' : 'sticky top-0 h-[100svh]'} relative overflow-hidden bg-[#783F54]`}>
        <img data-bg src={IMG.sanjose} alt="San Jose civic plaza at evening" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
        <div className="absolute inset-0 scrim-t" /><div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_70%,rgba(59,31,43,.5))]" />
        <div data-glow className="absolute left-1/2 bottom-[18%] h-[50vh] w-[50vh] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,226,150,.8),transparent)] mix-blend-screen" />
        <div data-sparks className="absolute inset-0"><Petals count={18} mode="rise" colors={['#FFE7AA', '#D9A34B', '#FBE3A1']} speed={0.6} /></div>
        <div className="absolute inset-x-0 bottom-0 flex justify-center">
          <div className="relative flex items-end">
            <img data-groom src={IMG.groom} alt="Rohan walking in" className="relative h-[42svh] sm:h-[58svh] w-auto origin-bottom drop-shadow-[0_20px_30px_rgba(59,31,43,.5)]" />
            <img data-bride src={IMG.bride} alt="Surabhi walking in" className="relative -ml-[6%] h-[42svh] sm:h-[58svh] w-auto origin-bottom drop-shadow-[0_20px_30px_rgba(59,31,43,.5)]" />
          </div>
        </div>
        <div className="relative z-10 mx-auto max-w-3xl px-6 pt-24 sm:pt-28 text-center text-[#FFF8F0]">
          {LINES.map((l) => <p key={l.t} data-line className={l.c}>{l.t}</p>)}
          <div data-quote className="mt-4 inline-flex flex-col items-center rounded-2xl bg-[#3B1F2B]/45 px-5 py-3 backdrop-blur-md ring-1 ring-[#D9A34B]/40">
            <span className="font-mono-p text-[11px] tracking-[0.25em] text-[#F6D6B5]">SAN JOSE CIVIC · AROUND 7:45 PM</span>
            <span className="font-serif-c text-xl sm:text-2xl italic text-[#FBE3A1]">“Surabhi, let’s go.”</span>
          </div>
        </div>
      </div>
    </section>
  );
}
