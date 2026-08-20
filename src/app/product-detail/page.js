"use client";

import { useEffect, useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getProducts } from "@/utils/db";
import { useLanguage } from "@/context/LanguageContext";
import TamaraWidget from "@/components/TamaraWidget";

function ProductDetailContent() {
  const { locale, t } = useLanguage();
  const router = useRouter();
  const searchParams = useSearchParams();
  const [toast, setToast] = useState("");
  const [product, setProduct] = useState(null);
  const [productsList, setProductsList] = useState([]);
  const [activeImage, setActiveImage] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");

  const id = searchParams.get("id");

  useEffect(() => {
    const list = getProducts();
    setProductsList(list);

    // Find product by id, fallback to first product
    const found = list.find((p) => p.id === id) || list[0];
    if (found) {
      setProduct(found);
      setActiveImage(found.image);
      setSelectedSize(found.sizes ? found.sizes[0] : "One Size");
      setSelectedColor(found.colors ? found.colors[0] : "Default");
    }
  }, [id]);

  const addToCart = (prod, redirect = false) => {
    if (!prod) return;
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    
    // Create cart item with selected options
    const cartItem = {
      id: prod.id,
      name: prod.name,
      price: prod.price,
      image: prod.image,
      size: selectedSize,
      color: selectedColor,
      quantity: 1
    };

    const existing = cart.find(
      (item) =>
        item.id === cartItem.id &&
        item.size === cartItem.size &&
        item.color === cartItem.color
    );

    if (existing) {
      existing.quantity += 1;
    } else {
      cart.push(cartItem);
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    window.dispatchEvent(new Event("cartUpdated"));

    if (redirect) {
      router.push("/cart");
    } else {
      setToast(locale === "ar" ? `تم إضافة "${prod.name}" إلى السلة بنجاح!` : `Successfully added "${prod.enName || prod.name}" to cart!`);
      setTimeout(() => setToast(""), 3000);
    }
  };

  const getTranslatedColor = (col) => {
    if (!col) return "";
    const colorMap = {
      "ذهبي": "Gold",
      "كحلي": "Navy Blue",
      "أسود": "Black",
      "أحمر": "Red",
      "أبيض": "White",
      "سكري": "Off-white",
      "بيج": "Beige",
      "بني": "Brown",
      "رمادي": "Grey",
      "وردي": "Pink",
      "خردلي": "Mustard",
      "أخضر": "Green",
      "عسلي": "Honey",
      "خمري": "Burgundy",
      "زيتي": "Olive",
      "Default": "Default"
    };
    return locale === "ar" ? col : colorMap[col] || col;
  };

  const getTranslatedMaterial = (mat) => {
    if (!mat) return "";
    const mappings = {
      "حرير طبيعي 100%": "100% Natural Silk",
      "كريب كوري فاخر": "Premium Korean Crepe",
      "زيوت عطرية فرنسية وشرقية طبيعية": "Natural French & Oriental Perfume Oils",
      "فولاذ مقاوم للصدأ مطلي بذهب عيار 18": "18K Gold Plated Stainless Steel",
      "كتان أيرلندي طبيعي 100%": "100% Natural Irish Linen",
      "دهن عود سيوفي معتق أصلي": "Aged Authentic Sayoufi Oud Oil",
      "مزيج الهيل، الزعفران، خشب الصندل والعود": "Blend of Cardamom, Saffron, Sandalwood & Oud",
      "مزيج المسك والياسمين وخشب الكشمير": "Blend of Musk, Jasmine & Cashmere Wood",
      "نفحات البخور، الجلد الطبيعي، وخشب الأرز": "Notes of Incense, Natural Leather & Cedarwood",
      "الورد الطائفي، عنبر سائل، ومسك بودري": "Taif Rose, Liquid Amber & Powdery Musk",
      "بذور اللوز المر الطبيعية 100%": "100% Natural Bitter Almond Seeds",
      "شمع صويا طبيعي وزيوت مهدئة": "Natural Soy Wax & Calming Oils",
      "حليب النوق، عسل السدر الطبيعي، زيت زيتون عضوي": "Camel Milk, Pure Sidr Honey & Organic Olive Oil",
      "بابونج، لافندر، إكليل الجبل، وأوراق النعناع البري": "Chamomile, Lavender, Rosemary & Wild Peppermint Leaves",
      "حرير هندي طبيعي 100%": "100% Natural Indian Silk",
      "مخمل إيطالي ملكي دافئ": "Warm Royal Italian Velvet",
      "شيفون جافون فرنسي ناعم بمبطن حريري": "Soft French Javon Chiffon with Silk Lining",
      "كريب كوري بارد عالي الجودة": "High Quality Cold Korean Crepe",
      "جلد جمل طبيعي 100% وخيوط حريرية": "100% Natural Camel Leather & Silk Threads",
      "حرير طبيعي، لؤلؤ زراعي مستزرع، وقاعدة جلدية مريحة": "Natural Silk, Cultured Pearls, & Comfortable Leather Base",
      "زيوت بخور معتقة، ورد طائفي، وعنبر ذهبي نقي": "Aged Incense Oils, Taif Rose, & Pure Gold Amber",
      "مخمل كوري وألماني مع تطريز قصب": "Korean & German Velvet with Zari Embroidery",
      "حرير ياباني طبيعي وزري مذهب": "Natural Japanese Silk & Gilded Zari"
    };
    return mappings[mat] || mat;
  };

  const getTranslatedDescription = (prod) => {
    if (!prod) return "";
    return locale === "ar" ? prod.description : prod.enDescription || prod.description;
  };

  if (!product) {
    return (
      <div className="bg-surface text-on-surface min-h-screen flex items-center justify-center">
        <div className="text-center font-bold text-lg animate-pulse text-primary">
          {locale === "ar" ? "جاري تحميل تفاصيل المنتج..." : "Loading product details..."}
        </div>
      </div>
    );
  }

  // Get other items in the same category or random ones for "Complete the Look"
  const relatedItems = productsList
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, 4);

  const displayRelated = relatedItems.length > 0 
    ? relatedItems 
    : productsList.filter((p) => p.id !== product.id).slice(0, 4);

  // Gallery images array
  const gallery = product.images && product.images.length > 0 
    ? Array.from(new Set([product.image, ...product.images]))
    : [product.image];

  return (
    <div dir={locale === "ar" ? "rtl" : "ltr"} className="bg-surface text-on-surface font-body-md selection:bg-primary-container/30 min-h-screen">
      <Navbar />

      <main className={`max-w-container-max mx-auto pt-10 pb-section-gap px-margin-mobile md:px-margin-desktop mt-[72px]`}>
        {/* Breadcrumbs */}
        <nav className={`flex items-center gap-2 mb-12 opacity-60 ${locale === "ar" ? "text-right" : "text-left"}`}>
          <Link href="/" className="text-label-sm font-label-sm uppercase">
            {t("home")}
          </Link>
          <span className="material-symbols-outlined text-[14px]">
            {locale === "ar" ? "chevron_left" : "chevron_right"}
          </span>
          <Link href="/collections" className="text-label-sm font-label-sm uppercase">
            {t("store")}
          </Link>
          <span className="material-symbols-outlined text-[14px]">
            {locale === "ar" ? "chevron_left" : "chevron_right"}
          </span>
          <span className="text-label-sm font-label-sm uppercase text-primary font-bold">
            {locale === "ar" ? product.name : product.enName}
          </span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-gutter lg:gap-20">
          {/* Product Gallery */}
          <div className="lg:col-span-7 flex flex-col md:flex-row-reverse gap-4">
            <div className="flex-1 aspect-[4/5] overflow-hidden bg-surface-container-high relative rounded-lg border border-outline-variant/20 shadow-sm">
              <img
                className="w-full h-full object-cover transition-transform duration-1000 hover:scale-105"
                src={activeImage}
                alt={product.name}
              />
            </div>
            {gallery.length > 1 && (
              <div className="flex md:flex-col gap-4 overflow-x-auto scrollbar-hide md:w-28">
                {gallery.map((imgSrc, index) => (
                  <div
                    key={index}
                    onClick={() => setActiveImage(imgSrc)}
                    className={`flex-shrink-0 w-20 md:w-full aspect-[4/5] bg-surface-container cursor-pointer overflow-hidden transition-all rounded ${
                      activeImage === imgSrc
                        ? "border-2 border-primary"
                        : "opacity-60 hover:opacity-100 border-2 border-transparent"
                    }`}
                  >
                    <img
                      className="w-full h-full object-cover"
                      src={imgSrc}
                      alt={`${product.name} ${index + 1}`}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Product Details */}
          <div className={`lg:col-span-5 flex flex-col pt-4 ${locale === "ar" ? "text-right" : "text-left"}`}>
            <h1 className="font-headline-lg text-headline-lg text-on-surface mb-2">
              {locale === "ar" ? product.name : product.enName}
            </h1>
            <p className="font-body-md text-body-md text-on-surface-variant mb-6 uppercase tracking-[0.2em] opacity-70 font-sans">
              {product.enName || product.slug}
            </p>
            <div className="flex items-baseline gap-4 mb-8">
              {product.onSale && product.originalPrice ? (
                <div className="flex items-center gap-3">
                  <span className="text-headline-md font-headline-md text-primary font-sans text-2xl font-bold">
                    {product.price} {t("currency")}
                  </span>
                  <span className="line-through text-on-surface-variant/70 font-sans text-base">
                    {product.originalPrice} {t("currency")}
                  </span>
                  <span className="bg-red-600 text-white text-[10px] font-bold px-3 py-1 rounded-full shadow-md font-sans">
                    {locale === "ar" ? "خصم" : "SALE"}
                  </span>
                </div>
              ) : (
                <span className="text-headline-md font-headline-md text-primary font-sans">
                  {product.price} {t("currency")}
                </span>
              )}
            </div>
            
            <TamaraWidget price={product.price} locale={locale} />
            
            <p className="font-body-md text-body-md text-on-surface-variant leading-relaxed mb-10">
              {getTranslatedDescription(product)}
            </p>

            {/* Color Options */}
            {product.colors && product.colors.length > 0 && product.colors[0] !== "Default" && (
              <div className="mb-8">
                <span className="text-label-sm font-label-sm block mb-4 font-bold text-primary">
                  {locale === "ar" ? "اللون:" : "Color:"} <span className="font-body-md text-on-surface">{getTranslatedColor(selectedColor)}</span>
                </span>
                <div className="flex gap-4 flex-wrap">
                  {product.colors.map((color) => {
                    const colorCode = color.startsWith("#") ? color : (
                      {
                        "أسود": "#000000",
                        "أبيض": "#FFFFFF",
                        "بيج": "#F5F5DC",
                        "كحلي": "#000080",
                        "عنابي": "#800000",
                        "أخضر داكن": "#013220",
                        "ذهبي": "#D4AF37",
                        "فضي": "#C0C0C0"
                      }[color] || color
                    );
                    return (
                      <button
                        key={color}
                        title={getTranslatedColor(color)}
                        onClick={() => setSelectedColor(color)}
                        className={`w-10 h-10 rounded-full border-2 transition-transform flex items-center justify-center ${
                          selectedColor === color
                            ? "border-primary scale-110 shadow-lg"
                            : "border-outline-variant/30 hover:scale-110"
                        }`}
                        style={{ backgroundColor: colorCode }}
                      >
                        {selectedColor === color && (
                          <span className={`material-symbols-outlined text-[18px] ${colorCode === "#FFFFFF" || colorCode === "#F5F5DC" ? "text-black" : "text-white mix-blend-difference"}`}>
                            check
                          </span>
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Size Options */}
            {product.sizes && product.sizes.length > 0 && product.sizes[0] !== "One Size" && (
              <div className="mb-12">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-label-sm font-label-sm font-bold text-primary">
                    {locale === "ar" ? "المقاس:" : "Size:"} <span className="font-body-md text-on-surface">{selectedSize}</span>
                  </span>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`py-3 text-label-sm transition-all rounded cursor-pointer ${
                        selectedSize === size
                          ? "border-2 border-primary bg-primary/5 text-primary font-bold shadow-xs scale-105"
                          : "border border-outline-variant hover:border-primary"
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="flex flex-col gap-4 mb-16">
              <button
                onClick={() => addToCart(product)}
                className="w-full py-5 bg-primary text-on-primary font-bold text-label-sm uppercase tracking-widest hover:brightness-110 transition-all active:scale-[0.98] cursor-pointer rounded-full shadow-md animate-pulse"
              >
                {t("addToCartBtn")}
              </button>
              <button
                onClick={() => addToCart(product, true)}
                className="w-full py-5 border border-primary text-primary font-bold text-label-sm uppercase tracking-widest hover:bg-primary/5 transition-all active:scale-[0.98] cursor-pointer rounded-full"
              >
                {locale === "ar" ? "اشتري الآن" : "Buy Now"}
              </button>
            </div>

            {/* Accordions */}
            <div className="border-t border-outline-variant">
              <details className="group border-b border-outline-variant py-5" open>
                <summary className="list-none flex justify-between items-center cursor-pointer">
                  <span className="font-bold text-body-md">
                    {locale === "ar" ? "فلسفة القطعة" : "The Story"}
                  </span>
                  <span className="material-symbols-outlined group-open:rotate-180 transition-transform">
                    expand_more
                  </span>
                </summary>
                <div className="pt-4 pb-2 text-on-surface-variant leading-relaxed font-body-md opacity-90">
                  {locale === "ar" 
                    ? "تتميز هذه القطعة بالتفاصيل الدقيقة والزخارف المستوحاة من التراث السعودي العريق. صُممت بحرفية وجودة عالية لتخلد فخامة الماضي وتناسب هوية اليوم المتميزة."
                    : "This piece features fine details and motifs inspired by ancient Saudi heritage. Crafted with high quality to immortalize the luxury of the past and suit today's distinct identity."}
                </div>
              </details>
              {product.material && (
                <details className="group border-b border-outline-variant py-5">
                  <summary className="list-none flex justify-between items-center cursor-pointer">
                    <span className="font-bold text-body-md">
                      {locale === "ar" ? "الخامات والوزن" : "Materials"}
                    </span>
                    <span className="material-symbols-outlined group-open:rotate-180 transition-transform">
                      expand_more
                    </span>
                  </summary>
                  <div className="pt-4 pb-2 text-on-surface-variant leading-relaxed font-body-md opacity-90">
                    {locale === "ar" ? (
                      <>تم استخدام خام: <strong className="text-primary">{product.material}</strong> في حياكة وصناعة هذا المنتج الفاخر لضمان المتانة والراحة والجمالية المطلوبة.</>
                    ) : (
                      <>Material: <strong className="text-primary">{getTranslatedMaterial(product.material)}</strong> was used in weaving and making this luxury product to ensure durability, comfort, and aesthetics.</>
                    )}
                  </div>
                </details>
              )}
              <details className="group border-b border-outline-variant py-5">
                <summary className="list-none flex justify-between items-center cursor-pointer">
                  <span className="font-bold text-body-md">
                    {locale === "ar" ? "الشحن والإرجاع" : "Shipping & Returns"}
                  </span>
                  <span className="material-symbols-outlined group-open:rotate-180 transition-transform">
                    expand_more
                  </span>
                </summary>
                <div className="pt-4 pb-2 text-on-surface-variant leading-relaxed font-body-md opacity-90">
                  {locale === "ar"
                    ? "شحن مجاني لجميع مناطق المملكة للطلبات فوق 1,000 ريال. إمكانية الاسترجاع أو الاستبدال مجاناً خلال 7 أيام من الاستلام."
                    : "Free shipping within Saudi Arabia for orders over 1,000 SAR. Free returns or exchanges within 7 days of receipt."}
                </div>
              </details>
            </div>
          </div>
        </div>

        {/* Heritage Section */}
        <section className="mt-section-gap bg-surface-container-low px-margin-mobile md:px-margin-desktop py-24 -mx-margin-mobile md:-mx-margin-desktop rounded-3xl">
          <div className="max-w-container-max mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="relative order-2 lg:order-1">
              <div className="aspect-square bg-surface-container-high overflow-hidden border border-outline-variant/30 rounded-2xl">
                <img
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAy0S0J6k--OoMl78SNRPaif5D6iPksktYt7K_TtKkPpHFoG_uFiPCEctTl3mTndtMaFzMVf9vptL1fC7v_E2vR8e4U3v2gY5UctZ7ArtK-uX_ofzQkK54Rmu1dv9glpTg0NQ-MIZCtc0aECo1dE0oQqPzqMBBHfRfqY8mkm6Zj5S2WFtMP2CsTLUt71mUqqHuyRlHbA4B4nKScIdtKLDVG3EAwdiyOxwamJvSTJgfxx8tSxoN68IWQeElTlFF4HUDxCWGTaJPQmXs"
                  alt="Traditional Sadu weaving hands"
                />
              </div>
            <div className="absolute -bottom-8 -left-8 bg-primary-container/90 backdrop-blur-md p-8 hidden md:block border border-primary/20 rounded-xl">
              <span className="text-on-primary-container font-headline-md block mb-1 text-3xl font-bold font-sans">
                100%
              </span>
              <p className="text-label-sm uppercase font-bold text-on-primary-container tracking-wider">
                {locale === "ar" ? "بأيدي حرفيات سعوديات" : "By Saudi female artisans"}
              </p>
            </div>
          </div>
          <div className={`order-1 lg:order-2 ${locale === "ar" ? "text-right" : "text-left"}`}>
            <h2 className="font-headline-lg text-headline-lg mb-8">
              {locale === "ar" ? "حرفة السدو: تفاصيل تنبض بالحياة" : "Sadu Weaving: Details Pulsating with Life"}
            </h2>
            <p className="font-body-lg text-body-lg text-on-surface-variant mb-8 leading-relaxed opacity-90">
              {locale === "ar"
                ? "نفخر في \"حرفة\" بإعادة إحياء الفنون الحرفية واليدوية السعودية التقليدية من خلال قطعنا. يتم تطريز وحياكة كل قطعة يدوياً من قبل حرفيات ماهرات توارثن هذه المهنة أباً عن جد، لضمان أعلى مستويات الفخامة والارتباط بالهوية والوطن."
                : "At Hirfa, we are proud to revive traditional Saudi handcrafts and arts through our garments. Every piece is hand-woven and hand-embroidered by skilled Saudi female artisans who inherited this craft generation after generation, ensuring the highest standards of luxury and connection with our identity."}
            </p>
            <div className={`w-24 h-0.5 bg-primary mb-8 ${locale === "ar" ? "mr-0" : "ml-0"}`}></div>
            <ul className="space-y-6">
              <li className="flex items-center justify-start gap-4">
                <span className="material-symbols-outlined text-primary scale-110">
                  verified
                </span>
                <span className="font-bold text-on-surface">
                  {locale === "ar" ? "أصالة الخيوط والمواد وجودة لا تضاهى" : "Authentic threads & materials with unmatched quality"}
                </span>
              </li>
              <li className="flex items-center justify-start gap-4">
                <span className="material-symbols-outlined text-primary scale-110">
                  auto_awesome
                </span>
                <span className="font-bold text-on-surface">
                  {locale === "ar" ? "نقوش سعودية حصرية ومستوحاة" : "Exclusive & inspired Saudi motifs"}
                </span>
              </li>
              <li className="flex items-center justify-start gap-4">
                <span className="material-symbols-outlined text-primary scale-110">
                  eco
                </span>
                <span className="font-bold text-on-surface">
                  {locale === "ar" ? "صناعة وطنية مستدامة وواعية" : "Sustainable & conscious national craftsmanship"}
                </span>
              </li>
            </ul>
          </div>
          </div>
        </section>

        {/* Related Items "Complete the Look" */}
        <section className={`mt-section-gap ${locale === "ar" ? "text-right" : "text-left"}`}>
          <h2 className="font-headline-lg text-headline-lg mb-16 text-center">
            {locale === "ar" ? "أكملي إطلالتك" : "Complete Your Look"}
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-gutter lg:gap-8">
            {displayRelated.map((item) => (
              <div key={item.id} className="group cursor-pointer">
                <div className="aspect-[3/4] bg-surface-container overflow-hidden mb-6 relative rounded-xl border border-outline-variant/10 shadow-xs">
                  <Link href={`/product-detail?id=${item.id}`}>
                    <img
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                      src={item.image}
                      alt={locale === "ar" ? item.name : item.enName}
                    />
                  </Link>
                  <Link
                    href={`/product-detail?id=${item.id}`}
                    className="absolute bottom-4 left-4 right-4 py-3 bg-white/90 backdrop-blur-sm opacity-0 group-hover:opacity-100 transition-all duration-500 text-label-sm font-bold uppercase translate-y-4 group-hover:translate-y-0 text-center rounded shadow"
                  >
                    {t("detailsBtn")}
                  </Link>
                </div>
                <h3 className="font-bold text-body-md mb-1 text-center hover:text-primary">
                  <Link href={`/product-detail?id=${item.id}`}>
                    {locale === "ar" ? item.name : item.enName}
                  </Link>
                </h3>
                <p className="text-primary text-sm text-center font-sans font-bold">
                  {item.price} {t("currency")}
                </p>
              </div>
            ))}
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

export default function ProductDetail() {
  return (
    <Suspense fallback={
      <div className="bg-surface text-on-surface min-h-screen flex items-center justify-center">
        <div className="text-center font-bold text-lg animate-pulse text-primary">
          Loading...
        </div>
      </div>
    }>
      <ProductDetailContent />
    </Suspense>
  );
}
