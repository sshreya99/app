let lenis = null;
export const setLenis = (l) => { lenis = l; };
export const getLenis = () => lenis;

export const scrollToId = (id, opts = {}) => {
  const el = document.getElementById(id);
  if (!el) return;
  if (lenis) lenis.scrollTo(el, { offset: 0, ...opts });
  else window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY + (opts.offset || 0), behavior: opts.immediate ? 'auto' : 'smooth' });
};
