import React, { useState } from 'react';
import {
  Activity,
  AlertTriangle,
  BadgeCheck,
  CalendarClock,
  Check,
  CheckCircle2,
  ClipboardList,
  Crown,
  FilePlus2,
  GraduationCap,
  Megaphone,
  MessageSquareReply,
  PhoneOff,
  QrCode,
  RefreshCw,
  ScanLine,
  Send,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Video,
  Wallet,
  Wifi,
  Zap,
} from 'lucide-react';
import { PHARMACY_CATALOG, SPECIALISTS } from '../data/mockData';
import {
  ActiveAppointment,
  ClubTier,
  CommunityThread,
  IssuedPrescription,
  Lang,
  PharmacyProduct,
  Specialist,
} from '../types';

type DoctorTabId = 'ops' | 'qa' | 'erx' | 'schedule';

interface DoctorPartnerAppProps {
  lang: Lang;
  patientTier: ClubTier;
  commissionPct: number;
  appointments: ActiveAppointment[];
  threads: CommunityThread[];
  specialists?: Specialist[];
  issuedPrescriptions: IssuedPrescription[];
  onPublishAnswer: (
    threadId: string,
    doctor: Specialist,
    answerEn: string,
    answerAr: string,
    promoteClinicCard: boolean
  ) => void;
  onPublishSpotlight: (doctor: Specialist, titleEn: string, titleAr: string, bodyEn: string, bodyAr: string) => void;
  onIssuePrescription: (doctor: Specialist, items: PharmacyProduct[], notesEn: string, notesAr: string) => void;
  onQrScanVerified: (doctor: Specialist, patientTier: ClubTier) => void;
  onOpenGevuStudio: () => void;
}

