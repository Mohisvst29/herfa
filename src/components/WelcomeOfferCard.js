"use client";

import { useState, useEffect } from "react";
import { useLanguage } from "@/context/LanguageContext";
import Link from "next/link";

export default function WelcomeOfferCard() {
  const { locale, getWelcomeOffer, storeAdvanced } = useLanguage();
  const [isVisible, setIsVisible] = useState(false);
  const [hasShown, setHasShown] = useState(false);

  const welcomeOffer = getWelcomeOffer();
  const isEnabled = storeAdvanced?.showWelcomeOffer !== false && welcomeOffer?.enabled !== false;

  useEffect(() => {
    if (!isEnabled) return;

    const shown = sessionStorage.getItem("welcome_offer_shown");
    if (!shown) {
      const showTimer = setTimeout(() => {
        setIsVisible(true);
        setHasShown(true);
        sessionStorage.setItem("welcome_offer_shown", "true");
        
        const hideTimer = setTimeout(() => {
          setIsVisible(false);
        }, 12000);
        
        return () => clearTimeout(hideTimer);
      }, 2000);
      
      return () => clearTimeout(showTimer);
    }
  }, [isEnabled]);

  if (!isEnabled || (!hasShown && !isVisible)) return null;

  const title = locale === "ar" ? (welcomeOffer?.titleAr || "هدية ترحيبية خاصة لكِ!") : (welcomeOffer?.titleEn || "A Welcome Gift For You!");
  const desc = locale === "ar" ? (welcomeOffer?.descAr || "احصلي على خصم 15% على أول طلب لكِ من متجر حرفة باستخدام كود الترحيب.") : (welcomeOffer?.descEn || "Get 15% off your first order at Hirfa using the welcome code.");
  const code = welcomeOffer?.code || "WELCOME15";
  const btnText = locale === "ar" ? (welcomeOffer?.btnTextAr || "تسوقي الآن") : (welcomeOffer?.btnTextEn || "Shop Now");
  const link = welcomeOffer?.link || "/collections";

  return (
    <div
      className={`fixed bottom-6 z-50 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        locale === "ar" ? "left-6 text-right" : "right-6 text-left"
      } ${
        isVisible
          ? "translate-y-0 opacity-100 scale-100"
          : "translate-y-20 opacity-0 scale-95 pointer-events-none"
      }`}
    >
      <div className="relative bg-white/95 backdrop-blur-xl border border-[#D4AF37]/50 p-5 rounded-2xl shadow-2xl shadow-[#D4AF37]/20 w-80 md:w-96 overflow-hidden group">
        
        {/* Top Gold Accent Line */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[#D4AF37] to-transparent opacity-80"></div>
        <div className="absolute -inset-1 bg-gradient-to-r from-[#D4AF37]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl pointer-events-none"></div>

        <button
          onClick={() => setIsVisible(false)}
          className="absolute top-3 text-gray-400 hover:text-gray-700 transition-colors p-1"
          style={{ [locale === "ar" ? "left" : "right"]: "0.75rem" }}
          aria-label="Close"
        >
          <span className="material-symbols-outlined text-sm">close</span>
        </button>

        <div className="flex items-start gap-4 relative z-10">
          <div className="flex-shrink-0 w-12 h-12 rounded-full bg-[#D4AF37]/15 flex items-center justify-center border border-[#D4AF37]/40 shadow-xs">
            <span className="material-symbols-outlined text-[#D4AF37] text-2xl animate-pulse">
              redeem
            </span>
          </div>
          
          <div className="flex-1">
            <h4 className="font-bold text-[#1e2b22] text-base mb-1" style={{ fontFamily: "var(--font-tajawal)" }}>
              {title}
            </h4>
            <p className="text-xs text-gray-600 leading-relaxed mb-3">
              {desc}
            </p>
            
            <div className="flex items-center justify-between gap-2 mt-2">
              <div 
                onClick={() => {
                  navigator.clipboard.writeText(code);
                  alert(locale === "ar" ? `تم نسخ الكود: ${code}` : `Copied code: ${code}`);
                }}
                className="bg-[#D4AF37]/10 hover:bg-[#D4AF37]/20 text-[#1e2b22] text-xs font-bold px-3 py-1.5 rounded-lg border border-[#D4AF37]/40 flex items-center gap-1.5 cursor-pointer transition-colors font-sans"
                title={locale === "ar" ? "اضغطي لنسخ الكود" : "Click to copy code"}
              >
                <span>{code}</span>
                <span className="material-symbols-outlined text-xs text-[#D4AF37]">content_copy</span>
              </div>

              <Link 
                href={link}
                onClick={() => setIsVisible(false)}
                className="inline-block bg-[#1e2b22] text-white text-xs font-bold px-4 py-1.5 rounded-lg hover:bg-[#D4AF37] hover:text-[#1e2b22] transition-colors duration-300 shadow-sm"
              >
                {btnText}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}