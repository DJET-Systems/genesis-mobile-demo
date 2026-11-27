import React from 'react';
import { Sparkles, X } from 'lucide-react';

interface SparkleCelebrationProps {
  triggerKey: number;
  label: string;
  isVip: boolean;
  onDismiss: () => void;
}

const PARTICLES = [
  { tx: '-65px', ty: '-75px', color: '#E8C97A', delay: '0ms' },
  { tx: '70px', ty: '-68px', color: '#008080', delay: '30ms' },
  { tx: '-88px', ty: '-12px', color: '#F28C28', delay: '60ms' },
  { tx: '92px', ty: '-18px', color: '#C5A059', delay: '20ms' },
  { tx: '-45px', ty: '52px', color: '#00A79E', delay: '50ms' },
  { tx: '58px', ty: '48px', color: '#E8C97A', delay: '40ms' },
  { tx: '0px', ty: '-92px', color: '#F28C28', delay: '10ms' },
  { tx: '-25px', ty: '-80px', color: '#10B981', delay: '70ms' },
  { tx: '30px', ty: '-84px', color: '#C5A059', delay: '35ms' },
];

export const SparkleCelebration: React.FC<SparkleCelebrationProps> = ({
  triggerKey,
  label,
  isVip,
  onDismiss,
}) => {
  if (triggerKey === 0 || !label) return null;

  return (
    <div
      key={triggerKey}
      className="pointer-events-none absolute inset-x-0 top-20 z-50 flex flex-col items-center justify-center px-4"
    >
      <div className="relative flex items-center justify-center">
        {PARTICLES.map((p, idx) => (
          <span
            key={idx}
            style={
              {
                '--tx': p.tx,
                '--ty': p.ty,
                backgroundColor: p.color,
                animationDelay: p.delay,
              } as React.CSSProperties
            }
            className="animate-sparkle-particle absolute h-2.5 w-2.5 rounded-full shadow-lg"
          />
        ))}
        <div
          className={`pointer-events-auto flex items-center gap-2 rounded-full px-3.5 py-2 text-[11px] font-bold shadow-2xl backdrop-blur-xl transition-all ${
            isVip
              ? 'border border-[#E8C97A]/50 bg-[#0B161E]/95 text-[#E8C97A]'
              : 'border border-teal-300/40 bg-[#0A5C66]/95 text-white'
          }`}
        >
          <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#F28C28]" />
          <span className="line-clamp-1">{label}</span>
          <button
            type="button"
            onClick={onDismiss}
            aria-label="Dismiss notification"
            className="ms-1 rounded-full p-0.5 opacity-70 hover:bg-white/15 hover:opacity-100"
          >
            <X className="h-3 w-3" />
          </button>
        </div>
      </div>
    </div>
  );
};
