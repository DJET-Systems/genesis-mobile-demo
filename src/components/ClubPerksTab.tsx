import React, { useState } from 'react';
import { Check, CreditCard, Crown, ShieldCheck, User, Users } from 'lucide-react';
import { CLUB_TIERS } from '../data/mockData';
import { ClubTier, Lang, MemberScope } from '../types';

interface ClubPerksTabProps {
  lang: Lang;
  currentTier: ClubTier;
  onUpgradeTier: (tier: ClubTier, scope: MemberScope) => void;
}

export const ClubPerksTab: React.FC<ClubPerksTabProps> = ({ lang, currentTier, onUpgradeTier }) => {
  const [selectedTier, setSelectedTier] = useState<ClubTier>('vip');
  const [scope, setScope] = useState<MemberScope>('family');
  const [monthlyVisits, setMonthlyVisits] = useState(3);
  const [checkoutOpen, setCheckoutOpen] = useState(false);

  const isVipView = currentTier === 'vip' || selectedTier === 'vip';
  const spec = CLUB_TIERS[selectedTier];
  const annualPrice = scope === 'family' ? spec.familyAnnualEgp : spec.annualEgp;
  const estAnnualSavings =
    selectedTier === 'standard'
      ? 0
      : Math.round(monthlyVisits * 12 * 950 * (scope === 'family' ? 1.8 : 1));

  const cardSurface =
    currentTier === 'vip'
      ? 'bg-[#0F1E27]/95 border-[#C5A059]/30 text-white'
      : 'bg-white border-teal-900/10 text-slate-900 shadow-sm';
  const mutedText = currentTier === 'vip' ? 'text-slate-400' : 'text-slate-500';

  return (
    <div className="space-y-4 pb-6">
      <div className={`grid grid-cols-3 gap-1.5 rounded-2xl border p-1 ${cardSurface}`}>
        {(
          [
            { id: 'individual', en: 'Individual', ar: 'فرد واحد' },
            { id: 'family', en: 'Family (5)', ar: 'عائلة (٥ أفراد)' },
            { id: 'corporate', en: 'Corporate', ar: 'شركات' },
          ] as const
        ).map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setScope(item.id)}
            className={`rounded-xl py-2 text-[11px] font-bold transition ${
              scope === item.id ? 'bg-[#0A5C66] text-white shadow' : 'opacity-70 hover:opacity-100'
            }`}
          >
            {item[lang]}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 gap-2.5">
        {(['standard', 'vip'] as ClubTier[]).map((t) => {
          const active = selectedTier === t;
          const isCurrent = currentTier === t;
          const tierObj = CLUB_TIERS[t];
          return (
            <button
              key={t}
              type="button"
              onClick={() => setSelectedTier(t)}
              className={`relative rounded-2xl border p-3 text-center transition-all active:scale-95 ${
                active
                  ? t === 'vip'
                    ? 'border-[#E8C97A] bg-gradient-to-b from-[#172833] to-[#0A1319] text-[#E8C97A] shadow-lg shadow-[#C5A059]/20'
                    : 'border-[#008080] bg-[#0A5C66] text-white shadow-lg'
                  : cardSurface
              }`}
            >
              {isCurrent && (
                <span className="absolute -top-2 left-1/2 -translate-x-1/2 rounded-full bg-[#F28C28] px-2 py-0.5 text-[8px] font-extrabold text-white">
                  {lang === 'ar' ? 'باقتك دلوقتي' : 'ACTIVE'}
                </span>
              )}
              <div className="mt-1 flex justify-center">
                {t === 'vip' ? (
                  <Crown className="h-5 w-5 text-[#E8C97A]" />
                ) : (
                  <User className="h-5 w-5 text-[#00A79E]" />
                )}
              </div>
              <p className="mt-1 text-xs font-extrabold uppercase">
                {t === 'vip'
                  ? lang === 'ar'
                    ? 'VIP النخبة'
                    : 'VIP Elite'
                  : lang === 'ar'
                  ? 'الحساب العادي'
                  : 'Standard'}
              </p>
              <p className="mt-0.5 font-mono text-[10px] opacity-85">
                {t === 'standard'
                  ? lang === 'ar'
                    ? 'ببلاش'
                    : 'Free'
                  : `${(scope === 'family' ? tierObj.familyAnnualEgp : tierObj.annualEgp).toLocaleString()} EGP`}
              </p>
            </button>
          );
        })}
      </div>

      <div
        className={`rounded-2xl border p-4 ${
          isVipView
            ? 'border-[#C5A059]/40 bg-gradient-to-br from-[#0B171F] to-[#132934] text-white'
            : cardSurface
        }`}
      >
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#F28C28]">
              {spec.badge[lang]}
            </span>
            <h3 className="text-sm font-extrabold">{spec.name[lang]}</h3>
          </div>
          <div className="text-end">
            <p className="font-mono text-base font-extrabold text-[#E8C97A]">
              {annualPrice === 0
                ? lang === 'ar'
                  ? '٠ ج.م'
                  : '0 EGP'
                : `${annualPrice.toLocaleString()} ${lang === 'ar' ? 'ج.م/السنة' : 'EGP/yr'}`}
            </p>
          </div>
        </div>

        {selectedTier === 'vip' && (
          <div className="mt-4 rounded-2xl bg-black/20 p-3">
            <div className="flex items-center justify-between text-[11px]">
              <span className="opacity-80">
                {lang === 'ar' ? 'بتروح عيادات أو معامل كام مرة في الشهر؟' : 'Monthly clinic / lab visits:'}
              </span>
              <span className="font-mono font-extrabold text-[#F28C28]">{monthlyVisits}x</span>
            </div>
            <input
              type="range"
              min={1}
              max={8}
              value={monthlyVisits}
              onChange={(e) => setMonthlyVisits(Number(e.target.value))}
              className="mt-2 w-full accent-[#F28C28]"
            />
            <div className="mt-2 flex items-center justify-between border-t border-white/10 pt-2">
              <span className="text-[11px] opacity-80">
                {lang === 'ar' ? 'هتوفّر في السنة حوالي:' : 'Est. Annual Value Saved:'}
              </span>
              <span className="font-mono text-sm font-extrabold text-emerald-400">
                +{estAnnualSavings.toLocaleString()} {lang === 'ar' ? 'ج.م' : 'EGP'}
              </span>
            </div>
          </div>
        )}

        <div className="mt-3.5 space-y-2">
          {spec.perks.map((perk, idx) => (
            <div key={idx} className="flex items-start gap-2 text-xs">
              <div className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-400">
                <Check className="h-2.5 w-2.5" />
              </div>
              <span className="leading-snug opacity-90">{perk[lang]}</span>
            </div>
          ))}
        </div>

        {scope === 'family' && selectedTier === 'vip' && (
          <div className="mt-3.5 flex items-center justify-between rounded-xl border border-current/10 bg-current/[0.04] px-3 py-2">
            <div className="flex items-center gap-2 text-[11px]">
              <Users className="h-4 w-4 text-[#008080]" />
              <span>{lang === 'ar' ? 'بتغطي لحد ٥ أفراد من عيلتك' : 'Covers up to 5 family passes'}</span>
            </div>
            <div className="flex -space-x-2">
              {['./assets/avatars/fam_1.jpg', './assets/avatars/fam_2.jpg', './assets/avatars/fam_3.jpg'].map(
                (src, i) => (
                  <img
                    key={i}
                    src={src}
                    alt=""
                    className="h-6 w-6 rounded-full border border-white/60 object-cover"
                  />
                )
              )}
              <span className="flex h-6 w-6 items-center justify-center rounded-full border border-white/30 bg-[#0A5C66] text-[9px] font-bold text-white">
                +2
              </span>
            </div>
          </div>
        )}

        <p className={`mt-3 text-[10px] leading-relaxed ${mutedText}`}>
          {lang === 'ar'
            ? 'ملحوظة: باقة Genesis VIP بتديك خصومات ومزايا رعاية حصرية في الشبكة، ومش بوليصة تأمين طبي.'
            : 'Product disclosure: Genesis VIP is a care-navigation & privileged provider network membership, not health insurance.'}
        </p>

        <button
          type="button"
          onClick={() => {
            if (currentTier === selectedTier) return;
            if (selectedTier === 'standard') {
              onUpgradeTier('standard', scope);
            } else {
              setCheckoutOpen(true);
            }
          }}
          className="mt-3.5 flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#F28C28] to-[#D97411] py-3 text-xs font-extrabold text-white shadow-lg shadow-[#F28C28]/25 transition active:scale-95"
        >
          <CreditCard className="h-4 w-4" />
          <span>
            {currentTier === selectedTier
              ? lang === 'ar'
                ? 'باقتك شغالة دلوقتي'
                : 'Current Active Account'
              : selectedTier === 'vip'
              ? lang === 'ar'
                ? 'اشترك في VIP دلوقتي عبر Paymob'
                : 'Activate VIP via Paymob / Apple Pay'
              : lang === 'ar'
              ? 'رجّعني للحساب العادي'
              : 'Switch to Standard Account'}
          </span>
        </button>
      </div>

      {checkoutOpen && (
        <div className="absolute inset-0 z-40 flex items-end bg-black/70 backdrop-blur-sm">
          <div
            className={`w-full rounded-t-[30px] border-t p-5 shadow-2xl ${
              currentTier === 'vip' ? 'border-[#C5A059]/40 bg-[#0B161E] text-white' : 'bg-white text-slate-900'
            }`}
          >
            <div className="flex items-center gap-2 text-xs font-extrabold text-[#008080]">
              <ShieldCheck className="h-4 w-4" />
              <span>{lang === 'ar' ? 'الدفع الآمن عن طريق Paymob' : 'PAYMOB SECURE HOSTED CHECKOUT'}</span>
            </div>
            <h4 className="mt-2 text-sm font-extrabold">
              {spec.name[lang]} ({scope.toUpperCase()})
            </h4>
            <p className="mt-1 font-mono text-lg font-extrabold text-[#F28C28]">
              {annualPrice.toLocaleString()} {lang === 'ar' ? 'ج.م' : 'EGP'}
            </p>
            <p className={`mt-2 text-[11px] ${mutedText}`}>
              {lang === 'ar'
                ? 'أول ما تدفع كارت الـ VIP هيشتغل ع طول وتاخد خصوماتك في كل الفروع.'
                : 'Instant activation of your 3D Digital VIP Pass & HMC Al Shorouk fast-track QR.'}
            </p>

            <div className="mt-4 flex gap-2">
              <button
                type="button"
                onClick={() => setCheckoutOpen(false)}
                className="flex-1 rounded-2xl border border-current/15 py-2.5 text-xs font-bold"
              >
                {lang === 'ar' ? 'مش دلوقتي' : 'Cancel'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setCheckoutOpen(false);
                  onUpgradeTier('vip', scope);
                }}
                className="flex-1 rounded-2xl bg-gradient-to-r from-[#0A5C66] to-[#008080] py-2.5 text-xs font-extrabold text-white shadow-lg"
              >
                {lang === 'ar' ? 'ادفع وفعّل الباقة' : 'Pay & Activate VIP'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
