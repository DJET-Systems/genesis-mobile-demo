export type Lang = 'en' | 'ar';
export type ClubTier = 'standard' | 'vip';
export type MemberScope = 'individual' | 'family' | 'corporate';
export type TabId = 'home' | 'ai' | 'tourism' | 'club' | 'vault';
export type SubViewId =
  | 'none'
  | 'clinic_booking'
  | 'video_consult'
  | 'home_care'
  | 'pharmacy_labs'
  | 'community_qa';
export type EcosystemViewMode = 'side_by_side' | 'patient' | 'doctor' | 'admin' | 'gevu';

export interface BiText {
  en: string;
  ar: string;
}

export interface SlotOption {
  id: string;
  day: BiText;
  time: BiText;
  available: boolean;
}

export interface Specialist {
  id: string;
  name: BiText;
  specialty: BiText;
  specialtyTag: 'all' | 'obgyn' | 'vascular' | 'pain' | 'dental' | 'ortho' | 'neuro' | 'ent';
  facility: BiText;
  area: BiText;
  address: BiText;
  phone: string;
  rating: number;
  reviews: number;
  distanceKm: number;
  matchScore: number;
  nextSlot: BiText;
  feeEgp: number;
  vipDiscountPct: number;
  languages: string[];
  accreditation: string;
  avatarInitials: string;
  avatarUrl: string;
  clinicPhotoUrl: string;
  bio: BiText;
  reviewQuote: BiText;
  slots: SlotOption[];
  syndicateNo?: string;
  status?: 'verified' | 'pending' | 'suspended';
  onboardingMode?: 'app_connected' | 'admin_managed';
  communityResponder?: boolean;
}

export interface ActiveAppointment {
  id: string;
  doctor: Specialist;
  slotLabel: string;
  visitType: 'in_clinic' | 'video';
  paymentMethod: 'vip_pass' | 'paymob' | 'cash';
  paidEgp: number;
  savedEgp: number;
  status: 'confirmed' | 'cancelled';
}

export interface GpnFacility {
  id: string;
  type: 'pharmacy' | 'lab' | 'hospital';
  name: BiText;
  area: BiText;
  address: BiText;
  hotline: string;
  rating: number;
  vipDiscountPct: number;
  photoUrl: string;
  deliveryEta: BiText;
}

export interface PharmacyProduct {
  id: string;
  name: BiText;
  subtitle: BiText;
  category: 'rx' | 'wellness' | 'lab_pack';
  priceEgp: number;
  vipDiscountPct: number;
  imageUrl: string;
  rxRequired?: boolean;
}

export interface PharmacyOrder {
  id: string;
  items: Array<{ product: PharmacyProduct; qty: number }>;
  pharmacyName: BiText;
  address: string;
  paymentMethod: 'paymob' | 'cash' | 'vip_pass';
  totalEgp: number;
  savedEgp: number;
  step: 1 | 2 | 3;
}

export interface HomeCareDispatch {
  id: string;
  serviceTitle: BiText;
  area: string;
  timeWindow: string;
  nurseName: BiText;
  step: 1 | 2 | 3;
  etaMins: number;
}

export interface ContactTarget {
  name: BiText;
  role: BiText;
  avatarUrl: string;
  phone: string;
  location: BiText;
  initialChannel?: 'call' | 'whatsapp' | 'directions';
}

export interface DailyQuest {
  id: string;
  title: BiText;
  xpReward: number;
  completed: boolean;
}

export type AiScenarioId =
  | 'greeting'
  | 'gps'
  | 'tourism'
  | 'home_care'
  | 'rx_labs'
  | 'vip_club'
  | 'second_opinion'
  | 'post_op'
  | 'emergency'
  | 'pii';

export interface AiQuickAction {
  id: string;
  label: BiText;
  icon?: 'gps' | 'home' | 'rx' | 'trip' | 'vip';
  scenario?: AiScenarioId;
  targetTab?: TabId;
  targetSubView?: SubViewId;
  preloadRx?: boolean;
}

export interface AiActionCard {
  badge: BiText;
  title: BiText;
  subtitle: BiText;
  priceLabel?: BiText;
  ctaLabel: BiText;
  targetTab?: TabId;
  targetSubView?: SubViewId;
  preloadRx?: boolean;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant' | 'emergency' | 'handoff';
  text: BiText;
  timestamp: string;
  matchedProviders?: Specialist[];
  tourismQuote?: {
    clinicalEgp: number;
    hospitalityEgp: number;
    pathway: BiText;
  };
  quickActions?: AiQuickAction[];
  actionCard?: AiActionCard;
  piiScrubbed?: boolean;
  caseRef?: string;
}

