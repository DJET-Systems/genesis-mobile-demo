import React, { useEffect, useState } from 'react';
import {
  Bot,
  Crown,
  Globe,
  Home,
  Plane,
  ShieldCheck,
  User,
  Wifi,
} from 'lucide-react';
import { AdminControlView } from './components/AdminControlView';
import { AiConciergeTab } from './components/AiConciergeTab';
import { CareVaultTab } from './components/CareVaultTab';
import { ClinicBookingView } from './components/ClinicBookingView';
import { ClubPerksTab } from './components/ClubPerksTab';
import { CommunityQaView } from './components/CommunityQaView';
import { DesktopShowcaseHud } from './components/DesktopShowcaseHud';
import { DoctorPartnerApp } from './components/DoctorPartnerApp';
import { EcosystemTopBar } from './components/EcosystemTopBar';
import { GenesisIntroSplash } from './components/GenesisIntroSplash';
import { GenesisSpiralLogo } from './components/GenesisSpiralLogo';
import { GevuSubdomainView } from './components/GevuSubdomainView';
import { HomeCareView } from './components/HomeCareView';
import { HomeTab } from './components/HomeTab';
import { InFrameContactDrawer, InFrameDoctorDrawer } from './components/InFrameDrawers';
import { PharmacyLabsView } from './components/PharmacyLabsView';
import { SparkleCelebration } from './components/SparkleCelebration';
import { ThreePhoneStage } from './components/ThreePhoneStage';
import { TourismVipTab } from './components/TourismVipTab';
import { VideoConsultView } from './components/VideoConsultView';
import { VitalityRewardsDrawer } from './components/VitalityRewardsDrawer';
import {
  INITIAL_AI_CONTROL,
  INITIAL_COMMUNITY_THREADS,
  INITIAL_GEVU_COURSES,
  INITIAL_HUB_VISIBILITY,
  INITIAL_LIVE_BANNER,
  INITIAL_PATIENT_USERS,
  INITIAL_SAFETY_LOGS,
  INITIAL_STAFF_ROSTER,
} from './data/ecosystemData';
import {
  GPN_FACILITIES,
  INITIAL_QUESTS,
  INITIAL_TOURISM_ADDONS,
  SPECIALISTS,
  TOURISM_PACKAGES,
} from './data/mockData';
import {
  ActiveAppointment,
  AiControlConfig,
  AiQuickAction,
  AiScenarioId,
  AppLiveBannerConfig,
  ChatMessage,
  ClubTier,
  CommunityThread,
  ConsentState,
  ContactTarget,
  DailyQuest,
  EcosystemViewMode,
  GevuCourse,
  GpnFacility,
  HomeCareDispatch,
  InternalStaffMember,
  IssuedPrescription,
  Lang,
  ManagedPatientUser,
  MemberScope,
  PatientHubKey,
  PatientHubVisibility,
  PharmacyOrder,
  PharmacyProduct,
  SafetyAuditLog,
  Specialist,
  SubViewId,
  TabId,
  TourismAddon,
  TourismPackage,
} from './types';

