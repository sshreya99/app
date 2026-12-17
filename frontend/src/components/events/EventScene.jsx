import { motion } from 'framer-motion';
import { CalendarDays, Clock, MapPin, Shirt, Navigation } from 'lucide-react';
import { Kicker } from '@/components/common/Ui';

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
  const flip = index % 2 === 1;
  const base = `event-${ev.id}`;
  return (
    <article className={`grid items-center gap-8 lg:gap-14 lg:grid-cols-2 ${flip ? 'lg:[&>*:first-child]:order-2' : ''}`} data-testid={base}>
      <motion.div className="relative" initial="hide" whileInView="show" viewport={{ once: true, amount: 0.1 }}>
        <motion.div className="arch-frame relative mx-auto aspect-[4/5] w-full max-w-[34rem] bg-[#F5BFA6] shadow-[0_40px_80px_-40px_rgba(120,63,84,.7)]" variants={{ hide: { clipPath: 'inset(100% 0% 0% 0%)' }, show: { clipPath: 'inset(0% 0% 0% 0%)', transition: { duration: 1.3, ease: [0.22, 1, 0.36, 1] } } }}>
          <motion.img src={ev.image} alt={`${ev.owner} ${ev.name}`} loading="lazy" width="848" height="1060" data-testid={`${base}-image`} className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: ev.focus || '50% 100%' }}
            variants={{ hide: { scale: 1.12 }, show: { scale: 1, transition: { duration: 1.8, ease: [0.22, 1, 0.36, 1] } } }} />
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_78%,rgba(59,31,43,.22))]" />
        </motion.div>
      </motion.div>

      <motion.div initial="hide" whileInView="show" viewport={{ once: true, amount: 0.1 }} variants={{ hide: { opacity: 0, y: 40 }, show: { opacity: 1, y: 0, transition: { duration: 1, ease: [0.22, 1, 0.36, 1] } } }}>
        <Kicker className="text-[#8C4F50]">{city} · {String(index + 1).padStart(2, '0')}</Kicker>
        <p className="mt-4 font-serif-c text-2xl italic text-[#8C4F50]" data-testid={`${base}-owner`}>{ev.owner}</p>
        <h3 className="font-serif-c text-4xl sm:text-5xl text-[#3B1F2B]" data-testid={`${base}-title`}>{ev.name}</h3>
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
            <div className="pt-5"><Row icon={Navigation} k="ADDRESS" v={ev.address} testid={`${base}-address`} /></div>
            <div className="mt-6 flex flex-wrap gap-3">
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
