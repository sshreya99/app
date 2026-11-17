import { motion } from 'framer-motion';
import { Plane } from 'lucide-react';
import { COUPLE } from '@/data/wedding';
import { FoilButton, Kicker } from '@/components/common/Ui';

const F = ({ label, children }) => (
  <label className="block">
    <span className="font-regal text-[10px] tracking-[0.25em] text-[#8C4F50]">{label}</span>
    {children}
  </label>
);
const input = 'mt-1 w-full rounded-lg border border-[#8C4F50]/25 bg-[#FFF8F0]/70 px-3 py-2.5 font-mono-p text-sm text-[#3B1F2B] disabled:cursor-not-allowed';

export default function RsvpScene() {
  return (
    <section id="rsvp" className="relative px-4 py-28 sm:px-10 sm:py-36" data-testid="rsvp-scene">
      <i className="wp" data-wp="l" style={{ top: '10%' }} /><i className="wp" data-wp="r" style={{ top: '92%' }} />
      <div className="mx-auto max-w-5xl">
        <div className="text-center">
          <Kicker className="text-[#8C4F50]">Check-in</Kicker>
          <h2 className="mt-3 font-regal text-4xl sm:text-5xl lg:text-6xl text-[#3B1F2B]">Confirm Your Boarding</h2>
          <p className="mt-4 font-serif-c text-xl sm:text-2xl italic text-[#5a2f33]">Your presence will make our journey even more beautiful.</p>
        </div>
        <motion.div initial={{ y: 60, opacity: 0, rotate: -2 }} whileInView={{ y: 0, opacity: 1, rotate: 0 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 grid overflow-hidden rounded-[28px] card-paper shadow-[0_50px_90px_-40px_rgba(59,31,43,.7)] ring-1 ring-[#D9A34B]/50 md:grid-cols-[1fr_260px]" data-testid="rsvp-boarding-pass">
          <form className="p-6 sm:p-10" onSubmit={(e) => e.preventDefault()} aria-describedby="rsvp-soon">
            <div className="flex items-center justify-between border-b border-dashed border-[#8C4F50]/30 pb-4 font-mono-p text-xs tracking-[0.2em] text-[#8C4F50]">
              <span>BOARDING PASS · SOOR 2027</span><span>CLASS: FAMILY</span>
            </div>
            <p id="rsvp-soon" className="mt-5 rounded-xl bg-[#597D72]/15 px-4 py-3 text-sm text-[#2f4a42]" data-testid="rsvp-coming-soon-note">Online check-in opens soon. This boarding pass will accept RSVPs in the next phase.</p>
            <fieldset disabled className="mt-6 grid gap-5 sm:grid-cols-2">
              <F label="GUEST NAME"><input className={input} placeholder="Your full name" data-testid="rsvp-name-input" /></F>
              <F label="ATTENDING?"><select className={input} data-testid="rsvp-attendance-select"><option>Joyfully accepts</option><option>Regretfully declines</option></select></F>
              <F label="GUESTS"><input className={input} placeholder="Number attending" data-testid="rsvp-guests-input" /></F>
              <F label="DIETARY PREFERENCES"><input className={input} placeholder="Vegetarian, Jain, allergies…" data-testid="rsvp-diet-input" /></F>
              <F label="MESSAGE FOR THE COUPLE"><textarea rows={3} className={`${input} sm:col-span-2`} placeholder="A note for Rohan & Surabhi" data-testid="rsvp-message-input" /></F>
            </fieldset>
            <div className="mt-8"><FoilButton type="submit" disabled testid="rsvp-submit-button">Check-in opens soon</FoilButton></div>
          </form>
          <aside className="relative flex flex-col justify-between gap-6 border-t-2 border-dashed border-[#8C4F50]/30 bg-[#8C4F50] p-6 text-[#F6D6B5] md:border-l-2 md:border-t-0">
            <div>
              <p className="font-mono-p text-[10px] tracking-[0.25em]">PASSENGER</p><p className="font-serif-c text-2xl italic text-[#FFF8F0]">Our dear guest</p>
              <div className="mt-5 grid grid-cols-2 gap-3 font-mono-p text-xs">
                <div><p className="opacity-80">FLIGHT</p><p className="text-base font-bold text-[#FBE3A1]">SOOR 2027</p></div>
                <div><p className="opacity-80">SEAT</p><p className="text-base font-bold text-[#FBE3A1]">FOREVER</p></div>
                <div><p className="opacity-80">DATE</p><p className="text-base font-bold text-[#FBE3A1]">26 JAN</p></div>
                <div><p className="opacity-80">GATE</p><p className="text-base font-bold text-[#FBE3A1]">LKO</p></div>
              </div>
            </div>
            <div className="flex items-center gap-2"><span className="font-regal">SJC</span><span className="flex-1 border-t border-dashed border-[#F6D6B5]/50" /><Plane size={16} className="rotate-45" /><span className="flex-1 border-t border-dashed border-[#F6D6B5]/50" /><span className="font-regal">RJA</span></div>
            <div className="h-14 w-full bg-[repeating-linear-gradient(90deg,#F6D6B5_0_2px,transparent_2px_5px,#F6D6B5_5px_6px,transparent_6px_9px)] opacity-80" aria-hidden="true" />
            <p className="font-script text-3xl text-[#FBE3A1]">{COUPLE.short}</p>
          </aside>
        </motion.div>
      </div>
    </section>
  );
}
