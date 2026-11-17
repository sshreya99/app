const Face = ({ w, h, t, className = '', children }) => (
  <div className={`absolute left-1/2 top-1/2 ${className}`} style={{ width: w, height: h, marginLeft: -w / 2, marginTop: -h / 2, transform: t }}>
    {children}
  </div>
);

const Box = ({ W, H, D, front, top, bottom, frontClass = 'leather', topClass = 'leather' }) => (
  <>
    <Face w={W} h={H} t={`translateZ(${D / 2}px)`} className={`${frontClass} stitch`}>{front}</Face>
    <Face w={W} h={H} t={`rotateY(180deg) translateZ(${D / 2}px)`} className="leather-dark" />
    <Face w={D} h={H} t={`rotateY(90deg) translateZ(${W / 2}px)`} className="leather-side" />
    <Face w={D} h={H} t={`rotateY(-90deg) translateZ(${W / 2}px)`} className="leather-side" />
    <Face w={W} h={D} t={`rotateX(90deg) translateZ(${H / 2}px)`} className={topClass}>{top}</Face>
    <Face w={W} h={D} t={`rotateX(-90deg) translateZ(${H / 2}px)`} className="leather-dark">{bottom}</Face>
  </>
);

const Buckle = ({ open, jiggle, testid }) => (
  <div className={`buckle ${jiggle ? 'buckle-jiggle' : ''}`} data-testid={testid}>
    <div className="buckle-plate" />
    <div className="buckle-hasp" style={{ transform: open ? 'rotateX(-115deg) translateY(-2px)' : 'rotateX(0deg)' }} />
  </div>
);

const Sticker = ({ children, className }) => <div className={`sticker ${className}`}>{children}</div>;

// CSS-3D vintage trunk: real box faces, hinge at lid's back edge, interior lining that glows when opened.
export const Suitcase = ({ W, buckles = [false, false], lidOpen = false, jiggle = false }) => {
  const H = W * 0.64; const D = W * 0.34; const lidH = H * 0.3; const bodyH = H - lidH;
  return (
    <div className="relative" style={{ width: W, height: H, perspective: 1500 }} data-testid="suitcase">
      <div className="relative h-full w-full" style={{ transformStyle: 'preserve-3d', transform: 'rotateX(-16deg) rotateY(-14deg)' }}>
        <div className="absolute left-0" style={{ top: lidH, width: W, height: bodyH, transformStyle: 'preserve-3d' }}>
          <Box
            W={W} H={bodyH} D={D}
            topClass="interior"
            top={<div className={`interior-glow ${lidOpen ? 'on' : ''}`} />}
            front={(
              <div className="relative h-full w-full">
                <div className="strap" style={{ left: '18%' }} /><div className="strap" style={{ right: '18%' }} />
                <div className="absolute left-1/2 top-[38%] -translate-x-1/2 -translate-y-1/2 monogram-plate">
                  <span className="font-regal text-[0.9em] tracking-[0.3em]">SOOR</span>
                  <span className="font-deva text-[0.7em] leading-none">सुर</span>
                </div>
                <Sticker className="left-[4%] bottom-[10%] rotate-[-10deg] bg-[#597D72]">LUCKNOW</Sticker>
                <Sticker className="right-[5%] bottom-[14%] rotate-[8deg] bg-[#D9A34B] text-[#5a2f33] rounded-full !px-2">BDQ</Sticker>
                <Sticker className="left-[30%] bottom-[6%] rotate-[4deg] bg-[#F6D6B5] text-[#8C4F50]">SAN JOSE · CA</Sticker>
                <div className="corner tl" /><div className="corner tr" /><div className="corner bl" /><div className="corner br" />
                <div className="absolute left-0 right-0 top-[8%] flex justify-between px-[16%]" style={{ transformStyle: 'preserve-3d' }}>
                  <Buckle open={buckles[0]} jiggle={jiggle} testid="suitcase-buckle-left" />
                  <Buckle open={buckles[1]} jiggle={jiggle} testid="suitcase-buckle-right" />
                </div>
              </div>
            )}
          />
        </div>
        <div
          className="absolute left-0 top-0"
          style={{ width: W, height: lidH, transformStyle: 'preserve-3d', transformOrigin: `50% 100% ${-D / 2}px`, transform: `rotateX(${lidOpen ? 112 : 0}deg)`, transition: 'transform 1.4s cubic-bezier(.3,1.35,.45,1)' }}
          data-testid="suitcase-lid"
        >
          <Box
            W={W} H={lidH} D={D}
            front={<div className="relative h-full w-full"><div className="strap" style={{ left: '18%' }} /><div className="strap" style={{ right: '18%' }} /><div className="handle" /></div>}
            top={<div className="flex h-full w-full items-center justify-center"><span className="font-regal gold-text text-[1.4em] tracking-[0.4em]">SOOR</span></div>}
            bottom={<div className="lining h-full w-full" />}
          />
        </div>
      </div>
    </div>
  );
};
