import { useRef } from 'react';
import { IMG } from '@/data/wedding';
import { useJourney } from '@/context/JourneyContext';
import { useScrub } from '@/hooks/useScrub';
import { Note } from '@/components/common/Ui';

const NOTES = [[-38, -30], [34, -26], [-30, 22], [40, 18], [-8, -38], [12, 34], [-44, 2], [46, -4], [2, 40]];
const LINES = ['Two separate paths.', 'One shared melody.', 'Now, a lifetime together.'];

export default function MontageScene() {
  const ref = useRef(null);
  const { reduced } = useJourney();

  useScrub(ref, (tl, el) => {
    const notes = el.querySelectorAll('[data-note]');
    tl.fromTo(el.querySelector('[data-bg]'), { scale: 1.25, yPercent: -4 }, { scale: 1, yPercent: 4, duration: 1 }, 0)
      .fromTo(el.querySelectorAll('[data-mline]'), { opacity: 0, y: 30 }, { opacity: 1, y: 0, stagger: 0.14, duration: 0.14 }, 0.05)
      .fromTo(notes, { opacity: 0 }, { opacity: 1, duration: 0.1, stagger: 0.02 }, 0.15)
      .to(notes, { x: 0, y: 0, left: '50%', top: '50%', scale: 0.2, opacity: 0, rotate: 180, duration: 0.3, stagger: 0.015 }, 0.5)
      .fromTo(el.querySelector('[data-emblem]'), { scale: 0.3, opacity: 0, rotate: -30 }, { scale: 1, opacity: 1, rotate: 0, duration: 0.25 }, 0.7)
      .fromTo(el.querySelector('[data-depart]'), { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.1 }, 0.88)
      .to({}, { duration: 0.08 });
  }, reduced);

  return (
    <section id="together" ref={ref} className="relative" style={{ height: reduced ? 'auto' : '240svh' }} data-testid="montage-scene">
      <i className="wp" data-wp="l" style={{ top: '20%' }} /><i className="wp" data-wp="0.5" style={{ top: '99%' }} />
      <div className={`${reduced ? 'h-[100svh]' : 'sticky top-0 h-[100svh]'} relative overflow-hidden`}>
        <img data-bg src={IMG.montage} alt="Couple walking along the coast toward the Golden Gate at sunset" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(59,31,43,.65),rgba(59,31,43,.1)_45%,rgba(59,31,43,.55))]" />
        <div className="relative z-10 mx-auto flex h-full max-w-6xl flex-col justify-between px-6 pb-28 pt-24 sm:px-10">
          <div className="space-y-1 text-[#FFF8F0]">
            {LINES.map((l, i) => <p key={l} data-mline className={`font-serif-c italic ${i === 2 ? 'text-4xl sm:text-6xl text-[#FBE3A1]' : 'text-3xl sm:text-5xl'}`}>{l}</p>)}
          </div>
          <div className="absolute left-1/2 top-[55%] h-[min(60vw,300px)] w-[min(60vw,300px)] -translate-x-1/2 -translate-y-1/2">
            {NOTES.map(([x, y], i) => (
              <span key={i} data-note className="absolute text-[#FBE3A1]" style={{ left: `${50 + x}%`, top: `${50 + y}%` }}><Note className="h-8 w-6 sm:h-10 sm:w-8 drop-shadow" /></span>
            ))}
            <div data-emblem className="emblem-medallion absolute inset-[12%]"><img src={IMG.logo} alt="SOOR emblem" className="h-full w-full rounded-full object-cover" /></div>
          </div>
          <p data-depart className="self-end text-right font-regal text-xs sm:text-sm tracking-[0.35em] text-[#FFF8F0]">AND SO, WE BEGIN THE JOURNEY TO INDIA →</p>
        </div>
      </div>
    </section>
  );
}
