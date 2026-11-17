import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MotionPathPlugin } from 'gsap/MotionPathPlugin';

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

// Builds a scroll-scrubbed timeline over a tall wrapper (sticky inner stage). Reduced motion -> final state.
export function useScrub(ref, build, reduced, opts = {}) {
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline(reduced ? { paused: true } : {
        defaults: { ease: 'none' },
        scrollTrigger: { trigger: el, start: opts.start || 'top top', end: opts.end || 'bottom bottom', scrub: 0.9 },
      });
      build(tl, el);
      if (reduced) tl.progress(1, true);
    }, el);
    return () => ctx.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced]);
}