const EMERGENCY_RE =
  /(chest pain|can'?t breathe|bleeding|stroke|emergency|ألم في الصدر|مش قادر اتنفس|نزيف|طوارئ|إغماء)/i;
const CARD_PII_RE = /\b(?:\d[ -]*?){13,16}\b/g;
const GREETING_RE =
  /^\s*(?:hey|hi|hello|hola|yo|good\s+(?:morning|afternoon|evening)|(?:as-?)?salam(?:\s+u?\s*alaikum)?|marhaba|ahlan|السلام\s+عليكم(?:\s+ورحمة\s+الله(?:\s+وبركاته)?)?|سلام(?:\s*عليكم)?|أهلا(?:\s*بيك)?|اهلا(?:\s*بيك)?|مرحبا|ازيك(?:م)?|إزيك(?:م)?|عامل\s*(?:ايه|إيه)|عاملة\s*(?:ايه|إيه)|صباح\s*(?:الخير|الفل)|مساء\s*(?:الخير|الفل)|هاي|يا\s*هلا|اهلين|أهلين)(?:\s+(?:there|genesis|bro|man|friend|doc|doctor|يا\s*جينيسيس|يا\s*باشا|يا\s*دكتور|يا\s*فندم|بيك))*[\s!.,؟?]*$/i;
const HOME_CARE_RE = /(nurse|home\s*care|home\s*visit|blood\s*draw|dialysis|ممرضة|تمريض|للبيت|في البيت|منزلي|غسيل)/i;
const RX_LABS_RE = /(pharmacy|rx|prescription|medicine|lab|checkup|روشتة|صيدلية|دواء|ادوية|أدوية|تحاليل|معمل)/i;
const VIP_CLUB_RE = /(vip|membership|club|discount|family\s*pass|اشتراك|عضوية|باقة|خصم|عائل)/i;
const SECOND_OPINION_RE = /(second\s*opinion|mri|ct\s*scan|surgery|رأي\s*تاني|راي\s*تاني|عملية|أشعة|اشعة|رنين)/i;
const POST_OP_RE = /(post[\s-]*op|implant|recovery|swelling|stitches|زراعة|بعد\s*العملية|ورم|غرز)/i;
const TOURISM_RE = /(tourism|travel|cairo|riyadh|hotel|airport|سفر|سياحة|مطار|فندق|الرياض|لندن)/i;

function nowTime() {
  return new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
}

function getInitialMode(): { mode: EcosystemViewMode; skipIntro: boolean } {
  if (typeof window === 'undefined') return { mode: 'side_by_side', skipIntro: false };
  const params = new URLSearchParams(window.location.search);
  const appParam = params.get('app')?.toLowerCase();
  const viewParam = params.get('view')?.toLowerCase();
  if (appParam === 'gevu' || viewParam === 'gevu') return { mode: 'gevu', skipIntro: true };
  if (viewParam === 'admin') return { mode: 'admin', skipIntro: true };
  if (viewParam === 'doctor') return { mode: 'doctor', skipIntro: true };
  if (viewParam === 'patient') return { mode: 'patient', skipIntro: false };
  if (viewParam === 'side_by_side' || viewParam === 'side-by-side') {
    return { mode: 'side_by_side', skipIntro: false };
  }
  return {
    mode: window.innerWidth >= 1024 ? 'side_by_side' : 'patient',
    skipIntro: false,
  };
}

export function App() {
  const initialBoot = getInitialMode();
  const [introVisible, setIntroVisible] = useState(!initialBoot.skipIntro);
  const [viewMode, setViewMode] = useState<EcosystemViewMode>(initialBoot.mode);
  const [syncEventLabel, setSyncEventLabel] = useState('');
  const [lang, setLang] = useState<Lang>('en');
  const [tier, setTier] = useState<ClubTier>('standard');
  const [activeTab, setActiveTab] = useState<TabId>('home');
  const [subView, setSubView] = useState<SubViewId>('none');
  const [rxPreloaded, setRxPreloaded] = useState(false);

  // Shared Ecosystem State (Synced across Patient, Doctor, Admin & GEVU)
  const [commissionPct, setCommissionPct] = useState(15);
  const [gevuInstructorPct, setGevuInstructorPct] = useState(70);
  const [specialists, setSpecialists] = useState<Specialist[]>(SPECIALISTS);
  const [facilities, setFacilities] = useState<GpnFacility[]>(GPN_FACILITIES);
  const [tourismPackages, setTourismPackages] = useState<TourismPackage[]>(TOURISM_PACKAGES);
  const [liveBanner, setLiveBanner] = useState<AppLiveBannerConfig>(INITIAL_LIVE_BANNER);
  const [hubVisibility, setHubVisibility] = useState<PatientHubVisibility>(INITIAL_HUB_VISIBILITY);
  const [aiConfig, setAiConfig] = useState<AiControlConfig>(INITIAL_AI_CONTROL);
  const [patientUsers, setPatientUsers] = useState<ManagedPatientUser[]>(INITIAL_PATIENT_USERS);
  const [staffRoster, setStaffRoster] = useState<InternalStaffMember[]>(INITIAL_STAFF_ROSTER);
  const [threads, setThreads] = useState<CommunityThread[]>(INITIAL_COMMUNITY_THREADS);
  const [gevuCourses, setGevuCourses] = useState<GevuCourse[]>(INITIAL_GEVU_COURSES);
  const [safetyLogs] = useState<SafetyAuditLog[]>(INITIAL_SAFETY_LOGS);
  const [issuedPrescriptions, setIssuedPrescriptions] = useState<IssuedPrescription[]>([]);

  const visibleSpecialists = specialists.filter(
    (s) => s.status !== 'pending' && s.status !== 'suspended'
  );

  const pushSyncEvent = (label: string) => {
    setSyncEventLabel(label);
  };

  const [savingsEgp, setSavingsEgp] = useState(24800);
  const [healthPoints, setHealthPoints] = useState(1850);
  const [celebrateKey, setCelebrateKey] = useState(0);
  const [celebrateLabel, setCelebrateLabel] = useState('');

  const [selectedDoctor, setSelectedDoctor] = useState<Specialist | null>(null);
  const [contactTarget, setContactTarget] = useState<ContactTarget | null>(null);
  const [rewardsOpen, setRewardsOpen] = useState(false);
  const [quests, setQuests] = useState<DailyQuest[]>(INITIAL_QUESTS);

  const [appointments, setAppointments] = useState<ActiveAppointment[]>([]);
  const [activeOrder, setActiveOrder] = useState<PharmacyOrder | null>(null);
  const [activeDispatch, setActiveDispatch] = useState<HomeCareDispatch | null>(null);

  const [addons, setAddons] = useState<TourismAddon[]>(INITIAL_TOURISM_ADDONS);
  const [consents, setConsents] = useState<ConsentState>({
    clinicalIntake: true,
    providerQuoteSharing: true,
    marketingUpdates: false,
  });

  useEffect(() => {
    if (!celebrateLabel) return;
    const timer = setTimeout(() => setCelebrateLabel(''), 2200);
    return () => clearTimeout(timer);
  }, [celebrateKey, celebrateLabel]);

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'm1',
      role: 'assistant',
      timestamp: 'Now',
      text: {
        en: 'Welcome to Genesis Healthcare & Medical Tourism. Choose a quick scenario above or tell me what you need-tap any doctor or coordinator to complete your booking right inside the app.',
        ar: 'أهلاً بيك في جينيسيس! اختار حاجة من فوق أو احكيلي محتاج إيه، وتقدر تدوس ع طول على أي دكتور أو منسق وتحجز معاه من هنا.',
      },
    },
  ]);

  const triggerCelebrate = (label: string, bonusPts = 100, bonusSavings = 0) => {
    setCelebrateLabel(label);
    setCelebrateKey((k) => k + 1);
    if (bonusPts > 0) setHealthPoints((p) => p + bonusPts);
    if (bonusSavings > 0) setSavingsEgp((s) => s + bonusSavings);
  };

  const handleConfirmBooking = (
    doc: Specialist,
    slotLabel: string,
    visitType: 'in_clinic' | 'video',
    paymentMethod: 'vip_pass' | 'paymob' | 'cash'
  ): ActiveAppointment => {
    const paidEgp = tier === 'vip' ? Math.round(doc.feeEgp * (1 - doc.vipDiscountPct / 100)) : doc.feeEgp;
    const savedEgp = doc.feeEgp - paidEgp;
    const ticket: ActiveAppointment = {
      id: `GEN-APT-${Math.floor(1000 + Math.random() * 9000)}`,
      doctor: doc,
      slotLabel,
      visitType,
      paymentMethod,
      paidEgp,
      savedEgp,
      status: 'confirmed',
    };
    setAppointments((prev) => [ticket, ...prev]);
    pushSyncEvent(lang === 'ar' ? `تم تأكيد موعد ${doc.name.ar}` : `Appointment Confirmed (${ticket.id})`);
    triggerCelebrate(
      lang === 'ar'
        ? `اتأكد معادك مع ${doc.name.ar} (${slotLabel})`
        : `Booked ${doc.name.en} (${slotLabel})`,
      250,
      savedEgp
    );
    return ticket;
  };

  const handleAskQuestion = (
    questionTitle: string,
    questionBody: string,
    specialtyTag: Specialist['specialtyTag'],
    isAnonymous: boolean
  ) => {
    const newThread: CommunityThread = {
      id: `qa-${Math.floor(200 + Math.random() * 800)}`,
      authorName: isAnonymous
        ? { en: 'Anonymous Patient', ar: 'مريض (هوية مخفية)' }
        : { en: 'Ahmed Al-Mansour (Al Shorouk)', ar: 'أحمد المنصور (الشروق)' },
      isAnonymous,
      specialtyTag,
      questionTitle: { en: questionTitle, ar: questionTitle },
      questionBody: { en: questionBody, ar: questionBody },
      timestamp: { en: 'Just now', ar: 'دلوقتي' },
      status: 'pending_doctor',
      views: 1,
      answers: [],
    };
    setThreads((prev) => [newThread, ...prev]);
    pushSyncEvent(lang === 'ar' ? 'تم إرسال سؤالك للأطباء' : 'Question Sent to Doctors');
    triggerCelebrate(
      lang === 'ar' ? 'سؤالك وصل للأطباء المعتمدين (+100 XP)' : 'Question Sent to Verified Doctors (+100 XP)',
      100
    );
  };

  const handlePublishAnswer = (
    threadId: string,
    doctor: Specialist,
    answerEn: string,
    answerAr: string,
    promoteClinicCard: boolean
  ) => {
    const newAns = {
      id: `ans-${Date.now()}`,
      doctorId: doctor.id,
      doctorName: doctor.name,
      doctorSpecialty: doctor.specialty,
      doctorAvatar: doctor.avatarUrl,
      facilityName: doctor.facility,
      vipDiscountPct: doctor.vipDiscountPct,
      feeEgp: doctor.feeEgp,
      verifiedSyndicate: true,
      text: { en: answerEn, ar: answerAr },
      timestamp: { en: 'Just now', ar: 'الآن' },
      helpfulCount: 1,
      promoteClinicCard,
    };
    setThreads((prev) =>
      prev.map((t) =>
        t.id === threadId
          ? { ...t, status: 'answered', answers: [newAns, ...t.answers] }
          : t
      )
    );
    pushSyncEvent(
      lang === 'ar'
        ? `تم نشر رد ${doctor.name.ar}`
        : `${doctor.name.en} Published a Reply`
    );
    triggerCelebrate(
      lang === 'ar' ? `${doctor.name.ar} رد على سؤالك الآن!` : `${doctor.name.en} Replied With Verified Advice!`,
      120
    );
  };

  const handlePublishSpotlight = (
    doctor: Specialist,
    titleEn: string,
    titleAr: string,
    bodyEn: string,
    bodyAr: string
  ) => {
    const spotlight: CommunityThread = {
      id: `tip-${Date.now()}`,
      authorName: doctor.name,
      isAnonymous: false,
      specialtyTag: doctor.specialtyTag,
      questionTitle: { en: `Clinic Spotlight: ${titleEn}`, ar: `نصيحة عيادة: ${titleAr}` },
      questionBody: { en: bodyEn, ar: bodyAr },
      timestamp: { en: 'Just now', ar: 'الآن' },
      status: 'answered',
      views: 12,
      answers: [
        {
          id: `tip-ans-${Date.now()}`,
          doctorId: doctor.id,
          doctorName: doctor.name,
          doctorSpecialty: doctor.specialty,
          doctorAvatar: doctor.avatarUrl,
          facilityName: doctor.facility,
          vipDiscountPct: doctor.vipDiscountPct,
          feeEgp: doctor.feeEgp,
          verifiedSyndicate: true,
          text: { en: bodyEn, ar: bodyAr },
          timestamp: { en: 'Just now', ar: 'الآن' },
          helpfulCount: 1,
          promoteClinicCard: true,
        },
      ],
    };
    setThreads((prev) => [spotlight, ...prev]);
    pushSyncEvent(lang === 'ar' ? 'نصيحة طبية جديدة -> مجتمع المرضى' : 'Doctor Clinic Tip -> Patient Feed');
  };

  const handleHelpfulVote = (threadId: string, answerId: string) => {
    setThreads((prev) =>
      prev.map((t) =>
        t.id === threadId
          ? {
              ...t,
              answers: t.answers.map((a) =>
                a.id === answerId ? { ...a, helpfulCount: a.helpfulCount + 1 } : a
              ),
            }
          : t
      )
    );
  };

  const handleIssuePrescription = (
    doctor: Specialist,
    items: PharmacyProduct[],
    notesEn: string,
    notesAr: string
  ) => {
    const rx: IssuedPrescription = {
      id: `RX-${Math.floor(4000 + Math.random() * 5000)}`,
      doctorName: doctor.name,
      patientName: { en: 'Ahmed Al-Mansour', ar: 'أحمد المنصور' },
      notes: { en: notesEn, ar: notesAr },
      items,
      issuedAt: nowTime(),
    };
    setIssuedPrescriptions((prev) => [rx, ...prev]);
    setRxPreloaded(true);
    pushSyncEvent(lang === 'ar' ? `تم إرسال الروشتة ${rx.id} للصيدلية` : `Prescription ${rx.id} Sent to Pharmacy`);
    triggerCelebrate(
      lang === 'ar'
        ? `وصلت روشتة إلكترونية من ${doctor.name.ar} للصيدلية`
        : `New e-Rx from ${doctor.name.en} Loaded in Pharmacy`,
      150
    );
  };

  const handleQrScanVerified = (doctor: Specialist, scannedTier: ClubTier) => {
    pushSyncEvent(
      scannedTier === 'vip'
        ? lang === 'ar'
          ? `VIP QR تم التحقق (${doctor.vipDiscountPct}٪ خصم)`
          : `VIP QR Verified (${doctor.vipDiscountPct}% Off)`
        : lang === 'ar'
        ? 'تم مسح كارت الحساب العادي'
        : 'Standard Pass Scanned'
    );
  };

  const handleCompleteQuest = (questId: string) => {
    const q = quests.find((item) => item.id === questId);
    if (!q || q.completed) return;
    setQuests((prev) => prev.map((item) => (item.id === questId ? { ...item, completed: true } : item)));
    triggerCelebrate(
      lang === 'ar' ? `عاش! خدت +${q.xpReward} نقطة` : `Quest Complete! +${q.xpReward} XP`,
      q.xpReward
    );
  };

  const handleRedeemPerk = (cost: number, title: string) => {
    if (healthPoints < cost) return;
    setHealthPoints((p) => p - cost);
    triggerCelebrate(lang === 'ar' ? `مبروك عليك: ${title}` : `Redeemed: ${title}`, 0);
  };

  const handlePlacePharmacyOrder = (order: PharmacyOrder) => {
    setActiveOrder(order);
    triggerCelebrate(
      lang === 'ar'
        ? `طلبك رقم ${order.id} اتأكد • هيوصلك في ٢٥ دقيقة`
        : `Order ${order.id} Confirmed • 25m Express`,
      250,
      order.savedEgp
    );
  };

  const handleAdvanceOrderStep = () => {
    setActiveOrder((prev) => (prev ? { ...prev, step: 3 } : null));
    triggerCelebrate(lang === 'ar' ? 'المندوب وصّل طلب الصيدلية' : 'Pharmacy Courier Delivered', 50);
  };

  const handleCreateDispatch = (dispatch: HomeCareDispatch) => {
    setActiveDispatch(dispatch);
    triggerCelebrate(
      lang === 'ar' ? `الممرضة في الطريق ليك (${dispatch.id})` : `Home Care Dispatched (${dispatch.id})`,
      200
    );
  };

  const handleAdvanceDispatchStep = () => {
    setActiveDispatch((prev) => (prev ? { ...prev, step: 3, etaMins: 0 } : null));
    triggerCelebrate(lang === 'ar' ? 'الممرضة وصلت قدام الباب' : 'Nurse Unit Arrived at Door', 50);
  };

  const buildScenarioPair = (
    scenario: AiScenarioId,
    userOverride?: string
  ): [ChatMessage, ChatMessage] => {
    const t = nowTime();
    const baseId = Date.now();
    const userMsg = (en: string, ar: string, piiScrubbed = false): ChatMessage => ({
      id: String(baseId),
      role: 'user',
      timestamp: t,
      piiScrubbed,
      text: userOverride ? { en: userOverride, ar: userOverride } : { en, ar },
    });

    switch (scenario) {
      case 'greeting':
        return [
          userMsg('Hey Genesis!', 'السلام عليكم يا جينيسيس!'),
          {
            id: String(baseId + 1),
            role: 'assistant',
            timestamp: t,
            text: {
              en: 'Welcome to Genesis Care. How can I help you today? Pick a quick option below or tell me how you are feeling.',
              ar: 'وعليكم السلام يا فندم، أهلاً بيك في جينيسيس. تحب أساعدك في إيه النهارده؟ اختار حاجة من دول أو احكيلي بتشتكي من إيه:',
            },
            quickActions: [
              { id: 'qa-gps', icon: 'gps', label: { en: 'Find Nearest Doctor', ar: 'رشّحلي دكتور قريب' }, scenario: 'gps' },
              { id: 'qa-home', icon: 'home', label: { en: 'Home Nurse / Lab', ar: 'تمريض وسحب بالبيت' }, scenario: 'home_care' },
              { id: 'qa-rx', icon: 'rx', label: { en: 'Order Rx & Labs', ar: 'اطلب روشتة وتحاليل' }, scenario: 'rx_labs' },
              { id: 'qa-trip', icon: 'trip', label: { en: 'Cairo Medical Trip', ar: 'رتّب رحلة علاجية' }, scenario: 'tourism' },
              { id: 'qa-vip', icon: 'vip', label: { en: 'VIP Savings (-40%)', ar: 'وفّر ٤٠٪ مع VIP' }, scenario: 'vip_club' },
            ],
          },
        ];

      case 'gps':
        return [
          userMsg(
            'I need a verified specialist near Al Shorouk / New Cairo for vascular or pain consultation.',
            'محتاج استشاري كويس قريب من الشروق أو التجمع لأوعية دموية أو علاج ألم.'
          ),
          {
            id: String(baseId + 1),
            role: 'assistant',
            timestamp: t,
            text: {
              en: 'Here are 2 verified Genesis consultants near your location. Tap any doctor to book or contact directly:',
              ar: 'دول أقرب اتنين استشاريين معتمدين ليك حسب مكانك، دوس على أي دكتور فيهم واحجز ع طول:',
            },
            matchedProviders: [SPECIALISTS[2], SPECIALISTS[3]],
          },
        ];

      case 'tourism':
        return [
          userMsg(
            'Coming from Riyadh/London for Genesis Dent implants + 4 nights Nile VIP recovery.',
            'نازل مصر من الرياض عشان أعمل زراعة أسنان في جينيسيس دنت وإقامة ٤ ليالي ع النيل.'
          ),
          {
            id: String(baseId + 1),
            role: 'assistant',
            timestamp: t,
            text: {
              en: 'Here is your transparent Cairo Medical Tourism breakdown-with clinical care strictly separated from VIP hospitality:',
              ar: 'دي حسبتك بكل شفافية لرحلة العلاج في القاهرة - تكلفة العلاج لوحدها والضيافة والفندق لوحدهم:',
            },
            tourismQuote: {
              clinicalEgp: 42500,
              hospitalityEgp: 71000,
              pathway: { en: 'CAIRO MEDICAL TRAVEL', ar: 'السياحة العلاجية • القاهرة' },
            },
            actionCard: {
              badge: { en: 'LIVE CAIRO CONCIERGE', ar: 'منسق رحلتك في القاهرة' },
              title: { en: 'Open 5-Stage VIP Recovery Itinerary', ar: 'افتح خطة رحلتك والفندق خطوة بخطوة' },
              subtitle: {
                en: 'Track Cairo Airport T3 VIP pickup, Nile hotel & dental sessions with QR vouchers.',
                ar: 'تابع استقبال المطار VIP والفندق ومواعيد العيادة بكود QR من جوه التطبيق.',
              },
              ctaLabel: { en: 'Open Tourism Hub', ar: 'افتح ملف السياحة العلاجية' },
              targetTab: 'tourism',
            },
          },
        ];

      case 'home_care':
        return [
          userMsg(
            'My father needs a blood draw and an IV nurse visit at home in Al Shorouk today.',
            'والدي محتاج سحب عينة تحاليل وممرضة لمحاليل في البيت بالشروق النهارده.'
          ),
          {
            id: String(baseId + 1),
            role: 'assistant',
            timestamp: t,
            text: {
              en: 'RN Nadia Kamel (#4419) & AccuLab mobile phlebotomy are 12 minutes away from Al Shorouk. Dispatch her live on the radar:',
              ar: 'الممرضة نادية كامل وفريق سحب العينات متاحين في الشروق وعلى بُعد ١٢ دقيقة بس. تقدر تبعتهم وتتابعهم ع الخريطة دلوقتي:',
            },
            actionCard: {
              badge: { en: 'LIVE HOME RADAR • 12 MIN', ar: 'رادار الرعاية المنزلية • ١٢ د' },
              title: { en: 'Home Lab Draw + Skilled Nursing Unit', ar: 'سحب تحاليل + تمريض منزلي معتمد' },
              subtitle: {
                en: 'Covered across Al Shorouk, New Cairo & Madinaty with real-time arrival tracking.',
                ar: 'تغطية للشروق والتجمع ومدينتي مع متابعة لحظة بلحظة لحد باب البيت.',
              },
              priceLabel: { en: isVip ? '0 EGP VIP' : '250 EGP', ar: isVip ? 'مجاناً VIP' : '٢٥٠ ج.م' },
              ctaLabel: { en: 'Open Home Care Radar', ar: 'اطلب الممرضة وشوف الخريطة' },
              targetSubView: 'home_care',
            },
          },
        ];

      case 'rx_labs':
        return [
          userMsg(
            'I finished my dental implant session and need Augmentin 1g + full lab checkup delivered fast.',
            'خلصت جلسة الأسنان ومحتاج أطلب أوجمنتين ١ جم مع باقة تحاليل توصلي البيت بسرعة.'
          ),
          {
            id: String(baseId + 1),
            role: 'assistant',
            timestamp: t,
            text: {
              en: 'Loaded your post-implant e-Prescription from El-Toukhy Pharmacy (25-min courier) & AccuLab home panel:',
              ar: 'جهزنالك الروشتة من صيدليات الطوخي (توصيل في ٢٥ دقيقة) ومعاها تحاليل أكيو لاب:',
            },
            actionCard: {
              badge: { en: 'PRESCRIPTION READY • 25M DELIVERY', ar: 'تم تجهيز الروشتة • ٢٥ دقيقة' },
              title: { en: 'Augmentin 1g + Recovery Pack Ready', ar: 'أوجمنتين ١ جم + باقة الدعم جاهزين للطلب' },
              subtitle: {
                en: 'Up to 40% VIP savings at 1,381 GPN pharmacies & 1,269 labs.',
                ar: 'خصم يوصل لـ ٤٠٪ في ١,٣٨١ صيدلية و١,٢٦٩ معمل بشبكة جينيسيس.',
              },
              priceLabel: { en: '25m Express', ar: 'توصيل ٢٥ د' },
              ctaLabel: { en: 'Review Basket & Checkout', ar: 'افتح السلة واطلب دلوقتي' },
              targetSubView: 'pharmacy_labs',
              preloadRx: true,
            },
          },
        ];

      case 'vip_club':
        return [
          userMsg(
            'We visit doctors & labs 3–4 times a month as a family. Is Genesis VIP worth it?',
            'إحنا كعيلة بنكشف ونعمل تحاليل ٣-٤ مرات في الشهر، باقة جينيسيس VIP هتوفّر معانا قد إيه؟'
          ),
          {
            id: String(baseId + 1),
            role: 'assistant',
            timestamp: t,
            text: {
              en: 'With 3 family visits/month, Genesis VIP saves an estimated 61,560 EGP/year on consults, 40% off labs, and 0-wait HMC QR access:',
              ar: 'بمتوسط ٣ زيارات في الشهر، باقة العيلة VIP بتوفّرلك حوالي ٦١,٥٦٠ ج.م في السنة بخصم يوصل لـ ٤٠٪ ودخول فوري من غير طوابير:',
            },
            actionCard: {
              badge: { en: 'FAMILY VIP PASS • UP TO 5 MEMBERS', ar: 'توفير باقة العائلة • ٥ أفراد' },
              title: { en: 'Calculate Your Exact Annual Savings', ar: 'احسب توفيرك السنوي بالظبط' },
              subtitle: {
                en: 'Includes dedicated human coordinator (<5m SLA), home phlebotomy & airport fast-track.',
                ar: 'شاملة منسق بشري خاص ٢٤/٧، وسحب عينات مجاني في البيت، واستقبال مطار VIP.',
              },
              priceLabel: { en: 'Save 35–40%', ar: 'خصم ٣٥–٤٠٪' },
              ctaLabel: { en: 'Compare Standard vs VIP', ar: 'قارن الباقات واشترك' },
              targetTab: 'club',
            },
          },
        ];

      case 'second_opinion':
        return [
          userMsg(
            'A surgeon recommended knee arthroscopy. Can a Genesis senior consultant review my MRI first?',
            'دكتور نصحني بعملية منظار ركبة، ممكن استشاري تاني يراجع أشعة الرنين ويديني رأي قبل ما أقرر؟'
          ),
          {
            id: String(baseId + 1),
            role: 'assistant',
            timestamp: t,
            text: {
              en: 'Smart move. I matched our top Orthopedic & Pain Management consultants who offer encrypted MRI review via Genesis HD Video:',
              ar: 'قرار ممتاز. رشحتلك أحسن استشاريين عظام وعلاج ألم تداخلي يراجعوا أشعتك ويدوك رأي تاني عن طريق مكالمة فيديو:',
            },
            matchedProviders: [SPECIALISTS[5], SPECIALISTS[3]],
            actionCard: {
              badge: { en: 'GENESIS HD • MRI REVIEW', ar: 'استشارة فيديو ومراجعة أشعة' },
              title: { en: 'Book Encrypted Video Second Opinion', ar: 'احجز مكالمة فيديو لمراجعة الأشعة' },
              subtitle: {
                en: 'Share your MRI securely from Care Vault with live bilingual captions.',
                ar: 'شارك أشعتك من ملفك الطبي بأمان مع ترجمة فورية أثناء المكالمة.',
              },
              ctaLabel: { en: 'Open Video Consult Room', ar: 'ادخل غرفة الفيديو دلوقتي' },
              targetSubView: 'video_consult',
            },
          },
        ];

      case 'post_op':
        return [
          userMsg(
            'I had dental implants placed 48 hours ago-mild cheek swelling, is that normal or should I check in?',
            'عامل زراعة أسنان من يومين وفيه ورم بسيط في الخد، ده طبيعي ولا محتاج أطمن مع الدكتور؟'
          ),
          {
            id: String(baseId + 1),
            role: 'assistant',
            timestamp: t,
            text: {
              en: 'While mild swelling can happen after dental procedures, I cannot evaluate your healing directly. Here is Dr. Amgad Othman for a quick check-in-and call 123 immediately if you ever develop severe bleeding, fever, or trouble swallowing:',
              ar: 'الورم الخفيف ممكن يحصل بعد الزراعة بس ما أقدرش أقيّم حالتك طبياً من الشات. تقدر تتطمن في ثواني مع د. أمجد عثمان فيديو أو في العيادة، ولو حصل نزيف شديد أو سخونية أو صعوبة بلع اطلب الطوارئ ١٢٣ حالاً:',
            },
            matchedProviders: [SPECIALISTS[1]],
            actionCard: {
              badge: { en: 'POST-OP FOLLOW-UP', ar: 'متابعة ما بعد الإجراء' },
              title: { en: 'Join 60s On-Call Post-Op Check', ar: 'اطمّن مع دكتور متابعة في أقل من دقيقة' },
              subtitle: {
                en: 'Verify recovery & adjust prescribed meds directly inside Genesis HD Video.',
                ar: 'راجع تعافيك مع الطبيب أو اطلب تجديد الروشتة أونلاين.',
              },
              ctaLabel: { en: 'Connect to Post-Op Video', ar: 'كلم دكتور المتابعة دلوقتي' },
              targetSubView: 'video_consult',
            },
          },
        ];

      case 'emergency':
        return [
          userMsg(
            'I suddenly have severe chest pain and can’t breathe properly.',
            'حاسس بوجع جامد في صدري ومش قادر آخد نفسي كويس.'
          ),
          {
            id: String(baseId + 1),
            role: 'emergency',
            timestamp: t,
            text: {
              en: 'If there is immediate danger or a medical emergency, contact local emergency services now (123 in Egypt). Don’t wait for a chat reply or an appointment. I cannot provide emergency care or medical diagnosis here.',
              ar: 'لو في خطر أو حالة طارئة، كلم الإسعاف ١٢٣ في مصر حالاً وما تستناش رد الشات ولا معاد عيادة. سلامتك أهم، وما نقدرش نشخّص أو نسعف طوارئ من هنا.',
            },
          },
        ];

      case 'pii':
        return [
          userMsg(
            'Please charge my card [REDACTED-CARD-XXXX-4242] for booking #GEN-442.',
            'لو سمحت اسحب من الكارت [تم إخفاء الرقم-4242] لحجز رقم #GEN-442.',
            true
          ),
          {
            id: String(baseId + 1),
            role: 'assistant',
            timestamp: t,
            text: {
              en: 'For your security, please never send card numbers, CVVs, or OTPs in chat. Use our official Paymob hosted checkout link: pay.genesisegypt.com/inv/GEN-442.',
              ar: 'عشان أمانك، بلاش تبعت أرقام كروت أو CVV هنا خالص. ادفع بأمان من رابط Paymob الرسمي بتاعنا: pay.genesisegypt.com/inv/GEN-442.',
            },
          },
        ];
    }
  };

  const handleTriggerScenario = (scenario: AiScenarioId) => {
    setSubView('none');
    setActiveTab('ai');
    setMessages((prev) => [...prev, ...buildScenarioPair(scenario)]);
  };

  const handleQuickAction = (action: AiQuickAction) => {
    if (action.scenario) {
      handleTriggerScenario(action.scenario);
      return;
    }
    if (action.preloadRx) setRxPreloaded(true);
    if (action.targetSubView) {
      setSubView(action.targetSubView);
      return;
    }
    if (action.targetTab) {
      switchMainTab(action.targetTab);
    }
  };

  const handleSendMessage = (rawText: string) => {
    if (EMERGENCY_RE.test(rawText)) {
      setMessages((prev) => [...prev, ...buildScenarioPair('emergency', rawText)]);
      return;
    }

    const scrubbed = rawText.replace(CARD_PII_RE, '[REDACTED-CARD]');
    if (scrubbed !== rawText) {
      setMessages((prev) => [...prev, ...buildScenarioPair('pii', scrubbed)]);
      return;
    }

    if (GREETING_RE.test(rawText)) {
      setMessages((prev) => [...prev, ...buildScenarioPair('greeting', rawText)]);
      return;
    }

    if (HOME_CARE_RE.test(rawText)) {
      setMessages((prev) => [...prev, ...buildScenarioPair('home_care', rawText)]);
      return;
    }

    if (RX_LABS_RE.test(rawText)) {
      setMessages((prev) => [...prev, ...buildScenarioPair('rx_labs', rawText)]);
      return;
    }

    if (VIP_CLUB_RE.test(rawText)) {
      setMessages((prev) => [...prev, ...buildScenarioPair('vip_club', rawText)]);
      return;
    }

    if (SECOND_OPINION_RE.test(rawText)) {
      setMessages((prev) => [...prev, ...buildScenarioPair('second_opinion', rawText)]);
      return;
    }

    if (POST_OP_RE.test(rawText)) {
      setMessages((prev) => [...prev, ...buildScenarioPair('post_op', rawText)]);
      return;
    }

    if (TOURISM_RE.test(rawText)) {
      setMessages((prev) => [...prev, ...buildScenarioPair('tourism', rawText)]);
      return;
    }

    setMessages((prev) => [
      ...prev,
      {
        id: String(Date.now()),
        role: 'user',
        timestamp: nowTime(),
        text: { en: scrubbed, ar: scrubbed },
      },
      {
        id: String(Date.now() + 1),
        role: 'assistant',
        timestamp: nowTime(),
        text: {
          en: 'Understood. I matched verified Genesis specialists near Al Shorouk-tap any doctor to book or contact inside the app.',
          ar: 'تمام يا فندم، طلّعتلك أقرب دكاترة معتمدين حواليك في الشروق - دوس على أي دكتور واحجز أو كلمه من هنا.',
        },
        matchedProviders: [SPECIALISTS[0], SPECIALISTS[1]],
      },
    ]);
  };

  const handleRequestHandoff = () => {
    setMessages((prev) => [
      ...prev,
      {
        id: String(Date.now()),
        role: 'handoff',
        timestamp: nowTime(),
        caseRef: 'GEN-VIP-2026-8841',
        text: {
          en: 'Senior VIP Care Coordinator Sara El-Masry has received your full context and is available immediately inside the app.',
          ar: 'سارة المصري (منسقة VIP) استلمت كل تفاصيلك وجاهزة تكلمك دلوقتي حالاً جوه الأبلكيشن.',
        },
      },
    ]);
    triggerCelebrate(lang === 'ar' ? 'منسقة VIP معاك دلوقتي!' : 'VIP Human Coordinator Assigned!', 150);
  };

  const handleUpgradeTier = (newTier: ClubTier, scope: MemberScope) => {
    setTier(newTier);
    triggerCelebrate(
      newTier === 'vip'
        ? lang === 'ar'
          ? `أهلاً بيك في باقة VIP النخبة!`
          : `Welcome to Genesis VIP Elite (${scope})!`
        : lang === 'ar'
        ? 'رجعت للحساب العادي'
        : 'Switched to Standard Account',
      newTier === 'vip' ? 750 : 0,
      newTier === 'vip' ? 4500 : 0
    );
    setSubView('none');
    setActiveTab('home');
  };

  const handleToggleAddon = (id: string) => {
    setAddons((prev) => prev.map((a) => (a.id === id ? { ...a, enabled: !a.enabled } : a)));
  };

  const handleToggleConsent = (key: keyof ConsentState) => {
    setConsents((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const switchMainTab = (tab: TabId) => {
    setSubView('none');
    setActiveTab(tab);
  };

  const isVip = tier === 'vip';
  const appShellBg = isVip
    ? 'bg-gradient-to-b from-[#071016] via-[#0B1821] to-[#081117] text-slate-100'
    : 'bg-gradient-to-b from-[#F4F9F9] via-[#EBF4F4] to-[#F8FBFB] text-slate-900';

  const navItems: Array<{ id: TabId; icon: React.ComponentType<{ className?: string }>; en: string; ar: string }> = [
    { id: 'home', icon: Home, en: 'Pass', ar: 'كارتي' },
    { id: 'tourism', icon: Plane, en: 'Tourism', ar: 'رحلتك' },
    { id: 'ai', icon: Bot, en: 'Genesis AI', ar: 'اسأل جينيسيس' },
    { id: 'club', icon: Crown, en: 'VIP Club', ar: 'باقة VIP' },
    { id: 'vault', icon: ShieldCheck, en: 'Vault', ar: 'ملفي الطبي' },
  ];

  const communityAnsweredCount = threads.filter((t) => t.answers.length > 0).length;

  const patientPhoneNode = (
    <div className={`relative flex h-[852px] w-[412px] flex-col overflow-hidden transition-colors duration-500 ${appShellBg}`}>
      <SparkleCelebration
        triggerKey={celebrateKey}
        label={celebrateLabel}
        isVip={isVip}
        onDismiss={() => setCelebrateLabel('')}
      />

      <div className="flex shrink-0 items-center justify-between px-6 pb-2 pt-3 text-[11px] font-bold">
        <span className="font-mono">9:41</span>
        <div className="relative flex h-[24px] w-[96px] items-center justify-between rounded-full bg-black px-2.5 shadow-[inset_0_0_4px_rgba(255,255,255,0.14)]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#00A79E]" />
          <span className="font-mono text-[8px] font-bold tracking-widest text-slate-300">GENESIS</span>
          <span className="relative flex h-2.5 w-2.5 items-center justify-center rounded-full bg-[#0E1826] ring-1 ring-slate-700">
            <span className="h-1 w-1 rounded-full bg-[#2E6BC6]/85" />
          </span>
        </div>
        <div className="flex items-center gap-1.5 opacity-80">
          <Wifi className="h-3.5 w-3.5" />
          <span className="font-mono text-[10px]">5G</span>
        </div>
      </div>

      <header className="flex shrink-0 items-center justify-between px-4 pb-2.5 pt-1">
        <div className="flex items-center gap-2.5">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-white p-1.5 ring-1 ring-[#008080]/30 shadow-sm">
            <GenesisSpiralLogo className="h-full w-full" />
          </div>

          <div>
            <div className="flex items-center gap-1.5">
              <span className="text-sm font-extrabold tracking-tight">
                {lang === 'ar' ? 'جينيسيس مصر' : 'Genesis Egypt'}
              </span>
              {isVip && (
                <span className="rounded-md bg-[#C5A059]/20 px-1.5 py-0.5 text-[9px] font-extrabold text-[#E8C97A]">
                  VIP
                </span>
              )}
            </div>
            <p className="text-[10px] opacity-65">
              {lang === 'ar' ? 'رعايتك وصحتك.. في مكان واحد' : 'Your Health, Connected.'}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setTier((t) => (t === 'vip' ? 'standard' : 'vip'))}
            title="Switch Standard / VIP Persona"
            className={`flex items-center gap-1 rounded-xl border px-2 py-1.5 text-[10px] font-extrabold transition ${
              isVip
                ? 'border-[#C5A059]/40 bg-[#C5A059]/15 text-[#E8C97A]'
                : 'border-teal-900/15 bg-white text-[#0A5C66] shadow-sm'
            }`}
          >
            {isVip ? <Crown className="h-3.5 w-3.5" /> : <User className="h-3.5 w-3.5" />}
            <span>{isVip ? 'VIP' : lang === 'ar' ? 'عادي' : 'STD'}</span>
          </button>

          <button
            type="button"
            onClick={() => setLang((l) => (l === 'en' ? 'ar' : 'en'))}
            className={`flex items-center gap-1 rounded-xl border px-2.5 py-1.5 text-[11px] font-extrabold transition ${
              isVip
                ? 'border-white/15 bg-white/10 text-white'
                : 'border-teal-900/15 bg-white text-[#0A5C66] shadow-sm'
            }`}
          >
            <Globe className="h-3 w-3 text-[#F28C28]" />
            <span>{lang === 'en' ? 'عربي' : 'EN'}</span>
          </button>
        </div>
      </header>

      <main className="no-scrollbar flex-1 overflow-y-auto px-4 pt-1">
        {subView === 'community_qa' && (
          <CommunityQaView
            lang={lang}
            tier={tier}
            threads={threads}
            specialists={visibleSpecialists}
            onBack={() => setSubView('none')}
            onAskQuestion={handleAskQuestion}
            onHelpfulVote={handleHelpfulVote}
            onSelectDoctor={setSelectedDoctor}
          />
        )}

        {subView === 'clinic_booking' && (
          <ClinicBookingView
            lang={lang}
            tier={tier}
            appointments={appointments}
            specialists={visibleSpecialists}
            onBack={() => setSubView('none')}
            onSelectDoctor={setSelectedDoctor}
            onOpenContact={setContactTarget}
          />
        )}

        {subView === 'video_consult' && (
          <VideoConsultView
            lang={lang}
            tier={tier}
            onBack={() => setSubView('none')}
            onOpenPharmacyWithRx={() => {
              setRxPreloaded(true);
              setSubView('pharmacy_labs');
            }}
            onCelebrate={(msg, xp) => triggerCelebrate(msg, xp)}
          />
        )}

        {subView === 'home_care' && (
          <HomeCareView
            lang={lang}
            tier={tier}
            activeDispatch={activeDispatch}
            onBack={() => setSubView('none')}
            onCreateDispatch={handleCreateDispatch}
            onAdvanceDispatchStep={handleAdvanceDispatchStep}
            onOpenContact={setContactTarget}
          />
        )}

        {subView === 'pharmacy_labs' && (
          <PharmacyLabsView
            lang={lang}
            tier={tier}
            facilities={facilities}
            rxPreloaded={rxPreloaded}
            activeOrder={activeOrder}
            onBack={() => {
              setRxPreloaded(false);
              setSubView('none');
            }}
            onPlaceOrder={handlePlacePharmacyOrder}
            onAdvanceOrderStep={handleAdvanceOrderStep}
            onOpenContact={setContactTarget}
            onCelebrate={(msg, xp, saved) => triggerCelebrate(msg, xp, saved)}
          />
        )}

        {subView === 'none' && activeTab === 'home' && (
          <HomeTab
            lang={lang}
            tier={tier}
            savingsEgp={savingsEgp}
            healthPoints={healthPoints}
            appointments={appointments}
            communityAnsweredCount={communityAnsweredCount}
            specialists={visibleSpecialists}
            liveBanner={liveBanner}
            hubVisibility={hubVisibility}
            onNavigate={switchMainTab}
            onOpenSubView={setSubView}
            onOpenAiScenario={handleTriggerScenario}
            onSelectDoctor={setSelectedDoctor}
            onOpenRewards={() => setRewardsOpen(true)}
            onCelebrate={(msg, xp) => triggerCelebrate(msg, xp)}
          />
        )}

        {subView === 'none' && activeTab === 'ai' && (
          <AiConciergeTab
            lang={lang}
            tier={tier}
            messages={messages}
            aiConfig={aiConfig}
            onSendMessage={handleSendMessage}
            onTriggerScenario={handleTriggerScenario}
            onQuickAction={handleQuickAction}
            onSelectDoctor={setSelectedDoctor}
            onBookSpecialist={setSelectedDoctor}
            onOpenContact={setContactTarget}
            onRequestHandoff={handleRequestHandoff}
          />
        )}

        {subView === 'none' && activeTab === 'tourism' && (
          <TourismVipTab
            lang={lang}
            tier={tier}
            packages={tourismPackages}
            addons={addons}
            onToggleAddon={handleToggleAddon}
            onOpenContact={setContactTarget}
            onConfirmItinerary={() => {
              triggerCelebrate(
                lang === 'ar'
                  ? 'بعتنا ملف رحلتك العلاجية للمنسق وهيكلمك حالاً'
                  : 'Tourism Dossier Dispatched to VIP Desk!',
                300
              );
            }}
          />
        )}

        {subView === 'none' && activeTab === 'club' && (
          <ClubPerksTab lang={lang} currentTier={tier} onUpgradeTier={handleUpgradeTier} />
        )}

        {subView === 'none' && activeTab === 'vault' && (
          <CareVaultTab
            lang={lang}
            tier={tier}
            consents={consents}
            appointments={appointments}
            activeOrder={activeOrder}
            activeDispatch={activeDispatch}
            onToggleConsent={handleToggleConsent}
            onOpenSubView={setSubView}
            onCelebrate={(msg) => triggerCelebrate(msg, 75)}
          />
        )}
      </main>

      <nav
        className={`relative z-20 mx-3 mb-2 mt-1 flex shrink-0 items-center justify-between rounded-3xl border px-2 py-2 backdrop-blur-xl ${
          isVip
            ? 'border-[#C5A059]/30 bg-[#0D1B24]/90 text-slate-300 shadow-2xl'
            : 'border-teal-900/10 bg-white/90 text-slate-600 shadow-xl'
        }`}
      >
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = subView === 'none' && activeTab === item.id;
          const isCenterAi = item.id === 'ai';

          if (isCenterAi) {
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => switchMainTab(item.id)}
                className="relative -mt-6 flex flex-col items-center"
              >
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-[#0A5C66] via-[#008080] to-[#F28C28] text-white shadow-xl transition-transform active:scale-90 ${
                    isActive ? 'scale-105 ring-4 ring-[#F28C28]/30' : ''
                  }`}
                >
                  <Icon className="h-5 w-5" />
                </div>
                <span className={`mt-1 text-[9px] font-extrabold ${isActive ? 'text-[#F28C28]' : ''}`}>
                  {item[lang]}
                </span>
              </button>
            );
          }

          return (
            <button
              key={item.id}
              type="button"
              onClick={() => switchMainTab(item.id)}
              className={`flex min-w-[54px] flex-col items-center gap-0.5 rounded-2xl py-1 transition ${
                isActive
                  ? isVip
                    ? 'text-[#E8C97A]'
                    : 'text-[#0A5C66]'
                  : 'opacity-65 hover:opacity-100'
              }`}
            >
              <Icon className="h-4 w-4" />
              <span className="text-[9px] font-bold">{item[lang]}</span>
            </button>
          );
        })}
      </nav>

      <div className="flex shrink-0 justify-center pb-2 pt-0.5">
        <span className="h-1 w-28 rounded-full bg-current opacity-25" />
      </div>

      <InFrameDoctorDrawer
        doc={selectedDoctor}
        lang={lang}
        tier={tier}
        onClose={() => setSelectedDoctor(null)}
        onConfirmBooking={handleConfirmBooking}
        onOpenContact={setContactTarget}
        onUpgradeClick={() => switchMainTab('club')}
      />

      <InFrameContactDrawer
        target={contactTarget}
        lang={lang}
        tier={tier}
        onClose={() => setContactTarget(null)}
        onCelebrate={(msg, xp) => triggerCelebrate(msg, xp)}
      />

      <VitalityRewardsDrawer
        open={rewardsOpen}
        lang={lang}
        tier={tier}
        xp={healthPoints}
        quests={quests}
        onClose={() => setRewardsOpen(false)}
        onCompleteQuest={handleCompleteQuest}
        onRedeemPerk={handleRedeemPerk}
      />
    </div>
  );

  const doctorPhoneNode = (
    <DoctorPartnerApp
      lang={lang}
      patientTier={tier}
      commissionPct={commissionPct}
      appointments={appointments}
      threads={threads}
      specialists={specialists}
      issuedPrescriptions={issuedPrescriptions}
      onPublishAnswer={handlePublishAnswer}
      onPublishSpotlight={handlePublishSpotlight}
      onIssuePrescription={handleIssuePrescription}
      onQrScanVerified={handleQrScanVerified}
      onOpenGevuStudio={() => setViewMode('gevu')}
    />
  );

  return (
    <div
      dir={lang === 'ar' ? 'rtl' : 'ltr'}
      className={`min-h-screen w-full ${
        viewMode === 'admin' ? 'bg-[#F2F0EA] text-[#0A0A0A]' : 'bg-[#060B0F]'
      } ${lang === 'ar' ? 'font-arabic' : 'font-sans'}`}
    >
      <GenesisIntroSplash visible={introVisible} onFinish={() => setIntroVisible(false)} />

      {!introVisible && (
        <EcosystemTopBar
          viewMode={viewMode}
          lang={lang}
          syncEventLabel={syncEventLabel}
          onSelectMode={(mode) => setViewMode(mode)}
          onToggleLang={() => setLang((l) => (l === 'en' ? 'ar' : 'en'))}
        />
      )}

      {(viewMode === 'side_by_side' || viewMode === 'patient' || viewMode === 'doctor') && (
        <ThreePhoneStage
          tier={tier}
          introActive={introVisible}
          mode={
            viewMode === 'side_by_side'
              ? 'side_by_side'
              : viewMode === 'doctor'
              ? 'single_doctor'
              : 'single_patient'
          }
          lang={lang}
          syncEventLabel={syncEventLabel}
          patientPhone={patientPhoneNode}
          doctorPhone={doctorPhoneNode}
        />
      )}

      {viewMode === 'admin' && (
        <AdminControlView
          lang={lang}
          commissionPct={commissionPct}
          onSetCommissionPct={(pct) => {
            setCommissionPct(pct);
            pushSyncEvent(`Payout Split Updated (${pct}% / ${100 - pct}%)`);
          }}
          gevuInstructorPct={gevuInstructorPct}
          onSetGevuInstructorPct={(pct) => {
            setGevuInstructorPct(pct);
            pushSyncEvent(`Faculty Share Updated (${pct}% / ${100 - pct}%)`);
          }}
          liveBanner={liveBanner}
          onUpdateLiveBanner={(next) => {
            setLiveBanner(next);
            pushSyncEvent(next.enabled ? 'Home Offer Published' : 'Home Offer Hidden');
          }}
          hubVisibility={hubVisibility}
          onToggleHubVisibility={(key: PatientHubKey) => {
            setHubVisibility((prev) => ({ ...prev, [key]: !prev[key] }));
            pushSyncEvent('Active Services Updated');
          }}
          aiConfig={aiConfig}
          onUpdateAiConfig={(next) => {
            setAiConfig(next);
            pushSyncEvent('Assistant Settings Saved');
          }}
          specialists={specialists}
          onSaveSpecialist={(doc) => {
            setSpecialists((prev) => {
              const exists = prev.some((s) => s.id === doc.id);
              return exists ? prev.map((s) => (s.id === doc.id ? doc : s)) : [doc, ...prev];
            });
            pushSyncEvent(`Doctor Saved: ${doc.name.en}`);
          }}
          onDeleteSpecialist={(id) => {
            setSpecialists((prev) => prev.filter((s) => s.id !== id));
            pushSyncEvent('Doctor Removed');
          }}
          facilities={facilities}
          onSaveFacility={(fac) => {
            setFacilities((prev) => {
              const exists = prev.some((f) => f.id === fac.id);
              return exists ? prev.map((f) => (f.id === fac.id ? fac : f)) : [fac, ...prev];
            });
            pushSyncEvent(`Partner Saved: ${fac.name.en}`);
          }}
          onDeleteFacility={(id) => {
            setFacilities((prev) => prev.filter((f) => f.id !== id));
            pushSyncEvent('Partner Removed');
          }}
          tourismPackages={tourismPackages}
          onSaveTourismPackage={(pkg) => {
            setTourismPackages((prev) => {
              const exists = prev.some((p) => p.id === pkg.id);
              return exists ? prev.map((p) => (p.id === pkg.id ? pkg : p)) : [pkg, ...prev];
            });
            pushSyncEvent(`Package Saved: ${pkg.title.en}`);
          }}
          onDeleteTourismPackage={(id) => {
            setTourismPackages((prev) => prev.filter((p) => p.id !== id));
            pushSyncEvent('Package Removed');
          }}
          patientUsers={patientUsers}
          onSavePatientUser={(user) => {
            setPatientUsers((prev) => {
              const exists = prev.some((u) => u.id === user.id);
              return exists ? prev.map((u) => (u.id === user.id ? user : u)) : [user, ...prev];
            });
            if (user.isCurrentDemoUser) {
              setTier(user.tier);
              setHealthPoints(user.xp);
            }
            pushSyncEvent(`Member Saved: ${user.name.en}`);
          }}
          onDeletePatientUser={(id) => {
            setPatientUsers((prev) => prev.filter((u) => u.id !== id));
            pushSyncEvent('Member Removed');
          }}
          staffRoster={staffRoster}
          onSaveStaffMember={(member) => {
            setStaffRoster((prev) => {
              const exists = prev.some((m) => m.id === member.id);
              return exists ? prev.map((m) => (m.id === member.id ? member : m)) : [member, ...prev];
            });
            pushSyncEvent(`Staff Saved: ${member.name.en}`);
          }}
          onDeleteStaffMember={(id) => {
            setStaffRoster((prev) => prev.filter((m) => m.id !== id));
            pushSyncEvent('Staff Removed');
          }}
          gevuCourses={gevuCourses}
          onSaveGevuCourse={(course) => {
            setGevuCourses((prev) => {
              const exists = prev.some((c) => c.id === course.id);
              return exists ? prev.map((c) => (c.id === course.id ? course : c)) : [course, ...prev];
            });
            pushSyncEvent(`Course Saved: ${course.title.en}`);
          }}
          onDeleteGevuCourse={(id) => {
            setGevuCourses((prev) => prev.filter((c) => c.id !== id));
            pushSyncEvent('Course Removed');
          }}
          threads={threads}
          onTogglePinThread={(id) => {
            setThreads((prev) =>
              prev.map((t) => (t.id === id ? { ...t, pinnedByAdmin: !t.pinnedByAdmin } : t))
            );
            pushSyncEvent('Pinned Topic Updated');
          }}
          onToggleThreadSeo={(id) => {
            setThreads((prev) =>
              prev.map((t) =>
                t.id === id ? { ...t, syndicatedToGevuSeo: t.syndicatedToGevuSeo === false ? true : false } : t
              )
            );
            pushSyncEvent('Public Library Visibility Updated');
          }}
          onDeleteThread={(id) => {
            setThreads((prev) => prev.filter((t) => t.id !== id));
            pushSyncEvent('Topic Removed');
          }}
          safetyLogs={safetyLogs}
          appointments={appointments}
          onUpdateAppointmentStatus={(id, status) => {
            setAppointments((prev) => prev.map((a) => (a.id === id ? { ...a, status } : a)));
            pushSyncEvent(`Appointment ${id}: ${status}`);
          }}
          activeOrder={activeOrder}
          activeDispatch={activeDispatch}
          issuedPrescriptions={issuedPrescriptions}
          onSwitchToSideBySide={() => setViewMode('side_by_side')}
          onOpenGevuPreview={() => setViewMode('gevu')}
        />
      )}

      {viewMode === 'gevu' && (
        <GevuSubdomainView
          lang={lang}
          courses={gevuCourses}
          threads={threads}
          instructorSharePct={gevuInstructorPct}
          onPublishCourse={(course) => {
            setGevuCourses((prev) => [course, ...prev]);
            pushSyncEvent('New GEVU CME Course Live');
          }}
          onBookDoctorFromGevu={(doc) => {
            setViewMode('side_by_side');
            setSelectedDoctor(doc);
          }}
          onReturnToMobileApps={() => setViewMode('side_by_side')}
          onToggleLang={() => setLang((l) => (l === 'en' ? 'ar' : 'en'))}
        />
      )}

      {viewMode !== 'admin' && (
        <DesktopShowcaseHud
          lang={lang}
          tier={tier}
          viewMode={viewMode}
          onToggleLang={() => setLang((l) => (l === 'en' ? 'ar' : 'en'))}
          onSetTier={setTier}
          onSetViewMode={(mode) => setViewMode(mode)}
          onOpenCommunityQa={() => {
            if (viewMode === 'gevu' || viewMode === 'doctor') {
              setViewMode('side_by_side');
            }
            setSubView('community_qa');
          }}
          onReplayIntro={() => setIntroVisible(true)}
          onTriggerScenario={(sc) => {
            if (viewMode === 'gevu' || viewMode === 'doctor') {
              setViewMode('side_by_side');
            }
            handleTriggerScenario(sc);
          }}
        />
      )}
    </div>
  );
}

export default App;
