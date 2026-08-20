"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getProducts } from "@/utils/db";
import { useLanguage } from "@/context/LanguageContext";

export default function NaturalCare() {
  const { locale, t, getAsset } = useLanguage();
  const [productsList, setProductsList] = useState([]);
  const [toast, setToast] = useState("");
  const trackRef = useRef(null);

  useEffect(() => {
    // Fetch care products
    const list = getProducts().filter((p) => p.category === "natural-care");
    setProductsList(list);

    // Simple Intersection Observer
    const observerOptions = { threshold: 0.1 };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("opacity-100", "translate-y-0");
          entry.target.classList.remove("opacity-0", "translate-y-10");
        }
      });
    }, observerOptions);

    const fadeElements = document.querySelectorAll(".fade-in-el");
    fadeElements.forEach((el) => {
      el.classList.add("transition-all", "duration-1000", "opacity-0", "translate-y-10");
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const scrollNext = () => {
    if (trackRef.current) {
      trackRef.current.scrollBy({ left: locale === "ar" ? -350 : 350, behavior: "smooth" });
    }
  };

  const scrollPrev = () => {
    if (trackRef.current) {
      trackRef.current.scrollBy({ left: locale === "ar" ? 350 : -350, behavior: "smooth" });
    }
  };

  const addToCart = (product) => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    const existing = cart.find((item) => item.id === product.id);
    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push({
        id: product.id,
        name: product.name,
        price: product.price,
        image: product.image,
        quantity: 1
      });
    }
    localStorage.setItem("cart", JSON.stringify(cart));
    window.dispatchEvent(new Event("cartUpdated"));
    setToast(locale === "ar" ? `تم إضافة "${product.name}" إلى السلة بنجاح!` : `Successfully added "${product.enName || product.name}" to cart!`);
    setTimeout(() => setToast(""), 3000);
  };

  return (
    <div dir={locale === "ar" ? "rtl" : "ltr"} className="bg-[#fcfbf7] text-[#4d4635] font-body-md selection:bg-primary-container/30 min-h-screen">
      <Navbar />

      <main className={`pt-24 ${locale === "ar" ? "text-right" : "text-left"}`}>
        {/* Editorial Header Section */}
        <section className="relative w-full h-[540px] flex items-center overflow-hidden mb-section-gap">
          <div className="absolute inset-0 z-0">
            <img
              className="w-full h-full object-cover"
              src={getAsset("careHeroBg", "https://lh3.googleusercontent.com/aida-public/AB6AXuBiPCbYWHsGB1FsZcVsZTHJLNIBB3OqBDtQT5PgY4ihBMqjNWDDGxvP-HDJ6TZSWzgfoPvnBgA430qRksOtoaLPAKO02jKnP-0eWCyJ4T9A2W-jeBaB-WGY60VVZnGneQhMGEOBLvar4oO5jzrWE8UQtwoOKtuKuLUye7YQrPZXf-_MrN2s1AKnChJZ6khcqSKacydnHS-ga70gJCAMg3jsJwu0hg9VianBfXrN34JWrMOnUqntyiHqF9I-kiUOM9hyaW1rcnM2d0U")}
              alt={locale === "ar" ? "العناية الطبيعية" : "Natural Care"}
            />
            <div className="absolute inset-0 bg-[#fcfbf7]/40 backdrop-blur-xs"></div>
          </div>
          <div className={`relative z-10 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full ${locale === "ar" ? "text-right" : "text-left"}`}>
            <div className="max-w-2xl">
              <span className="font-label-sm text-primary tracking-widest block mb-4">
                {locale === "ar" ? "صيدلية الصحراء" : "Desert Pharmacy"}
              </span>
              <h1 className="font-display-lg text-primary mb-6 text-4xl md:text-6xl font-bold">
                {locale === "ar" ? "العناية الطبيعية بنقاء الطبيعة" : "Natural Care with Pure Nature"}
              </h1>
              <p className="font-body-lg text-on-surface-variant mb-8 leading-relaxed">
                {locale === "ar"
                  ? "مجموعة مستحضرات عناية طبيعية 100% مستخلصة من الأعشاب والزيوت البرية النادرة التي تزخر بها جبال وصحاري أرضنا المعطاءة."
                  : "A group of 100% natural care products extracted from rare wild herbs and oils rich in the mountains and deserts of our generous land."}
              </p>
              <div className={`w-24 h-0.5 bg-primary ${locale === "ar" ? "mr-0 ml-auto" : "ml-0 mr-auto"}`}></div>
            </div>
          </div>
        </section>

        {/* Products slider section */}
        <section className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto mb-24">
          <div className="flex justify-between items-end mb-12">
            <div className={locale === "ar" ? "text-right" : "text-left"}>
              <span className="font-label-sm text-primary tracking-widest uppercase">
                {locale === "ar" ? "المنتجات الطبيعية" : "Natural Products"}
              </span>
              <h2 className="font-headline-lg text-headline-lg text-on-surface mt-2 font-bold">
                {locale === "ar" ? "الأكثر مبيعاً" : "Best Sellers"}
              </h2>
            </div>
            <div className="flex gap-4">
              <button
                className="w-12 h-12 rounded-full border border-outline flex items-center justify-center hover:bg-primary hover:text-white transition-all cursor-pointer"
                onClick={scrollPrev}
              >
                <span className="material-symbols-outlined">
                  {locale === "ar" ? "chevron_right" : "chevron_left"}
                </span>
              </button>
              <button
                className="w-12 h-12 rounded-full border border-outline flex items-center justify-center hover:bg-primary hover:text-white transition-all cursor-pointer"
                onClick={scrollNext}
              >
                <span className="material-symbols-outlined">
                  {locale === "ar" ? "chevron_left" : "chevron_right"}
                </span>
              </button>
            </div>
          </div>
          
          <div
            className={`flex gap-8 overflow-x-auto no-scrollbar pb-8 snap-x ${locale === "ar" ? "rtl" : "ltr"}`}
            ref={trackRef}
          >
            {productsList.map((product) => (
              <Link key={product.id} href={`/product-detail?id=${product.id}`} className={`min-w-[320px] md:min-w-[400px] snap-start group flex flex-col justify-between bg-surface-container/60 p-4 rounded-2xl border border-outline-variant/20 hover:border-primary/40 transition-all duration-500 luxury-card-hover hover:no-underline shadow-xs ${locale === "ar" ? "text-right" : "text-left"}`}>
                <div>
                  <div className="aspect-[3/4] overflow-hidden bg-white mb-6 rounded-lg relative shadow-sm border border-outline-variant/25">
                    <img
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      src={product.image}
                      alt={locale === "ar" ? product.name : product.enName}
                    />
                    {product.onSale && product.originalPrice && (
                      <div className="absolute top-4 left-4 bg-red-600 text-white px-3 py-1 text-[9px] font-bold rounded-full uppercase tracking-widest shadow-md z-10 font-sans">
                        {locale === "ar" ? "خصم" : "SALE"}
                      </div>
                    )}
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        addToCart(product);
                      }}
                      className={`absolute bottom-6 ${locale === "ar" ? "right-6" : "left-6"} bg-white/90 backdrop-blur text-on-surface w-12 h-12 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all transform translate-y-4 group-hover:translate-y-0 cursor-pointer hover:bg-primary hover:text-white shadow-md active:scale-90`}
                    >
                      <span className="material-symbols-outlined">add</span>
                    </button>
                  </div>
                  <h4 className="font-headline-md text-headline-md text-on-surface mb-1 hover:text-primary hover:underline text-lg font-bold">
                    {locale === "ar" ? product.name : product.enName}
                  </h4>
                  <p className="text-on-surface-variant text-sm line-clamp-1 mb-2">
                    {locale === "ar" ? product.description : (product.enDescription || product.description)}
                  </p>
                </div>
                <div className="mt-2">
                  {product.onSale && product.originalPrice ? (
                    <span className="flex items-center gap-2">
                      <span className="font-bold text-primary font-sans">
                        {product.price} {t("currency")}
                      </span>
                      <span className="line-through text-on-surface-variant/70 font-sans text-xs">
                        {product.originalPrice} {t("currency")}
                      </span>
                    </span>
                  ) : (
                    <span className="font-bold text-primary font-sans">{product.price} {t("currency")}</span>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* Aesthetic Detail: The Ritual */}
        <section className="py-section-gap overflow-hidden relative fade-in-el max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop mb-24">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <div className={`organic-shape bg-secondary/10 absolute -top-10 ${locale === "ar" ? "-right-10" : "-left-10"} w-full h-full -z-10 rounded-3xl`}></div>
              <img
                className="rounded-2xl shadow-2xl w-full h-auto object-cover relative z-10"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBHYc_h7BH68CsFAx1CSL4wUGPKsMhY8ZYtBv9vm5534Yg_Xa9tNXggTpZcR4tDK5MLZahFJsl8KkOG5GrRksVhUuZ-yXakv0q7TsDGK0OA_bpZvaF6PpHFly8gVpJgZqi0tpV1euTXYaeDLHXZY1h6wZOvgH5U4XfMI-ueud7bhY_g2CdEEU1vNE2D5dh6A-C_MHlmr25otc9HB7LlwnUYvthVybByaY7PTP3vQsBAp5jtHCdLRtbZA90he8F1YXBj4cE1Qe10EUs"
                alt={locale === "ar" ? "طقوس العناية" : "Care Ritual"}
              />
            </div>
            <div className={locale === "ar" ? "text-right" : "text-left"}>
              <span className="font-label-sm text-primary tracking-widest mb-4 block">
                {locale === "ar" ? "فلسفة حرفة" : "Hirfa Philosophy"}
              </span>
              <h3 className="font-headline-lg text-primary mb-6 font-bold">
                {locale === "ar" ? "طقوس العناية والراحة" : "Care & Comfort Rituals"}
              </h3>
              <p className="font-body-lg text-on-surface-variant mb-8 leading-relaxed">
                {locale === "ar"
                  ? "ندعوك لتعيشي تجربة فريدة تعيد التوازن لبشرتك وتمنح روحك الهدوء والسكينة، بمنتجات طبيعية تفوح بعبق الطبيعة الطيبة."
                  : "We invite you to live a unique experience that restores balance to your skin and gives your soul calm and tranquility, with natural products emitting the fragrance of good nature."}
              </p>
              <Link href="/collections" className="bg-primary text-on-primary px-8 py-3 rounded-full font-label-sm hover:opacity-85 transition-all font-bold">
                {locale === "ar" ? "اكتشفي المنتجات" : "Discover Products"}
              </Link>
            </div>
          </div>
        </section>
      </main>

      <Footer />

      {toast && (
        <div className={`fixed bottom-10 left-1/2 -translate-x-1/2 bg-primary text-on-primary px-8 py-4 rounded-xl shadow-2xl z-50 flex items-center gap-3 animate-fade-in font-bold border border-primary-container ${locale === "ar" ? "rtl" : "ltr"}`}>
          <span className="material-symbols-outlined text-xl">check_circle</span>
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
