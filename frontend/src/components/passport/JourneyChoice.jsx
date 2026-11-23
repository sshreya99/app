import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { JOURNEY_MODES } from '@/data/wedding';
import { Stamp } from '@/components/passport/Stamp';

const CHIKAN = 'M0 10 C4 2 8 2 10 8 C12 2 16 2 20 10 C16 18 12 18 10 12 C8 18 4 18 0 10Z';
const FLOURISH = 'M2 14 C 18 2, 30 2, 38 12 C 44 20, 34 24, 32 16 C 30 6, 48 2, 62 10 C 74 16, 86 8, 98 4';

// Small illustrated plate for each journey: the city's signature landmark framed like a visa vignette.
const Vignette = ({ m }) => (
  <div className="relative w-[30%] shrink-0 self-stretch overflow-hidden rounded-[999px_999px_6px_6px/38%_38%_6px_6px] ring-1 ring-[#D9A34B]" style={{ background: m.pattern === 'soor' ? '#f8efe6' : '#F6D6B5' }}>
    <img src={m.image} alt="" draggable="false" className={`absolute inset-0 h-full w-full ${m.pattern === 'soor' ? 'object-contain p-[4%]' : 'object-cover'}`} style={{ objectPosition: m.pattern === 'chikankari' ? '50% 55%' : '50% 45%' }} />
    {m.pattern === 'bandhani' && <div className="absolute inset-x-0 bottom-0 h-[22%] bg-[#B4443C]/85" style={{ backgroundImage: 'radial-gradient(circle, #FBE3A1 0 1.2px, transparent 1.6px), radial-gradient(circle, #FFF8F0 0 1px, transparent 1.4px)', backgroundSize: '9px 9px, 9px 9px', backgroundPosition: '0 0, 4.5px 4.5px' }} />}
    {m.pattern === 'chikankari' && (
      <svg viewBox="0 0 60 20" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[20%] w-full bg-[#F3DCD3]/90">
        {[0, 20, 40].map((x) => <path key={x} d={CHIKAN} transform={`translate(${x} 0)`} fill="none" stroke="#B96763" strokeWidth="1" />)}
      </svg>
    )}
    {m.pattern === 'soor' && (
      <svg viewBox="0 0 100 26" className="absolute inset-x-[4%] bottom-[3%] w-[92%]"><path d={FLOURISH} fill="none" stroke="#D9A34B" strokeWidth="1.6" strokeLinecap="round" /><path d="M98 4 l-7 -1 l-3 -4 h-1.5 l1.5 4.5 l-4 .5 l-1.5 -1.5 h-1 l.8 2.5 l-.8 2.5 h1 l1.5 -1.5 l4 .5 l-1.5 4.5 h1.5 l3 -4 z" fill="#8C4F50" transform="translate(-3 3) rotate(-14 95 4) scale(.8)" /></svg>
    )}
  </div>
);

export const JourneyCard = ({ m, state = 'idle', current = false, onPick, testid }) => {
  const picked = state === 'picked';
  return (
    <motion.button type="button" onClick={() => onPick(m.id)} data-testid={testid} aria-pressed={picked || current} aria-label={`${m.title} — ${m.sub}`}
      animate={{ y: picked ? '-3%' : 0, scale: picked ? 1.03 : 1, opacity: state === 'dimmed' ? 0.45 : 1 }} whileHover={state === 'idle' ? { y: '-2%' } : undefined} transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={`journey-card relative flex w-full items-stretch gap-[5%] min-h-[44cqw] rounded-[5cqw] p-[4%] text-left ${picked ? 'is-picked' : ''} ${current && state === 'idle' ? 'is-current' : ''}`}>
      <Vignette m={m} />
      <span className="flex min-w-0 flex-1 flex-col justify-center py-[2%]">
        <span className="font-regal uppercase tracking-[0.18em] text-[#8C4F50] text-[clamp(7px,2.7cqw,10px)]">{m.route}</span>
        <span className="mt-[3%] font-serif-c font-semibold leading-[1.05] text-[#3B1F2B] text-[clamp(13px,6.4cqw,23px)]">{m.title}</span>
        <span className="mt-[3%] font-serif-c italic leading-tight text-[#5a2f33] text-[clamp(10px,4.3cqw,15px)]">“{m.sub}”</span>
        {current && state === 'idle' && <span className="mt-[5%] inline-flex items-center gap-1 font-mono-p text-[clamp(7px,2.6cqw,10px)] tracking-wider text-[#597D72]"><Check size={10} /> CURRENT VIEW</span>}
      </span>
      {picked && (
          <span key="stamp" className="pointer-events-none absolute right-[1.5%] top-1/2 w-[31%] -translate-y-1/2">
            <motion.span className="block" exit={{ opacity: 0 }}
              initial={{ y: '-140%', scale: 2.3, rotate: -26, opacity: 0 }} animate={{ y: ['-140%', '-20%', '-20%', '0%'], scale: [2.3, 1.3, 1.3, 1], rotate: [-26, -14, -14, -10], opacity: [0, 1, 1, 1] }}
              transition={{ duration: 0.85, delay: 0.25, times: [0, 0.45, 0.72, 1], ease: ['easeOut', 'linear', 'easeIn'] }}>
              <Stamp stamp={m.stamp} size="100%" className="w-full" testid={`journey-stamp-${m.id}`} />
            </motion.span>
          </span>
      )}
    </motion.button>
  );
};

const stateOf = (id, picked) => (!picked ? 'idle' : picked === id ? 'picked' : 'dimmed');
const byId = (id) => JOURNEY_MODES.find((m) => m.id === id);

const Heading = () => (
  <div className="text-center">
    <p className="font-regal tracking-[0.3em] text-[#8C4F50] text-[clamp(7px,2.8cqw,11px)]">CHOOSE YOUR JOURNEY</p>
    <h2 className="mt-[4%] font-serif-c font-semibold leading-[1.02] text-[#3B1F2B] text-[clamp(17px,9cqw,34px)]" data-testid="journey-choice-heading">Which Journey Brings You Here?</h2>
    <svg viewBox="0 0 100 26" className="mx-auto mt-[3%] w-[46%]" aria-hidden="true"><path d={FLOURISH} fill="none" stroke="#D9A34B" strokeWidth="1.4" strokeLinecap="round" /></svg>
    <p className="mt-[2%] font-serif-c italic text-[#5a2f33] text-[clamp(11px,4.8cqw,18px)]">“Two families. One beautiful melody.”</p>
  </div>
);
const Note = () => <p className="text-center font-mono-p leading-snug text-[#8C4F50] text-[clamp(7px,2.5cqw,10px)]">A viewing preference only — switch anytime from the menu.</p>;

// Left page of the passport spread: the question + the complete journey.
export const ChooseLeftPage = ({ picked, current, onPick }) => (
  <div className="passport-page choose-page flex h-full w-full flex-col justify-between p-[7%]" style={{ borderRadius: '10px 2px 2px 10px' }} data-testid="journey-choice-left">
    <Heading />
    <JourneyCard m={byId('complete')} state={stateOf('complete', picked)} current={current === 'complete'} onPick={onPick} testid="journey-option-complete" />
    <Note />
  </div>
);

// Right page: the two family journeys.
export const ChooseRightPage = ({ picked, current, onPick }) => (
  <div className="passport-page choose-page flex h-full w-full flex-col justify-center gap-[5%] p-[7%]" data-testid="journey-choice-right">
    <JourneyCard m={byId('groom')} state={stateOf('groom', picked)} current={current === 'groom'} onPick={onPick} testid="journey-option-groom" />
    <JourneyCard m={byId('bride')} state={stateOf('bride', picked)} current={current === 'bride'} onPick={onPick} testid="journey-option-bride" />
  </div>
);

// Phones: one tall passport page with the three journeys stacked, sized for thumbs.
export const ChooseSheet = ({ picked, current, onPick }) => (
  <div className="passport-page choose-page cq w-full max-w-[420px] rounded-2xl p-5 shadow-[0_30px_60px_-20px_rgba(59,31,43,.7)] ring-1 ring-[#D9A34B]/70" data-testid="journey-choice-sheet">
    <Heading />
    <div className="mt-4 flex flex-col gap-3">
      {['groom', 'bride', 'complete'].map((id) => (
        <JourneyCard key={id} m={byId(id)} state={stateOf(id, picked)} current={current === id} onPick={onPick} testid={`journey-option-${id}`} />
      ))}
    </div>
    <div className="mt-3"><Note /></div>
  </div>
);
