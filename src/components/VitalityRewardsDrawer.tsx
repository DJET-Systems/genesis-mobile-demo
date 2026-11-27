import React, { useState } from 'react';
import { Check, Flame, Gift, Sparkles, Trophy, X } from 'lucide-react';
import { ClubTier, DailyQuest, Lang } from '../types';

interface VitalityRewardsDrawerProps {
  open: boolean;
  lang: Lang;
  tier: ClubTier;
  xp: number;
  quests: DailyQuest[];
  onClose: () => void;
  onCompleteQuest: (questId: string) => void;
  onRedeemPerk: (cost: number, title: string) => void;
}

export const VitalityRewardsDrawer: React.FC<VitalityRewardsDrawerProps> = ({
  open,
  lang,
  tier,
  xp,
  quests,
  onClose,
  onCompleteQuest,
  onRedeemPerk,
}) => {
  const [boxOpened, setBoxOpened] = useState(false);
  if (!open) return null;

  const isVip = tier === 'vip';
  const level = Math.floor(xp / 500) + 1;
  const levelProgressPct = Math.min(100, Math.round(((xp % 500) / 500) * 100));

  const rewards = [
    {
      id: 'r1',
      cost: 800,
      title: { en: 'Free Home Lab Phlebotomy Visit', ar: 'زيارة سحب عينات من البيت ببلاش' },
      badge: 'AccuLab',
    },
    {
      id: 'r2',
      cost: 1500,
      title: { en: '1,000 EGP Genesis Dent Smile Voucher', ar: 'خصم ١,٠٠٠ ج.م في جينيسيس للأسنان' },
      badge: 'HMC VIP',
    },
    {
      id: 'r3',
      cost: 2200,
      title: { en: 'Complimentary Airport VIP Meet & Assist', ar: 'خدمة استقبال مطار القاهرة VIP ببلاش' },
      badge: 'Tourism',
    },
  ];

  return (
    <div className="absolute inset-0 z-40 flex items-end bg-black/70 backdrop-blur-sm">
      <div
        className={`max-h-[90%] w-full overflow-y-auto rounded-t-[30px] border-t p-4 shadow-2xl no-scrollbar ${
          isVip ? 'border-[#C5A059]/40 bg-[#0B161E] text-white' : 'border-slate-200 bg-white text-slate-900'
        }`}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#F28C28] to-[#C5A059] text-white shadow">
              <Trophy className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-sm font-extrabold">
                {lang === 'ar' ? `مستوى ${level} • بطل الصحة` : `Vitality Level ${level} • Platinum`}
              </h3>
              <p className="font-mono text-[10px] text-[#F28C28]">{xp.toLocaleString()} XP</p>
            </div>
          </div>
          <button type="button" onClick={onClose} className="rounded-full p-1 opacity-70 hover:opacity-100">
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-3 rounded-2xl border border-current/10 bg-current/[0.03] p-3">
          <div className="flex justify-between text-[10px] font-bold">
            <span>{lang === 'ar' ? 'باقي قد إيه على المستوى الجاي' : 'Next Tier Multiplier (1.5x)'}</span>
            <span className="font-mono">{levelProgressPct}%</span>
          </div>
          <div className="mt-1.5 h-2 w-full overflow-hidden rounded-full bg-current/10">
            <div
              style={{ width: `${levelProgressPct}%` }}
              className="h-full rounded-full bg-gradient-to-r from-[#008080] via-[#F28C28] to-[#E8C97A] transition-all duration-700"
            />
          </div>
        </div>

        <button
          type="button"
          onClick={() => {
            if (!boxOpened) {
              setBoxOpened(true);
              onCompleteQuest('q3');
            }
          }}
          className={`mt-3 flex w-full items-center justify-between rounded-2xl border p-3.5 text-start transition ${
            boxOpened
              ? 'border-emerald-500/40 bg-emerald-500/10'
              : 'border-[#C5A059] bg-gradient-to-r from-[#C5A059]/20 to-[#F28C28]/20'
          }`}
        >
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#C5A059] text-[#081117] shadow-lg">
              <Gift className="h-5 w-5" />
            </div>
            <div>
              <p className="text-xs font-extrabold">
                {boxOpened
                  ? lang === 'ar'
                    ? 'فتحت هدية النهارده! (+٣٥٠ نقطة + خصم تحاليل)'
                    : 'Daily Chest Opened! (+350 XP + Lab Perk)'
                  : lang === 'ar'
                  ? 'دوس افتح هدية النهارده!'
                  : 'Tap to Open Daily Mystery Chest'}
              </p>
              <p className="inline-flex items-center gap-1 text-[10px] opacity-75">
                <Flame className="h-3 w-3 text-[#F28C28]" />
                <span>{lang === 'ar' ? 'مواظب ٧ أيام ورا بعض' : '7-Day Care Streak Bonus Active'}</span>
              </p>
            </div>
          </div>
          <Sparkles className="h-4 w-4 text-[#F28C28]" />
        </button>

        <h4 className="mt-4 text-[10px] font-extrabold uppercase tracking-wider opacity-70">
          {lang === 'ar' ? 'مهام يومية تكسبك نقط' : 'Daily Health Quests'}
        </h4>
        <div className="mt-2 space-y-2">
          {quests.map((q) => (
            <button
              key={q.id}
              type="button"
              disabled={q.completed}
              onClick={() => onCompleteQuest(q.id)}
              className="flex w-full items-center justify-between rounded-xl border border-current/10 bg-current/[0.03] px-3 py-2.5 text-start"
            >
              <span className={`text-[11px] font-semibold ${q.completed ? 'line-through opacity-55' : ''}`}>
                {q.title[lang]}
              </span>
              {q.completed ? (
                <span className="flex items-center gap-1 text-[10px] font-bold text-emerald-500">
                  <Check className="h-3.5 w-3.5" /> {lang === 'ar' ? 'خلصت' : 'Done'}
                </span>
              ) : (
                <span className="rounded-lg bg-[#F28C28]/20 px-2 py-0.5 font-mono text-[10px] font-extrabold text-[#F28C28]">
                  +{q.xpReward} XP
                </span>
              )}
            </button>
          ))}
        </div>

        <h4 className="mt-4 text-[10px] font-extrabold uppercase tracking-wider opacity-70">
          {lang === 'ar' ? 'بدّل نقطك بخدمات وخصومات حقيقية' : 'Redeem Real Genesis Perks'}
        </h4>
        <div className="mt-2 space-y-2 pb-2">
          {rewards.map((r) => {
            const canRedeem = xp >= r.cost;
            return (
              <div
                key={r.id}
                className="flex items-center justify-between rounded-xl border border-current/10 p-2.5"
              >
                <div>
                  <span className="rounded bg-[#008080]/15 px-1.5 py-0.5 text-[9px] font-bold text-[#008080]">
                    {r.badge}
                  </span>
                  <p className="mt-1 text-[11px] font-bold">{r.title[lang]}</p>
                </div>
                <button
                  type="button"
                  disabled={!canRedeem}
                  onClick={() => onRedeemPerk(r.cost, r.title[lang])}
                  className={`rounded-xl px-3 py-1.5 font-mono text-[10px] font-extrabold ${
                    canRedeem
                      ? 'bg-gradient-to-r from-[#C5A059] to-[#E8C97A] text-[#081117]'
                      : 'bg-current/10 opacity-45'
                  }`}
                >
                  {r.cost} XP
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
