import React, { useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Radio,
} from 'lucide-react';
import { ClubTier, ContactTarget, HomeCareDispatch, Lang } from '../types';

interface HomeCareViewProps {
  lang: Lang;
  tier: ClubTier;
  activeDispatch: HomeCareDispatch | null;
  onBack: () => void;
  onCreateDispatch: (dispatch: HomeCareDispatch) => void;
  onAdvanceDispatchStep: () => void;
  onOpenContact: (target: ContactTarget) => void;
}

export const HomeCareView: React.FC<HomeCareViewProps> = ({
  lang,
  tier,
  activeDispatch,
  onBack,
  onCreateDispatch,
  onAdvanceDispatchStep,
  onOpenContact,
}) => {
  const [selectedService, setSelectedService] = useState('lab');
  const [selectedArea, setSelectedArea] = useState('Al Shorouk');
  const [timeWindow, setTimeWindow] = useState('ASAP (15-30m)');

  const isVip = tier === 'vip';
  const cardSurface = isVip
    ? 'bg-[#0F1E27]/95 border-[#C5A059]/30 text-white'
    : 'bg-white border-teal-900/10 text-slate-900 shadow-sm';
  const mutedText = isVip ? 'text-slate-400' : 'text-slate-500';

  const services = [
    {
      id: 'lab',
      title: { en: 'Home Lab Sample (AccuLab)', ar: 'سحب عينات من البيت (أكيو لاب)' },
      stdPrice: 250,
      vipPrice: 0,
      badge: isVip ? { en: 'FREE VIP', ar: 'مجاناً VIP' } : { en: '250 EGP', ar: '٢٥٠ ج.م' },
      img: './assets/facilities/diagnostic_lab.webp',
    },
    {
      id: 'doctor',
      title: { en: 'Home Physician Visit', ar: 'دكتور يجيلك لحد البيت' },
      stdPrice: 950,
      vipPrice: 650,
      badge: { en: '45 MIN ETA', ar: 'خلال ٤٥ د' },
      img: './assets/facilities/doctor_consultation.webp',
    },
    {
      id: 'nursing',
      title: { en: 'Skilled Nursing & IV Drip', ar: 'ممرضة ومحاليل في البيت' },
      stdPrice: 550,
      vipPrice: 380,
      badge: { en: '12 MIN ETA', ar: 'خلال ١٢ د' },
      img: './assets/facilities/wellness_diet.webp',
    },
    {
      id: 'ghd',
      title: { en: 'Genesis Home Dialysis (GHD)', ar: 'غسيل كلوي في البيت (GHD)' },
      stdPrice: 2400,
      vipPrice: 1850,
      badge: { en: 'SPECIALIZED', ar: 'رعاية متخصصة' },
      img: './assets/facilities/hospital_building.webp',
    },
  ];

  const nurseTarget: ContactTarget = {
    name: { en: 'RN Nadia Kamel (#4419)', ar: 'الممرضة نادية كامل (#٤٤١٩)' },
    role: { en: 'Genesis Home Care Senior Nurse', ar: 'ممرضة رعاية منزلية أولى • جينيسيس' },
    avatarUrl: './assets/avatars/nurse_f1.jpg',
    phone: '01018032306',
    location: { en: `En route to ${selectedArea}`, ar: `في الطريق على ${selectedArea}` },
  };

  const chosenSvc = services.find((s) => s.id === selectedService) || services[0];

  const handleDispatch = () => {
    onCreateDispatch({
      id: `GEN-HC-${Math.floor(1000 + Math.random() * 9000)}`,
      serviceTitle: chosenSvc.title,
      area: selectedArea,
      timeWindow,
      nurseName: nurseTarget.name,
      step: 2,
      etaMins: 12,
    });
  };

  return (
    <div className="space-y-3.5 pb-6">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          className={`flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs font-bold ${cardSurface}`}
        >
          <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" />
          <span>{lang === 'ar' ? 'رجوع' : 'Back'}</span>
        </button>
        <div className="text-end">
          <p className="text-xs font-extrabold">
            {lang === 'ar' ? 'المستشفى في بيتك • الرعاية المنزلية' : 'Genesis Home Care Radar'}
          </p>
          <p className={`text-[10px] ${mutedText}`}>
            {lang === 'ar' ? 'بنغطي الشروق والتجمع ومدينتي' : 'Al Shorouk • New Cairo • Madinaty'}
          </p>
        </div>
      </div>

      <div className={`relative overflow-hidden rounded-3xl border p-3.5 ${cardSurface}`}>
        <div className="relative h-32 w-full overflow-hidden rounded-2xl bg-gradient-to-br from-[#0A343D] to-[#081720] p-3 text-white">
          <div className="absolute inset-0 opacity-20 [background-image:linear-gradient(to_right,#2dd4bf_1px,transparent_1px),linear-gradient(to_bottom,#2dd4bf_1px,transparent_1px)] [background-size:22px_22px]" />

          <svg className="absolute inset-0 h-full w-full" viewBox="0 0 320 128">
            <path d="M 45 92 Q 150 28 265 50" fill="none" stroke="#F28C28" strokeWidth="3" strokeDasharray="6 4" />
          </svg>

          <div className="absolute left-9 top-14 flex items-center gap-1.5 rounded-full bg-[#0A5C66] px-2 py-1 text-[9px] font-bold shadow-lg ring-2 ring-[#E8C97A]">
            <Radio className="h-3 w-3 animate-pulse text-emerald-300" />
            <span>{activeDispatch ? `${activeDispatch.etaMins} min` : '12 min'}</span>
          </div>

          <div className="absolute right-8 top-8 flex items-center gap-1 rounded-full bg-[#F28C28] px-2 py-1 text-[9px] font-extrabold shadow-lg">
            <MapPin className="h-3 w-3" />
            <span>{activeDispatch ? activeDispatch.area : selectedArea}</span>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <img
              src={nurseTarget.avatarUrl}
              alt={nurseTarget.name[lang]}
              className="h-11 w-11 rounded-2xl border border-emerald-500/40 object-cover"
            />
            <div>
              <p className="text-xs font-extrabold">{nurseTarget.name[lang]}</p>
              <p className={`text-[10px] ${mutedText}`}>
                {activeDispatch
                  ? activeDispatch.step === 3
                    ? lang === 'ar'
                      ? 'الممرضة وصلت قدام الباب'
                      : 'Arrived at your door'
                    : lang === 'ar'
                    ? `في السكة ليك (${activeDispatch.id})`
                    : `En route • ${activeDispatch.id}`
                  : lang === 'ar'
                  ? `جاهزة ومتاحة في ${selectedArea}`
                  : `Ready in ${selectedArea}`}
              </p>
            </div>
          </div>

          <div className="flex gap-1.5">
            <button
              type="button"
              onClick={() => onOpenContact({ ...nurseTarget, initialChannel: 'call' })}
              className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#008080]/15 text-[#008080]"
            >
              <Phone className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => onOpenContact({ ...nurseTarget, initialChannel: 'whatsapp' })}
              className="flex h-8 w-8 items-center justify-center rounded-xl bg-emerald-500/15 text-emerald-500"
            >
              <MessageCircle className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        {activeDispatch && (
          <div className="mt-3 space-y-2 border-t border-current/10 pt-2.5">
            <div className="grid grid-cols-3 gap-1 text-center text-[9px] font-bold">
              {[
                { s: 1, en: '1. Assigned', ar: '١. جاهز' },
                { s: 2, en: '2. En Route', ar: '٢. في السكة' },
                { s: 3, en: '3. Arrived', ar: '٣. وصلت' },
              ].map((st) => (
                <div
                  key={st.s}
                  className={`rounded-lg py-1 ${
                    activeDispatch.step >= st.s ? 'bg-emerald-500/20 text-emerald-500' : 'bg-current/5 opacity-50'
                  }`}
                >
                  {st[lang]}
                </div>
              ))}
            </div>

            {activeDispatch.step < 3 && (
              <button
                type="button"
                onClick={onAdvanceDispatchStep}
                className="w-full rounded-xl border border-emerald-500/30 bg-emerald-500/10 py-1.5 text-[10px] font-extrabold text-emerald-400"
              >
                {lang === 'ar' ? 'تحديث موقع الممرضة →' : 'Refresh Nurse Location →'}
              </button>
            )}
          </div>
        )}
      </div>

      <div className={`space-y-2 rounded-2xl border p-3 ${cardSurface}`}>
        <div className="no-scrollbar flex gap-1.5 overflow-x-auto">
          {['Al Shorouk', '5th Settlement', 'Madinaty', 'Heliopolis'].map((area) => (
            <button
              key={area}
              type="button"
              onClick={() => setSelectedArea(area)}
              className={`shrink-0 rounded-full px-2.5 py-1 text-[10px] font-bold ${
                selectedArea === area ? 'bg-[#008080] text-white' : 'bg-current/10 opacity-75'
              }`}
            >
              {area}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-1.5 text-[10px] font-bold">
          <Clock className="h-3.5 w-3.5 text-[#F28C28]" />
          {['ASAP (15-30m)', 'Today 6 PM', 'Tomorrow 10 AM'].map((tw) => (
            <button
              key={tw}
              type="button"
              onClick={() => setTimeWindow(tw)}
              className={`rounded-lg border px-2 py-1 ${
                timeWindow === tw ? 'border-[#F28C28] bg-[#F28C28]/15 text-[#F28C28]' : 'border-current/10 opacity-70'
              }`}
            >
              {tw}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        {services.map((svc) => {
          const active = selectedService === svc.id;
          const price = isVip ? svc.vipPrice : svc.stdPrice;
          return (
            <button
              key={svc.id}
              type="button"
              onClick={() => setSelectedService(svc.id)}
              className={`overflow-hidden rounded-2xl border text-start transition active:scale-95 ${
                active ? 'border-[#F28C28] ring-2 ring-[#F28C28]/25' : ''
              } ${cardSurface}`}
            >
              <div className="relative h-20 w-full">
                <img src={svc.img} alt={svc.title[lang]} className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent" />
                <span className="absolute bottom-1.5 left-2 rounded-md bg-[#F28C28] px-1.5 py-0.5 text-[8px] font-extrabold text-white">
                  {svc.badge[lang]}
                </span>
              </div>
              <div className="p-2.5">
                <p className="line-clamp-2 text-[11px] font-extrabold leading-tight">{svc.title[lang]}</p>
                <p className="mt-1 font-mono text-[10px] font-bold text-[#008080]">
                  {price === 0
                    ? lang === 'ar'
                      ? '٠ ج.م (VIP)'
                      : '0 EGP (VIP)'
                    : `${price} ${lang === 'ar' ? 'ج.م' : 'EGP'}`}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      <button
        type="button"
        onClick={handleDispatch}
        className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#0A5C66] to-[#008080] py-3 text-xs font-extrabold text-white shadow-lg transition active:scale-95"
      >
        {activeDispatch ? <CheckCircle2 className="h-4 w-4" /> : <Navigation className="h-4 w-4" />}
        <span>
          {activeDispatch
            ? lang === 'ar'
              ? 'اطلب زيارة منزلية جديدة'
              : 'Book Another Home Visit'
            : lang === 'ar'
            ? 'اطلب الخدمة وابعت الفريق للبيت (+٢٠٠ نقطة)'
            : 'Confirm & Dispatch Unit (+200 XP)'}
        </span>
      </button>
    </div>
  );
};
