import { useRef } from 'react';
import { COUPLE, IMG, WEDDING } from '@/data/wedding';
import { useJourney } from '@/context/JourneyContext';
import { useScrub } from '@/hooks/useScrub';
import { Petals } from '@/components/cinematic/Petals';
import { EventScene } from '@/components/events/EventScene';

const ARCH = 'M20 380 V170 Q20 120 60 110 Q70 60 120 50 Q150 10 200 6 Q250 10 280 50 Q330 60 340 110 Q380 120 380 170 V380';

export default function WeddingScene() {
  const ref = useRef(null);
  const { reduced } = useJourney();

  useScrub(ref, (tl, el) => {
    const q = (s) => el.querySelectorAll(s);
    tl.fromTo(q('[data-bg]'), { scale: 1.25 }, { scale: 1, duration: 1 }, 0)
      .fromTo(q('[data-couple]'), { yPercent: 30, scale: 0.8, opacity: 0, filter: 'blur(8px)' }, { yPercent: 0, scale: 1, opacity: 1, filter: 'blur(0px)', duration: 0.4, ease: 'power2.out' }, 0.05)
      .fromTo(q('[data-arch]'), { strokeDashoffset: 1400 }, { strokeDashoffset: 0, duration: 0.35 }, 0.35)
      .fromTo(q('[data-wtext]'), { opacity: 0, y: 30, letterSpacing: '0.5em' }, { opacity: 1, y: 0, letterSpacing: '0.02em', stagger: 0.08, duration: 0.2 }, 0.55)
      .fromTo(q('[data-medal]'), { scale: 0, rotate: -120 }, { scale: 1, rotate: 0, duration: 0.2, ease: 'back.out(1.6)' }, 0.75)
      .to({}, { duration: 0.1 });
  }, reduced);

  return (
    <section id="wedding" className="relative" data-testid="wedding-scene">
      <div ref={ref} className="relative" style={{ height: reduced ? 'auto' : '280svh' }} data-plane-hide>
        <i className="wp" data-wp="r" style={{ top: '3%' }} /><i className="wp" data-wp="l" style={{ top: '50%' }} /><i className="wp" data-wp="r" style={{ top: '97%' }} />
        <div className={`${reduced ? 'h-[100svh]' : 'sticky top-0 h-[100svh]'} relative overflow-hidden bg-[#783F54]`}>
          <img data-bg src={IMG.mandap} alt="Illustrated wedding mandap at sunset in a Nawabi courtyard" className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(59,31,43,.7),rgba(59,31,43,.05)_40%,rgba(59,31,43,.55))]" />
          {[12, 30, 70, 88].map((x, i) => (
            <span key={x} className="absolute top-[8%] h-10 w-7 rounded-t-full rounded-b-md bg-[radial-gradient(circle_at_50%_60%,#FFE7AA,#D9A34B_60%,#8a5a1c)] shadow-[0_0_40px_14px_rgba(255,200,120,.5)] flicker" style={{ left: `${x}%`, animationDelay: `${i * 0.35}s` }} />
          ))}
          <Petals count={34} colors={['#C2185B', '#E9A098', '#B96763', '#F5BFA6']} />
          <div className="absolute inset-x-0 top-0 z-10 flex flex-col items-center px-6 pt-20 sm:pt-24 text-center">
            <svg viewBox="0 0 400 390" className="absolute top-14 w-[min(92vw,520px)] opacity-90" aria-hidden="true">
              <path data-arch d={ARCH} fill="none" stroke="#D9A34B" strokeWidth="2" strokeDasharray="1400" />
              <path data-arch d={ARCH} transform="translate(200 200) scale(.92) translate(-200 -200)" fill="none" stroke="#FBE3A1" strokeOpacity=".6" strokeWidth="1" strokeDasharray="1400" />
            </svg>
            <div data-medal className="emblem-medallion thin relative mt-6 h-20 w-20 sm:h-24 sm:w-24" data-testid="wedding-emblem"><img src={IMG.logo} alt="SOOR emblem" className="h-full w-full rounded-full object-cover" /></div>
            <p data-wtext className="relative mt-4 font-script text-5xl sm:text-7xl text-[#FBE3A1] drop-shadow-[0_4px_12px_rgba(59,31,43,.6)]" data-testid="wedding-names">{COUPLE.short}</p>
            <p data-wtext className="relative mt-2 font-regal text-base sm:text-xl tracking-[0.2em] text-[#FFF8F0]" data-testid="wedding-date">{COUPLE.date}</p>
            <p data-wtext className="relative font-serif-c text-lg sm:text-2xl italic text-[#F6D6B5]">Lucknow, India</p>
          </div>
          <div className="absolute inset-x-0 bottom-0 flex justify-center">
            <img data-couple src={IMG.coupleWedding} alt="Rohan and Surabhi in Indian wedding attire" className="h-[46svh] sm:h-[58svh] w-auto drop-shadow-[0_30px_40px_rgba(59,31,43,.6)]" />
          </div>
        </div>
      </div>
      <div className="relative px-6 py-24 sm:px-10 sm:py-32">
        <i className="wp" data-wp="r" style={{ top: '5%' }} /><i className="wp" data-wp="r" style={{ top: '95%' }} />
        <div className="mx-auto max-w-7xl"><EventScene ev={WEDDING} index={0} city="Lucknow" /></div>
      </div>
    </section>
  );
}
