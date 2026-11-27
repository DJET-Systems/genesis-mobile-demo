import React, { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Bot,
  Building2,
  CalendarClock,
  Check,
  GraduationCap,
  Layers,
  Lock,
  MapPin,
  Pencil,
  Phone,
  Pin,
  Plus,
  Search,
  Smartphone,
  Stethoscope,
  Trash2,
  UserCog,
  Users,
  X,
} from 'lucide-react';
import {
  ActiveAppointment,
  AdminStaffRole,
  AiControlConfig,
  AppLiveBannerConfig,
  ClubTier,
  CommunityThread,
  GevuCourse,
  GpnFacility,
  HomeCareDispatch,
  InternalStaffMember,
  IssuedPrescription,
  Lang,
  ManagedPatientUser,
  PatientHubKey,
  PatientHubVisibility,
  PharmacyOrder,
  SafetyAuditLog,
  Specialist,
  TourismPackage,
} from '../types';
import { GenesisSpiralLogo } from './GenesisSpiralLogo';

type AdminModuleId =
  | 'providers'
  | 'members'
  | 'appointments'
  | 'app_tourism'
  | 'assistant'
  | 'gevu'
  | 'staff';

interface AdminControlViewProps {
  lang: Lang;
  commissionPct: number;
  onSetCommissionPct: (pct: number) => void;
  gevuInstructorPct: number;
  onSetGevuInstructorPct: (pct: number) => void;
  liveBanner: AppLiveBannerConfig;
  onUpdateLiveBanner: (next: AppLiveBannerConfig) => void;
  hubVisibility: PatientHubVisibility;
  onToggleHubVisibility: (key: PatientHubKey) => void;
  aiConfig: AiControlConfig;
  onUpdateAiConfig: (next: AiControlConfig) => void;
  specialists: Specialist[];
  onSaveSpecialist: (doc: Specialist) => void;
  onDeleteSpecialist: (id: string) => void;
  facilities: GpnFacility[];
  onSaveFacility: (fac: GpnFacility) => void;
  onDeleteFacility: (id: string) => void;
  tourismPackages: TourismPackage[];
  onSaveTourismPackage: (pkg: TourismPackage) => void;
  onDeleteTourismPackage: (id: string) => void;
  patientUsers: ManagedPatientUser[];
  onSavePatientUser: (user: ManagedPatientUser) => void;
  onDeletePatientUser: (id: string) => void;
  staffRoster: InternalStaffMember[];
  onSaveStaffMember: (member: InternalStaffMember) => void;
  onDeleteStaffMember: (id: string) => void;
  gevuCourses: GevuCourse[];
  onSaveGevuCourse: (course: GevuCourse) => void;
  onDeleteGevuCourse: (id: string) => void;
  threads: CommunityThread[];
  onTogglePinThread: (id: string) => void;
  onToggleThreadSeo: (id: string) => void;
  onDeleteThread: (id: string) => void;
  safetyLogs: SafetyAuditLog[];
  appointments: ActiveAppointment[];
  onUpdateAppointmentStatus: (id: string, status: ActiveAppointment['status']) => void;
  activeOrder: PharmacyOrder | null;
  activeDispatch: HomeCareDispatch | null;
  issuedPrescriptions: IssuedPrescription[];
  onSwitchToSideBySide: () => void;
  onOpenGevuPreview: () => void;
}

const ROLE_MODULES: Record<AdminStaffRole, AdminModuleId[]> = {
  master_admin: ['providers', 'members', 'appointments', 'app_tourism', 'assistant', 'gevu', 'staff'],
  content_creator: ['app_tourism', 'assistant', 'gevu'],
  hr_officer: ['providers', 'members', 'staff'],
};

const ROLE_LABELS: Record<InternalStaffMember['role'], { en: string; ar: string }> = {
  master_admin: { en: 'Super Admin', ar: 'المدير العام' },
  content_creator: { en: 'Content Editor', ar: 'محرر المحتوى' },
  hr_officer: { en: 'HR & Medical Affairs', ar: 'شؤون الأطباء و HR' },
  vip_coordinator: { en: 'VIP Coordinator', ar: 'منسق VIP' },
};

const EMPTY_DOCTOR = (): Specialist => ({
  id: `doc-${Date.now()}`,
  name: { en: '', ar: '' },
  specialty: { en: '', ar: '' },
  specialtyTag: 'all',
  facility: { en: '', ar: '' },
  area: { en: 'Al Shorouk', ar: 'الشروق' },
  address: { en: '', ar: '' },
  phone: '',
  rating: 4.9,
  reviews: 1,
  distanceKm: 3.5,
  matchScore: 95,
  nextSlot: { en: 'Tomorrow • 04:00 PM', ar: 'بكرة • ٤:٠٠ م' },
  feeEgp: 850,
  vipDiscountPct: 30,
  languages: ['AR', 'EN'],
  accreditation: 'Syndicate Verified • Genesis Partner',
  avatarInitials: 'DR',
  avatarUrl: './assets/avatars/doc_m4.jpg',
  clinicPhotoUrl: './assets/facilities/doctor_consultation.webp',
  bio: { en: 'Genesis verified partner specialist.', ar: 'استشاري معتمد ضمن شبكة جينيسيس.' },
  reviewQuote: { en: 'Verified Genesis partner clinic.', ar: 'عيادة شريكة معتمدة في جينيسيس.' },
  slots: [
    { id: 's1', day: { en: 'Today', ar: 'النهارده' }, time: { en: '06:00 PM', ar: '٦:٠٠ م' }, available: true },
    { id: 's2', day: { en: 'Tomorrow', ar: 'بكرة' }, time: { en: '04:00 PM', ar: '٤:٠٠ م' }, available: true },
    { id: 's3', day: { en: 'Sat', ar: 'السبت' }, time: { en: '01:00 PM', ar: '١:٠٠ م' }, available: true },
  ],
  syndicateNo: 'EG-EMS-70412',
  status: 'verified',
  onboardingMode: 'admin_managed',
  communityResponder: false,
});

const EMPTY_FACILITY = (): GpnFacility => ({
  id: `fac-${Date.now()}`,
  type: 'pharmacy',
  name: { en: '', ar: '' },
  area: { en: 'New Cairo', ar: 'القاهرة الجديدة' },
  address: { en: '', ar: '' },
  hotline: '',
  rating: 4.9,
  vipDiscountPct: 25,
  photoUrl: './assets/facilities/modern_pharmacy.webp',
  deliveryEta: { en: '30 mins Express', ar: 'توصيل خلال ٣٠ دقيقة' },
});

const EMPTY_MEMBER = (): ManagedPatientUser => ({
  id: `pat-${Date.now()}`,
  name: { en: '', ar: '' },
  city: { en: 'New Cairo • Cairo', ar: 'التجمع الخامس • القاهرة' },
  tier: 'standard',
  xp: 500,
  bookingsCount: 0,
  status: 'active',
});

const EMPTY_COURSE = (template: GevuCourse): GevuCourse => ({
  ...template,
  id: `gevu-${Date.now()}`,
  title: { en: '', ar: '' },
  subtitle: { en: 'Accredited CME clinical training course.', ar: 'برنامج تدريب طبي معتمد.' },
  instructorName: { en: 'Dr. Moataz El-Moteily', ar: 'د. معتز المطيلى' },
  instructorRole: { en: 'Genesis Medical Faculty', ar: 'هيئة تدريس جينيسيس' },
  priceEgp: 2800,
  gpnDoctorPriceEgp: 1850,
  cmeHours: 10,
  enrolledCount: 0,
  published: true,
});

const EMPTY_PACKAGE = (): TourismPackage => ({
  id: `pkg-${Date.now()}`,
  title: { en: '', ar: '' },
  subtitle: { en: 'Genesis Partner Clinical Team', ar: 'فريق جينيسيس الطبي المعتمد' },
  clinicalEgp: 45000,
  durationDays: 5,
  facility: { en: 'HMC Medical Mall • Al Shorouk', ar: 'مجمع هنا الطبي • الشروق' },
  photoUrl: './assets/facilities/hospital_building.webp',
});

const EMPTY_STAFF = (): InternalStaffMember => ({
  id: `st-${Date.now()}`,
  name: { en: '', ar: '' },
  title: { en: 'Operations Specialist', ar: 'أخصائي عمليات' },
  department: 'HR & KYC',
  role: 'hr_officer',
  onDuty: true,
  scopeSummary: { en: 'Provider verification and clinic records', ar: 'توثيق الأطباء وبيانات العيادات' },
});

