import React, { useState } from 'react';
import {
  ArrowLeft,
  Mic,
  PhoneOff,
  Pill,
  Sparkles,
  Star,
  Video,
  Zap,
} from 'lucide-react';
import { SPECIALISTS } from '../data/mockData';
import { ClubTier, Lang, Specialist } from '../types';

interface VideoConsultViewProps {
  lang: Lang;
  tier: ClubTier;
  onBack: () => void;
  onOpenPharmacyWithRx: () => void;
  onCelebrate: (msg: string, xp?: number) => void;
}

export const VideoConsultView: React.FC<VideoConsultViewProps> = ({
  lang,
  tier,
  onBack,
  onOpenPharmacyWithRx,
  onCelebrate,
}) => {
  const [selectedTag, setSelectedTag] = useState('postop');
  const [activeCallDoc, setActiveCallDoc] = useState<Specialist | null>(null);
  const [rxReceived, setRxReceived] = useState(false);

  const isVip = tier === 'vip';
  const cardSurface = isVip
    ? 'bg-[#0F1E27]/95 border-[#C5A059]/30 text-white'
    : 'bg-white border-teal-900/10 text-slate-900 shadow-sm';
  const mutedText = isVip ? 'text-slate-400' : 'text-slate-500';

  const symptomTags = [
    { id: 'postop', en: 'Post-Op Check', ar: 'متابعة بعد العملية' },
    { id: 'labs', en: 'Lab Result Review', ar: 'قراية تحاليل' },
    { id: 'dental', en: 'Dental Plan', ar: 'استشارة أسنان' },
    { id: 'refill', en: 'Rx Renewal', ar: 'تجديد علاج' },
  ];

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
            {lang === 'ar' ? 'كشف فيديو أونلاين مع دكتورك' : 'Genesis HD Teleconsultation'}
          </p>
          <p className={`text-[10px] ${mutedText}`}>
            {lang === 'ar' ? 'صوت وصورة واضحة • والروشتة بتتبعت أوتوماتيك' : 'Live AR/EN Captions • Instant e-Rx'}
          </p>
        </div>
      </div>

      <div className="relative overflow-hidden rounded-3xl border border-[#F28C28]/40 bg-gradient-to-br from-[#0A5C66] via-[#0B3C49] to-[#081117] p-4 text-white shadow-xl">
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-2.5 py-1 text-[10px] font-extrabold text-emerald-300">
            <Zap className="h-3 w-3 text-[#F28C28]" />
            {lang === 'ar' ? 'دكتور فاضي يرد في أقل من دقيقة' : 'ON-CALL DOCTOR IN < 60s'}
          </span>
          <div className="flex -space-x-2">
            {[SPECIALISTS[0].avatarUrl, SPECIALISTS[2].avatarUrl, SPECIALISTS[4].avatarUrl].map((src, i) => (
              <img key={i} src={src} alt="" className="h-7 w-7 rounded-full border border-emerald-400 object-cover" />
            ))}
          </div>
        </div>

        <h3 className="mt-2.5 text-sm font-extrabold">
          {lang === 'ar' ? 'كلّم دكتور ع طول صوت وصورة' : 'Instant Family & Travel Physician Line'}
        </h3>
        <p className="mt-1 text-[11px] text-slate-300">
          {lang === 'ar'
            ? 'اختار سبب الكشف وادخل المكالمة حالاً (مجاناً لأعضاء VIP)'
            : 'Pick your reason below and join encrypted Genesis HD room (Included in VIP)'}
        </p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          {symptomTags.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setSelectedTag(t.id)}
              className={`rounded-full px-2.5 py-1 text-[10px] font-bold transition ${
                selectedTag === t.id ? 'bg-[#F28C28] text-white' : 'bg-white/10 text-slate-200'
              }`}
            >
              {t[lang]}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => {
            setRxReceived(false);
            setActiveCallDoc(SPECIALISTS[2]);
          }}
          className="mt-3.5 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#F28C28] to-[#D97411] py-2.5 text-xs font-extrabold text-white shadow-lg transition active:scale-95"
        >
          <Video className="h-4 w-4" />
          <span>{lang === 'ar' ? 'ابدأ مكالمة الفيديو دلوقتي' : 'Start Instant Video Call Now'}</span>
        </button>
      </div>

      <h4 className={`text-[10px] font-extrabold uppercase tracking-wider ${mutedText}`}>
        {lang === 'ar' ? 'دكاترة متاحين فيديو النهارده' : 'Consultants Available for Video Today'}
      </h4>

      <div className="space-y-2.5">
        {SPECIALISTS.slice(0, 4).map((doc) => (
          <div key={doc.id} className={`flex items-center justify-between rounded-2xl border p-3 ${cardSurface}`}>
            <div className="flex items-center gap-2.5">
              <div className="relative">
                <img src={doc.avatarUrl} alt={doc.name[lang]} className="h-12 w-12 rounded-2xl object-cover" />
                <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full border-2 border-white bg-emerald-500" />
              </div>
              <div>
                <p className="text-xs font-extrabold">{doc.name[lang]}</p>
                <p className="text-[10px] text-[#008080]">{doc.specialty[lang]}</p>
                <div className="mt-0.5 flex items-center gap-1.5 text-[9px] opacity-75">
                  <span className="flex items-center gap-0.5 text-amber-500">
                    <Star className="h-2.5 w-2.5 fill-amber-500" /> {doc.rating.toFixed(1)}
                  </span>
                  <span>• {doc.languages.join(' / ')}</span>
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setRxReceived(false);
                setActiveCallDoc(doc);
              }}
              className="rounded-xl bg-[#0A5C66] px-3 py-2 text-[10px] font-extrabold text-white shadow transition active:scale-95"
            >
              {lang === 'ar' ? 'اتصل فيديو' : 'Join HD'}
            </button>
          </div>
        ))}
      </div>

      {activeCallDoc && (
        <div className="absolute inset-0 z-50 flex flex-col justify-between bg-gradient-to-b from-[#0C212A] via-[#09161D] to-[#050B0F] p-5 text-white">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-2.5 py-1 text-[10px] font-bold text-emerald-300">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              GENESIS HD • E2EE
            </span>
            <span className="font-mono text-[11px] opacity-80">01:18</span>
          </div>

          <div className="flex flex-col items-center text-center">
            <div className="relative">
              <img
                src={activeCallDoc.avatarUrl}
                alt={activeCallDoc.name[lang]}
                className="h-28 w-28 rounded-3xl border-2 border-[#C5A059] object-cover shadow-2xl"
              />
              <span className="absolute -bottom-2 left-1/2 -translate-x-1/2 rounded-full bg-[#0A5C66] px-2.5 py-0.5 text-[9px] font-bold">
                {activeCallDoc.languages.join(' • ')}
              </span>
            </div>
            <h4 className="mt-4 text-base font-extrabold">{activeCallDoc.name[lang]}</h4>
            <p className="text-xs text-slate-300">{activeCallDoc.specialty[lang]}</p>

            <div className="mt-4 w-full rounded-2xl border border-white/10 bg-black/45 p-3 text-[11px] text-slate-200">
              <span className="font-bold text-[#E8C97A]">
                {lang === 'ar' ? 'كلام الدكتور: ' : 'Live AI Caption: '}
              </span>
              {lang === 'ar'
                ? '«بصيت على تحاليلك في الملف الطبي وكله مطمئن جداً، وهبعتلك الروشتة دلوقتي حالاً.»'
                : '“I reviewed your AccuLab report in the Vault. Sending your digital e-Prescription right now.”'}
            </div>

            {!rxReceived ? (
              <button
                type="button"
                onClick={() => {
                  setRxReceived(true);
                  onCelebrate(
                    lang === 'ar' ? 'وصلتك روشتة جديدة من الدكتور (+١٥٠ نقطة)' : 'Digital e-Prescription Received (+150 XP)',
                    150
                  );
                }}
                className="mt-3 flex items-center gap-1.5 rounded-full border border-[#F28C28]/40 bg-[#F28C28]/20 px-3 py-1.5 text-[10px] font-bold text-[#FFB876]"
              >
                <Sparkles className="h-3 w-3" />
                <span>{lang === 'ar' ? 'استلام روشتة الطبيب' : 'Receive Doctor’s Prescription'}</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setActiveCallDoc(null);
                  onOpenPharmacyWithRx();
                }}
                className="mt-3 flex w-full items-center justify-center gap-2 rounded-2xl bg-emerald-600 py-2.5 text-xs font-extrabold text-white shadow-lg"
              >
                <Pill className="h-4 w-4" />
                <span>
                  {lang === 'ar' ? 'اطلب الروشتة من الصيدلية دلوقتي' : 'Send e-Rx to GPN Pharmacy (30m)'}
                </span>
              </button>
            )}
          </div>

          <div className="flex items-center justify-center gap-4">
            <button type="button" className="flex h-12 w-12 items-center justify-center rounded-full bg-white/15">
              <Mic className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => setActiveCallDoc(null)}
              className="flex h-12 w-12 items-center justify-center rounded-full bg-red-600 shadow-lg shadow-red-600/40"
            >
              <PhoneOff className="h-5 w-5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
