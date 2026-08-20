"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { addOrder, getProducts } from "@/utils/db";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useLanguage } from "@/context/LanguageContext";
import TamaraWidget, { TamaraBadge } from "@/components/TamaraWidget";

export default function Cart() {
  const { locale, t, paymentSettings } = useLanguage();
  const router = useRouter();
  const [paymentMethod, setPaymentMethod] = useState("mada");
  const [cartItems, setCartItems] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Discount states
  const [discountCode, setDiscountCode] = useState("");
  const [discountError, setDiscountError] = useState("");
  const [appliedDiscount, setAppliedDiscount] = useState(null);

  const handleApplyDiscount = () => {
    if (!discountCode) return;
    const cleanCode = discountCode.toUpperCase().trim();
    let codes = [
      { code: "WELCOME15", type: "percent", value: 15 },
      { code: "ERTH20", type: "percent", value: 20 },
      { code: "LUXURY30", type: "percent", value: 30 }
    ];
    try {
      const saved = localStorage.getItem("discount_codes");
      if (saved) codes = JSON.parse(saved);
    } catch (e) {}

    const found = codes.find(c => c.code.toUpperCase() === cleanCode);
    if (found) {
      setAppliedDiscount(found);
      setDiscountError("");
      setDiscountCode("");
    } else {
      setDiscountError(locale === "ar" ? "كود الخصم المدخل غير صحيح!" : "Invalid discount code!");
      setAppliedDiscount(null);
    }
  };

  useEffect(() => {
    const cart = JSON.parse(localStorage.getItem("cart") || "[]");
    setCartItems(cart);
    setIsLoaded(true);
  }, []);

  const saveCart = (newCart) => {
    setCartItems(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));
    window.dispatchEvent(new Event("cartUpdated"));
  };

  const getProductDetails = (item) => {
    const products = getProducts();
    const found = products.find(p => p.id === item.id);
    return found || item;
  };

  const updateQuantity = (index, qty) => {
    if (qty < 1) return;
    const newCart = [...cartItems];
    newCart[index].quantity = qty;
    saveCart(newCart);
  };

  const removeItem = (index) => {
    const newCart = cartItems.filter((_, i) => i !== index);
    saveCart(newCart);
  };

  // Calculations
  const subtotal = cartItems.reduce((sum, item) => sum + (item.price || 0) * (item.quantity || 1), 0);
  
  let discountAmount = 0;
  if (appliedDiscount) {
    if (appliedDiscount.type === "percent") {
      discountAmount = subtotal * (appliedDiscount.value / 100);
    } else if (appliedDiscount.type === "fixed") {
      discountAmount = appliedDiscount.value;
    }
  }

  const discountedSubtotal = Math.max(0, subtotal - discountAmount);
  const shipping = discountedSubtotal > 300 || discountedSubtotal === 0 ? 0 : 35;
  const vat = discountedSubtotal * 0.15;
  const total = discountedSubtotal + shipping + vat;

  // Sync applied discount with sessionStorage
  useEffect(() => {
    if (appliedDiscount) {
      sessionStorage.setItem("applied_discount", JSON.stringify(appliedDiscount));
    } else {
      sessionStorage.removeItem("applied_discount");
    }
  }, [appliedDiscount]);

  if (!isLoaded) {
    return (
      <div className="bg-[#0F1411] text-white min-h-screen flex items-center justify-center">
        <div className="text-center font-bold text-base animate-pulse text-[#D4AF37]">
          {locale === "ar" ? "جاري تحميل سلة المشتريات..." : "Loading shopping cart..."}
        </div>
      </div>
    );
  }

  return (
    <div dir={locale === "ar" ? "rtl" : "ltr"} className="bg-[#0F1411] text-white min-h-screen antialiased flex flex-col justify-between">
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 md:px-8 pt-36 pb-20 w-full">
        <div className="mb-8">
          <span className="text-[#D4AF37] font-bold text-xs tracking-widest uppercase block mb-1">
            {locale === "ar" ? "حقيبة التسوق الفاخرة" : "SHOPPING BAG"}
          </span>
          <h1 className="text-3xl md:text-4xl font-bold text-white">
            {locale === "ar" ? "سلة المشتريات" : "Shopping Cart"} ({cartItems.length})
          </h1>
        </div>

        {cartItems.length === 0 ? (
          <div className="text-center py-20 bg-[#141B16] rounded-3xl border border-white/10 shadow-2xl max-w-2xl mx-auto px-8">
            <span className="material-symbols-outlined text-[#D4AF37] text-7xl mb-4">
              shopping_bag
            </span>
            <h2 className="text-2xl font-bold text-white mb-2">
              {locale === "ar" ? "سلة مشترياتك فارغة حالياً" : "Your Shopping Cart is Empty"}
            </h2>
            <p className="text-white/60 text-xs mb-8 max-w-md mx-auto leading-relaxed">
              {locale === "ar"
                ? "استكشفي أروع التشكيلات التراثية الملكية من الجلابيات والعبايات والعطور الشرقية الفاخرة."
                : "Explore our royal heritage collections of jalabiyas, abayas, and rare oriental perfumes."}
            </p>
            <Link
              href="/collections"
              className="inline-flex items-center gap-2 bg-[#D4AF37] hover:bg-[#c5a028] text-[#0F1411] font-bold px-8 py-3.5 rounded-xl shadow-lg transition-all active:scale-95 text-xs"
            >
              <span>{locale === "ar" ? "تصفحي المنتجات الآن" : "Browse Collections"}</span>
              <span className="material-symbols-outlined text-sm">
                {locale === "ar" ? "arrow_back" : "arrow_forward"}
              </span>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Products List (Left in RTL, Right in LTR) */}
            <div className="lg:col-span-7 bg-[#141B16] border border-white/10 rounded-3xl p-6 md:p-8 space-y-6">
              <div className="flex justify-between items-center border-b border-white/10 pb-4">
                <h3 className="font-bold text-base text-white">
                  {locale === "ar" ? "المنتجات المختارة" : "Selected Items"}
                </h3>
                <span className="text-xs text-white/50">
                  {cartItems.length} {locale === "ar" ? "منتجات" : "items"}
                </span>
              </div>

              <div className="divide-y divide-white/5">
                {cartItems.map((item, index) => {
                  const details = getProductDetails(item);
                  const displayName = locale === "ar" ? details.name : details.enName || details.name;

                  return (
                    <div key={index} className="py-4 flex gap-4 items-center">
                      <div className="w-20 h-24 rounded-xl overflow-hidden bg-black/40 border border-white/10 shrink-0">
                        <img
                          src={item.image}
                          alt={displayName}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <h4 className="font-bold text-white text-sm mb-1">{displayName}</h4>
                          <div className="font-sans font-bold text-[#D4AF37] text-sm">
                            {item.price} ر.س
                          </div>
                        </div>

                        <div className="flex items-center justify-between mt-3">
                          <div className="flex items-center gap-2 bg-[#111713] border border-white/10 rounded-lg p-1">
                            <button
                              type="button"
                              onClick={() => updateQuantity(index, item.quantity - 1)}
                              className="w-6 h-6 rounded flex items-center justify-center text-xs text-white/70 hover:bg-white/10 hover:text-white"
                            >
                              -
                            </button>
                            <span className="text-xs font-bold font-sans px-2">{item.quantity}</span>
                            <button
                              type="button"
                              onClick={() => updateQuantity(index, item.quantity + 1)}
                              className="w-6 h-6 rounded flex items-center justify-center text-xs text-white/70 hover:bg-white/10 hover:text-white"
                            >
                              +
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => removeItem(index)}
                            className="text-red-400 hover:text-red-300 text-xs flex items-center gap-1 cursor-pointer"
                          >
                            <span className="material-symbols-outlined text-sm">delete</span>
                            <span>{locale === "ar" ? "حذف" : "Remove"}</span>
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Tamara installment widget */}
              <div className="pt-4 border-t border-white/10">
                <TamaraWidget price={total} />
              </div>
            </div>

            {/* Order Summary & Checkout (Right in RTL) */}
            <div className="lg:col-span-5 bg-[#141B16] border border-white/10 rounded-3xl p-6 md:p-8 space-y-6">
              <h3 className="font-bold text-base text-white border-b border-white/10 pb-4">
                {locale === "ar" ? "ملخص الطلب" : "Order Summary"}
              </h3>

              {/* Coupon Form */}
              <div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={discountCode}
                    onChange={(e) => setDiscountCode(e.target.value)}
                    placeholder={locale === "ar" ? "كود الخصم (مثال: WELCOME15)" : "Discount Code"}
                    className="flex-1 bg-[#111713] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-xs text-white outline-none font-sans uppercase"
                  />
                  <button
                    type="button"
                    onClick={handleApplyDiscount}
                    className="bg-[#D4AF37] hover:bg-[#c5a028] text-[#0F1411] font-bold px-4 py-2.5 rounded-xl text-xs cursor-pointer shrink-0"
                  >
                    {locale === "ar" ? "تطبيق" : "Apply"}
                  </button>
                </div>
                {discountError && (
                  <p className="text-red-400 text-xs mt-2 font-bold">{discountError}</p>
                )}
                {appliedDiscount && (
                  <div className="mt-2 text-xs text-emerald-400 flex items-center justify-between bg-emerald-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-xl">
                    <span>{locale === "ar" ? `تم تفعيل كود الخصم: ${appliedDiscount.code}` : `Applied: ${appliedDiscount.code}`}</span>
                    <button
                      type="button"
                      onClick={() => setAppliedDiscount(null)}
                      className="text-red-400 underline font-bold"
                    >
                      {locale === "ar" ? "إلغاء" : "Remove"}
                    </button>
                  </div>
                )}
              </div>

              {/* Price Details */}
              <div className="space-y-3 text-xs border-t border-white/10 pt-4">
                <div className="flex justify-between text-white/70">
                  <span>{locale === "ar" ? "المجموع الفرعي" : "Subtotal"}</span>
                  <span className="font-sans font-bold text-white">{subtotal.toLocaleString()} ر.س</span>
                </div>

                {appliedDiscount && (
                  <div className="flex justify-between text-emerald-400 font-bold">
                    <span>{locale === "ar" ? "خصم الكوبون" : "Coupon Discount"}</span>
                    <span className="font-sans">-{discountAmount.toLocaleString()} ر.س</span>
                  </div>
                )}

                <div className="flex justify-between text-white/70">
                  <span>{locale === "ar" ? "الشحن والتوصيل" : "Shipping"}</span>
                  <span className="font-sans font-bold text-white">
                    {shipping === 0 ? (locale === "ar" ? "مجاني ✨" : "Free ✨") : `${shipping} ر.س`}
                  </span>
                </div>

                <div className="flex justify-between text-white/70">
                  <span>{locale === "ar" ? "ضريبة القيمة المضافة (15%)" : "VAT (15%)"}</span>
                  <span className="font-sans font-bold text-white">{vat.toFixed(2)} ر.س</span>
                </div>

                <div className="border-t border-white/10 pt-3 flex justify-between items-center">
                  <span className="font-bold text-sm text-white">{locale === "ar" ? "الإجمالي الكلي" : "Total Amount"}</span>
                  <span className="font-sans font-bold text-xl text-[#D4AF37]">{total.toFixed(2)} ر.س</span>
                </div>
              </div>

              {/* Proceed to Checkout Button */}
              <Link
                href="/checkout"
                className="w-full bg-[#D4AF37] hover:bg-[#c5a028] text-[#0F1411] font-bold py-4 rounded-xl shadow-lg transition-all active:scale-95 flex items-center justify-center gap-2 text-sm text-center"
              >
                <span>{locale === "ar" ? "الانتقال لصفحة إتمام الدفع" : "Proceed to Checkout"}</span>
                <span className="material-symbols-outlined text-sm">
                  {locale === "ar" ? "arrow_back" : "arrow_forward"}
                </span>
              </Link>

              <div className="text-center text-[10px] text-white/40 flex items-center justify-center gap-2">
                <span className="material-symbols-outlined text-sm text-emerald-400">verified_user</span>
                <span>{locale === "ar" ? "جميع المعاملات مشفرة وآمنة تماماً وفق المعايير السعودية" : "Encrypted & 100% Secure Checkout"}</span>
              </div>
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