export const AdminControlView: React.FC<AdminControlViewProps> = ({
  lang,
  commissionPct,
  onSetCommissionPct,
  gevuInstructorPct,
  onSetGevuInstructorPct,
  liveBanner,
  onUpdateLiveBanner,
  hubVisibility,
  onToggleHubVisibility,
  aiConfig,
  onUpdateAiConfig,
  specialists,
  onSaveSpecialist,
  onDeleteSpecialist,
  facilities,
  onSaveFacility,
  onDeleteFacility,
  tourismPackages,
  onSaveTourismPackage,
  onDeleteTourismPackage,
  patientUsers,
  onSavePatientUser,
  onDeletePatientUser,
  staffRoster,
  onSaveStaffMember,
  onDeleteStaffMember,
  gevuCourses,
  onSaveGevuCourse,
  onDeleteGevuCourse,
  threads,
  onTogglePinThread,
  onToggleThreadSeo,
  onDeleteThread,
  safetyLogs,
  appointments,
  onUpdateAppointmentStatus,
  activeOrder,
  activeDispatch,
  issuedPrescriptions,
  onSwitchToSideBySide,
  onOpenGevuPreview,
}) => {
  const [operatorRole, setOperatorRole] = useState<AdminStaffRole>('master_admin');
  const [activeModule, setActiveModule] = useState<AdminModuleId>('providers');
  const [providerSubTab, setProviderSubTab] = useState<'doctors' | 'facilities'>('doctors');

  // Search & filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [areaFilter, setAreaFilter] = useState('all');
  const [modeFilter, setModeFilter] = useState<'all' | 'app_connected' | 'admin_managed'>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'verified' | 'pending' | 'suspended'>('all');
  const [memberTierFilter, setMemberTierFilter] = useState<'all' | ClubTier>('all');

  // VIP pricing & travel coordinators
  const [vipIndividual, setVipIndividual] = useState(8500);
  const [vipFamily, setVipFamily] = useState(17500);
  const [coordinators, setCoordinators] = useState<Record<string, string>>({
    'MT-401': 'Sara El-Masry',
    'MT-402': 'Unassigned',
    'MT-403': 'Hossam Adel',
  });

  // Unified Slide-Over CRUD Drawers
  const [doctorDrawer, setDoctorDrawer] = useState<{ mode: 'create' | 'edit'; data: Specialist } | null>(null);
  const [facilityDrawer, setFacilityDrawer] = useState<{ mode: 'create' | 'edit'; data: GpnFacility } | null>(null);
  const [memberDrawer, setMemberDrawer] = useState<{ mode: 'create' | 'edit'; data: ManagedPatientUser } | null>(null);
  const [courseDrawer, setCourseDrawer] = useState<{ mode: 'create' | 'edit'; data: GevuCourse } | null>(null);
  const [pkgDrawer, setPkgDrawer] = useState<{ mode: 'create' | 'edit'; data: TourismPackage } | null>(null);
  const [staffDrawer, setStaffDrawer] = useState<{ mode: 'create' | 'edit'; data: InternalStaffMember } | null>(null);

  const allowedModules = ROLE_MODULES[operatorRole];

  const handleOperatorChange = (role: AdminStaffRole) => {
    setOperatorRole(role);
    if (!ROLE_MODULES[role].includes(activeModule)) {
      setActiveModule(ROLE_MODULES[role][0]);
    }
  };

  const verifiedDoctors = specialists.filter((s) => (s.status || 'verified') === 'verified').length;
  const pendingDoctors = specialists.filter((s) => s.status === 'pending').length;
  const adminManagedCount = specialists.filter((s) => s.onboardingMode === 'admin_managed').length;
  const enabledHubsCount = Object.values(hubVisibility).filter(Boolean).length;
  const publishedCoursesCount = gevuCourses.filter((c) => c.published !== false).length;
  const monthlyVolume =
    648500 + appointments.reduce((s, a) => s + a.paidEgp, 0) + (activeOrder ? activeOrder.totalEgp : 0);

  const uniqueAreas = useMemo(() => {
    const set = new Set<string>();
    specialists.forEach((s) => {
      if (s.area.en) set.add(s.area.en);
    });
    return Array.from(set);
  }, [specialists]);

  const filteredDoctors = specialists.filter((d) => {
    const q = searchQuery.trim().toLowerCase();
    const matchQ =
      !q ||
      d.name.en.toLowerCase().includes(q) ||
      d.name.ar.includes(q) ||
      d.specialty.en.toLowerCase().includes(q) ||
      d.facility.en.toLowerCase().includes(q) ||
      d.address.en.toLowerCase().includes(q) ||
      (d.syndicateNo || '').toLowerCase().includes(q);
    const matchArea = areaFilter === 'all' || d.area.en === areaFilter;
    const matchMode = modeFilter === 'all' || (d.onboardingMode || 'app_connected') === modeFilter;
    const matchStatus = statusFilter === 'all' || (d.status || 'verified') === statusFilter;
    return matchQ && matchArea && matchMode && matchStatus;
  });

  const filteredFacilities = facilities.filter((f) => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      f.name.en.toLowerCase().includes(q) ||
      f.address.en.toLowerCase().includes(q) ||
      f.area.en.toLowerCase().includes(q) ||
      f.hotline.includes(q)
    );
  });

  const filteredMembers = patientUsers.filter((m) => {
    const q = searchQuery.trim().toLowerCase();
    const matchQ = !q || m.name.en.toLowerCase().includes(q) || m.city.en.toLowerCase().includes(q);
    const matchTier = memberTierFilter === 'all' || m.tier === memberTierFilter;
    return matchQ && matchTier;
  });

  const navItems: Array<{
    id: AdminModuleId;
    icon: React.ComponentType<{ className?: string }>;
    en: string;
    ar: string;
    count: string | number;
  }> = [
    { id: 'providers', icon: Stethoscope, en: 'Doctors & Clinics', ar: 'الأطباء والعيادات', count: specialists.length },
    { id: 'members', icon: Users, en: 'Members', ar: 'الأعضاء', count: patientUsers.length },
    { id: 'appointments', icon: CalendarClock, en: 'Appointments & Billing', ar: 'المواعيد والمالية', count: appointments.length + 2 },
    { id: 'app_tourism', icon: Layers, en: 'App & Tourism', ar: 'التطبيق والسياحة', count: `${enabledHubsCount}/7` },
    { id: 'assistant', icon: Bot, en: 'Care Assistant', ar: 'المساعد الصحي', count: safetyLogs.length },
    { id: 'gevu', icon: GraduationCap, en: 'GEVU Courses', ar: 'كورسات GEVU', count: gevuCourses.length },
    { id: 'staff', icon: UserCog, en: 'Staff & Access', ar: 'الفريق والصلاحيات', count: staffRoster.length },
  ];

  const hubItems: Array<{ key: PatientHubKey; en: string; ar: string }> = [
    { key: 'ai', en: 'Care Assistant', ar: 'المساعد الصحي' },
    { key: 'clinics', en: 'Clinic Booking', ar: 'حجز العيادات' },
    { key: 'tourism', en: 'Medical Tourism', ar: 'السياحة العلاجية' },
    { key: 'video', en: 'Video Consults', ar: 'استشارات الفيديو' },
    { key: 'homecare', en: 'Home Nursing', ar: 'التمريض المنزلي' },
    { key: 'rx', en: 'Pharmacy & Labs', ar: 'الصيدلية والمعامل' },
    { key: 'community_qa', en: 'Ask a Doctor', ar: 'اسأل طبيباً' },
  ];

  const statusBadge = (status: Specialist['status'] = 'verified') => {
    if (status === 'verified') {
      return 'border-emerald-200 bg-emerald-50 text-emerald-800';
    }
    if (status === 'pending') {
      return 'border-amber-200 bg-amber-50 text-amber-800';
    }
    return 'border-red-200 bg-red-50 text-red-800';
  };

  const handleSaveDoctorForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!doctorDrawer || !doctorDrawer.data.name.en.trim()) return;
    const d = doctorDrawer.data;
    const normalized: Specialist = {
      ...d,
      name: { en: d.name.en.trim(), ar: d.name.ar.trim() || d.name.en.trim() },
      specialty: { en: d.specialty.en.trim() || 'Specialist', ar: d.specialty.ar.trim() || d.specialty.en.trim() || 'أخصائي' },
      facility: { en: d.facility.en.trim() || 'Genesis Partner Clinic', ar: d.facility.ar.trim() || d.facility.en.trim() || 'عيادة شريكة' },
      area: { en: d.area.en.trim() || 'Cairo', ar: d.area.ar.trim() || d.area.en.trim() || 'القاهرة' },
      address: { en: d.address.en.trim() || d.facility.en.trim(), ar: d.address.ar.trim() || d.address.en.trim() },
      nextSlot: d.slots.find((s) => s.available)
        ? {
            en: `${d.slots.find((s) => s.available)!.day.en} • ${d.slots.find((s) => s.available)!.time.en}`,
            ar: `${d.slots.find((s) => s.available)!.day.ar} • ${d.slots.find((s) => s.available)!.time.ar}`,
          }
        : d.nextSlot,
    };
    onSaveSpecialist(normalized);
    setDoctorDrawer(null);
  };

  const handleSaveFacilityForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!facilityDrawer || !facilityDrawer.data.name.en.trim()) return;
    const f = facilityDrawer.data;
    onSaveFacility({
      ...f,
      name: { en: f.name.en.trim(), ar: f.name.ar.trim() || f.name.en.trim() },
      area: { en: f.area.en.trim() || 'Cairo', ar: f.area.ar.trim() || f.area.en.trim() },
      address: { en: f.address.en.trim(), ar: f.address.ar.trim() || f.address.en.trim() },
    });
    setFacilityDrawer(null);
  };

  const handleSaveMemberForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!memberDrawer || !memberDrawer.data.name.en.trim()) return;
    const m = memberDrawer.data;
    onSavePatientUser({
      ...m,
      name: { en: m.name.en.trim(), ar: m.name.ar.trim() || m.name.en.trim() },
      city: { en: m.city.en.trim(), ar: m.city.ar.trim() || m.city.en.trim() },
    });
    setMemberDrawer(null);
  };

  const handleSaveCourseForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!courseDrawer || !courseDrawer.data.title.en.trim()) return;
    const c = courseDrawer.data;
    onSaveGevuCourse({
      ...c,
      title: { en: c.title.en.trim(), ar: c.title.ar.trim() || c.title.en.trim() },
      instructorName: { en: c.instructorName.en.trim(), ar: c.instructorName.ar.trim() || c.instructorName.en.trim() },
    });
    setCourseDrawer(null);
  };

  const handleSavePkgForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pkgDrawer || !pkgDrawer.data.title.en.trim()) return;
    const p = pkgDrawer.data;
    onSaveTourismPackage({
      ...p,
      title: { en: p.title.en.trim(), ar: p.title.ar.trim() || p.title.en.trim() },
      facility: { en: p.facility.en.trim(), ar: p.facility.ar.trim() || p.facility.en.trim() },
    });
    setPkgDrawer(null);
  };

  const handleSaveStaffForm = (e: React.FormEvent) => {
    e.preventDefault();
    if (!staffDrawer || !staffDrawer.data.name.en.trim()) return;
    const s = staffDrawer.data;
    onSaveStaffMember({
      ...s,
      name: { en: s.name.en.trim(), ar: s.name.ar.trim() || s.name.en.trim() },
      title: { en: s.title.en.trim(), ar: s.title.ar.trim() || s.title.en.trim() },
    });
    setStaffDrawer(null);
  };

  return (
    <div className="min-h-screen w-full bg-[#F2F0EA] px-3 pb-6 pt-12 text-[#0A0A0A] sm:px-5">
      {/* Main Architectural Shell */}
      <div className="mx-auto flex min-h-[calc(100vh-4.5rem)] max-w-[1380px] flex-col overflow-hidden rounded-lg border border-[#D9D7D0] bg-white shadow-sm lg:flex-row">
        {/* LEFT ARCHITECTURAL SIDEBAR (DJET INK #141413) */}
        <aside className="flex w-full shrink-0 flex-col justify-between bg-[#141413] text-[#F2F0EA] lg:w-[228px]">
          <div>
            {/* Brand Lockup */}
            <div className="flex items-center gap-2.5 border-b border-[#2B2B2A] px-4 py-3.5">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded bg-white p-1">
                <GenesisSpiralLogo className="h-full w-full" />
              </div>
              <div className="min-w-0">
                <p className="truncate text-xs font-bold tracking-tight text-[#F2F0EA]">
                  {lang === 'ar' ? 'إدارة جينيسيس' : 'Genesis Egypt'}
                </p>
                <p className="font-mono text-[9.5px] uppercase tracking-widest text-[#8C8B86]">
                  OPERATIONS
                </p>
              </div>
            </div>

            {/* Vertical Navigation */}
            <nav className="flex flex-row gap-0.5 overflow-x-auto p-2 lg:flex-col lg:p-2">
              {navItems.map((item) => {
                const Icon = item.icon;
                const active = activeModule === item.id;
                const allowed = allowedModules.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    disabled={!allowed}
                    onClick={() => {
                      if (!allowed) return;
                      setActiveModule(item.id);
                      setSearchQuery('');
                    }}
                    className={`relative flex shrink-0 items-center justify-between gap-2 rounded px-2.5 py-2 text-start text-[12px] font-medium transition ${
                      active
                        ? 'bg-[#222220] font-semibold text-white'
                        : allowed
                        ? 'text-[#C8C6BE] hover:bg-[#1C1C1B] hover:text-white'
                        : 'cursor-not-allowed text-[#575652]'
                    }`}
                  >
                    {active && (
                      <span className="absolute inset-y-1 start-0 hidden w-[3px] bg-[#FF5A1F] ltr:rounded-r rtl:rounded-l lg:block" />
                    )}
                    <span className="flex items-center gap-2 truncate">
                      {allowed ? <Icon className="h-3.5 w-3.5 shrink-0 opacity-80" /> : <Lock className="h-3 w-3 shrink-0" />}
                      <span className="truncate">{item[lang]}</span>
                    </span>
                    <span className="font-mono text-[10px] text-[#8C8B86]">{item.count}</span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Sidebar Footer: Operator Role + Portal Links */}
          <div className="border-t border-[#2B2B2A] p-3">
            <label className="block font-mono text-[9.5px] uppercase tracking-wider text-[#8C8B86]">
              {lang === 'ar' ? 'حساب التشغيل' : 'Operator Access'}
            </label>
            <select
              aria-label="Operator Access"
              value={operatorRole}
              onChange={(e) => handleOperatorChange(e.target.value as AdminStaffRole)}
              className="mt-1 w-full rounded border border-[#3A3A38] bg-[#1C1C1B] px-2.5 py-1.5 text-[11.5px] font-medium text-[#F2F0EA] outline-none"
            >
              <option value="master_admin">{ROLE_LABELS.master_admin[lang]}</option>
              <option value="content_creator">{ROLE_LABELS.content_creator[lang]}</option>
              <option value="hr_officer">{ROLE_LABELS.hr_officer[lang]}</option>
            </select>

            <div className="mt-2.5 grid grid-cols-2 gap-1.5">
              <button
                type="button"
                onClick={onSwitchToSideBySide}
                className="flex items-center justify-center gap-1 rounded border border-[#3A3A38] bg-[#1C1C1B] py-1.5 text-[10.5px] font-medium text-[#D9D7D0] hover:border-[#8C8B86] hover:text-white"
              >
                <span>{lang === 'ar' ? 'الموبايل' : 'Apps'}</span>
                <ArrowUpRight className="h-3 w-3" />
              </button>
              <button
                type="button"
                onClick={onOpenGevuPreview}
                className="flex items-center justify-center gap-1 rounded border border-[#3A3A38] bg-[#1C1C1B] py-1.5 text-[10.5px] font-medium text-[#D9D7D0] hover:border-[#8C8B86] hover:text-white"
              >
                <span>GEVU</span>
                <ArrowUpRight className="h-3 w-3" />
              </button>
            </div>
          </div>
        </aside>

        {/* MAIN WORKSPACE */}
        <div className="flex min-w-0 flex-1 flex-col bg-[#F8F7F4]">
          {/* Compact 4-Cell Top Metric Strip */}
          <div className="grid grid-cols-2 border-b border-[#D9D7D0] bg-white sm:grid-cols-4">
            <div className="border-b border-e border-[#D9D7D0] px-4 py-2.5 sm:border-b-0">
              <p className="font-mono text-[10px] uppercase tracking-wider text-[#6B6A66]">
                {lang === 'ar' ? 'الأطباء المعتمدون' : 'Doctors Directory'}
              </p>
              <div className="mt-0.5 flex items-baseline gap-2">
                <span className="text-lg font-bold tracking-tight">{verifiedDoctors}</span>
                <span className="font-mono text-[10.5px] text-[#6B6A66]">
                  {adminManagedCount} partner • {pendingDoctors} pending
                </span>
              </div>
            </div>

            <div className="border-b border-[#D9D7D0] px-4 py-2.5 sm:border-b-0 sm:border-e">
              <p className="font-mono text-[10px] uppercase tracking-wider text-[#6B6A66]">
                {lang === 'ar' ? 'الصيدليات والمعامل' : 'Facilities'}
              </p>
              <div className="mt-0.5 flex items-baseline gap-2">
                <span className="text-lg font-bold tracking-tight">{facilities.length}</span>
                <span className="font-mono text-[10.5px] text-[#6B6A66]">4,872 GPN total</span>
              </div>
            </div>

            <div className="border-e border-[#D9D7D0] px-4 py-2.5">
              <p className="font-mono text-[10px] uppercase tracking-wider text-[#6B6A66]">
                {lang === 'ar' ? 'حجم المعاملات الشهري' : 'Monthly Volume'}
              </p>
              <div className="mt-0.5 flex items-baseline gap-2">
                <span className="font-mono text-lg font-bold tracking-tight">
                  {monthlyVolume.toLocaleString()}
                </span>
                <span className="font-mono text-[10.5px] text-[#0A5C66]">EGP ({commissionPct}%)</span>
              </div>
            </div>

            <div className="px-4 py-2.5">
              <p className="font-mono text-[10px] uppercase tracking-wider text-[#6B6A66]">
                {lang === 'ar' ? 'أكاديمية GEVU' : 'GEVU Courses'}
              </p>
              <div className="mt-0.5 flex items-baseline gap-2">
                <span className="text-lg font-bold tracking-tight">{publishedCoursesCount}</span>
                <span className="font-mono text-[10.5px] text-[#6B6A66]">{gevuInstructorPct}% faculty share</span>
              </div>
            </div>
          </div>

          {/* WORKSPACE CONTENT */}
          <div className="flex-1 p-4 sm:p-5">
            {/* ==================== MODULE 1: DOCTORS & CLINICS (FULL CRUD) ==================== */}
            {activeModule === 'providers' && (
              <div className="space-y-3.5">
                {/* Header & Sub-Tabs */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <h1 className="text-base font-bold tracking-tight">
                      {lang === 'ar' ? 'الأطباء والعيادات الشريكة' : 'Doctors & Partner Clinics'}
                    </h1>
                    <div className="flex rounded border border-[#D9D7D0] bg-white p-0.5 text-[11px] font-semibold">
                      <button
                        type="button"
                        onClick={() => setProviderSubTab('doctors')}
                        className={`rounded-sm px-2.5 py-1 transition ${
                          providerSubTab === 'doctors' ? 'bg-[#0A0A0A] text-white' : 'text-[#3A3A38] hover:bg-[#F2F0EA]'
                        }`}
                      >
                        {lang === 'ar' ? `الأطباء (${specialists.length})` : `Doctors (${specialists.length})`}
                      </button>
                      <button
                        type="button"
                        onClick={() => setProviderSubTab('facilities')}
                        className={`rounded-sm px-2.5 py-1 transition ${
                          providerSubTab === 'facilities' ? 'bg-[#0A0A0A] text-white' : 'text-[#3A3A38] hover:bg-[#F2F0EA]'
                        }`}
                      >
                        {lang === 'ar' ? `الصيدليات والمعامل (${facilities.length})` : `Pharmacies & Labs (${facilities.length})`}
                      </button>
                    </div>
                  </div>

                  {providerSubTab === 'doctors' ? (
                    <button
                      type="button"
                      onClick={() => setDoctorDrawer({ mode: 'create', data: EMPTY_DOCTOR() })}
                      className="inline-flex items-center gap-1.5 rounded bg-[#0A0A0A] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[#262624]"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>{lang === 'ar' ? 'إضافة طبيب شريك' : 'Add Partner Doctor'}</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setFacilityDrawer({ mode: 'create', data: EMPTY_FACILITY() })}
                      className="inline-flex items-center gap-1.5 rounded bg-[#0A0A0A] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[#262624]"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>{lang === 'ar' ? 'إضافة صيدلية / معمل' : 'Add Facility'}</span>
                    </button>
                  )}
                </div>

                {/* Search & Filters */}
                <div className="flex flex-wrap items-center gap-2">
                  <div className="relative min-w-[220px] flex-1">
                    <Search className="pointer-events-none absolute left-2.5 top-2 h-3.5 w-3.5 text-[#8C8B86]" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder={
                        providerSubTab === 'doctors'
                          ? lang === 'ar'
                            ? 'بحث بالاسم، التخصص، العنوان، رقم النقابة...'
                            : 'Search doctor, specialty, clinic address, license...'
                          : lang === 'ar'
                          ? 'بحث باسم الصيدلية أو المعمل أو المنطقة...'
                          : 'Search facility, area, street address, hotline...'
                      }
                      className="w-full rounded border border-[#D9D7D0] bg-white py-1.5 pl-8 pr-3 text-xs text-[#0A0A0A] outline-none focus:border-[#0A0A0A]"
                    />
                  </div>

                  {providerSubTab === 'doctors' && (
                    <>
                      <select
                        value={areaFilter}
                        onChange={(e) => setAreaFilter(e.target.value)}
                        className="rounded border border-[#D9D7D0] bg-white px-2.5 py-1.5 text-xs text-[#0A0A0A] outline-none"
                      >
                        <option value="all">{lang === 'ar' ? 'كل المناطق' : 'All Areas'}</option>
                        {uniqueAreas.map((a) => (
                          <option key={a} value={a}>
                            {a}
                          </option>
                        ))}
                      </select>

                      <select
                        value={modeFilter}
                        onChange={(e) => setModeFilter(e.target.value as 'all' | 'app_connected' | 'admin_managed')}
                        className="rounded border border-[#D9D7D0] bg-white px-2.5 py-1.5 text-xs text-[#0A0A0A] outline-none"
                      >
                        <option value="all">{lang === 'ar' ? 'كل طرق الربط' : 'All Modes'}</option>
                        <option value="app_connected">{lang === 'ar' ? 'تطبيق الطبيب' : 'Doctor App'}</option>
                        <option value="admin_managed">{lang === 'ar' ? 'شريك بدون تطبيق' : 'Partner (No App)'}</option>
                      </select>

                      <select
                        value={statusFilter}
                        onChange={(e) => setStatusFilter(e.target.value as 'all' | 'verified' | 'pending' | 'suspended')}
                        className="rounded border border-[#D9D7D0] bg-white px-2.5 py-1.5 text-xs text-[#0A0A0A] outline-none"
                      >
                        <option value="all">{lang === 'ar' ? 'كل الحالات' : 'All Statuses'}</option>
                        <option value="verified">Verified</option>
                        <option value="pending">Pending</option>
                        <option value="suspended">Suspended</option>
                      </select>
                    </>
                  )}
                </div>

                {/* DOCTORS DATA TABLE */}
                {providerSubTab === 'doctors' ? (
                  <div className="overflow-x-auto rounded border border-[#D9D7D0] bg-white">
                    <table className="w-full border-collapse text-left text-xs">
                      <thead>
                        <tr className="border-b border-[#D9D7D0] bg-[#F8F7F4] font-mono text-[10px] uppercase tracking-wider text-[#6B6A66]">
                          <th className="px-3.5 py-2.5 font-medium">{lang === 'ar' ? 'الطبيب والتخصص' : 'Doctor'}</th>
                          <th className="px-3.5 py-2.5 font-medium">{lang === 'ar' ? 'العيادة والموقع' : 'Clinic & Location'}</th>
                          <th className="px-3.5 py-2.5 font-medium">{lang === 'ar' ? 'التشغيل' : 'Mode'}</th>
                          <th className="px-3.5 py-2.5 font-medium">{lang === 'ar' ? 'الكشف / VIP' : 'Fee / VIP'}</th>
                          <th className="px-3.5 py-2.5 font-medium">{lang === 'ar' ? 'الحالة' : 'Status'}</th>
                          <th className="px-3.5 py-2.5 text-right font-medium">{lang === 'ar' ? 'إجراء' : 'Actions'}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#ECEAE4]">
                        {filteredDoctors.map((doc) => {
                          const st = doc.status || 'verified';
                          const isPartnerOnly = doc.onboardingMode === 'admin_managed';
                          return (
                            <tr
                              key={doc.id}
                              onClick={() => setDoctorDrawer({ mode: 'edit', data: { ...doc, slots: doc.slots.map((s) => ({ ...s })) } })}
                              className="cursor-pointer transition hover:bg-[#F8F7F4]"
                            >
                              <td className="px-3.5 py-2.5">
                                <div className="flex items-center gap-2.5">
                                  <img
                                    src={doc.avatarUrl}
                                    alt={doc.name[lang]}
                                    className="h-8 w-8 shrink-0 rounded object-cover"
                                  />
                                  <div className="min-w-0">
                                    <p className="truncate font-semibold text-[#0A0A0A]">{doc.name[lang]}</p>
                                    <p className="truncate text-[11px] text-[#6B6A66]">
                                      {doc.specialty[lang]} {doc.syndicateNo ? `• ${doc.syndicateNo}` : ''}
                                    </p>
                                  </div>
                                </div>
                              </td>

                              <td className="max-w-[280px] px-3.5 py-2.5">
                                <p className="truncate font-medium text-[#0A0A0A]">{doc.facility[lang]}</p>
                                <p className="mt-0.5 flex items-center gap-1 truncate text-[11px] text-[#6B6A66]">
                                  <MapPin className="h-3 w-3 shrink-0 text-[#8C8B86]" />
                                  <span className="truncate">{doc.address[lang]}</span>
                                </p>
                              </td>

                              <td className="px-3.5 py-2.5">
                                {isPartnerOnly ? (
                                  <span className="inline-flex items-center gap-1 rounded border border-[#D9D7D0] bg-[#F2F0EA] px-2 py-0.5 font-mono text-[10px] font-medium text-[#3A3A38]">
                                    <Building2 className="h-3 w-3" />
                                    <span>Partner • No App</span>
                                  </span>
                                ) : (
                                  <span className="inline-flex items-center gap-1 rounded border border-teal-200 bg-teal-50 px-2 py-0.5 font-mono text-[10px] font-medium text-[#0A5C66]">
                                    <Smartphone className="h-3 w-3" />
                                    <span>App Connected</span>
                                  </span>
                                )}
                              </td>

                              <td className="px-3.5 py-2.5 font-mono">
                                <p className="font-semibold text-[#0A0A0A]">{doc.feeEgp} EGP</p>
                                <p className="text-[10.5px] text-[#6B6A66]">-{doc.vipDiscountPct}% VIP</p>
                              </td>

                              <td className="px-3.5 py-2.5">
                                <span
                                  className={`inline-block rounded border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase ${statusBadge(st)}`}
                                >
                                  {st}
                                </span>
                              </td>

                              <td
                                className="px-3.5 py-2.5 text-right"
                                onClick={(e) => e.stopPropagation()}
                              >
                                <div className="inline-flex items-center gap-1">
                                  {st === 'pending' && (
                                    <button
                                      type="button"
                                      onClick={() => onSaveSpecialist({ ...doc, status: 'verified' })}
                                      className="rounded border border-emerald-700 bg-emerald-700 px-2 py-1 text-[10.5px] font-semibold text-white hover:bg-emerald-800"
                                    >
                                      Verify
                                    </button>
                                  )}
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setDoctorDrawer({ mode: 'edit', data: { ...doc, slots: doc.slots.map((s) => ({ ...s })) } })
                                    }
                                    className="rounded border border-[#D9D7D0] bg-white p-1.5 text-[#3A3A38] hover:border-[#0A0A0A] hover:text-[#0A0A0A]"
                                    title="Inspect & Edit Doctor"
                                  >
                                    <Pencil className="h-3.5 w-3.5" />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => onDeleteSpecialist(doc.id)}
                                    className="rounded border border-[#D9D7D0] bg-white p-1.5 text-[#6B6A66] hover:border-red-300 hover:bg-red-50 hover:text-red-700"
                                    title="Delete Doctor"
                                  >
                                    <Trash2 className="h-3.5 w-3.5" />
                                  </button>
                                </div>
                              </td>
                            </tr>
                          );
                        })}
                        {filteredDoctors.length === 0 && (
                          <tr>
                            <td colSpan={6} className="px-4 py-8 text-center text-[#6B6A66]">
                              No matching doctors found.
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  /* FACILITIES DATA TABLE (PHARMACIES & LABS) */
                  <div className="overflow-x-auto rounded border border-[#D9D7D0] bg-white">
                    <table className="w-full border-collapse text-left text-xs">
                      <thead>
                        <tr className="border-b border-[#D9D7D0] bg-[#F8F7F4] font-mono text-[10px] uppercase tracking-wider text-[#6B6A66]">
                          <th className="px-3.5 py-2.5 font-medium">Facility</th>
                          <th className="px-3.5 py-2.5 font-medium">Type</th>
                          <th className="px-3.5 py-2.5 font-medium">Location &amp; Address</th>
                          <th className="px-3.5 py-2.5 font-medium">Hotline</th>
                          <th className="px-3.5 py-2.5 font-medium">VIP Discount</th>
                          <th className="px-3.5 py-2.5 text-right font-medium">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#ECEAE4]">
                        {filteredFacilities.map((fac) => (
                          <tr
                            key={fac.id}
                            onClick={() => setFacilityDrawer({ mode: 'edit', data: { ...fac } })}
                            className="cursor-pointer transition hover:bg-[#F8F7F4]"
                          >
                            <td className="px-3.5 py-2.5 font-semibold text-[#0A0A0A]">{fac.name[lang]}</td>
                            <td className="px-3.5 py-2.5 font-mono text-[10.5px] uppercase text-[#3A3A38]">{fac.type}</td>
                            <td className="max-w-[300px] px-3.5 py-2.5">
                              <p className="truncate font-medium text-[#0A0A0A]">{fac.area[lang]}</p>
                              <p className="truncate text-[11px] text-[#6B6A66]">{fac.address[lang]}</p>
                            </td>
                            <td className="px-3.5 py-2.5 font-mono text-[#0A0A0A]">{fac.hotline}</td>
                            <td className="px-3.5 py-2.5 font-mono font-semibold text-[#0A5C66]">-{fac.vipDiscountPct}%</td>
                            <td className="px-3.5 py-2.5 text-right" onClick={(e) => e.stopPropagation()}>
                              <div className="inline-flex items-center gap-1">
                                <button
                                  type="button"
                                  onClick={() => setFacilityDrawer({ mode: 'edit', data: { ...fac } })}
                                  className="rounded border border-[#D9D7D0] bg-white p-1.5 text-[#3A3A38] hover:border-[#0A0A0A]"
                                >
                                  <Pencil className="h-3.5 w-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => onDeleteFacility(fac.id)}
                                  className="rounded border border-[#D9D7D0] bg-white p-1.5 text-[#6B6A66] hover:border-red-300 hover:bg-red-50 hover:text-red-700"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}

            {/* ==================== MODULE 2: MEMBERS (FULL CRUD) ==================== */}
            {activeModule === 'members' && (
              <div className="space-y-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h1 className="text-base font-bold tracking-tight">
                    {lang === 'ar' ? 'الأعضاء والمرضى' : 'Members & Patients'}
                  </h1>
                  <button
                    type="button"
                    onClick={() => setMemberDrawer({ mode: 'create', data: EMPTY_MEMBER() })}
                    className="inline-flex items-center gap-1.5 rounded bg-[#0A0A0A] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#262624]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>{lang === 'ar' ? 'إضافة عضو' : 'Add Member'}</span>
                  </button>
                </div>

                <div className="flex flex-wrap gap-2">
                  <div className="relative min-w-[220px] flex-1">
                    <Search className="pointer-events-none absolute left-2.5 top-2 h-3.5 w-3.5 text-[#8C8B86]" />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search member name or city..."
                      className="w-full rounded border border-[#D9D7D0] bg-white py-1.5 pl-8 pr-3 text-xs outline-none focus:border-[#0A0A0A]"
                    />
                  </div>
                  <select
                    value={memberTierFilter}
                    onChange={(e) => setMemberTierFilter(e.target.value as 'all' | ClubTier)}
                    className="rounded border border-[#D9D7D0] bg-white px-2.5 py-1.5 text-xs"
                  >
                    <option value="all">All Plans</option>
                    <option value="vip">VIP Pass</option>
                    <option value="standard">Standard</option>
                  </select>
                </div>

                <div className="overflow-x-auto rounded border border-[#D9D7D0] bg-white">
                  <table className="w-full border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b border-[#D9D7D0] bg-[#F8F7F4] font-mono text-[10px] uppercase tracking-wider text-[#6B6A66]">
                        <th className="px-3.5 py-2.5 font-medium">Member</th>
                        <th className="px-3.5 py-2.5 font-medium">City / Area</th>
                        <th className="px-3.5 py-2.5 font-medium">Plan</th>
                        <th className="px-3.5 py-2.5 font-medium">Points</th>
                        <th className="px-3.5 py-2.5 font-medium">Visits</th>
                        <th className="px-3.5 py-2.5 font-medium">Status</th>
                        <th className="px-3.5 py-2.5 text-right font-medium">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#ECEAE4]">
                      {filteredMembers.map((m) => (
                        <tr
                          key={m.id}
                          onClick={() => setMemberDrawer({ mode: 'edit', data: { ...m } })}
                          className="cursor-pointer transition hover:bg-[#F8F7F4]"
                        >
                          <td className="px-3.5 py-2.5 font-semibold text-[#0A0A0A]">{m.name[lang]}</td>
                          <td className="px-3.5 py-2.5 text-[#3A3A38]">{m.city[lang]}</td>
                          <td className="px-3.5 py-2.5">
                            <span
                              className={`inline-block rounded border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase ${
                                m.tier === 'vip'
                                  ? 'border-amber-300 bg-amber-50 text-amber-900'
                                  : 'border-[#D9D7D0] bg-[#F2F0EA] text-[#3A3A38]'
                              }`}
                            >
                              {m.tier}
                            </span>
                          </td>
                          <td className="px-3.5 py-2.5 font-mono">{m.xp.toLocaleString()}</td>
                          <td className="px-3.5 py-2.5 font-mono">{m.bookingsCount}</td>
                          <td className="px-3.5 py-2.5">
                            <span
                              className={`inline-block rounded border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase ${
                                m.status === 'active'
                                  ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                                  : 'border-red-200 bg-red-50 text-red-800'
                              }`}
                            >
                              {m.status === 'active' ? 'Active' : 'Suspended'}
                            </span>
                          </td>
                          <td className="px-3.5 py-2.5 text-right" onClick={(e) => e.stopPropagation()}>
                            <div className="inline-flex gap-1">
                              <button
                                type="button"
                                onClick={() => setMemberDrawer({ mode: 'edit', data: { ...m } })}
                                className="rounded border border-[#D9D7D0] bg-white p-1.5 text-[#3A3A38] hover:border-[#0A0A0A]"
                              >
                                <Pencil className="h-3.5 w-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => onDeletePatientUser(m.id)}
                                className="rounded border border-[#D9D7D0] bg-white p-1.5 text-[#6B6A66] hover:border-red-300 hover:bg-red-50 hover:text-red-700"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* ==================== MODULE 3: APPOINTMENTS & BILLING ==================== */}
            {activeModule === 'appointments' && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h1 className="text-base font-bold tracking-tight">
                    {lang === 'ar' ? 'المواعيد والتسويات المالية' : 'Appointments, Prescriptions & Billing'}
                  </h1>

                  <div className="flex flex-wrap items-center gap-2 rounded border border-[#D9D7D0] bg-white px-3 py-1.5 text-xs">
                    <span className="font-mono text-[10px] uppercase text-[#6B6A66]">Platform Split:</span>
                    {[10, 15, 20].map((pct) => (
                      <button
                        key={pct}
                        type="button"
                        onClick={() => onSetCommissionPct(pct)}
                        className={`rounded px-2 py-0.5 font-mono text-[11px] font-semibold transition ${
                          commissionPct === pct
                            ? 'bg-[#0A0A0A] text-white'
                            : 'bg-[#F2F0EA] text-[#3A3A38] hover:bg-[#E4E2DA]'
                        }`}
                      >
                        {pct}% / {100 - pct}%
                      </button>
                    ))}
                  </div>
                </div>

                {/* Appointments & Orders Ledger Table */}
                <div className="overflow-x-auto rounded border border-[#D9D7D0] bg-white">
                  <table className="w-full border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b border-[#D9D7D0] bg-[#F8F7F4] font-mono text-[10px] uppercase tracking-wider text-[#6B6A66]">
                        <th className="px-3.5 py-2.5 font-medium">Reference</th>
                        <th className="px-3.5 py-2.5 font-medium">Type</th>
                        <th className="px-3.5 py-2.5 font-medium">Doctor / Provider</th>
                        <th className="px-3.5 py-2.5 font-medium">Schedule / Detail</th>
                        <th className="px-3.5 py-2.5 font-medium">Amount</th>
                        <th className="px-3.5 py-2.5 text-right font-medium">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#ECEAE4]">
                      {appointments.map((apt) => (
                        <tr key={apt.id}>
                          <td className="px-3.5 py-2.5 font-mono font-semibold">{apt.id}</td>
                          <td className="px-3.5 py-2.5">{apt.visitType === 'video' ? 'Video Consult' : 'In-Clinic'}</td>
                          <td className="px-3.5 py-2.5 font-medium">{apt.doctor.name[lang]}</td>
                          <td className="px-3.5 py-2.5 text-[#6B6A66]">{apt.slotLabel}</td>
                          <td className="px-3.5 py-2.5 font-mono font-semibold">
                            {apt.paidEgp} EGP{' '}
                            <span className="text-[10px] font-normal text-[#0A5C66]">
                              (+{Math.round(apt.paidEgp * (commissionPct / 100))})
                            </span>
                          </td>
                          <td className="px-3.5 py-2.5 text-right">
                            <select
                              value={apt.status}
                              onChange={(e) => onUpdateAppointmentStatus(apt.id, e.target.value as ActiveAppointment['status'])}
                              className="rounded border border-[#D9D7D0] bg-[#F8F7F4] px-2 py-0.5 font-mono text-[10.5px] uppercase"
                            >
                              <option value="confirmed">Confirmed</option>
                              <option value="cancelled">Cancelled</option>
                            </select>
                          </td>
                        </tr>
                      ))}
                      {issuedPrescriptions.map((rx) => (
                        <tr key={rx.id}>
                          <td className="px-3.5 py-2.5 font-mono font-semibold">{rx.id}</td>
                          <td className="px-3.5 py-2.5">Digital e-Rx</td>
                          <td className="px-3.5 py-2.5 font-medium">{rx.doctorName[lang]}</td>
                          <td className="px-3.5 py-2.5 text-[#6B6A66]">{rx.items.length} items • {rx.patientName[lang]}</td>
                          <td className="px-3.5 py-2.5 font-mono text-[#6B6A66]">{rx.issuedAt}</td>
                          <td className="px-3.5 py-2.5 text-right font-mono text-[10px] uppercase text-emerald-700">Sent</td>
                        </tr>
                      ))}
                      {activeOrder && (
                        <tr>
                          <td className="px-3.5 py-2.5 font-mono font-semibold">{activeOrder.id}</td>
                          <td className="px-3.5 py-2.5">Pharmacy Order</td>
                          <td className="px-3.5 py-2.5 font-medium">{activeOrder.pharmacyName[lang]}</td>
                          <td className="px-3.5 py-2.5 text-[#6B6A66]">{activeOrder.address}</td>
                          <td className="px-3.5 py-2.5 font-mono font-semibold">{activeOrder.totalEgp} EGP</td>
                          <td className="px-3.5 py-2.5 text-right font-mono text-[10px] uppercase text-[#0A5C66]">
                            Step {activeOrder.step}/3
                          </td>
                        </tr>
                      )}
                      {activeDispatch && (
                        <tr>
                          <td className="px-3.5 py-2.5 font-mono font-semibold">{activeDispatch.id}</td>
                          <td className="px-3.5 py-2.5">Home Nursing</td>
                          <td className="px-3.5 py-2.5 font-medium">{activeDispatch.nurseName[lang]}</td>
                          <td className="px-3.5 py-2.5 text-[#6B6A66]">{activeDispatch.area}</td>
                          <td className="px-3.5 py-2.5 font-mono text-[#6B6A66]">ETA {activeDispatch.etaMins}m</td>
                          <td className="px-3.5 py-2.5 text-right font-mono text-[10px] uppercase text-[#0A5C66]">Active</td>
                        </tr>
                      )}
                      <tr>
                        <td className="px-3.5 py-2.5 font-mono font-semibold">APT-204</td>
                        <td className="px-3.5 py-2.5">VIP Tourism</td>
                        <td className="px-3.5 py-2.5 font-medium">Dr. Ahmed Ahdy</td>
                        <td className="px-3.5 py-2.5 text-[#6B6A66]">Today 04:00 PM • Khalid Al-Qahtani</td>
                        <td className="px-3.5 py-2.5 font-mono font-semibold">680 EGP</td>
                        <td className="px-3.5 py-2.5 text-right font-mono text-[10px] uppercase text-emerald-700">Confirmed</td>
                      </tr>
                      <tr>
                        <td className="px-3.5 py-2.5 font-mono font-semibold">APT-205</td>
                        <td className="px-3.5 py-2.5">Video Consult</td>
                        <td className="px-3.5 py-2.5 font-medium">Dr. Ahmed Ahdy</td>
                        <td className="px-3.5 py-2.5 text-[#6B6A66]">Today 05:30 PM • Mariam Hassan</td>
                        <td className="px-3.5 py-2.5 font-mono font-semibold">715 EGP</td>
                        <td className="px-3.5 py-2.5 text-right font-mono text-[10px] uppercase text-emerald-700">Confirmed</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                {/* VIP Membership Pricing Controls */}
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="flex items-center justify-between rounded border border-[#D9D7D0] bg-white px-4 py-3">
                    <div>
                      <p className="font-mono text-[10px] uppercase text-[#6B6A66]">VIP Individual Annual</p>
                      <p className="font-mono text-base font-bold">{vipIndividual.toLocaleString()} EGP</p>
                    </div>
                    <div className="flex gap-1">
                      <button
                        type="button"
                        onClick={() => setVipIndividual((v) => Math.max(4000, v - 500))}
                        className="rounded border border-[#D9D7D0] px-2.5 py-1 font-mono text-xs hover:bg-[#F2F0EA]"
                      >
                        -500
                      </button>
                      <button
                        type="button"
                        onClick={() => setVipIndividual((v) => v + 500)}
                        className="rounded border border-[#D9D7D0] px-2.5 py-1 font-mono text-xs hover:bg-[#F2F0EA]"
                      >
                        +500
                      </button>
                    </div>
                  </div>
                  <div className="flex items-center justify-between rounded border border-[#D9D7D0] bg-white px-4 py-3">
                    <div>
                      <p className="font-mono text-[10px] uppercase text-[#6B6A66]">VIP Family (5 Members)</p>
                      <p className="font-mono text-base font-bold">{vipFamily.toLocaleString()} EGP</p>
                    </div>
                    <div className="flex gap-1">
                      <button
                        type="button"
                        onClick={() => setVipFamily((v) => Math.max(9000, v - 500))}
                        className="rounded border border-[#D9D7D0] px-2.5 py-1 font-mono text-xs hover:bg-[#F2F0EA]"
                      >
                        -500
                      </button>
                      <button
                        type="button"
                        onClick={() => setVipFamily((v) => v + 500)}
                        className="rounded border border-[#D9D7D0] px-2.5 py-1 font-mono text-xs hover:bg-[#F2F0EA]"
                      >
                        +500
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* ==================== MODULE 4: APP & TOURISM (CRUD) ==================== */}
            {activeModule === 'app_tourism' && (
              <div className="space-y-4">
                <div className="grid gap-4 lg:grid-cols-2">
                  {/* Home Announcement */}
                  <div className="rounded border border-[#D9D7D0] bg-white p-4">
                    <div className="flex items-center justify-between border-b border-[#ECEAE4] pb-2.5">
                      <h2 className="text-xs font-bold uppercase tracking-wider text-[#0A0A0A]">
                        Home Screen Announcement
                      </h2>
                      <button
                        type="button"
                        onClick={() => onUpdateLiveBanner({ ...liveBanner, enabled: !liveBanner.enabled })}
                        className={`rounded border px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase ${
                          liveBanner.enabled
                            ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                            : 'border-[#D9D7D0] bg-[#F2F0EA] text-[#6B6A66]'
                        }`}
                      >
                        {liveBanner.enabled ? 'Visible' : 'Hidden'}
                      </button>
                    </div>
                    <div className="mt-3 space-y-2.5 text-xs">
                      <div>
                        <label className="font-mono text-[10px] uppercase text-[#6B6A66]">Headline (EN)</label>
                        <input
                          type="text"
                          value={liveBanner.title.en}
                          onChange={(e) =>
                            onUpdateLiveBanner({ ...liveBanner, title: { ...liveBanner.title, en: e.target.value } })
                          }
                          className="mt-1 w-full rounded border border-[#D9D7D0] px-2.5 py-1.5 outline-none focus:border-[#0A0A0A]"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="font-mono text-[10px] uppercase text-[#6B6A66]">Button Text</label>
                          <input
                            type="text"
                            value={liveBanner.ctaLabel.en}
                            onChange={(e) =>
                              onUpdateLiveBanner({
                                ...liveBanner,
                                ctaLabel: { ...liveBanner.ctaLabel, en: e.target.value },
                              })
                            }
                            className="mt-1 w-full rounded border border-[#D9D7D0] px-2.5 py-1.5 outline-none focus:border-[#0A0A0A]"
                          />
                        </div>
                        <div>
                          <label className="font-mono text-[10px] uppercase text-[#6B6A66]">Target Screen</label>
                          <select
                            value={liveBanner.target}
                            onChange={(e) =>
                              onUpdateLiveBanner({
                                ...liveBanner,
                                target: e.target.value as AppLiveBannerConfig['target'],
                              })
                            }
                            className="mt-1 w-full rounded border border-[#D9D7D0] bg-white px-2.5 py-1.5"
                          >
                            <option value="club">VIP Membership</option>
                            <option value="tourism">Medical Tourism</option>
                            <option value="community_qa">Ask a Doctor</option>
                            <option value="pharmacy_labs">Pharmacy &amp; Labs</option>
                          </select>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Active Patient App Services */}
                  <div className="rounded border border-[#D9D7D0] bg-white p-4">
                    <div className="border-b border-[#ECEAE4] pb-2.5">
                      <h2 className="text-xs font-bold uppercase tracking-wider text-[#0A0A0A]">
                        Active Patient App Services
                      </h2>
                    </div>
                    <div className="mt-2.5 grid grid-cols-2 gap-1.5">
                      {hubItems.map((hub) => {
                        const on = hubVisibility[hub.key];
                        return (
                          <button
                            key={hub.key}
                            type="button"
                            onClick={() => onToggleHubVisibility(hub.key)}
                            className={`flex items-center justify-between rounded border px-2.5 py-1.5 text-xs font-medium transition ${
                              on
                                ? 'border-[#0A5C66]/35 bg-[#F0F7F7] text-[#0A5C66]'
                                : 'border-[#D9D7D0] bg-[#F8F7F4] text-[#8C8B86]'
                            }`}
                          >
                            <span>{hub[lang]}</span>
                            <span className="font-mono text-[10px] uppercase">{on ? 'ON' : 'OFF'}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* Medical Tourism Packages CRUD Table */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <h2 className="text-sm font-bold">Medical Tourism Packages</h2>
                    <button
                      type="button"
                      onClick={() => setPkgDrawer({ mode: 'create', data: EMPTY_PACKAGE() })}
                      className="inline-flex items-center gap-1 rounded bg-[#0A0A0A] px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-[#262624]"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>Add Package</span>
                    </button>
                  </div>

                  <div className="overflow-x-auto rounded border border-[#D9D7D0] bg-white">
                    <table className="w-full border-collapse text-left text-xs">
                      <thead>
                        <tr className="border-b border-[#D9D7D0] bg-[#F8F7F4] font-mono text-[10px] uppercase tracking-wider text-[#6B6A66]">
                          <th className="px-3.5 py-2 font-medium">Package</th>
                          <th className="px-3.5 py-2 font-medium">Facility</th>
                          <th className="px-3.5 py-2 font-medium">Duration</th>
                          <th className="px-3.5 py-2 font-medium">Clinical Fee</th>
                          <th className="px-3.5 py-2 text-right font-medium">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#ECEAE4]">
                        {tourismPackages.map((pkg) => (
                          <tr
                            key={pkg.id}
                            onClick={() => setPkgDrawer({ mode: 'edit', data: { ...pkg } })}
                            className="cursor-pointer hover:bg-[#F8F7F4]"
                          >
                            <td className="px-3.5 py-2 font-semibold">{pkg.title[lang]}</td>
                            <td className="px-3.5 py-2 text-[#6B6A66]">{pkg.facility[lang]}</td>
                            <td className="px-3.5 py-2 font-mono">{pkg.durationDays} days</td>
                            <td className="px-3.5 py-2 font-mono font-semibold">{pkg.clinicalEgp.toLocaleString()} EGP</td>
                            <td className="px-3.5 py-2 text-right" onClick={(e) => e.stopPropagation()}>
                              <div className="inline-flex gap-1">
                                <button
                                  type="button"
                                  onClick={() => setPkgDrawer({ mode: 'edit', data: { ...pkg } })}
                                  className="rounded border border-[#D9D7D0] p-1 text-[#3A3A38] hover:border-[#0A0A0A]"
                                >
                                  <Pencil className="h-3 w-3" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => onDeleteTourismPackage(pkg.id)}
                                  className="rounded border border-[#D9D7D0] p-1 text-[#6B6A66] hover:border-red-300 hover:text-red-700"
                                >
                                  <Trash2 className="h-3 w-3" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Active International Dossiers */}
                <div className="overflow-x-auto rounded border border-[#D9D7D0] bg-white">
                  <table className="w-full border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b border-[#D9D7D0] bg-[#F8F7F4] font-mono text-[10px] uppercase tracking-wider text-[#6B6A66]">
                        <th className="px-3.5 py-2 font-medium">Dossier</th>
                        <th className="px-3.5 py-2 font-medium">Guest</th>
                        <th className="px-3.5 py-2 font-medium">Stage</th>
                        <th className="px-3.5 py-2 text-right font-medium">Coordinator</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#ECEAE4]">
                      {[
                        { id: 'MT-401', guest: 'Khalid Al-Qahtani (Riyadh)', stage: 'Airport Pickup Ready' },
                        { id: 'MT-402', guest: 'Fatima Al-Sabah (Kuwait)', stage: 'Clinician Scan Review' },
                        { id: 'MT-403', guest: 'David Carter (London)', stage: 'Fit-to-Fly Signed' },
                      ].map((row) => (
                        <tr key={row.id}>
                          <td className="px-3.5 py-2 font-mono font-semibold">{row.id}</td>
                          <td className="px-3.5 py-2 font-medium">{row.guest}</td>
                          <td className="px-3.5 py-2 text-[#6B6A66]">{row.stage}</td>
                          <td className="px-3.5 py-2 text-right">
                            <select
                              value={coordinators[row.id]}
                              onChange={(e) => setCoordinators((p) => ({ ...p, [row.id]: e.target.value }))}
                              className="rounded border border-[#D9D7D0] bg-[#F8F7F4] px-2 py-0.5 text-xs"
                            >
                              <option value="Sara El-Masry">Sara El-Masry</option>
                              <option value="Hossam Adel">Hossam Adel</option>
                              <option value="Unassigned">Unassigned</option>
                            </select>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* ==================== MODULE 5: CARE ASSISTANT ==================== */}
            {activeModule === 'assistant' && (
              <div className="grid gap-4 lg:grid-cols-2">
                <div className="rounded border border-[#D9D7D0] bg-white p-4">
                  <h2 className="border-b border-[#ECEAE4] pb-2.5 text-xs font-bold uppercase tracking-wider">
                    Assistant Settings
                  </h2>
                  <div className="mt-3 space-y-3 text-xs">
                    <div>
                      <label className="font-mono text-[10px] uppercase text-[#6B6A66]">Display Name</label>
                      <input
                        type="text"
                        value={aiConfig.assistantTitle[lang]}
                        onChange={(e) =>
                          onUpdateAiConfig({
                            ...aiConfig,
                            assistantTitle: { ...aiConfig.assistantTitle, [lang]: e.target.value },
                          })
                        }
                        className="mt-1 w-full rounded border border-[#D9D7D0] px-2.5 py-1.5 outline-none focus:border-[#0A0A0A]"
                      />
                    </div>
                    <div>
                      <label className="font-mono text-[10px] uppercase text-[#6B6A66]">Subtitle</label>
                      <input
                        type="text"
                        value={aiConfig.welcomeBanner[lang]}
                        onChange={(e) =>
                          onUpdateAiConfig({
                            ...aiConfig,
                            welcomeBanner: { ...aiConfig.welcomeBanner, [lang]: e.target.value },
                          })
                        }
                        className="mt-1 w-full rounded border border-[#D9D7D0] px-2.5 py-1.5 outline-none focus:border-[#0A0A0A]"
                      />
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      <div>
                        <label className="font-mono text-[10px] uppercase text-[#6B6A66]">Tone</label>
                        <select
                          value={aiConfig.personaPreset}
                          onChange={(e) =>
                            onUpdateAiConfig({
                              ...aiConfig,
                              personaPreset: e.target.value as AiControlConfig['personaPreset'],
                            })
                          }
                          className="mt-1 w-full rounded border border-[#D9D7D0] bg-white px-2 py-1.5"
                        >
                          <option value="warm_egyptian">Warm</option>
                          <option value="vip_concierge">VIP Desk</option>
                          <option value="strict_clinical">Clinical</option>
                        </select>
                      </div>
                      <div>
                        <label className="font-mono text-[10px] uppercase text-[#6B6A66]">Response SLA</label>
                        <select
                          value={aiConfig.handoffSlaMins}
                          onChange={(e) => onUpdateAiConfig({ ...aiConfig, handoffSlaMins: Number(e.target.value) })}
                          className="mt-1 w-full rounded border border-[#D9D7D0] bg-white px-2 py-1.5 font-mono"
                        >
                          <option value={3}>&lt; 3 min</option>
                          <option value={5}>&lt; 5 min</option>
                          <option value={10}>&lt; 10 min</option>
                        </select>
                      </div>
                      <div>
                        <label className="font-mono text-[10px] uppercase text-[#6B6A66]">Emergency</label>
                        <input
                          type="text"
                          value={aiConfig.emergencyHotline}
                          onChange={(e) => onUpdateAiConfig({ ...aiConfig, emergencyHotline: e.target.value })}
                          className="mt-1 w-full rounded border border-[#D9D7D0] px-2.5 py-1.5 font-mono font-bold text-[#B93204]"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5 border-t border-[#ECEAE4] pt-2.5">
                      {(
                        [
                          { key: 'prioritizeHmcShorouk', label: 'Highlight HMC Al Shorouk for nearby requests' },
                          { key: 'autoOfferVipRoi', label: 'Suggest Family VIP savings for frequent visitors' },
                          { key: 'whatsappAutoSync', label: 'Sync WhatsApp inquiries with support desk' },
                        ] as const
                      ).map((r) => (
                        <label key={r.key} className="flex cursor-pointer items-center justify-between py-1">
                          <span className="text-[#3A3A38]">{r.label}</span>
                          <input
                            type="checkbox"
                            checked={aiConfig[r.key]}
                            onChange={() => onUpdateAiConfig({ ...aiConfig, [r.key]: !aiConfig[r.key] })}
                            className="h-4 w-4 accent-[#0A5C66]"
                          />
                        </label>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Safety Rules & Activity Table */}
                <div className="space-y-3">
                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="rounded border border-[#D9D7D0] bg-white p-3 text-xs">
                      <div className="flex items-center justify-between font-mono text-[10px] font-semibold text-[#B93204]">
                        <span>EMERGENCY {aiConfig.emergencyHotline}</span>
                        <Lock className="h-3 w-3" />
                      </div>
                      <p className="mt-1 text-[11px] text-[#3A3A38]">Locked active for urgent symptoms.</p>
                    </div>
                    <div className="rounded border border-[#D9D7D0] bg-white p-3 text-xs">
                      <div className="flex items-center justify-between font-mono text-[10px] font-semibold text-[#0A5C66]">
                        <span>CARD MASKING</span>
                        <Lock className="h-3 w-3" />
                      </div>
                      <p className="mt-1 text-[11px] text-[#3A3A38]">Locked active for payment numbers.</p>
                    </div>
                  </div>

                  <div className="overflow-x-auto rounded border border-[#D9D7D0] bg-white">
                    <table className="w-full border-collapse text-left text-xs">
                      <thead>
                        <tr className="border-b border-[#D9D7D0] bg-[#F8F7F4] font-mono text-[10px] uppercase text-[#6B6A66]">
                          <th className="px-3 py-2 font-medium">Time</th>
                          <th className="px-3 py-2 font-medium">Channel</th>
                          <th className="px-3 py-2 font-medium">Event &amp; Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#ECEAE4]">
                        {safetyLogs.map((log) => (
                          <tr key={log.id}>
                            <td className="whitespace-nowrap px-3 py-2 font-mono text-[10.5px] text-[#6B6A66]">{log.time}</td>
                            <td className="whitespace-nowrap px-3 py-2 font-mono text-[10.5px] font-medium">{log.channel}</td>
                            <td className="px-3 py-2">
                              <p className="font-medium text-[#0A0A0A]">{log.event[lang]}</p>
                              <p className="text-[11px] text-[#6B6A66]">{log.action[lang]}</p>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            {/* ==================== MODULE 6: GEVU COURSES & LIBRARY (CRUD) ==================== */}
            {activeModule === 'gevu' && (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h1 className="text-base font-bold tracking-tight">GEVU Academy Courses &amp; Q&amp;A Library</h1>
                  <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1 rounded border border-[#D9D7D0] bg-white px-2.5 py-1 text-xs">
                      <span className="font-mono text-[10px] uppercase text-[#6B6A66]">Faculty:</span>
                      {[60, 70, 75].map((pct) => (
                        <button
                          key={pct}
                          type="button"
                          onClick={() => onSetGevuInstructorPct(pct)}
                          className={`rounded px-2 py-0.5 font-mono text-[10.5px] font-semibold ${
                            gevuInstructorPct === pct ? 'bg-[#0A0A0A] text-white' : 'bg-[#F2F0EA] text-[#3A3A38]'
                          }`}
                        >
                          {pct}%
                        </button>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => setCourseDrawer({ mode: 'create', data: EMPTY_COURSE(gevuCourses[0]) })}
                      className="inline-flex items-center gap-1 rounded bg-[#0A0A0A] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#262624]"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      <span>Add Course</span>
                    </button>
                  </div>
                </div>

                <div className="overflow-x-auto rounded border border-[#D9D7D0] bg-white">
                  <table className="w-full border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b border-[#D9D7D0] bg-[#F8F7F4] font-mono text-[10px] uppercase text-[#6B6A66]">
                        <th className="px-3.5 py-2.5 font-medium">Course</th>
                        <th className="px-3.5 py-2.5 font-medium">Instructor</th>
                        <th className="px-3.5 py-2.5 font-medium">CME</th>
                        <th className="px-3.5 py-2.5 font-medium">Tuition / GPN</th>
                        <th className="px-3.5 py-2.5 font-medium">Status</th>
                        <th className="px-3.5 py-2.5 text-right font-medium">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#ECEAE4]">
                      {gevuCourses.map((c) => {
                        const pub = c.published !== false;
                        return (
                          <tr
                            key={c.id}
                            onClick={() => setCourseDrawer({ mode: 'edit', data: { ...c } })}
                            className="cursor-pointer hover:bg-[#F8F7F4]"
                          >
                            <td className="max-w-[280px] px-3.5 py-2.5 font-semibold">{c.title[lang]}</td>
                            <td className="px-3.5 py-2.5 text-[#3A3A38]">{c.instructorName[lang]}</td>
                            <td className="px-3.5 py-2.5 font-mono">{c.cmeHours}h</td>
                            <td className="px-3.5 py-2.5 font-mono">
                              {c.priceEgp.toLocaleString()} / <span className="text-[#0A5C66]">{c.gpnDoctorPriceEgp.toLocaleString()}</span>
                            </td>
                            <td className="px-3.5 py-2.5">
                              <span
                                className={`rounded border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase ${
                                  pub ? 'border-emerald-200 bg-emerald-50 text-emerald-800' : 'border-[#D9D7D0] bg-[#F2F0EA] text-[#6B6A66]'
                                }`}
                              >
                                {pub ? 'Published' : 'Draft'}
                              </span>
                            </td>
                            <td className="px-3.5 py-2.5 text-right" onClick={(e) => e.stopPropagation()}>
                              <div className="inline-flex gap-1">
                                <button
                                  type="button"
                                  onClick={() => setCourseDrawer({ mode: 'edit', data: { ...c } })}
                                  className="rounded border border-[#D9D7D0] p-1 text-[#3A3A38] hover:border-[#0A0A0A]"
                                >
                                  <Pencil className="h-3.5 w-3.5" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => onDeleteGevuCourse(c.id)}
                                  className="rounded border border-[#D9D7D0] p-1 text-[#6B6A66] hover:border-red-300 hover:text-red-700"
                                >
                                  <Trash2 className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {/* Community Q&A Moderation & Public Library Table */}
                <div className="overflow-x-auto rounded border border-[#D9D7D0] bg-white">
                  <table className="w-full border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b border-[#D9D7D0] bg-[#F8F7F4] font-mono text-[10px] uppercase text-[#6B6A66]">
                        <th className="px-3.5 py-2 font-medium">Community Q&amp;A Topic</th>
                        <th className="px-3.5 py-2 font-medium">Replies</th>
                        <th className="px-3.5 py-2 font-medium">GEVU Library</th>
                        <th className="px-3.5 py-2 text-right font-medium">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#ECEAE4]">
                      {threads.map((t) => {
                        const isPub = t.syndicatedToGevuSeo !== false;
                        return (
                          <tr key={t.id}>
                            <td className="px-3.5 py-2 font-medium">{t.questionTitle[lang]}</td>
                            <td className="px-3.5 py-2 font-mono">{t.answers.length}</td>
                            <td className="px-3.5 py-2">
                              <button
                                type="button"
                                onClick={() => onToggleThreadSeo(t.id)}
                                className={`rounded border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase ${
                                  isPub ? 'border-emerald-200 bg-emerald-50 text-emerald-800' : 'border-[#D9D7D0] bg-[#F2F0EA] text-[#6B6A66]'
                                }`}
                              >
                                {isPub ? 'Public' : 'App Only'}
                              </button>
                            </td>
                            <td className="px-3.5 py-2 text-right">
                              <div className="inline-flex gap-1">
                                <button
                                  type="button"
                                  onClick={() => onTogglePinThread(t.id)}
                                  className={`rounded border p-1 ${
                                    t.pinnedByAdmin ? 'border-[#0A0A0A] bg-[#0A0A0A] text-white' : 'border-[#D9D7D0] text-[#6B6A66]'
                                  }`}
                                  title="Pin topic"
                                >
                                  <Pin className="h-3 w-3" />
                                </button>
                                <button
                                  type="button"
                                  onClick={() => onDeleteThread(t.id)}
                                  className="rounded border border-[#D9D7D0] p-1 text-[#6B6A66] hover:border-red-300 hover:text-red-700"
                                  title="Delete topic"
                                >
                                  <Trash2 className="h-3 w-3" />
                                </button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* ==================== MODULE 7: STAFF & ACCESS (CRUD) ==================== */}
            {activeModule === 'staff' && (
              <div className="space-y-3.5">
                <div className="flex items-center justify-between">
                  <h1 className="text-base font-bold tracking-tight">Staff &amp; Access</h1>
                  <button
                    type="button"
                    onClick={() => setStaffDrawer({ mode: 'create', data: EMPTY_STAFF() })}
                    className="inline-flex items-center gap-1.5 rounded bg-[#0A0A0A] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#262624]"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Add Staff Member</span>
                  </button>
                </div>

                <div className="overflow-x-auto rounded border border-[#D9D7D0] bg-white">
                  <table className="w-full border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b border-[#D9D7D0] bg-[#F8F7F4] font-mono text-[10px] uppercase text-[#6B6A66]">
                        <th className="px-3.5 py-2.5 font-medium">Employee</th>
                        <th className="px-3.5 py-2.5 font-medium">Department</th>
                        <th className="px-3.5 py-2.5 font-medium">Access Role</th>
                        <th className="px-3.5 py-2.5 font-medium">Shift</th>
                        <th className="px-3.5 py-2.5 text-right font-medium">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#ECEAE4]">
                      {staffRoster.map((st) => (
                        <tr
                          key={st.id}
                          onClick={() => setStaffDrawer({ mode: 'edit', data: { ...st } })}
                          className="cursor-pointer hover:bg-[#F8F7F4]"
                        >
                          <td className="px-3.5 py-2.5">
                            <p className="font-semibold text-[#0A0A0A]">{st.name[lang]}</p>
                            <p className="text-[11px] text-[#6B6A66]">{st.title[lang]}</p>
                          </td>
                          <td className="px-3.5 py-2.5 text-[#3A3A38]">{st.department}</td>
                          <td className="px-3.5 py-2.5">
                            <span className="rounded border border-[#D9D7D0] bg-[#F2F0EA] px-2 py-0.5 font-mono text-[10px] font-medium">
                              {ROLE_LABELS[st.role][lang]}
                            </span>
                          </td>
                          <td className="px-3.5 py-2.5">
                            <span
                              className={`rounded border px-2 py-0.5 font-mono text-[10px] font-semibold uppercase ${
                                st.onDuty
                                  ? 'border-emerald-200 bg-emerald-50 text-emerald-800'
                                  : 'border-[#D9D7D0] bg-[#F2F0EA] text-[#6B6A66]'
                              }`}
                            >
                              {st.onDuty ? 'On Shift' : 'Off'}
                            </span>
                          </td>
                          <td className="px-3.5 py-2.5 text-right" onClick={(e) => e.stopPropagation()}>
                            <div className="inline-flex gap-1">
                              <button
                                type="button"
                                onClick={() => setStaffDrawer({ mode: 'edit', data: { ...st } })}
                                className="rounded border border-[#D9D7D0] p-1 text-[#3A3A38] hover:border-[#0A0A0A]"
                              >
                                <Pencil className="h-3.5 w-3.5" />
                              </button>
                              <button
                                type="button"
                                onClick={() => onDeleteStaffMember(st.id)}
                                className="rounded border border-[#D9D7D0] p-1 text-[#6B6A66] hover:border-red-300 hover:text-red-700"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* ==================== SLIDE-OVER DRAWER 1: DOCTOR & CLINIC LOCATION INSPECTOR / CRUD ==================== */}
      {doctorDrawer && (
        <div
          className="fixed inset-0 z-[60] flex justify-end bg-black/30 backdrop-blur-[1px]"
          onClick={() => setDoctorDrawer(null)}
        >
          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleSaveDoctorForm}
            className="flex h-full w-full max-w-[480px] flex-col border-l border-[#D9D7D0] bg-white text-[#0A0A0A] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#D9D7D0] px-5 py-3.5">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-wider text-[#6B6A66]">
                  {doctorDrawer.mode === 'create' ? 'NEW PARTNER DOCTOR' : `PROVIDER RECORD • ${doctorDrawer.data.syndicateNo || doctorDrawer.data.id}`}
                </p>
                <h2 className="text-sm font-bold">
                  {doctorDrawer.mode === 'create' ? 'Add Partner Doctor & Clinic' : doctorDrawer.data.name[lang]}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setDoctorDrawer(null)}
                className="rounded border border-[#D9D7D0] p-1.5 text-[#3A3A38] hover:bg-[#F2F0EA]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="flex-1 space-y-4 overflow-y-auto px-5 py-4 text-xs">
              {/* Onboarding Mode Selector (Admin-Managed Partner vs Doctor App) */}
              <div className="rounded border border-[#D9D7D0] bg-[#F8F7F4] p-3">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#6B6A66]">
                  Partner Onboarding Mode
                </p>
                <div className="mt-2 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setDoctorDrawer({
                        ...doctorDrawer,
                        data: { ...doctorDrawer.data, onboardingMode: 'admin_managed' },
                      })
                    }
                    className={`flex items-center gap-2 rounded border px-3 py-2 text-start text-[11px] font-semibold transition ${
                      doctorDrawer.data.onboardingMode === 'admin_managed'
                        ? 'border-[#0A0A0A] bg-[#0A0A0A] text-white'
                        : 'border-[#D9D7D0] bg-white text-[#3A3A38]'
                    }`}
                  >
                    <Building2 className="h-3.5 w-3.5 shrink-0" />
                    <span>Partner Only (No App)</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setDoctorDrawer({
                        ...doctorDrawer,
                        data: { ...doctorDrawer.data, onboardingMode: 'app_connected' },
                      })
                    }
                    className={`flex items-center gap-2 rounded border px-3 py-2 text-start text-[11px] font-semibold transition ${
                      (doctorDrawer.data.onboardingMode || 'app_connected') === 'app_connected'
                        ? 'border-[#0A5C66] bg-[#0A5C66] text-white'
                        : 'border-[#D9D7D0] bg-white text-[#3A3A38]'
                    }`}
                  >
                    <Smartphone className="h-3.5 w-3.5 shrink-0" />
                    <span>Doctor App Connected</span>
                  </button>
                </div>
              </div>

              {/* Identity */}
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="font-mono text-[10px] uppercase text-[#6B6A66]">Doctor Name (EN) *</label>
                  <input
                    required
                    type="text"
                    value={doctorDrawer.data.name.en}
                    onChange={(e) =>
                      setDoctorDrawer({
                        ...doctorDrawer,
                        data: { ...doctorDrawer.data, name: { ...doctorDrawer.data.name, en: e.target.value } },
                      })
                    }
                    placeholder="Dr. Tarek El-Baz"
                    className="mt-1 w-full rounded border border-[#D9D7D0] px-2.5 py-1.5 outline-none focus:border-[#0A0A0A]"
                  />
                </div>
                <div>
                  <label className="font-mono text-[10px] uppercase text-[#6B6A66]">Doctor Name (AR)</label>
                  <input
                    type="text"
                    value={doctorDrawer.data.name.ar}
                    onChange={(e) =>
                      setDoctorDrawer({
                        ...doctorDrawer,
                        data: { ...doctorDrawer.data, name: { ...doctorDrawer.data.name, ar: e.target.value } },
                      })
                    }
                    placeholder="د. طارق الباز"
                    className="mt-1 w-full rounded border border-[#D9D7D0] px-2.5 py-1.5 outline-none focus:border-[#0A0A0A]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="font-mono text-[10px] uppercase text-[#6B6A66]">Specialty</label>
                  <input
                    type="text"
                    value={doctorDrawer.data.specialty.en}
                    onChange={(e) =>
                      setDoctorDrawer({
                        ...doctorDrawer,
                        data: { ...doctorDrawer.data, specialty: { ...doctorDrawer.data.specialty, en: e.target.value } },
                      })
                    }
                    placeholder="Cardiology Consultant"
                    className="mt-1 w-full rounded border border-[#D9D7D0] px-2.5 py-1.5 outline-none focus:border-[#0A0A0A]"
                  />
                </div>
                <div>
                  <label className="font-mono text-[10px] uppercase text-[#6B6A66]">Syndicate License #</label>
                  <input
                    type="text"
                    value={doctorDrawer.data.syndicateNo || ''}
                    onChange={(e) =>
                      setDoctorDrawer({
                        ...doctorDrawer,
                        data: { ...doctorDrawer.data, syndicateNo: e.target.value },
                      })
                    }
                    className="mt-1 w-full rounded border border-[#D9D7D0] px-2.5 py-1.5 font-mono outline-none focus:border-[#0A0A0A]"
                  />
                </div>
              </div>

              {/* Clinic Location & Contact */}
              <div className="space-y-2.5 border-t border-[#ECEAE4] pt-3">
                <p className="flex items-center gap-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#0A5C66]">
                  <MapPin className="h-3.5 w-3.5" />
                  <span>Clinic Location &amp; Reception Contact</span>
                </p>

                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="font-mono text-[10px] uppercase text-[#6B6A66]">Clinic / Hospital Name</label>
                    <input
                      type="text"
                      value={doctorDrawer.data.facility.en}
                      onChange={(e) =>
                        setDoctorDrawer({
                          ...doctorDrawer,
                          data: { ...doctorDrawer.data, facility: { ...doctorDrawer.data.facility, en: e.target.value } },
                        })
                      }
                      placeholder="HMC Medical Mall"
                      className="mt-1 w-full rounded border border-[#D9D7D0] px-2.5 py-1.5 outline-none focus:border-[#0A0A0A]"
                    />
                  </div>
                  <div>
                    <label className="font-mono text-[10px] uppercase text-[#6B6A66]">District / Area</label>
                    <input
                      type="text"
                      value={doctorDrawer.data.area.en}
                      onChange={(e) =>
                        setDoctorDrawer({
                          ...doctorDrawer,
                          data: { ...doctorDrawer.data, area: { ...doctorDrawer.data.area, en: e.target.value } },
                        })
                      }
                      placeholder="Al Shorouk / New Cairo"
                      className="mt-1 w-full rounded border border-[#D9D7D0] px-2.5 py-1.5 outline-none focus:border-[#0A0A0A]"
                    />
                  </div>
                </div>

                <div>
                  <label className="font-mono text-[10px] uppercase text-[#6B6A66]">Full Clinic Street Address</label>
                  <input
                    type="text"
                    value={doctorDrawer.data.address.en}
                    onChange={(e) =>
                      setDoctorDrawer({
                        ...doctorDrawer,
                        data: { ...doctorDrawer.data, address: { ...doctorDrawer.data.address, en: e.target.value } },
                      })
                    }
                    placeholder="24 Gameat El Dowal St., Floor 3, Suite 12"
                    className="mt-1 w-full rounded border border-[#D9D7D0] px-2.5 py-1.5 outline-none focus:border-[#0A0A0A]"
                  />
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div>
                    <label className="flex items-center gap-1 font-mono text-[10px] uppercase text-[#6B6A66]">
                      <Phone className="h-3 w-3" /> Reception Phone
                    </label>
                    <input
                      type="text"
                      value={doctorDrawer.data.phone}
                      onChange={(e) =>
                        setDoctorDrawer({
                          ...doctorDrawer,
                          data: { ...doctorDrawer.data, phone: e.target.value },
                        })
                      }
                      placeholder="0100XXXXXXX"
                      className="mt-1 w-full rounded border border-[#D9D7D0] px-2.5 py-1.5 font-mono outline-none focus:border-[#0A0A0A]"
                    />
                  </div>
                  <div>
                    <label className="font-mono text-[10px] uppercase text-[#6B6A66]">Accreditation</label>
                    <input
                      type="text"
                      value={doctorDrawer.data.accreditation}
                      onChange={(e) =>
                        setDoctorDrawer({
                          ...doctorDrawer,
                          data: { ...doctorDrawer.data, accreditation: e.target.value },
                        })
                      }
                      className="mt-1 w-full rounded border border-[#D9D7D0] px-2.5 py-1.5 outline-none focus:border-[#0A0A0A]"
                    />
                  </div>
                </div>
              </div>

              {/* Pricing & Permissions */}
              <div className="grid grid-cols-3 gap-2.5 border-t border-[#ECEAE4] pt-3">
                <div>
                  <label className="font-mono text-[10px] uppercase text-[#6B6A66]">Fee (EGP)</label>
                  <input
                    type="number"
                    min={100}
                    step={50}
                    value={doctorDrawer.data.feeEgp}
                    onChange={(e) =>
                      setDoctorDrawer({
                        ...doctorDrawer,
                        data: { ...doctorDrawer.data, feeEgp: Number(e.target.value) || 500 },
                      })
                    }
                    className="mt-1 w-full rounded border border-[#D9D7D0] px-2.5 py-1.5 font-mono font-semibold outline-none focus:border-[#0A0A0A]"
                  />
                </div>
                <div>
                  <label className="font-mono text-[10px] uppercase text-[#6B6A66]">VIP Discount %</label>
                  <input
                    type="number"
                    min={0}
                    max={60}
                    value={doctorDrawer.data.vipDiscountPct}
                    onChange={(e) =>
                      setDoctorDrawer({
                        ...doctorDrawer,
                        data: { ...doctorDrawer.data, vipDiscountPct: Number(e.target.value) || 0 },
                      })
                    }
                    className="mt-1 w-full rounded border border-[#D9D7D0] px-2.5 py-1.5 font-mono font-semibold outline-none focus:border-[#0A0A0A]"
                  />
                </div>
                <div>
                  <label className="font-mono text-[10px] uppercase text-[#6B6A66]">Status</label>
                  <select
                    value={doctorDrawer.data.status || 'verified'}
                    onChange={(e) =>
                      setDoctorDrawer({
                        ...doctorDrawer,
                        data: { ...doctorDrawer.data, status: e.target.value as Specialist['status'] },
                      })
                    }
                    className="mt-1 w-full rounded border border-[#D9D7D0] bg-white px-2 py-1.5"
                  >
                    <option value="verified">Verified</option>
                    <option value="pending">Pending</option>
                    <option value="suspended">Suspended</option>
                  </select>
                </div>
              </div>

              {/* Clinic Schedule Slots */}
              <div className="space-y-1.5 border-t border-[#ECEAE4] pt-3">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-wider text-[#6B6A66]">
                  Available Clinic Slots
                </p>
                <div className="grid grid-cols-3 gap-1.5">
                  {doctorDrawer.data.slots.map((slot, idx) => (
                    <button
                      key={slot.id}
                      type="button"
                      onClick={() => {
                        const nextSlots = doctorDrawer.data.slots.map((s, i) =>
                          i === idx ? { ...s, available: !s.available } : s
                        );
                        setDoctorDrawer({ ...doctorDrawer, data: { ...doctorDrawer.data, slots: nextSlots } });
                      }}
                      className={`rounded border px-2 py-1.5 text-center transition ${
                        slot.available
                          ? 'border-emerald-300 bg-emerald-50 text-emerald-900'
                          : 'border-[#D9D7D0] bg-[#F8F7F4] text-[#8C8B86] line-through'
                      }`}
                    >
                      <p className="text-[10.5px] font-semibold">{slot.day.en}</p>
                      <p className="font-mono text-[9.5px]">{slot.time.en}</p>
                    </button>
                  ))}
                </div>
              </div>

              <label className="flex cursor-pointer items-center justify-between rounded border border-[#D9D7D0] bg-[#F8F7F4] px-3 py-2">
                <span className="font-medium text-[#0A0A0A]">Allow Community Medical Q&amp;A Replies</span>
                <input
                  type="checkbox"
                  checked={!!doctorDrawer.data.communityResponder}
                  onChange={(e) =>
                    setDoctorDrawer({
                      ...doctorDrawer,
                      data: { ...doctorDrawer.data, communityResponder: e.target.checked },
                    })
                  }
                  className="h-4 w-4 accent-[#0A5C66]"
                />
              </label>
            </div>

            <div className="flex items-center justify-between border-t border-[#D9D7D0] bg-[#F8F7F4] px-5 py-3">
              {doctorDrawer.mode === 'edit' ? (
                <button
                  type="button"
                  onClick={() => {
                    onDeleteSpecialist(doctorDrawer.data.id);
                    setDoctorDrawer(null);
                  }}
                  className="inline-flex items-center gap-1 rounded border border-red-200 bg-white px-3 py-1.5 text-xs font-semibold text-red-700 hover:bg-red-50"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  <span>Delete</span>
                </button>
              ) : (
                <span />
              )}
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setDoctorDrawer(null)}
                  className="rounded border border-[#D9D7D0] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#3A3A38] hover:bg-[#F2F0EA]"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 rounded bg-[#0A0A0A] px-4 py-1.5 text-xs font-semibold text-white hover:bg-[#262624]"
                >
                  <Check className="h-3.5 w-3.5" />
                  <span>{doctorDrawer.mode === 'create' ? 'Create & Publish' : 'Save Changes'}</span>
                </button>
              </div>
            </div>
          </form>
        </div>
      )}

      {/* ==================== SLIDE-OVER DRAWER 2: FACILITY (PHARMACY / LAB) CRUD ==================== */}
      {facilityDrawer && (
        <div className="fixed inset-0 z-[60] flex justify-end bg-black/30" onClick={() => setFacilityDrawer(null)}>
          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleSaveFacilityForm}
            className="flex h-full w-full max-w-[440px] flex-col border-l border-[#D9D7D0] bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#D9D7D0] px-5 py-3.5">
              <h2 className="text-sm font-bold">{facilityDrawer.mode === 'create' ? 'Add Facility' : 'Edit Facility'}</h2>
              <button type="button" onClick={() => setFacilityDrawer(null)} className="rounded border border-[#D9D7D0] p-1">
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex-1 space-y-3 overflow-y-auto px-5 py-4 text-xs">
              <div>
                <label className="font-mono text-[10px] uppercase text-[#6B6A66]">Facility Name *</label>
                <input
                  required
                  type="text"
                  value={facilityDrawer.data.name.en}
                  onChange={(e) =>
                    setFacilityDrawer({ ...facilityDrawer, data: { ...facilityDrawer.data, name: { ...facilityDrawer.data.name, en: e.target.value } } })
                  }
                  className="mt-1 w-full rounded border border-[#D9D7D0] px-2.5 py-1.5"
                />
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="font-mono text-[10px] uppercase text-[#6B6A66]">Type</label>
                  <select
                    value={facilityDrawer.data.type}
                    onChange={(e) =>
                      setFacilityDrawer({ ...facilityDrawer, data: { ...facilityDrawer.data, type: e.target.value as GpnFacility['type'] } })
                    }
                    className="mt-1 w-full rounded border border-[#D9D7D0] bg-white px-2.5 py-1.5"
                  >
                    <option value="pharmacy">Pharmacy</option>
                    <option value="lab">Lab / Radiology</option>
                    <option value="hospital">Hospital</option>
                  </select>
                </div>
                <div>
                  <label className="font-mono text-[10px] uppercase text-[#6B6A66]">Area</label>
                  <input
                    type="text"
                    value={facilityDrawer.data.area.en}
                    onChange={(e) =>
                      setFacilityDrawer({ ...facilityDrawer, data: { ...facilityDrawer.data, area: { ...facilityDrawer.data.area, en: e.target.value } } })
                    }
                    className="mt-1 w-full rounded border border-[#D9D7D0] px-2.5 py-1.5"
                  />
                </div>
              </div>
              <div>
                <label className="font-mono text-[10px] uppercase text-[#6B6A66]">Street Address</label>
                <input
                  type="text"
                  value={facilityDrawer.data.address.en}
                  onChange={(e) =>
                    setFacilityDrawer({ ...facilityDrawer, data: { ...facilityDrawer.data, address: { ...facilityDrawer.data.address, en: e.target.value } } })
                  }
                  className="mt-1 w-full rounded border border-[#D9D7D0] px-2.5 py-1.5"
                />
              </div>
              <div className="grid grid-cols-2 gap-2.5">
                <div>
                  <label className="font-mono text-[10px] uppercase text-[#6B6A66]">Hotline</label>
                  <input
                    type="text"
                    value={facilityDrawer.data.hotline}
                    onChange={(e) => setFacilityDrawer({ ...facilityDrawer, data: { ...facilityDrawer.data, hotline: e.target.value } })}
                    className="mt-1 w-full rounded border border-[#D9D7D0] px-2.5 py-1.5 font-mono"
                  />
                </div>
                <div>
                  <label className="font-mono text-[10px] uppercase text-[#6B6A66]">VIP Discount %</label>
                  <input
                    type="number"
                    value={facilityDrawer.data.vipDiscountPct}
                    onChange={(e) => setFacilityDrawer({ ...facilityDrawer, data: { ...facilityDrawer.data, vipDiscountPct: Number(e.target.value) || 0 } })}
                    className="mt-1 w-full rounded border border-[#D9D7D0] px-2.5 py-1.5 font-mono"
                  />
                </div>
              </div>
            </div>
            <div className="flex justify-end gap-2 border-t border-[#D9D7D0] bg-[#F8F7F4] px-5 py-3">
              <button type="button" onClick={() => setFacilityDrawer(null)} className="rounded border border-[#D9D7D0] bg-white px-3 py-1.5 text-xs font-semibold">
                Cancel
              </button>
              <button type="submit" className="rounded bg-[#0A0A0A] px-4 py-1.5 text-xs font-semibold text-white">
                Save Facility
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ==================== SLIDE-OVER DRAWER 3: MEMBER CRUD ==================== */}
      {memberDrawer && (
        <div className="fixed inset-0 z-[60] flex justify-end bg-black/30" onClick={() => setMemberDrawer(null)}>
          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleSaveMemberForm}
            className="flex h-full w-full max-w-[420px] flex-col border-l border-[#D9D7D0] bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#D9D7D0] px-5 py-3.5">
              <h2 className="text-sm font-bold">{memberDrawer.mode === 'create' ? 'Add Member' : 'Edit Member'}</h2>
              <button type="button" onClick={() => setMemberDrawer(null)} className="rounded border border-[#D9D7D0] p-1">
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex-1 space-y-3 px-5 py-4 text-xs">
              <div>
                <label className="font-mono text-[10px] uppercase text-[#6B6A66]">Full Name *</label>
                <input
                  required
                  type="text"
                  value={memberDrawer.data.name.en}
                  onChange={(e) =>
                    setMemberDrawer({ ...memberDrawer, data: { ...memberDrawer.data, name: { ...memberDrawer.data.name, en: e.target.value } } })
                  }
                  className="mt-1 w-full rounded border border-[#D9D7D0] px-2.5 py-1.5"
                />
              </div>
              <div>
                <label className="font-mono text-[10px] uppercase text-[#6B6A66]">City / Area</label>
                <input
                  type="text"
                  value={memberDrawer.data.city.en}
                  onChange={(e) =>
                    setMemberDrawer({ ...memberDrawer, data: { ...memberDrawer.data, city: { ...memberDrawer.data.city, en: e.target.value } } })
                  }
                  className="mt-1 w-full rounded border border-[#D9D7D0] px-2.5 py-1.5"
                />
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="font-mono text-[10px] uppercase text-[#6B6A66]">Plan</label>
                  <select
                    value={memberDrawer.data.tier}
                    onChange={(e) => setMemberDrawer({ ...memberDrawer, data: { ...memberDrawer.data, tier: e.target.value as ClubTier } })}
                    className="mt-1 w-full rounded border border-[#D9D7D0] bg-white px-2 py-1.5"
                  >
                    <option value="standard">Standard</option>
                    <option value="vip">VIP</option>
                  </select>
                </div>
                <div>
                  <label className="font-mono text-[10px] uppercase text-[#6B6A66]">Points</label>
                  <input
                    type="number"
                    value={memberDrawer.data.xp}
                    onChange={(e) => setMemberDrawer({ ...memberDrawer, data: { ...memberDrawer.data, xp: Number(e.target.value) || 0 } })}
                    className="mt-1 w-full rounded border border-[#D9D7D0] px-2 py-1.5 font-mono"
                  />
                </div>
                <div>
                  <label className="font-mono text-[10px] uppercase text-[#6B6A66]">Status</label>
                  <select
                    value={memberDrawer.data.status}
                    onChange={(e) => setMemberDrawer({ ...memberDrawer, data: { ...memberDrawer.data, status: e.target.value as 'active' | 'frozen' } })}
                    className="mt-1 w-full rounded border border-[#D9D7D0] bg-white px-2 py-1.5"
                  >
                    <option value="active">Active</option>
                    <option value="frozen">Suspended</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="flex justify-end gap-2 border-t border-[#D9D7D0] bg-[#F8F7F4] px-5 py-3">
              <button type="button" onClick={() => setMemberDrawer(null)} className="rounded border border-[#D9D7D0] bg-white px-3 py-1.5 text-xs font-semibold">
                Cancel
              </button>
              <button type="submit" className="rounded bg-[#0A0A0A] px-4 py-1.5 text-xs font-semibold text-white">
                Save Member
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ==================== SLIDE-OVER DRAWER 4: GEVU COURSE CRUD ==================== */}
      {courseDrawer && (
        <div className="fixed inset-0 z-[60] flex justify-end bg-black/30" onClick={() => setCourseDrawer(null)}>
          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleSaveCourseForm}
            className="flex h-full w-full max-w-[440px] flex-col border-l border-[#D9D7D0] bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#D9D7D0] px-5 py-3.5">
              <h2 className="text-sm font-bold">{courseDrawer.mode === 'create' ? 'Add GEVU Course' : 'Edit Course'}</h2>
              <button type="button" onClick={() => setCourseDrawer(null)} className="rounded border border-[#D9D7D0] p-1">
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex-1 space-y-3 px-5 py-4 text-xs">
              <div>
                <label className="font-mono text-[10px] uppercase text-[#6B6A66]">Course Title *</label>
                <input
                  required
                  type="text"
                  value={courseDrawer.data.title.en}
                  onChange={(e) =>
                    setCourseDrawer({ ...courseDrawer, data: { ...courseDrawer.data, title: { ...courseDrawer.data.title, en: e.target.value } } })
                  }
                  className="mt-1 w-full rounded border border-[#D9D7D0] px-2.5 py-1.5"
                />
              </div>
              <div>
                <label className="font-mono text-[10px] uppercase text-[#6B6A66]">Instructor Name</label>
                <input
                  type="text"
                  value={courseDrawer.data.instructorName.en}
                  onChange={(e) =>
                    setCourseDrawer({ ...courseDrawer, data: { ...courseDrawer.data, instructorName: { ...courseDrawer.data.instructorName, en: e.target.value } } })
                  }
                  className="mt-1 w-full rounded border border-[#D9D7D0] px-2.5 py-1.5"
                />
              </div>
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="font-mono text-[10px] uppercase text-[#6B6A66]">Tuition (EGP)</label>
                  <input
                    type="number"
                    value={courseDrawer.data.priceEgp}
                    onChange={(e) => {
                      const p = Number(e.target.value) || 1000;
                      setCourseDrawer({ ...courseDrawer, data: { ...courseDrawer.data, priceEgp: p, gpnDoctorPriceEgp: Math.round(p * 0.65) } });
                    }}
                    className="mt-1 w-full rounded border border-[#D9D7D0] px-2 py-1.5 font-mono"
                  />
                </div>
                <div>
                  <label className="font-mono text-[10px] uppercase text-[#6B6A66]">CME Hours</label>
                  <input
                    type="number"
                    value={courseDrawer.data.cmeHours}
                    onChange={(e) => setCourseDrawer({ ...courseDrawer, data: { ...courseDrawer.data, cmeHours: Number(e.target.value) || 4 } })}
                    className="mt-1 w-full rounded border border-[#D9D7D0] px-2 py-1.5 font-mono"
                  />
                </div>
                <div>
                  <label className="font-mono text-[10px] uppercase text-[#6B6A66]">Status</label>
                  <select
                    value={courseDrawer.data.published === false ? 'draft' : 'published'}
                    onChange={(e) => setCourseDrawer({ ...courseDrawer, data: { ...courseDrawer.data, published: e.target.value === 'published' } })}
                    className="mt-1 w-full rounded border border-[#D9D7D0] bg-white px-2 py-1.5"
                  >
                    <option value="published">Published</option>
                    <option value="draft">Draft</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="flex justify-end gap-2 border-t border-[#D9D7D0] bg-[#F8F7F4] px-5 py-3">
              <button type="button" onClick={() => setCourseDrawer(null)} className="rounded border border-[#D9D7D0] bg-white px-3 py-1.5 text-xs font-semibold">
                Cancel
              </button>
              <button type="submit" className="rounded bg-[#0A0A0A] px-4 py-1.5 text-xs font-semibold text-white">
                Save Course
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ==================== SLIDE-OVER DRAWER 5: TOURISM PACKAGE CRUD ==================== */}
      {pkgDrawer && (
        <div className="fixed inset-0 z-[60] flex justify-end bg-black/30" onClick={() => setPkgDrawer(null)}>
          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleSavePkgForm}
            className="flex h-full w-full max-w-[420px] flex-col border-l border-[#D9D7D0] bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#D9D7D0] px-5 py-3.5">
              <h2 className="text-sm font-bold">{pkgDrawer.mode === 'create' ? 'Add Tourism Package' : 'Edit Package'}</h2>
              <button type="button" onClick={() => setPkgDrawer(null)} className="rounded border border-[#D9D7D0] p-1">
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex-1 space-y-3 px-5 py-4 text-xs">
              <div>
                <label className="font-mono text-[10px] uppercase text-[#6B6A66]">Package Title *</label>
                <input
                  required
                  type="text"
                  value={pkgDrawer.data.title.en}
                  onChange={(e) => setPkgDrawer({ ...pkgDrawer, data: { ...pkgDrawer.data, title: { ...pkgDrawer.data.title, en: e.target.value } } })}
                  className="mt-1 w-full rounded border border-[#D9D7D0] px-2.5 py-1.5"
                />
              </div>
              <div>
                <label className="font-mono text-[10px] uppercase text-[#6B6A66]">Hospital / Facility</label>
                <input
                  type="text"
                  value={pkgDrawer.data.facility.en}
                  onChange={(e) => setPkgDrawer({ ...pkgDrawer, data: { ...pkgDrawer.data, facility: { ...pkgDrawer.data.facility, en: e.target.value } } })}
                  className="mt-1 w-full rounded border border-[#D9D7D0] px-2.5 py-1.5"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-mono text-[10px] uppercase text-[#6B6A66]">Clinical Fee (EGP)</label>
                  <input
                    type="number"
                    value={pkgDrawer.data.clinicalEgp}
                    onChange={(e) => setPkgDrawer({ ...pkgDrawer, data: { ...pkgDrawer.data, clinicalEgp: Number(e.target.value) || 10000 } })}
                    className="mt-1 w-full rounded border border-[#D9D7D0] px-2.5 py-1.5 font-mono"
                  />
                </div>
                <div>
                  <label className="font-mono text-[10px] uppercase text-[#6B6A66]">Days</label>
                  <input
                    type="number"
                    value={pkgDrawer.data.durationDays}
                    onChange={(e) => setPkgDrawer({ ...pkgDrawer, data: { ...pkgDrawer.data, durationDays: Number(e.target.value) || 5 } })}
                    className="mt-1 w-full rounded border border-[#D9D7D0] px-2.5 py-1.5 font-mono"
                  />
                </div>
              </div>
            </div>
            <div className="flex justify-end gap-2 border-t border-[#D9D7D0] bg-[#F8F7F4] px-5 py-3">
              <button type="button" onClick={() => setPkgDrawer(null)} className="rounded border border-[#D9D7D0] bg-white px-3 py-1.5 text-xs font-semibold">
                Cancel
              </button>
              <button type="submit" className="rounded bg-[#0A0A0A] px-4 py-1.5 text-xs font-semibold text-white">
                Save Package
              </button>
            </div>
          </form>
        </div>
      )}

      {/* ==================== SLIDE-OVER DRAWER 6: STAFF CRUD ==================== */}
      {staffDrawer && (
        <div className="fixed inset-0 z-[60] flex justify-end bg-black/30" onClick={() => setStaffDrawer(null)}>
          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleSaveStaffForm}
            className="flex h-full w-full max-w-[420px] flex-col border-l border-[#D9D7D0] bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#D9D7D0] px-5 py-3.5">
              <h2 className="text-sm font-bold">{staffDrawer.mode === 'create' ? 'Add Staff Member' : 'Edit Staff'}</h2>
              <button type="button" onClick={() => setStaffDrawer(null)} className="rounded border border-[#D9D7D0] p-1">
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex-1 space-y-3 px-5 py-4 text-xs">
              <div>
                <label className="font-mono text-[10px] uppercase text-[#6B6A66]">Employee Name *</label>
                <input
                  required
                  type="text"
                  value={staffDrawer.data.name.en}
                  onChange={(e) => setStaffDrawer({ ...staffDrawer, data: { ...staffDrawer.data, name: { ...staffDrawer.data.name, en: e.target.value } } })}
                  className="mt-1 w-full rounded border border-[#D9D7D0] px-2.5 py-1.5"
                />
              </div>
              <div>
                <label className="font-mono text-[10px] uppercase text-[#6B6A66]">Job Title</label>
                <input
                  type="text"
                  value={staffDrawer.data.title.en}
                  onChange={(e) => setStaffDrawer({ ...staffDrawer, data: { ...staffDrawer.data, title: { ...staffDrawer.data.title, en: e.target.value } } })}
                  className="mt-1 w-full rounded border border-[#D9D7D0] px-2.5 py-1.5"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="font-mono text-[10px] uppercase text-[#6B6A66]">Access Role</label>
                  <select
                    value={staffDrawer.data.role}
                    onChange={(e) =>
                      setStaffDrawer({ ...staffDrawer, data: { ...staffDrawer.data, role: e.target.value as InternalStaffMember['role'] } })
                    }
                    className="mt-1 w-full rounded border border-[#D9D7D0] bg-white px-2 py-1.5"
                  >
                    <option value="master_admin">Super Admin</option>
                    <option value="content_creator">Content Editor</option>
                    <option value="hr_officer">HR &amp; Medical Affairs</option>
                    <option value="vip_coordinator">VIP Coordinator</option>
                  </select>
                </div>
                <div>
                  <label className="font-mono text-[10px] uppercase text-[#6B6A66]">Shift</label>
                  <select
                    value={staffDrawer.data.onDuty ? 'on' : 'off'}
                    onChange={(e) => setStaffDrawer({ ...staffDrawer, data: { ...staffDrawer.data, onDuty: e.target.value === 'on' } })}
                    className="mt-1 w-full rounded border border-[#D9D7D0] bg-white px-2 py-1.5"
                  >
                    <option value="on">On Shift</option>
                    <option value="off">Off</option>
                  </select>
                </div>
              </div>
            </div>
            <div className="flex justify-end gap-2 border-t border-[#D9D7D0] bg-[#F8F7F4] px-5 py-3">
              <button type="button" onClick={() => setStaffDrawer(null)} className="rounded border border-[#D9D7D0] bg-white px-3 py-1.5 text-xs font-semibold">
                Cancel
              </button>
              <button type="submit" className="rounded bg-[#0A0A0A] px-4 py-1.5 text-xs font-semibold text-white">
                Save Staff
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};
