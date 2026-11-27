import React, { useState } from 'react';
import {
  ArrowUpRight,
  Award,
  BadgeCheck,
  BookOpen,
  CalendarCheck,
  CheckCircle2,
  Clock,
  FileDown,
  Globe,
  GraduationCap,
  Lock,
  Play,
  PlusCircle,
  QrCode,
  ShieldCheck,
  Sparkles,
  Star,
  Users,
  Video,
} from 'lucide-react';
import { SPECIALISTS } from '../data/mockData';
import { CommunityThread, GevuCourse, Lang, Specialist } from '../types';
import { GenesisSpiralLogo } from './GenesisSpiralLogo';

type GevuTabId = 'catalog' | 'classroom' | 'studio' | 'knowledge';

interface GevuSubdomainViewProps {
  lang: Lang;
  courses: GevuCourse[];
  threads: CommunityThread[];
  instructorSharePct?: number;
  onPublishCourse: (course: GevuCourse) => void;
  onBookDoctorFromGevu: (doc: Specialist) => void;
  onReturnToMobileApps: () => void;
  onToggleLang: () => void;
}

export const GevuSubdomainView: React.FC<GevuSubdomainViewProps> = ({
  lang,
  courses,
  threads,
  instructorSharePct = 70,
  onPublishCourse,
  onBookDoctorFromGevu,
  onReturnToMobileApps,
  onToggleLang,
}) => {
  const [activeTab, setActiveTab] = useState<GevuTabId>('catalog');
  const [category, setCategory] = useState<'all' | GevuCourse['category']>('all');
  const [selectedCourseId, setSelectedCourseId] = useState<string>(courses[0]?.id || 'gevu-implant-3d');
  const [enrolledIds, setEnrolledIds] = useState<Record<string, boolean>>({ 'gevu-implant-3d': true });
  const [activeModuleIdx, setActiveModuleIdx] = useState<number>(0);

  // Interactive CME Quiz state
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [certificateIssued, setCertificateIssued] = useState(false);

  // Instructor Studio form state
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState<GevuCourse['category']>('dental');
  const [newPrice, setNewPrice] = useState(2800);
  const [newCme, setNewCme] = useState(10);
  const [publishedToast, setPublishedToast] = useState(false);

  const publishedCourses = courses.filter((c) => c.published !== false);
  const selectedCourse = publishedCourses.find((c) => c.id === selectedCourseId) || publishedCourses[0] || courses[0];
  const filteredCourses = publishedCourses.filter((c) => category === 'all' || c.category === category);
  const platformSharePct = 100 - instructorSharePct;

  const openCourseClassroom = (courseId: string) => {
    setSelectedCourseId(courseId);
    setEnrolledIds((prev) => ({ ...prev, [courseId]: true }));
    setActiveModuleIdx(0);
    setAnswers({});
    setQuizSubmitted(false);
    setCertificateIssued(false);
    setActiveTab('classroom');
  };

  const correctCount = selectedCourse
    ? selectedCourse.quiz.reduce((acc, q, idx) => acc + (answers[idx] === q.correctIndex ? 1 : 0), 0)
    : 0;
  const passedQuiz = selectedCourse ? correctCount >= 2 : false;

  const handlePublishNewCourse = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const created: GevuCourse = {
      id: `gevu-custom-${Date.now()}`,
      title: { en: newTitle.trim(), ar: newTitle.trim() },
      subtitle: {
        en: 'Newly published GPN Consultant accredited workshop via GEVU Instructor Studio.',
        ar: 'ورشة طبية معتمدة منشورة حديثاً من استوديو المحاضرين على منصة GEVU.',
      },
      category: newCategory,
      instructorId: 'doc-ahdy',
      instructorName: { en: 'Dr. Ahmed Ahdy', ar: 'د. أحمد عهدي' },
      instructorRole: { en: 'GPN Senior Faculty • Cairo', ar: 'عضو هيئة تدريس GPN • القاهرة' },
      instructorAvatar: './assets/avatars/doc_m3.jpg',
      coverUrl: './assets/facilities/doctors_team.webp',
      priceEgp: newPrice,
      gpnDoctorPriceEgp: Math.round(newPrice * 0.65),
      cmeHours: newCme,
      enrolledCount: 1,
      rating: 5.0,
      durationLabel: { en: '4 Modules • 5h 30m', ar: '٤ وحدات • ٥ ساعات و٣٠ دقيقة' },
      modules: [
        { id: 'cm1', title: { en: '1. Clinical Case Selection & Diagnostics', ar: '١. اختيار الحالات والتشخيص الدقيق' }, duration: '45m', freePreview: true },
        { id: 'cm2', title: { en: '2. Step-by-Step Procedure Walkthrough (HD)', ar: '٢. شرح خطوات الإجراء الطبي بالفيديو HD' }, duration: '1h 10m' },
      ],
      quiz: courses[0].quiz,
    };
    onPublishCourse(created);
    setNewTitle('');
    setPublishedToast(true);
    setTimeout(() => {
      setPublishedToast(false);
      setActiveTab('catalog');
    }, 1500);
  };

  const gevuNav: Array<{ id: GevuTabId; icon: React.ComponentType<{ className?: string }>; en: string; ar: string }> = [
    { id: 'catalog', icon: GraduationCap, en: 'Accredited CME Courses', ar: 'الكورسات المعتمدة' },
    { id: 'classroom', icon: Play, en: 'Classroom & Certificate', ar: 'القاعة والشهادة' },
    { id: 'studio', icon: PlusCircle, en: 'Doctor Instructor Studio', ar: 'استوديو المحاضرين' },
    { id: 'knowledge', icon: BookOpen, en: 'Medical Library & Q&A', ar: 'المكتبة الطبية وإجابات الأطباء' },
  ];

  return (
    <div className="mx-auto w-full max-w-[1260px] px-4 pb-10 pt-14 text-slate-100">
      {/* Authentic Subdomain Browser Chrome */}
      <div className="overflow-hidden rounded-3xl border border-white/15 bg-[#09151D] shadow-2xl">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 bg-[#060E14] px-4 py-2.5">
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-red-500/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
            <div className="ms-2 flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.05] px-3 py-1 font-mono text-[11px] text-emerald-300">
              <Lock className="h-3 w-3" />
              <span>https://gevu.genesisegypt.com</span>
              <span className="hidden rounded bg-emerald-500/20 px-1.5 py-0.5 text-[9px] font-bold text-emerald-200 sm:inline">
                SECURE PORTAL • VERIFIED CME
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleLang}
              className="flex items-center gap-1 rounded-xl border border-white/15 bg-white/5 px-2.5 py-1 text-[11px] font-bold hover:bg-white/10"
            >
              <Globe className="h-3.5 w-3.5 text-[#F28C28]" />
              <span>{lang === 'en' ? 'عربي' : 'EN'}</span>
            </button>
            <button
              type="button"
              onClick={onReturnToMobileApps}
              className="rounded-xl border border-[#00A79E]/40 bg-[#008080]/20 px-3 py-1 text-[11px] font-extrabold text-[#5EEAD4] hover:bg-[#008080]/30"
            >
              {lang === 'ar' ? 'بوابة جينيسيس الصحية' : 'Genesis Care Portal ↗'}
            </button>
          </div>
        </div>

        {/* GEVU Subdomain Brand Header */}
        <div className="bg-gradient-to-r from-[#0A222C] via-[#0B1C26] to-[#13252E] p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white p-2 shadow-lg">
                <GenesisSpiralLogo className="h-full w-full" />
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-[10px] font-extrabold uppercase tracking-widest text-[#E8C97A]">
                    GENESIS VIRTUAL UNIVERSITY (GEVU)
                  </span>
                  <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 text-[9.5px] font-extrabold text-emerald-300">
                    {lang === 'ar' ? 'الأكاديمية الطبية المعتمدة' : 'Accredited Medical Academy'}
                  </span>
                </div>
                <h1 className="mt-1 text-xl font-extrabold sm:text-2xl">
                  {lang === 'ar'
                    ? 'أكاديمية جينيسيس للتدريس الطبي، الكورسات المعتمدة والمحتوى الموثوق'
                    : 'Accredited CME Courses, Doctor Teaching Studio & Verified Medical Knowledge'}
                </h1>
              </div>
            </div>

            <div className="flex items-center gap-3 rounded-2xl border border-[#C5A059]/30 bg-black/25 px-4 py-2.5 text-xs">
              <div>
                <p className="font-mono text-[10px] text-slate-400">
                  {lang === 'ar' ? 'عائد الدكتور المحاضر' : 'INSTRUCTOR ROYALTY'}
                </p>
                <p className="font-mono text-base font-extrabold text-[#E8C97A]">
                  {instructorSharePct}% Dr / {platformSharePct}% GEVU
                </p>
              </div>
              <span className="h-7 w-px bg-white/15" />
              <div>
                <p className="font-mono text-[10px] text-slate-400">
                  {lang === 'ar' ? 'الدفع الموحّد' : 'CHECKOUT'}
                </p>
                <p className="font-mono text-base font-extrabold text-emerald-400">EGP Paymob</p>
              </div>
            </div>
          </div>

          {/* Sub-Navigation */}
          <div className="mt-5 flex flex-wrap gap-2">
            {gevuNav.map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex items-center gap-2 rounded-2xl border px-4 py-2 text-xs font-extrabold transition ${
                    active
                      ? 'border-[#C5A059] bg-gradient-to-r from-[#C5A059] to-[#E8C97A] text-[#081117] shadow-lg'
                      : 'border-white/15 bg-white/[0.04] text-slate-200 hover:bg-white/10'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  <span>{tab[lang]}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Subdomain Body */}
        <div className="p-5 sm:p-6">
          {/* SUB-TAB 1: CME COURSE CATALOG */}
          {activeTab === 'catalog' && (
            <div>
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                  {(
                    [
                      { id: 'all', en: 'All Specialties', ar: 'كل التخصصات' },
                      { id: 'dental', en: 'Dental Implantology', ar: 'زراعة الأسنان' },
                      { id: 'vascular', en: 'Vascular & Surgery', ar: 'أوعية وجراحة' },
                      { id: 'obgyn', en: 'OB/GYN & Fertility', ar: 'نساء وتوليد' },
                      { id: 'gahar', en: 'GAHAR & Quality', ar: 'جودة GAHAR' },
                    ] as const
                  ).map((cat) => (
                    <button
                      key={cat.id}
                      type="button"
                      onClick={() => setCategory(cat.id)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-bold transition ${
                        category === cat.id
                          ? 'bg-[#008080] text-white'
                          : 'border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10'
                      }`}
                    >
                      {cat[lang]}
                    </button>
                  ))}
                </div>
                <span className="font-mono text-[11px] text-slate-400">
                  {filteredCourses.length} {lang === 'ar' ? 'برامج معتمدة بالجنيه المصري' : 'Accredited EGP Programs'}
                </span>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                {filteredCourses.map((course) => {
                  const isEnrolled = !!enrolledIds[course.id];
                  return (
                    <div
                      key={course.id}
                      className="flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-[#0D1D27] transition hover:border-[#00A79E]/45"
                    >
                      <div className="relative h-40 w-full overflow-hidden">
                        <img
                          src={course.coverUrl}
                          alt={course.title[lang]}
                          className="h-full w-full object-cover opacity-80"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0D1D27] via-[#0D1D27]/35 to-transparent" />
                        <div className="absolute left-3 top-3 flex gap-1.5">
                          <span className="rounded-full bg-[#0A5C66]/90 px-2.5 py-1 font-mono text-[10px] font-extrabold text-white backdrop-blur">
                            {course.cmeHours} CME Credits
                          </span>
                          <span className="inline-flex items-center gap-1 rounded-full bg-black/70 px-2.5 py-1 font-mono text-[10px] font-bold text-[#E8C97A]">
                            <Star className="h-3 w-3 fill-[#E8C97A] text-[#E8C97A]" />
                            <span>{course.rating}</span>
                          </span>
                        </div>
                      </div>

                      <div className="flex flex-1 flex-col p-4">
                        <div className="flex items-center gap-2.5">
                          <img
                            src={course.instructorAvatar}
                            alt={course.instructorName[lang]}
                            className="h-8 w-8 rounded-full object-cover ring-2 ring-emerald-400/50"
                          />
                          <div className="min-w-0">
                            <p className="flex items-center gap-1 text-xs font-extrabold">
                              <span className="truncate">{course.instructorName[lang]}</span>
                              <BadgeCheck className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
                            </p>
                            <p className="truncate text-[10px] text-slate-400">{course.instructorRole[lang]}</p>
                          </div>
                        </div>

                        <h3 className="mt-2.5 text-sm font-extrabold leading-snug">{course.title[lang]}</h3>
                        <p className="mt-1 flex-1 text-xs text-slate-400">{course.subtitle[lang]}</p>

                        <div className="mt-3 flex items-center gap-3 text-[11px] text-slate-400">
                          <span className="flex items-center gap-1">
                            <Clock className="h-3.5 w-3.5 text-[#00A79E]" />
                            {course.durationLabel[lang]}
                          </span>
                          <span className="flex items-center gap-1">
                            <Users className="h-3.5 w-3.5 text-[#F28C28]" />
                            {course.enrolledCount} {lang === 'ar' ? 'طبيب مشترك' : 'Doctors'}
                          </span>
                        </div>

                        <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3">
                          <div>
                            <p className="font-mono text-sm font-extrabold text-white">
                              {course.gpnDoctorPriceEgp.toLocaleString()} EGP{' '}
                              <span className="text-[10.5px] font-normal text-slate-400 line-through">
                                {course.priceEgp.toLocaleString()}
                              </span>
                            </p>
                            <p className="text-[9.5px] font-bold text-emerald-400">
                              {lang === 'ar' ? 'خصم أعضاء شبكة أطباء GPN' : 'GPN Verified Doctor Rate'}
                            </p>
                          </div>

                          <button
                            type="button"
                            onClick={() => openCourseClassroom(course.id)}
                            className={`flex items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-extrabold transition ${
                              isEnrolled
                                ? 'bg-emerald-500 text-[#061318]'
                                : 'bg-[#F28C28] text-white shadow-lg shadow-[#F28C28]/25'
                            }`}
                          >
                            <Play className="h-3.5 w-3.5" />
                            <span>
                              {isEnrolled
                                ? lang === 'ar'
                                  ? 'ادخل القاعة'
                                  : 'Enter Classroom'
                                : lang === 'ar'
                                ? 'اشترك بـ Paymob'
                                : 'Enroll (EGP)'}
                            </span>
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* SUB-TAB 2: INTERACTIVE CLASSROOM, LIVE QUIZ & VERIFIED CME CERTIFICATE */}
          {activeTab === 'classroom' && selectedCourse && (
            <div className="grid gap-5 lg:grid-cols-3">
              {/* Left 2 Columns: HD Video Player + Live CME Exam */}
              <div className="space-y-4 lg:col-span-2">
                <div className="overflow-hidden rounded-3xl border border-white/10 bg-black">
                  <div className="relative flex h-64 items-center justify-center overflow-hidden sm:h-72">
                    <img
                      src={selectedCourse.coverUrl}
                      alt={selectedCourse.title[lang]}
                      className="h-full w-full object-cover opacity-50"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
                    <div className="relative z-10 flex flex-col items-center text-center">
                      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#F28C28] text-white shadow-2xl shadow-[#F28C28]/40">
                        <Video className="h-7 w-7" />
                      </div>
                      <span className="mt-3 rounded-full bg-black/70 px-3 py-1 font-mono text-[11px] font-bold text-emerald-300">
                        HD 1080p Lecture • {selectedCourse.modules[activeModuleIdx]?.duration}
                      </span>
                      <p className="mt-1.5 max-w-md px-4 text-sm font-extrabold text-white">
                        {selectedCourse.modules[activeModuleIdx]?.title[lang]}
                      </p>
                    </div>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-white/10 bg-[#0B171F] px-4 py-3 text-xs">
                    <span className="font-bold text-slate-300">{selectedCourse.title[lang]}</span>
                    <span className="inline-flex items-center gap-1 rounded-lg bg-white/5 px-2.5 py-1 text-[11px] font-bold text-[#5EEAD4]">
                      <FileDown className="h-3.5 w-3.5" />
                      {lang === 'ar' ? 'بروتوكول المحاضرة PDF' : 'Clinical Protocol PDF'}
                    </span>
                  </div>
                </div>

                {/* Live 3-Question Clinical Assessment */}
                <div className="rounded-3xl border border-white/10 bg-[#0D1D27] p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="flex items-center gap-2 text-sm font-extrabold text-[#E8C97A]">
                        <Award className="h-4 w-4" />
                        {lang === 'ar'
                          ? `اختبار اعتماد ساعات CME (${selectedCourse.cmeHours} ساعة)`
                          : `Accredited CME Assessment (${selectedCourse.cmeHours} Credits)`}
                      </h3>
                      <p className="text-xs text-slate-400">
                        {lang === 'ar'
                          ? 'جاوب على ٢ من ٣ صح لاستخراج شهادة جينيسيس المعتمدة فوراً بكود QR.'
                          : 'Score 2/3 or higher to instantly issue your verified Genesis Egypt CME Certificate.'}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 space-y-3.5">
                    {selectedCourse.quiz.map((item, qIdx) => (
                      <div key={qIdx} className="rounded-2xl border border-white/10 bg-black/25 p-3.5">
                        <p className="text-xs font-extrabold">
                          {qIdx + 1}. {item.q[lang]}
                        </p>
                        <div className="mt-2.5 grid gap-1.5">
                          {item.options.map((opt, oIdx) => {
                            const picked = answers[qIdx] === oIdx;
                            const isCorrect = quizSubmitted && oIdx === item.correctIndex;
                            const isWrong = quizSubmitted && picked && oIdx !== item.correctIndex;
                            return (
                              <button
                                key={oIdx}
                                type="button"
                                onClick={() => {
                                  setQuizSubmitted(false);
                                  setAnswers((prev) => ({ ...prev, [qIdx]: oIdx }));
                                }}
                                className={`rounded-xl border px-3 py-2 text-start text-xs font-semibold transition ${
                                  isCorrect
                                    ? 'border-emerald-400 bg-emerald-500/20 text-emerald-200'
                                    : isWrong
                                    ? 'border-red-400 bg-red-500/20 text-red-200'
                                    : picked
                                    ? 'border-[#F28C28] bg-[#F28C28]/20 text-white'
                                    : 'border-white/10 bg-white/[0.03] text-slate-300 hover:bg-white/10'
                                }`}
                              >
                                {opt[lang]}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        setQuizSubmitted(true);
                        if (correctCount >= 2) setCertificateIssued(true);
                      }}
                      className="rounded-xl bg-gradient-to-r from-[#008080] to-[#0A5C66] px-5 py-2.5 text-xs font-extrabold text-white shadow"
                    >
                      {lang === 'ar' ? 'تصحيح الاختبار وإصدار الشهادة' : 'Submit Exam & Verify Credits'}
                    </button>

                    {quizSubmitted && (
                      <span
                        className={`font-mono text-xs font-extrabold ${
                          passedQuiz ? 'text-emerald-400' : 'text-amber-300'
                        }`}
                      >
                        {lang === 'ar'
                          ? `النتيجة: ${correctCount}/٣ ${passedQuiz ? '- ناجح' : '- حاول مرة أخرى'}`
                          : `Score: ${correctCount}/3 ${passedQuiz ? '- PASSED' : '- Try again (need 2/3)'}`}
                      </span>
                    )}
                  </div>

                  {/* Verified CME Certificate Card */}
                  {certificateIssued && (
                    <div className="mt-5 rounded-3xl border-2 border-[#C5A059] bg-gradient-to-br from-[#12202A] via-[#0B151C] to-[#1A2426] p-5 shadow-2xl">
                      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#C5A059]/30 pb-3">
                        <div className="flex items-center gap-2.5">
                          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white p-1.5">
                            <GenesisSpiralLogo className="h-full w-full" />
                          </div>
                          <div>
                            <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#E8C97A]">
                              GENESIS VIRTUAL UNIVERSITY • OFFICIAL CME CERTIFICATE
                            </p>
                            <p className="text-sm font-extrabold text-white">
                              {lang === 'ar' ? 'شهادة تدريب طبي معتمدة' : 'Certificate of Clinical Completion'}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2 rounded-xl bg-white p-2 text-[#0A0A0A]">
                          <QrCode className="h-8 w-8" />
                        </div>
                      </div>
                      <div className="mt-3 grid gap-2 text-xs sm:grid-cols-2">
                        <div>
                          <p className="text-slate-400">{lang === 'ar' ? 'تُمنح للدكتور:' : 'Awarded To:'}</p>
                          <p className="text-sm font-extrabold text-[#FDE68A]">Dr. Ahmed Ahdy (GPN Verified)</p>
                        </div>
                        <div>
                          <p className="text-slate-400">{lang === 'ar' ? 'الساعات المعتمدة ورقم التحقق:' : 'Credits & Serial:'}</p>
                          <p className="font-mono font-bold text-emerald-400">
                            {selectedCourse.cmeHours} CME Hours • GEVU-2026-8841
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* Right Column: Curriculum Modules */}
              <div className="space-y-3">
                <div className="rounded-3xl border border-white/10 bg-[#0D1D27] p-4">
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-slate-400">
                    {lang === 'ar' ? 'محتوى الكورس' : 'Course Curriculum'}
                  </h3>
                  <div className="mt-3 space-y-2">
                    {selectedCourse.modules.map((mod, idx) => (
                      <button
                        key={mod.id}
                        type="button"
                        onClick={() => setActiveModuleIdx(idx)}
                        className={`flex w-full items-center justify-between rounded-2xl border p-3 text-start text-xs transition ${
                          activeModuleIdx === idx
                            ? 'border-[#00A79E] bg-[#008080]/20 text-white'
                            : 'border-white/10 bg-black/25 text-slate-300 hover:bg-white/5'
                        }`}
                      >
                        <div className="min-w-0 pe-2">
                          <p className="font-bold leading-snug">{mod.title[lang]}</p>
                          <p className="mt-0.5 font-mono text-[10px] text-slate-400">{mod.duration}</p>
                        </div>
                        <CheckCircle2
                          className={`h-4 w-4 shrink-0 ${
                            activeModuleIdx === idx ? 'text-[#00A79E]' : 'text-slate-600'
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* SUB-TAB 3: DOCTOR INSTRUCTOR STUDIO */}
          {activeTab === 'studio' && (
            <div className="grid gap-5 lg:grid-cols-2">
              <form
                onSubmit={handlePublishNewCourse}
                className="space-y-3.5 rounded-3xl border border-white/10 bg-[#0D1D27] p-5"
              >
                <div className="flex items-center gap-2">
                  <Sparkles className="h-5 w-5 text-[#E8C97A]" />
                  <h2 className="text-base font-extrabold">
                    {lang === 'ar' ? 'أطلق كورسك الطبي على منصة GEVU' : 'Publish a New Course on GEVU Academy'}
                  </h2>
                </div>
                <p className="text-xs text-slate-400">
                  {lang === 'ar'
                    ? 'أي استشاري معتمد في جينيسيس يقدر يرفع محاضراته ويحصل على ٧٠٪ من مبيعات الكورس بالجنيه المصري عبر Paymob.'
                    : 'Verified GPN consultants publish CME workshops in EGP and earn 70% net revenue share via Paymob.'}
                </p>

                <div>
                  <label className="text-[11px] font-bold text-slate-300">
                    {lang === 'ar' ? 'عنوان الكورس أو الورشة الطبية' : 'Course / Surgical Workshop Title'}
                  </label>
                  <input
                    type="text"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder={
                      lang === 'ar'
                        ? 'مثال: بروتوكول علاج القدم السكري بالليزر للممارسين'
                        : 'e.g., Minimally Invasive Varicose Vein Duplex & Laser Workshop'
                    }
                    className="mt-1 w-full rounded-xl border border-white/15 bg-black/30 px-3.5 py-2.5 text-xs text-white outline-none"
                  />
                </div>

                <div className="grid grid-cols-3 gap-2.5">
                  <div>
                    <label className="text-[10.5px] font-bold text-slate-400">
                      {lang === 'ar' ? 'التخصص' : 'Specialty'}
                    </label>
                    <select
                      value={newCategory}
                      onChange={(e) => setNewCategory(e.target.value as GevuCourse['category'])}
                      className="mt-1 w-full rounded-xl border border-white/15 bg-[#09151D] px-2.5 py-2 text-xs text-white"
                    >
                      <option value="dental">Dental</option>
                      <option value="vascular">Vascular</option>
                      <option value="obgyn">OB/GYN</option>
                      <option value="gahar">GAHAR</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-[10.5px] font-bold text-slate-400">
                      {lang === 'ar' ? 'السعر (EGP)' : 'Tuition (EGP)'}
                    </label>
                    <input
                      type="number"
                      min={500}
                      step={100}
                      value={newPrice}
                      onChange={(e) => setNewPrice(Number(e.target.value) || 1500)}
                      className="mt-1 w-full rounded-xl border border-white/15 bg-black/30 px-3 py-2 font-mono text-xs text-white"
                    />
                  </div>
                  <div>
                    <label className="text-[10.5px] font-bold text-slate-400">
                      {lang === 'ar' ? 'ساعات CME' : 'CME Hours'}
                    </label>
                    <input
                      type="number"
                      min={2}
                      max={40}
                      value={newCme}
                      onChange={(e) => setNewCme(Number(e.target.value) || 8)}
                      className="mt-1 w-full rounded-xl border border-white/15 bg-black/30 px-3 py-2 font-mono text-xs text-white"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#C5A059] to-[#E8C97A] py-3 text-xs font-extrabold text-[#081117] shadow-lg"
                >
                  <PlusCircle className="h-4 w-4" />
                  <span>{lang === 'ar' ? 'انشر الكورس لايف في كتالوج GEVU' : 'Publish Course Live to GEVU Catalog'}</span>
                </button>

                {publishedToast && (
                  <p className="rounded-xl bg-emerald-500/20 p-2.5 text-center text-xs font-extrabold text-emerald-300">
                    {lang === 'ar' ? 'تم نشر الكورس بنجاح في كتالوج GEVU' : 'Course published live into GEVU Catalog'}
                  </p>
                )}
              </form>

              {/* Live 70/30 Instructor Revenue Calculator */}
              <div className="flex flex-col justify-between rounded-3xl border border-[#C5A059]/30 bg-gradient-to-br from-[#10232D] to-[#09151D] p-5">
                <div>
                  <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-[#E8C97A]">
                    {lang === 'ar' ? 'حاسبة أرباح المحاضر (مثال ٥٠ طبيب مشترك)' : '70/30 INSTRUCTOR ROYALTY SIMULATOR (50 ENROLLMENTS)'}
                  </span>
                  <h3 className="mt-1 text-lg font-extrabold">
                    {lang === 'ar' ? 'نموذج إيرادات شفاف بالجنيه المصري' : 'Transparent EGP Teaching Economics'}
                  </h3>

                  <div className="mt-4 space-y-2.5 rounded-2xl bg-black/30 p-4 font-mono text-xs">
                    <div className="flex justify-between">
                      <span className="text-slate-400">50 Doctors × {newPrice.toLocaleString()} EGP:</span>
                      <span className="font-bold text-white">{(newPrice * 50).toLocaleString()} EGP</span>
                    </div>
                    <div className="flex justify-between text-emerald-400">
                      <span>Doctor Net Share ({instructorSharePct}%):</span>
                      <span className="font-extrabold">
                        +{Math.round(newPrice * 50 * (instructorSharePct / 100)).toLocaleString()} EGP
                      </span>
                    </div>
                    <div className="flex justify-between text-[#F28C28]">
                      <span>Genesis GEVU Platform ({platformSharePct}%):</span>
                      <span className="font-extrabold">
                        +{Math.round(newPrice * 50 * (platformSharePct / 100)).toLocaleString()} EGP
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-4 rounded-2xl border border-emerald-500/25 bg-emerald-500/10 p-3.5 text-xs text-emerald-200">
                  <p className="font-extrabold">
                    {lang === 'ar' ? 'ميزة حصرية لـ GEVU + تطبيقات جينيسيس:' : 'Unified Ecosystem Flywheel:'}
                  </p>
                  <p className="mt-1 text-[11px] opacity-90">
                    {lang === 'ar'
                      ? 'كل دكتور بيحاضر على GEVU بياخد شارة "محاضر معتمد" تلقائياً على بروفايله في تطبيق المرضى لزيادة الثقة والحجوزات.'
                      : 'Every GEVU faculty member earns an automatic "GEVU Faculty" trust badge inside the Genesis Patient App, multiplying clinic bookings.'}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* SUB-TAB 4: PUBLIC SEO MEDICAL KNOWLEDGE & SYNDICATED Q&A FUNNEL */}
          {activeTab === 'knowledge' && (
            <div>
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-emerald-500/25 bg-emerald-500/10 p-4 text-xs">
                <div>
                  <p className="flex items-center gap-1.5 font-extrabold text-emerald-300">
                    <ShieldCheck className="h-4 w-4" />
                    {lang === 'ar'
                      ? 'مكتبة جينيسيس الطبية وإجابات الاستشاريين'
                      : 'Verified Medical Library & Specialist Guidance'}
                  </p>
                  <p className="mt-1 text-[11px] text-slate-300">
                    {lang === 'ar'
                      ? 'اقرأ إجابات أطباء جينيسيس المعتمدين واحجز عيادتك مباشرة بضغطة واحدة.'
                      : 'Read verified answers from Genesis consultants and book an in-clinic or video consultation in one click.'}
                  </p>
                </div>
                <span className="rounded-xl bg-black/30 px-3 py-1.5 font-mono text-[10px] font-bold text-[#E8C97A]">
                  {lang === 'ar' ? 'مراجع من أطباء جينيسيس' : 'Reviewed by GPN Faculty'}
                </span>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                {threads
                  .filter((t) => t.answers.length > 0 && t.syndicatedToGevuSeo !== false)
                  .map((thread) => {
                    const topAns = thread.answers[0];
                    const doc = SPECIALISTS.find((d) => d.id === topAns.doctorId) || SPECIALISTS[0];
                    return (
                      <div
                        key={thread.id}
                        className="flex flex-col justify-between rounded-3xl border border-white/10 bg-[#0D1D27] p-4"
                      >
                        <div>
                          <span className="font-mono text-[10px] font-bold uppercase text-[#00A79E]">
                            gevu.genesisegypt.com/qa/{thread.id}
                          </span>
                          <h3 className="mt-1.5 text-sm font-extrabold leading-snug">
                            {thread.questionTitle[lang]}
                          </h3>
                          <p className="mt-2 text-xs leading-relaxed text-slate-300">
                            {topAns.text[lang]}
                          </p>
                        </div>

                        <div className="mt-4 flex items-center justify-between gap-2 border-t border-white/10 pt-3">
                          <div className="flex items-center gap-2">
                            <img
                              src={topAns.doctorAvatar}
                              alt={topAns.doctorName[lang]}
                              className="h-9 w-9 rounded-full object-cover ring-2 ring-emerald-400/50"
                            />
                            <div>
                              <p className="flex items-center gap-1 text-xs font-extrabold">
                                <span>{topAns.doctorName[lang]}</span>
                                <BadgeCheck className="h-3.5 w-3.5 text-emerald-400" />
                              </p>
                              <p className="text-[10px] text-slate-400">{topAns.facilityName[lang]}</p>
                            </div>
                          </div>

                          <button
                            type="button"
                            onClick={() => onBookDoctorFromGevu(doc)}
                            className="flex shrink-0 items-center gap-1 rounded-xl bg-[#F28C28] px-3 py-2 text-[11px] font-extrabold text-white shadow"
                          >
                            <CalendarCheck className="h-3.5 w-3.5" />
                            <span>{lang === 'ar' ? 'احجز العيادة' : 'Book on Genesis'}</span>
                            <ArrowUpRight className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
