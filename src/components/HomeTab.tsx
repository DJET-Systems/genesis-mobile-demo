import React, { useState } from 'react';
import {
  Activity,
  ArrowUpRight,
  Bot,
  CalendarCheck,
  CheckCircle2,
  Flame,
  Gift,
  MapPin,
  Megaphone,
  MessageCircleQuestion,
  Pill,
  Plane,
  Sparkles,
  Star,
  Stethoscope,
  Trophy,
  Video,
} from 'lucide-react';
import { SPECIALISTS } from '../data/mockData';
import {
  ActiveAppointment,
  AppLiveBannerConfig,
  ClubTier,
  Lang,
  PatientHubKey,
  PatientHubVisibility,
  Specialist,
  SubViewId,
  TabId,
} from '../types';
import { DigitalClubCard } from './DigitalClubCard';

interface HomeTabProps {
  lang: Lang;
  tier: ClubTier;
  savingsEgp: number;
  healthPoints: number;
  appointments: ActiveAppointment[];
  communityAnsweredCount: number;
  specialists?: Specialist[];
  liveBanner?: AppLiveBannerConfig;
  hubVisibility?: PatientHubVisibility;
  onNavigate: (tab: TabId) => void;
  onOpenSubView: (view: SubViewId) => void;
  onOpenAiScenario: (scenario: 'gps' | 'tourism' | 'emergency' | 'pii') => void;
  onSelectDoctor: (doc: Specialist) => void;
  onOpenRewards: () => void;
  onCelebrate: (msg: string, xp?: number) => void;
}

