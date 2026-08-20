"use client";

import { useEffect, useState, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getProducts } from "@/utils/db";
import { useLanguage } from "@/context/LanguageContext";

function SearchContent() {
  const { locale, t } = useLanguage();
  const searchParams = useSearchParams();
  const query = searchParams.get("q") || "";
  const [productsList, setProductsList] = useState([]);
  const [results, setResults] = useState([]);
  const [toast, setToast] = useState("");

  useEffect(() => {
    setProductsList(getProducts());
  }, []);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }

    const cleanQuery = query.toLowerCase().trim();
    const filtered = productsList.filter(
      (product) =>
        product.name.toLowerCase().includes(cleanQuery) ||
        (product.description && product.description.toLowerCase().includes(cleanQuery)) ||
        (product.enDescription && product.enDescription.toLowerCase().includes(cleanQuery)) ||
        (product.enName && product.enName.toLowerCase().includes(cleanQuery)) ||
        (product.category && product.category.toLowerCase().includes(cleanQuery)) ||
        (product.categoryAr && product.categoryAr.toLowerCase().includes(cleanQuery))
    );
    setResults(filtered);
  }, [query, productsList]);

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
    <div dir={locale === "ar" ? "rtl" : "ltr"} className="font-body-md text-body-md bg-surface text-on-surface min-h-screen">
      <Navbar />

      <main className={`mt-[72px] py-16 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto ${locale === "ar" ? "text-right" : "text-left"}`}>
        {/* Page Header */}
        <div className={`mb-16 border-b border-outline-variant/30 pb-6 ${locale === "ar" ? "text-right" : "text-left"}`}>
          <span className="font-label-sm text-primary tracking-widest block mb-2">
            {locale === "ar" ? "نتائج البحث" : "Search Results"}
          </span>
          <h1 className="font-headline-lg text-headline-lg text-on-surface">
            {locale === "ar" ? "نتائج البحث عن:" : "Search results for:"} <span className="text-primary-container font-serif italic">"{query}"</span>
          </h1>
          <p className="text-on-surface-variant text-sm mt-2">
            {locale === "ar" ? "تم العثور على" : "Found"} <span className="font-bold font-sans text-primary">{results.length}</span> {locale === "ar" ? "منتجات" : "products"}
          </p>
        </div>

        {/* Results Grid */}
        {results.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-6 gap-y-12">
            {results.map((product) => (
              <div key={product.id} className="group flex flex-col gap-6 cursor-pointer">
                <div className="aspect-[3/4] overflow-hidden relative bg-surface-container rounded-lg shadow-sm">
                  <Link href={`/product-detail?id=${product.id}`}>
                    <img
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                      src={product.image}
                      alt={locale === "ar" ? product.name : product.enName}
                    />
                  </Link>
                  {product.onSale && product.originalPrice && (
                    <div className="absolute top-4 left-4 bg-red-600 text-white px-3 py-1.5 text-[9px] font-bold rounded-full uppercase tracking-widest shadow-md z-10 font-sans">
                      {locale === "ar" ? "خصم" : "SALE"}
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  <button
                    onClick={() => addToCart(product)}
                    className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md text-on-surface py-3.5 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 font-label-sm uppercase tracking-widest flex items-center justify-center gap-2 rounded-sm shadow-xl cursor-pointer hover:bg-primary hover:text-white"
                  >
                    <span className="material-symbols-outlined text-[20px]">
                      shopping_bag
                    </span>
                    {t("addToCartBtn")}
                  </button>
                </div>
                <div className="text-center">
                  <span className="font-label-sm text-outline uppercase tracking-widest block mb-2 text-xs">
                    {locale === "ar" ? product.categoryAr : product.category}
                  </span>
                  <Link href={`/product-detail?id=${product.id}`}>
                    <h4 className="font-headline-md text-on-surface group-hover:text-primary transition-colors hover:underline text-lg">
                      {locale === "ar" ? product.name : product.enName}
                    </h4>
                  </Link>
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
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-24 bg-surface-container-low rounded-3xl border border-outline-variant/30 max-w-2xl mx-auto px-8">
            <span className="material-symbols-outlined text-outline text-7xl mb-6">
              search_off
            </span>
            <h2 className="font-headline-lg text-headline-lg text-primary mb-4">
              {locale === "ar" ? "لم نعثر على أي نتائج" : "No Results Found"}
            </h2>
            <p className="text-on-surface-variant/80 mb-10 max-w-md mx-auto">
              {locale === "ar"
                ? `عذراً، لم نجد أي منتج يطابق عبارة البحث "${query}". يرجى التحقق من الإملاء أو تجربة كلمات بحث أخرى مثل "عطور" أو "جلابية".`
                : `Sorry, we couldn't find any products matching the query "${query}". Please check the spelling or try other keywords like "perfume" or "jalabiya".`}
            </p>
            <Link
              href="/collections"
              className="inline-block bg-primary text-on-primary px-10 py-4 rounded-full font-label-sm uppercase tracking-widest hover:bg-primary/90 active:scale-95 transition-all shadow-lg"
            >
              {locale === "ar" ? "استكشفي المجموعات الكاملة" : "Explore Full Collections"}
            </Link>
          </div>
        )}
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

export default function Search() {
  const { locale } = useLanguage();
  return (
    <Suspense fallback={
      <div className="bg-surface text-on-surface min-h-screen flex items-center justify-center">
        <div className="text-center font-bold text-lg animate-pulse text-primary">
          {locale === "ar" ? "جاري البحث..." : "Searching..."}
        </div>
      </div>
    }>
      <SearchContent />
    </Suspense>
  );
}
