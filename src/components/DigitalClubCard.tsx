import React, { useEffect, useState } from 'react';
import { Crown, Nfc, QrCode, RotateCw, ShieldCheck, Sparkles, User, Users } from 'lucide-react';
import { ClubTier, Lang } from '../types';

interface DigitalClubCardProps {
  tier: ClubTier;
  lang: Lang;
  savingsEgp: number;
  healthPoints: number;
  onUpgradePrompt: () => void;
  onCelebrate: (msg: string) => void;
}

export const DigitalClubCard: React.FC<DigitalClubCardProps> = ({
  tier,
  lang,
  savingsEgp,
  healthPoints,
  onUpgradePrompt,
  onCelebrate,
}) => {
  const [flipped, setFlipped] = useState(false);
  const [tilt, setTilt] = useState({ x: 0, y: 0, glareX: 50, glareY: 50 });
  const [tokenCode, setTokenCode] = useState('8841-GPN');

  useEffect(() => {
    const id = setInterval(() => {
      const rand = Math.floor(1000 + Math.random() * 9000);
      setTokenCode(`${rand}-GPN`);
    }, 8000);
    return () => clearInterval(id);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      x: (0.5 - py) * 12,
      y: (px - 0.5) * 14,
      glareX: px * 100,
      glareY: py * 100,
    });
  };

  const resetTilt = () => setTilt({ x: 0, y: 0, glareX: 50, glareY: 50 });

  const isVip = tier === 'vip';

  const cardBg = isVip
    ? 'bg-gradient-to-br from-[#0B141A] via-[#132632] to-[#081016] border-[#C5A059]/60 text-[#F8EFE0]'
    : 'bg-gradient-to-br from-[#0A5C66] via-[#007D7D] to-[#08454D] border-teal-300/40 text-white';

  const tierTitle = isVip
    ? lang === 'ar'
      ? 'عضوية VIP النخبة • جرين كارد بلس'
      : 'VIP ELITE • GREEN CARD PLUS'
    : lang === 'ar'
    ? 'حساب جينيسيس العادي'
    : 'STANDARD PATIENT PASS';

  const handleFlip = () => {
    setFlipped((prev) => !prev);
    onCelebrate(
      lang === 'ar'
        ? isVip
          ? 'كارت VIP السريع جاهز للاستخدام'
          : 'كارت الدخول السريع للعيادة جاهز'
        : isVip
        ? 'Fast-Track VIP Pass Ready'
        : 'Patient Check-In QR Pass Ready'
    );
  };

  return (
    <div className="perspective-1000 w-full select-none">
      <div
        onClick={handleFlip}
        onMouseMove={handleMouseMove}
        onMouseLeave={resetTilt}
        style={{
          transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y + (flipped ? 180 : 0)}deg)`,
          transition: 'transform 520ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        className="preserve-3d relative h-[196px] w-full cursor-pointer"
      >
        <div
          className={`backface-hidden absolute inset-0 overflow-hidden rounded-[22px] border p-4 shadow-2xl ${cardBg}`}
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-35 transition-opacity"
            style={{
              background: `radial-gradient(circle at ${tilt.glareX}% ${tilt.glareY}%, ${
                isVip ? 'rgba(232,201,122,0.45)' : 'rgba(255,255,255,0.35)'
              } 0%, transparent 60%)`,
            }}
          />

          {isVip && (
            <div className="animate-gold-shimmer pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-[#E8C97A]/15 to-transparent" />
          )}

          <div className="pointer-events-none absolute -bottom-8 -right-8 h-36 w-36 rounded-full border-[14px] border-current opacity-[0.07]" />

          <div className="relative z-10 flex h-full flex-col justify-between">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2.5">
                <div
                  className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                    isVip
                      ? 'bg-gradient-to-br from-[#E8C97A] to-[#B68938] text-[#081117] shadow-lg shadow-[#C5A059]/30'
                      : 'bg-white/15 text-white backdrop-blur-md'
                  }`}
                >
                  {isVip ? <Crown className="h-5 w-5" /> : <User className="h-5 w-5" />}
                </div>
                <div>
                  <span className="text-[10px] font-extrabold tracking-[0.16em] uppercase opacity-90">
                    {tierTitle}
                  </span>
                  <p className="mt-0.5 text-sm font-bold tracking-tight">
                    {isVip
                      ? lang === 'ar'
                        ? 'أحمد المنصور • باقة العائلة (٤ أفراد)'
                        : 'Ahmed Al-Mansour • Family (4)'
                      : lang === 'ar'
                      ? 'أحمد المنصور • حساب عادي'
                      : 'Ahmed Al-Mansour • Standard'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1 rounded-full bg-black/25 px-2 py-1 text-[10px] font-semibold backdrop-blur-md">
                <Nfc className="h-3 w-3 text-[#F28C28]" />
                <span>{lang === 'ar' ? 'لف الكارت' : 'Flip'}</span>
                <RotateCw className="h-2.5 w-2.5 opacity-70" />
              </div>
            </div>

            {isVip ? (
              <div className="grid grid-cols-2 gap-2.5 rounded-2xl border border-white/10 bg-black/20 p-2.5 backdrop-blur-md">
                <div>
                  <p className="text-[10px] font-medium opacity-75">
                    {lang === 'ar' ? 'اللي وفّرته لحد دلوقتي' : 'Member Savings Unlocked'}
                  </p>
                  <p className="font-mono text-base font-extrabold text-[#E8C97A]">
                    {savingsEgp.toLocaleString()} {lang === 'ar' ? 'ج.م' : 'EGP'}
                  </p>
                </div>
                <div className="border-s border-white/10 ps-2.5">
                  <p className="text-[10px] font-medium opacity-75">
                    {lang === 'ar' ? 'رصيد نقاطك' : 'Vitality XP'}
                  </p>
                  <div className="flex items-center gap-1">
                    <Sparkles className="h-3.5 w-3.5 text-[#F28C28]" />
                    <span className="font-mono text-base font-extrabold">{healthPoints.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            ) : (
              <div
                onClick={(e) => {
                  e.stopPropagation();
                  onUpgradePrompt();
                }}
                className="flex items-center justify-between rounded-2xl border border-white/20 bg-black/20 p-2.5 backdrop-blur-md hover:bg-black/30"
              >
                <div>
                  <p className="text-[10px] font-bold text-[#FFD8A8]">
                    {lang === 'ar' ? 'رقّي حسابك لـ VIP واستمتع بخصم لحد ٤٠٪' : 'UNLOCK VIP CONCIERGE & 40% OFF'}
                  </p>
                  <p className="text-[11px] font-semibold opacity-90">
                    {lang === 'ar' ? 'دخول من غير انتظار + كروت للعيلة كلها' : 'Zero-wait check-in & family passes'}
                  </p>
                </div>
                <span className="rounded-xl bg-[#F28C28] px-2.5 py-1 text-[10px] font-extrabold text-white shadow">
                  {lang === 'ar' ? 'رقّي باقتك' : 'Upgrade'}
                </span>
              </div>
            )}

            <div className="flex items-center justify-between text-[10px] font-medium opacity-85">
              <div className="flex items-center gap-1.5">
                {isVip ? (
                  <Users className="h-3.5 w-3.5 text-[#F28C28]" />
                ) : (
                  <ShieldCheck className="h-3.5 w-3.5 text-[#F28C28]" />
                )}
                <span>{lang === 'ar' ? 'شغال في أكتر من ٤,٨٧٢ مكان طبي' : 'Valid at 4,872+ GPN Facilities'}</span>
              </div>
              <span className="font-mono tracking-wider opacity-90">
                {isVip ? 'ID • GEN-VIP-9042' : 'ID • GEN-STD-2190'}
              </span>
            </div>
          </div>
        </div>

        <div
          className={`backface-hidden rotate-y-180 absolute inset-0 overflow-hidden rounded-[22px] border p-4 shadow-2xl ${cardBg}`}
        >
          <div className="relative z-10 flex h-full items-center justify-between gap-3">
            <div className="flex flex-col items-center justify-center rounded-2xl bg-white p-2.5 text-[#081117] shadow-inner">
              <QrCode className="h-24 w-24 stroke-[1.6]" />
              <span className="mt-1 font-mono text-[9px] font-bold tracking-widest text-[#0A5C66]">
                {tokenCode}
              </span>
            </div>

            <div className="flex flex-1 flex-col justify-between py-1">
              <div>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#F28C28]/20 px-2 py-0.5 text-[10px] font-bold text-[#FFB876]">
                  <span className="h-1.5 w-1.5 animate-ping rounded-full bg-[#F28C28]" />
                  {isVip
                    ? lang === 'ar'
                      ? 'دخول VIP سريع'
                      : 'VIP FAST-TRACK'
                    : lang === 'ar'
                    ? 'تسجيل دخول رقمي'
                    : 'DIGITAL CHECK-IN'}
                </span>
                <h4 className="mt-1.5 text-sm font-bold leading-snug">
                  {lang === 'ar' ? 'ورّي الكود ده للاستقبال في العيادة' : 'Scan at HMC / GPN Desk'}
                </h4>
                <p className="mt-1 text-[11px] leading-relaxed opacity-80">
                  {isVip
                    ? lang === 'ar'
                      ? 'بتعدي من غير طابور والخصم بيتحسب أوتوماتيك.'
                      : 'Zero-wait priority escort + automatic 35–40% VIP savings.'
                    : lang === 'ar'
                    ? 'بيفتح ملفك وحجوزاتك على طول عند الاستقبال.'
                    : 'Instant patient check-in linked to your active Genesis appointments.'}
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-white/15 pt-2 text-[10px]">
                <span className="opacity-75">{lang === 'ar' ? 'الفرع: مجمع هنا الطبي (الشروق)' : 'Hub: HMC Al Shorouk'}</span>
                <span className="font-semibold text-[#E8C97A]">{lang === 'ar' ? 'ارجع ↻' : 'Tap to flip ↻'}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
