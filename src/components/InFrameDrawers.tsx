import React, { useEffect, useState } from 'react';
import {
  CalendarCheck,
  CheckCircle2,
  CreditCard,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  PhoneOff,
  QrCode,
  Send,
  ShieldCheck,
  Star,
  Stethoscope,
  Video,
  X,
} from 'lucide-react';
import { ActiveAppointment, ClubTier, ContactTarget, Lang, Specialist } from '../types';

interface InFrameDoctorDrawerProps {
  doc: Specialist | null;
  lang: Lang;
  tier: ClubTier;
  onClose: () => void;
  onConfirmBooking: (
    doc: Specialist,
    slotLabel: string,
    visitType: 'in_clinic' | 'video',
    paymentMethod: 'vip_pass' | 'paymob' | 'cash'
  ) => ActiveAppointment;
  onOpenContact: (target: ContactTarget) => void;
  onUpgradeClick: () => void;
}

export const InFrameDoctorDrawer: React.FC<InFrameDoctorDrawerProps> = ({
  doc,
  lang,
  tier,
  onClose,
  onConfirmBooking,
  onOpenContact,
  onUpgradeClick,
}) => {
  const [selectedSlotId, setSelectedSlotId] = useState<string>('s1');
  const [visitType, setVisitType] = useState<'in_clinic' | 'video'>('in_clinic');
  const [paymentMethod, setPaymentMethod] = useState<'vip_pass' | 'paymob' | 'cash'>(
    tier === 'vip' ? 'vip_pass' : 'paymob'
  );
  const [confirmedTicket, setConfirmedTicket] = useState<ActiveAppointment | null>(null);

  useEffect(() => {
    setConfirmedTicket(null);
    setSelectedSlotId('s1');
    setVisitType('in_clinic');
    setPaymentMethod(tier === 'vip' ? 'vip_pass' : 'paymob');
  }, [doc, tier]);

  if (!doc) return null;

  const isVip = tier === 'vip';
  const mutedText = isVip ? 'text-slate-400' : 'text-slate-500';
  const payableFee = isVip ? Math.round(doc.feeEgp * (1 - doc.vipDiscountPct / 100)) : doc.feeEgp;
  const vipSavings = doc.feeEgp - payableFee;
  const chosenSlot = doc.slots.find((s) => s.id === selectedSlotId) || doc.slots[0];

  const handleConfirm = () => {
    const ticket = onConfirmBooking(
      doc,
      `${chosenSlot.day[lang]} ${chosenSlot.time[lang]}`,
      visitType,
      paymentMethod
    );
    setConfirmedTicket(ticket);
  };

  return (
    <div className="absolute inset-0 z-40 flex items-end bg-black/65 backdrop-blur-sm">
      <div
        className={`no-scrollbar max-h-[92%] w-full overflow-y-auto rounded-t-[30px] border-t p-4 shadow-2xl ${
          isVip ? 'border-[#C5A059]/40 bg-[#0B161E] text-white' : 'border-slate-200 bg-white text-slate-900'
        }`}
      >
        {confirmedTicket ? (
          <div className="space-y-3.5 py-1">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 px-3 py-1 text-[10px] font-extrabold text-emerald-400">
                <CheckCircle2 className="h-3.5 w-3.5" />
                {lang === 'ar' ? 'حجزك اتأكد خلاص' : 'BOOKING CONFIRMED'}
              </span>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="rounded-full p-1 opacity-70 hover:opacity-100"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-current/10 bg-current/[0.03] p-3">
              <img
                src={doc.avatarUrl}
                alt={doc.name[lang]}
                className="h-14 w-14 rounded-2xl object-cover"
              />
              <div>
                <h4 className="text-sm font-extrabold">{doc.name[lang]}</h4>
                <p className="text-[11px] font-semibold text-[#008080]">{doc.specialty[lang]}</p>
                <p className="mt-0.5 font-mono text-[10px] text-[#F28C28]">
                  {confirmedTicket.slotLabel} •{' '}
                  {confirmedTicket.visitType === 'video'
                    ? lang === 'ar'
                      ? 'كشف فيديو أونلاين'
                      : 'Genesis HD Video'
                    : lang === 'ar'
                    ? 'كشف في العيادة'
                    : 'In-Clinic'}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#008080]/30 bg-gradient-to-br from-[#0A5C66]/15 to-transparent p-3.5">
              <div className="rounded-xl bg-white p-2 text-[#081117]">
                <QrCode className="h-16 w-16 stroke-[1.6]" />
              </div>
              <div className="flex-1 text-xs">
                <p className="font-mono text-xs font-extrabold text-[#F28C28]">{confirmedTicket.id}</p>
                <p className="mt-1 text-[11px] font-bold">
                  {lang === 'ar' ? 'الحساب:' : 'Paid / Due:'}{' '}
                  <span className="font-mono text-[#008080]">{confirmedTicket.paidEgp} EGP</span>
                </p>
                <p className={`mt-1 text-[10px] ${mutedText}`}>
                  {lang === 'ar'
                    ? 'حجزك اتحفظ في ملفي الطبي وبعتنالك التذكرة ع الواتساب.'
                    : 'Saved to Active Visits & WhatsApp confirmation queued.'}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() =>
                  onOpenContact({
                    name: doc.name,
                    role: doc.specialty,
                    avatarUrl: doc.avatarUrl,
                    phone: doc.phone,
                    location: doc.address,
                    initialChannel: 'directions',
                  })
                }
                className="flex items-center justify-center gap-1.5 rounded-2xl border border-current/15 py-2.5 text-xs font-bold"
              >
                <MapPin className="h-3.5 w-3.5 text-[#F28C28]" />
                <span>{lang === 'ar' ? 'مكان العيادة' : 'Clinic Map'}</span>
              </button>
              <button
                type="button"
                onClick={onClose}
                className="flex items-center justify-center gap-1.5 rounded-2xl bg-gradient-to-r from-[#0A5C66] to-[#008080] py-2.5 text-xs font-extrabold text-white"
              >
                <CalendarCheck className="h-3.5 w-3.5" />
                <span>{lang === 'ar' ? 'تمام' : 'Done'}</span>
              </button>
            </div>
          </div>
        ) : (
          <>
            <div className="relative h-28 w-full overflow-hidden rounded-2xl">
              <img src={doc.clinicPhotoUrl} alt={doc.facility[lang]} className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close"
                className="absolute right-2.5 top-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-black/60 text-white backdrop-blur-md"
              >
                <X className="h-4 w-4" />
              </button>
              <span className="absolute bottom-2 left-3 rounded-full bg-emerald-500/90 px-2 py-0.5 text-[9px] font-extrabold text-white">
                {doc.accreditation}
              </span>
            </div>

            <div className="mt-3 flex items-center justify-between gap-2.5 px-1">
              <div className="flex min-w-0 flex-1 items-center gap-3">
                <img
                  src={doc.avatarUrl}
                  alt={doc.name[lang]}
                  className="h-14 w-14 shrink-0 rounded-2xl border-2 border-[#008080]/30 object-cover shadow-md"
                />
                <div className="min-w-0 flex-1">
                  <h4 className="truncate text-sm font-extrabold leading-tight">{doc.name[lang]}</h4>
                  <p className={`mt-0.5 truncate text-[11px] font-semibold ${isVip ? 'text-[#E8C97A]' : 'text-[#008080]'}`}>
                    {doc.specialty[lang]}
                  </p>
                </div>
              </div>
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-amber-500/15 px-2 py-1 text-[10px] font-extrabold text-amber-500">
                <Star className="h-3 w-3 fill-amber-500" />
                {doc.rating.toFixed(1)} ({doc.reviews})
              </span>
            </div>

            <p className={`mt-2.5 text-[11px] leading-relaxed ${mutedText}`}>{doc.bio[lang]}</p>
            <div className="mt-2 rounded-xl border border-current/10 bg-current/[0.03] px-3 py-1.5 text-[10px] italic">
              {doc.reviewQuote[lang]}
            </div>

            <div className="mt-2.5 rounded-2xl border border-current/10 p-2.5">
              <div className="flex items-start gap-2 text-[10px]">
                <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F28C28]" />
                <span>{doc.address[lang]}</span>
              </div>
              <div className="mt-2 grid grid-cols-3 gap-1.5">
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
                  className="flex items-center justify-center gap-1 rounded-xl bg-[#008080]/15 py-1.5 text-[10px] font-bold text-[#008080]"
                >
                  <Phone className="h-3 w-3" />
                  <span>{lang === 'ar' ? 'كلمهم' : 'Call'}</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onOpenContact({
                      name: doc.name,
                      role: doc.specialty,
                      avatarUrl: doc.avatarUrl,
                      phone: doc.phone,
                      location: doc.address,
                      initialChannel: 'whatsapp',
                    })
                  }
                  className="flex items-center justify-center gap-1 rounded-xl bg-emerald-500/15 py-1.5 text-[10px] font-bold text-emerald-500"
                >
                  <MessageCircle className="h-3 w-3" />
                  <span>{lang === 'ar' ? 'واتساب' : 'WhatsApp'}</span>
                </button>
                <button
                  type="button"
                  onClick={() =>
                    onOpenContact({
                      name: doc.name,
                      role: doc.specialty,
                      avatarUrl: doc.avatarUrl,
                      phone: doc.phone,
                      location: doc.address,
                      initialChannel: 'directions',
                    })
                  }
                  className="flex items-center justify-center gap-1 rounded-xl bg-[#F28C28]/15 py-1.5 text-[10px] font-bold text-[#F28C28]"
                >
                  <Navigation className="h-3 w-3" />
                  <span>{lang === 'ar' ? 'العنوان' : 'Map'}</span>
                </button>
              </div>
            </div>

            <div className="mt-2.5 grid grid-cols-2 gap-1.5 rounded-xl bg-current/[0.05] p-1 text-[10px] font-bold">
              <button
                type="button"
                onClick={() => setVisitType('in_clinic')}
                className={`flex items-center justify-center gap-1 rounded-lg py-1.5 ${
                  visitType === 'in_clinic' ? 'bg-[#008080] text-white' : 'opacity-70'
                }`}
              >
                <Stethoscope className="h-3 w-3" />
                <span>{lang === 'ar' ? 'كشف في العيادة' : 'In-Clinic Visit'}</span>
              </button>
              <button
                type="button"
                onClick={() => setVisitType('video')}
                className={`flex items-center justify-center gap-1 rounded-lg py-1.5 ${
                  visitType === 'video' ? 'bg-[#F28C28] text-white' : 'opacity-70'
                }`}
              >
                <Video className="h-3 w-3" />
                <span>{lang === 'ar' ? 'كشف فيديو' : 'Video Consult'}</span>
              </button>
            </div>

            <div className="mt-2.5 grid grid-cols-3 gap-2">
              {doc.slots.map((slot) => {
                const selected = slot.id === selectedSlotId;
                return (
                  <button
                    key={slot.id}
                    type="button"
                    disabled={!slot.available}
                    onClick={() => setSelectedSlotId(slot.id)}
                    className={`rounded-xl border py-1.5 text-center transition ${
                      !slot.available
                        ? 'cursor-not-allowed border-current/10 opacity-35 line-through'
                        : selected
                        ? 'border-[#F28C28] bg-[#F28C28] text-white shadow-md'
                        : 'border-current/15 bg-current/[0.03]'
                    }`}
                  >
                    <p className="text-[10px] font-extrabold">{slot.day[lang]}</p>
                    <p className="font-mono text-[9px]">{slot.time[lang]}</p>
                  </button>
                );
              })}
            </div>

            <div className="mt-2.5 flex items-center gap-1.5 text-[10px] font-bold">
              {(
                [
                  ...(isVip ? [{ id: 'vip_pass' as const, en: 'VIP Pass', ar: 'كارت VIP' }] : []),
                  { id: 'paymob' as const, en: 'Paymob Card', ar: 'بالكارت Paymob' },
                  { id: 'cash' as const, en: 'Cash at Clinic', ar: 'ادفع في العيادة' },
                ]
              ).map((pm) => (
                <button
                  key={pm.id}
                  type="button"
                  onClick={() => setPaymentMethod(pm.id)}
                  className={`flex flex-1 items-center justify-center gap-1 rounded-xl border py-1.5 ${
                    paymentMethod === pm.id
                      ? 'border-[#008080] bg-[#008080]/15 text-[#008080]'
                      : 'border-current/10 opacity-70'
                  }`}
                >
                  <CreditCard className="h-3 w-3" />
                  <span>{pm[lang]}</span>
                </button>
              ))}
            </div>

            {!isVip && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onUpgradeClick();
                }}
                className="mt-2 flex w-full items-center justify-between rounded-xl border border-[#C5A059]/40 bg-[#C5A059]/10 px-3 py-1.5 text-[10px] font-bold text-[#B68938]"
              >
                <span>
                  {lang === 'ar'
                    ? `تقدر توفّر ${vipSavings} ج.م في الكشف ده مع VIP`
                    : `Save ${vipSavings} EGP on this visit with VIP`}
                </span>
                <span className="underline">{lang === 'ar' ? 'اشترك دلوقتي' : 'Upgrade →'}</span>
              </button>
            )}

            <div className="mt-3 flex items-center justify-between gap-3 border-t border-current/10 pt-3">
              <div>
                {isVip && <span className="text-[10px] line-through opacity-50">{doc.feeEgp} EGP</span>}
                <p className="font-mono text-sm font-extrabold text-[#008080]">
                  {payableFee} {lang === 'ar' ? 'ج.م' : 'EGP'}{' '}
                  {isVip && <span className="text-[10px] text-[#F28C28]">(-{doc.vipDiscountPct}%)</span>}
                </p>
              </div>
              <button
                type="button"
                onClick={handleConfirm}
                className="flex flex-1 items-center justify-center gap-1.5 rounded-2xl bg-gradient-to-r from-[#0A5C66] to-[#008080] py-3 text-xs font-extrabold text-white shadow-lg shadow-[#008080]/30 transition active:scale-95"
              >
                <Stethoscope className="h-4 w-4" />
                <span>{lang === 'ar' ? 'أكّد الحجز (+٢٥٠ نقطة)' : 'Confirm Booking (+250 XP)'}</span>
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

