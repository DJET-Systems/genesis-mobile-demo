import React, { useState } from 'react';
import {
  ArrowLeft,
  BadgeCheck,
  CalendarCheck,
  Eye,
  EyeOff,
  Lock,
  MessageCircleQuestion,
  Pin,
  Send,
  ShieldCheck,
  Sparkles,
  ThumbsUp,
  Zap,
} from 'lucide-react';
import { SPECIALISTS } from '../data/mockData';
import { ClubTier, CommunityThread, Lang, Specialist } from '../types';

interface CommunityQaViewProps {
  lang: Lang;
  tier: ClubTier;
  threads: CommunityThread[];
  specialists?: Specialist[];
  onBack: () => void;
  onAskQuestion: (
    title: string,
    body: string,
    specialty: Specialist['specialtyTag'],
    isAnonymous: boolean
  ) => void;
  onHelpfulVote: (threadId: string, answerId: string) => void;
  onSelectDoctor: (doc: Specialist) => void;
}

const CATEGORIES: Array<{ id: Specialist['specialtyTag']; en: string; ar: string }> = [
  { id: 'all', en: 'All Topics', ar: 'الكل' },
  { id: 'dental', en: 'Dental', ar: 'أسنان' },
  { id: 'vascular', en: 'Vascular', ar: 'أوعية دموية' },
  { id: 'obgyn', en: 'OB/GYN', ar: 'نساء وتوليد' },
  { id: 'ortho', en: 'Ortho', ar: 'عظام' },
];

