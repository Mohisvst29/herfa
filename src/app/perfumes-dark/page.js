"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getProducts } from "@/utils/db";
import { useLanguage } from "@/context/LanguageContext";

export default function PerfumesDark() {
  const { locale, t, getAsset } = useLanguage();
  const [productsList, setProductsList] = useState([]);
  const [toast, setToast] = useState("");

  useEffect(() => {
    // Fetch perfumes
    const list = getProducts().filter((p) => p.category === "perfumes");
    setProductsList(list);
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
    <div dir={locale === "ar" ? "rtl" : "ltr"} className="bg-background text-on-surface selection:bg-primary/20 min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            className="w-full h-full object-cover scale-105"
            src={getAsset("perfumeHeroBg", "https://lh3.googleusercontent.com/aida-public/AB6AXuCoUXvq8di2b8ImZ6KOXa6TcsChzsbosdF7piCKD-j30qh1yIbhGJfBmv5yCvpGYp9yS3tIYJKZrt0lqg5cw_tIeuE0rVHauRj4-2ephtFjtZXIkxJgSbbPJB-DKdP_k-QeF86CkF1VUX6tKsVsDBlwyxYnAykNFFUEzYPjOiG6FS_VOfaoVxnDX6cj93L2zU9mnxxopiVtr6qISkLqimQuAR2JoZDKhHeQwNMtincYcI8KtG9uuNexc2edsWsDgjwV5jvVii3ue1A")}
            alt="Luxury Perfumes"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/70 to-background"></div>
        </div>
        <div className="relative z-10 text-center max-w-5xl px-margin-mobile">
          <span className="font-label-sm text-primary mb-6 block tracking-[0.4em] uppercase text-xs font-bold">
            The Essence of Heritage
          </span>
          <h1 className="font-display-lg text-4xl md:text-7xl mb-10 leading-tight text-primary font-bold">
            {locale === "ar" ? "عطور حرفة │ عبق الأصالة السعودية" : "Hirfa Perfumes │ Scent of Saudi Heritage"}
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant mb-14 max-w-2xl mx-auto leading-relaxed font-medium">
            {locale === "ar"
              ? "عطور فاخرة مصنوعة من أنقى المكونات والزيوت الطبيعية لتعبر عن شموخ وأصالة التراث بأسلوب عصري."
              : "Luxury perfumes crafted with the purest ingredients and natural oils to express the pride and authenticity of our heritage in a modern style."}
          </p>
          <div className="flex gap-4 justify-center">
            <Link href="/collections?cat=perfumes" className="bg-primary text-white px-10 py-4 rounded-full font-bold hover:bg-primary/95 transition-all shadow-lg shadow-primary/10">
              {locale === "ar" ? "تسوقي العطور الآن" : "Shop Perfumes Now"}
            </Link>
          </div>
        </div>
      </section>

      {/* Perfume List Light */}
      <section className="py-24 max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        <div className="text-center mb-16">
          <h2 className="font-headline-lg text-primary mb-2 font-bold text-3xl">
            {locale === "ar" ? "التشكيلة الفاخرة" : "Luxury Collection"}
          </h2>
          <div className="w-24 h-0.5 bg-primary/30 mx-auto"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {productsList.map((product) => (
            <div key={product.id} className={`bg-surface-container border border-outline-variant/30 rounded-2xl p-6 hover:border-primary/50 transition-all duration-300 flex flex-col justify-between group shadow-sm ${locale === "ar" ? "text-right" : "text-left"}`}>
              <div>
                <div className="relative aspect-square overflow-hidden rounded-xl mb-6 shadow-sm">
                  <Link href={`/product-detail?id=${product.id}`}>
                    <img
                      src={product.image}
                      alt={locale === "ar" ? product.name : product.enName}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </Link>
                  {product.onSale && product.originalPrice && (
                    <div className="absolute top-4 left-4 bg-red-600 text-white px-3 py-1.5 text-[9px] font-bold rounded-full uppercase tracking-widest shadow-md z-10 font-sans">
                      {locale === "ar" ? "خصم" : "SALE"}
                    </div>
                  )}
                  <button
                    onClick={() => addToCart(product)}
                    className={`absolute bottom-4 ${locale === "ar" ? "right-4" : "left-4"} bg-primary text-white p-3 rounded-full opacity-0 group-hover:opacity-100 transition-all shadow-lg hover:scale-105 cursor-pointer active:scale-95`}
                  >
                    <span className="material-symbols-outlined">add_shopping_cart</span>
                  </button>
                </div>
                <h3 className="font-headline-md text-on-surface mb-2 text-xl font-bold">
                  {locale === "ar" ? product.name : product.enName}
                </h3>
                <p className="text-on-surface-variant text-sm line-clamp-2 mb-4">
                  {locale === "ar" ? product.description : (product.enDescription || product.description)}
                </p>
              </div>
              <div className={`flex justify-between items-center mt-4 border-t border-outline-variant/20 pt-4 ${locale === "ar" ? "flex-row" : "flex-row-reverse"}`}>
                {product.onSale && product.originalPrice ? (
                  <div className="flex flex-col">
                    <span className="text-[11px] line-through text-on-surface-variant/70 font-sans leading-none mb-1">
                      {product.originalPrice} {t("currency")}
                    </span>
                    <span className="text-primary font-bold font-sans text-lg leading-none">
                      {product.price} {t("currency")}
                    </span>
                  </div>
                ) : (
                  <span className="text-primary font-bold font-sans text-lg">{product.price} {t("currency")}</span>
                )}
                <Link href={`/product-detail?id=${product.id}`} className="text-xs border border-primary/20 text-primary hover:bg-primary hover:text-white px-5 py-2 rounded-full transition-all font-bold">
                  {locale === "ar" ? "التفاصيل" : "Details"}
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />

      {toast && (
        <div className={`fixed bottom-10 left-1/2 -translate-x-1/2 bg-primary text-white px-8 py-4 rounded-xl shadow-2xl z-50 flex items-center gap-3 animate-fade-in font-bold border border-primary/20 ${locale === "ar" ? "rtl" : "ltr"}`}>
          <span className="material-symbols-outlined text-xl">check_circle</span>
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}