interface InFrameContactDrawerProps {
  target: ContactTarget | null;
  lang: Lang;
  tier: ClubTier;
  onClose: () => void;
  onCelebrate: (msg: string, xp?: number) => void;
}

export const InFrameContactDrawer: React.FC<InFrameContactDrawerProps> = ({
  target,
  lang,
  tier,
  onClose,
  onCelebrate,
}) => {
  const [channel, setChannel] = useState<'call' | 'whatsapp' | 'directions'>('call');
  const [callSeconds, setCallSeconds] = useState(0);
  const [waDraft, setWaDraft] = useState('');
  const [waSent, setWaSent] = useState(false);

  useEffect(() => {
    if (target?.initialChannel) setChannel(target.initialChannel);
    setCallSeconds(0);
    setWaSent(false);
    setWaDraft('');
  }, [target]);

  useEffect(() => {
    if (!target || channel !== 'call') return;
    const t = setInterval(() => setCallSeconds((s) => s + 1), 1000);
    return () => clearInterval(t);
  }, [target, channel]);

  if (!target) return null;
  const isVip = tier === 'vip';
  const mm = String(Math.floor(callSeconds / 60)).padStart(2, '0');
  const ss = String(callSeconds % 60).padStart(2, '0');

  return (
    <div className="absolute inset-0 z-50 flex items-end bg-black/70 backdrop-blur-sm">
      <div
        className={`w-full rounded-t-[30px] border-t p-5 shadow-2xl ${
          isVip ? 'border-[#C5A059]/40 bg-[#0B161E] text-white' : 'border-slate-200 bg-white text-slate-900'
        }`}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <img src={target.avatarUrl} alt={target.name[lang]} className="h-11 w-11 rounded-2xl object-cover" />
            <div>
              <h4 className="text-xs font-extrabold">{target.name[lang]}</h4>
              <p className="text-[10px] opacity-70">{target.role[lang]}</p>
            </div>
          </div>
          <button type="button" onClick={onClose} className="rounded-full p-1 opacity-70 hover:opacity-100">
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-3 grid grid-cols-3 gap-1.5 rounded-xl bg-current/[0.06] p-1 text-[10px] font-bold">
          <button
            type="button"
            onClick={() => setChannel('call')}
            className={`rounded-lg py-1.5 ${channel === 'call' ? 'bg-[#008080] text-white' : 'opacity-70'}`}
          >
            {lang === 'ar' ? 'مكالمة جوه التطبيق' : 'In-App Call'}
          </button>
          <button
            type="button"
            onClick={() => setChannel('whatsapp')}
            className={`rounded-lg py-1.5 ${channel === 'whatsapp' ? 'bg-emerald-600 text-white' : 'opacity-70'}`}
          >
            {lang === 'ar' ? 'ابعت واتساب' : 'WhatsApp'}
          </button>
          <button
            type="button"
            onClick={() => setChannel('directions')}
            className={`rounded-lg py-1.5 ${channel === 'directions' ? 'bg-[#F28C28] text-white' : 'opacity-70'}`}
          >
            {lang === 'ar' ? 'العنوان ع الخريطة' : 'Location'}
          </button>
        </div>

        {channel === 'call' && (
          <div className="mt-4 flex flex-col items-center rounded-2xl border border-current/10 bg-current/[0.03] p-5 text-center">
            <div className="relative">
              <span className="animate-pulse-ring absolute inset-0 rounded-full bg-emerald-500/40" />
              <img
                src={target.avatarUrl}
                alt=""
                className="relative h-20 w-20 rounded-full border-2 border-emerald-400 object-cover"
              />
            </div>
            <p className="mt-3 font-mono text-xs font-extrabold text-emerald-400">
              {callSeconds < 2
                ? lang === 'ar'
                  ? 'بنوصلك دلوقتي...'
                  : 'CONNECTING LINE...'
                : `CONNECTED • ${mm}:${ss}`}
            </p>
            <p className="mt-1 font-mono text-[11px] opacity-70">{target.phone}</p>
            <button
              type="button"
              onClick={onClose}
              className="mt-4 flex h-11 w-11 items-center justify-center rounded-full bg-red-600 text-white shadow-lg"
            >
              <PhoneOff className="h-4 w-4" />
            </button>
          </div>
        )}

        {channel === 'whatsapp' && (
          <div className="mt-4 space-y-3 rounded-2xl border border-emerald-500/30 bg-emerald-500/5 p-3.5">
            <div className="flex items-center gap-1.5 text-[10px] font-bold text-emerald-500">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>
                {lang === 'ar'
                  ? 'واتساب جينيسيس المعتمد • كلامك بيتسجل في ملفك'
                  : 'Official Genesis WhatsApp Desk • Encrypted'}
              </span>
            </div>
            {waSent ? (
              <div className="flex items-center gap-2 rounded-xl bg-emerald-500/20 p-3 text-xs font-bold text-emerald-400">
                <CheckCircle2 className="h-4 w-4 shrink-0" />
                <span>
                  {lang === 'ar'
                    ? 'رسالتك اتبعتت لعيادات جينيسيس وهيردوا عليك حالاً!'
                    : 'Sent via Official Genesis WhatsApp Desk!'}
                </span>
              </div>
            ) : (
              <div className="flex gap-2">
                <input
                  value={waDraft}
                  onChange={(e) => setWaDraft(e.target.value)}
                  placeholder={lang === 'ar' ? 'اكتب رسالتك السريعة هنا...' : 'Quick message to clinic desk...'}
                  className="flex-1 rounded-xl border border-current/15 bg-transparent px-3 py-2 text-xs outline-none"
                />
                <button
                  type="button"
                  onClick={() => {
                    setWaSent(true);
                    onCelebrate(
                      lang === 'ar' ? 'بعتنا رسالتك على واتساب ع طول' : 'WhatsApp Message Dispatched In-App',
                      50
                    );
                  }}
                  className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-600 text-white"
                >
                  <Send className="h-3.5 w-3.5" />
                </button>
              </div>
            )}
          </div>
        )}

        {channel === 'directions' && (
          <div className="mt-4 rounded-2xl border border-current/10 bg-current/[0.04] p-4">
            <div className="relative flex h-28 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-[#0A5C66]/30 to-[#008080]/10">
              <div className="absolute inset-0 opacity-25 [background-image:linear-gradient(to_right,#888_1px,transparent_1px),linear-gradient(to_bottom,#888_1px,transparent_1px)] [background-size:20px_20px]" />
              <div className="relative flex items-center gap-2 rounded-full bg-[#0A5C66] px-3 py-1.5 text-[11px] font-bold text-white shadow-lg">
                <MapPin className="h-3.5 w-3.5 text-[#F28C28]" />
                <span>Clinic Map Pin</span>
              </div>
            </div>
            <p className="mt-2.5 text-xs font-bold">{target.location[lang]}</p>
            <p className="mt-0.5 font-mono text-[10px] opacity-70">Tel: {target.phone}</p>
          </div>
        )}
      </div>
    </div>
  );
};
