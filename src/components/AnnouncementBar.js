"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/context/LanguageContext";

export default function AnnouncementBar() {
  const { locale, storeAdvanced } = useLanguage();
  const [dismissed, setDismissed] = useState(false);

  if (dismissed || storeAdvanced?.showAnnouncementBar === false) {
    return null;
  }

  const customText = storeAdvanced?.announcementText || "✨ شحن مجاني لكافة مدن المملكة للطلبات فوق 300 ريال سعودي | كود الخصم الترحيبي: WELCOME15 ✨";
  const marqueeDirection = storeAdvanced?.marqueeDirection || "rtl"; // rtl or ltr
  const marqueeSpeed = storeAdvanced?.marqueeSpeed || "18s"; // e.g. 10s, 18s, 25s
  const announcementBg = storeAdvanced?.announcementBg || "#D4AF37";
  const announcementTextColor = storeAdvanced?.announcementTextColor || "#0F1411";

  const isRTL = marqueeDirection === "rtl";

  return (
    <div
      className="text-xs py-2 px-4 relative z-50 overflow-hidden shadow-sm flex items-center justify-between border-b border-black/10 font-sans"
      style={{
        backgroundColor: announcementBg,
        color: announcementTextColor
      }}
    >
      <div className="flex-1 overflow-hidden relative flex items-center">
        <div
          className={isRTL ? "animate-marquee-rtl" : "animate-marquee-ltr"}
          style={{ "--marquee-speed": marqueeSpeed }}
        >
          <span className="font-bold px-8 text-xs md:text-sm tracking-wide inline-block">
            {customText}
          </span>
          <span className="font-bold px-8 text-xs md:text-sm tracking-wide inline-block">
            {customText}
          </span>
        </div>
      </div>

      <button
        onClick={() => setDismissed(true)}
        className="mr-3 opacity-75 hover:opacity-100 transition-opacity p-0.5 rounded-full"
        title={locale === "ar" ? "إغلاق الشريط الإعلاني" : "Close announcement"}
      >
        <span className="material-symbols-outlined text-sm">close</span>
      </button>
    </div>
  );
}
