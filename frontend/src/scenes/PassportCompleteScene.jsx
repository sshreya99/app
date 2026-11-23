import { motion } from 'framer-motion';
import { BookOpen } from 'lucide-react';
import { useJourney } from '@/context/JourneyContext';
import { Stamp } from '@/components/passport/Stamp';
import { FoilButton, Kicker, MaskedLines } from '@/components/common/Ui';

export default function PassportCompleteScene() {
  const { stamps, setPanel, travelTo, journey } = useJourney();
  const STAMPS = journey.stamps;
  const got = STAMPS.filter((s) => stamps.includes(s.id)).length;
  const all = got === STAMPS.length;
  return (
    <section id="passport-complete" className="relative px-6 py-28 sm:px-10 sm:py-36 paper-plum text-[#F6D6B5]" data-testid="passport-complete-scene">
      <i className="wp" data-wp="l" style={{ top: '15%' }} /><i className="wp" data-wp="r" style={{ top: '85%' }} />
      <div className="mx-auto max-w-6xl">
        <Kicker className="text-[#D9A34B]">The passport</Kicker>
        <MaskedLines lines={[all ? 'Every page, stamped.' : 'Your journey so far.']} className="mt-4 font-regal text-4xl sm:text-5xl lg:text-6xl text-[#FFF8F0]" />
        <p className="mt-4 max-w-xl font-serif-c text-xl italic" data-testid="stamp-count">{got} of {STAMPS.length} destinations collected. Tap a stamp to revisit it.</p>
        <div className="mt-14 grid grid-cols-2 gap-6 sm:grid-cols-4 lg:grid-cols-7">
          {STAMPS.map((s, i) => (
            <motion.button key={s.id} onClick={() => travelTo(s.section, s.title)} data-testid={`complete-stamp-${s.id}`}
              initial={{ opacity: 0, y: -40, scale: 1.6, rotate: -20 }} whileInView={{ opacity: 1, y: 0, scale: 1, rotate: i % 2 ? 6 : -6 }} viewport={{ once: true, amount: 0.1 }}
              transition={{ delay: i * 0.1, duration: 0.5, ease: [0.5, 0, 0.75, 0] }} whileHover={{ scale: 1.08, rotate: 0 }}
              className="flex flex-col items-center gap-2 rounded-2xl bg-[#FDF1E3] p-3 shadow-xl">
              <Stamp stamp={s} inked={stamps.includes(s.id)} size="100%" className="w-full" />
              <span className="font-mono-p text-[11px] text-[#5a2f33]">{s.title}</span>
            </motion.button>
          ))}
        </div>
        <div className="mt-12"><FoilButton onClick={() => setPanel('passport')} testid="open-passport-button"><BookOpen size={16} /> Open my passport</FoilButton></div>
      </div>
    </section>
  );
}
