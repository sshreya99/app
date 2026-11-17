import { useEffect, useRef } from 'react';
import { useJourney } from '@/context/JourneyContext';

const DEFAULT = ['#E9A098', '#F5BFA6', '#D9A34B', '#B96763', '#FFB703', '#E07A5F'];

// Lightweight canvas petal system; pauses when offscreen, fewer petals on phones.
export const Petals = ({ count = 26, mode = 'fall', colors = DEFAULT, className = '', speed = 1 }) => {
  const ref = useRef(null);
  const { reduced } = useJourney();

  useEffect(() => {
    if (reduced) return undefined;
    const c = ref.current;
    const ctx = c.getContext('2d');
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    let w = 0; let h = 0; let raf = 0; let visible = true;
    const resize = () => { w = c.offsetWidth; h = c.offsetHeight; c.width = w * dpr; c.height = h * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); };
    resize();
    const n = window.innerWidth < 640 ? Math.ceil(count * 0.55) : count;
    const dir = mode === 'rise' ? -1 : 1;
    const mk = (init) => ({
      x: Math.random() * w, y: init ? Math.random() * h : (dir < 0 ? h + 20 : -20), r: 4 + Math.random() * 7,
      vy: (0.35 + Math.random() * 0.8) * dir * speed, vx: -0.3 + Math.random() * 0.6, a: Math.random() * 6.28,
      va: -0.03 + Math.random() * 0.06, sw: Math.random() * 6.28, col: colors[Math.floor(Math.random() * colors.length)],
    });
    const ps = Array.from({ length: n }, () => mk(true));
    const draw = () => {
      raf = requestAnimationFrame(draw);
      if (!visible) return;
      ctx.clearRect(0, 0, w, h);
      for (const p of ps) {
        p.sw += 0.02; p.x += p.vx + Math.sin(p.sw) * 0.5; p.y += p.vy; p.a += p.va;
        if (p.y > h + 30 || p.y < -40 || p.x < -40 || p.x > w + 40) Object.assign(p, mk(false));
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.scale(1, 0.55 + 0.45 * Math.abs(Math.sin(p.sw)));
        ctx.fillStyle = p.col; ctx.globalAlpha = 0.85; ctx.beginPath(); ctx.moveTo(0, -p.r);
        ctx.bezierCurveTo(p.r, -p.r * 0.4, p.r * 0.6, p.r, 0, p.r);
        ctx.bezierCurveTo(-p.r * 0.6, p.r, -p.r, -p.r * 0.4, 0, -p.r);
        ctx.fill(); ctx.restore();
      }
    };
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(c);
    draw();
    window.addEventListener('resize', resize);
    return () => { cancelAnimationFrame(raf); io.disconnect(); window.removeEventListener('resize', resize); };
  }, [count, mode, colors, reduced, speed]);

  return <canvas ref={ref} aria-hidden="true" className={`pointer-events-none absolute inset-0 h-full w-full ${className}`} />;
};
