"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { useLanguage } from "@/context/LanguageContext";
import WelcomeOfferCard from "./WelcomeOfferCard";
import CouponToaster from "./CouponToaster";

export default function DynamicSiteFeatures() {
  const { locale, storeAdvanced } = useLanguage();
  const pathname = usePathname();
  const [showWhatsApp, setShowWhatsApp] = useState(false);
  const [maintenanceMode, setMaintenanceMode] = useState(false);

  const isAdminPage = pathname?.startsWith("/admin");

  useEffect(() => {
    setShowWhatsApp(storeAdvanced?.showWhatsAppButton !== false);
    setMaintenanceMode(storeAdvanced?.maintenanceMode === true);
  }, [storeAdvanced]);

  // Apply dynamic font family to body
  useEffect(() => {
    const arFont = storeAdvanced?.arabicFont || "Tajawal";
    const enFont = storeAdvanced?.englishFont || "Inter";
    const fontFamily = locale === "ar" 
      ? `'${arFont}', var(--font-tajawal), sans-serif`
      : `'${enFont}', var(--font-tajawal), sans-serif`;
    document.body.style.fontFamily = fontFamily;
  }, [storeAdvanced?.arabicFont, storeAdvanced?.englishFont, locale]);

  const whatsappNumber = (() => {
    if (typeof window === "undefined") return "+966501234567";
    try {
      const settings = JSON.parse(localStorage.getItem("store_general_settings") || "{}");
      return settings.whatsapp || "+966501234567";
    } catch {
      return "+966501234567";
    }
  })();

  const whatsappMsg = locale === "ar"
    ? "مرحباً، أحتاج مساعدة بخصوص متجر حرفة"
    : "Hello, I need help regarding Hirfa Store";

  // Maintenance Mode Overlay (not on admin)
  if (maintenanceMode && !isAdminPage) {
    return (
      <div className="fixed inset-0 z-[9999] bg-gradient-to-br from-[#1a1a2e] via-[#16213e] to-[#0f3460] flex items-center justify-center">
        <div className="text-center px-8 max-w-lg">
          <span className="material-symbols-outlined text-[#D4AF37] text-8xl mb-6 animate-pulse">
            construction
          </span>
          <h1 className="text-4xl font-bold text-white mb-4" style={{ fontFamily: "'Tajawal', sans-serif" }}>
            {locale === "ar" ? "المتجر تحت الصيانة" : "Store Under Maintenance"}
          </h1>
          <p className="text-white/70 text-lg leading-relaxed mb-8">
            {locale === "ar"
              ? "نقوم حالياً بتحديث المتجر لتقديم تجربة أفضل لكم. سنعود قريباً إن شاء الله."
              : "We are currently updating the store to provide you a better experience. We will be back soon."}
          </p>
          <div className="flex items-center justify-center gap-3 text-[#D4AF37]">
            <span className="material-symbols-outlined animate-spin">hourglass_top</span>
            <span className="text-sm font-bold">
              {locale === "ar" ? "الرجاء المحاولة لاحقاً" : "Please try again later"}
            </span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* WhatsApp Floating Button */}
      {showWhatsApp && !isAdminPage && (
        <a
          href={`https://wa.me/${whatsappNumber.replace(/[^0-9+]/g, "")}?text=${encodeURIComponent(whatsappMsg)}`}
          target="_blank"
          rel="noopener noreferrer"
          className="fixed bottom-20 md:bottom-8 z-40 w-14 h-14 rounded-full bg-[#25D366] text-white flex items-center justify-center shadow-2xl hover:scale-110 transition-all duration-300 hover:shadow-[#25D366]/40 group"
          style={{ [locale === "ar" ? "left" : "right"]: "1.5rem" }}
          title={locale === "ar" ? "تواصل معنا عبر واتساب" : "Chat with us on WhatsApp"}
        >
          <svg viewBox="0 0 32 32" width="28" height="28" fill="white">
            <path d="M16.004 0h-.008C7.174 0 0 7.176 0 16.004c0 3.5 1.128 6.743 3.046 9.378L1.054 31.29l6.118-1.96A15.93 15.93 0 0016.004 32C24.826 32 32 24.826 32 16.004S24.826 0 16.004 0zm9.335 22.61c-.39 1.098-1.934 2.012-3.17 2.278-.845.18-1.946.323-5.66-1.216-4.75-1.968-7.81-6.79-8.046-7.104-.228-.314-1.912-2.548-1.912-4.86 0-2.312 1.21-3.45 1.64-3.92.39-.428.924-.604 1.23-.604.148 0 .282.008.402.014.43.018.644.042 .928.718.354.846 1.218 2.924 1.324 3.138.108.214.214.5.068.79-.138.296-.254.43-.468.664-.214.234-.44.522-.628.7-.214.2-.436.418-.188.818.248.4 1.104 1.818 2.37 2.944 1.63 1.45 3.002 1.9 3.43 2.108.428.214.678.182.928-.108.254-.296 1.082-1.258 1.37-1.692.288-.428.576-.356.968-.214.396.148 2.496 1.178 2.924 1.392.428.214.714.322.818.5.108.178.108 1.034-.282 2.132z"/>
          </svg>
          {/* Pulse animation ring */}
          <span className="absolute inset-0 rounded-full bg-[#25D366]/30 animate-ping pointer-events-none"></span>
        </a>
      )}

      {!isAdminPage && storeAdvanced?.showWelcomeOffer !== false && <WelcomeOfferCard />}
      {!isAdminPage && storeAdvanced?.showCouponToaster !== false && <CouponToaster />}
    </>

  );
}
