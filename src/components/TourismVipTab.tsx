import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  FileUp,
  Globe2,
  Hotel,
  Phone,
  Plane,
  QrCode,
  Shield,
  Sparkles,
} from 'lucide-react';
import { TOURISM_PACKAGES, TOURISM_STAGES } from '../data/mockData';
import { ClubTier, ContactTarget, Lang, TourismAddon, TourismPackage } from '../types';

interface TourismVipTabProps {
  lang: Lang;
  tier: ClubTier;
  packages?: TourismPackage[];
  addons: TourismAddon[];
  onToggleAddon: (id: string) => void;
  onOpenContact: (target: ContactTarget) => void;
  onConfirmItinerary: () => void;
}

export const TourismVipTab: React.FC<TourismVipTabProps> = ({
  lang,
  tier,
  packages = TOURISM_PACKAGES,
  addons,
  onToggleAddon,
  onOpenContact,
  onConfirmItinerary,
}) => {
  const activePackages = packages.length > 0 ? packages : TOURISM_PACKAGES;
  const [step, setStep] = useState<'wizard_1' | 'wizard_2' | 'wizard_3' | 'command_center'>('command_center');
  const [selectedPkgId, setSelectedPkgId] = useState<string>(activePackages[0].id);
  const [originCity, setOriginCity] = useState<string>('Riyadh');
  const [reportAttached, setReportAttached] = useState<boolean>(true);
  const [pdplAgreed, setPdplAgreed] = useState<boolean>(true);
  const [activeVoucherId, setActiveVoucherId] = useState<number>(2);

  const isVip = tier === 'vip';
  const cardSurface = isVip
    ? 'bg-[#0F1E27]/95 border-[#C5A059]/30 text-white'
    : 'bg-white border-teal-900/10 text-slate-900 shadow-sm';
  const mutedText = isVip ? 'text-slate-400' : 'text-slate-500';

  const selectedPkg = activePackages.find((p) => p.id === selectedPkgId) || activePackages[0];
  const clinicalEstimateEgp = isVip ? Math.round(selectedPkg.clinicalEgp * 0.85) : selectedPkg.clinicalEgp;
  const hospitalityEstimateEgp = addons
    .filter((a) => a.enabled)
    .reduce((acc, a) => acc + a.priceEgp, 0);

  const coordinatorTarget: ContactTarget = {
    name: { en: 'Sara El-Masry', ar: 'سارة المصري' },
    role: { en: 'Int’l Medical Tourism Coordinator', ar: 'منسقة السياحة العلاجية الدولية' },
    avatarUrl: './assets/avatars/coord_f1.jpg',
    phone: '01018032306',
    location: { en: 'Cairo Airport T3 VIP & HMC Desk', ar: 'مطار القاهرة صالة ٣ ومجمع HMC' },
  };

  return (
    <div className="space-y-3.5 pb-6">
      <div className="relative overflow-hidden rounded-3xl border border-[#C5A059]/40 bg-gradient-to-br from-[#09151C] via-[#0E2832] to-[#0A5C66] p-4 text-white shadow-xl">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#C5A059]/20 px-2.5 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#E8C97A]">
            <Globe2 className="h-3 w-3" />
            {lang === 'ar' ? 'رحلة علاجك VIP في مصر' : 'CAIRO MEDICAL CONCIERGE'}
          </span>
          <button
            type="button"
            onClick={() => setStep(step === 'command_center' ? 'wizard_1' : 'command_center')}
            className="rounded-lg bg-white/10 px-2 py-1 font-mono text-[9px] font-bold text-emerald-300 hover:bg-white/20"
          >
            {step === 'command_center'
              ? lang === 'ar'
                ? 'رتّب رحلة جديدة'
                : 'Plan New Trip'
              : lang === 'ar'
              ? 'رجوع لرحلتي'
              : 'Active Trip'}
          </button>
        </div>

        <h2 className="mt-2.5 text-sm font-extrabold">{selectedPkg.title[lang]}</h2>
        <p className="mt-0.5 text-[10px] text-slate-300">
          {originCity} → Cairo • {selectedPkg.durationDays} {lang === 'ar' ? 'أيام' : 'Days'} •{' '}
          {selectedPkg.facility[lang]}
        </p>

        <div className="mt-3 grid grid-cols-2 gap-2.5">
          <div className="rounded-2xl border border-white/10 bg-black/25 p-2.5">
            <p className="text-[9px] text-teal-200/80">
              {lang === 'ar' ? '١. تكلفة العلاج (لوحدها)' : '1. Clinical Care Estimate'}
            </p>
            <p className="mt-0.5 font-mono text-sm font-extrabold text-white">
              {clinicalEstimateEgp.toLocaleString()} {lang === 'ar' ? 'ج.م' : 'EGP'}
            </p>
          </div>
          <div className="rounded-2xl border border-[#C5A059]/30 bg-black/25 p-2.5">
            <p className="text-[9px] text-[#E8C97A]/80">
              {lang === 'ar' ? '٢. الفندق والتوصيلات (لوحدها)' : '2. Hospitality & VIP Travel'}
            </p>
            <p className="mt-0.5 font-mono text-sm font-extrabold text-[#E8C97A]">
              {hospitalityEstimateEgp.toLocaleString()} {lang === 'ar' ? 'ج.م' : 'EGP'}
            </p>
          </div>
        </div>
      </div>

      {step === 'wizard_1' && (
        <div className={`space-y-3 rounded-2xl border p-4 ${cardSurface}`}>
          <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#F28C28]">
            {lang === 'ar' ? 'خطوة ١ من ٣ • جاي منين ومحتاج إيه؟' : 'STEP 1 OF 3 • TREATMENT & ORIGIN'}
          </p>

          <div className="flex flex-wrap gap-1.5">
            {['Riyadh', 'London', 'Dubai', 'Khartoum'].map((city) => (
              <button
                key={city}
                type="button"
                onClick={() => setOriginCity(city)}
                className={`rounded-full px-3 py-1 text-[10px] font-bold ${
                  originCity === city ? 'bg-[#008080] text-white' : 'bg-current/10 opacity-75'
                }`}
              >
                {city}
              </button>
            ))}
          </div>

          <div className="space-y-2">
            {activePackages.map((pkg) => {
              const active = pkg.id === selectedPkgId;
              return (
                <button
                  key={pkg.id}
                  type="button"
                  onClick={() => setSelectedPkgId(pkg.id)}
                  className={`flex w-full items-center gap-3 rounded-2xl border p-2.5 text-start transition ${
                    active ? 'border-[#F28C28] bg-[#F28C28]/10' : 'border-current/10'
                  }`}
                >
                  <img src={pkg.photoUrl} alt="" className="h-12 w-12 rounded-xl object-cover" />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-extrabold">{pkg.title[lang]}</p>
                    <p className={`truncate text-[10px] ${mutedText}`}>{pkg.subtitle[lang]}</p>
                    <p className="mt-0.5 font-mono text-[10px] font-bold text-[#008080]">
                      {pkg.clinicalEgp.toLocaleString()} EGP • {pkg.durationDays}d
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setStep('wizard_2')}
            className="flex w-full items-center justify-center gap-1.5 rounded-2xl bg-[#0A5C66] py-2.5 text-xs font-extrabold text-white"
          >
            <span>{lang === 'ar' ? 'اللي بعده: اختار الفندق والتوصيل' : 'Next: VIP Hospitality Options'}</span>
            <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
          </button>
        </div>
      )}

      {step === 'wizard_2' && (
        <div className={`space-y-2.5 rounded-2xl border p-4 ${cardSurface}`}>
          <div className="flex items-center justify-between">
            <p className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-[#C5A059]">
              <Hotel className="h-3.5 w-3.5" />
              <span>{lang === 'ar' ? 'خطوة ٢ من ٣ • خدمات الضيافة والراحة' : 'STEP 2 OF 3 • CONCIERGE ADD-ONS'}</span>
            </p>
            <Sparkles className="h-4 w-4 text-[#C5A059]" />
          </div>

          {addons.map((addon) => (
            <button
              key={addon.id}
              type="button"
              onClick={() => onToggleAddon(addon.id)}
              className={`flex w-full items-center justify-between rounded-2xl border p-3 text-start transition ${
                addon.enabled
                  ? isVip
                    ? 'border-[#C5A059] bg-[#C5A059]/10'
                    : 'border-[#008080] bg-[#EBF4F4]'
                  : 'border-current/10 opacity-80'
              }`}
            >
              <div className="pe-2">
                <p className="text-xs font-bold">{addon.title[lang]}</p>
                <p className={`mt-0.5 text-[10px] ${mutedText}`}>{addon.subtitle[lang]}</p>
              </div>
              <div className="flex shrink-0 items-center gap-2">
                <span className="font-mono text-[11px] font-extrabold text-[#F28C28]">+${addon.priceUsd}</span>
                <div
                  className={`flex h-6 w-6 items-center justify-center rounded-full ${
                    addon.enabled ? 'bg-[#008080] text-white' : 'border border-current/25'
                  }`}
                >
                  {addon.enabled && <CheckCircle2 className="h-4 w-4" />}
                </div>
              </div>
            </button>
          ))}

          <div className="flex gap-2 pt-1">
            <button
              type="button"
              onClick={() => setStep('wizard_1')}
              className="flex-1 rounded-2xl border border-current/15 py-2.5 text-xs font-bold"
            >
              {lang === 'ar' ? 'ارجع' : 'Back'}
            </button>
            <button
              type="button"
              onClick={() => setStep('wizard_3')}
              className="flex-1 rounded-2xl bg-[#0A5C66] py-2.5 text-xs font-extrabold text-white"
            >
              {lang === 'ar' ? 'اللي بعده: ارفع تقاريرك' : 'Next: Reports & Consent'}
            </button>
          </div>
        </div>
      )}

      {step === 'wizard_3' && (
        <div className={`space-y-3 rounded-2xl border p-4 ${cardSurface}`}>
          <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#008080]">
            {lang === 'ar' ? 'خطوة ٣ من ٣ • التقارير الطبية والأمان' : 'STEP 3 OF 3 • CLINICAL REVIEW & PDPL'}
          </p>

          <button
            type="button"
            onClick={() => setReportAttached(true)}
            className={`flex w-full items-center justify-between rounded-2xl border border-dashed p-3.5 text-start ${
              reportAttached ? 'border-emerald-500 bg-emerald-500/10' : 'border-current/25'
            }`}
          >
            <div className="flex items-center gap-2.5">
              <FileUp className="h-5 w-5 text-[#F28C28]" />
              <div>
                <p className="text-xs font-extrabold">
                  {reportAttached ? 'Pre_Travel_CBCT_Labs_2026.pdf' : lang === 'ar' ? 'ارفق أشعتك وتحاليلك هنا' : 'Attach Prior Medical Reports'}
                </p>
                <p className={`text-[10px] ${mutedText}`}>
                  {lang === 'ar' ? 'ملفاتك متشفّرة وسرية تماماً' : 'Encrypted private vault storage'}
                </p>
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => setPdplAgreed((v) => !v)}
            className="flex w-full items-start gap-2.5 rounded-xl bg-current/[0.04] p-3 text-start text-[10px]"
          >
            <div
              className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded ${
                pdplAgreed ? 'bg-[#008080] text-white' : 'border border-current/30'
              }`}
            >
              {pdplAgreed && <Check className="h-3 w-3" />}
            </div>
            <span className={mutedText}>
              {lang === 'ar'
                ? 'موافق إن دكاترة جينيسيس يراجعوا تقاريري ويأكدوا المواعيد والجاهزية للسفر قبل الحجز النهائي.'
                : 'I consent to Genesis clinical review. Final dates, visas & fitness-to-fly require clinician confirmation.'}
            </span>
          </button>

          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setStep('wizard_2')}
              className="flex-1 rounded-2xl border border-current/15 py-2.5 text-xs font-bold"
            >
              {lang === 'ar' ? 'ارجع' : 'Back'}
            </button>
            <button
              type="button"
              disabled={!pdplAgreed}
              onClick={() => {
                onConfirmItinerary();
                setStep('command_center');
              }}
              className="flex-1 rounded-2xl bg-gradient-to-r from-[#C5A059] to-[#A67F38] py-2.5 text-xs font-extrabold text-[#081117] shadow-lg disabled:opacity-45"
            >
              {lang === 'ar' ? 'ابعت الملف للمنسق' : 'Submit Dossier'}
            </button>
          </div>
        </div>
      )}

      {step === 'command_center' && (
        <>
          <div className={`rounded-2xl border p-4 ${cardSurface}`}>
            <div className="mb-3 flex items-center justify-between">
              <h3 className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider">
                <Plane className="h-4 w-4 text-[#F28C28]" />
                <span>{lang === 'ar' ? 'متابعة رحلتك في القاهرة لحظة بلحظة' : 'Live Cairo Trip Command Center'}</span>
              </h3>
              <span className="font-mono text-[10px] font-bold text-emerald-500">#INT-2026-419</span>
            </div>

            <div className="space-y-2.5">
              {TOURISM_STAGES.map((stage) => {
                const isDone = stage.status === 'done';
                const isActive = stage.status === 'active';
                const expanded = activeVoucherId === stage.id;
                return (
                  <div key={stage.id} className="rounded-2xl border border-current/10 p-2.5">
                    <button
                      type="button"
                      onClick={() => setActiveVoucherId(stage.id)}
                      className="flex w-full items-start gap-2.5 text-start"
                    >
                      <div
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${
                          isDone
                            ? 'bg-emerald-500 text-white'
                            : isActive
                            ? 'bg-[#F28C28] text-white ring-4 ring-[#F28C28]/20'
                            : 'border border-current/25 opacity-60'
                        }`}
                      >
                        {isDone ? <Check className="h-3.5 w-3.5" /> : stage.id}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-1">
                          <p className="text-xs font-bold">{stage.title[lang]}</p>
                          <span className="rounded-full bg-current/10 px-1.5 py-0.5 text-[9px] font-bold">
                            {stage.dateLabel[lang]}
                          </span>
                        </div>
                        <p className={`mt-0.5 text-[10px] ${mutedText}`}>{stage.detail[lang]}</p>
                      </div>
                    </button>

                    {expanded && (
                      <div className="mt-2.5 flex items-center justify-between rounded-xl bg-current/[0.04] px-3 py-2">
                        <div className="flex items-center gap-2">
                          <QrCode className="h-6 w-6 text-[#008080]" />
                          <div>
                            <p className="font-mono text-[10px] font-extrabold text-[#F28C28]">
                              {stage.voucherCode}
                            </p>
                            <p className={`text-[9px] ${mutedText}`}>
                              {lang === 'ar' ? 'فاوتشر رقمي معتمد' : 'Verified Digital Pass'}
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => onOpenContact({ ...coordinatorTarget, initialChannel: 'whatsapp' })}
                          className="rounded-lg bg-[#008080] px-2.5 py-1 text-[10px] font-bold text-white"
                        >
                          {lang === 'ar' ? 'أكد مع المرافق' : 'Ping Escort'}
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="mt-3 flex items-center justify-between rounded-2xl border border-[#C5A059]/30 bg-[#C5A059]/10 p-3">
              <div className="flex items-center gap-2.5">
                <img
                  src={coordinatorTarget.avatarUrl}
                  alt=""
                  className="h-10 w-10 rounded-full border border-[#C5A059] object-cover"
                />
                <div>
                  <p className="text-xs font-extrabold">{coordinatorTarget.name[lang]}</p>
                  <p className={`text-[10px] ${mutedText}`}>{coordinatorTarget.role[lang]}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onOpenContact({ ...coordinatorTarget, initialChannel: 'call' })}
                className="flex items-center gap-1 rounded-xl bg-[#0A5C66] px-3 py-1.5 text-[10px] font-extrabold text-white"
              >
                <Phone className="h-3 w-3" />
                <span>{lang === 'ar' ? 'اتصل بيها' : 'Call'}</span>
              </button>
            </div>
          </div>

          <div className="flex items-start gap-2 rounded-xl bg-current/[0.04] p-2.5 text-[10px]">
            <Shield className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#008080]" />
            <p className={mutedText}>
              {lang === 'ar'
                ? 'ملحوظة مهمة: كل المواعيد النهائية وأوراق الجاهزية للسفر بتتأكد بعد مراجعة الفريق الطبي.'
                : 'Governance note: Final dates, visa documentation & fitness-to-fly require clinician confirmation before booking.'}
            </p>
          </div>
        </>
      )}
    </div>
  );
};
