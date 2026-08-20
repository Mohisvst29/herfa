"use client";

import React from "react";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

export default function Footer() {
  const { locale, t, storeAdvanced } = useLanguage();

  const logoUrl = storeAdvanced?.logoUrl || "";
  const logoWidth = storeAdvanced?.logoWidth || 180;
  const instagram = storeAdvanced?.instagram || "https://instagram.com";
  const twitter = storeAdvanced?.twitter || "https://twitter.com";
  const tiktok = storeAdvanced?.tiktok || "https://tiktok.com";
  const snapchat = storeAdvanced?.snapchat || "https://snapchat.com";
  const facebook = storeAdvanced?.facebook || "";
  const youtube = storeAdvanced?.youtube || "";
  const whatsapp = storeAdvanced?.whatsapp || "+966501234567";

  const freelanceDocNumber = storeAdvanced?.freelanceDocNumber || "FL-99881122";
  const crNumber = storeAdvanced?.crNumber || "10107654321";
  const vatNumber = storeAdvanced?.vatNumber || "300984726100003";

  const renderSocialIcon = (type) => {
    switch (type) {
      case "instagram":
        return (
          <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
            <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/>
          </svg>
        );
      case "twitter":
        return (
          <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
          </svg>
        );
      case "tiktok":
        return (
          <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
            <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.24 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"/>
          </svg>
        );
      case "snapchat":
        return (
          <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
            <path d="M12.003 2c-3.136 0-5.37 2.274-5.37 5.213 0 .749.155 1.576.435 2.308.113.298.031.428-.21.574-.633.385-1.443.904-1.443 1.865 0 .684.441 1.258 1.258 1.49.263.074.457.247.457.514 0 .044-.009.088-.027.135-.205.539-1.285 2.127-2.316 2.454-.367.116-.549.336-.549.664 0 .633.784.975 1.53 1.199.789.237 1.64.331 2.453.486.299.057.48.261.503.555.034.428.188.826.549 1.054.492.311 1.173.344 1.864.344.604 0 1.26-.038 1.832-.303.407-.189.584-.63.626-1.085.028-.305.214-.52.527-.58 1.081-.208 2.192-.379 3.238-.722.585-.192 1.173-.559 1.173-1.218 0-.306-.184-.522-.524-.631-.979-.313-2.043-1.89-2.247-2.433-.021-.055-.03-.105-.03-.156 0-.256.182-.423.435-.494.847-.239 1.305-.815 1.305-1.507 0-.961-.81-1.48-1.443-1.865-.241-.146-.323-.276-.21-.574.28-.732.435-1.559.435-2.308C17.373 4.274 15.139 2 12.003 2z"/>
          </svg>
        );
      case "whatsapp":
        return (
          <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/>
          </svg>
        );
      case "youtube":
        return (
          <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
            <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
          </svg>
        );
      case "facebook":
        return (
          <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
            <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
          </svg>
        );
      default:
        return null;
    }
  };

  const socialLinks = [
    { type: "instagram", url: instagram, label: "Instagram", hoverColor: "hover:text-[#E4405F] hover:border-[#E4405F]" },
    { type: "twitter", url: twitter, label: "X / Twitter", hoverColor: "hover:text-white hover:bg-black hover:border-black" },
    { type: "tiktok", url: tiktok, label: "TikTok", hoverColor: "hover:text-[#00F2FE] hover:border-[#00F2FE]" },
    { type: "snapchat", url: snapchat, label: "Snapchat", hoverColor: "hover:text-[#FFFC00] hover:border-[#FFFC00] hover:bg-black" },
    { type: "whatsapp", url: whatsapp ? `https://wa.me/${whatsapp.replace(/[^0-9+]/g, "")}` : "", label: "WhatsApp", hoverColor: "hover:text-[#25D366] hover:border-[#25D366]" },
    { type: "youtube", url: youtube, label: "YouTube", hoverColor: "hover:text-[#FF0000] hover:border-[#FF0000]" },
    { type: "facebook", url: facebook, label: "Facebook", hoverColor: "hover:text-[#1877F2] hover:border-[#1877F2]" }
  ].filter(s => Boolean(s.url));

  return (
    <footer id="contact" className="bg-[#fcfbf7] border-t border-[#D4AF37]/20 py-16 pb-24 md:pb-16 mt-20 text-[#1e2b22]">
      <div className={`grid grid-cols-1 md:grid-cols-4 gap-8 px-6 max-w-7xl mx-auto ${locale === "ar" ? "rtl text-right" : "ltr text-left"}`}>
        
        {/* Brand Info */}
        <div>
          {logoUrl ? (
            <div className="mb-4">
              <img 
                src={logoUrl} 
                alt={t("logoText")} 
                style={{ width: `${Math.max(logoWidth, 180)}px`, height: "auto" }} 
                className="object-contain max-h-24"
              />
            </div>
          ) : (
            <h4 className="font-extrabold text-2xl text-[#1e2b22] mb-2">
              حرفة <span className="text-[#D4AF37] text-[#D4AF37]">HIRFA</span>
            </h4>
          )}
          <p className="text-slate-600 text-xs mb-6 leading-relaxed">
            متجر حرفة الملكي يمنحك أرقى وأفخم التصاميم التراثية والجلابيات والعبايات المصنوعة بأيدي سعودية ماهرة.
          </p>
          <div className="flex gap-2.5 flex-wrap">
            {socialLinks.map((social, idx) => (
              <Link
                key={idx}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                title={social.label}
                className={`w-9 h-9 border border-[#D4AF37]/30 rounded-full flex items-center justify-center text-slate-700 transition-all duration-300 shadow-xs hover:scale-110 ${social.hoverColor}`}
              >
                {renderSocialIcon(social.type)}
              </Link>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h5 className="font-bold text-base text-[#1e2b22] mb-5">
            روابط المتجر السريعة
          </h5>
          <ul className="space-y-3 text-xs text-slate-600">
            <li>
              <Link href="/about" className="hover:text-[#D4AF37] transition-colors font-bold text-[#D4AF37]">
                من نحن (قصة حرفة)
              </Link>
            </li>
            <li>
              <Link href="/track-order" className="hover:text-[#D4AF37] transition-colors font-bold text-emerald-700">
                تتبع شحنتي 📦
              </Link>
            </li>
            <li>
              <Link href="/terms" className="hover:text-[#D4AF37] transition-colors">
                الشروط والأحكام
              </Link>
            </li>
            <li>
              <Link href="/returns" className="hover:text-[#D4AF37] transition-colors">
                سياسة الاستبدال والاسترجاع
              </Link>
            </li>
            <li>
              <Link href="/shipping-policy" className="hover:text-[#D4AF37] transition-colors">
                سياسة الشحن والتوصيل
              </Link>
            </li>
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h5 className="font-bold text-base text-[#1e2b22] mb-5">
            أقسام المتجر التراثي
          </h5>
          <ul className="space-y-3 text-xs text-slate-600">
            <li>
              <Link href="/collections?cat=jalabiyas" className="hover:text-[#D4AF37] transition-colors">
                الجلابيات التراثية
              </Link>
            </li>
            <li>
              <Link href="/collections?cat=abayas" className="hover:text-[#D4AF37] transition-colors">
                العبايات الفاخرة
              </Link>
            </li>
            <li>
              <Link href="/perfumes" className="hover:text-[#D4AF37] transition-colors">
                عطور حرفة الشرقية
              </Link>
            </li>
            <li>
              <Link href="/collections?cat=natural-care" className="hover:text-[#D4AF37] transition-colors">
                العناية الطبيعية
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact Info & Legal Docs */}
        <div>
          <h5 className="font-bold text-base text-[#1e2b22] mb-5">
            التوثيق والتواصل
          </h5>
          <div className="space-y-3 text-xs text-slate-600">
            <p className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[#D4AF37] text-sm">verified</span>
              <span>وثيقة العمل الحر: <strong className="text-slate-900 font-mono">{freelanceDocNumber}</strong></span>
            </p>
            <p className="flex items-center gap-2 pt-2">
              <span className="material-symbols-outlined text-[#D4AF37] text-sm">call</span>
              <span className="font-sans font-bold" dir="ltr">{whatsapp}</span>
            </p>
          </div>
        </div>

      </div>

      {/* Copyright & Badges */}
      <div className="max-w-7xl mx-auto px-6 mt-12 pt-6 border-t border-[#D4AF37]/20 flex flex-col md:flex-row justify-between items-center text-xs text-slate-500">
        <p className="text-center md:text-right mb-4 md:mb-0 font-bold">
          © {new Date().getFullYear()} جميع الحقوق محفوظة لـ متجر حرفة الملكي - موثق برقم عمل حر: {freelanceDocNumber}
        </p>
        <div className="flex gap-4 items-center font-mono text-[11px]">
          <span className="bg-emerald-50 text-emerald-800 border border-emerald-200 px-3.5 py-1.5 rounded-full font-bold flex items-center gap-1.5 shadow-xs">
            <span className="material-symbols-outlined text-xs text-emerald-700">verified</span>
            <span>وثيقة عمل حر رسمية: {freelanceDocNumber}</span>
          </span>
        </div>
      </div>
    </footer>
  );
}