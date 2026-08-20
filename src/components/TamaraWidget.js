"use client";

import { useLanguage } from "@/context/LanguageContext";

/**
 * Official Tamara Pill Badge matching real branding
 */
export function TamaraBadge({ size = "md", lang = "ar" }) {
  const isSmall = size === "sm";
  const isLarge = size === "lg";

  const heightClass = isSmall ? "h-6 px-3" : isLarge ? "h-9 px-4.5" : "h-7.5 px-3.5";
  const textClass = isSmall ? "text-xs font-black" : isLarge ? "text-base font-black" : "text-sm font-black";

  return (
    <div
      className={`inline-flex items-center justify-center rounded-xl shadow-sm select-none transition-transform hover:scale-105 ${heightClass}`}
      style={{
        background: "linear-gradient(135deg, #93D5ED 0%, #FFDC7A 35%, #F89C57 65%, #E579A7 100%)",
        color: "#000000",
        fontFamily: lang === "ar" ? "'Tajawal', 'Almarai', sans-serif" : "system-ui, -apple-system, sans-serif"
      }}
    >
      <span className={`${textClass} text-black tracking-tight leading-none`}>
        {lang === "ar" ? "تمارا" : "tamara"}
      </span>
    </div>
  );
}

export default function TamaraWidget({ price, installments = 3, showSplit = true }) {
  const { locale } = useLanguage();
  const numericPrice = Number(price) || 0;
  const installmentAmount = (numericPrice / installments).toFixed(2);

  return (
    <div className="bg-[#18221C]/60 border border-[#D4AF37]/20 hover:border-[#D4AF37]/40 transition-all rounded-2xl p-4 my-3 text-xs shadow-sm">
      <div className="flex items-center justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-2.5">
          <TamaraBadge size="sm" lang={locale === "ar" ? "ar" : "en"} />
          <div className="text-white/90 font-medium">
            {locale === "ar" ? (
              <span>
                أو قسّميها على <strong className="text-[#D4AF37] font-bold">{installments} دفعات</strong> بقيمة{" "}
                <strong className="text-white font-sans font-bold">{installmentAmount} ر.س</strong> / شهر
              </span>
            ) : (
              <span>
                Or split in <strong className="text-[#D4AF37] font-bold">{installments} payments</strong> of{" "}
                <strong className="text-white font-sans font-bold">{installmentAmount} SAR</strong> / month
              </span>
            )}
          </div>
        </div>

        <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 border border-emerald-500/20 px-2 py-0.5 rounded-full">
          {locale === "ar" ? "بدون فوائد أو رسوم" : "0% Interest & Fees"}
        </span>
      </div>

      {showSplit && (
        <div className="grid grid-cols-3 gap-2 mt-3 pt-3 border-t border-white/10 text-center text-[10px]">
          <div className="bg-white/5 rounded-lg p-2 border border-white/5">
            <span className="text-white/50 block mb-0.5">{locale === "ar" ? "الدفعة 1 اليوم" : "1st Today"}</span>
            <span className="text-[#D4AF37] font-bold font-sans">{installmentAmount} ر.س</span>
          </div>
          <div className="bg-white/5 rounded-lg p-2 border border-white/5">
            <span className="text-white/50 block mb-0.5">{locale === "ar" ? "بعد شهر" : "In 1 Month"}</span>
            <span className="text-white font-bold font-sans">{installmentAmount} ر.س</span>
          </div>
          <div className="bg-white/5 rounded-lg p-2 border border-white/5">
            <span className="text-white/50 block mb-0.5">{locale === "ar" ? "بعد شهرين" : "In 2 Months"}</span>
            <span className="text-white font-bold font-sans">{installmentAmount} ر.س</span>
          </div>
        </div>
      )}
    </div>
  );
}
