import React, { useEffect, useState } from 'react';
import {
  ArrowLeftRight,
  CalendarCheck,
  MessageCircleQuestion,
  Pill,
  QrCode,
  Smartphone,
  Stethoscope,
  Zap,
} from 'lucide-react';
import { ClubTier, Lang } from '../types';

interface TitaniumPhoneFrameProps {
  tier?: ClubTier;
  accent?: 'patient' | 'doctor';
  label?: string;
  children: React.ReactNode;
}

export const TitaniumPhoneFrame: React.FC<TitaniumPhoneFrameProps> = ({
  tier = 'standard',
  accent = 'patient',
  label,
  children,
}) => {
  const isVip = tier === 'vip';
  const isDoc = accent === 'doctor';

  return (
    <div className="relative flex flex-col items-center">
      {label && (
        <span
          className={`mb-1.5 inline-flex items-center gap-1.5 rounded-full border px-3 py-0.5 font-mono text-[10px] font-extrabold uppercase tracking-wider ${
            isDoc
              ? 'border-emerald-400/35 bg-emerald-500/10 text-emerald-300'
              : isVip
              ? 'border-[#C5A059]/40 bg-[#C5A059]/15 text-[#E8C97A]'
              : 'border-[#00A79E]/35 bg-[#008080]/15 text-[#5EEAD4]'
          }`}
        >
          {isDoc ? <Stethoscope className="h-3 w-3" /> : <Smartphone className="h-3 w-3" />}
          <span>{label}</span>
        </span>
      )}

      <div className="relative">
        <div
          className={`pointer-events-none absolute -inset-2.5 rounded-[58px] opacity-30 blur-2xl ${
            isDoc ? 'bg-emerald-500/25' : isVip ? 'bg-[#C5A059]/25' : 'bg-[#008080]/25'
          }`}
        />

        <div className="pointer-events-none absolute -left-[4px] top-[116px] h-6 w-[3.5px] rounded-l bg-gradient-to-b from-[#969FA8] to-[#4A5058]" />
        <div className="pointer-events-none absolute -left-[4px] top-[164px] h-12 w-[3.5px] rounded-l bg-gradient-to-b from-[#969FA8] to-[#4A5058]" />
        <div className="pointer-events-none absolute -left-[4px] top-[230px] h-12 w-[3.5px] rounded-l bg-gradient-to-b from-[#969FA8] to-[#4A5058]" />
        <div className="pointer-events-none absolute -right-[4px] top-[186px] h-20 w-[3.5px] rounded-r bg-gradient-to-b from-[#969FA8] to-[#4A5058]" />

        <div
          className={`relative rounded-[54px] p-[2.5px] shadow-[0_28px_80px_rgba(0,0,0,0.85)] ${
            isDoc
              ? 'bg-gradient-to-br from-[#5CA49B] via-[#27393E] to-[#10B981]/55'
              : isVip
              ? 'bg-gradient-to-br from-[#9D9281] via-[#3A3E45] to-[#C5A059]/65'
              : 'bg-gradient-to-br from-[#97A1AA] via-[#3B444C] to-[#747E87]'
          }`}
        >
          <div className="relative rounded-[51.5px] bg-[#040608] p-[7px] ring-1 ring-white/10">
            <div className="relative overflow-hidden rounded-[44px]">
              {children}
              <div className="pointer-events-none absolute inset-0 rounded-[44px] ring-1 ring-inset ring-white/10" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

interface ThreePhoneStageProps {
  tier: ClubTier;
  introActive: boolean;
  mode: 'single_patient' | 'single_doctor' | 'side_by_side';
  lang: Lang;
  syncEventLabel: string;
  patientPhone: React.ReactNode;
  doctorPhone?: React.ReactNode;
}

const RAW_HEIGHT = 898;
const RAW_WIDTH_DUAL = 1068;
const RAW_WIDTH_SINGLE = 436;

export const ThreePhoneStage: React.FC<ThreePhoneStageProps> = ({
  tier,
  introActive,
  mode,
  lang,
  syncEventLabel,
  patientPhone,
  doctorPhone,
}) => {
  const [entered, setEntered] = useState(false);
  const [mobileFocus, setMobileFocus] = useState<'patient' | 'doctor'>('patient');
  const [viewport, setViewport] = useState<{ w: number; h: number }>({
    w: typeof window !== 'undefined' ? window.innerWidth : 1440,
    h: typeof window !== 'undefined' ? window.innerHeight : 900,
  });

  const isVip = tier === 'vip';
  const isDesktop = viewport.w >= 1024;

  useEffect(() => {
    const onResize = () => setViewport({ w: window.innerWidth, h: window.innerHeight });
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    if (introActive) {
      setEntered(false);
      return;
    }
    const raf = requestAnimationFrame(() => {
      const t = setTimeout(() => setEntered(true), 40);
      return () => clearTimeout(t);
    });
    return () => cancelAnimationFrame(raf);
  }, [introActive]);

  const rawWidth = mode === 'side_by_side' && isDesktop ? RAW_WIDTH_DUAL : RAW_WIDTH_SINGLE;
  const topAllowance = isDesktop ? 56 : 96;
  const availH = Math.max(440, viewport.h - topAllowance - 12);
  const availW = Math.max(320, viewport.w - 32);
  const scale = Math.min(1, availH / RAW_HEIGHT, availW / rawWidth);
  const scaledW = Math.round(rawWidth * scale);
  const scaledH = Math.round(RAW_HEIGHT * scale);

  const syncFeatures = [
    {
      icon: CalendarCheck,
      color: 'text-[#00A79E]',
      en: 'Appointments -> Clinic Queue',
      ar: 'الحجز -> عيادة الطبيب',
    },
    {
      icon: MessageCircleQuestion,
      color: 'text-emerald-400',
      en: 'Patient Q&A -> Doctor Reply',
      ar: 'سؤال المريض -> رد الطبيب',
    },
    {
      icon: Pill,
      color: 'text-[#F28C28]',
      en: 'Digital e-Rx -> Pharmacy',
      ar: 'الروشتة -> الصيدلية',
    },
    {
      icon: QrCode,
      color: 'text-[#E8C97A]',
      en: 'VIP Pass -> Fast Check-In',
      ar: 'كارت VIP -> دخول سريع',
    },
  ];

  return (
    <div className="relative flex h-screen w-screen flex-col items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_top,_rgba(10,92,102,0.22),_transparent_55%),radial-gradient(ellipse_at_bottom,_rgba(197,160,89,0.10),_transparent_55%),#060B0F] pb-2 pt-12">
      <div
        className={`pointer-events-none absolute left-1/2 top-1/2 h-[580px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[130px] transition-colors duration-700 ${
          mode === 'single_doctor' ? 'bg-emerald-500/14' : isVip ? 'bg-[#C5A059]/12' : 'bg-[#008080]/14'
        }`}
      />

      {/* Mobile/Tablet Fallback Toggle for side-by-side */}
      {mode === 'side_by_side' && !isDesktop && (
        <div className="relative z-20 mb-2 flex justify-center">
          <div className="flex items-center gap-1 rounded-2xl border border-white/15 bg-[#0A161E]/90 p-1 text-xs font-extrabold">
            <button
              type="button"
              onClick={() => setMobileFocus('patient')}
              className={`rounded-xl px-3 py-1 ${
                mobileFocus === 'patient' ? 'bg-[#008080] text-white' : 'text-slate-400'
              }`}
            >
              {lang === 'ar' ? 'تطبيق المريض' : 'Patient Phone'}
            </button>
            <button
              type="button"
              onClick={() => setMobileFocus('doctor')}
              className={`rounded-xl px-3 py-1 ${
                mobileFocus === 'doctor' ? 'bg-emerald-500 text-[#061318]' : 'text-slate-400'
              }`}
            >
              {lang === 'ar' ? 'تطبيق الدكتور' : 'Doctor Phone'}
            </button>
          </div>
        </div>
      )}

      {/* Exact Scaled Layout Box: Zero Vertical Overflow on Any Screen */}
      <div
        style={{
          width: `${scaledW}px`,
          height: `${scaledH}px`,
          opacity: entered ? 1 : 0,
          transition: 'opacity 500ms ease-out',
        }}
        className="relative z-10 shrink-0"
      >
        <div
          style={{
            width: `${rawWidth}px`,
            height: `${RAW_HEIGHT}px`,
            transform: `scale(${scale})`,
            transformOrigin: 'top left',
          }}
          className="flex items-center justify-center gap-4"
        >
          {mode === 'side_by_side' && isDesktop ? (
            <>
              <TitaniumPhoneFrame
                tier={tier}
                accent="patient"
                label={lang === 'ar' ? 'تطبيق جينيسيس للمرضى' : 'Genesis Patient'}
              >
                {patientPhone}
              </TitaniumPhoneFrame>

              {/* Center Live Sync Pillar */}
              <div className="flex w-[168px] shrink-0 flex-col items-center justify-center gap-3 rounded-3xl border border-white/10 bg-[#08131A]/85 px-3 py-5 text-center backdrop-blur-xl">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-gradient-to-br from-[#00A79E] to-[#F28C28] text-white shadow-lg shadow-[#00A79E]/30">
                  <ArrowLeftRight className="h-5 w-5" />
                </div>
                <div>
                  <p className="font-mono text-[9.5px] font-extrabold uppercase tracking-widest text-emerald-300">
                    {lang === 'ar' ? 'تزامن جينيسيس الفوري' : 'GENESIS LIVE SYNC'}
                  </p>
                  <p className="mt-1 text-[11px] font-extrabold text-white">
                    {lang === 'ar' ? 'شبكة رعاية متصلة' : 'Connected Care Network'}
                  </p>
                </div>

                <div className="w-full space-y-1.5 text-start font-mono text-[9.5px] text-slate-300">
                  {syncFeatures.map((item, idx) => {
                    const Icon = item.icon;
                    return (
                      <div
                        key={idx}
                        className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-2.5 py-1.5"
                      >
                        <Icon className={`h-3.5 w-3.5 shrink-0 ${item.color}`} />
                        <span className="leading-tight">{item[lang]}</span>
                      </div>
                    );
                  })}
                </div>

                {syncEventLabel && (
                  <div className="w-full rounded-xl border border-emerald-400/35 bg-emerald-500/15 px-2.5 py-2 text-[10px] font-extrabold text-emerald-300">
                    <Zap className="mx-auto mb-0.5 h-3.5 w-3.5" />
                    <span>{syncEventLabel}</span>
                  </div>
                )}
              </div>

              <TitaniumPhoneFrame
                accent="doctor"
                label={lang === 'ar' ? 'تطبيق جينيسيس للأطباء' : 'Genesis Doctor Pro'}
              >
                {doctorPhone}
              </TitaniumPhoneFrame>
            </>
          ) : mode === 'single_doctor' || (mode === 'side_by_side' && mobileFocus === 'doctor') ? (
            <TitaniumPhoneFrame
              accent="doctor"
              label={lang === 'ar' ? 'تطبيق جينيسيس للأطباء' : 'Genesis Doctor Pro'}
            >
              {doctorPhone}
            </TitaniumPhoneFrame>
          ) : (
            <TitaniumPhoneFrame
              tier={tier}
              accent="patient"
              label={lang === 'ar' ? 'تطبيق جينيسيس للمرضى' : 'Genesis Patient'}
            >
              {patientPhone}
            </TitaniumPhoneFrame>
          )}
        </div>
      </div>
    </div>
  );
};
