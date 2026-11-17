import { useRef } from 'react';
import { useJourney } from '@/context/JourneyContext';
import { useScrub } from '@/hooks/useScrub';
import { Kicker } from '@/components/common/Ui';

const A = 'M118 120 C 160 128, 182 160, 170 212';
const B = 'M300 478 C 340 380, 250 300, 170 212';
const COAST = 'M60 20 Q90 70 96 120 Q100 160 130 200 Q150 250 190 300 Q230 360 270 410 Q300 450 330 500 Q350 540 370 590 L400 590 L400 20 Z';

export default function RoutesScene() {
  const ref = useRef(null);
  const { reduced } = useJourney();

  useScrub(ref, (tl, el) => {
    const pa = el.querySelector('[data-route-a]'); const pb = el.querySelector('[data-route-b]');
    const ma = el.querySelector('[data-mask-a]'); const mb = el.querySelector('[data-mask-b]');
    const ka = el.querySelector('[data-marker-a]'); const kb = el.querySelector('[data-marker-b]');
    const la = pa.getTotalLength(); const lb = pb.getTotalLength();
    [[ma, la], [mb, lb]].forEach(([m, l]) => { m.style.strokeDasharray = l; m.style.strokeDashoffset = l; });
    const p = { v: 0 };
    const place = () => {
      const qa = pa.getPointAtLength(la * p.v); const qb = pb.getPointAtLength(lb * p.v);
      ka.setAttribute('transform', `translate(${qa.x} ${qa.y})`); kb.setAttribute('transform', `translate(${qb.x} ${qb.y})`);
      ma.style.strokeDashoffset = la * (1 - p.v); mb.style.strokeDashoffset = lb * (1 - p.v);
    };
    place();
    tl.to(p, { v: 1, duration: 1, onUpdate: place }, 0.05)
      .fromTo(el.querySelector('[data-sj-glow]'), { scale: 0.2, opacity: 0, transformOrigin: '50% 50%' }, { scale: 1, opacity: 1, duration: 0.2 }, 0.95)
      .fromTo(el.querySelectorAll('[data-route-line]'), { opacity: 0, y: 20 }, { opacity: 1, y: 0, stagger: 0.3, duration: 0.2 }, 0.1)
      .to({}, { duration: 0.15 });
  }, reduced);

  return (
    <section id="routes" ref={ref} className="relative" style={{ height: reduced ? 'auto' : '230svh' }} data-testid="routes-scene">
      <i className="wp" data-wp="l" style={{ top: '30%' }} /><i className="wp" data-wp="r" style={{ top: '90%' }} />
      <div className={`${reduced ? '' : 'sticky top-0 h-[100svh]'} overflow-hidden paper-plum text-[#F6D6B5]`}>
        <div className="mx-auto grid h-full max-w-6xl items-center gap-6 px-6 py-20 sm:px-10 lg:grid-cols-[.9fr_1.1fr]">
          <div className="relative z-10">
            <Kicker className="text-[#D9A34B]">Chapter II · The routes</Kicker>
            <h2 className="mt-4 font-regal text-3xl sm:text-5xl leading-[1.08] text-[#FFF8F0]">Two journeys,<br />one destination.</h2>
            <div className="mt-6 space-y-2 font-serif-c text-lg sm:text-2xl italic">
              <p data-route-line>From the north, a route set out from San Francisco.</p>
              <p data-route-line>From the south, another from Los Angeles.</p>
              <p data-route-line className="text-[#FBE3A1]">Both were bending toward San Jose.</p>
            </div>
          </div>
          <div className="relative mx-auto h-[52svh] sm:h-[70svh] aspect-[2/3] max-w-full">
            <svg viewBox="0 0 400 600" className="h-full w-full" role="img" aria-label="Illustrated California map with two routes converging on San Jose">
              <defs>
                <mask id="rm-a" maskUnits="userSpaceOnUse"><path data-mask-a d={A} fill="none" stroke="#fff" strokeWidth="12" /></mask>
                <mask id="rm-b" maskUnits="userSpaceOnUse"><path data-mask-b d={B} fill="none" stroke="#fff" strokeWidth="12" /></mask>
                <radialGradient id="sjg"><stop offset="0" stopColor="#FFE7AA" /><stop offset="1" stopColor="#FFE7AA" stopOpacity="0" /></radialGradient>
              </defs>
              <path d={COAST} fill="#F6D6B5" opacity=".14" />
              <path d={COAST} fill="none" stroke="#D9A34B" strokeOpacity=".6" strokeWidth="1.2" />
              {[0, 1, 2, 3].map((i) => <path key={i} d={`M${20 + i * 6} ${120 + i * 110} q12 -8 24 0 t24 0`} fill="none" stroke="#F5BFA6" strokeOpacity=".35" />)}
              <path data-route-a d={A} fill="none" stroke="#F6D6B5" strokeOpacity=".2" strokeWidth="2" strokeDasharray="2 8" />
              <path data-route-b d={B} fill="none" stroke="#F6D6B5" strokeOpacity=".2" strokeWidth="2" strokeDasharray="2 8" />
              <path d={A} mask="url(#rm-a)" fill="none" stroke="#D9A34B" strokeWidth="3" strokeDasharray="1 8" strokeLinecap="round" />
              <path d={B} mask="url(#rm-b)" fill="none" stroke="#E9A098" strokeWidth="3" strokeDasharray="1 8" strokeLinecap="round" />
              <circle data-sj-glow cx="170" cy="212" r="46" fill="url(#sjg)" />
              {[[118, 120, 'San Francisco', 14, 'start'], [300, 478, 'Los Angeles', -14, 'end'], [170, 212, 'San Jose', 16, 'start']].map(([x, y, t, dx, a]) => (
                <g key={t}><circle cx={x} cy={y} r="6" fill="#FFF8F0" stroke="#D9A34B" strokeWidth="2" /><text x={x + dx} y={y + 5} textAnchor={a} fill="#FFF8F0" fontFamily="Cinzel" fontSize="15" letterSpacing="2">{t}</text></g>
              ))}
              <g data-marker-a><circle r="9" fill="#D9A34B" /><text y="4" textAnchor="middle" fontSize="10" fontFamily="Cinzel" fill="#3B1F2B">R</text></g>
              <g data-marker-b><circle r="9" fill="#E9A098" /><text y="4" textAnchor="middle" fontSize="10" fontFamily="Cinzel" fill="#3B1F2B">S</text></g>
              <g transform="translate(330 90)" opacity=".7"><circle r="26" fill="none" stroke="#D9A34B" /><path d="M0 -34 L5 0 L0 34 L-5 0Z" fill="#D9A34B" /><text y="-40" textAnchor="middle" fill="#D9A34B" fontSize="10" fontFamily="Cinzel">N</text></g>
            </svg>
          </div>
        </div>
      </div>
    </section>
  );
}
