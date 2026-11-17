import { COUPLE, IMG } from '@/data/wedding';

export const PassportCover = ({ compact = false }) => (
  <div className="passport-cover h-full w-full flex flex-col items-center justify-between text-center py-[9%] px-[8%]">
    <div className="cover-border" />
    <p className="font-regal gold-text tracking-[0.5em] text-[clamp(18px,4.6cqw,30px)] font-bold">SOOR</p>
    <div className="emblem-medallion w-[52%] aspect-square">
      <img src={IMG.logo} alt="SOOR emblem" className="h-full w-full rounded-full object-cover" draggable="false" />
    </div>
    <div className="space-y-1">
      <p className="font-regal gold-text tracking-[0.22em] text-[clamp(8px,3cqw,13px)]">PASSPORT TO CELEBRATION</p>
      <p className="font-script gold-text text-[clamp(20px,8cqw,40px)] leading-tight">{COUPLE.short}</p>
      {!compact && <p className="font-regal gold-text tracking-[0.25em] text-[clamp(8px,2.8cqw,12px)]">{COUPLE.date.toUpperCase()}</p>}
    </div>
  </div>
);

export const InsideCover = () => (
  <div className="endpaper h-full w-full flex flex-col items-center justify-center text-center p-[10%] gap-3">
    <div className="emblem-medallion w-[42%] aspect-square opacity-95"><img src={IMG.logo} alt="" className="h-full w-full rounded-full object-cover" /></div>
    <p className="font-serif-c italic text-[#5a2f33] text-[clamp(10px,4cqw,16px)] leading-snug">This passport grants its holder passage through the story of {COUPLE.short}.</p>
    <p className="font-deva text-[#8C4F50] text-[clamp(14px,6cqw,24px)]">सुर</p>
  </div>
);

const Field = ({ k, v }) => (
  <div>
    <p className="font-mono-p uppercase tracking-wider text-[#8C4F50] text-[clamp(6px,2.4cqw,10px)]">{k}</p>
    <p className="font-mono-p font-bold text-[#3B1F2B] text-[clamp(7px,2.9cqw,12px)] leading-tight">{v}</p>
  </div>
);

export const IdentityPage = () => (
  <div className="passport-page h-full w-full p-[7%] flex flex-col" data-testid="passport-identity-page">
    <div className="flex items-center justify-between border-b border-[#8C4F50]/30 pb-[3%]">
      <p className="font-regal text-[#8C4F50] tracking-[0.2em] text-[clamp(7px,2.8cqw,11px)]">SOOR · सुर</p>
      <p className="font-mono-p text-[#8C4F50] text-[clamp(6px,2.4cqw,10px)]">No. SR-260127</p>
    </div>
    <div className="mt-[5%] flex gap-[5%]">
      <div className="w-[42%] aspect-[3/4] rounded-[45%_45%_8px_8px] overflow-hidden border-2 border-[#D9A34B] shadow-inner bg-[#F6D6B5] shrink-0">
        <img src={IMG.coupleRef} alt="Rohan and Surabhi caricature" className="h-full w-full object-cover object-top" draggable="false" />
      </div>
      <div className="flex flex-col gap-[6%] min-w-0">
        <Field k="Holders" v="Rohan Shah" />
        <Field k="&" v="Surabhi Mishra" />
        <Field k="Celebration" v="26 JAN 2027" />
        <Field k="Destination" v="Forever" />
      </div>
    </div>
    <p className="mt-auto font-serif-c italic text-[#5a2f33] text-[clamp(9px,3.6cqw,15px)] leading-snug">“Two cities. One meeting. A thousand memories. One melody.”</p>
    <p className="mt-[4%] font-mono-p text-[#8C4F50]/70 text-[clamp(5px,2.1cqw,9px)] tracking-tight break-all">P&lt;SOOR&lt;&lt;ROHAN&lt;&lt;SURABHI&lt;&lt;&lt;&lt;26012027&lt;&lt;&lt;FOREVER</p>
  </div>
);
