import { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { CalendarDays, Clock, MapPin, Shirt, Navigation } from 'lucide-react';
import { Petals } from '@/components/cinematic/Petals';
import { Kicker } from '@/components/common/Ui';

const HENNA = 'M20 180 C40 120 90 120 100 160 C110 200 60 210 60 170 C60 140 120 120 150 150 M100 160 C120 100 180 90 180 40 M150 150 C170 170 190 160 190 130 M60 60 C80 40 110 50 100 80 C90 100 60 90 70 70 M140 90 q10 -20 30 -10 q-10 20 -30 10Z M40 110 q10 -20 30 -10 q-10 20 -30 10Z';

const Fx = ({ type }) => {
  if (type === 'marigold') return <Petals count={14} colors={['#FFB703', '#E28743', '#FFD166']} />;
  if (type === 'diya') return (
    <div className="absolute inset-x-0 bottom-[8%] flex justify-center gap-[12%]">
      {[0, 1, 2].map((i) => <span key={i} className="h-5 w-5 rounded-full bg-[radial-gradient(circle,#FFF3C4,#FFB703_50%,transparent_70%)] shadow-[0_0_30px_14px_rgba(255,183,3,.45)] flicker" style={{ animationDelay: `${i * 0.4}s` }} />)}
    </div>
  );
  if (type === 'textile') return <div className="absolute inset-0 bandhani opacity-30 mix-blend-overlay" />;
  if (type === 'garba') return (
    <svg viewBox="0 0 200 200" className="absolute left-1/2 bottom-[-30%] w-[90%] -translate-x-1/2 spin-slow opacity-70" aria-hidden="true">
      {[90, 70, 50].map((r, i) => <circle key={r} cx="100" cy="100" r={r} fill="none" stroke={['#FFB703', '#E9A098', '#FFF8F0'][i]} strokeWidth="2" strokeDasharray="2 9" strokeLinecap="round" />)}
    </svg>
  );
  if (type === 'henna') return (
    <svg viewBox="0 0 200 220" className="absolute inset-[8%] h-[84%] w-[84%]" aria-hidden="true">
      <motion.path d={HENNA} fill="none" stroke="#7A3B1E" strokeOpacity=".75" strokeWidth="2.4" strokeLinecap="round" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: 3.2, ease: 'easeInOut' }} />
    </svg>
  );
  if (type === 'lights') return (
    <div className="absolute inset-x-[4%] top-[14%] flex justify-between">
      {Array.from({ length: 12 }).map((_, i) => <span key={i} className="h-2.5 w-2.5 rounded-full bg-[#FFE7AA] shadow-[0_0_12px_4px_rgba(255,220,140,.8)] twinkle" style={{ animationDelay: `${(i % 4) * 0.5}s`, marginTop: `${Math.sin(i / 1.9) * 14 + 14}px` }} />)}
    </div>
  );
  if (type === 'lamps') return (
    <div className="absolute inset-x-0 bottom-[10%] flex justify-around">
      {[0, 1, 2, 3].map((i) => <span key={i} className="h-3 w-6 rounded-b-full bg-[#D9A34B] shadow-[0_-8px_20px_6px_rgba(255,190,90,.6)] bob" style={{ animationDelay: `${i * 0.7}s` }} />)}
    </div>
  );
  return (
    <div className="absolute inset-0">
      {Array.from({ length: 10 }).map((_, i) => <span key={i} className="absolute text-[#FBE3A1] twinkle text-lg" style={{ left: `${(i * 37) % 90 + 5}%`, top: `${(i * 23) % 60 + 8}%`, animationDelay: `${i * 0.3}s` }}>✦</span>)}
    </div>
  );
};

const DOOR_T = { duration: 1.3, delay: 0.35, ease: [0.6, 0.05, 0.2, 1] };
const DOOR_L = { hide: { rotateY: 0, opacity: 1 }, show: { rotateY: -105, opacity: 0, transition: DOOR_T } };
const DOOR_R = { hide: { rotateY: 0, opacity: 1 }, show: { rotateY: 105, opacity: 0, transition: DOOR_T } };

const Row = ({ icon: Icon, k, v, testid, wide }) => (
  <div className={`flex gap-3 ${wide ? 'sm:col-span-2' : ''}`} data-testid={testid}>
    <Icon size={16} className="mt-1 shrink-0 text-[#B96763]" />
    <div>
      <p className="font-regal text-[10px] tracking-[0.25em] text-[#8C4F50]">{k}</p>
      <p className="font-serif-c text-lg font-semibold leading-snug text-[#3B1F2B]">{v}</p>
    </div>
  </div>
);

