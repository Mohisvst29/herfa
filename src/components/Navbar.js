"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { getProducts } from "@/utils/db";
import { useLanguage } from "@/context/LanguageContext";
import AnnouncementBar from "./AnnouncementBar";

export default function Navbar() {
  const { locale, changeLanguage, t, storeAdvanced } = useLanguage();
  const [scrolled, setScrolled] = useState(false);
  const [cartCount, setCartCount] = useState(0);
  const [productsList, setProductsList] = useState([]);
  
  // Search Bar State
  const [showSearchModal, setShowSearchModal] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const searchInputRef = useRef(null);

  const pathname = usePathname();
  const router = useRouter();

  const showPerfumes = storeAdvanced?.showPerfumesPage !== false;
  const logoUrl = storeAdvanced?.logoUrl || "";
  const logoWidth = storeAdvanced?.logoWidth || 180;

  useEffect(() => {
    setProductsList(getProducts() || []);

    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    const updateCartCount = () => {
      const cart = JSON.parse(localStorage.getItem("cart") || "[]");
      const count = cart.reduce((total, item) => total + item.quantity, 0);
      setCartCount(count);
    };

    window.addEventListener("scroll", handleScroll);
    window.addEventListener("cartUpdated", updateCartCount);
    updateCartCount();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("cartUpdated", updateCartCount);
    };
  }, []);

  useEffect(() => {
    if (showSearchModal && searchInputRef.current) {
      setTimeout(() => searchInputRef.current?.focus(), 100);
    }
  }, [showSearchModal]);

  const navLinks = [
    { href: "/", label: t("home") },
    { href: "/about", label: t("about") },
    { href: "/collections", label: t("store") },
    ...(showPerfumes ? [{ href: "/perfumes", label: t("perfumes") }] : []),
    { href: "/our-work", label: t("ourWork") },
    { href: "/contact", label: t("contact") },
  ];

  const searchResults = searchQuery.trim()
    ? productsList.filter(p =>
        p.name?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.enName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description?.toLowerCase().includes(searchQuery.toLowerCase())
      )
    : [];

  return (
    <>
      <AnnouncementBar />

      <header
        className={`sticky top-0 z-40 w-full transition-all duration-500 ease-in-out ${
          scrolled
            ? "bg-[#fcfbf7]/95 backdrop-blur-md border-b border-[#D4AF37]/25 shadow-lg py-3"
            : "bg-[#fcfbf7]/90 backdrop-blur-sm border-b border-[#D4AF37]/10 py-4"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 md:px-8 flex items-center justify-between">
          
          {/* Logo Section */}
          <Link href="/" className="flex items-center gap-3 group transition-transform duration-300 hover:scale-102">
            {logoUrl ? (
              <img src={logoUrl} alt="حرفة" style={{ width: `${logoWidth}px` }} className="h-auto object-contain transition-all" />
            ) : (
              <div className="flex items-center gap-2">
                <span className="w-9 h-9 rounded-full bg-[#D4AF37] text-white flex items-center justify-center font-bold text-lg shadow-md group-hover:rotate-12 transition-transform duration-300">
                  ح
                </span>
                <div className="flex flex-col">
                  <span className="font-extrabold text-xl text-[#1e2b22] tracking-wide" style={{ fontFamily: "'Tajawal', sans-serif" }}>
                    حرفة <span className="text-[#D4AF37] text-xs font-normal">HIRFA</span>
                  </span>
                  <span className="text-[10px] text-[#D4AF37] tracking-widest uppercase font-bold">
                    كشخة سعودية بروح التراث
                  </span>
                </div>
              </div>
            )}
          </Link>

          {/* Navigation Links - Clean Light Luxury Background */}
          <nav className="hidden lg:flex items-center gap-6 bg-white/80 border border-[#D4AF37]/20 rounded-full px-7 py-2 shadow-xs transition-all hover:shadow-md">
            {navLinks.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`text-xs md:text-sm font-bold transition-all duration-300 relative py-1 hover:-translate-y-0.5 ${
                    active
                      ? "text-[#D4AF37] font-extrabold"
                      : "text-[#1e2b22] hover:text-[#D4AF37]"
                  }`}
                >
                  {link.label}
                  {active && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-0.5 bg-[#D4AF37] rounded-full animate-pulse"></span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* User Actions & Search */}
          <div className="flex items-center gap-2.5">
            
            {/* Interactive Search Icon Button */}
            <button
              onClick={() => setShowSearchModal(true)}
              className="flex items-center gap-1.5 text-xs font-bold text-[#1e2b22] hover:text-[#D4AF37] bg-white border border-[#D4AF37]/30 px-3 py-1.5 rounded-full transition-all duration-300 shadow-xs hover:shadow-md hover:border-[#D4AF37] cursor-pointer"
              title="البحث عن منتج"
            >
              <span className="material-symbols-outlined text-base text-[#D4AF37]">search</span>
              <span className="hidden md:inline">بحث...</span>
            </button>

            <Link
              href="/track-order"
              className="hidden sm:flex items-center gap-1.5 text-xs font-bold text-[#1e2b22] hover:text-[#D4AF37] bg-white border border-[#D4AF37]/30 px-3.5 py-1.5 rounded-full transition-all duration-300 shadow-xs hover:shadow-md hover:border-[#D4AF37]"
            >
              <span className="material-symbols-outlined text-sm text-[#D4AF37]">local_shipping</span>
              <span>تتبع شحنتي</span>
            </Link>

            <button
              onClick={() => changeLanguage(locale === "ar" ? "en" : "ar")}
              className="text-xs font-bold text-[#1e2b22] hover:text-[#D4AF37] bg-white border border-[#D4AF37]/30 px-3 py-1.5 rounded-full transition-colors font-sans hover:border-[#D4AF37] cursor-pointer"
            >
              {locale === "ar" ? "English" : "العربية"}
            </button>

            <Link
              href="/cart"
              className="relative p-2 text-[#1e2b22] hover:text-[#D4AF37] transition-all duration-300 hover:scale-110"
              title="سلة المشتريات"
            >
              <span className="material-symbols-outlined text-2xl">shopping_bag</span>
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#D4AF37] text-white text-[10px] font-bold rounded-full flex items-center justify-center font-sans shadow-md animate-bounce">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>

        </div>
      </header>

      {/* Interactive Floating Search Modal & Autocomplete Overlay */}
      {showSearchModal && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-md flex items-start justify-center pt-20 px-4 animate-fade-in">
          <div className="bg-[#fcfbf7] border border-[#D4AF37]/30 w-full max-w-2xl rounded-3xl p-6 shadow-2xl space-y-4 relative">
            
            <div className="flex items-center justify-between border-b border-[#D4AF37]/20 pb-4">
              <div className="flex items-center gap-3 flex-1">
                <span className="material-symbols-outlined text-[#D4AF37] text-2xl">search</span>
                <input
                  ref={searchInputRef}
                  type="text"
                  placeholder="ابحثي عن عطر، جلابية، عباية، أو قطعة تراثية..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-transparent text-slate-900 font-bold text-sm md:text-base outline-none font-sans"
                />
              </div>
              <button
                onClick={() => { setShowSearchModal(false); setSearchQuery(""); }}
                className="text-slate-400 hover:text-slate-700 p-1.5 rounded-full hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            {/* Quick Suggestions & Categories */}
            {!searchQuery.trim() && (
              <div className="space-y-3 py-2 text-xs">
                <span className="font-bold text-slate-400 block text-[11px]">الأكثر بحثاً في المتجر:</span>
                <div className="flex flex-wrap gap-2">
                  {["جلابيات تراثية", "عبايات مخملية", "ورد طائفي", "عطر الحرمين", "ثوب نجدي"].map((keyword, i) => (
                    <button
                      key={i}
                      onClick={() => setSearchQuery(keyword)}
                      className="bg-white border border-[#D4AF37]/20 hover:border-[#D4AF37] hover:text-[#D4AF37] text-slate-700 font-bold px-3 py-1.5 rounded-full transition-all cursor-pointer shadow-2xs"
                    >
                      {keyword}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Search Results Dropdown */}
            {searchQuery.trim() && (
              <div className="max-h-96 overflow-y-auto space-y-2 pt-2 text-xs">
                {searchResults.length === 0 ? (
                  <div className="text-center py-8 text-slate-500">
                    <span className="material-symbols-outlined text-4xl text-slate-300 block mb-2">search_off</span>
                    <span>عفواً، لم نجد نتائج تطابق "{searchQuery}"</span>
                  </div>
                ) : (
                  searchResults.map((prod) => (
                    <Link
                      key={prod.id}
                      href={`/collections`}
                      onClick={() => { setShowSearchModal(false); setSearchQuery(""); }}
                      className="flex items-center justify-between p-3 bg-white hover:bg-amber-50/50 border border-slate-100 hover:border-[#D4AF37]/30 rounded-2xl transition-all duration-300 group shadow-2xs"
                    >
                      <div className="flex items-center gap-3">
                        <img src={prod.image} alt={prod.name} className="w-12 h-12 rounded-xl object-cover" />
                        <div>
                          <h4 className="font-bold text-slate-900 text-sm group-hover:text-[#D4AF37] transition-colors">{prod.name}</h4>
                          <span className="text-[10px] text-slate-400 font-sans uppercase">{prod.category}</span>
                        </div>
                      </div>
                      <div className="text-left font-sans font-bold text-[#D4AF37] text-sm">
                        {prod.price} ر.س
                      </div>
                    </Link>
                  ))
                )}
              </div>
            )}

          </div>
        </div>
      )}
    </>
  );
}
