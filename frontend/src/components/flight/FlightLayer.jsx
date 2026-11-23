import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { PlaneTop } from '@/components/flight/PlaneTop';

// Catmull-Rom route through the waypoints. Returns the SVG path plus evenly spaced samples computed
// with plain bezier maths (no SVG geometry queries, so it stays cheap on a very long page).
const catmull = (p) => {
  if (p.length < 2) return { d: '', samples: [], total: 0 };
  let d = `M${p[0].x},${p[0].y}`;
  const samples = [{ x: p[0].x, y: p[0].y, l: 0 }]; let l = 0;
  for (let i = 0; i < p.length - 1; i++) {
    const p0 = p[i - 1] || p[i]; const p1 = p[i]; const p2 = p[i + 1]; const p3 = p[i + 2] || p2;
    const c1 = { x: p1.x + (p2.x - p0.x) / 6, y: p1.y + (p2.y - p0.y) / 6 };
    const c2 = { x: p2.x - (p3.x - p1.x) / 6, y: p2.y - (p3.y - p1.y) / 6 };
    d += ` C${c1.x},${c1.y} ${c2.x},${c2.y} ${p2.x},${p2.y}`;
    const steps = Math.min(300, Math.max(4, Math.ceil(Math.hypot(p2.x - p1.x, p2.y - p1.y) / 12) || 4));
    for (let k = 1; k <= steps; k++) {
      const t = k / steps; const u = 1 - t;
      const x = u * u * u * p1.x + 3 * u * u * t * c1.x + 3 * u * t * t * c2.x + t * t * t * p2.x;
      const y = u * u * u * p1.y + 3 * u * u * t * c1.y + 3 * u * t * t * c2.y + t * t * t * p2.y;
      const prev = samples[samples.length - 1];
      l += Math.hypot(x - prev.x, y - prev.y);
      samples.push({ x, y, l });
    }
  }
  return { d, samples, total: l };
};

// Page-long flight route built from [data-wp] markers. The plane sits where the route crosses
// the viewport's middle, so it travels with scroll and reverses naturally.
export const FlightLayer = ({ containerRef }) => {
  const svgRef = useRef(null); const pathRef = useRef(null); const planeRef = useRef(null);
  const glowRef = useRef(null); const dotsRef = useRef(null);

  useEffect(() => {
    const cont = containerRef.current;
    if (!cont) return undefined;
    let samples = []; let total = 0; let hides = [];
    const cur = { x: 0, y: 0, a: 0, l: 0, o: 0 }; let target = null;
    const pageTop = () => cont.getBoundingClientRect().top + window.scrollY;

    const build = () => {
      // offsetHeight (not scrollHeight): the route SVG itself must never prop the page open after chapters are removed.
      svgRef.current.style.height = '0px';
      const W = cont.offsetWidth; const H = cont.offsetHeight; const top = pageTop();
      svgRef.current.setAttribute('viewBox', `0 0 ${W} ${H}`);
      svgRef.current.style.height = `${H}px`;
      const gut = W < 640 ? 12 : Math.min(72, W * 0.045);
      const pts = [...cont.querySelectorAll('[data-wp]')].map((el) => {
        const r = el.getBoundingClientRect(); const s = el.dataset.wp;
        const x = s === 'l' ? gut : s === 'r' ? W - gut : s === 'c' ? W / 2 : parseFloat(s) * W;
        return { x, y: r.top + window.scrollY - top };
      }).sort((a, b) => a.y - b.y);
      hides = [...cont.querySelectorAll('[data-plane-hide]')].map((el) => { const r = el.getBoundingClientRect(); return [r.top + window.scrollY - top, r.bottom + window.scrollY - top]; });
      const route = catmull(pts);
      if (!route.d || !Number.isFinite(route.total)) return;
      [pathRef, glowRef, dotsRef].forEach((r) => r.current.setAttribute('d', route.d));
      samples = route.samples; total = route.total;
      [glowRef, dotsRef].forEach((r) => { r.current.style.strokeDasharray = `${total}`; });
    };

    const update = () => {
      if (samples.length < 2) return;
      const yT = window.scrollY + window.innerHeight * 0.5 - pageTop();
      let i = samples.findIndex((s) => s.y >= yT);
      if (i === -1) i = samples.length - 1;
      if (i === 0) i = 1;
      const a = samples[i - 1]; const b = samples[i];
      const t = Math.max(0, Math.min(1, (yT - a.y) / ((b.y - a.y) || 1)));
      const x = a.x + (b.x - a.x) * t; const y = a.y + (b.y - a.y) * t;
      const n = samples[Math.min(samples.length - 1, i + 2)]; const pv = samples[Math.max(0, i - 3)];
      const hidden = hides.some(([s, e]) => y > s && y < e);
      target = { x, y, a: (Math.atan2(n.y - pv.y, n.x - pv.x) * 180) / Math.PI, l: a.l + (b.l - a.l) * t, o: hidden ? 0 : 1 };
    };

    const tick = () => {
      if (!target) return;
      const k = 0.16;
      cur.x += (target.x - cur.x) * k; cur.y += (target.y - cur.y) * k; cur.l += (target.l - cur.l) * k; cur.o += (target.o - cur.o) * 0.1;
      let da = target.a - cur.a; da = ((da + 540) % 360) - 180; cur.a += da * k;
      planeRef.current.style.transform = `translate(${cur.x}px, ${cur.y}px) translate(-50%, -50%) rotate(${cur.a}deg)`;
      planeRef.current.style.opacity = cur.o;
      const off = `${total - cur.l}`;
      glowRef.current.style.strokeDashoffset = off; dotsRef.current.style.strokeDashoffset = off;
    };

    const rebuild = () => { build(); update(); };
    rebuild();
    if (target) Object.assign(cur, target);
    ScrollTrigger.addEventListener('refresh', rebuild);
    window.addEventListener('scroll', update, { passive: true });
    gsap.ticker.add(tick);
    const ro = new ResizeObserver(rebuild); ro.observe(cont);
    return () => {
      ScrollTrigger.removeEventListener('refresh', rebuild);
      window.removeEventListener('scroll', update);
      gsap.ticker.remove(tick); ro.disconnect();
    };
  }, [containerRef]);

  return (
    <div className="pointer-events-none absolute inset-0 z-30" aria-hidden="true" data-testid="flight-layer">
      <svg ref={svgRef} className="absolute left-0 top-0 w-full overflow-visible">
        <path ref={pathRef} fill="none" stroke="#8C4F50" strokeOpacity=".18" strokeWidth="1.5" strokeDasharray="2 10" />
        <path ref={glowRef} fill="none" stroke="#FFB703" strokeOpacity=".22" strokeWidth="7" strokeLinecap="round" />
        <path ref={dotsRef} fill="none" stroke="#D9A34B" strokeWidth="2" strokeLinecap="round" />
      </svg>
      <div ref={planeRef} className="absolute left-0 top-0 will-change-transform" style={{ opacity: 0 }}>
        <PlaneTop className="h-11 w-11 sm:h-16 sm:w-16 drop-shadow-[0_6px_10px_rgba(59,31,43,.35)]" />
      </div>
    </div>
  );
};