export const HomeTab: React.FC<HomeTabProps> = ({
  lang,
  tier,
  savingsEgp,
  healthPoints,
  appointments,
  communityAnsweredCount,
  specialists = SPECIALISTS,
  liveBanner,
  hubVisibility,
  onNavigate,
  onOpenSubView,
  onOpenAiScenario,
  onSelectDoctor,
  onOpenRewards,
  onCelebrate,
}) => {
  const [dossierProgress, setDossierProgress] = useState(94);
  const [claimedBonus, setClaimedBonus] = useState(false);

  const isVip = tier === 'vip';
  const cardSurface = isVip
    ? 'bg-[#0F1E27]/90 border-[#C5A059]/25 text-slate-100'
    : 'bg-white border-teal-900/10 text-slate-900 shadow-sm';

  const mutedText = isVip ? 'text-slate-400' : 'text-slate-500';
  const level = Math.floor(healthPoints / 500) + 1;
  const xpPct = Math.min(100, Math.round(((healthPoints % 500) / 500) * 100));

  const allPathways: Array<{
    id: PatientHubKey;
    icon: React.ComponentType<{ className?: string }>;
    title: { en: string; ar: string };
    sub: { en: string; ar: string };
    accent: string;
    onClick: () => void;
  }> = [
    {
      id: 'ai',
      icon: Bot,
      title: { en: 'Ask Genesis AI', ar: 'اسأل مساعد جينيسيس' },
      sub: { en: '24/7 Care Guidance & Instant Booking', ar: 'يدلّك ع الدكتور والمكان المناسب ليك' },
      accent: 'from-[#008080] to-[#0A5C66]',
      onClick: () => onOpenAiScenario('gps'),
    },
    {
      id: 'clinics',
      icon: Stethoscope,
      title: { en: 'Book GPN Clinics', ar: 'احجز دكتورك' },
      sub: { en: '4,872+ Verified Doctors', ar: 'أكتر من ٤,٨٧٢ دكتور معتمد' },
      accent: 'from-[#0F766E] to-[#115E59]',
      onClick: () => onOpenSubView('clinic_booking'),
    },
    {
      id: 'tourism',
      icon: Plane,
      title: { en: 'Medical Tourism', ar: 'السياحة العلاجية' },
      sub: { en: 'Cairo VIP Concierge', ar: 'رحلة علاج وإقامة VIP في القاهرة' },
      accent: 'from-[#C5A059] to-[#9A742E]',
      onClick: () => onNavigate('tourism'),
    },
    {
      id: 'video',
      icon: Video,
      title: { en: 'Video Consult', ar: 'كشف فيديو أونلاين' },
      sub: { en: 'On-Call Doctor < 60s', ar: 'دكتور يرد عليك في أقل من دقيقة' },
      accent: 'from-[#F28C28] to-[#D46D0B]',
      onClick: () => onOpenSubView('video_consult'),
    },
    {
      id: 'homecare',
      icon: Activity,
      title: { en: 'Home Care', ar: 'تمريض ودكتور لبيتك' },
      sub: { en: 'Live GPS Nurse Radar', ar: 'تابع الممرضة لحظة بلحظة ع الخريطة' },
      accent: 'from-[#0E7490] to-[#155E75]',
      onClick: () => onOpenSubView('home_care'),
    },
    {
      id: 'rx',
      icon: Pill,
      title: { en: 'Pharmacy & Labs', ar: 'الصيدلية والمعامل' },
      sub: { en: 'AI Rx Scanner • 25m', ar: 'صوّر الروشتة وتوصلك في ٢٥ دقيقة' },
      accent: 'from-[#1E3A5F] to-[#0F243D]',
      onClick: () => onOpenSubView('pharmacy_labs'),
    },
  ];

  const pathways = allPathways.filter((p) => !hubVisibility || hubVisibility[p.id]);

  const handleBannerAction = () => {
    if (!liveBanner) return;
    if (liveBanner.target === 'club' || liveBanner.target === 'tourism') {
      onNavigate(liveBanner.target);
    } else {
      onOpenSubView(liveBanner.target);
    }
  };

  const handleClaimStreak = () => {
    if (claimedBonus) return;
    setClaimedBonus(true);
    setDossierProgress(100);
    onCelebrate(
      lang === 'ar'
        ? 'مبروك +٥٠٠ نقطة! ملفك الطبي جاهز ١٠٠٪'
        : '+500 VIP Points! Care Readiness 100%',
      500
    );
  };

  const nextApt = appointments.find((a) => a.status === 'confirmed');

  return (
    <div className="space-y-3.5 pb-6">
      <DigitalClubCard
        tier={tier}
        lang={lang}
        savingsEgp={savingsEgp}
        healthPoints={healthPoints}
        onUpgradePrompt={() => onNavigate('club')}
        onCelebrate={(m) => onCelebrate(m, 40)}
      />

      {/* Seasonal Campaign Banner */}
      {liveBanner?.enabled && (
        <button
          type="button"
          onClick={handleBannerAction}
          className={`flex w-full items-center justify-between gap-2.5 rounded-2xl border p-2.5 text-start transition active:scale-[0.99] ${
            isVip
              ? 'border-[#F28C28]/45 bg-gradient-to-r from-[#24160B] via-[#1B1712] to-[#13222A] text-white'
              : 'border-[#F28C28]/35 bg-gradient-to-r from-[#FFF6ED] to-[#ECF8F8] text-slate-900 shadow-sm'
          }`}
        >
          <div className="flex min-w-0 items-center gap-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-[#F28C28] text-white shadow">
              <Megaphone className="h-4 w-4" />
            </div>
            <div className="min-w-0">
              <p className="font-mono text-[8.5px] font-extrabold uppercase tracking-wider text-[#F28C28]">
                {liveBanner.badge[lang]}
              </p>
              <p className="truncate text-[11px] font-extrabold">{liveBanner.title[lang]}</p>
            </div>
          </div>
          <span className="shrink-0 rounded-xl bg-[#0A5C66] px-2.5 py-1 text-[9.5px] font-extrabold text-white">
            {liveBanner.ctaLabel[lang]}
          </span>
        </button>
      )}

      <button
        type="button"
        onClick={onOpenRewards}
        className={`flex w-full items-center justify-between rounded-2xl border p-3 text-start transition active:scale-[0.99] ${
          isVip
            ? 'border-[#C5A059]/40 bg-gradient-to-r from-[#14222B] to-[#1D2D38] text-white'
            : 'border-amber-500/25 bg-gradient-to-r from-amber-50 to-teal-50 text-slate-900'
        }`}
      >
        <div className="flex min-w-0 flex-1 items-center gap-2.5">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#F28C28] to-[#C5A059] text-white shadow">
            <Trophy className="h-4 w-4" />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center justify-between text-[11px] font-extrabold">
              <span className="inline-flex items-center gap-1">
                <span>{lang === 'ar' ? `المستوى ${level} • مواظب ٧ أيام ورا بعض` : `LVL ${level} Guardian • 7-Day Streak`}</span>
                <Flame className="h-3.5 w-3.5 text-[#F28C28]" />
              </span>
              <span className="font-mono text-[10px] text-[#F28C28]">{healthPoints} XP</span>
            </div>
            <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-current/15">
              <div
                style={{ width: `${xpPct}%` }}
                className="h-full rounded-full bg-gradient-to-r from-[#008080] via-[#F28C28] to-[#E8C97A]"
              />
            </div>
          </div>
        </div>

        <div className="ms-2.5 flex shrink-0 items-center gap-1 rounded-xl bg-[#F28C28]/15 px-2 py-1.5 text-[10px] font-extrabold text-[#F28C28]">
          <Gift className="h-3.5 w-3.5" />
          <span>{lang === 'ar' ? 'هداياك' : 'Quests'}</span>
        </div>
      </button>

      <div
        onClick={handleClaimStreak}
        className={`group relative flex cursor-pointer items-center justify-between overflow-hidden rounded-2xl border p-3 transition-all active:scale-[0.99] ${cardSurface}`}
      >
        <div className="flex items-center gap-3">
          <div className="relative flex h-11 w-11 items-center justify-center">
            <svg className="h-11 w-11 -rotate-90" viewBox="0 0 44 44">
              <circle
                cx="22"
                cy="22"
                r="18"
                fill="none"
                stroke={isVip ? '#1E323D' : '#E2EFEF'}
                strokeWidth="4"
              />
              <circle
                cx="22"
                cy="22"
                r="18"
                fill="none"
                stroke={claimedBonus ? '#10B981' : isVip ? '#E8C97A' : '#F28C28'}
                strokeWidth="4"
                strokeLinecap="round"
                strokeDasharray={113}
                strokeDashoffset={113 - (113 * dossierProgress) / 100}
                className="transition-all duration-700"
              />
            </svg>
            <span className="font-mono text-[10px] font-extrabold">{dossierProgress}%</span>
          </div>

          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-xs font-bold">
                {lang === 'ar' ? 'جاهزية ملفك الطبي' : 'Care Readiness Streak'}
              </span>
              {!claimedBonus && (
                <span className="rounded-full bg-[#F28C28]/15 px-1.5 py-0.5 text-[9px] font-extrabold text-[#F28C28]">
                  +500 XP
                </span>
              )}
            </div>
            <p className={`mt-0.5 text-[10px] ${mutedText}`}>
              {claimedBonus
                ? lang === 'ar'
                  ? 'خلاص اتفتحلك الدخول السريع في فرع الشروق'
                  : 'Fast-Track Priority Lounge Reward Unlocked'
                : lang === 'ar'
                ? 'دوس هنا كمّل الموافقة وخد +٥٠٠ نقطة فوراً'
                : 'Tap to finalize pre-visit consent & unlock +500 XP'}
            </p>
          </div>
        </div>

        <div
          className={`flex h-8 w-8 items-center justify-center rounded-xl ${
            claimedBonus
              ? 'bg-emerald-500/20 text-emerald-500'
              : isVip
              ? 'bg-[#C5A059]/20 text-[#E8C97A]'
              : 'bg-[#008080]/10 text-[#0A5C66]'
          }`}
        >
          {claimedBonus ? <CheckCircle2 className="h-4 w-4" /> : <Sparkles className="h-4 w-4" />}
        </div>
      </div>

      <button
        type="button"
        onClick={() => (nextApt ? onNavigate('vault') : onNavigate('tourism'))}
        className={`flex w-full items-center justify-between rounded-2xl border p-3 text-start transition-all active:scale-[0.99] ${
          isVip
            ? 'border-[#C5A059]/35 bg-gradient-to-r from-[#132530] to-[#1A2D38] text-white'
            : 'border-teal-700/15 bg-gradient-to-r from-[#EBF4F4] to-[#F7FBFB] text-[#0A5C66]'
        }`}
      >
        <div className="flex items-center gap-3">
          <div className="relative flex h-9 w-9 items-center justify-center rounded-xl bg-[#F28C28] text-white shadow-md shadow-[#F28C28]/30">
            <span className="animate-pulse-ring absolute inset-0 rounded-xl bg-[#F28C28]" />
            <CalendarCheck className="relative h-4 w-4" />
          </div>
          <div>
            <p className="text-[10px] font-bold uppercase tracking-wider text-[#F28C28]">
              {nextApt
                ? lang === 'ar'
                  ? `معادك متأكد • ${nextApt.id}`
                  : `CONFIRMED VISIT • ${nextApt.id}`
                : lang === 'ar'
                ? 'رحلتك شغالة دلوقتي • خطوة ٢ من ٥'
                : 'LIVE JOURNEY • STEP 2 OF 5'}
            </p>
            <p className="text-xs font-bold">
              {nextApt
                ? `${nextApt.doctor.name[lang]} • ${nextApt.slotLabel}`
                : lang === 'ar'
                ? 'استقبال المطار + كشف د. معتز بكرة ١١:٣٠ ص'
                : 'Airport VIP Pickup + Dr. Moataz Consult • Tomorrow 11:30 AM'}
            </p>
          </div>
        </div>
        <ArrowUpRight className="h-4 w-4 shrink-0 opacity-75" />
      </button>

      {/* Trusted Medical Community: Ask a Doctor Banner */}
      {(!hubVisibility || hubVisibility.community_qa) && (
        <button
          type="button"
          onClick={() => onOpenSubView('community_qa')}
          className={`flex w-full items-center justify-between rounded-2xl border p-3 text-start transition-all active:scale-[0.99] ${
            isVip
              ? 'border-emerald-500/35 bg-gradient-to-r from-[#0C2428] to-[#132E33] text-white'
              : 'border-emerald-600/25 bg-gradient-to-r from-emerald-50 to-teal-50 text-slate-900'
          }`}
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-600 to-[#008080] text-white shadow-md">
              <MessageCircleQuestion className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <span className="text-[11.5px] font-extrabold">
                  {lang === 'ar' ? 'اسأل دكتور موثوق • مجتمع جينيسيس' : 'Ask a Trusted Doctor • Community'}
                </span>
                <span className="rounded-full bg-emerald-500/20 px-1.5 py-0.5 text-[8.5px] font-extrabold text-emerald-500">
                  {communityAnsweredCount} {lang === 'ar' ? 'رد' : 'Live'}
                </span>
              </div>
              <p className={`mt-0.5 text-[10px] ${mutedText}`}>
                {lang === 'ar'
                  ? 'اسأل بسرّية تامة واستقبل إجابات أطباء معتمدين مع حجز عيادتهم'
                  : 'Verified Syndicate answers + 1-tap clinic booking'}
              </p>
            </div>
          </div>
          <ArrowUpRight className="h-4 w-4 shrink-0 text-emerald-500" />
        </button>
      )}

      <div>
        <div className="mb-2 flex items-center justify-between">
          <h3 className={`text-[11px] font-extrabold uppercase tracking-wider ${mutedText}`}>
            {lang === 'ar' ? 'محتاج إيه النهارده؟' : 'Need-First Care Pathways'}
          </h3>
          <span className="text-[10px] font-semibold text-[#008080]">
            {lang === 'ar' ? 'كل الخدمات' : 'All Care Services'}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2">
          {pathways.map((item, idx) => {
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={item.onClick}
                className={`group flex items-center gap-2.5 rounded-2xl border p-2.5 text-start transition-all hover:-translate-y-0.5 active:scale-[0.98] ${
                  idx === 0 ? 'col-span-2' : ''
                } ${cardSurface}`}
              >
                <div
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${item.accent} text-white shadow-md`}
                >
                  <Icon className="h-4 w-4" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-1">
                    <p className="truncate text-[11px] font-extrabold">{item.title[lang]}</p>
                    {idx === 0 && (
                      <span className="rounded-full bg-[#F28C28]/15 px-2 py-0.5 text-[9px] font-bold text-[#F28C28]">
                        {lang === 'ar' ? 'رد فوري' : 'Instant AI'}
                      </span>
                    )}
                  </div>
                  <p className={`truncate text-[9px] ${mutedText}`}>{item.sub[lang]}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between">
          <h3 className={`text-[11px] font-extrabold uppercase tracking-wider ${mutedText}`}>
            {lang === 'ar' ? 'أشهر الدكاترة المعتمدين حواليك' : 'Verified GPN Elite Specialists'}
          </h3>
          <button
            type="button"
            onClick={() => onOpenSubView('clinic_booking')}
            className="text-[11px] font-bold text-[#F28C28]"
          >
            {lang === 'ar' ? 'شوف الكل ←' : 'Explore All →'}
          </button>
        </div>

        <div className="no-scrollbar flex gap-3 overflow-x-auto pb-1">
          {specialists.map((doc) => {
            const payable = isVip ? Math.round(doc.feeEgp * (1 - doc.vipDiscountPct / 100)) : doc.feeEgp;
            return (
              <div
                key={doc.id}
                onClick={() => onSelectDoctor(doc)}
                className={`w-[242px] shrink-0 cursor-pointer overflow-hidden rounded-2xl border transition-all hover:-translate-y-0.5 active:scale-[0.98] ${cardSurface}`}
              >
                <div className="relative h-16 w-full">
                  <img src={doc.clinicPhotoUrl} alt="" className="h-full w-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent" />
                  <span className="absolute right-2 top-2 inline-flex items-center gap-1 rounded-full bg-black/60 px-2 py-0.5 text-[9px] font-extrabold text-amber-400 backdrop-blur-sm">
                    <Star className="h-2.5 w-2.5 fill-amber-400" />
                    {doc.rating.toFixed(1)} ({doc.reviews})
                  </span>
                </div>

                <div className="p-3">
                  <div className="flex items-center gap-2.5">
                    <img
                      src={doc.avatarUrl}
                      alt={doc.name[lang]}
                      className="h-11 w-11 shrink-0 rounded-2xl border border-[#008080]/25 object-cover shadow-sm"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-extrabold leading-tight">{doc.name[lang]}</p>
                      <p className="mt-0.5 truncate text-[10px] font-semibold text-[#008080]">{doc.specialty[lang]}</p>
                    </div>
                  </div>

                  <p className={`mt-2 flex items-center gap-1 truncate text-[10px] ${mutedText}`}>
                    <MapPin className="h-3 w-3 shrink-0 text-[#F28C28]" />
                    <span>{doc.facility[lang]}</span>
                  </p>

                  <div className="mt-2.5 flex items-center justify-between border-t border-current/10 pt-2">
                    <div>
                      {isVip && <span className="text-[10px] line-through opacity-50">{doc.feeEgp}</span>}{' '}
                      <span className="font-mono text-xs font-extrabold text-[#008080]">
                        {payable} {lang === 'ar' ? 'ج.م' : 'EGP'}
                      </span>
                    </div>
                    <span className="rounded-xl bg-[#F28C28] px-2.5 py-1 text-[9px] font-extrabold text-white shadow-sm">
                      {doc.nextSlot[lang]}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
