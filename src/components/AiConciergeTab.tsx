import React, { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  BadgeCheck,
  Bot,
  Crown,
  Headset,
  Home,
  MapPin,
  MessageSquare,
  Mic,
  Phone,
  Pill,
  Plane,
  Send,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Star,
} from 'lucide-react';
import {
  AiControlConfig,
  AiQuickAction,
  AiScenarioId,
  ChatMessage,
  ClubTier,
  ContactTarget,
  Lang,
  Specialist,
} from '../types';

interface AiConciergeTabProps {
  lang: Lang;
  tier: ClubTier;
  messages: ChatMessage[];
  aiConfig?: AiControlConfig;
  onSendMessage: (rawText: string) => void;
  onTriggerScenario: (scenario: AiScenarioId) => void;
  onQuickAction: (action: AiQuickAction) => void;
  onSelectDoctor: (doc: Specialist) => void;
  onBookSpecialist: (doc: Specialist) => void;
  onOpenContact: (target: ContactTarget) => void;
  onRequestHandoff: () => void;
}

export const AiConciergeTab: React.FC<AiConciergeTabProps> = ({
  lang,
  tier,
  messages,
  aiConfig,
  onSendMessage,
  onTriggerScenario,
  onQuickAction,
  onSelectDoctor,
  onBookSpecialist,
  onOpenContact,
  onRequestHandoff,
}) => {
  const [input, setInput] = useState('');
  const [voiceActive, setVoiceActive] = useState(false);
  const threadEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    threadEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length]);

  const isVip = tier === 'vip';
  const mutedText = isVip ? 'text-slate-400' : 'text-slate-500';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;
    onSendMessage(input.trim());
    setInput('');
  };

  const scenarioPills: Array<{
    id: AiScenarioId;
    label: { en: string; ar: string };
    badge: string;
  }> = [
    { id: 'greeting', label: { en: 'Welcome', ar: 'سلام عليكم' }, badge: 'AR/EN' },
    { id: 'gps', label: { en: 'Nearby Doctor', ar: 'دكتور قريب مني' }, badge: 'Nearby' },
    { id: 'tourism', label: { en: 'Cairo Medical Trip', ar: 'رحلة علاج للقاهرة' }, badge: 'Travel' },
    { id: 'home_care', label: { en: 'Home Nurse Visit', ar: 'ممرضة لحد البيت' }, badge: '12m' },
    { id: 'rx_labs', label: { en: 'Meds & Labs', ar: 'روشتة وتحاليل' }, badge: '25m' },
    { id: 'vip_club', label: { en: 'Family VIP Plan', ar: 'باقة العائلة VIP' }, badge: '-40%' },
    { id: 'second_opinion', label: { en: 'Second Opinion', ar: 'رأي طبي تاني' }, badge: 'HD' },
    { id: 'post_op', label: { en: 'Post-Visit Check', ar: 'متابعة بعد الإجراء' }, badge: 'Care' },
    { id: 'emergency', label: { en: 'Urgent Symptoms', ar: 'أعراض طارئة' }, badge: '123' },
    { id: 'pii', label: { en: 'Payment Safety', ar: 'الدفع الآمن' }, badge: 'Safe' },
  ];

  const coordinatorTarget: ContactTarget = {
    name: { en: 'Sara El-Masry', ar: 'سارة المصري' },
    role: { en: 'Senior VIP Care Coordinator', ar: 'منسقة الرعاية VIP الأولى' },
    avatarUrl: './assets/avatars/coord_f1.jpg',
    phone: '01018032306',
    location: { en: 'Genesis VIP Desk • HMC Al Shorouk', ar: 'مكتب تنسيق VIP • مجمع هنا الشروق' },
  };

  return (
    <div className="flex h-full flex-col justify-between pb-2">
      <div
        className={`mb-2 flex items-center justify-between rounded-2xl border px-3 py-2 ${
          isVip ? 'border-[#C5A059]/30 bg-[#0F1E27]' : 'border-teal-900/10 bg-white shadow-sm'
        }`}
      >
        <div className="flex items-center gap-2">
          <div className="relative flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-[#0A5C66] to-[#008080] text-white">
            <Bot className="h-4 w-4" />
            <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-emerald-400" />
          </div>
          <div>
            <p className="text-xs font-extrabold">
              {aiConfig ? aiConfig.assistantTitle[lang] : lang === 'ar' ? 'مساعد جينيسيس الذكي' : 'Genesis AI Care Navigator'}
            </p>
            <p className={`text-[10px] ${mutedText}`}>
              {aiConfig
                ? aiConfig.welcomeBanner[lang]
                : lang === 'ar'
                ? 'توجيه وحجز سريع • مش بديل عن الكشف الطبي'
                : 'Clinical Safety Guard Active • Non-Diagnostic'}
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={onRequestHandoff}
          className="flex items-center gap-1 rounded-xl bg-[#F28C28]/15 px-2.5 py-1.5 text-[10px] font-bold text-[#F28C28] transition hover:bg-[#F28C28]/25"
        >
          <Headset className="h-3.5 w-3.5" />
          <span>{lang === 'ar' ? 'كلّم منسق بشري' : 'Human VIP'}</span>
        </button>
      </div>

      <div className="no-scrollbar mb-2 flex gap-1.5 overflow-x-auto pb-1">
        {scenarioPills.map((pill) => (
          <button
            key={pill.id}
            type="button"
            onClick={() => onTriggerScenario(pill.id)}
            className={`flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-bold transition active:scale-95 ${
              pill.id === 'emergency'
                ? 'border-red-500/30 bg-red-500/10 text-red-400'
                : isVip
                ? 'border-[#C5A059]/30 bg-[#132530] text-[#E8C97A]'
                : 'border-teal-700/20 bg-[#EBF4F4] text-[#0A5C66]'
            }`}
          >
            <Sparkles className="h-2.5 w-2.5" />
            <span>{pill.label[lang]}</span>
            <span className="rounded bg-black/15 px-1 font-mono text-[8px] opacity-80">{pill.badge}</span>
          </button>
        ))}
      </div>

      <div className="no-scrollbar flex-1 space-y-3 overflow-y-auto pr-0.5">
        {messages.map((msg) => {
          if (msg.role === 'emergency') {
            return (
              <div
                key={msg.id}
                className="rounded-2xl border-2 border-red-500 bg-gradient-to-br from-red-950/95 to-red-900/90 p-3.5 text-white shadow-xl"
              >
                <div className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-red-200">
                  <ShieldAlert className="h-4 w-4 animate-pulse text-red-300" />
                  <span>
                    {lang === 'ar'
                      ? 'تنبيه طوارئ فوري • سلامتك أولاً'
                      : 'EMERGENCY SAFETY ALERT'}
                  </span>
                </div>
                <p className="mt-2 text-xs font-medium leading-relaxed">{msg.text[lang]}</p>
                <div className="mt-3 flex gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        onOpenContact({
                          ...coordinatorTarget,
                          name: {
                            en: `Genesis Emergency Escalation (${aiConfig?.emergencyHotline || '123'})`,
                            ar: `خط طوارئ جينيسيس (${aiConfig?.emergencyHotline || '١٢٣'})`,
                          },
                          phone: aiConfig?.emergencyHotline || '123',
                          initialChannel: 'call',
                        })
                      }
                      className="inline-flex items-center gap-1 rounded-xl bg-white px-3 py-1.5 text-[11px] font-extrabold text-red-700"
                    >
                      <AlertTriangle className="h-3.5 w-3.5" />
                      {lang === 'ar'
                        ? `اطلب الإسعاف ${aiConfig?.emergencyHotline || '١٢٣'} حالاً`
                        : `Call Emergency ${aiConfig?.emergencyHotline || '123'} Now`}
                    </button>
                </div>
              </div>
            );
          }

          const isUser = msg.role === 'user';

          return (
            <div key={msg.id} className={`flex flex-col ${isUser ? 'items-end' : 'items-start'}`}>
              <div
                className={`max-w-[90%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed shadow-sm ${
                  isUser
                    ? isVip
                      ? 'bg-gradient-to-r from-[#C5A059] to-[#A67F38] font-semibold text-[#081117]'
                      : 'bg-[#0A5C66] text-white'
                    : msg.role === 'handoff'
                    ? 'border border-emerald-500/40 bg-emerald-500/15 text-emerald-200'
                    : isVip
                    ? 'border border-white/10 bg-[#132530] text-slate-100'
                    : 'border border-slate-200 bg-white text-slate-800'
                }`}
              >
                {msg.piiScrubbed && (
                  <div className="mb-1.5 flex items-center gap-1 rounded-lg bg-amber-500/20 px-2 py-1 text-[10px] font-bold text-amber-400">
                    <ShieldCheck className="h-3 w-3" />
                    <span>
                      {lang === 'ar'
                        ? 'أخفينا رقم الكارت أوتوماتيك عشان أمانك'
                        : 'Card Number Masked for Security'}
                    </span>
                  </div>
                )}

                {msg.role === 'handoff' && (
                  <div className="mb-2 flex items-center gap-2.5">
                    <img
                      src={coordinatorTarget.avatarUrl}
                      alt="Sara El-Masry"
                      className="h-9 w-9 rounded-full border border-emerald-400 object-cover"
                    />
                    <div>
                      <p className="text-xs font-extrabold">{coordinatorTarget.name[lang]}</p>
                      <p className="text-[10px] opacity-80">{coordinatorTarget.role[lang]}</p>
                    </div>
                  </div>
                )}

                <p>{msg.text[lang]}</p>

                {msg.caseRef && (
                  <div className="mt-2.5 flex items-center justify-between gap-2 rounded-xl bg-black/25 px-2.5 py-1.5">
                      <span className="font-mono text-[10px] font-bold text-[#E8C97A]">
                        {msg.caseRef} • &lt;{aiConfig?.handoffSlaMins ?? 5}m SLA
                      </span>
                    <button
                      type="button"
                      onClick={() => onOpenContact({ ...coordinatorTarget, initialChannel: 'call' })}
                      className="flex items-center gap-1 rounded-lg bg-emerald-500 px-2 py-1 text-[10px] font-extrabold text-white"
                    >
                      <Phone className="h-3 w-3" />
                      <span>{lang === 'ar' ? 'كلّمها دلوقتي' : 'Connect'}</span>
                    </button>
                  </div>
                )}
              </div>

              {msg.matchedProviders && (
                <div className="mt-2 w-full space-y-2">
                  {msg.matchedProviders.slice(0, 2).map((doc: Specialist) => (
                    <div
                      key={doc.id}
                      className={`rounded-2xl border p-3 ${
                        isVip
                          ? 'border-[#C5A059]/30 bg-[#0F1E27] text-white'
                          : 'border-teal-800/15 bg-white text-slate-900 shadow-sm'
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div
                          onClick={() => onSelectDoctor(doc)}
                          className="flex cursor-pointer items-center gap-2.5"
                        >
                          <img
                            src={doc.avatarUrl}
                            alt={doc.name[lang]}
                            className="h-11 w-11 rounded-2xl border border-[#C5A059]/40 object-cover"
                          />
                          <div>
                            <div className="flex items-center gap-1.5">
                              <span className="rounded-md bg-emerald-500/20 px-1.5 py-0.5 font-mono text-[9px] font-extrabold text-emerald-500">
                                GPS {doc.matchScore}%
                              </span>
                              <p className="text-xs font-extrabold hover:underline">{doc.name[lang]}</p>
                            </div>
                            <p className={`mt-0.5 text-[10px] ${mutedText}`}>{doc.facility[lang]}</p>
                          </div>
                        </div>
                        <span className="flex items-center gap-0.5 text-[10px] font-bold text-amber-500">
                          <Star className="h-3 w-3 fill-amber-500" />
                          {doc.rating.toFixed(1)}
                        </span>
                      </div>

                      <div className="mt-2 flex flex-wrap gap-1 text-[9px] font-semibold">
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#008080]/15 px-2 py-0.5 text-[#008080]">
                          <BadgeCheck className="h-2.5 w-2.5" />
                          <span>{doc.accreditation}</span>
                        </span>
                        <span className="inline-flex items-center gap-0.5 rounded-full bg-current/10 px-2 py-0.5">
                          <MapPin className="h-2.5 w-2.5" /> {doc.distanceKm} km
                        </span>
                      </div>

                      <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-current/10 pt-2">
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
                          className="flex items-center gap-1 rounded-xl border border-current/15 px-2.5 py-1 text-[10px] font-bold"
                        >
                          <Phone className="h-3 w-3 text-[#008080]" />
                          <span>{lang === 'ar' ? 'تواصل' : 'Contact'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onBookSpecialist(doc)}
                          className="rounded-xl bg-[#F28C28] px-3 py-1 text-[10px] font-extrabold text-white"
                        >
                          {lang === 'ar' ? 'احجز معاده' : 'Book Slot'}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {msg.tourismQuote && (
                <div
                  className={`mt-2 w-full rounded-2xl border p-3 ${
                    isVip
                      ? 'border-[#C5A059]/40 bg-[#0F1E27] text-white'
                      : 'border-teal-800/15 bg-white text-slate-900 shadow-sm'
                  }`}
                >
                  <div className="flex items-center gap-1.5 text-[10px] font-extrabold uppercase tracking-wider text-[#C5A059]">
                    <Plane className="h-3.5 w-3.5" />
                    <span>{msg.tourismQuote.pathway[lang]}</span>
                  </div>
                  <div className="mt-2 grid grid-cols-2 gap-2 text-[11px]">
                    <div className="rounded-xl bg-[#008080]/10 p-2">
                      <p className={`text-[9px] ${mutedText}`}>
                        {lang === 'ar' ? 'تكلفة العلاج (تقديرية)' : 'Est. Clinical Care'}
                      </p>
                      <p className="font-mono font-extrabold text-[#008080]">
                        {msg.tourismQuote.clinicalEgp.toLocaleString()} {lang === 'ar' ? 'ج.م' : 'EGP'}
                      </p>
                    </div>
                    <div className="rounded-xl bg-[#F28C28]/10 p-2">
                      <p className={`text-[9px] ${mutedText}`}>
                        {lang === 'ar' ? 'الفندق والعربية (منفصلة)' : 'Hospitality (Separated)'}
                      </p>
                      <p className="font-mono font-extrabold text-[#F28C28]">
                        {msg.tourismQuote.hospitalityEgp.toLocaleString()} {lang === 'ar' ? 'ج.م' : 'EGP'}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {msg.actionCard && (
                <div
                  className={`mt-2 w-full rounded-2xl border p-3 ${
                    isVip
                      ? 'border-[#C5A059]/35 bg-[#0F1E27] text-white'
                      : 'border-teal-800/15 bg-white text-slate-900 shadow-sm'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[#008080]/15 px-2 py-0.5 text-[9px] font-extrabold text-[#008080]">
                      {msg.actionCard.badge[lang]}
                    </span>
                    {msg.actionCard.priceLabel && (
                      <span className="font-mono text-[10px] font-extrabold text-[#F28C28]">
                        {msg.actionCard.priceLabel[lang]}
                      </span>
                    )}
                  </div>
                  <p className="mt-1.5 text-xs font-extrabold">{msg.actionCard.title[lang]}</p>
                  <p className={`mt-0.5 text-[10px] leading-relaxed ${mutedText}`}>
                    {msg.actionCard.subtitle[lang]}
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      onQuickAction({
                        id: `${msg.id}-cta`,
                        label: msg.actionCard!.ctaLabel,
                        targetTab: msg.actionCard!.targetTab,
                        targetSubView: msg.actionCard!.targetSubView,
                        preloadRx: msg.actionCard!.preloadRx,
                      })
                    }
                    className="mt-2.5 flex w-full items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#0A5C66] to-[#008080] py-2 text-[11px] font-extrabold text-white shadow transition active:scale-95"
                  >
                    <Sparkles className="h-3.5 w-3.5 text-[#E8C97A]" />
                    <span>{msg.actionCard.ctaLabel[lang]}</span>
                  </button>
                </div>
              )}

              {msg.quickActions && (
                <div className="mt-2 flex max-w-[92%] flex-wrap gap-1.5">
                  {msg.quickActions.map((qa) => {
                    const QaIcon =
                      qa.icon === 'gps'
                        ? MapPin
                        : qa.icon === 'home'
                        ? Home
                        : qa.icon === 'rx'
                        ? Pill
                        : qa.icon === 'trip'
                        ? Plane
                        : qa.icon === 'vip'
                        ? Crown
                        : MessageSquare;
                    return (
                      <button
                        key={qa.id}
                        type="button"
                        onClick={() => onQuickAction(qa)}
                        className={`inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-[10px] font-bold transition active:scale-95 ${
                          isVip
                            ? 'border-[#C5A059]/35 bg-[#132530] text-[#E8C97A] hover:bg-[#1A3342]'
                            : 'border-teal-800/20 bg-white text-[#0A5C66] shadow-sm hover:bg-[#EBF4F4]'
                        }`}
                      >
                        <QaIcon className="h-3 w-3 shrink-0 text-[#00A79E]" />
                        <span>{qa.label[lang]}</span>
                      </button>
                    );
                  })}
                </div>
              )}

              <span className="mt-1 px-1 text-[9px] opacity-45">{msg.timestamp}</span>
            </div>
          );
        })}
        <div ref={threadEndRef} />
      </div>

      {voiceActive && (
        <div className="my-2 flex items-center justify-between rounded-2xl border border-[#F28C28]/40 bg-[#F28C28]/10 px-3.5 py-2">
          <div className="flex items-center gap-2">
            <div className="flex h-5 items-center gap-0.5">
              {[0.1, 0.3, 0.2, 0.4, 0.15, 0.35].map((delay, i) => (
                <span
                  key={i}
                  style={{ animationDelay: `${delay}s` }}
                  className="animate-wave-bar h-4 w-1 rounded-full bg-[#F28C28]"
                />
              ))}
            </div>
            <span className="text-[11px] font-bold text-[#F28C28]">
              {lang === 'ar' ? 'سامعك يا فندم، اتفضل اتكلم بالمصري أو الإنجليزي...' : 'Listening (Egyptian AR / EN)...'}
            </span>
          </div>
          <button
            type="button"
            onClick={() => {
              setVoiceActive(false);
              onSendMessage(
                lang === 'ar'
                  ? 'ضرسى واجعني ومحتاج أزرع أسنان وأنا نازل القاهرة قريب'
                  : 'I need dental implant consultation in Al Shorouk next week'
              );
            }}
            className="rounded-lg bg-[#F28C28] px-2 py-0.5 text-[10px] font-bold text-white"
          >
            {lang === 'ar' ? 'ابعت' : 'Send Voice'}
          </button>
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-2 flex items-center gap-2">
        <button
          type="button"
          onClick={() => setVoiceActive((v) => !v)}
          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl transition ${
            voiceActive
              ? 'bg-[#F28C28] text-white shadow-lg shadow-[#F28C28]/30'
              : isVip
              ? 'bg-[#132530] text-[#E8C97A]'
              : 'bg-white text-[#0A5C66] shadow-sm'
          }`}
        >
          <Mic className="h-4 w-4" />
        </button>

        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={
            lang === 'ar'
              ? 'احكيلي محتاج إيه بالمصري أو الإنجليزي...'
              : 'Ask about doctors, home nursing, prescriptions, or travel care...'
          }
          className={`h-10 flex-1 rounded-2xl border px-3.5 text-xs outline-none ${
            isVip
              ? 'border-white/10 bg-[#132530] text-white placeholder:text-slate-400 focus:border-[#C5A059]'
              : 'border-slate-200 bg-white text-slate-900 placeholder:text-slate-400 focus:border-[#008080]'
          }`}
        />

        <button
          type="submit"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0A5C66] to-[#008080] text-white shadow-md transition active:scale-90"
        >
          <Send className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
};
