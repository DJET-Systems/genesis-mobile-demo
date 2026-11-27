import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  MapPin,
  Minus,
  Phone,
  Plus,
  ScanLine,
  ShoppingBag,
  Sparkles,
  Truck,
} from 'lucide-react';
import { GPN_FACILITIES, PHARMACY_CATALOG } from '../data/mockData';
import { ClubTier, ContactTarget, GpnFacility, Lang, PharmacyOrder } from '../types';

interface PharmacyLabsViewProps {
  lang: Lang;
  tier: ClubTier;
  facilities?: GpnFacility[];
  rxPreloaded?: boolean;
  activeOrder: PharmacyOrder | null;
  onBack: () => void;
  onPlaceOrder: (order: PharmacyOrder) => void;
  onAdvanceOrderStep: () => void;
  onOpenContact: (target: ContactTarget) => void;
  onCelebrate: (msg: string, xp?: number, savedEgp?: number) => void;
}

export const PharmacyLabsView: React.FC<PharmacyLabsViewProps> = ({
  lang,
  tier,
  facilities = GPN_FACILITIES,
  rxPreloaded = false,
  activeOrder,
  onBack,
  onPlaceOrder,
  onAdvanceOrderStep,
  onOpenContact,
  onCelebrate,
}) => {
  const [cart, setCart] = useState<Record<string, number>>(
    rxPreloaded ? { 'med-aug': 1, 'med-pan': 1 } : { 'med-aug': 1 }
  );
  const [scanning, setScanning] = useState(false);
  const [scanDone, setScanDone] = useState(rxPreloaded);
  const [deliveryAddress, setDeliveryAddress] = useState('Al Shorouk • 2nd District, Villa 14');
  const [payMethod, setPayMethod] = useState<'paymob' | 'cash' | 'vip_pass'>(
    tier === 'vip' ? 'vip_pass' : 'paymob'
  );

  useEffect(() => {
    if (rxPreloaded) {
      setCart({ 'med-aug': 1, 'med-pan': 1 });
      setScanDone(true);
    }
  }, [rxPreloaded]);

  const isVip = tier === 'vip';
  const cardSurface = isVip
    ? 'bg-[#0F1E27]/95 border-[#C5A059]/30 text-white'
    : 'bg-white border-teal-900/10 text-slate-900 shadow-sm';
  const mutedText = isVip ? 'text-slate-400' : 'text-slate-500';

  const runAiRxScan = () => {
    setScanning(true);
    setScanDone(false);
    setTimeout(() => {
      setScanning(false);
      setScanDone(true);
      setCart({ 'med-aug': 1, 'med-pan': 1, 'lab-vip': 1 });
      onCelebrate(
        lang === 'ar'
          ? 'قرينا الروشتة وضفنالك ٣ أصناف للسلة (+٢٠٠ نقطة)'
          : 'AI Rx Scanner Matched 3 Items (+200 XP)',
        200
      );
    }, 950);
  };

  const updateQty = (id: string, delta: number) => {
    setCart((prev) => ({ ...prev, [id]: Math.max(0, (prev[id] || 0) + delta) }));
  };

  const totals = PHARMACY_CATALOG.reduce(
    (acc, p) => {
      const qty = cart[p.id] || 0;
      const unit = isVip ? Math.round(p.priceEgp * (1 - p.vipDiscountPct / 100)) : p.priceEgp;
      acc.full += p.priceEgp * qty;
      acc.payable += unit * qty;
      return acc;
    },
    { full: 0, payable: 0 }
  );
  const totalSaved = totals.full - totals.payable;

  const handleCheckout = () => {
    const items = PHARMACY_CATALOG.filter((p) => (cart[p.id] || 0) > 0).map((p) => ({
      product: p,
      qty: cart[p.id] || 0,
    }));
    if (items.length === 0) return;

    onPlaceOrder({
      id: `GEN-RX-${Math.floor(1000 + Math.random() * 9000)}`,
      items,
      pharmacyName: facilities[0]?.name || GPN_FACILITIES[0].name,
      address: deliveryAddress,
      paymentMethod: payMethod,
      totalEgp: totals.payable,
      savedEgp: totalSaved,
      step: 2,
    });
  };

  return (
    <div className="space-y-3.5 pb-6">
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          className={`flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs font-bold ${cardSurface}`}
        >
          <ArrowLeft className="h-3.5 w-3.5 rtl:rotate-180" />
          <span>{lang === 'ar' ? 'رجوع' : 'Back'}</span>
        </button>
        <div className="text-end">
          <p className="text-xs font-extrabold">
            {lang === 'ar' ? 'الصيدلية ومعامل التحاليل' : 'GPN Pharmacy & Labs Hub'}
          </p>
          <p className={`text-[10px] ${mutedText}`}>
            {lang === 'ar' ? '١,٣٨١ صيدلية + ١,٢٦٩ معمل في الشبكة' : '1,381 Pharmacies • 1,269 Labs'}
          </p>
        </div>
      </div>

      {activeOrder && (
        <div className={`space-y-2.5 rounded-3xl border border-emerald-500/40 p-3.5 ${cardSurface}`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-xs font-extrabold text-emerald-500">
              <Truck className="h-4 w-4" />
              <span>
                {activeOrder.step === 3
                  ? lang === 'ar'
                    ? 'الأوردر وصلك بالسلامة'
                    : 'Order Delivered'
                  : lang === 'ar'
                  ? `طلبك في السكة (${activeOrder.id})`
                  : `Courier En Route (${activeOrder.id})`}
              </span>
            </div>
            <span className="font-mono text-[10px] font-bold text-[#F28C28]">
              {activeOrder.totalEgp} EGP
            </span>
          </div>

          <div className="grid grid-cols-3 gap-1 text-center text-[9px] font-bold">
            {[
              { s: 1, en: '1. Confirmed', ar: '١. متأكد' },
              { s: 2, en: '2. Rx Verified', ar: '٢. بيتجهز' },
              { s: 3, en: '3. Delivered', ar: '٣. وصلك' },
            ].map((st) => (
              <div
                key={st.s}
                className={`rounded-lg py-1 ${
                  activeOrder.step >= st.s ? 'bg-emerald-500/20 text-emerald-500' : 'bg-current/5 opacity-50'
                }`}
              >
                {st[lang]}
              </div>
            ))}
          </div>

          <p className={`text-[10px] ${mutedText}`}>
            {activeOrder.pharmacyName[lang]} → {activeOrder.address}
          </p>

          {activeOrder.step < 3 && (
            <button
              type="button"
              onClick={onAdvanceOrderStep}
              className="w-full rounded-xl border border-emerald-500/30 bg-emerald-500/10 py-1.5 text-[10px] font-extrabold text-emerald-400"
            >
              {lang === 'ar' ? 'تحديث حالة التوصيل ←' : 'Refresh Delivery Status →'}
            </button>
          )}
        </div>
      )}

      <div className="relative overflow-hidden rounded-3xl border border-[#008080]/40 bg-gradient-to-br from-[#0A5C66] to-[#081C24] p-4 text-white shadow-xl">
        <div className="flex items-center justify-between">
          <div>
            <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2 py-0.5 text-[9px] font-extrabold uppercase">
              <Sparkles className="h-2.5 w-2.5 text-[#F28C28]" />
              {lang === 'ar' ? 'قارئ الروشتات بالذكاء الاصطناعي' : 'AI RX & LAB SCANNER'}
            </span>
            <h3 className="mt-1.5 text-sm font-extrabold">
              {lang === 'ar' ? 'صوّر الروشتة وتوصلك في ٢٥ دقيقة' : 'Scan Paper Rx or Load Video e-Rx'}
            </h3>
          </div>
          <ScanLine className={`h-7 w-7 text-[#E8C97A] ${scanning ? 'animate-bounce' : ''}`} />
        </div>

        <button
          type="button"
          onClick={runAiRxScan}
          disabled={scanning}
          className="mt-3 flex w-full items-center justify-center gap-2 rounded-2xl bg-[#F28C28] py-2.5 text-xs font-extrabold text-white shadow-lg transition active:scale-95"
        >
          <ScanLine className="h-4 w-4" />
          <span>
            {scanning
              ? lang === 'ar'
                ? 'بنقرأ الروشتة وبنجهزلك الأدوية...'
                : 'Scanning Rx & Matching GPN Stock...'
              : scanDone
              ? lang === 'ar'
                ? 'جهزنالك الأدوية (صوّر روشتة تانية)'
                : 'Items Matched (Tap to Rescan)'
              : lang === 'ar'
              ? 'صوّر الروشتة دلوقتي (+٢٠٠ نقطة)'
              : 'Scan Prescription Photo (+200 XP)'}
          </span>
        </button>
      </div>

      <div className="no-scrollbar flex gap-2.5 overflow-x-auto pb-1">
        {facilities.map((fac) => (
          <div key={fac.id} className={`w-[220px] shrink-0 overflow-hidden rounded-2xl border ${cardSurface}`}>
            <div className="relative h-16 w-full">
              <img src={fac.photoUrl} alt={fac.name[lang]} className="h-full w-full object-cover" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent" />
              <span className="absolute bottom-1.5 left-2 rounded-md bg-emerald-500 px-1.5 py-0.5 text-[8px] font-extrabold text-white">
                {isVip ? `-${fac.vipDiscountPct}% VIP` : fac.area[lang]}
              </span>
            </div>
            <div className="p-2.5">
              <p className="truncate text-[11px] font-extrabold">{fac.name[lang]}</p>
              <p className={`mt-0.5 flex items-center gap-1 truncate text-[9px] ${mutedText}`}>
                <MapPin className="h-2.5 w-2.5 shrink-0 text-[#F28C28]" />
                <span>{fac.address[lang]}</span>
              </p>
              <button
                type="button"
                onClick={() =>
                  onOpenContact({
                    name: fac.name,
                    role: fac.area,
                    avatarUrl: fac.photoUrl,
                    phone: fac.hotline,
                    location: fac.address,
                    initialChannel: 'call',
                  })
                }
                className="mt-1.5 flex items-center gap-1 text-[10px] font-bold text-[#008080]"
              >
                <Phone className="h-3 w-3" />
                <span>{lang === 'ar' ? `كلمهم ع ${fac.hotline}` : `Hotline ${fac.hotline}`}</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-2">
        {PHARMACY_CATALOG.map((item) => {
          const qty = cart[item.id] || 0;
          const unitPrice = isVip ? Math.round(item.priceEgp * (1 - item.vipDiscountPct / 100)) : item.priceEgp;
          return (
            <div key={item.id} className={`flex items-center justify-between gap-2.5 rounded-2xl border p-2.5 ${cardSurface}`}>
              <div className="flex min-w-0 items-center gap-2.5">
                <img src={item.imageUrl} alt={item.name[lang]} className="h-11 w-11 shrink-0 rounded-xl object-cover" />
                <div className="min-w-0">
                  <p className="truncate text-[11px] font-extrabold">{item.name[lang]}</p>
                  <p className={`truncate text-[9px] ${mutedText}`}>{item.subtitle[lang]}</p>
                  <p className="mt-0.5 font-mono text-[10px] font-extrabold text-[#008080]">
                    {isVip && <span className="line-through opacity-50">{item.priceEgp}</span>} {unitPrice}{' '}
                    {lang === 'ar' ? 'ج.م' : 'EGP'}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => updateQty(item.id, -1)}
                  className="flex h-6 w-6 items-center justify-center rounded-lg border border-current/15"
                >
                  <Minus className="h-3 w-3" />
                </button>
                <span className="w-4 text-center font-mono text-xs font-bold">{qty}</span>
                <button
                  type="button"
                  onClick={() => updateQty(item.id, 1)}
                  className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#008080] text-white"
                >
                  <Plus className="h-3 w-3" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {totals.payable > 0 && (
        <div className={`space-y-2 rounded-2xl border p-3 ${cardSurface}`}>
          <input
            value={deliveryAddress}
            onChange={(e) => setDeliveryAddress(e.target.value)}
            className="w-full rounded-xl border border-current/15 bg-transparent px-3 py-1.5 text-[11px] outline-none"
          />
          <div className="flex gap-1.5 text-[10px] font-bold">
            {(
              [
                ...(isVip ? [{ id: 'vip_pass' as const, en: 'VIP Pass', ar: 'كارت VIP' }] : []),
                { id: 'paymob' as const, en: 'Paymob Card', ar: 'بالكارت Paymob' },
                { id: 'cash' as const, en: 'Cash on Delivery', ar: 'كاش عند الاستلام' },
              ]
            ).map((pm) => (
              <button
                key={pm.id}
                type="button"
                onClick={() => setPayMethod(pm.id)}
                className={`flex-1 rounded-xl border py-1.5 ${
                  payMethod === pm.id ? 'border-[#008080] bg-[#008080]/15 text-[#008080]' : 'border-current/10 opacity-70'
                }`}
              >
                {pm[lang]}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={handleCheckout}
            className="flex w-full items-center justify-between rounded-2xl bg-gradient-to-r from-[#0A5C66] to-[#008080] px-4 py-3 text-xs font-extrabold text-white shadow-xl transition active:scale-95"
          >
            <div className="flex items-center gap-2">
              {activeOrder ? <CheckCircle2 className="h-4 w-4" /> : <ShoppingBag className="h-4 w-4" />}
              <span>{lang === 'ar' ? 'اطلب دلوقتي (التوصيل في ٢٥ د)' : 'Place Express Order (25m)'}</span>
            </div>
            <span className="font-mono text-sm text-[#E8C97A]">
              {totals.payable.toLocaleString()} {lang === 'ar' ? 'ج.م' : 'EGP'}
            </span>
          </button>
        </div>
      )}
    </div>
  );
};
