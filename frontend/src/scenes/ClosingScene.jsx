import { motion } from 'framer-motion';
import { RotateCcw, ArrowUp } from 'lucide-react';
import { COUPLE, IMG } from '@/data/wedding';
import { useJourney } from '@/context/JourneyContext';
import { Petals } from '@/components/cinematic/Petals';
import { FoilButton, GhostButton, MaskedLines } from '@/components/common/Ui';

const FLOURISH = 'M0 120 C80 120 120 40 200 60 C260 76 240 140 190 130 C150 122 170 70 230 70 C320 70 330 150 420 140 C480 132 500 80 560 90 C620 100 600 150 640 150 C700 150 720 100 800 100';

export default function ClosingScene() {
  const { replayIntro, travelTo } = useJourney();
  return (
    <section id="closing" className="relative min-h-[100svh] overflow-hidden" data-testid="closing-scene">
      <i className="wp" data-wp="l" style={{ top: '5%' }} /><i className="wp" data-wp="0.5" style={{ top: '30%' }} />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,#B96763_0%,#E9A098_30%,#F5BFA6_55%,#F6D6B5_80%)]" />
      <div className="sun-glow" style={{ top: '70%' }} />
      <Petals count={24} />
      <svg viewBox="0 0 1200 200" preserveAspectRatio="none" className="absolute inset-x-0 bottom-0 h-[22vh] w-full" aria-hidden="true">
        <path d="M0 200 V140 H80 V110 Q100 80 120 110 V140 H200 V90 Q230 50 260 90 V140 H330 V60 L345 40 L360 60 V140 H460 V100 Q500 40 540 100 V140 H640 V120 Q660 90 680 120 V140 H780 V80 Q820 30 860 80 V140 H960 V110 Q980 90 1000 110 V140 H1200 V200Z" fill="#8C4F50" opacity=".55" />
      </svg>
      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-5xl flex-col items-center justify-center px-6 pb-36 pt-24 text-center">
        <svg viewBox="0 0 800 200" className="w-full max-w-3xl" aria-hidden="true">
          <motion.path d={FLOURISH} fill="none" stroke="#D9A34B" strokeWidth="2.5" strokeLinecap="round" initial={{ pathLength: 0 }} whileInView={{ pathLength: 1 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: 3, ease: 'easeInOut' }} />
          {[[200, 60], [420, 140], [640, 150]].map(([x, y], i) => (
            <motion.g key={x} initial={{ opacity: 0, scale: 0 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: 1 + i * 0.6 }} style={{ originX: `${x}px`, originY: `${y}px` }}>
              <ellipse cx={x} cy={y} rx="9" ry="6.5" fill="#8C4F50" transform={`rotate(-20 ${x} ${y})`} /><path d={`M${x + 8} ${y - 2} V${y - 42}`} stroke="#8C4F50" strokeWidth="2.2" />
            </motion.g>
          ))}
        </svg>
        <motion.div initial={{ opacity: 0, scale: 0.6 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: 1.2, delay: 0.6 }} className="emblem-medallion thin -mt-4 h-28 w-28 sm:h-36 sm:w-36" data-testid="closing-emblem">
          <img src={IMG.logo} alt="SOOR emblem" className="h-full w-full rounded-full object-cover" />
        </motion.div>
        <MaskedLines lines={['Every journey has a destination.', 'Ours begins with forever.']} className="mt-10 font-serif-c text-3xl sm:text-5xl italic text-[#3B1F2B] leading-tight" delay={0.4} testid="closing-text" />
        <p className="mt-6 font-script text-5xl sm:text-6xl text-[#8C4F50]">{COUPLE.short}</p>
        <p className="mt-2 font-regal tracking-[0.3em] text-sm text-[#5a2f33]">{COUPLE.date.toUpperCase()}</p>
        <div className="mt-8 flex items-end justify-center">
          <img src={IMG.groom} alt="Rohan" className="h-36 sm:h-48 w-auto idle" loading="lazy" />
          <img src={IMG.bride} alt="Surabhi" className="-ml-4 h-[8.6rem] sm:h-[11.6rem] w-auto idle-b" loading="lazy" />
        </div>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <FoilButton onClick={replayIntro} testid="closing-replay-button"><RotateCcw size={16} /> Replay the journey</FoilButton>
          <GhostButton onClick={() => travelTo('welcome', 'The beginning')} testid="closing-top-button"><ArrowUp size={16} /> Back to start</GhostButton>
        </div>
      </div>
    </section>
  );
}
