import React from 'react';
import {
  Columns2,
  ExternalLink,
  Globe,
  GraduationCap,
  ShieldCheck,
  Smartphone,
  Stethoscope,
  Zap,
} from 'lucide-react';
import { EcosystemViewMode, Lang } from '../types';

interface EcosystemTopBarProps {
  viewMode: EcosystemViewMode;
  lang: Lang;
  syncEventLabel: string;
  onSelectMode: (mode: EcosystemViewMode) => void;
  onToggleLang: () => void;
}

export const EcosystemTopBar: React.FC<EcosystemTopBarProps> = ({
  viewMode,
  lang,
  syncEventLabel,
  onSelectMode,
  onToggleLang,
}) => {
  const modes: Array<{
    id: EcosystemViewMode;
    icon: React.ComponentType<{ className?: string }>;
    en: string;
    ar: string;
  }> = [
    { id: 'side_by_side', icon: Columns2, en: 'Dual View', ar: 'عرض التطبيقين' },
    { id: 'patient', icon: Smartphone, en: 'Genesis Patient', ar: 'تطبيق المريض' },
    { id: 'doctor', icon: Stethoscope, en: 'Genesis Doctor', ar: 'تطبيق الطبيب' },
    { id: 'admin', icon: ShieldCheck, en: 'Management', ar: 'لوحة الإدارة' },
    { id: 'gevu', icon: GraduationCap, en: 'GEVU Academy', ar: 'أكاديمية GEVU' },
  ];

  const isAdmin = viewMode === 'admin';

  const handleOpenGevuStandalone = () => {
    const url = new URL(window.location.href);
    url.searchParams.set('app', 'gevu');
    window.open(url.toString(), '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="pointer-events-none fixed inset-x-0 top-1.5 z-50 flex justify-center px-3">
      <div
        className={`pointer-events-auto flex max-w-full flex-wrap items-center justify-center gap-1 rounded-2xl border px-2 py-1 backdrop-blur-xl transition-colors ${
          isAdmin
            ? 'border-[#D9D7D0] bg-white/95 text-[#0A0A0A] shadow-[0_2px_10px_rgba(10,10,10,0.06)]'
            : 'border-white/15 bg-[#071117]/95 text-slate-100 shadow-2xl'
        }`}
      >
        <div className="hidden items-center gap-1.5 pe-1.5 ps-1 sm:flex">
          <img
            src={isAdmin ? './assets/djet/djet-horizontal-ink.svg' : './assets/djet/djet-horizontal-bone.svg'}
            alt="DJET Systems"
            className="h-3.5 w-auto opacity-95"
          />
          <span className={`h-3.5 w-px ${isAdmin ? 'bg-[#D9D7D0]' : 'bg-white/15'}`} />
        </div>

        <div className="flex flex-wrap items-center gap-1">
          {modes.map((m) => {
            const Icon = m.icon;
            const active = viewMode === m.id;
            return (
              <button
                key={m.id}
                type="button"
                onClick={() => onSelectMode(m.id)}
                className={`flex items-center gap-1.5 rounded-xl px-2.5 py-1 text-[10.5px] font-bold transition ${
                  active
                    ? isAdmin
                      ? 'bg-[#141413] text-[#F2F0EA] shadow-sm'
                      : m.id === 'gevu'
                      ? 'bg-gradient-to-r from-[#C5A059] to-[#E8C97A] text-[#081117] shadow'
                      : 'bg-[#008080] text-white shadow'
                    : isAdmin
                    ? 'text-[#3A3A38] hover:bg-[#F2F0EA] hover:text-[#0A0A0A]'
                    : 'text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon className="h-3.5 w-3.5" />
                <span>{m[lang]}</span>
              </button>
            );
          })}
        </div>

        <span className={`hidden h-3.5 w-px md:inline-block ${isAdmin ? 'bg-[#D9D7D0]' : 'bg-white/15'}`} />

        <div className="hidden items-center gap-1.5 md:flex">
          {syncEventLabel && (
            <span
              className={`inline-flex max-w-[190px] items-center gap-1 truncate rounded-lg border px-2 py-1 font-mono text-[9.5px] font-bold ${
                isAdmin
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                  : 'border-emerald-400/30 bg-emerald-500/15 text-emerald-300'
              }`}
            >
              <Zap className="h-3 w-3 shrink-0" />
              <span className="truncate">{syncEventLabel}</span>
            </span>
          )}
          <button
            type="button"
            onClick={handleOpenGevuStandalone}
            title="Open GEVU Virtual University in a new tab"
            className={`flex items-center gap-1 rounded-xl border px-2 py-1 text-[10px] font-bold transition ${
              isAdmin
                ? 'border-[#D9D7D0] bg-[#F8F7F4] text-[#141413] hover:border-[#8C8B86] hover:bg-[#F2F0EA]'
                : 'border-[#C5A059]/35 bg-[#C5A059]/10 text-[#E8C97A] hover:bg-[#C5A059]/20'
            }`}
          >
            <span>{lang === 'ar' ? 'بوابة GEVU' : 'GEVU Portal'}</span>
            <ExternalLink className="h-3 w-3" />
          </button>
          <button
            type="button"
            onClick={onToggleLang}
            className={`flex items-center gap-1 rounded-xl border px-2 py-1 text-[10px] font-bold transition ${
              isAdmin
                ? 'border-[#D9D7D0] bg-[#F8F7F4] text-[#141413] hover:border-[#8C8B86] hover:bg-[#F2F0EA]'
                : 'border-white/15 bg-white/5 text-slate-100 hover:bg-white/10'
            }`}
          >
            <Globe className={`h-3 w-3 ${isAdmin ? 'text-[#0A5C66]' : 'text-[#F28C28]'}`} />
            <span>{lang === 'en' ? 'عربي' : 'EN'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};
