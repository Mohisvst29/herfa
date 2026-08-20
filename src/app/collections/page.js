"use client";

import { useEffect, useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getProducts } from "@/utils/db";
import { useLanguage } from "@/context/LanguageContext";

function CollectionsContent() {
  const { locale, t } = useLanguage();
  const searchParams = useSearchParams();
  const [productsList, setProductsList] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [toast, setToast] = useState("");
  
  // Filter states
  const [selectedCats, setSelectedCats] = useState({
    jalabiyas: false,
    abayas: false,
    accessories: false,
    perfumes: false,
    "natural-care": false
  });
  const [priceRange, setPriceRange] = useState(5000);
  const [selectedMaterial, setSelectedMaterial] = useState("");
  const [sortBy, setSortBy] = useState("newest");

  // Load products and initialize category from URL query
  useEffect(() => {
    const list = getProducts();
    setProductsList(list);

    const catParam = searchParams.get("cat");
    if (catParam) {
      setSelectedCats(prev => ({
        ...prev,
        [catParam]: true
      }));
    } else {
      // Default: show all
      setSelectedCats({
        jalabiyas: true,
        abayas: true,
        accessories: true,
        perfumes: true,
        "natural-care": true
      });
    }
  }, [searchParams]);

  // Apply filters
  useEffect(() => {
    let result = [...productsList];

    // 1. Category Filter
    const activeCats = Object.keys(selectedCats).filter(cat => selectedCats[cat]);
    if (activeCats.length > 0 && activeCats.length < Object.keys(selectedCats).length) {
      result = result.filter(p => activeCats.includes(p.category));
    } else if (activeCats.length === 0) {
      // If nothing checked, show nothing
      result = [];
    }

    // 2. Price Filter
    result = result.filter(p => p.price <= priceRange);

    // 3. Material Filter
    if (selectedMaterial) {
      result = result.filter(p => p.material && p.material.includes(selectedMaterial));
    }

    // 4. Sort
    if (sortBy === "newest") {
      // default products are in newest order
    } else if (sortBy === "price-asc") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      result.sort((a, b) => b.price - a.price);
    }

    setFilteredProducts(result);
  }, [productsList, selectedCats, priceRange, selectedMaterial, sortBy]);

  const toggleCategory = (cat) => {
    setSelectedCats(prev => ({
      ...prev,
      [cat]: !prev[cat]
    }));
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
    setToast(`تم إضافة "${product.name}" إلى السلة بنجاح!`);
    setTimeout(() => setToast(""), 3000);
  };

  const handleMaterialClick = (material) => {
    if (selectedMaterial === material) {
      setSelectedMaterial(""); // Toggle off
    } else {
      setSelectedMaterial(material);
    }
  };

  return (
    <div dir={locale === "ar" ? "rtl" : "ltr"} className="font-body-md text-body-md overflow-x-hidden bg-surface text-on-surface">
      <Navbar />

      <main className="mt-[72px]">
        {/* Hero Header */}
        <section className="relative h-[380px] flex items-center overflow-hidden">
          <div className="absolute inset-0 z-0">
            <img
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuD8x5nol237CUg2Fh7tL5T-Ml5t7xOOySzlz7WLeYrB1N2lzU-e56SZM1NYkTWhf6E-78wHXdLea5gzbYW8iMuAlpZBcArXFcNXSl9N-d7TMJ1eStC1VOfYhnajqfGCTaftOb6ugzLSVogvDwjX4LYJMCd11xnHVoendlrBMeWCktbzkDxASS-VmhotsSyRht3qrhFtXvSkRBI2c6y7MpJE9Pw7DQeRWb_tjK_DNAfe5LzukWjqdW0S4iN2W2NgB3zi9_1PlDE2r4o"
              alt={locale === "ar" ? "المجموعات الكاملة" : "Full Collections"}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/40 to-transparent"></div>
          </div>
          <div className={`container mx-auto px-margin-mobile md:px-margin-desktop relative z-10 ${locale === "ar" ? "rtl" : "ltr"}`}>
            <nav className="flex mb-6 gap-2 text-label-sm font-label-sm text-outline uppercase tracking-widest">
              <Link href="/" className="hover:text-primary transition-colors">
                {t("home")}
              </Link>
              <span className="opacity-50">/</span>
              <span className="text-primary font-bold">{locale === "ar" ? "المجموعات الكاملة" : "Full Collections"}</span>
            </nav>
            <h2 className="font-display-lg text-headline-lg-mobile md:text-display-lg text-on-surface mb-4 leading-tight">
              {locale === "ar" ? "المجموعات الكاملة" : "Full Collections"}
            </h2>
            <p className="font-body-lg text-on-surface-variant max-w-2xl leading-relaxed">
              {locale === "ar" 
                ? "استكشفي فخامة التراث السعودي في تصاميم عصرية تجمع بين الأصالة والابتكار. قطع مختارة بعناية لتعبر عن شخصيتك المتفردة."
                : "Explore the luxury of Saudi heritage in modern designs that combine authenticity and innovation. Carefully selected pieces to express your unique personality."}
            </p>
          </div>
        </section>

        {/* Filters & Content */}
        <section className={`px-margin-mobile md:px-margin-desktop py-16 max-w-container-max mx-auto ${locale === "ar" ? "rtl" : "ltr"}`}>
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 items-start">
            {/* Advanced Filters Desktop */}
            <aside className="hidden lg:block sticky top-28 space-y-10">
              <div>
                <h3 className={`font-headline-md text-on-surface mb-6 border-primary pr-4 ${locale === "ar" ? "border-r-4 pr-4 pl-0" : "border-l-4 pl-4 pr-0"}`}>
                  {locale === "ar" ? "الفئات" : "Categories"}
                </h3>
                <div className="space-y-4">
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <input
                      className="form-checkbox h-4 w-4 text-primary border-outline-variant rounded-sm focus:ring-primary transition-all cursor-pointer"
                      type="checkbox"
                      checked={selectedCats.jalabiyas}
                      onChange={() => toggleCategory("jalabiyas")}
                    />
                    <span className="font-body-md text-on-surface-variant group-hover:text-primary transition-colors">
                      {locale === "ar" ? "الجلايبات" : "Jalabiyas"}
                    </span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <input
                      className="form-checkbox h-4 w-4 text-primary border-outline-variant rounded-sm focus:ring-primary transition-all cursor-pointer"
                      type="checkbox"
                      checked={selectedCats.abayas}
                      onChange={() => toggleCategory("abayas")}
                    />
                    <span className="font-body-md text-on-surface-variant group-hover:text-primary transition-colors">
                      {locale === "ar" ? "العبايات" : "Abayas"}
                    </span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <input
                      className="form-checkbox h-4 w-4 text-primary border-outline-variant rounded-sm focus:ring-primary transition-all cursor-pointer"
                      type="checkbox"
                      checked={selectedCats.accessories}
                      onChange={() => toggleCategory("accessories")}
                    />
                    <span className="font-body-md text-on-surface-variant group-hover:text-primary transition-colors">
                      {locale === "ar" ? "الإكسسوارات" : "Accessories"}
                    </span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <input
                      className="form-checkbox h-4 w-4 text-primary border-outline-variant rounded-sm focus:ring-primary transition-all cursor-pointer"
                      type="checkbox"
                      checked={selectedCats.perfumes}
                      onChange={() => toggleCategory("perfumes")}
                    />
                    <span className="font-body-md text-on-surface-variant group-hover:text-primary transition-colors">
                      {t("perfumes")}
                    </span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer group">
                    <input
                      className="form-checkbox h-4 w-4 text-primary border-outline-variant rounded-sm focus:ring-primary transition-all cursor-pointer"
                      type="checkbox"
                      checked={selectedCats["natural-care"]}
                      onChange={() => toggleCategory("natural-care")}
                    />
                    <span className="font-body-md text-on-surface-variant group-hover:text-primary transition-colors">
                      {locale === "ar" ? "العناية الطبيعية" : "Natural Care"}
                    </span>
                  </label>
                </div>
              </div>

              <div className="sadu-border border-b border-outline-variant/30"></div>

              <div>
                <h3 className={`font-headline-md text-on-surface mb-6 border-primary pr-4 ${locale === "ar" ? "border-r-4 pr-4 pl-0" : "border-l-4 pl-4 pr-0"}`}>
                  {locale === "ar" ? "السعر الأقصى" : "Max Price"}: <span className="font-sans font-bold text-primary">{priceRange} {t("currency")}</span>
                </h3>
                <div className="px-2">
                  <input
                    className="w-full h-1 bg-surface-container-high accent-primary appearance-none cursor-pointer rounded-full"
                    max="5000"
                    min="100"
                    type="range"
                    value={priceRange}
                    onChange={(e) => setPriceRange(Number(e.target.value))}
                  />
                  <div className="flex justify-between mt-4 font-label-sm text-outline">
                    <span className="bg-surface-container px-2 py-1 rounded font-sans">
                      100 {t("currency")}
                    </span>
                    <span className="bg-surface-container px-2 py-1 rounded font-sans">
                      5000 {t("currency")}
                    </span>
                  </div>
                </div>
              </div>

              <div className="sadu-border border-b border-outline-variant/30"></div>

              <div>
                <h3 className={`font-headline-md text-on-surface mb-6 border-primary pr-4 ${locale === "ar" ? "border-r-4 pr-4 pl-0" : "border-l-4 pl-4 pr-0"}`}>
                  {locale === "ar" ? "الخامة" : "Material"}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {(locale === "ar" 
                    ? ["حرير", "قطن", "كتان", "مخمل", "كريب", "جلد"]
                    : ["Silk", "Cotton", "Linen", "Velvet", "Crepe", "Leather"]
                  ).map((material, idx) => {
                    const materialsAr = ["حرير", "قطن", "كتان", "مخمل", "كريب", "جلد"];
                    const matAr = materialsAr[idx];
                    return (
                      <button
                        key={material}
                        onClick={() => handleMaterialClick(matAr)}
                        className={`px-5 py-2.5 text-label-sm rounded-full transition-all cursor-pointer ${
                          selectedMaterial === matAr
                            ? "bg-primary text-on-primary font-bold shadow-md scale-105"
                            : "bg-surface-container-high text-on-surface-variant hover:bg-primary-container hover:text-on-primary-container"
                        }`}
                      >
                        {material}
                      </button>
                    );
                  })}
                </div>
              </div>
            </aside>

            {/* Product Grid Area */}
            <div className="lg:col-span-3">
              <div className="flex flex-col sm:flex-row justify-between items-center mb-12 gap-6 bg-surface-container-low p-4 rounded-xl">
                <p className="font-body-md text-on-surface-variant">
                  {locale === "ar" ? "عرض" : "Showing"} <span className="font-bold text-on-surface font-sans">{filteredProducts.length}</span> {locale === "ar" ? "منتجات" : "products"}
                </p>
                <div className="flex items-center gap-4">
                  <span className="font-label-sm text-outline uppercase tracking-wider">
                    {locale === "ar" ? "ترتيب حسب:" : "Sort by:"}
                  </span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="bg-transparent border-none font-body-md text-on-surface focus:ring-0 cursor-pointer pr-8 py-1 pl-2 text-primary font-bold"
                  >
                    <option value="newest">{locale === "ar" ? "الأحدث أولاً" : "Newest first"}</option>
                    <option value="price-asc">{locale === "ar" ? "السعر: من الأقل" : "Price: Low to High"}</option>
                    <option value="price-desc">{locale === "ar" ? "السعر: من الأعلى" : "Price: High to Low"}</option>
                  </select>
                </div>
              </div>

              {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-y-16 gap-x-8">
                  {filteredProducts.map((product) => (
                    <Link
                      key={product.id}
                      href={`/product-detail?id=${product.id}`}
                      className="group flex flex-col gap-6 cursor-pointer fade-in-card bg-surface-container/60 p-4 rounded-2xl border border-outline-variant/20 hover:border-primary/40 transition-all duration-500 luxury-card-hover hover:no-underline shadow-xs"
                    >
                      <div className="aspect-[3/4] overflow-hidden relative bg-surface-container rounded-lg shadow-sm">
                        <img
                          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                          src={product.image}
                          alt={locale === "ar" ? product.name : product.enName}
                        />
                        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                        <button
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            addToCart(product);
                          }}
                          className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md text-on-surface py-3.5 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 font-label-sm uppercase tracking-widest flex items-center justify-center gap-2 rounded-sm shadow-xl cursor-pointer hover:bg-primary hover:text-white"
                        >
                          <span className="material-symbols-outlined text-[20px]">
                            shopping_bag
                          </span>
                          {t("addToCartBtn")}
                        </button>
                        {product.featured && (
                          <div className="absolute top-4 right-4 bg-primary text-on-primary px-4 py-1.5 text-[10px] font-bold rounded-full uppercase tracking-widest shadow-lg">
                            {t("featuredBadge")}
                          </div>
                        )}
                        {product.onSale && product.originalPrice && (
                          <div className="absolute top-4 left-4 bg-red-600 text-white px-3 py-1.5 text-[10px] font-bold rounded-full uppercase tracking-widest shadow-lg z-10 font-sans">
                            {locale === "ar" ? "خصم" : "SALE"}
                          </div>
                        )}
                      </div>
                      <div className="text-center">
                        <span className="font-label-sm text-outline uppercase tracking-widest block mb-2 text-xs">
                          {locale === "ar" ? product.categoryAr : product.category}
                        </span>
                        <h4 className="font-headline-md text-on-surface group-hover:text-primary transition-colors hover:underline text-lg font-bold">
                          {locale === "ar" ? product.name : product.enName}
                        </h4>
                        {product.onSale && product.originalPrice ? (
                          <p className="flex justify-center items-center gap-2 mt-2">
                            <span className="text-primary font-bold text-lg font-sans">
                              {product.price} {t("currency")}
                            </span>
                            <span className="line-through text-on-surface-variant/70 font-sans text-xs">
                              {product.originalPrice} {t("currency")}
                            </span>
                          </p>
                        ) : (
                          <p className="text-primary font-bold mt-2 text-lg font-sans">
                            {product.price} {t("currency")}
                          </p>
                        )}
                      </div>
                    </Link>
                  ))}
                </div>
              ) : (
                <div className="text-center py-20 bg-surface-container-low rounded-2xl border border-outline-variant/20 shadow-inner">
                  <span className="material-symbols-outlined text-outline text-6xl mb-4">
                    sentiment_dissatisfied
                  </span>
                  <p className="text-on-surface-variant font-body-lg">
                    {locale === "ar" ? "لا توجد منتجات تطابق خيارات التصفية المحددة." : "No products match the selected filters."}
                  </p>
                </div>
              )}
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

export default function Collections() {
  const { locale } = useLanguage();
  return (
    <Suspense fallback={
      <div className="bg-surface text-on-surface min-h-screen flex items-center justify-center">
        <div className="text-center font-bold text-lg animate-pulse text-primary">
          {locale === "ar" ? "جاري تحميل المتجر..." : "Loading store..."}
        </div>
      </div>
    }>
      <CollectionsContent />
    </Suspense>
  );
}
