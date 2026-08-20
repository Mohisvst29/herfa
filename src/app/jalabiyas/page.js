"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getProducts } from "@/utils/db";
import { useLanguage } from "@/context/LanguageContext";

export default function Jalabiyas() {
  const { locale, t } = useLanguage();
  const [productsList, setProductsList] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [selectedFilter, setSelectedFilter] = useState("all");
  const [sortBy, setSortBy] = useState("newest");
  const [toast, setToast] = useState("");

  useEffect(() => {
    // Fetch products
    const list = getProducts().filter((p) => p.category === "jalabiyas");
    setProductsList(list);
  }, []);

  // Filter and sort
  useEffect(() => {
    let result = [...productsList];

    // Filter
    if (selectedFilter === "embroidered") {
      result = result.filter(
        (p) =>
          p.name.includes("مطرزة") ||
          (p.enName && p.enName.toLowerCase().includes("embroid")) ||
          (p.description && p.description.includes("تطريز")) ||
          (p.enDescription && p.enDescription.toLowerCase().includes("embroid"))
      );
    } else if (selectedFilter === "silk") {
      result = result.filter(
        (p) =>
          (p.material && p.material.includes("حرير")) ||
          (p.enMaterial && p.enMaterial.toLowerCase().includes("silk")) ||
          p.name.includes("حرير") ||
          (p.enName && p.enName.toLowerCase().includes("silk")) ||
          (p.description && p.description.includes("حرير")) ||
          (p.enDescription && p.enDescription.toLowerCase().includes("silk"))
      );
    } else if (selectedFilter === "events") {
      result = result.filter(
        (p) =>
          p.price > 1800 ||
          (p.description && p.description.includes("مناسبات")) ||
          (p.enDescription && p.enDescription.toLowerCase().includes("event")) ||
          (p.enDescription && p.enDescription.toLowerCase().includes("special"))
      );
    }

    // Sort
    if (sortBy === "price-asc") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      result.sort((a, b) => b.price - a.price);
    }

    setFilteredProducts(result);
  }, [productsList, selectedFilter, sortBy]);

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
    <div dir={locale === "ar" ? "rtl" : "ltr"} className="bg-surface text-on-surface font-body-md selection:bg-primary-container/30">
      <Navbar />

      <main className={`pt-24 ${locale === "ar" ? "text-right" : "text-left"}`}>
        {/* Hero Banner Section */}
        <section className="relative w-full h-[600px] flex items-center overflow-hidden mb-section-gap">
          <div className="absolute inset-0 z-0">
            <img
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAjg6fBjISJ7xXUgJs8qnLmkOt1sZJeLynQ1mSEwT7JbZp_jhQzdSF9bcq4OXiWHt7P6QerdInjBWfF3JxRP8yIFSqHgYbjWdU5AeTRBjkAMPYQEzdzr5TuRcXOdsJtk-xyZOgHQzlh9HZUhLLJXdxR4KfS3R9e6LdO70HTpdKIB2JeW_QCsP9vx9PDXJgCwLBDnmEhazi6ZAuRy3WpiQ7oSrAhggPG-KnFgTz7br_iHeWYZM4D8kps8-N2ZUIuOdyp2f5sl6bW5uY"
              alt={locale === "ar" ? "الجلاليب السعودية" : "Saudi Jalabiyas"}
            />
            <div className={`absolute inset-0 bg-gradient-to-l from-surface ${locale === "ar" ? "via-surface/40" : "via-surface/20"} to-transparent`}></div>
          </div>
          <div className={`relative z-10 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto w-full ${locale === "ar" ? "text-right" : "text-left"}`}>
            <div className={`max-w-xl ${locale === "ar" ? "mr-auto ml-0" : "ml-auto mr-0"}`}>
              <span className="font-label-sm text-primary tracking-widest block mb-4">
                {locale === "ar" ? "المجموعات الحصرية" : "Exclusive Collections"}
              </span>
              <h1 className="font-display-lg text-primary mb-6 text-4xl md:text-6xl font-bold leading-tight">
                {locale === "ar" ? <>الجلاليب السعودية <br /> الأصالة في ثوب عصري</> : <>Saudi Jalabiyas <br /> Heritage in Modern Wear</>}
              </h1>
              <p className="font-body-lg text-on-surface-variant mb-8 leading-relaxed">
                {locale === "ar"
                  ? "اكتشفي تشكيلتنا المختارة من الجلابيات التراثية المصنوعة يدوياً، حيث تلتقي الحرفية السعودية التقليدية مع تصاميم \"حرفة\" العصرية."
                  : "Discover our curated collection of handcrafted heritage jalabiyas, where traditional Saudi craftsmanship meets modern \"Hirfa\" designs."}
              </p>
              <div className={`sadu-divider w-24 h-1 bg-primary mb-8 ${locale === "ar" ? "mr-0 ml-auto" : "ml-0 mr-auto"}`}></div>
            </div>
          </div>
        </section>

        {/* Filter & Sort Bar */}
        <section className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto mb-16">
          <div className={`flex flex-col md:flex-row justify-between items-start md:items-center gap-6 py-6 border-y border-outline-variant/30 ${locale === "ar" ? "rtl" : "ltr"}`}>
            {/* Filters */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() => setSelectedFilter("all")}
                className={`px-6 py-2 rounded-full font-label-sm transition-all cursor-pointer ${
                  selectedFilter === "all"
                    ? "bg-primary text-on-primary font-bold shadow-md"
                    : "bg-surface-variant/50 text-on-surface-variant hover:bg-surface-variant"
                }`}
              >
                {locale === "ar" ? "الكل" : "All"}
              </button>
              <button
                onClick={() => setSelectedFilter("embroidered")}
                className={`px-6 py-2 rounded-full font-label-sm transition-all cursor-pointer ${
                  selectedFilter === "embroidered"
                    ? "bg-primary text-on-primary font-bold shadow-md"
                    : "bg-surface-variant/50 text-on-surface-variant hover:bg-surface-variant"
                }`}
              >
                {locale === "ar" ? "مطرزة يدوياً" : "Hand-Embroidered"}
              </button>
              <button
                onClick={() => setSelectedFilter("silk")}
                className={`px-6 py-2 rounded-full font-label-sm transition-all cursor-pointer ${
                  selectedFilter === "silk"
                    ? "bg-primary text-on-primary font-bold shadow-md"
                    : "bg-surface-variant/50 text-on-surface-variant hover:bg-surface-variant"
                }`}
              >
                {locale === "ar" ? "حرير طبيعي" : "Natural Silk"}
              </button>
              <button
                onClick={() => setSelectedFilter("events")}
                className={`px-6 py-2 rounded-full font-label-sm transition-all cursor-pointer ${
                  selectedFilter === "events"
                    ? "bg-primary text-on-primary font-bold shadow-md"
                    : "bg-surface-variant/50 text-on-surface-variant hover:bg-surface-variant"
                }`}
              >
                {locale === "ar" ? "مناسبات فاخرة" : "Luxury Occasions"}
              </button>
            </div>
            
            {/* Sort */}
            <div className="flex items-center gap-4 w-full md:w-auto">
              <span className="font-label-sm text-outline">{locale === "ar" ? "ترتيب حسب:" : "Sort by:"}</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className={`bg-transparent border-none focus:ring-0 font-body-md text-primary cursor-pointer font-bold ${locale === "ar" ? "pr-8" : "pl-8"}`}
              >
                <option value="newest">{locale === "ar" ? "الأحدث" : "Newest"}</option>
                <option value="price-asc">{locale === "ar" ? "السعر: من الأقل للأعلى" : "Price: Low to High"}</option>
                <option value="price-desc">{locale === "ar" ? "السعر: من الأعلى للأقل" : "Price: High to Low"}</option>
              </select>
            </div>
          </div>
        </section>

        {/* Product Grid */}
        <section className="px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto mb-section-gap">
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-gutter gap-y-16">
              {filteredProducts.map((product) => (
                <Link key={product.id} href={`/product-detail?id=${product.id}`} className={`group cursor-pointer bg-surface-container/60 p-4 rounded-2xl border border-outline-variant/20 hover:border-primary/40 transition-all duration-500 luxury-card-hover hover:no-underline shadow-xs ${locale === "ar" ? "text-right" : "text-left"}`}>
                  <div className="relative aspect-[3/4] overflow-hidden mb-6 bg-surface-container-low transition-all duration-700 rounded-lg shadow-sm">
                    <img
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                      src={product.image}
                      alt={locale === "ar" ? product.name : product.enName}
                    />
                    <div className={`absolute top-4 ${locale === "ar" ? "left-4" : "right-4"} bg-white/90 backdrop-blur px-3 py-1 rounded-full font-label-sm text-primary font-bold`}>
                      {locale === "ar" ? "جديد" : "New"}
                    </div>
                    {product.onSale && product.originalPrice && (
                      <div className={`absolute top-4 ${locale === "ar" ? "right-4" : "left-4"} bg-red-600 text-white px-3 py-1 text-[10px] font-bold rounded-full shadow-lg z-10 font-sans`}>
                        {locale === "ar" ? "خصم" : "SALE"}
                      </div>
                    )}
                    <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-full group-hover:translate-y-0 transition-transform duration-500 bg-gradient-to-t from-primary/20 to-transparent">
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          e.stopPropagation();
                          addToCart(product);
                        }}
                        className="w-full bg-white text-primary py-3 rounded-full font-label-sm hover:bg-primary hover:text-white transition-colors cursor-pointer shadow-md font-bold"
                      >
                        {locale === "ar" ? "إضافة للسلة" : "Add to Cart"}
                      </button>
                    </div>
                  </div>
                  <div className="text-center md:text-right">
                    <h3 className="font-headline-md text-on-surface mb-2 hover:text-primary transition-colors hover:underline text-lg font-bold">
                      {locale === "ar" ? product.name : product.enName}
                    </h3>
                    <p className="font-label-sm text-outline mb-3 uppercase tracking-widest text-xs">
                      {locale === "ar" ? product.material : (product.enMaterial || "Premium Fabric")}
                    </p>
                    {product.onSale && product.originalPrice ? (
                      <p className="flex justify-center md:justify-start items-center gap-2">
                        <span className="font-body-lg text-primary font-bold font-sans">
                          {product.price} {t("currency")}
                        </span>
                        <span className="line-through text-on-surface-variant/70 font-sans text-xs">
                          {product.originalPrice} {t("currency")}
                        </span>
                      </p>
                    ) : (
                      <p className="font-body-lg text-primary font-bold font-sans">{product.price} {t("currency")}</p>
                    )}
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-surface-container-low rounded-xl">
              <p className="text-on-surface-variant font-body-lg">
                {locale === "ar" ? "لا توجد جلاليب مطابقة حالياً." : "No matching jalabiyas found."}
              </p>
            </div>
          )}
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