export interface TourismAddon {
  id: string;
  title: BiText;
  subtitle: BiText;
  priceUsd: number;
  priceEgp: number;
  category: 'transport' | 'stay' | 'concierge';
  enabled: boolean;
}

export interface TourismPackage {
  id: string;
  title: BiText;
  subtitle: BiText;
  clinicalEgp: number;
  durationDays: number;
  facility: BiText;
  photoUrl: string;
}

export interface JourneyStage {
  id: number;
  title: BiText;
  detail: BiText;
  status: 'done' | 'active' | 'upcoming';
  dateLabel: BiText;
  voucherCode: string;
}

export interface ConsentState {
  clinicalIntake: boolean;
  providerQuoteSharing: boolean;
  marketingUpdates: boolean;
}

export interface CommunityAnswer {
  id: string;
  doctorId: string;
  doctorName: BiText;
  doctorSpecialty: BiText;
  doctorAvatar: string;
  facilityName: BiText;
  vipDiscountPct: number;
  feeEgp: number;
  verifiedSyndicate: boolean;
  text: BiText;
  timestamp: BiText;
  helpfulCount: number;
  promoteClinicCard: boolean;
}

export interface CommunityThread {
  id: string;
  authorName: BiText;
  isAnonymous: boolean;
  specialtyTag: Specialist['specialtyTag'];
  questionTitle: BiText;
  questionBody: BiText;
  timestamp: BiText;
  status: 'answered' | 'pending_doctor' | 'pinned';
  pinnedByAdmin?: boolean;
  syndicatedToGevuSeo?: boolean;
  views: number;
  answers: CommunityAnswer[];
}

export interface DoctorApplication {
  id: string;
  name: BiText;
  specialty: BiText;
  facility: BiText;
  syndicateNo: string;
  gaharReady: boolean;
  requestedFeeEgp: number;
  vipDiscountPct: number;
  status: 'pending' | 'approved' | 'suspended';
  communityResponder: boolean;
  avatarUrl: string;
}

export interface IssuedPrescription {
  id: string;
  doctorName: BiText;
  patientName: BiText;
  notes: BiText;
  items: PharmacyProduct[];
  issuedAt: string;
}

export interface GevuCourseModule {
  id: string;
  title: BiText;
  duration: string;
  freePreview?: boolean;
}

export interface GevuQuizQuestion {
  q: BiText;
  options: BiText[];
  correctIndex: number;
}

export interface GevuCourse {
  id: string;
  title: BiText;
  subtitle: BiText;
  category: 'dental' | 'vascular' | 'obgyn' | 'gahar';
  instructorId: string;
  instructorName: BiText;
  instructorRole: BiText;
  instructorAvatar: string;
  coverUrl: string;
  priceEgp: number;
  gpnDoctorPriceEgp: number;
  cmeHours: number;
  enrolledCount: number;
  rating: number;
  durationLabel: BiText;
  modules: GevuCourseModule[];
  quiz: GevuQuizQuestion[];
  published?: boolean;
  featured?: boolean;
}

export interface SafetyAuditLog {
  id: string;
  time: string;
  channel: 'Mobile App' | 'WhatsApp' | 'Community Q&A' | 'Medical Vault';
  event: BiText;
  action: BiText;
  severity: 'info' | 'warning' | 'critical';
}

export type AdminStaffRole = 'master_admin' | 'content_creator' | 'hr_officer';

export interface AppLiveBannerConfig {
  enabled: boolean;
  badge: BiText;
  title: BiText;
  subtitle: BiText;
  ctaLabel: BiText;
  target: 'club' | 'tourism' | 'community_qa' | 'pharmacy_labs';
}

export type PatientHubKey = 'ai' | 'clinics' | 'tourism' | 'video' | 'homecare' | 'rx' | 'community_qa';
export type PatientHubVisibility = Record<PatientHubKey, boolean>;

export interface AiControlConfig {
  assistantTitle: BiText;
  welcomeBanner: BiText;
  personaPreset: 'warm_egyptian' | 'vip_concierge' | 'strict_clinical';
  emergencyHotline: string;
  handoffSlaMins: number;
  prioritizeHmcShorouk: boolean;
  autoOfferVipRoi: boolean;
  whatsappAutoSync: boolean;
}

export interface ManagedPatientUser {
  id: string;
  name: BiText;
  city: BiText;
  tier: ClubTier;
  xp: number;
  bookingsCount: number;
  status: 'active' | 'frozen';
  isCurrentDemoUser?: boolean;
}

export interface InternalStaffMember {
  id: string;
  name: BiText;
  title: BiText;
  department: 'Executive' | 'Content & CMS' | 'HR & KYC' | 'Clinical & VIP Ops';
  role: AdminStaffRole | 'vip_coordinator';
  onDuty: boolean;
  scopeSummary: BiText;
}
