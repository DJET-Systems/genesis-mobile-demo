import React from 'react';
import {
  Activity,
  CalendarCheck,
  FileText,
  Lock,
  Radio,
  ShieldCheck,
  Truck,
  Video,
} from 'lucide-react';
import {
  ActiveAppointment,
  ClubTier,
  ConsentState,
  HomeCareDispatch,
  Lang,
  PharmacyOrder,
  SubViewId,
} from '../types';

interface CareVaultTabProps {
  lang: Lang;
  tier: ClubTier;
  consents: ConsentState;
  appointments: ActiveAppointment[];
  activeOrder: PharmacyOrder | null;
  activeDispatch: HomeCareDispatch | null;
  onToggleConsent: (key: keyof ConsentState) => void;
  onOpenSubView: (view: SubViewId) => void;
  onCelebrate: (msg: string) => void;
}

export const CareVaultTab: React.FC<CareVaultTabProps> = ({
  lang,
  tier,
  consents,
  appointments,
  activeOrder,
  activeDispatch,
  onToggleConsent,
  onOpenSubView,
  onCelebrate,
}) => {
  const isVip = tier === 'vip';
  const cardSurface = isVip
    ? 'bg-[#0F1E27]/95 border-[#C5A059]/30 text-white'
    : 'bg-white border-teal-900/10 text-slate-900 shadow-sm';
  const mutedText = isVip ? 'text-slate-400' : 'text-slate-500';

  return (
    <div className="space-y-3.5 pb-6">
      {(appointments.length > 0 || activeOrder || activeDispatch) && (
        <div className={`space-y-2 rounded-2xl border p-3.5 ${cardSurface}`}>
          <h3 className="flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-[#F28C28]">
            <CalendarCheck className="h-3.5 w-3.5" />
            <span>{lang === 'ar' ? 'مواعيدك وطلباتك الحالية' : 'Active Visits & Orders'}</span>
          </h3>

          {appointments.map((apt) => (
            <div
              key={apt.id}
              onClick={() => onOpenSubView('clinic_booking')}
              className="flex cursor-pointer items-center justify-between rounded-xl border border-current/10 bg-current/[0.03] p-2.5"
            >
              <div className="flex items-center gap-2.5">
                <img src={apt.doctor.avatarUrl} alt="" className="h-9 w-9 rounded-xl object-cover" />
                <div>
                  <p className="text-[11px] font-extrabold">{apt.doctor.name[lang]}</p>
                  <p className={`text-[9px] ${mutedText}`}>
                    {apt.slotLabel} • {apt.id}
                  </p>
                </div>
              </div>
              <span className="rounded-lg bg-emerald-500/15 px-2 py-0.5 text-[9px] font-extrabold text-emerald-500">
                {lang === 'ar' ? 'متأكد' : 'Confirmed'}
              </span>
            </div>
          ))}

          {activeOrder && (
            <div
              onClick={() => onOpenSubView('pharmacy_labs')}
              className="flex cursor-pointer items-center justify-between rounded-xl border border-current/10 bg-current/[0.03] p-2.5"
            >
              <div className="flex items-center gap-2">
                <Truck className="h-4 w-4 text-[#008080]" />
                <div>
                  <p className="text-[11px] font-extrabold">
                    {lang === 'ar' ? 'أوردر صيدلية' : 'Pharmacy Express'} • {activeOrder.id}
                  </p>
                  <p className={`text-[9px] ${mutedText}`}>{activeOrder.totalEgp} EGP</p>
                </div>
              </div>
              <span className="text-[9px] font-extrabold text-[#F28C28]">Step {activeOrder.step}/3</span>
            </div>
          )}
        </div>
      )}

      <div className={`relative overflow-hidden rounded-2xl border p-3.5 ${cardSurface}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <img
              src="./assets/avatars/nurse_f1.jpg"
              alt="Nurse Nadia"
              className="h-11 w-11 rounded-2xl border border-emerald-400/50 object-cover"
            />
            <div>
              <p className="text-xs font-extrabold">
                {lang === 'ar' ? 'تابع التمريض المنزلي ع الخريطة' : 'Live Home Care Dispatch Radar'}
              </p>
              <p className={`text-[10px] ${mutedText}`}>
                {activeDispatch
                  ? `${activeDispatch.serviceTitle[lang]} • ${activeDispatch.area}`
                  : lang === 'ar'
                  ? 'الممرضة نادية كامل • الشروق'
                  : 'RN Nadia Kamel • Al Shorouk'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onOpenSubView('home_care')}
            className="flex items-center gap-1 rounded-xl bg-emerald-500 px-2.5 py-1.5 font-mono text-[10px] font-extrabold text-white shadow"
          >
            <Radio className="h-3 w-3 animate-pulse" />
            <span>{activeDispatch ? `${activeDispatch.etaMins} min` : '12 min'}</span>
          </button>
        </div>
      </div>

      <div className={`rounded-2xl border p-3.5 ${cardSurface}`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <img
              src="./assets/avatars/doc_m3.jpg"
              alt="Dr. Ahmed Ahdy"
              className="h-11 w-11 rounded-2xl object-cover"
            />
            <div>
              <p className="text-xs font-extrabold">
                {lang === 'ar' ? 'مكالمة الفيديو مع دكتورك' : 'Genesis HD Teleconsultation Room'}
              </p>
              <p className={`text-[10px] ${mutedText}`}>
                {lang === 'ar' ? 'د. أحمد عهدي • ترجمة فورية لو حابب' : 'Dr. Ahmed Ahdy • Live AR/EN Captions Ready'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onOpenSubView('video_consult')}
            className="flex items-center gap-1 rounded-xl bg-gradient-to-r from-[#0A5C66] to-[#008080] px-3 py-2 text-[11px] font-extrabold text-white shadow-md transition active:scale-95"
          >
            <Video className="h-3.5 w-3.5" />
            <span>{lang === 'ar' ? 'ادخل الغرفة' : 'Open'}</span>
          </button>
        </div>
      </div>

      <div className={`rounded-2xl border p-3.5 ${cardSurface}`}>
        <div className="mb-2.5 flex items-center gap-2">
          <ShieldCheck className="h-4 w-4 text-[#008080]" />
          <h3 className="text-xs font-extrabold uppercase tracking-wider">
            {lang === 'ar' ? 'إعدادات الخصوصية ومشاركة الملفات' : 'Privacy & Sharing Settings'}
          </h3>
        </div>

        <div className="space-y-2">
          {(
            [
              {
                key: 'clinicalIntake',
                en: '1. Clinical Intake & Report Review Consent',
                ar: '١. السماح للدكاترة بمراجعة تقاريرك الطبية',
              },
              {
                key: 'providerQuoteSharing',
                en: '2. Provider-Specific Quote Sharing (HMC / GPN)',
                ar: '٢. طلب تسعيرة مخصوصة من المستشفيات المعتمدة',
              },
              {
                key: 'marketingUpdates',
                en: '3. Optional Genesis VIP Offers & Wellness Tips',
                ar: '٣. استقبل عروض VIP ونصايح صحتك (اختياري)',
              },
            ] as const
          ).map((item) => {
            const enabled = consents[item.key];
            return (
              <button
                key={item.key}
                type="button"
                onClick={() => onToggleConsent(item.key)}
                className="flex w-full items-center justify-between rounded-xl border border-current/10 bg-current/[0.03] px-3 py-2 text-start"
              >
                <span className="pe-2 text-[11px] font-semibold">{item[lang]}</span>
                <div
                  className={`flex h-5 w-9 shrink-0 items-center rounded-full p-0.5 transition ${
                    enabled ? 'justify-end bg-[#008080]' : 'justify-start bg-slate-400/40'
                  }`}
                >
                  <span className="h-4 w-4 rounded-full bg-white shadow" />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className={`rounded-2xl border p-3.5 ${cardSurface}`}>
        <div className="mb-2 flex items-center justify-between">
          <h3 className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider">
            <Lock className="h-3.5 w-3.5 text-[#C5A059]" />
            <span>{lang === 'ar' ? 'تقاريرك وروشتاتك المشفّرة' : 'Signed Medical Vault'}</span>
          </h3>
          <span className="font-mono text-[9px] text-emerald-500">Encrypted • Verified</span>
        </div>

        <div className="space-y-2">
          {[
            {
              title: { en: 'Comprehensive Blood & Metabolic Panel', ar: 'نتايج التحاليل الشاملة' },
              date: '2026-11-22 • AccuLab Ibn Hayan',
              thumb: './assets/facilities/diagnostic_lab.webp',
            },
            {
              title: { en: '3D CBCT Dental Implant Scan (Dr. Amgad)', ar: 'أشعة الأسنان ثلاثية الأبعاد' },
              date: '2026-11-24 • Genesis Dent HMC',
              thumb: './assets/facilities/dental_clinic.webp',
            },
          ].map((doc, idx) => (
            <div
              key={idx}
              onClick={() =>
                onCelebrate(
                  lang === 'ar' ? 'تم فتح التقرير الطبي بأمان' : 'Medical Report Opened Securely'
                )
              }
              className="flex cursor-pointer items-center justify-between rounded-xl border border-current/10 p-2.5 hover:bg-current/[0.03]"
            >
              <div className="flex items-center gap-2.5">
                <img src={doc.thumb} alt="" className="h-9 w-9 rounded-lg object-cover" />
                <div>
                  <p className="text-[11px] font-bold">{doc.title[lang]}</p>
                  <p className={`text-[9px] ${mutedText}`}>{doc.date}</p>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <FileText className="h-3.5 w-3.5 text-[#F28C28]" />
                <Activity className="h-3.5 w-3.5 text-[#008080]" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
