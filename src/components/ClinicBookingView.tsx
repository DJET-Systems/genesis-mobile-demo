import React, { useState } from 'react';
import { ArrowLeft, CalendarCheck, MapPin, Phone, Search, Star } from 'lucide-react';
import { SPECIALISTS } from '../data/mockData';
import { ActiveAppointment, ClubTier, ContactTarget, Lang, Specialist } from '../types';

interface ClinicBookingViewProps {
  lang: Lang;
  tier: ClubTier;
  appointments: ActiveAppointment[];
  specialists?: Specialist[];
  onBack: () => void;
  onSelectDoctor: (doc: Specialist) => void;
  onOpenContact: (target: ContactTarget) => void;
}

export const ClinicBookingView: React.FC<ClinicBookingViewProps> = ({
  lang,
  tier,
  appointments,
  specialists = SPECIALISTS,
  onBack,
  onSelectDoctor,
  onOpenContact,
}) => {
  const [query, setQuery] = useState('');
  const [specFilter, setSpecFilter] = useState<string>('all');
  const [areaFilter, setAreaFilter] = useState<string>('all');

  const isVip = tier === 'vip';
  const cardSurface = isVip
    ? 'bg-[#0F1E27]/95 border-[#C5A059]/30 text-white'
    : 'bg-white border-teal-900/10 text-slate-900 shadow-sm';
  const mutedText = isVip ? 'text-slate-400' : 'text-slate-500';

  const specialties = [
    { id: 'all', en: 'All', ar: 'الكل' },
    { id: 'dental', en: 'Dental', ar: 'أسنان' },
    { id: 'obgyn', en: 'OB/GYN', ar: 'نساء وتوليد' },
    { id: 'vascular', en: 'Vascular', ar: 'أوعية دموية' },
    { id: 'ortho', en: 'Ortho', ar: 'عظام' },
    { id: 'neuro', en: 'Neuro', ar: 'مخ وأعصاب' },
    { id: 'pain', en: 'Pain Mgmt', ar: 'علاج الألم' },
    { id: 'ent', en: 'ENT', ar: 'أنف وأذن' },
  ];

  const areas = [
    { id: 'all', en: 'All Areas', ar: 'كل المناطق' },
    { id: 'Al Shorouk', en: 'Al Shorouk', ar: 'الشروق' },
    { id: '5th Settlement', en: '5th Settlement', ar: 'التجمع الخامس' },
    { id: 'Mohandessin', en: 'Mohandessin', ar: 'المهندسين' },
  ];

  const filtered = specialists.filter((d) => {
    const matchSpec = specFilter === 'all' || d.specialtyTag === specFilter;
    const matchArea = areaFilter === 'all' || d.area.en === areaFilter;
    const q = query.trim().toLowerCase();
    const matchQuery =
      !q ||
      d.name.en.toLowerCase().includes(q) ||
      d.name.ar.includes(q) ||
      d.specialty.en.toLowerCase().includes(q) ||
      d.facility.en.toLowerCase().includes(q);
    return matchSpec && matchArea && matchQuery;
  });

  const activeApts = appointments.filter((a) => a.status === 'confirmed');

  return (
    <div className="space-y-3 pb-6">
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
            {lang === 'ar' ? 'احجز دكتورك في شبكة جينيسيس' : 'Book Verified GPN Clinics'}
          </p>
          <p className={`text-[10px] ${mutedText}`}>
            {lang === 'ar' ? 'أكتر من ٤,٨٧٢ دكتور وعيادة معتمدة' : '4,872+ Genesis GPN Network'}
          </p>
        </div>
      </div>

      {activeApts.length > 0 && (
        <div className="flex items-center justify-between rounded-2xl border border-emerald-500/30 bg-emerald-500/10 px-3 py-2 text-[11px]">
          <div className="flex items-center gap-2 font-bold text-emerald-500">
            <CalendarCheck className="h-4 w-4" />
            <span>
              {lang === 'ar'
                ? `عندك ${activeApts.length} حجز متأكد (${activeApts[0].doctor.name.ar})`
                : `${activeApts.length} Confirmed Visit (${activeApts[0].doctor.name.en})`}
            </span>
          </div>
          <span className="font-mono text-[10px] font-bold opacity-80">{activeApts[0].id}</span>
        </div>
      )}

      <div className={`flex items-center gap-2 rounded-2xl border px-3 py-2 ${cardSurface}`}>
        <Search className="h-4 w-4 text-[#008080]" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={lang === 'ar' ? 'دوّر باسم الدكتور أو التخصص...' : 'Search doctor, specialty, or clinic...'}
          className="w-full bg-transparent text-xs outline-none placeholder:opacity-55"
        />
      </div>

      <div className="no-scrollbar flex gap-1.5 overflow-x-auto pb-0.5">
        {specialties.map((s) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setSpecFilter(s.id)}
            className={`shrink-0 rounded-full px-3 py-1 text-[10px] font-bold transition ${
              specFilter === s.id
                ? 'bg-[#008080] text-white shadow'
                : isVip
                ? 'bg-white/10 text-slate-300'
                : 'bg-white text-slate-600 shadow-sm'
            }`}
          >
            {s[lang]}
          </button>
        ))}
      </div>

      <div className="no-scrollbar flex gap-1.5 overflow-x-auto pb-0.5">
        {areas.map((a) => (
          <button
            key={a.id}
            type="button"
            onClick={() => setAreaFilter(a.id)}
            className={`shrink-0 rounded-lg border px-2.5 py-1 text-[10px] font-bold transition ${
              areaFilter === a.id
                ? 'border-[#F28C28] bg-[#F28C28]/15 text-[#F28C28]'
                : 'border-current/10 opacity-70'
            }`}
          >
            {a[lang]}
          </button>
        ))}
      </div>

      <div className="space-y-3">
        {filtered.map((doc) => {
          const payable = isVip ? Math.round(doc.feeEgp * (1 - doc.vipDiscountPct / 100)) : doc.feeEgp;
          return (
            <div key={doc.id} className={`overflow-hidden rounded-2xl border p-3.5 ${cardSurface}`}>
              <div className="flex items-start gap-3">
                <img
                  src={doc.avatarUrl}
                  alt={doc.name[lang]}
                  onClick={() => onSelectDoctor(doc)}
                  className="h-14 w-14 shrink-0 cursor-pointer rounded-2xl border border-[#008080]/30 object-cover shadow"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex items-start justify-between gap-1">
                    <button
                      type="button"
                      onClick={() => onSelectDoctor(doc)}
                      className="text-start text-xs font-extrabold hover:underline"
                    >
                      {doc.name[lang]}
                    </button>
                    <span className="inline-flex shrink-0 items-center gap-0.5 rounded-full bg-amber-500/15 px-1.5 py-0.5 text-[9px] font-extrabold text-amber-500">
                      <Star className="h-2.5 w-2.5 fill-amber-500" />
                      {doc.rating.toFixed(1)}
                    </span>
                  </div>
                  <p className="text-[10px] font-semibold text-[#008080]">{doc.specialty[lang]}</p>
                  <p className={`mt-0.5 flex items-center gap-1 truncate text-[10px] ${mutedText}`}>
                    <MapPin className="h-2.5 w-2.5 shrink-0 text-[#F28C28]" />
                    <span>{doc.address[lang]}</span>
                  </p>
                </div>
              </div>

              <div className="mt-2.5 flex items-center justify-between rounded-xl bg-current/[0.04] px-2.5 py-1.5 text-[10px]">
                <div>
                  <span className="opacity-60">{lang === 'ar' ? 'سعر الكشف: ' : 'Fee: '}</span>
                  {isVip && <span className="line-through opacity-50">{doc.feeEgp}</span>}{' '}
                  <span className="font-mono font-extrabold text-[#008080]">
                    {payable} {lang === 'ar' ? 'ج.م' : 'EGP'}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    onOpenContact({
                      name: doc.name,
                      role: doc.specialty,
                      avatarUrl: doc.avatarUrl,
                      phone: doc.phone,
                      location: doc.address,
                      initialChannel: 'call',
                    })
                  }
                  className="flex items-center gap-1 font-bold text-[#F28C28]"
                >
                  <Phone className="h-3 w-3" />
                  <span>{lang === 'ar' ? 'كلم العيادة' : 'Contact'}</span>
                </button>
              </div>

              <div className="mt-2.5 grid grid-cols-3 gap-1.5">
                {doc.slots.map((slot) => (
                  <button
                    key={slot.id}
                    type="button"
                    disabled={!slot.available}
                    onClick={() => onSelectDoctor(doc)}
                    className={`rounded-xl border py-1.5 text-center transition active:scale-95 ${
                      !slot.available
                        ? 'cursor-not-allowed border-current/10 opacity-35 line-through'
                        : 'border-[#008080]/30 bg-[#008080]/10 hover:bg-[#008080] hover:text-white'
                    }`}
                  >
                    <p className="text-[9px] font-extrabold">{slot.day[lang]}</p>
                    <p className="font-mono text-[9px]">{slot.time[lang]}</p>
                  </button>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