export const CommunityQaView: React.FC<CommunityQaViewProps> = ({
  lang,
  tier,
  threads,
  specialists = SPECIALISTS,
  onBack,
  onAskQuestion,
  onHelpfulVote,
  onSelectDoctor,
}) => {
  const [filter, setFilter] = useState<Specialist['specialtyTag']>('all');
  const [composerOpen, setComposerOpen] = useState(false);
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [spec, setSpec] = useState<Specialist['specialtyTag']>('vascular');
  const [anonymous, setAnonymous] = useState(true);
  const [votedIds, setVotedIds] = useState<Record<string, boolean>>({});

  const isVip = tier === 'vip';
  const surface = isVip
    ? 'border-[#C5A059]/25 bg-[#0F1E27]/95 text-slate-100'
    : 'border-teal-900/10 bg-white text-slate-900 shadow-sm';
  const muted = isVip ? 'text-slate-400' : 'text-slate-500';

  const filtered = threads
    .filter((t) => filter === 'all' || t.specialtyTag === filter)
    .sort((a, b) => (b.pinnedByAdmin ? 1 : 0) - (a.pinnedByAdmin ? 1 : 0));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAskQuestion(
      title.trim(),
      body.trim() ||
        (lang === 'ar'
          ? 'محتاج رأي طبي موثوق وخطوات الكشف المناسبة.'
          : 'Looking for verified specialist guidance and recommended next step.'),
      spec,
      anonymous
    );
    setTitle('');
    setBody('');
    setComposerOpen(false);
  };

  const handleQuickDemoAsk = () => {
    const sampleTitle =
      lang === 'ar'
        ? 'هل عملية توسيع الشرايين بالقسطرة محتاجة مبيت في المستشفى؟'
        : 'Does endovascular catheter artery repair require an overnight hospital stay?';
    const sampleBody =
      lang === 'ar'
        ? 'الوالد عنده ضيق في شريان الساق وعايزين نعرف التكلفة بالتقريب بباقة VIP.'
        : 'Asking for my father with mild calf artery narrowing and VIP clinic options in New Cairo.';
    onAskQuestion(sampleTitle, sampleBody, 'vascular', true);
    setComposerOpen(false);
  };

  return (
    <div className="space-y-3 pb-6">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          className={`flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-[11px] font-bold ${surface}`}
        >
          <ArrowLeft className={`h-3.5 w-3.5 ${lang === 'ar' ? 'rotate-180' : ''}`} />
          <span>{lang === 'ar' ? 'رجوع' : 'Back'}</span>
        </button>

        <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2.5 py-1 text-[10px] font-extrabold text-emerald-500">
          <ShieldCheck className="h-3.5 w-3.5" />
          <span>{lang === 'ar' ? 'أطباء نقابة معتمدين فقط' : 'Syndicate-Verified Doctors Only'}</span>
        </span>
      </div>

      {/* Hero Banner */}
      <div
        className={`relative overflow-hidden rounded-3xl border p-3.5 ${
          isVip
            ? 'border-[#C5A059]/35 bg-gradient-to-br from-[#10252F] via-[#0B1B24] to-[#1A2830] text-white'
            : 'border-teal-800/15 bg-gradient-to-br from-[#0A5C66] via-[#008080] to-[#0E7490] text-white'
        }`}
      >
        <div className="flex items-start justify-between gap-2">
          <div>
            <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-[#FDE68A]">
              <Sparkles className="h-3 w-3" />
              {lang === 'ar' ? 'مجتمع جينيسيس الطبي الموثوق' : 'Genesis Trusted Medical Q&A'}
            </span>
            <h2 className="mt-1.5 text-sm font-extrabold leading-snug">
              {lang === 'ar'
                ? 'اسأل دكتور معتمد واحجز عيادته مباشرة من الإجابة'
                : 'Ask Verified Specialists & Book Directly From Trusted Answers'}
            </h2>
            <p className="mt-1 text-[10.5px] text-white/80">
              {lang === 'ar'
                ? 'صفر فتاوى غير موثقة • كل إجابة من استشاري معتمد مع كارت عيادته وخصم VIP.'
                : 'Zero random advice • Every clinical reply is authored by a verified GPN consultant.'}
            </p>
          </div>
          <MessageCircleQuestion className="h-8 w-8 shrink-0 text-[#F28C28]" />
        </div>

        <div className="mt-3 flex gap-2">
          <button
            type="button"
            onClick={() => setComposerOpen((o) => !o)}
            className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-[#F28C28] py-2 text-[11px] font-extrabold text-white shadow-lg shadow-[#F28C28]/30 transition active:scale-[0.98]"
          >
            <Send className="h-3.5 w-3.5" />
            <span>{lang === 'ar' ? 'اسأل دكتور دلوقتي (مجاناً)' : 'Ask a Trusted Doctor (Free)'}</span>
          </button>
          <button
            type="button"
            onClick={handleQuickDemoAsk}
            className="inline-flex items-center gap-1 rounded-xl border border-white/25 bg-white/10 px-2.5 py-2 text-[10px] font-bold text-white hover:bg-white/20"
            title="Ask a common vascular question"
          >
            <Zap className="h-3.5 w-3.5 text-[#FDE68A]" />
            <span>{lang === 'ar' ? 'سؤال شائع' : 'Common Question'}</span>
          </button>
        </div>
      </div>

      {/* Ask Composer */}
      {composerOpen && (
        <form onSubmit={handleSubmit} className={`space-y-2.5 rounded-2xl border p-3 ${surface}`}>
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-extrabold">
              {lang === 'ar' ? 'اكتب سؤالك الطبي للأطباء المعتمدين' : 'Post Your Clinical Question'}
            </span>
            <button
              type="button"
              onClick={() => setAnonymous((a) => !a)}
              className={`flex items-center gap-1 rounded-lg px-2 py-1 text-[10px] font-bold ${
                anonymous
                  ? 'bg-emerald-500/15 text-emerald-500'
                  : 'bg-slate-500/15 text-slate-400'
              }`}
            >
              {anonymous ? <EyeOff className="h-3 w-3" /> : <Eye className="h-3 w-3" />}
              <span>
                {anonymous
                  ? lang === 'ar'
                    ? 'هوية مخفية'
                    : 'Anonymous'
                  : lang === 'ar'
                  ? 'باسمي'
                  : 'Named'}
              </span>
            </button>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {CATEGORIES.filter((c) => c.id !== 'all').map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSpec(cat.id)}
                className={`rounded-lg px-2.5 py-1 text-[10px] font-bold transition ${
                  spec === cat.id
                    ? 'bg-[#008080] text-white'
                    : isVip
                    ? 'bg-white/5 text-slate-300'
                    : 'bg-slate-100 text-slate-600'
                }`}
              >
                {cat[lang]}
              </button>
            ))}
          </div>

          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder={
              lang === 'ar'
                ? 'مثال: أفضل علاج لتنميل الرجلين مع السكر؟'
                : 'e.g., Best non-surgical option for chronic knee pain?'
            }
            className={`w-full rounded-xl border px-3 py-2 text-[11px] outline-none ${
              isVip
                ? 'border-white/15 bg-black/30 text-white placeholder:text-slate-500'
                : 'border-slate-200 bg-slate-50 text-slate-900'
            }`}
          />

          <textarea
            rows={2}
            value={body}
            onChange={(e) => setBody(e.target.value)}
            placeholder={
              lang === 'ar'
                ? 'تفاصيل إضافية (السن، الأعراض، المنطقة) - بدون رقم تليفون أو كارت بنكي...'
                : 'Optional details (age, duration, area) - please avoid sharing phone or card numbers...'
            }
            className={`w-full rounded-xl border px-3 py-2 text-[11px] outline-none ${
              isVip
                ? 'border-white/15 bg-black/30 text-white placeholder:text-slate-500'
                : 'border-slate-200 bg-slate-50 text-slate-900'
            }`}
          />

          <div className="flex items-center justify-between text-[9.5px] opacity-75">
            <span className="flex items-center gap-1">
              <Lock className="h-3 w-3 text-[#00A79E]" />
              {lang === 'ar'
                ? 'يظهر فوراً في تطبيق الأطباء المعتمدين'
                : 'Routes live to Verified GPN Doctors App'}
            </span>
            <button
              type="submit"
              className="rounded-xl bg-[#008080] px-3.5 py-1.5 text-[11px] font-extrabold text-white shadow"
            >
              {lang === 'ar' ? 'نشر السؤال' : 'Publish Question'}
            </button>
          </div>
        </form>
      )}

      {/* Specialty Filter Pills */}
      <div className="no-scrollbar flex gap-1.5 overflow-x-auto pb-0.5">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            type="button"
            onClick={() => setFilter(cat.id)}
            className={`shrink-0 rounded-full px-3 py-1 text-[10.5px] font-bold transition ${
              filter === cat.id
                ? isVip
                  ? 'bg-[#C5A059] text-[#081117]'
                  : 'bg-[#0A5C66] text-white'
                : isVip
                ? 'border border-white/10 bg-white/5 text-slate-300'
                : 'border border-slate-200 bg-white text-slate-600'
            }`}
          >
            {cat[lang]}
          </button>
        ))}
      </div>

      {/* Threads */}
      <div className="space-y-3">
        {filtered.map((thread) => (
          <div key={thread.id} className={`rounded-2xl border p-3.5 ${surface}`}>
            <div className="flex items-center justify-between gap-2 text-[10px]">
              <div className="flex items-center gap-1.5">
                <span className="font-bold">{thread.authorName[lang]}</span>
                <span className={muted}>• {thread.timestamp[lang]}</span>
              </div>
              <div className="flex items-center gap-1">
                {thread.pinnedByAdmin && (
                  <span className="inline-flex items-center gap-0.5 rounded-full bg-[#F28C28]/15 px-2 py-0.5 text-[9px] font-extrabold text-[#F28C28]">
                    <Pin className="h-2.5 w-2.5" />
                    {lang === 'ar' ? 'مثبّت طبياً' : 'Pinned'}
                  </span>
                )}
                <span
                  className={`rounded-full px-2 py-0.5 text-[9px] font-extrabold ${
                    thread.answers.length > 0
                      ? 'bg-emerald-500/15 text-emerald-500'
                      : 'bg-amber-500/15 text-amber-500'
                  }`}
                >
                  {thread.answers.length > 0
                    ? lang === 'ar'
                      ? `${thread.answers.length} رد طبي معتمد`
                      : `${thread.answers.length} Verified Reply`
                    : lang === 'ar'
                    ? 'في انتظار رد دكتور'
                    : 'Awaiting Doctor Reply'}
                </span>
              </div>
            </div>

            <h3 className="mt-1.5 text-[12.5px] font-extrabold leading-snug">
              {thread.questionTitle[lang]}
            </h3>
            <p className={`mt-1 text-[11px] leading-relaxed ${muted}`}>
              {thread.questionBody[lang]}
            </p>

            {/* Verified Doctor Answers */}
            {thread.answers.length === 0 ? (
              <div
                className={`mt-2.5 flex items-start gap-2 rounded-xl border border-dashed p-2.5 text-[10.5px] ${
                  isVip
                    ? 'border-[#C5A059]/30 bg-[#C5A059]/5 text-[#E8C97A]'
                    : 'border-amber-500/40 bg-amber-50 text-amber-800'
                }`}
              >
                <Zap className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F28C28]" />
                <span>
                  {lang === 'ar'
                    ? 'وصل سؤالك للأطباء المعتمدين وسيصلك إشعار فور الرد.'
                    : 'Sent to verified Genesis specialists. You will be notified as soon as a doctor replies.'}
                </span>
              </div>
            ) : (
              <div className="mt-3 space-y-2.5">
                {thread.answers.map((ans) => {
                  const matchedDoc = specialists.find((d) => d.id === ans.doctorId) || specialists[0] || SPECIALISTS[0];
                  const vipFee = Math.round(ans.feeEgp * (1 - ans.vipDiscountPct / 100));
                  const voted = !!votedIds[ans.id];

                  return (
                    <div
                      key={ans.id}
                      className={`rounded-2xl border p-3 ${
                        isVip
                          ? 'border-emerald-500/25 bg-[#09151C]'
                          : 'border-teal-800/15 bg-[#F4F9F9]'
                      }`}
                    >
                      <div className="flex items-center gap-2.5">
                        <img
                          src={ans.doctorAvatar}
                          alt={ans.doctorName[lang]}
                          className="h-9 w-9 rounded-full object-cover ring-2 ring-emerald-500/50"
                        />
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1">
                            <span className="truncate text-[11.5px] font-extrabold">
                              {ans.doctorName[lang]}
                            </span>
                            <BadgeCheck className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                          </div>
                          <p className={`truncate text-[9.5px] ${muted}`}>
                            {ans.doctorSpecialty[lang]} • {ans.timestamp[lang]}
                          </p>
                        </div>
                      </div>

                      <p className="mt-2 text-[11.2px] leading-relaxed">{ans.text[lang]}</p>

                      {/* Doctor Self-Promoted Clinic Booking Card */}
                      {ans.promoteClinicCard && (
                        <div
                          className={`mt-2.5 flex items-center justify-between gap-2 rounded-xl border p-2.5 ${
                            isVip
                              ? 'border-[#C5A059]/35 bg-gradient-to-r from-[#132530] to-[#1A2D38]'
                              : 'border-teal-900/15 bg-white shadow-sm'
                          }`}
                        >
                          <div className="min-w-0">
                            <span className="text-[8.5px] font-extrabold uppercase tracking-wider text-[#F28C28]">
                              {lang === 'ar' ? 'عيادة الطبيب المعتمدة' : 'VERIFIED CLINIC'}
                            </span>
                            <p className="truncate text-[11px] font-extrabold">
                              {ans.facilityName[lang]}
                            </p>
                            <p className="text-[10px] font-bold text-[#00A79E]">
                              {isVip
                                ? `${vipFee} EGP (${ans.vipDiscountPct}% VIP)`
                                : `${ans.feeEgp} EGP • VIP -${ans.vipDiscountPct}%`}
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() => onSelectDoctor(matchedDoc)}
                            className="flex shrink-0 items-center gap-1 rounded-xl bg-gradient-to-r from-[#0A5C66] to-[#008080] px-2.5 py-2 text-[10px] font-extrabold text-white shadow transition active:scale-95"
                          >
                            <CalendarCheck className="h-3.5 w-3.5" />
                            <span>{lang === 'ar' ? 'احجز العيادة' : 'Book Clinic'}</span>
                          </button>
                        </div>
                      )}

                      <div className="mt-2 flex items-center justify-between pt-1 text-[10px]">
                        <button
                          type="button"
                          onClick={() => {
                            if (voted) return;
                            setVotedIds((v) => ({ ...v, [ans.id]: true }));
                            onHelpfulVote(thread.id, ans.id);
                          }}
                          className={`flex items-center gap-1 rounded-lg px-2 py-1 font-bold transition ${
                            voted
                              ? 'bg-emerald-500/15 text-emerald-500'
                              : isVip
                              ? 'bg-white/5 text-slate-300 hover:bg-white/10'
                              : 'bg-white text-slate-600 hover:bg-slate-100'
                          }`}
                        >
                          <ThumbsUp className="h-3 w-3" />
                          <span>
                            {lang === 'ar' ? 'إجابة مفيدة' : 'Helpful'} ({ans.helpfulCount})
                          </span>
                        </button>
                        <span className={`font-mono text-[9.5px] ${muted}`}>
                          {thread.views} {lang === 'ar' ? 'مشاهدة' : 'views'}
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
