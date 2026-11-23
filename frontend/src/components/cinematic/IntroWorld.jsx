import { motion } from 'framer-motion';
import { INTRO_IMG } from '@/data/wedding';
import { Petals } from '@/components/cinematic/Petals';

const EASE = [0.22, 1, 0.36, 1];
// The distant plane's route doubles as a musical flourish.
const TRAIL = 'M-40 232 C 140 214, 250 128, 372 132 C 462 136, 486 206, 430 216 C 366 226, 352 138, 462 104 C 600 62, 780 96, 1040 24';
const PLANE = 'M12 0 L-2 -1.6 L-8 -9 H-11 L-7 -1.6 L-13 -1.2 L-16 -4.5 H-18 L-16.6 0 L-18 4.5 H-16 L-13 1.2 L-7 1.6 L-11 9 H-8 L-2 1.6 Z';
const CLOUDS = [
  { top: '15%', side: 'left', off: '-16%', w: '44vw', exit: '-75vw', anim: 'drift-a', o: 0.95 },
  { top: '31%', side: 'right', off: '-14%', w: '40vw', exit: '75vw', anim: 'drift-b', o: 0.92, flip: true },
  { top: '55%', side: 'left', off: '-4%', w: '24vw', exit: '-90vw', anim: 'drift-b', o: 0.8, flip: true },
  { top: '70%', side: 'right', off: '4%', w: '18vw', exit: '70vw', anim: 'drift-a', o: 0.55 },
];
const BIRDS = [[0, 0, 1], [26, 10, 0.8], [-22, 14, 0.7], [48, 24, 0.6], [-46, 30, 0.55]];

// The painted sunset world shared by the welcome, suitcase and passport moments. `begun` shifts the camera
// up from the horizon to the terrace: clouds part, the skyline settles behind the floor.
export const IntroWorld = ({ begun, dusk, reduced }) => (
  <div className="absolute inset-0 overflow-hidden bg-[#8a4a4e]" aria-hidden="true">
    <motion.div className="absolute -inset-[6%]" initial={false} animate={{ y: begun ? '4.5%' : '0%', scale: begun ? 1.05 : 1 }} transition={{ duration: 2.4, ease: EASE }}>
      <img src={INTRO_IMG.sky} alt="" className="intro-sky-img h-full w-full object-cover" draggable="false" />
    </motion.div>
    <div className="intro-light" />

    <motion.div className="absolute left-1/2 top-[5%] w-full min-w-[760px] -translate-x-1/2" initial={false} animate={{ opacity: begun ? 0 : 1 }} transition={{ duration: 1.2 }}>
      <svg viewBox="0 0 1000 260" className="w-full overflow-visible">
        <defs><linearGradient id="trail-gold" x1="0" x2="1"><stop offset="0" stopColor="#FBE3A1" stopOpacity="0" /><stop offset=".25" stopColor="#F3D27A" /><stop offset="1" stopColor="#FFF3CF" /></linearGradient></defs>
        <path id="intro-trail" d={TRAIL} fill="none" />
        <path d={TRAIL} fill="none" stroke="url(#trail-gold)" strokeWidth="1.5" strokeLinecap="round" pathLength="1" strokeDasharray="1" strokeDashoffset={reduced ? 0 : 1} opacity=".9">
          {!reduced && <animate attributeName="stroke-dashoffset" values="1;0;0" keyTimes="0;0.82;1" dur="24s" repeatCount="indefinite" />}
          {!reduced && <animate attributeName="opacity" values=".9;.9;0" keyTimes="0;0.86;1" dur="24s" repeatCount="indefinite" />}
        </path>
        <g transform={reduced ? 'translate(780 78) rotate(-12)' : undefined}>
          <path d={PLANE} fill="#FFF3E0" stroke="#783F54" strokeWidth=".6" />
          {!reduced && <animateMotion dur="24s" repeatCount="indefinite" rotate="auto" calcMode="linear" keyPoints="0;1;1" keyTimes="0;0.82;1"><mpath href="#intro-trail" /></animateMotion>}
        </g>
      </svg>
    </motion.div>

    <motion.div className="birds absolute left-0 top-[24%]" initial={false} animate={{ opacity: begun ? 0 : 0.75 }} transition={{ duration: 1 }}>
      <svg viewBox="-60 -10 130 60" className="w-28 sm:w-40 overflow-visible">
        {BIRDS.map(([x, y, s], i) => <path key={i} className="bird" style={{ animationDelay: `${i * -0.23}s`, transformOrigin: `${x + 6 * s}px ${y}px` }} d={`M${x} ${y} q${3 * s} ${-5 * s} ${6 * s} 0 q${3 * s} ${-5 * s} ${6 * s} 0`} fill="none" stroke="#5a2f33" strokeWidth="1.3" strokeLinecap="round" />)}
      </svg>
    </motion.div>

    {CLOUDS.map((c, i) => (
      <motion.div key={i} className="absolute" style={{ top: c.top, [c.side]: c.off, width: `max(${c.w}, 230px)` }} initial={false}
        animate={{ x: begun ? c.exit : '0vw', opacity: begun ? 0 : c.o }} transition={{ duration: 2.6, ease: EASE, delay: begun ? i * 0.08 : 0 }}>
        <img src={INTRO_IMG.cloud} alt="" draggable="false" className={`w-full ${c.anim}`} style={c.flip ? { scale: '-1 1' } : undefined} />
      </motion.div>
    ))}

    <motion.div className="absolute inset-x-0 bottom-0 h-[34%]" initial={false} animate={{ y: begun ? '-96%' : '0%', opacity: begun ? 0.75 : 1 }} transition={{ duration: 2.2, ease: EASE }}>
      <img src={INTRO_IMG.palace} alt="" draggable="false" className="intro-sil absolute bottom-0 -left-[6%] w-[60vw] max-w-[660px] sm:w-[38vw]" />
      <img src={INTRO_IMG.lucknow} alt="" draggable="false" className="intro-sil absolute bottom-0 -right-[6%] w-[60vw] max-w-[700px] sm:w-[40vw]" />
    </motion.div>
    <motion.div className="absolute inset-x-0 bottom-0 h-[30%] bg-[linear-gradient(180deg,transparent,rgba(252,226,190,.92)_78%)]" initial={false} animate={{ opacity: begun ? 0 : 1 }} transition={{ duration: 1.6 }} />

    <motion.div className="absolute inset-0 bg-[#4A2635]" initial={false} animate={{ opacity: dusk ? 0.3 : 0 }} transition={{ duration: 2 }} />
    <Petals count={18} />

    <motion.div className="absolute left-0 top-0 w-[40vw] max-w-[430px] sm:w-[30vw]" initial={{ x: '-30%', y: '-30%', opacity: 0 }} animate={{ x: begun ? '-16%' : '0%', y: begun ? '-14%' : '0%', opacity: 1 }} transition={{ duration: 2, ease: EASE }}>
      <img src={INTRO_IMG.branch} alt="" draggable="false" className="branch-sway w-full" />
    </motion.div>
    <motion.div className="absolute right-0 top-0 w-[32vw] max-w-[360px] sm:w-[24vw]" initial={{ x: '30%', y: '-30%', opacity: 0 }} animate={{ x: begun ? '18%' : '0%', y: begun ? '-16%' : '0%', opacity: 1 }} transition={{ duration: 2, ease: EASE, delay: 0.15 }}>
      <div style={{ scale: '-1 1' }}><img src={INTRO_IMG.branch} alt="" draggable="false" className="branch-sway b w-full" /></div>
    </motion.div>
  </div>
);
