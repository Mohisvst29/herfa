"use client";

import { useState, useEffect } from "react";
import { useLanguage } from "@/context/LanguageContext";

const defaultCoupons = [
  { code: "HIRFA20", type: "percent", value: 20 },
  { code: "WELCOME15", type: "percent", value: 15 },
  { code: "LUXURY30", type: "percent", value: 30 }
];

export default function CouponToaster() {
  const { locale } = useLanguage();
  const [activeCoupon, setActiveCoupon] = useState(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    let coupons = defaultCoupons;
    try {
      const savedCoupons = localStorage.getItem("discount_codes");
      if (savedCoupons) {
        const parsed = JSON.parse(savedCoupons);
        if (parsed.length > 0) coupons = parsed;
      }
    } catch (e) {
      // Ignore
    }

    const intervalTimer = setInterval(() => {
      const randomCoupon = coupons[Math.floor(Math.random() * coupons.length)];
      setActiveCoupon(randomCoupon);
      setIsVisible(true);

      setTimeout(() => {
        setIsVisible(false);
      }, 4500);
    }, 12000);

    return () => clearInterval(intervalTimer);
  }, []);

  if (!activeCoupon) return null;

  return (
    <div
      className={`fixed top-28 z-50 transition-all duration-500 ease-in-out ${
        locale === "ar" ? "left-6" : "right-6"
      } ${
        isVisible
          ? "translate-x-0 opacity-100"
          : locale === "ar"
          ? "-translate-x-10 opacity-0 pointer-events-none"
          : "translate-x-10 opacity-0 pointer-events-none"
      }`}
    >
      <div
        className="bg-[#141B16] text-white p-3.5 pr-4 pl-4 rounded-2xl shadow-2xl border border-[#D4AF37]/50 flex items-center gap-4 cursor-pointer hover:bg-[#1E2922] transition-colors"
        onClick={() => {
          navigator.clipboard.writeText(activeCoupon.code);
          alert(locale === "ar" ? `تم نسخ الكوبون: ${activeCoupon.code}` : `Copied coupon: ${activeCoupon.code}`);
        }}
      >
        <div className="w-10 h-10 rounded-full bg-[#D4AF37]/20 flex items-center justify-center">
          <span className="material-symbols-outlined text-[#D4AF37] text-lg">
            local_offer
          </span>
        </div>
        <div>
          <p className="text-[11px] text-white/70 font-medium mb-0.5">
            {locale === "ar" ? "استخدم كود الخصم الملكي:" : "Use Royal Coupon Code:"}
          </p>
          <div className="flex items-center gap-2">
            <span className="font-bold text-[#D4AF37] tracking-widest text-xs bg-[#D4AF37]/10 px-2 py-0.5 rounded border border-[#D4AF37]/30 font-sans">
              {activeCoupon.code}
            </span>
            <span className="text-[11px] font-bold bg-white/10 px-2 py-0.5 rounded font-sans">
              {activeCoupon.type === "percent" 
                ? `-${activeCoupon.value}%` 
                : `-${activeCoupon.value} ${locale === "ar" ? "ر.س" : "SAR"}`}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
