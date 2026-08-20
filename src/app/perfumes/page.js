"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getProducts } from "@/utils/db";
import { useLanguage } from "@/context/LanguageContext";

export default function Perfumes() {
  const { locale, t, getAsset } = useLanguage();
  const [productsList, setProductsList] = useState([]);
  const [scrolled, setScrolled] = useState(false);
  const [toast, setToast] = useState("");

  useEffect(() => {
    // Fetch perfumes
    const list = getProducts().filter((p) => p.category === "perfumes");
    setProductsList(list);

    // Scroll interaction for Navigation
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    // Atmospheric smoke effect micro-interaction
    const handleMouseMove = (e) => {
      const smoke = document.querySelector(".smoke-overlay");
      if (smoke) {
        const x = (e.clientX / window.innerWidth) * 20;
        const y = (e.clientY / window.innerHeight) * 20;
        smoke.style.transform = `translate(${x}px, ${y}px)`;
      }
    };

    document.addEventListener("mousemove", handleMouseMove);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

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
    <div dir={locale === "ar" ? "rtl" : "ltr"}>
      <Navbar />

      {/* Hero Section: Cinematic Perfume Intro */}
      <header className="relative h-screen flex items-center justify-center overflow-hidden dark-section">
        <div className="absolute inset-0 z-0">
          <img
            alt=""
            className="w-full h-full object-cover opacity-60 scale-105"
            src={getAsset("perfumeHeroBg", "https://lh3.googleusercontent.com/aida-public/AB6AXuDXc4hE2gY5BEuAa9pDr05uGFfB_2iz1svZmytJdPuYGiYn3O79JugpLOhKbwYXAHkYsOQw7FYTV14eejDF6W8rMa9gyxyDB7IHotXtyYGdZOo-3AvYuDAEc6mqvnaX3yVfXNIEOpTZvxxF3etUC67xIOZWT60hwwkqNJfU2DnDuaH6P0WSMCP2KEfuSAYQDGvAxxvZcLFT44Z0d74PRKeX-7l1p3YdiqmRiLoU2uHYwokByuozKmglpotfAihqGG5OaitDElsuky8")}
          />
          <div className="absolute inset-0 royal-gradient opacity-40"></div>
          <div className="absolute inset-0 smoke-overlay transition-transform duration-75"></div>
        </div>
        <div className="relative z-10 text-center max-w-4xl px-margin-mobile">
          <span className="inline-block font-label-sm text-label-sm text-primary-container tracking-[0.2em] mb-6 animate-pulse font-bold">
            {locale === "ar" ? "إصدارات ملكية فاخرة" : "Royal Luxury Editions"}
          </span>
          <h1 className="font-display-lg text-headline-lg-mobile md:text-display-lg text-primary-container mb-6 leading-tight font-bold">
            {locale === "ar" ? "عطور حرفة │ عبق الأصالة السعودية الفاخرة" : "Hirfa Perfumes │ Scent of Premium Saudi Heritage"}
          </h1>
          <p className="font-body-lg text-body-lg text-surface-variant mb-10 max-w-2xl mx-auto opacity-80 text-[#fafafa] leading-relaxed">
            {locale === "ar"
              ? "عطور عربية فاخرة مصنوعة بعناية لتجسد الهوية الشرقية بأسلوب حديث، حيث يلتقي العود المعتق بأرقى الزهور العالمية."
              : "Premium Arabian perfumes crafted carefully to embody the oriental identity in a modern style, where aged Oud meets the finest global floral scents."}
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center items-center">
            <Link href="/collections?cat=perfumes" className="bg-primary-container text-on-primary-container px-10 py-4 rounded-full font-body-lg hover:bg-primary hover:text-white transition-all duration-300 shadow-xl active:scale-95 text-center w-full md:w-auto font-bold">
              {locale === "ar" ? "اكتشف المجموعة" : "Discover Collection"}
            </Link>
          </div>
        </div>
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-surface-variant opacity-60">
          <span className="font-label-sm text-label-sm uppercase tracking-widest text-white">
            Scroll
          </span>
          <span className="material-symbols-outlined animate-bounce text-white">
            expand_more
          </span>
        </div>
      </header>

      {/* Collections Section: Oud, Musk, Incense */}
      <section className="py-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        <div className="text-center mb-16">
          <h2 className="font-headline-lg text-headline-lg text-on-surface mb-4 font-bold">
            {locale === "ar" ? "مجموعاتنا المختارة" : "Our Selected Collections"}
          </h2>
          <div className="w-24 h-1 bg-primary mx-auto mb-6"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          {/* Collection Item 1: Oud */}
          <div className="group relative aspect-[3/4] overflow-hidden rounded-xl cursor-pointer">
            <img
              alt={locale === "ar" ? "مجموعة العود" : "Oud Collection"}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCrQU9P8f6R9Dv9ft0Oo7tqS22oljm_B5CE_q1mrd1wv9h2aHNcXJPVGtDE7TVtEIiK-nTprvMaK3LSE5GerDulnfiWYPB84z3VGQxV-L6D5j4ePM1GWLpxtUaUyexsCyK_9jl2OpeYSuZ7LJsgHNXrDkeG-gczwM5_akISIHaItg_LAiL-03IerJs_dJafixc1f4tMAcMSxtx-DKvUAd88mUCC8WyoZ5pECORnHhQOwE-1A72XybaHc7204zeHUXBn0ehy7co9vdc"
            />
            <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-8 text-white ${locale === "ar" ? "text-right" : "text-left"}`}>
              <h3 className="font-headline-md text-headline-md text-primary-container mb-2 font-bold">
                {locale === "ar" ? "مجموعة العود" : "Oud Collection"}
              </h3>
              <p className="font-body-md text-body-md opacity-80 mb-4">
                {locale === "ar" ? "أصالة العود المعتق بنفحات ملكية." : "Authentic aged Oud with royal touches."}
              </p>
              <Link href="/collections?cat=perfumes" className="font-label-sm text-label-sm underline tracking-widest group-hover:text-primary-container transition-colors">
                {locale === "ar" ? "تسوق الآن" : "Shop Now"}
              </Link>
            </div>
          </div>
          {/* Collection Item 2: Musk */}
          <div className="group relative aspect-[3/4] overflow-hidden rounded-xl cursor-pointer mt-0 md:mt-12">
            <img
              alt={locale === "ar" ? "مجموعة المسك" : "Musk Collection"}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAknJ3VLUjVYOwAYhtmIKHcgdVWWR2vVmbGTluM6o1NBixbc7novD3GU0SjPI7EIhPn8_iUP1lqp3HApQ4eO7DU0UOXhSjLXBl9hR8bHysPnqV8lCvyBjuQ8y-XS8dlPCuXW_tuYYudKyKxzhqDR3lvocICuoX_gNMOF_Nwb24FAECH4l_M9ZWhO3XEusX8Aj6jKZ5thOYC7_ddbvV5GQIkNeBTERDMP9oHlMz_tzDIrR6b3u7wFCSEd-zmg3rFsS0etmqtN3pwXQM"
            />
            <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-8 text-white ${locale === "ar" ? "text-right" : "text-left"}`}>
              <h3 className="font-headline-md text-headline-md text-primary-container mb-2 font-bold">
                {locale === "ar" ? "مجموعة المسك" : "Musk Collection"}
              </h3>
              <p className="font-body-md text-body-md opacity-80 mb-4">
                {locale === "ar" ? "نعومة الحرير ولمسة النقاء الفاخر." : "Silk smoothness and luxury purity."}
              </p>
              <Link href="/collections?cat=perfumes" className="font-label-sm text-label-sm underline tracking-widest group-hover:text-primary-container transition-colors">
                {locale === "ar" ? "تسوق الآن" : "Shop Now"}
              </Link>
            </div>
          </div>
          {/* Collection Item 3: Incense */}
          <div className="group relative aspect-[3/4] overflow-hidden rounded-xl cursor-pointer">
            <img
              alt={locale === "ar" ? "مجموعة البخور" : "Incense Collection"}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDr7_7Lh94L2d6l6e9cZl3Y7P8f6R9Dv9ft0Oo7tqS22oljm_B5CE_q1mrd1wv9h2aHNcXJPVGtDE7TVtEIiK-nTprvMaK3LSE5GerDulnfiWYPB84z3VGQxV-L6D5j4ePM1GWLpxtUaUyexsCyK_9jl2OpeYSuZ7LJsgHNXrDkeG-gczwM5_akISIHaItg_LAiL-03IerJs_dJafixc1f4tMAcMSxtx-DKvUAd88mUCC8WyoZ5pECORnHhQOwE-1A72XybaHc7204zeHUXBn0ehy7co9vdc"
            />
            <div className={`absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-8 text-white ${locale === "ar" ? "text-right" : "text-left"}`}>
              <h3 className="font-headline-md text-headline-md text-primary-container mb-2 font-bold">
                {locale === "ar" ? "مجموعة البخور" : "Incense Collection"}
              </h3>
              <p className="font-body-md text-body-md opacity-80 mb-4">
                {locale === "ar" ? "فخامة المجالس وعبير التراث الأصيل." : "Majlis elegance and heritage fragrance."}
              </p>
              <Link href="/collections?cat=perfumes" className="font-label-sm text-label-sm underline tracking-widest group-hover:text-primary-container transition-colors">
                {locale === "ar" ? "تسوق الآن" : "Shop Now"}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Products list section */}
      <section className="py-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        <div className={`flex flex-col md:flex-row justify-between items-end mb-12 border-b border-outline-variant/30 pb-6 ${locale === "ar" ? "text-right" : "text-left"}`}>
          <div>
            <h2 className="font-headline-lg text-headline-lg text-on-surface mb-2 font-bold">
              {locale === "ar" ? "روائع عطورنا" : "Our Perfume Masterpieces"}
            </h2>
            <p className="text-on-surface-variant font-body-md">
              {locale === "ar"
                ? "نصنع العطور كقصائد شرقية تخلد اللحظة وتنعش الذكرى."
                : "We craft perfumes like oriental poems that immortalize moments and refresh memories."}
            </p>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-gutter">
          {productsList.map((product) => (
            <Link key={product.id} href={`/product-detail?id=${product.id}`} className={`group bg-surface-container/60 p-4 rounded-2xl border border-outline-variant/20 hover:border-primary/40 transition-all duration-500 luxury-card-hover hover:no-underline shadow-xs flex flex-col justify-between ${locale === "ar" ? "text-right" : "text-left"}`}>
              <div>
                <div className="relative aspect-square overflow-hidden rounded-xl mb-6 shadow-sm">
                  <img
                    alt={locale === "ar" ? product.name : product.enName}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    src={product.image}
                  />
                  {product.onSale && product.originalPrice && (
                    <div className="absolute top-4 left-4 bg-red-600 text-white px-3 py-1.5 text-[9px] font-bold rounded-full uppercase tracking-widest shadow-md z-10 font-sans">
                      {locale === "ar" ? "خصم" : "SALE"}
                    </div>
                  )}
                  <button
                    onClick={(e) => {
                      e.preventDefault();
                      e.stopPropagation();
                      addToCart(product);
                    }}
                    className={`absolute bottom-4 ${locale === "ar" ? "right-4" : "left-4"} bg-white/90 backdrop-blur p-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity shadow-md hover:bg-primary hover:text-white cursor-pointer active:scale-90`}
                  >
                    <span className="material-symbols-outlined">add_shopping_cart</span>
                  </button>
                </div>
                <div className="text-center">
                  <span className="font-label-sm text-[10px] text-outline uppercase tracking-widest mb-1 block">
                    {locale === "ar" ? (product.material || "عطر حرفة الخاص") : (product.enMaterial || "Hirfa Special Blend")}
                  </span>
                  <h3 className="font-headline-md text-on-surface mb-2 hover:text-primary transition-colors hover:underline text-lg font-bold">
                    {locale === "ar" ? product.name : product.enName}
                  </h3>
                </div>
              </div>
              <div className="text-center mt-4">
                {product.onSale && product.originalPrice ? (
                  <p className="flex justify-center items-center gap-2 font-body-md text-body-md font-sans">
                    <span className="text-primary font-bold text-lg">
                      {product.price} {t("currency")}
                    </span>
                    <span className="line-through text-on-surface-variant/70 text-xs">
                      {product.originalPrice} {t("currency")}
                    </span>
                  </p>
                ) : (
                  <p className="font-body-md text-body-md text-primary font-bold font-sans text-lg">
                    {product.price} {t("currency")}
                  </p>
                )}
              </div>
            </Link>
          ))}
        </div>
      </section>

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