export const EventScene = ({ ev, index, city }) => {
  const [open, setOpen] = useState(false);
  const flip = index % 2 === 1;
  const base = `event-${ev.id}`;
  return (
    <article className={`grid items-center gap-8 lg:gap-14 lg:grid-cols-2 ${flip ? 'lg:[&>*:first-child]:order-2' : ''}`} data-testid={base}>
      <motion.div className="relative" initial="hide" whileInView="show" viewport={{ once: true, amount: 0.1 }}>
        <motion.div className="arch-frame relative aspect-[4/5] sm:aspect-[5/4] lg:aspect-[4/5] bg-[#F5BFA6]" variants={{ hide: { clipPath: 'inset(100% 0% 0% 0%)' }, show: { clipPath: 'inset(0% 0% 0% 0%)', transition: { duration: 1.3, ease: [0.22, 1, 0.36, 1] } } }}>
          <img src={ev.image} alt={`${ev.name} illustration`} loading="lazy" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.6s] ease-out hover:scale-105" style={{ objectPosition: ev.focus || '50% 50%' }} />
          <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_55%,rgba(59,31,43,.4))]" />
          <Fx type={ev.fx} />
        </motion.div>
      </motion.div>

      <motion.div initial="hide" whileInView="show" viewport={{ once: true, amount: 0.1 }} variants={{ hide: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.22, 1, 0.36, 1] } } }}>
        <Kicker className="text-[#8C4F50]">{city} · {String(index + 1).padStart(2, '0')}</Kicker>
        <h3 className="mt-3 font-serif-c text-4xl sm:text-5xl text-[#3B1F2B]" data-testid={`${base}-title`}>{ev.name}</h3>
        <p className="mt-3 max-w-md text-base text-[#5a2f33]">{ev.note}</p>
        <div className="relative mt-7 max-w-lg" style={{ perspective: 1200 }}>
          <div className="card-paper relative rounded-2xl p-6 sm:p-7 shadow-[0_30px_60px_-30px_rgba(59,31,43,.6)] ring-1 ring-[#D9A34B]/50">
            <div className="absolute inset-2 rounded-xl border border-[#D9A34B]/40 pointer-events-none" />
            <div className="grid gap-5 sm:grid-cols-2">
              <Row icon={CalendarDays} k="DATE" v={ev.date} testid={`${base}-date`} />
              {ev.schedule ? (
                <Row icon={MapPin} k="VENUE" v={ev.venue} testid={`${base}-venue`} />
              ) : (
                <>
                  <Row icon={Clock} k="TIME" v={ev.time} testid={`${base}-time`} />
                  <Row icon={MapPin} k="VENUE" v={ev.venue} testid={`${base}-venue`} wide={!ev.dress} />
                </>
              )}
              {ev.dress && <Row icon={Shirt} k="DRESS CODE" v={ev.dress} testid={`${base}-dress`} wide={!!ev.schedule} />}
            </div>
            {ev.schedule && (
              <ol className="mt-5 border-t border-dashed border-[#D9A34B]/60 pt-4" data-testid={`${base}-schedule`}>
                {ev.schedule.map((s) => (
                  <li key={s.label} className="flex items-baseline gap-4 py-1.5">
                    <span className="w-24 shrink-0 font-mono-p text-sm tracking-wide text-[#8C4F50]">{s.time}</span>
                    <span className="h-1.5 w-1.5 shrink-0 -translate-y-0.5 rounded-full bg-[#D9A34B]" />
                    <span className="font-serif-c text-xl font-semibold text-[#3B1F2B]">{s.label}</span>
                  </li>
                ))}
              </ol>
            )}
            <motion.div initial={false} animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0 }} className="overflow-hidden">
              <div className="pt-5"><Row icon={Navigation} k="ADDRESS" v={ev.address} testid={`${base}-address`} /></div>
            </motion.div>
            <div className="mt-6 flex flex-wrap gap-3">
              <button onClick={() => setOpen(!open)} className="ghost-btn !py-2.5 !px-4" data-testid={`${base}-details-toggle`}>{open ? 'Fold invitation' : 'Unfold invitation'}</button>
              <a href={ev.mapUrl} target="_blank" rel="noreferrer" className="ghost-btn !py-2.5 !px-4" data-testid={`${base}-directions`}>Directions</a>
            </div>
          </div>
          <motion.div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 w-1/2 rounded-l-2xl leather stitch" style={{ transformOrigin: 'left center' }} variants={DOOR_L} />
          <motion.div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 w-1/2 rounded-r-2xl leather stitch" style={{ transformOrigin: 'right center' }} variants={DOOR_R} />
        </div>
      </motion.div>
    </article>
  );
};
