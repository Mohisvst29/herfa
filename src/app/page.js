"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WelcomeOfferCard from "@/components/WelcomeOfferCard";
import { useLanguage } from "@/context/LanguageContext";

export default function Home() {
  const { locale, t, getAsset, getOfferCards, getPromoBanners, getHeroBgImages, getCategories } = useLanguage();
  const [activeCategory, setActiveCategory] = useState("all");
  const [products, setProducts] = useState([]);
  const [cartToast, setCartToast] = useState(false);
  const [currentHeroIdx, setCurrentHeroIdx] = useState(0);

  const heroBgImages = getHeroBgImages();
  const promoBanners = getPromoBanners();
  const categories = getCategories();

  // Auto-slideshow for Hero backgrounds
  useEffect(() => {
    if (!heroBgImages || heroBgImages.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentHeroIdx((prev) => (prev + 1) % heroBgImages.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [heroBgImages]);

  // Load products from localStorage or defaults
  useEffect(() => {
    const defaultProducts = [
      {
        id: "prod-1",
        name: "جلابية قصر المربع الملكية",
        enName: "Al-Murabba Royal Palace Jalabiya",
        category: "jalabiyas",
        price: 1850,
        originalPrice: 2200,
        badge: "مميز",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDBDsEZnUTkDuC7vyP-mQrnWoA3312dN3yD8RfnHgTC5nynQqWgsN4OsBOD80DpoCe2KV-GLav6WFCNZlCKRq8f8qhnw0mdsv56jfJLH2bQdxOBFDDHfDQP03I3UZcFvy2-3PYde9aDqygX84l7mRiyQ0xOReCXzOJ17tPVPvd6vGDN8jsEyZsmExblyWeOBrf1idFtlHfUAT5yMfaNYeP4PQw-73oBO9O4vM3W10gVJMXVD6y1cTPJECafFvrpsIc5yVYXy_yArUI",
        featured: true,
      },
      {
        id: "prod-2",
        name: "عباية الدرعية التراثية المطرزة",
        enName: "Diriyah Embroidered Heritage Abaya",
        category: "abayas",
        price: 2400,
        originalPrice: 2900,
        badge: "الأكثر طلباً",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDFW37Bf1_f3xH5kX3yM9pLz4yN1aBcDeFgHiJkLmNoPqRsTuVwXyZ0123456789aBcDeFgHiJkLmNoPqRsTuVwXyZ0123456789",
        featured: true,
      },
      {
        id: "prod-3",
        name: "عطر مروق العود الكمبودي المعتق",
        enName: "Aged Cambodian Oud Perfume",
        category: "perfumes",
        price: 1200,
        originalPrice: 1500,
        badge: "إصدار محدود",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCQz2w6y7u8i9o0p1q2r3s4t5u6v7w8x9y0z1a2b3c4d5e6f7g8h9i0j1k2l3m4n5o6p7q8r9s0t1u2v3w4x5y6z7a8b9c0d1e2f3",
        featured: true,
      },
      {
        id: "prod-4",
        name: "مجموعة العناية برائحة لبان حوجري",
        enName: "Hojari Royal Frankincense Care Set",
        category: "natural-care",
        price: 650,
        originalPrice: 800,
        badge: "طبيعي 100%",
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuD8e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9",
        featured: true,
      },
    ];

    const saved = localStorage.getItem("products");
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.length > 0) {
          setProducts(parsed);
          return;
        }
      } catch (e) {}
    }
    setProducts(defaultProducts);
  }, []);

  const addToCart = (product) => {
    const existingCart = JSON.parse(localStorage.getItem("cart") || "[]");
    const itemIndex = existingCart.findIndex((item) => item.id === product.id);

    if (itemIndex > -1) {
      existingCart[itemIndex].quantity += 1;
    } else {
      existingCart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem("cart", JSON.stringify(existingCart));
    window.dispatchEvent(new Event("cartUpdated"));

    setCartToast(true);
    setTimeout(() => setCartToast(false), 3000);
  };

  const filteredProducts =
    activeCategory === "all"
      ? products
      : products.filter((p) => p.category === activeCategory);

  return (
    <div className={`min-h-screen bg-background text-on-surface selection:bg-primary-fixed selection:text-primary ${locale === "ar" ? "rtl" : "ltr"}`}>
      <Navbar />
      <WelcomeOfferCard />

      {/* Cart Toast Notification */}
      {cartToast && (
        <div className="fixed bottom-8 left-8 z-50 bg-surface-container-high border border-primary/40 text-on-surface px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-4 animate-fade-in backdrop-blur-md">
          <span className="material-symbols-outlined text-primary text-2xl">
            check_circle
          </span>
          <div>
            <p className="font-bold text-sm">{locale === "ar" ? "تمت الإضافة للسلة!" : "Added to cart!"}</p>
            <Link href="/cart" className="text-xs text-primary hover:underline font-bold">
              {locale === "ar" ? "عرض السلة وإتمام الطلب ←" : "View Cart & Checkout →"}
            </Link>
          </div>
        </div>
      )}

      {/* Multi-Image Hero Section */}
      <header className="relative min-h-[90vh] flex items-center justify-center overflow-hidden pt-20">
        {/* Background Slideshow */}
        <div className="absolute inset-0 z-0 overflow-hidden">
          {heroBgImages.map((imgUrl, index) => (
            <div
              key={index}
              className={`absolute inset-0 bg-cover bg-center transition-opacity duration-1000 ease-in-out ${
                index === currentHeroIdx ? "opacity-100 scale-105" : "opacity-0 scale-100 pointer-events-none"
              }`}
              style={{
                backgroundImage: `url('${imgUrl}')`,
                transition: "opacity 1.2s cubic-bezier(0.4, 0, 0.2, 1), transform 8s ease-out"
              }}
            />
          ))}
          <div className="absolute inset-0 bg-gradient-to-b from-background/50 via-background/75 to-background"></div>
        </div>

        {/* Hero Slideshow Navigation Indicators */}
        {heroBgImages.length > 1 && (
          <div className="absolute bottom-8 right-8 z-20 flex gap-2">
            {heroBgImages.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentHeroIdx(idx)}
                aria-label={`Slide ${idx + 1}`}
                className={`h-2 rounded-full transition-all duration-300 ${
                  idx === currentHeroIdx ? "w-8 bg-primary shadow-sm" : "w-2 bg-white/40 hover:bg-white/70"
                }`}
              />
            ))}
          </div>
        )}

        {/* Hero Content */}
        <div className={`relative z-10 text-center max-w-4xl px-margin-mobile ${locale === "ar" ? "rtl" : "ltr"}`}>
          <span className="font-label-sm text-xs text-primary uppercase tracking-[0.4em] mb-6 block animate-pulse font-bold">
            {t("heroSubtitle")}
          </span>
          <h1 className="font-headline-lg text-4xl md:text-7xl text-on-surface mb-8 leading-tight tracking-wide drop-shadow-sm font-bold">
            {locale === "ar" ? (
              <>حرفة | تراثنا.. <br /> يُلبس اليوم بأناقة فاخرة</>
            ) : (
              <>Hirfa | Our Heritage.. <br /> Worn Today with Luxury Elegance</>
            )}
          </h1>
          <p className="font-body-lg text-base md:text-lg text-on-surface-variant mb-12 max-w-2xl mx-auto leading-relaxed font-medium">
            {t("heroDesc")}
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <Link
              href="/collections"
              className="bg-primary text-white font-bold px-12 py-4.5 rounded-full hover:bg-primary/95 transition-all duration-300 shadow-xl shadow-primary/20 text-center w-full sm:w-auto active:scale-95"
            >
              {t("heroShopBtn")}
            </Link>
            <Link
              href="/collections?cat=perfumes"
              className="border border-primary/40 text-on-surface font-bold px-12 py-4.5 rounded-full hover:bg-surface-container transition-all duration-300 text-center w-full sm:w-auto"
            >
              {t("heroPerfumesBtn")}
            </Link>
          </div>
        </div>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce pointer-events-none hidden md:block">
          <span className="material-symbols-outlined text-primary text-3xl opacity-70">
            expand_more
          </span>
        </div>
      </header>

      {/* Promotional Banners Section - Dynamic from Admin */}
      {promoBanners && promoBanners.length > 0 && (
        <section className="py-12 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto -mt-16 relative z-20">
          <div className={`grid grid-cols-1 ${promoBanners.length > 1 ? "md:grid-cols-2" : "md:grid-cols-1"} gap-6`}>
            {promoBanners.filter(b => b.active !== false).map((banner) => (
              <Link
                key={banner.id}
                href={banner.link || "/collections"}
                className="group relative h-52 md:h-64 overflow-hidden rounded-3xl shadow-2xl block border border-[#D4AF37]/30 bg-[#152019]"
              >
                <div
                  className="absolute inset-0 bg-cover bg-center opacity-40 group-hover:scale-110 transition-transform duration-1000 ease-out"
                  style={{ backgroundImage: `url('${banner.image}')` }}
                />
                <div className={`absolute inset-0 bg-gradient-to-r ${banner.gradient || "from-black/85 via-black/50 to-transparent"}`} />
                <div className={`relative h-full flex flex-col justify-center p-8 z-10 ${banner.align === "right" ? "items-end text-right" : "text-right"}`}>
                  {(banner.badgeAr || banner.badgeEn) && (
                    <span className="text-[#D4AF37] font-bold tracking-widest text-xs uppercase mb-2">
                      {locale === "ar" ? banner.badgeAr : banner.badgeEn}
                    </span>
                  )}
                  <h3 className="text-white text-2xl md:text-3xl font-bold mb-2 font-serif">
                    {locale === "ar" ? banner.titleAr : banner.titleEn}
                  </h3>
                  <p className="text-white/80 text-xs md:text-sm max-w-[80%] leading-relaxed mb-3">
                    {locale === "ar" ? banner.descAr : banner.descEn}
                  </p>
                  <div className="flex items-center text-[#D4AF37] text-xs md:text-sm font-bold group-hover:translate-x-1 transition-transform gap-1">
                    <span>{locale === "ar" ? (banner.btnTextAr || "تسوقي العرض") : (banner.btnTextEn || "Shop Offer")}</span>
                    <span className={`material-symbols-outlined text-sm ${locale === "ar" ? "rotate-0" : "rotate-180"}`}>arrow_back</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Main Categories Section */}
      <section className="py-24 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        <div className="text-center mb-16">
          <span className="font-label-sm text-xs text-primary tracking-[0.2em] block mb-3 font-bold">
            {t("categoriesSubtitle")}
          </span>
          <h2 className="font-headline-lg text-3xl md:text-4xl text-on-surface mb-4 font-bold">
            {t("categoriesTitle")}
          </h2>
          <div className="w-24 h-0.5 bg-primary/30 mx-auto"></div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-6">
          {categories.map((cat) => (
            <Link
              key={cat.id}
              href={`/collections?cat=${cat.id}`}
              className="group relative aspect-[3/4] overflow-hidden rounded-2xl cursor-pointer block border border-outline-variant/20 hover:border-primary/50 transition-all duration-500 shadow-md"
            >
              <img
                alt={locale === "ar" ? cat.nameAr : cat.nameEn}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                src={cat.image || "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=600&auto=format&fit=crop"}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent flex items-end p-5 text-right" dir="rtl">
                <div>
                  <span className="material-symbols-outlined text-primary text-2xl mb-1 block">
                    {cat.icon || "category"}
                  </span>
                  <h3 className="font-headline-md text-base md:text-lg text-white font-bold group-hover:text-primary transition-colors">
                    {locale === "ar" ? cat.nameAr : cat.nameEn}
                  </h3>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Dynamic Offer Cards Grid */}
      {getOfferCards && getOfferCards().length > 0 && (
        <section className="py-20 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
          <div className="text-center mb-16">
            <span className="font-label-sm text-xs text-primary tracking-[0.2em] block mb-3 font-bold">
              {locale === "ar" ? "عروض حصرية لفترة محدودة" : "EXCLUSIVE BANNERS & OFFERS"}
            </span>
            <h3 className="font-headline-lg text-3xl text-on-surface mb-4 font-bold">
              {locale === "ar" ? "العروض المميزة والمختارات" : "Special Offers & Promotions"}
            </h3>
            <div className="w-24 h-0.5 bg-primary/30 mx-auto"></div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {getOfferCards().map((card) => (
              <div key={card.id} className="group relative overflow-hidden rounded-3xl border border-outline-variant/30 hover:border-primary/50 transition-all duration-500 shadow-lg aspect-[16/10] bg-surface-container flex flex-col justify-end">
                <img
                  alt={locale === "ar" ? card.titleAr : card.titleEn}
                  className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  src={card.image}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-8 text-right" dir="rtl">
                  <div>
                    {(locale === "ar" ? card.badgeAr : card.badgeEn) && (
                      <span className="bg-primary text-white text-[9px] font-bold px-3 py-1 rounded-full mb-3 inline-block font-sans">
                        {locale === "ar" ? card.badgeAr : card.badgeEn}
                      </span>
                    )}
                    <h4 className="font-headline-md text-xl text-white font-bold mb-2 transition-colors">
                      {locale === "ar" ? card.titleAr : card.titleEn}
                    </h4>
                    <p className="text-white/80 text-xs mb-4 max-w-sm">
                      {locale === "ar" ? card.descAr : card.descEn}
                    </p>
                    {card.link && (
                      <Link
                        href={card.link}
                        className="inline-flex items-center gap-1.5 text-xs text-primary font-bold hover:text-white transition-colors cursor-pointer"
                      >
                        <span>{locale === "ar" ? "اكتشفي المزيد" : "Explore Offer"}</span>
                        <span className="material-symbols-outlined text-[16px]">{locale === "ar" ? "arrow_back" : "arrow_forward"}</span>
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Featured Products Showcase */}
      <section className="py-24 bg-surface-container px-margin-mobile md:px-margin-desktop border-y border-outline-variant/20">
        <div className="max-w-container-max mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center mb-16 gap-6">
            <div className={`${locale === "ar" ? "text-right" : "text-left"}`}>
              <span className="font-label-sm text-xs text-primary tracking-[0.2em] block mb-2 font-bold">
                {t("featuredSubtitle")}
              </span>
              <h2 className="font-headline-lg text-3xl md:text-4xl text-on-surface font-bold">
                {t("featuredTitle")}
              </h2>
            </div>
            <Link
              href="/collections"
              className="inline-flex items-center gap-2 text-primary font-bold hover:underline"
            >
              <span>{locale === "ar" ? "عرض كامل المجموعة" : "View All Collection"}</span>
              <span className={`material-symbols-outlined ${locale === "ar" ? "rotate-0" : "rotate-180"}`}>arrow_back</span>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredProducts.slice(0, 4).map((product) => (
              <div
                key={product.id}
                className="group bg-background rounded-3xl overflow-hidden border border-outline-variant/30 hover:border-primary/50 transition-all duration-300 shadow-md flex flex-col justify-between"
              >
                <div className="relative aspect-[3/4] overflow-hidden bg-surface-container-highest">
                  {product.badge && (
                    <span className="absolute top-4 right-4 z-10 bg-primary text-white text-[10px] font-bold px-3 py-1 rounded-full shadow-md">
                      {product.badge}
                    </span>
                  )}
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className={`p-6 flex-1 flex flex-col justify-between ${locale === "ar" ? "text-right" : "text-left"}`}>
                  <div>
                    <h3 className="font-bold text-on-surface text-base mb-2 line-clamp-1">
                      {product.name}
                    </h3>
                    <div className="flex items-center gap-3 mb-6">
                      <span className="text-primary font-bold text-lg font-sans">
                        {product.price} {t("currency")}
                      </span>
                      {product.originalPrice && (
                        <span className="text-on-surface-variant/60 line-through text-xs font-sans">
                          {product.originalPrice} {t("currency")}
                        </span>
                      )}
                    </div>
                  </div>
                  <button
                    onClick={() => addToCart(product)}
                    className="w-full bg-primary/10 hover:bg-primary text-primary hover:text-white font-bold py-3 rounded-xl transition-colors duration-300 flex items-center justify-center gap-2 text-sm cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-base">shopping_bag</span>
                    <span>{t("addToCartBtn")}</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Story & Heritage Section */}
      <section id="about" className="py-28 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        <div className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center ${locale === "ar" ? "rtl text-right" : "ltr text-left"}`}>
          <div>
            <span className="font-label-sm text-xs text-primary uppercase tracking-[0.2em] mb-4 block font-bold">
              {t("storySubtitle")}
            </span>
            <h2 className="font-headline-lg text-3xl md:text-5xl text-on-surface mb-8 leading-tight font-bold">
              {t("storyTitle")}
            </h2>
            <p className="text-on-surface-variant font-body-md mb-8 leading-relaxed text-base md:text-lg">
              {t("storyDesc")}
            </p>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-primary text-2xl">auto_awesome</span>
                </div>
                <div>
                  <h4 className="font-bold text-lg text-on-surface mb-1">{t("storyFeature1Title")}</h4>
                  <p className="text-on-surface-variant text-sm leading-relaxed">{t("storyFeature1Desc")}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-primary text-2xl">history_edu</span>
                </div>
                <div>
                  <h4 className="font-bold text-lg text-on-surface mb-1">{t("storyFeature2Title")}</h4>
                  <p className="text-on-surface-variant text-sm leading-relaxed">{t("storyFeature2Desc")}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border border-outline-variant/30">
              <img
                src={getAsset("storyImage", "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=1000&auto=format&fit=crop")}
                alt="Heritage Story"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="bg-surface-container py-20 px-margin-mobile md:px-margin-desktop border-t border-outline-variant/20">
        <div className="max-w-2xl mx-auto text-center">
          <span className="material-symbols-outlined text-primary text-4xl mb-4">mail</span>
          <h2 className="font-headline-md text-2xl md:text-3xl text-on-surface mb-4 font-bold">
            {t("newsletterTitle")}
          </h2>
          <p className="text-on-surface-variant font-body-md mb-8 text-sm md:text-base leading-relaxed">
            {t("newsletterDesc")}
          </p>
          <form onSubmit={(e) => { e.preventDefault(); alert(t("successMsg")); }} className="flex flex-col sm:flex-row gap-3">
            <input
              type="email"
              required
              placeholder={t("newsletterPlaceholder")}
              className="flex-1 bg-background border border-outline-variant/60 focus:border-primary rounded-full px-6 py-3.5 text-sm outline-none"
            />
            <button
              type="submit"
              className="bg-primary text-white font-bold px-8 py-3.5 rounded-full hover:opacity-90 transition-all shadow-md cursor-pointer shrink-0"
            >
              {t("newsletterBtn")}
            </button>
          </form>
        </div>
      </section>

      <Footer />
    </div>
  );
}