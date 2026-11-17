import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Stamp } from '@/components/passport/Stamp';

export const StampToast = ({ toast, onDone }) => {
  useEffect(() => {
    if (!toast) return undefined;
    const t = setTimeout(onDone, 2800);
    return () => clearTimeout(t);
  }, [toast, onDone]);

  return (
    <AnimatePresence>
      {toast && (
        <motion.div key={toast.key} className="fixed right-3 top-16 sm:right-6 sm:top-24 z-[80] flex items-center gap-3 rounded-2xl card-paper py-2 pl-2 pr-4 shadow-2xl ring-1 ring-[#D9A34B]/60"
          initial={{ x: 40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: 40, opacity: 0 }} transition={{ duration: 0.5 }} role="status" data-testid="stamp-toast">
          <motion.div initial={{ scale: 2.4, rotate: -30, y: -40, opacity: 0 }} animate={{ scale: 1, rotate: -8, y: 0, opacity: 1 }} transition={{ delay: 0.15, duration: 0.45, ease: [0.5, 0, 0.75, 0] }}>
            <Stamp stamp={toast} size={58} />
          </motion.div>
          <div>
            <p className="font-regal text-[10px] tracking-[0.3em] text-[#8C4F50]">PASSPORT STAMPED</p>
            <p className="font-serif-c text-xl text-[#3B1F2B] leading-tight">{toast.title}</p>
            <p className="text-xs text-[#5a2f33]">{toast.sub}</p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
