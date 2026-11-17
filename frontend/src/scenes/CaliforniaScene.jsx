import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { IMG } from '@/data/wedding';
import { useJourney } from '@/context/JourneyContext';
import { FadeUp, Kicker, MaskedLines } from '@/components/common/Ui';

const CityPanel = ({ stampId, image, character, who, city, line, flip, testid }) => {
  const { collect } = useJourney();
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);
  const cy = useTransform(scrollYProgress, [0, 1], ['6%', '-4%']);
  return (
    <motion.article ref={ref} className={`relative ${flip ? 'lg:mt-40' : ''}`} onViewportEnter={() => collect(stampId)} viewport={{ once: true, amount: 0.4 }} data-testid={testid}>
      <div className="arch-frame relative aspect-[4/5] bg-[#F5BFA6] shadow-[0_40px_80px_-40px_rgba(120,63,84,.7)]">
        <motion.img style={{ y, scale: 1.18 }} src={image} alt={`${city} illustration`} className="absolute inset-0 h-full w-full object-cover" loading="lazy" />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_45%,rgba(59,31,43,.45))]" />
        <motion.img style={{ y: cy }} src={character} alt={`${who} caricature`} loading="lazy"
          className={`absolute bottom-0 h-[78%] w-auto object-contain drop-shadow-[0_20px_25px_rgba(59,31,43,.45)] ${flip ? 'right-[8%] idle-b' : 'left-[8%] idle'}`} />
      </div>
      <div className="mt-6 max-w-md">
        <Kicker className="text-[#8C4F50]">{city}</Kicker>
        <h3 className="mt-2 font-serif-c text-4xl sm:text-5xl text-[#3B1F2B]">{who}</h3>
        <p className="mt-3 text-base text-[#5a2f33] leading-relaxed">{line}</p>
      </div>
    </motion.article>
  );
};

export default function CaliforniaScene() {
  return (
    <section id="california" className="relative px-6 py-28 sm:px-10 sm:py-36" data-testid="california-scene">
      <i className="wp" data-wp="r" style={{ top: '10%' }} /><i className="wp" data-wp="l" style={{ top: '55%' }} /><i className="wp" data-wp="r" style={{ top: '95%' }} />
      <div className="mx-auto max-w-7xl">
        <div className="max-w-3xl">
          <Kicker className="text-[#8C4F50]">Chapter I · California</Kicker>
          <MaskedLines lines={['Two cities.', 'Two journeys.']} className="mt-4 font-regal text-4xl sm:text-5xl lg:text-6xl text-[#3B1F2B] leading-[1.05]" />
          <FadeUp delay={0.3}><p className="mt-6 max-w-xl font-serif-c text-xl sm:text-2xl italic text-[#5a2f33]">Before there was an “us”, there were two separate stories — one by the bay, one by the palms.</p></FadeUp>
        </div>
        <div className="mt-16 grid gap-16 lg:grid-cols-2 lg:gap-20">
          <CityPanel stampId="sf" testid="city-panel-sf" image={IMG.sf} character={IMG.groom} who="Rohan" city="San Francisco · North" line="Where fog rolls over the Golden Gate, Rohan was writing his own chapter." />
          <CityPanel stampId="la" testid="city-panel-la" image={IMG.la} character={IMG.bride} who="Surabhi" city="Los Angeles · South" line="Beneath palm-lined golden evenings, Surabhi was writing hers." flip />
        </div>
      </div>
    </section>
  );
}
