import { AnimatePresence, motion } from 'framer-motion';
import { PlaneTop } from '@/components/flight/PlaneTop';

const P = 'M -20 160 C 120 40, 260 220, 380 110 S 560 40, 640 90';

export const RouteTransition = ({ route }) => (
  <AnimatePresence>
    {route && (
      <motion.div key={route.key} className="fixed inset-0 z-[85] flex flex-col items-center justify-center paper-plum text-[#F6D6B5]"
        initial={{ clipPath: 'circle(0% at 50% 100%)' }} animate={{ clipPath: 'circle(150% at 50% 100%)' }} exit={{ opacity: 0 }}
        transition={{ duration: 0.65, ease: [0.7, 0, 0.3, 1] }} data-testid="route-transition">
        <div className="relative h-[200px] w-[620px] shrink-0" style={{ transform: `scale(${Math.min(1, (window.innerWidth * 0.92) / 620)})` }}>
          <svg viewBox="0 0 620 200" className="absolute inset-0 h-full w-full overflow-visible">
            <motion.path d={P} fill="none" stroke="#D9A34B" strokeWidth="2" strokeDasharray="2 8" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 1.1, ease: 'easeInOut' }} />
          </svg>
          <motion.div className="absolute left-0 top-0 h-10 w-10" style={{ offsetPath: `path('${P}')`, offsetRotate: 'auto' }}
            initial={{ offsetDistance: '0%' }} animate={{ offsetDistance: '100%' }} transition={{ duration: 1.1, ease: 'easeInOut' }}>
            <PlaneTop className="h-12 w-12 -translate-x-1/2 -translate-y-1/2" />
          </motion.div>
        </div>
        <p className="mt-4 font-regal text-xs tracking-[0.4em]">NOW FLYING TO</p>
        <p className="font-serif-c text-4xl sm:text-5xl italic text-[#FBE3A1]">{route.label}</p>
      </motion.div>
    )}
  </AnimatePresence>
);
