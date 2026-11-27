import React, { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Columns2,
  Crown,
  Globe,
  GraduationCap,
  Home,
  MapPin,
  MessageCircleQuestion,
  MessageSquare,
  Pill,
  Plane,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Siren,
  SlidersHorizontal,
  User,
} from 'lucide-react';
import { AiScenarioId, ClubTier, EcosystemViewMode, Lang } from '../types';

interface DesktopShowcaseHudProps {
  lang: Lang;
  tier: ClubTier;
  viewMode: EcosystemViewMode;
  onToggleLang: () => void;
  onSetTier: (tier: ClubTier) => void;
  onSetViewMode: (mode: EcosystemViewMode) => void;
  onOpenCommunityQa: () => void;
  onReplayIntro: () => void;
  onTriggerScenario: (scenario: AiScenarioId) => void;
}

const HUD_SCENARIOS: Array<{
  id: AiScenarioId;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  style: string;
}> = [
  { id: 'greeting', label: 'Welcome', icon: MessageSquare, style: 'border-sky-500/30 bg-sky-500/10 text-sky-200 hover:bg-sky-500/20' },
  { id: 'gps', label: 'Nearby Doctor', icon: MapPin, style: 'border-teal-500/30 bg-teal-500/10 text-teal-200 hover:bg-teal-500/20' },
  { id: 'tourism', label: 'Medical Travel', icon: Plane, style: 'border-[#C5A059]/30 bg-[#C5A059]/10 text-[#E8C97A] hover:bg-[#C5A059]/20' },
  { id: 'home_care', label: 'Home Nursing', icon: Home, style: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-200 hover:bg-emerald-500/20' },
  { id: 'rx_labs', label: 'Meds & Labs', icon: Pill, style: 'border-cyan-500/30 bg-cyan-500/10 text-cyan-200 hover:bg-cyan-500/20' },
  { id: 'vip_club', label: 'VIP Family', icon: Crown, style: 'border-[#E8C97A]/35 bg-[#C5A059]/15 text-[#F6DFA0] hover:bg-[#C5A059]/25' },
  { id: 'emergency', label: 'Urgent Care', icon: Siren, style: 'border-red-500/30 bg-red-500/10 text-red-300 hover:bg-red-500/20' },
  { id: 'pii', label: 'Safe Payment', icon: ShieldAlert, style: 'border-amber-500/30 bg-amber-500/10 text-amber-300 hover:bg-amber-500/20' },
];

export const DesktopShowcaseHud: React.FC<DesktopShowcaseHudProps> = ({
  lang,
  tier,
  viewMode,
  onToggleLang,
  onSetTier,
  onSetViewMode,
  onOpenCommunityQa,
  onReplayIntro,
  onTriggerScenario,
}) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="fixed bottom-3 right-3 z-50 hidden w-[312px] lg:block">
      <div className="overflow-hidden rounded-2xl border border-white/15 bg-[#091218]/95 text-slate-100 shadow-2xl backdrop-blur-xl">
        <div className="flex items-center justify-between gap-2 px-3 py-2">
          <button
            type="button"
            onClick={() => setExpanded((e) => !e)}
            className="flex items-center gap-2 text-[11px] font-bold text-slate-200 hover:text-white"
          >
            <SlidersHorizontal className="h-3.5 w-3.5 text-[#00A79E]" />
            <span>{lang === 'ar' ? 'التنقل السريع' : 'Quick Switcher'}</span>
            {expanded ? <ChevronDown className="h-3.5 w-3.5 opacity-70" /> : <ChevronUp className="h-3.5 w-3.5 opacity-70" />}
          </button>

          <div className="flex items-center gap-1 rounded-xl bg-black/40 p-0.5 text-[10px] font-extrabold">
            <button
              type="button"
              onClick={() => onSetTier('standard')}
              className={`flex items-center gap-1 rounded-lg px-2 py-1 transition ${
                tier === 'standard' ? 'bg-[#008080] text-white' : 'text-slate-400 hover:text-white'
              }`}
            >
              <User className="h-2.5 w-2.5" />
              <span>STD</span>
            </button>
            <button
              type="button"
              onClick={() => onSetTier('vip')}
              className={`flex items-center gap-1 rounded-lg px-2 py-1 transition ${
                tier === 'vip'
                  ? 'bg-gradient-to-r from-[#C5A059] to-[#E8C97A] text-[#081117]'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Crown className="h-2.5 w-2.5" />
              <span>VIP</span>
            </button>
          </div>
        </div>

        {expanded && (
          <div className="space-y-2.5 border-t border-white/10 p-3">
            <span className="block font-mono text-[9px] font-bold uppercase tracking-wider text-slate-400">
              {lang === 'ar' ? 'واجهات المنصة' : 'Platform Views'}
            </span>
            <div className="grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={() => onSetViewMode('side_by_side')}
                className={`flex items-center gap-1.5 rounded-xl border px-2 py-1.5 text-[10px] font-bold ${
                  viewMode === 'side_by_side'
                    ? 'border-[#00A79E] bg-[#008080]/30 text-white'
                    : 'border-white/10 bg-white/5 text-slate-300 hover:bg-white/10'
                }`}
              >
                <Columns2 className="h-3 w-3 text-[#00A79E]" />
                <span>Dual View</span>
              </button>
              <button
                type="button"
                onClick={onOpenCommunityQa}
                className="flex items-center gap-1.5 rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-2 py-1.5 text-[10px] font-bold text-emerald-300 hover:bg-emerald-500/20"
              >
                <MessageCircleQuestion className="h-3 w-3" />
                <span>Ask a Doctor</span>
              </button>
              <button
                type="button"
                onClick={() => onSetViewMode('admin')}
                className={`flex items-center gap-1.5 rounded-xl border px-2 py-1.5 text-[10px] font-bold ${
                  viewMode === 'admin'
                    ? 'border-[#FF5A1F] bg-[#FF5A1F]/25 text-white'
                    : 'border-white/10 bg-white/5 text-slate-300 hover:bg-white/10'
                }`}
              >
                <ShieldCheck className="h-3 w-3 text-[#FF5A1F]" />
                <span>Management</span>
              </button>
              <button
                type="button"
                onClick={() => onSetViewMode('gevu')}
                className={`flex items-center gap-1.5 rounded-xl border px-2 py-1.5 text-[10px] font-bold ${
                  viewMode === 'gevu'
                    ? 'border-[#C5A059] bg-[#C5A059]/25 text-[#FDE68A]'
                    : 'border-white/10 bg-white/5 text-slate-300 hover:bg-white/10'
                }`}
              >
                <GraduationCap className="h-3 w-3 text-[#E8C97A]" />
                <span>GEVU Academy</span>
              </button>
            </div>

            <span className="block font-mono text-[9px] font-bold uppercase tracking-wider text-slate-400">
              {lang === 'ar' ? 'مواضيع المساعد الذكي' : 'Care Assistant Topics'}
            </span>
            <div className="grid grid-cols-2 gap-1.5">
              {HUD_SCENARIOS.map((sc) => {
                const Icon = sc.icon;
                return (
                  <button
                    key={sc.id}
                    type="button"
                    onClick={() => onTriggerScenario(sc.id)}
                    className={`flex items-center gap-1.5 rounded-xl border px-2 py-1.5 text-start text-[10px] font-bold transition ${sc.style}`}
                  >
                    <Icon className="h-3 w-3 shrink-0" />
                    <span>{sc.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={onToggleLang}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/5 py-1.5 text-[10px] font-bold hover:bg-white/10"
              >
                <Globe className="h-3 w-3 text-[#00A79E]" />
                <span>{lang === 'en' ? 'العربية (RTL)' : 'English (LTR)'}</span>
              </button>
              <button
                type="button"
                onClick={onReplayIntro}
                className="flex items-center justify-center gap-1 rounded-xl border border-white/10 bg-white/5 px-2.5 py-1.5 text-[10px] font-bold hover:bg-white/10"
              >
                <RotateCcw className="h-3 w-3 text-[#F28C28]" />
                <span>Welcome</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
