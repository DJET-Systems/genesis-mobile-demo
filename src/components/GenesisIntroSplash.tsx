import React, { useEffect, useState } from 'react';
import { GenesisSpiralLogo } from './GenesisSpiralLogo';

interface GenesisIntroSplashProps {
  visible: boolean;
  onFinish: () => void;
}

export const GenesisIntroSplash: React.FC<GenesisIntroSplashProps> = ({ visible, onFinish }) => {
  const [exiting, setExiting] = useState(false);
  const [progressActive, setProgressActive] = useState(false);

  useEffect(() => {
    if (!visible) {
      setExiting(false);
      setProgressActive(false);
      return;
    }
    const raf = requestAnimationFrame(() => setProgressActive(true));
    const exitTimer = setTimeout(() => setExiting(true), 3900);
    const doneTimer = setTimeout(() => onFinish(), 4500);
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
    };
  }, [visible, onFinish]);

  if (!visible) return null;

  const handleSkip = () => {
    setExiting(true);
    setTimeout(onFinish, 350);
  };

  return (
    <div
      onClick={handleSkip}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') handleSkip();
      }}
      className={`fixed inset-0 z-[100] flex cursor-pointer flex-col items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_center,_rgba(0,128,128,0.22),_#060D12_68%)] px-6 transition-all duration-500 ${
        exiting ? 'pointer-events-none scale-105 opacity-0' : 'scale-100 opacity-100'
      }`}
    >
      <div className="mb-10 flex items-center gap-6 rounded-3xl border border-white/15 bg-white/[0.05] px-8 py-5 shadow-2xl backdrop-blur-xl">
        <img
          src="./assets/djet/djet-horizontal-bone.svg"
          alt="DJET Systems"
          className="h-11 w-auto object-contain sm:h-14"
        />

        <span className="h-8 w-px bg-white/20" />
        <span className="font-mono text-xl font-bold text-[#F28C28]">×</span>
        <span className="h-8 w-px bg-white/20" />

        <div className="rounded-2xl bg-white px-5 py-2.5 shadow-md">
          <img
            src="./assets/brand/6761bbf476b88.webp"
            alt="Genesis Healthcare and Medical Tourism"
            className="h-11 w-auto object-contain sm:h-14"
          />
        </div>
      </div>

      <div className="relative flex h-56 w-56 items-center justify-center sm:h-64 sm:w-64">
        <div className="absolute inset-0 animate-[spin_9s_linear_infinite] rounded-full border-2 border-dashed border-[#00A79E]/40" />
        <div className="relative flex h-44 w-44 items-center justify-center rounded-full bg-white p-6 shadow-[0_0_70px_rgba(0,167,158,0.38)] sm:h-48 sm:w-48">
          <GenesisSpiralLogo className="h-full w-full" spinning />
        </div>
      </div>

      <p className="mt-9 text-center text-base font-extrabold tracking-[0.22em] text-slate-200 uppercase sm:text-lg">
        Your Health, Connected • صحتك ورعايتك.. في مكان واحد
      </p>

      <div className="mt-5 h-1.5 w-64 overflow-hidden rounded-full bg-white/10 sm:w-72">
        <div
          className="h-full rounded-full bg-gradient-to-r from-[#008080] via-[#00A79E] to-[#F28C28]"
          style={{
            width: progressActive ? '100%' : '8%',
            transition: 'width 3800ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        />
      </div>

      <span className="mt-3 font-mono text-xs text-slate-400 sm:text-sm">
        Tap anywhere to continue • اضغط للمتابعة
      </span>
    </div>
  );
};