export const DoctorPartnerApp: React.FC<DoctorPartnerAppProps> = ({
  lang,
  patientTier,
  commissionPct,
  appointments,
  threads,
  specialists = SPECIALISTS,
  issuedPrescriptions,
  onPublishAnswer,
  onPublishSpotlight,
  onIssuePrescription,
  onQrScanVerified,
  onOpenGevuStudio,
}) => {
  const [activeTab, setActiveTab] = useState<DoctorTabId>('ops');
  const [doctorIdx, setDoctorIdx] = useState<number>(2); // Default Dr. Ahmed Ahdy
  const [scanningQr, setScanningQr] = useState(false);
  const [qrScanResult, setQrScanResult] = useState<'none' | 'verified'>('none');
  const [checkedInIds, setCheckedInIds] = useState<Record<string, boolean>>({});
  const [activeVideoPatient, setActiveVideoPatient] = useState<string | null>(null);

  // Q&A composer state
  const [selectedThreadId, setSelectedThreadId] = useState<string | null>(null);
  const [answerText, setAnswerText] = useState('');
  const [attachPromo, setAttachPromo] = useState(true);
  const [spotlightOpen, setSpotlightOpen] = useState(false);
  const [spotlightTitle, setSpotlightTitle] = useState('');

  // e-Rx state
  const [selectedRxIds, setSelectedRxIds] = useState<string[]>([PHARMACY_CATALOG[0].id, PHARMACY_CATALOG[3].id]);
  const [rxNotes, setRxNotes] = useState('');
  const [rxSentBanner, setRxSentBanner] = useState(false);

  // Slots & Fee state
  const [slotStatus, setSlotStatus] = useState<Record<string, boolean>>({
    '11:30 AM': true,
    '02:00 PM': true,
    '04:30 PM': true,
    '06:15 PM (Video)': true,
    '08:00 PM (Video)': false,
  });

  const appConnectedDoctors = specialists.filter(
    (s) => s.onboardingMode !== 'admin_managed' && s.status !== 'suspended'
  );
  const doctorPool = appConnectedDoctors.length > 0 ? appConnectedDoctors : specialists.length > 0 ? specialists : SPECIALISTS;
  const activeDoctor = doctorPool[doctorIdx % doctorPool.length] || doctorPool[0];
  const canRespondCommunity =
    activeDoctor.status !== 'suspended' &&
    activeDoctor.status !== 'pending' &&
    activeDoctor.communityResponder !== false;

  const baseGrossEgp = 12450 + appointments.reduce((sum, a) => sum + a.paidEgp, 0);
  const platformFeeEgp = Math.round(baseGrossEgp * (commissionPct / 100));
  const netPayoutEgp = baseGrossEgp - platformFeeEgp;

  const pendingThreads = threads.filter((t) => t.answers.length === 0);
  const answeredCountByDoc = threads.reduce(
    (sum, t) => sum + t.answers.filter((a) => a.doctorId === activeDoctor.id).length,
    0
  );

  const handleRunQrScan = () => {
    setScanningQr(true);
    setQrScanResult('none');
    setTimeout(() => {
      setScanningQr(false);
      setQrScanResult('verified');
      onQrScanVerified(activeDoctor, patientTier);
    }, 850);
  };

  const handleSendAnswer = (threadId: string) => {
    const trimmed = answerText.trim();
    const enReply =
      trimmed ||
      `Recommended first step: schedule a targeted clinical evaluation & Doppler/imaging review. We offer same-week priority slots at ${activeDoctor.facility.en} with full Genesis VIP coverage.`;
    const arReply =
      trimmed ||
      `أفضل خطوة مبدئية هي عمل فحص إكلينيكي دقيق ومراجعة الأشعة اللازمة. بنوفر مواعيد أولوية في نفس الأسبوع في ${activeDoctor.facility.ar} مع خصم باقة VIP الكامل.`;
    onPublishAnswer(threadId, activeDoctor, enReply, arReply, attachPromo);
    setAnswerText('');
    setSelectedThreadId(null);
  };

  const handleCreateSpotlight = (e: React.FormEvent) => {
    e.preventDefault();
    const t = spotlightTitle.trim();
    if (!t) return;
    onPublishSpotlight(
      activeDoctor,
      t,
      t,
      `Verified clinical bulletin from ${activeDoctor.name.en} at ${activeDoctor.facility.en}. Patients can book directly below with VIP priority.`,
      `نصيحة طبية موثقة من ${activeDoctor.name.ar} في ${activeDoctor.facility.ar}. تقدر تحجز كشفك مباشرة من الزرار تحت بخصم VIP.`
    );
    setSpotlightTitle('');
    setSpotlightOpen(false);
  };

  const handleSendRx = () => {
    const chosen = PHARMACY_CATALOG.filter((p) => selectedRxIds.includes(p.id));
    if (chosen.length === 0) return;
    onIssuePrescription(
      activeDoctor,
      chosen,
      rxNotes.trim() || 'Take after meals for 10 days; complete AccuLab panel before follow-up.',
      rxNotes.trim() || 'الجرعة بعد الأكل لمدة ١٠ أيام، وعمل التحليل قبل المتابعة.'
    );
    setRxNotes('');
    setRxSentBanner(true);
    setTimeout(() => setRxSentBanner(false), 3000);
  };

  const docNav: Array<{
    id: DoctorTabId;
    icon: React.ComponentType<{ className?: string }>;
    en: string;
    ar: string;
    badge?: number;
  }> = [
    { id: 'ops', icon: Stethoscope, en: 'My Clinic', ar: 'عيادتي', badge: appointments.length || undefined },
    { id: 'qa', icon: Megaphone, en: 'Patient Q&A', ar: 'أسئلة المرضى', badge: pendingThreads.length || undefined },
    { id: 'erx', icon: FilePlus2, en: 'Digital e-Rx', ar: 'الروشتة' },
    { id: 'schedule', icon: CalendarClock, en: 'Schedule', ar: 'مواعيدي' },
  ];

  return (
    <div className="relative flex h-[852px] w-[412px] flex-col overflow-hidden bg-gradient-to-b from-[#061318] via-[#0A1C23] to-[#061116] text-slate-100">
      {/* iOS Status Bar */}
      <div className="flex shrink-0 items-center justify-between px-6 pb-2 pt-3 text-[11px] font-bold">
        <span className="font-mono">9:41</span>
        <div className="relative flex h-[24px] w-[114px] items-center justify-between rounded-full bg-black px-2.5 shadow-[inset_0_0_4px_rgba(255,255,255,0.14)]">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
          <span className="font-mono text-[8px] font-bold tracking-widest text-emerald-300">GENESIS PRO</span>
          <span className="h-2 w-2 rounded-full bg-[#0E1826] ring-1 ring-slate-700" />
        </div>
        <div className="flex items-center gap-1.5 opacity-80">
          <Wifi className="h-3.5 w-3.5" />
          <span className="font-mono text-[10px]">5G</span>
        </div>
      </div>

      {/* Doctor App Header + Persona Switcher */}
      <header className="shrink-0 border-b border-white/10 px-4 pb-2.5 pt-1">
        <div className="flex items-center justify-between gap-2">
          <div className="flex min-w-0 items-center gap-2.5">
            <img
              src={activeDoctor.avatarUrl}
              alt={activeDoctor.name[lang]}
              className="h-10 w-10 shrink-0 rounded-2xl object-cover ring-2 ring-emerald-400/50"
            />
            <div className="min-w-0">
              <div className="flex items-center gap-1">
                <span className="truncate text-xs font-extrabold">{activeDoctor.name[lang]}</span>
                <BadgeCheck className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
              </div>
              <p className="truncate text-[10px] text-slate-400">{activeDoctor.facility[lang]}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setDoctorIdx((i) => (i + 1) % doctorPool.length)}
            className="inline-flex shrink-0 items-center gap-1 rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-2 py-1 text-[9.5px] font-extrabold text-emerald-300 hover:bg-emerald-500/20"
          >
            <RefreshCw className="h-3 w-3" />
            <span>{lang === 'ar' ? 'تبديل الدكتور' : 'Switch Dr'}</span>
          </button>
        </div>

        <div className="mt-2 flex items-center justify-between rounded-xl bg-white/[0.04] px-2.5 py-1.5 text-[9.5px]">
          <span className="flex items-center gap-1 font-bold text-emerald-300">
            <ShieldCheck className="h-3 w-3" />
            {lang === 'ar' ? 'تطبيق مقدمي الخدمة • نقابة الأطباء' : 'Provider App • Syndicate Verified'}
          </span>
          <span className="font-mono text-[#E8C97A]">
            {lang === 'ar' ? `صافي ${100 - commissionPct}٪` : `Net ${100 - commissionPct}%`}
          </span>
        </div>
      </header>

      {/* Main Content */}
      <main className="no-scrollbar flex-1 overflow-y-auto px-4 py-3">
        {/* TAB 1: CLINIC OPS + VIP QR SCANNER + LIVE APPOINTMENTS */}
        {activeTab === 'ops' && (
          <div className="space-y-3 pb-4">
            {/* Business Model Payout Wallet */}
            <div className="rounded-3xl border border-[#C5A059]/30 bg-gradient-to-br from-[#0F242D] via-[#0A1A22] to-[#17252B] p-3.5 shadow-lg">
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-[#E8C97A]">
                  <Wallet className="h-3.5 w-3.5" />
                  {lang === 'ar' ? 'محفظة العيادة • Paymob Split' : 'Clinic Settlement Wallet'}
                </span>
                <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono text-[9px] font-bold text-emerald-300">
                  {lang === 'ar' ? 'تحويل أسبوعي' : 'Auto-Split Live'}
                </span>
              </div>

              <div className="mt-2 flex items-baseline justify-between">
                <div>
                  <p className="font-mono text-2xl font-extrabold text-white">
                    {netPayoutEgp.toLocaleString()}{' '}
                    <span className="text-xs text-emerald-400">EGP</span>
                  </p>
                  <p className="text-[10px] text-slate-400">
                    {lang === 'ar'
                      ? `صافي مستحقات الدكتور (${100 - commissionPct}٪)`
                      : `Doctor Net Payout (${100 - commissionPct}% share)`}
                  </p>
                </div>
                <div className="text-end font-mono text-[10px]">
                  <p className="text-slate-300">
                    {lang === 'ar' ? 'الإجمالي:' : 'Gross:'} {baseGrossEgp.toLocaleString()}
                  </p>
                  <p className="text-[#F28C28]">
                    {lang === 'ar' ? `عمولة المنصة (${commissionPct}٪):` : `Genesis (${commissionPct}%):`} -
                    {platformFeeEgp.toLocaleString()}
                  </p>
                </div>
              </div>
            </div>

            {/* 1-Sec VIP QR Check-In Scanner */}
            <div className="rounded-2xl border border-teal-400/25 bg-[#0C2028] p-3">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#00A79E] to-[#0A5C66] text-white shadow">
                    <QrCode className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="text-xs font-extrabold">
                      {lang === 'ar' ? 'ماسح كارت جينيسيس QR بالاستقبال' : 'Reception VIP QR Scanner'}
                    </h3>
                    <p className="text-[10px] text-slate-400">
                      {lang === 'ar'
                        ? 'امسح كود المريض لتأكيد خصم VIP في ثانية'
                        : 'Verify patient pass & GPN discount in 1 sec'}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleRunQrScan}
                  disabled={scanningQr}
                  className="flex shrink-0 items-center gap-1 rounded-xl bg-[#F28C28] px-3 py-2 text-[10.5px] font-extrabold text-white shadow transition active:scale-95 disabled:opacity-60"
                >
                  <ScanLine className={`h-3.5 w-3.5 ${scanningQr ? 'animate-spin' : ''}`} />
                  <span>{scanningQr ? (lang === 'ar' ? 'جاري...' : 'Scan...') : lang === 'ar' ? 'امسح QR' : 'Scan QR'}</span>
                </button>
              </div>

              {qrScanResult === 'verified' && (
                <div
                  className={`mt-2.5 rounded-xl border p-2.5 text-[10.5px] ${
                    patientTier === 'vip'
                      ? 'border-[#C5A059]/40 bg-[#C5A059]/10 text-[#FDE68A]'
                      : 'border-teal-400/30 bg-teal-500/10 text-teal-200'
                  }`}
                >
                  <div className="flex items-center justify-between font-extrabold">
                    <span className="flex items-center gap-1">
                      {patientTier === 'vip' ? <Crown className="h-3.5 w-3.5" /> : <CheckCircle2 className="h-3.5 w-3.5" />}
                      {lang === 'ar' ? 'أحمد المنصور • تم التحقق' : 'Ahmed Al-Mansour • Verified'}
                    </span>
                    <span className="font-mono text-[9.5px]">GEN-VIP-8842</span>
                  </div>
                  <p className="mt-1 text-[10px] opacity-90">
                    {patientTier === 'vip'
                      ? lang === 'ar'
                        ? `باقة VIP النخبة سارية • خصم العيادة ${activeDoctor.vipDiscountPct}٪ • دخول أولوية بدون انتظار`
                        : `Green Card Plus Active • ${activeDoctor.vipDiscountPct}% Clinic Discount • Zero-Wait Priority`
                      : lang === 'ar'
                      ? 'حساب جينيسيس العادي (Pay-As-You-Go) • رسوم الكشف القياسية'
                      : 'Standard Pay-As-You-Go Account • Standard Clinic Consultation Fee'}
                  </p>
                </div>
              )}
            </div>

            {/* Active In-Phone Video Consult Preview */}
            {activeVideoPatient && (
              <div className="rounded-2xl border border-emerald-400/35 bg-gradient-to-br from-[#0B2A2E] to-[#08151C] p-3">
                <div className="flex items-center justify-between text-[10px]">
                  <span className="flex items-center gap-1.5 font-extrabold text-emerald-300">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                    {lang === 'ar' ? 'استشارة فيديو جارية' : 'HD Video Consultation Live'}
                  </span>
                  <span className="font-mono text-slate-300">04:18 • Encrypted</span>
                </div>
                <p className="mt-1.5 text-xs font-extrabold">{activeVideoPatient}</p>
                <p className="text-[10px] text-slate-300">
                  {lang === 'ar'
                    ? 'تقرير أشعة الدوبلر مفتوح من ملف المريض • اتصال مشفّر'
                    : 'Patient Doppler report shared • Encrypted HD call'}
                </p>
                <div className="mt-2.5 flex gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveVideoPatient(null);
                      setActiveTab('erx');
                    }}
                    className="flex flex-1 items-center justify-center gap-1 rounded-xl bg-emerald-500 py-1.5 text-[10.5px] font-extrabold text-[#061318]"
                  >
                    <FilePlus2 className="h-3.5 w-3.5" />
                    <span>{lang === 'ar' ? 'اكتب روشتة 30s e-Rx' : 'Write 30s e-Rx'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveVideoPatient(null)}
                    className="flex items-center justify-center gap-1 rounded-xl bg-red-500/20 px-3 py-1.5 text-[10.5px] font-extrabold text-red-300"
                  >
                    <PhoneOff className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            )}

            {/* Live Synced Appointments Queue */}
            <div>
              <div className="mb-2 flex items-center justify-between">
                <h3 className="text-[11px] font-extrabold uppercase tracking-wider text-slate-400">
                  {lang === 'ar' ? 'مواعيد اليوم' : 'Today’s Appointments'}
                </h3>
                <span className="font-mono text-[10px] text-emerald-400">
                  {appointments.length + 2} {lang === 'ar' ? 'حالة' : 'Patients'}
                </span>
              </div>

              <div className="space-y-2">
                {appointments.map((apt) => {
                  const checked = !!checkedInIds[apt.id];
                  return (
                    <div
                      key={apt.id}
                      className="rounded-2xl border border-[#F28C28]/40 bg-[#15242B] p-3"
                    >
                      <div className="flex items-center justify-between text-[10px]">
                        <span className="inline-flex items-center gap-1 rounded-full bg-[#F28C28]/20 px-2 py-0.5 font-extrabold text-[#F28C28]">
                          <Zap className="h-3 w-3" />
                          <span>{lang === 'ar' ? 'حجز جديد مؤكد' : 'New Confirmed Appointment'}</span>
                        </span>
                        <span className="font-mono text-slate-400">{apt.id}</span>
                      </div>
                      <div className="mt-1.5 flex items-center justify-between">
                        <div>
                          <p className="text-xs font-extrabold">
                            {lang === 'ar' ? 'أحمد المنصور' : 'Ahmed Al-Mansour'}
                          </p>
                          <p className="text-[10px] text-slate-400">
                            {apt.slotLabel} • {apt.visitType === 'video' ? 'HD Video Consult' : 'In-Clinic'} •{' '}
                            <strong className="text-emerald-400">{apt.paidEgp} EGP</strong>
                          </p>
                        </div>
                      </div>
                      <div className="mt-2 flex gap-1.5">
                        <button
                          type="button"
                          onClick={() => setCheckedInIds((p) => ({ ...p, [apt.id]: true }))}
                          className={`flex-1 rounded-xl py-1.5 text-[10px] font-extrabold transition ${
                            checked
                              ? 'bg-emerald-500/20 text-emerald-300'
                              : 'bg-white/10 text-white hover:bg-white/15'
                          }`}
                        >
                          {checked
                            ? lang === 'ar'
                              ? 'تم الدخول'
                              : 'Checked-In'
                            : lang === 'ar'
                            ? 'تأكيد الدخول'
                            : 'Check-In'}
                        </button>
                        <button
                          type="button"
                          onClick={() => setActiveVideoPatient(lang === 'ar' ? 'أحمد المنصور' : 'Ahmed Al-Mansour')}
                          className="flex items-center gap-1 rounded-xl bg-[#008080] px-2.5 py-1.5 text-[10px] font-extrabold text-white"
                        >
                          <Video className="h-3 w-3" />
                          <span>{lang === 'ar' ? 'فيديو' : 'Video'}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => setActiveTab('erx')}
                          className="rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-1.5 text-[10px] font-extrabold text-emerald-300"
                        >
                          e-Rx
                        </button>
                      </div>
                    </div>
                  );
                })}

                {/* Pre-seeded Clinic Appointments */}
                {[
                  {
                    id: 'APT-204',
                    name: { en: 'Khalid Al-Qahtani (Riyadh VIP)', ar: 'خالد القحطاني (سياحة علاجية VIP)' },
                    meta: { en: 'Today • 04:00 PM • VIP Tourism Dossier', ar: 'النهارده • ٤:٠٠ م • ملف سياحة علاجية VIP' },
                    fee: 680,
                  },
                  {
                    id: 'APT-205',
                    name: { en: 'Mariam Hassan (Al Shorouk)', ar: 'مريم حسن (الشروق)' },
                    meta: { en: 'Today • 05:30 PM • HD Video Consult', ar: 'النهارده • ٥:٣٠ م • استشارة فيديو HD' },
                    fee: 715,
                  },
                ].map((item) => (
                  <div key={item.id} className="rounded-2xl border border-white/10 bg-white/[0.03] p-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-xs font-bold">{item.name[lang]}</p>
                        <p className="text-[10px] text-slate-400">{item.meta[lang]}</p>
                      </div>
                      <span className="font-mono text-[10.5px] font-bold text-emerald-400">{item.fee} EGP</span>
                    </div>
                    <div className="mt-2 flex gap-1.5">
                      <button
                        type="button"
                        onClick={() => setActiveVideoPatient(item.name[lang])}
                        className="flex flex-1 items-center justify-center gap-1 rounded-xl border border-white/10 bg-white/5 py-1.5 text-[10px] font-bold hover:bg-white/10"
                      >
                        <Video className="h-3 w-3 text-[#00A79E]" />
                        <span>{lang === 'ar' ? 'ابدأ كشف فيديو' : 'Start HD Video'}</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setActiveTab('erx')}
                        className="flex flex-1 items-center justify-center gap-1 rounded-xl border border-white/10 bg-white/5 py-1.5 text-[10px] font-bold hover:bg-white/10"
                      >
                        <FilePlus2 className="h-3 w-3 text-[#F28C28]" />
                        <span>{lang === 'ar' ? 'إرسال e-Rx' : 'Issue e-Rx'}</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: TRUSTED MEDICAL Q&A INBOX & CLINIC PROMOTION ENGINE */}
        {activeTab === 'qa' && (
          <div className="space-y-3 pb-4">
            <div className="rounded-2xl border border-emerald-400/25 bg-gradient-to-r from-[#0B262B] to-[#0E202B] p-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-emerald-300">
                  {lang === 'ar' ? 'تأثير إجاباتك وحجوزات العيادة' : 'Community Reach & Clinic Bookings'}
                </span>
                <button
                  type="button"
                  onClick={() => setSpotlightOpen((s) => !s)}
                  className="rounded-lg bg-[#F28C28] px-2 py-1 text-[9.5px] font-extrabold text-white"
                >
                  {lang === 'ar' ? '+ نصيحة طبية' : '+ Post Tip'}
                </button>
              </div>
              <div className="mt-2 grid grid-cols-3 gap-2 text-center">
                <div className="rounded-xl bg-black/25 p-2">
                  <p className="font-mono text-sm font-extrabold text-white">1,240</p>
                  <p className="text-[8.5px] text-slate-400">{lang === 'ar' ? 'مشاهدات عيادتك' : 'Clinic Views'}</p>
                </div>
                <div className="rounded-xl bg-black/25 p-2">
                  <p className="font-mono text-sm font-extrabold text-emerald-400">{answeredCountByDoc + 14}</p>
                  <p className="text-[8.5px] text-slate-400">{lang === 'ar' ? 'إجابات موثقة' : 'Verified Replies'}</p>
                </div>
                <div className="rounded-xl bg-black/25 p-2">
                  <p className="font-mono text-sm font-extrabold text-[#E8C97A]">19</p>
                  <p className="text-[8.5px] text-slate-400">{lang === 'ar' ? 'حجوزات من المجتمع' : 'Bookings Won'}</p>
                </div>
              </div>
            </div>

            {!canRespondCommunity && (
              <div className="flex items-start gap-2 rounded-xl border border-red-500/40 bg-red-500/15 p-2.5 text-[10.5px] text-red-200">
                <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-red-300" />
                <span>
                  {lang === 'ar'
                    ? 'صلاحية الرد المجتمعي موقوفة مؤقتاً من لوحة تحكم الأدمن.'
                    : 'Community Responder privilege is paused by Admin Control Center.'}
                </span>
              </div>
            )}

            {spotlightOpen && (
              <form
                onSubmit={handleCreateSpotlight}
                className="space-y-2 rounded-2xl border border-[#C5A059]/35 bg-[#0F212A] p-3"
              >
                <p className="text-[11px] font-extrabold text-[#E8C97A]">
                  {lang === 'ar' ? 'انشر نصيحة طبية تروّج لعيادتك في تطبيق المرضى' : 'Publish Clinic Health Tip to Patient Community'}
                </p>
                <input
                  type="text"
                  value={spotlightTitle}
                  onChange={(e) => setSpotlightTitle(e.target.value)}
                  placeholder={
                    lang === 'ar'
                      ? 'مثال: ٣ علامات تحذيرية لدوالي الساقين متستناش عليها...'
                      : 'e.g., 3 early warning signs of diabetic foot you should never ignore...'
                  }
                  className="w-full rounded-xl border border-white/15 bg-black/30 px-3 py-2 text-[11px] text-white outline-none"
                />
                <button
                  type="submit"
                  className="w-full rounded-xl bg-[#00A79E] py-1.5 text-[11px] font-extrabold text-[#061318]"
                >
                  {lang === 'ar' ? 'نشر النصيحة + كارت الحجز' : 'Publish Tip + Clinic Card'}
                </button>
              </form>
            )}

            <div className="space-y-2.5">
              {threads.map((thread) => {
                const isReplying = selectedThreadId === thread.id;
                const unanswered = thread.answers.length === 0;
                return (
                  <div
                    key={thread.id}
                    className={`rounded-2xl border p-3 ${
                      unanswered
                        ? 'border-[#F28C28]/45 bg-[#15242B]'
                        : 'border-white/10 bg-white/[0.03]'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[9.5px]">
                      <span className="font-bold text-slate-300">{thread.authorName[lang]}</span>
                      <span
                        className={`rounded-full px-2 py-0.5 font-extrabold ${
                          unanswered
                            ? 'bg-[#F28C28]/20 text-[#F28C28]'
                            : 'bg-emerald-500/15 text-emerald-300'
                        }`}
                      >
                        {unanswered
                          ? lang === 'ar'
                            ? 'جديد • منتظر ردك'
                            : 'NEW • Needs Reply'
                          : lang === 'ar'
                          ? `${thread.answers.length} رد`
                          : `${thread.answers.length} Replied`}
                      </span>
                    </div>

                    <p className="mt-1 text-[11.5px] font-extrabold leading-snug">
                      {thread.questionTitle[lang]}
                    </p>
                    <p className="mt-0.5 text-[10px] text-slate-400">{thread.questionBody[lang]}</p>

                    {!isReplying ? (
                      <button
                        type="button"
                        disabled={!canRespondCommunity}
                        onClick={() => setSelectedThreadId(thread.id)}
                        className="mt-2.5 flex w-full items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#008080] to-[#0A5C66] py-2 text-[10.5px] font-extrabold text-white shadow disabled:opacity-40"
                      >
                        <MessageSquareReply className="h-3.5 w-3.5" />
                        <span>
                          {lang === 'ar'
                            ? 'كتابة رد طبي موثق'
                            : 'Write Medical Reply'}
                        </span>
                      </button>
                    ) : (
                      <div className="mt-2.5 space-y-2 rounded-xl border border-emerald-400/25 bg-black/30 p-2.5">
                        <textarea
                          rows={2}
                          value={answerText}
                          onChange={(e) => setAnswerText(e.target.value)}
                          placeholder={
                            lang === 'ar'
                              ? 'اكتب إجابتك الطبية هنا...'
                              : 'Type your verified medical advice...'
                          }
                          className="w-full rounded-lg border border-white/15 bg-black/40 px-2.5 py-1.5 text-[10.5px] text-white outline-none"
                        />

                        <label className="flex cursor-pointer items-center justify-between rounded-lg bg-emerald-500/10 px-2.5 py-1.5 text-[10px]">
                          <span className="font-bold text-emerald-300">
                            {lang === 'ar'
                              ? `إرفاق بطاقة حجز عيادتي (خصم VIP ${activeDoctor.vipDiscountPct}٪)`
                              : `Include Clinic Booking Card (${activeDoctor.vipDiscountPct}% VIP)`}
                          </span>
                          <input
                            type="checkbox"
                            checked={attachPromo}
                            onChange={(e) => setAttachPromo(e.target.checked)}
                            className="h-3.5 w-3.5 accent-emerald-500"
                          />
                        </label>

                        <div className="flex gap-1.5">
                          <button
                            type="button"
                            onClick={() => handleSendAnswer(thread.id)}
                            className="flex flex-1 items-center justify-center gap-1 rounded-xl bg-emerald-500 py-1.5 text-[10.5px] font-extrabold text-[#061318]"
                          >
                            <Send className="h-3 w-3" />
                            <span>{lang === 'ar' ? 'انشر الرد فوراً' : 'Publish Live Reply'}</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => setSelectedThreadId(null)}
                            className="rounded-xl bg-white/10 px-2.5 py-1.5 text-[10px] font-bold text-slate-300"
                          >
                            {lang === 'ar' ? 'إلغاء' : 'Cancel'}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* TAB 3: 30-SECOND DIGITAL e-Rx PAD SYNCED TO PATIENT APP */}
        {activeTab === 'erx' && (
          <div className="space-y-3 pb-4">
            <div className="rounded-2xl border border-[#00A79E]/30 bg-[#0B222A] p-3">
              <div className="flex items-center justify-between">
                <h3 className="flex items-center gap-1.5 text-xs font-extrabold text-[#00A79E]">
                  <ClipboardList className="h-4 w-4" />
                  {lang === 'ar' ? 'الروشتة الإلكترونية السريعة' : 'Digital Prescription Pad'}
                </h3>
                <span className="font-mono text-[9px] text-slate-400">Encrypted</span>
              </div>
              <p className="mt-1 text-[10px] text-slate-300">
                {lang === 'ar'
                  ? 'المريض: أحمد المنصور • تُرسل مباشرة لصيدلية جينيسيس وملف المريض.'
                  : 'Patient: Ahmed Al-Mansour • Sent directly to Medical Vault & Express Pharmacy.'}
              </p>
            </div>

            {rxSentBanner && (
              <div className="flex items-center gap-2 rounded-xl border border-emerald-400/40 bg-emerald-500/15 p-2.5 text-[10.5px] font-extrabold text-emerald-300">
                <Sparkles className="h-4 w-4 shrink-0" />
                <span>
                  {lang === 'ar'
                    ? 'تم إرسال الروشتة لتطبيق المريض وتجهيز سلة الصيدلية بنجاح'
                    : 'Digital e-Rx pushed live to Patient App & Express Pharmacy Cart'}
                </span>
              </div>
            )}

            <div className="space-y-1.5">
              <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                {lang === 'ar' ? 'اختر الأدوية والتحاليل المعتمدة' : 'Tap Medications & AccuLab Panels'}
              </p>
              {PHARMACY_CATALOG.slice(0, 5).map((item) => {
                const active = selectedRxIds.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() =>
                      setSelectedRxIds((prev) =>
                        prev.includes(item.id) ? prev.filter((x) => x !== item.id) : [...prev, item.id]
                      )
                    }
                    className={`flex w-full items-center justify-between rounded-xl border p-2.5 text-start transition ${
                      active
                        ? 'border-emerald-400/50 bg-emerald-500/15 text-white'
                        : 'border-white/10 bg-white/[0.03] text-slate-300'
                    }`}
                  >
                    <div className="min-w-0">
                      <p className="truncate text-[11px] font-bold">{item.name[lang]}</p>
                      <p className="truncate text-[9.5px] text-slate-400">{item.subtitle[lang]}</p>
                    </div>
                    <span className="ms-2 inline-flex shrink-0 items-center gap-1 font-mono text-[10px] font-bold text-[#E8C97A]">
                      {active ? <Check className="h-3 w-3 text-emerald-400" /> : <span>+</span>}
                      <span>{item.priceEgp} EGP</span>
                    </span>
                  </button>
                );
              })}
            </div>

            <textarea
              rows={2}
              value={rxNotes}
              onChange={(e) => setRxNotes(e.target.value)}
              placeholder={
                lang === 'ar'
                  ? 'تعليمات الجرعة والمتابعة (مثال: مرتين يومياً بعد الأكل)...'
                  : 'Dosage & follow-up instructions (e.g., Twice daily after meals)...'
              }
              className="w-full rounded-xl border border-white/15 bg-black/30 px-3 py-2 text-[11px] text-white outline-none"
            />

            <button
              type="button"
              onClick={handleSendRx}
              className="flex w-full items-center justify-center gap-1.5 rounded-2xl bg-gradient-to-r from-[#F28C28] to-[#D46D0B] py-2.5 text-xs font-extrabold text-white shadow-lg shadow-[#F28C28]/25 transition active:scale-[0.98]"
            >
              <Send className="h-4 w-4" />
              <span>
                {lang === 'ar'
                  ? `إرسال الروشتة (${selectedRxIds.length}) لتطبيق المريض`
                  : `Push Digital e-Rx (${selectedRxIds.length}) to Patient App`}
              </span>
            </button>

            {issuedPrescriptions.length > 0 && (
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-2.5 text-[10px]">
                <p className="font-bold text-slate-300">
                  {lang === 'ar' ? 'آخر روشتات مرسلة اليوم:' : 'Recently Pushed e-Rx Today:'}
                </p>
                {issuedPrescriptions.slice(0, 2).map((rx) => (
                  <div key={rx.id} className="mt-1 flex justify-between text-slate-400">
                    <span>
                      {rx.id} • {rx.items.length} {lang === 'ar' ? 'صنف' : 'items'}
                    </span>
                    <span className="font-mono text-emerald-400">{rx.issuedAt}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 4: SLOTS, FEES & GEVU INSTRUCTOR BRIDGE */}
        {activeTab === 'schedule' && (
          <div className="space-y-3 pb-4">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-3">
              <h3 className="text-xs font-extrabold">
                {lang === 'ar' ? 'مواعيد العيادة والفيديو (تفعيل فوري)' : 'Live Clinic & Telehealth Slots'}
              </h3>
              <p className="mt-0.5 text-[10px] text-slate-400">
                {lang === 'ar'
                  ? 'اقفل أو افتح أي ميعاد وهيتحدث فوراً عند المرضى'
                  : 'Toggle availability - syncs instantly across Web & Patient App'}
              </p>

              <div className="mt-2.5 space-y-1.5">
                {Object.entries(slotStatus).map(([slot, open]) => (
                  <div
                    key={slot}
                    className="flex items-center justify-between rounded-xl border border-white/10 bg-black/25 px-3 py-2 text-[11px]"
                  >
                    <span className="font-mono font-bold">{slot}</span>
                    <button
                      type="button"
                      onClick={() => setSlotStatus((p) => ({ ...p, [slot]: !p[slot] }))}
                      className={`rounded-full px-2.5 py-0.5 text-[9.5px] font-extrabold ${
                        open ? 'bg-emerald-500/20 text-emerald-300' : 'bg-slate-700/60 text-slate-400'
                      }`}
                    >
                      {open ? (lang === 'ar' ? 'متاح' : 'OPEN') : lang === 'ar' ? 'مغلق' : 'CLOSED'}
                    </button>
                  </div>
                ))}
              </div>
            </div>

            {/* GEVU Academy Teaching Earnings Bridge */}
            <div className="rounded-2xl border border-[#C5A059]/35 bg-gradient-to-br from-[#16232B] to-[#0C1820] p-3.5">
              <div className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#C5A059]/20 text-[#E8C97A]">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="text-xs font-extrabold text-[#E8C97A]">
                    {lang === 'ar' ? 'أكاديمية GEVU للتدريس الطبي' : 'GEVU Teaching & CME Royalties'}
                  </h3>
                  <p className="text-[10px] text-slate-400">gevu.genesisegypt.com • 70% Instructor Share</p>
                </div>
              </div>

              <div className="mt-2.5 flex items-center justify-between rounded-xl bg-black/30 px-3 py-2 text-[11px]">
                <span className="text-slate-300">
                  {lang === 'ar' ? 'أرباح الكورسات (الشهر ده):' : 'Monthly Course Royalties:'}
                </span>
                <span className="font-mono font-extrabold text-emerald-400">28,400 EGP</span>
              </div>

              <button
                type="button"
                onClick={onOpenGevuStudio}
                className="mt-2.5 flex w-full items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-[#C5A059] to-[#E8C97A] py-2 text-[11px] font-extrabold text-[#081117] shadow"
              >
                <Activity className="h-3.5 w-3.5" />
                <span>
                  {lang === 'ar' ? 'افتح استوديو المحاضرين على GEVU' : 'Open GEVU Instructor Studio'}
                </span>
              </button>
            </div>
          </div>
        )}
      </main>

      {/* Bottom Provider Navigation */}
      <nav className="relative z-20 mx-3 mb-2 mt-1 flex shrink-0 items-center justify-between rounded-3xl border border-emerald-400/20 bg-[#0A1A22]/95 px-2 py-2 shadow-2xl backdrop-blur-xl">
        {docNav.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              className={`relative flex min-w-[78px] flex-col items-center gap-0.5 rounded-2xl py-1 transition ${
                isActive ? 'text-emerald-300' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span className="text-[9px] font-extrabold">{item[lang]}</span>
              {item.badge && item.badge > 0 && (
                <span className="absolute right-3 top-0 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#F28C28] px-1 font-mono text-[8.5px] font-extrabold text-white">
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="flex shrink-0 justify-center pb-2 pt-0.5">
        <span className="h-1 w-28 rounded-full bg-white/25" />
      </div>
    </div>
  );
};
