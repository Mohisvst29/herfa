"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { addOrder } from "@/utils/db";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useLanguage } from "@/context/LanguageContext";
import TamaraWidget, { TamaraBadge } from "@/components/TamaraWidget";

export default function CheckoutPage() {
  const { locale, t, paymentSettings: contextPayments } = useLanguage();
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [discountCode, setDiscountCode] = useState("");
  const [appliedDiscount, setAppliedDiscount] = useState(null);
  const [discountError, setDiscountError] = useState("");
  
  const [paymentMethod, setPaymentMethod] = useState("mada");
  const [stcPhone, setStcPhone] = useState("");

  const router = useRouter();

  // Form State
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    city: "الرياض",
    address: "",
    postalCode: "",
    notes: "",
  });

  useEffect(() => {
    const savedCart = JSON.parse(localStorage.getItem("cart") || "[]");
    setCartItems(savedCart);
    setLoading(false);

    // Read stored applied discount if passed from cart
    try {
      const stored = sessionStorage.getItem("applied_discount");
      if (stored) setAppliedDiscount(JSON.parse(stored));
    } catch (e) {}
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleApplyCoupon = (e) => {
    e.preventDefault();
    setDiscountError("");
    const code = discountCode.trim().toUpperCase();
    if (!code) return;

    let validCoupons = [
      { code: "WELCOME15", type: "percent", value: 15 },
      { code: "ERTH20", type: "percent", value: 20 },
      { code: "LUXURY30", type: "percent", value: 30 }
    ];

    try {
      const saved = localStorage.getItem("discount_codes");
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.length > 0) validCoupons = parsed;
      }
    } catch (e) {}

    const found = validCoupons.find((c) => c.code.toUpperCase() === code);
    if (found) {
      setAppliedDiscount(found);
      setDiscountCode("");
    } else {
      setDiscountError(locale === "ar" ? "كوبون الخصم غير صالح" : "Invalid coupon code");
    }
  };

  // Calculations
  const subtotal = cartItems.reduce((acc, item) => acc + (item.price || 0) * (item.quantity || 1), 0);

  let discountAmount = 0;
  if (appliedDiscount) {
    if (appliedDiscount.type === "percent") {
      discountAmount = (subtotal * appliedDiscount.value) / 100;
    } else if (appliedDiscount.type === "fixed") {
      discountAmount = appliedDiscount.value;
    }
  }

  const discountedSubtotal = Math.max(0, subtotal - discountAmount);
  const shipping = discountedSubtotal > 300 || discountedSubtotal === 0 ? 0 : 35;
  const vat = discountedSubtotal * 0.15;
  const total = discountedSubtotal + shipping + vat;

  const handleSubmitOrder = (e) => {
    e.preventDefault();
    if (cartItems.length === 0) return;

    const newOrder = {
      id: `HIRFA-${Math.floor(1000 + Math.random() * 9000)}`,
      date: new Date().toISOString(),
      customer: { ...formData },
      items: cartItems.map((item) => ({
        id: item.id,
        name: item.name || "منتج حرفة",
        price: item.price,
        quantity: item.quantity,
        image: item.image,
      })),
      subtotal,
      discount: discountAmount,
      discountCode: appliedDiscount?.code || "",
      shipping,
      vat,
      total,
      paymentMethod,
      status: "pending",
    };

    addOrder(newOrder);
    localStorage.removeItem("cart");
    sessionStorage.removeItem("applied_discount");
    window.dispatchEvent(new Event("cartUpdated"));

    router.push(`/order-success?id=${newOrder.id}`);
  };

  // Render official badges for payment gateways
  const renderPaymentBadge = (method) => {
    switch (method) {
      case "mada":
        return (
          <div className="h-7 px-2.5 bg-white rounded border border-gray-200 flex items-center justify-center shadow-xs">
            <span className="font-sans font-black text-sm text-[#007A3D] tracking-wider">mada</span>
            <span className="w-1.5 h-1.5 rounded-full bg-[#00A3E0] ml-0.5"></span>
          </div>
        );
      case "apple":
        return (
          <div className="h-7 px-3 bg-black text-white rounded flex items-center justify-center font-sans text-xs font-bold gap-1 shadow-xs">
            <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 170 170">
              <path d="M150.37 130.25c-2.45 5.66-5.35 10.87-8.71 15.66-4.58 6.53-8.33 11.05-11.22 13.56-4.48 4.12-9.28 6.23-14.42 6.35-3.69 0-8.14-1.05-13.32-3.18-5.19-2.12-9.97-3.17-14.34-3.17-4.58 0-9.49 1.05-14.75 3.17-5.26 2.13-9.5 3.24-12.74 3.35-4.35.13-9.16-1.9-14.42-6.08-3.7-3.08-7.7-7.93-12.01-14.54-6.08-9.35-10.9-19.78-14.46-31.29-3.56-11.51-5.34-22.38-5.34-32.61 0-14.04 3.56-25.75 10.68-35.13 7.12-9.38 16.03-14.37 26.68-14.97 3.69-.13 7.7.83 12.01 2.87 4.31 2.04 8.04 3.06 11.19 3.06 3.14 0 7.02-1.06 11.64-3.18 4.61-2.12 8.74-3.1 12.39-2.93 13.68.75 24.28 5.76 31.8 15.03-12.21 7.37-18.21 17.51-18.01 30.42.2 9.87 3.96 18.06 11.27 24.58 7.31 6.52 16.14 10.15 26.49 10.89-2.14 6.33-4.91 12.82-8.31 19.47zM119.22 32.65c0-7.23 2.65-13.91 7.95-20.03 5.3-6.12 11.75-9.84 19.35-11.16.82 7.08-1.57 13.79-7.18 20.13-5.61 6.34-12.32 10.02-20.12 11.06z"/>
            </svg>
            <span>Pay</span>
          </div>
        );
      case "credit":
        return (
          <div className="flex items-center gap-1.5">
            <span className="px-2 py-0.5 bg-[#1A1F71] text-white font-sans font-black text-[10px] rounded italic">VISA</span>
            <span className="px-2 py-0.5 bg-[#EB001B] text-white font-sans font-bold text-[10px] rounded">MC</span>
          </div>
        );
      case "tamara":
        return <TamaraBadge size="sm" lang={locale === "ar" ? "ar" : "en"} />;
      case "tabby":
        return (
          <div className="h-7 px-2.5 bg-[#3EFE8E] text-black font-black text-xs rounded-xl flex items-center justify-center tracking-tight shadow-xs">
            tabby
          </div>
        );
      case "stc_pay":
        return (
          <div className="h-7 px-2.5 bg-[#4F008C] text-white rounded-xl flex items-center justify-center font-sans text-xs font-bold shadow-xs">
            stc pay
          </div>
        );
      case "cod":
        return (
          <div className="h-7 px-2.5 bg-[#D4AF37]/15 text-[#D4AF37] border border-[#D4AF37]/30 rounded-xl flex items-center justify-center text-xs font-bold">
            <span className="material-symbols-outlined text-sm mr-1">local_shipping</span>
            <span>{locale === "ar" ? "عند الاستلام" : "COD"}</span>
          </div>
        );
      default:
        return null;
    }
  };

  const availablePaymentMethods = [
    { id: "mada", nameAr: "بطاقة مدى البنكية (Mada)", nameEn: "Mada Debit Card", enabled: contextPayments?.mada !== false },
    { id: "apple", nameAr: "Apple Pay", nameEn: "Apple Pay", enabled: contextPayments?.apple !== false },
    { id: "credit", nameAr: "بطاقة ائتمانية (فيزا / ماستركارد)", nameEn: "Credit Card (Visa / MC)", enabled: contextPayments?.credit !== false },
    { id: "tamara", nameAr: "تمارا (قسميها على 3 أو 4 دفعات)", nameEn: "Tamara (Split in 3 or 4)", enabled: contextPayments?.tamara !== false },
    { id: "tabby", nameAr: "تابي (قسميها على 4 دفعات بدون فوائد)", nameEn: "Tabby (Split in 4)", enabled: contextPayments?.tabby !== false },
    { id: "stc_pay", nameAr: "STC Pay الدفع الفوري", nameEn: "STC Pay Wallet", enabled: contextPayments?.stc_pay === true },
    { id: "cod", nameAr: "الدفع نقدياً عند الاستلام", nameEn: "Cash on Delivery", enabled: contextPayments?.cod !== false }
  ].filter(p => p.enabled);

  return (
    <div className={`min-h-screen bg-[#0F1411] text-white ${locale === "ar" ? "rtl" : "ltr"}`}>
      <Navbar />

      <main className="max-w-7xl mx-auto px-4 md:px-8 pt-36 pb-24">
        <div className={`mb-8 ${locale === "ar" ? "text-right" : "text-left"}`}>
          <span className="text-[#D4AF37] font-bold text-xs tracking-widest uppercase block mb-1">
            {locale === "ar" ? "بوابة الدفع الآمن والمشفر" : "SECURE CHECKOUT"}
          </span>
          <h1 className="text-3xl md:text-5xl text-white font-bold">
            {locale === "ar" ? "إتمام الشراء والدفع" : "Complete Purchase"}
          </h1>
        </div>

        {cartItems.length === 0 && !loading ? (
          <div className="bg-[#141B16] border border-white/10 rounded-3xl p-12 text-center max-w-xl mx-auto">
            <span className="material-symbols-outlined text-[#D4AF37] text-6xl mb-4">shopping_bag</span>
            <h2 className="text-2xl font-bold text-white mb-2">{locale === "ar" ? "سلة المشتريات فارغة" : "Your Cart is Empty"}</h2>
            <p className="text-white/60 text-xs mb-6">{locale === "ar" ? "الرجاء اختيار منتجات أولاً قبل التوجه لصفحة الدفع." : "Please add items to your cart before proceeding."}</p>
            <Link
              href="/collections"
              className="inline-flex items-center gap-2 bg-[#D4AF37] text-[#0F1411] font-bold px-8 py-3 rounded-xl text-xs"
            >
              <span>{locale === "ar" ? "تصفح التشكيلات" : "Browse Collections"}</span>
              <span className="material-symbols-outlined text-sm">{locale === "ar" ? "arrow_back" : "arrow_forward"}</span>
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmitOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Customer Details & Payment Options (8 Cols) */}
            <div className="lg:col-span-7 space-y-8">
              
              {/* 1. Customer Shipping Details */}
              <section className="bg-[#141B16] border border-white/10 p-6 md:p-8 rounded-3xl space-y-6">
                <div className="flex items-center gap-3 border-b border-white/10 pb-4">
                  <span className="w-8 h-8 rounded-full bg-[#D4AF37] text-[#0F1411] flex items-center justify-center font-bold text-sm">
                    1
                  </span>
                  <h3 className="text-lg font-bold text-white">
                    {locale === "ar" ? "معلومات الشحن والتوصيل" : "Shipping Address"}
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-white/80 mb-2">
                      {locale === "ar" ? "الاسم الأول *" : "First Name *"}
                    </label>
                    <input
                      type="text"
                      required
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleInputChange}
                      placeholder={locale === "ar" ? "سارة" : "Sarah"}
                      className="w-full bg-[#111713] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-3 text-xs text-white outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-white/80 mb-2">
                      {locale === "ar" ? "اسم العائلة *" : "Last Name *"}
                    </label>
                    <input
                      type="text"
                      required
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleInputChange}
                      placeholder={locale === "ar" ? "العتيبي" : "Al-Otaibi"}
                      className="w-full bg-[#111713] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-3 text-xs text-white outline-none"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-white/80 mb-2">
                      {locale === "ar" ? "رقم الجوال *" : "Phone Number *"}
                    </label>
                    <input
                      type="tel"
                      required
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="0501234567"
                      className="w-full bg-[#111713] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-3 text-xs text-white outline-none font-sans"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-white/80 mb-2">
                      {locale === "ar" ? "البريد الإلكتروني *" : "Email *"}
                    </label>
                    <input
                      type="email"
                      required
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="sarah@example.com"
                      className="w-full bg-[#111713] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-3 text-xs text-white outline-none font-sans"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-white/80 mb-2">
                      {locale === "ar" ? "المدينة *" : "City *"}
                    </label>
                    <select
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      className="w-full bg-[#111713] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-3 text-xs text-white outline-none"
                    >
                      {["الرياض", "جدة", "مكة المكرمة", "المدينة المنورة", "الدمام", "الخبر", "أبها", "الطائف", "تبوك", "حائل", "القصيم", "نجران", "جازان"].map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-white/80 mb-2">
                      {locale === "ar" ? "العنوان بالتفصيل (الحي، الشارع) *" : "Street Address *"}
                    </label>
                    <input
                      type="text"
                      required
                      name="address"
                      value={formData.address}
                      onChange={handleInputChange}
                      placeholder={locale === "ar" ? "حي النرجس، شارع الأمير فيصل" : "Al-Narjis, Prince Faisal St"}
                      className="w-full bg-[#111713] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-3 text-xs text-white outline-none"
                    />
                  </div>
                </div>
              </section>

              {/* 2. Payment Method Selector */}
              <section className="bg-[#141B16] border border-white/10 p-6 md:p-8 rounded-3xl space-y-6">
                <div className="flex items-center gap-3 border-b border-white/10 pb-4">
                  <span className="w-8 h-8 rounded-full bg-[#D4AF37] text-[#0F1411] flex items-center justify-center font-bold text-sm">
                    2
                  </span>
                  <h3 className="text-lg font-bold text-white">
                    {locale === "ar" ? "اختيار وسيلة الدفع" : "Payment Method"}
                  </h3>
                </div>

                <div className="space-y-3">
                  {availablePaymentMethods.map((method) => {
                    const isSelected = paymentMethod === method.id;
                    return (
                      <label
                        key={method.id}
                        className={`flex items-center justify-between p-4 rounded-2xl border cursor-pointer transition-all ${
                          isSelected
                            ? "bg-[#18221C] border-[#D4AF37] shadow-md ring-1 ring-[#D4AF37]"
                            : "bg-[#111713] border-white/10 hover:border-white/20"
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <input
                            type="radio"
                            name="paymentMethod"
                            value={method.id}
                            checked={isSelected}
                            onChange={() => setPaymentMethod(method.id)}
                            className="accent-[#D4AF37] w-4 h-4 cursor-pointer"
                          />
                          <span className="font-bold text-xs text-white">
                            {locale === "ar" ? method.nameAr : method.nameEn}
                          </span>
                        </div>
                        <div>{renderPaymentBadge(method.id)}</div>
                      </label>
                    );
                  })}
                </div>

                {/* Tamara Split Breakdown */}
                {paymentMethod === "tamara" && (
                  <div className="p-4 bg-[#111713] border border-[#D4AF37]/30 rounded-2xl animate-fade-in">
                    <TamaraWidget price={total} />
                  </div>
                )}

                {/* Tabby Split Breakdown */}
                {paymentMethod === "tabby" && (
                  <div className="p-4 bg-[#111713] border border-[#3EFE8E]/30 rounded-2xl animate-fade-in text-xs space-y-2">
                    <div className="flex items-center gap-2 text-[#3EFE8E] font-bold">
                      <span className="material-symbols-outlined text-base">payments</span>
                      <span>{locale === "ar" ? "التقسيط الميسر عبر تابي على 4 دفعات بدون أي رسوم" : "Tabby 4 interest-free payments"}</span>
                    </div>
                    <div className="text-white/70 font-sans">
                      {locale === "ar"
                        ? `ادفع ${(total / 4).toFixed(2)} ر.س اليوم، والباقي على 3 دفعات شهرية متساوية.`
                        : `Pay ${(total / 4).toFixed(2)} SAR today and the rest in 3 monthly installments.`}
                    </div>
                  </div>
                )}

                {/* STC Pay Input */}
                {paymentMethod === "stc_pay" && (
                  <div className="p-4 bg-[#111713] border border-[#4F008C]/40 rounded-2xl space-y-3 animate-fade-in">
                    <label className="block text-xs font-bold text-white/80">
                      {locale === "ar" ? "أدخلي رقم جوال محفظة STC Pay *" : "Enter STC Pay Mobile Number *"}
                    </label>
                    <input
                      type="tel"
                      required
                      value={stcPhone}
                      onChange={(e) => setStcPhone(e.target.value)}
                      placeholder="05XXXXXXXX"
                      className="w-full bg-[#0F1411] border border-white/15 focus:border-[#4F008C] rounded-xl px-4 py-3 text-xs text-white outline-none font-sans"
                    />
                  </div>
                )}
              </section>
            </div>

            {/* Sticky Order Summary Sidebar */}
            <aside className="lg:col-span-5">
              <div className="sticky top-32 bg-[#141B16] p-6 md:p-8 rounded-3xl border border-white/10 shadow-2xl space-y-6">
                <h3 className="text-lg font-bold text-white border-b border-white/10 pb-4">
                  {locale === "ar" ? "ملخص الطلب" : "Order Summary"}
                </h3>

                {/* Items List */}
                <div className="space-y-3 max-h-64 overflow-y-auto pr-1 divide-y divide-white/5">
                  {cartItems.map((item, idx) => (
                    <div key={idx} className="pt-3 first:pt-0 flex gap-3 items-center">
                      <div className="w-14 h-16 bg-black/40 rounded-xl overflow-hidden shrink-0 border border-white/10">
                        <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 flex flex-col justify-between">
                        <h4 className="font-bold text-white text-xs line-clamp-1">{item.name}</h4>
                        <div className="flex justify-between items-center text-xs mt-1">
                          <span className="text-[#D4AF37] font-bold font-sans">{item.price} ر.س</span>
                          <span className="text-white/50 text-[10px] font-sans">×{item.quantity}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Coupon Code Input */}
                <div className="pt-2">
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={discountCode}
                      onChange={(e) => setDiscountCode(e.target.value)}
                      placeholder={locale === "ar" ? "كود الخصم (مثال: WELCOME15)" : "Coupon (e.g. WELCOME15)"}
                      className="flex-1 bg-[#111713] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-xs text-white outline-none font-sans uppercase font-bold"
                    />
                    <button
                      type="button"
                      onClick={handleApplyCoupon}
                      className="bg-[#D4AF37] hover:bg-[#c5a028] text-[#0F1411] font-bold px-4 py-2.5 rounded-xl text-xs cursor-pointer shrink-0"
                    >
                      {locale === "ar" ? "تطبيق" : "Apply"}
                    </button>
                  </div>
                  {discountError && <p className="text-xs text-red-400 font-bold mt-2">{discountError}</p>}
                  {appliedDiscount && (
                    <div className="mt-2 text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-xl p-2 flex items-center justify-between font-bold">
                      <span>{locale === "ar" ? `تم تفعيل خصم (${appliedDiscount.code})` : `Applied (${appliedDiscount.code})`}</span>
                      <button type="button" onClick={() => setAppliedDiscount(null)} className="text-red-400 underline cursor-pointer">
                        {locale === "ar" ? "إلغاء" : "Remove"}
                      </button>
                    </div>
                  )}
                </div>

                {/* Cost Breakdown */}
                <div className="space-y-3 text-xs border-t border-white/10 pt-4">
                  <div className="flex justify-between text-white/70">
                    <span>{locale === "ar" ? "المجموع الفرعي" : "Subtotal"}</span>
                    <span className="font-sans font-bold text-white">{subtotal.toLocaleString()} ر.س</span>
                  </div>
                  {appliedDiscount && (
                    <div className="flex justify-between text-emerald-400 font-bold">
                      <span>{locale === "ar" ? "قيمة الخصم" : "Discount"}</span>
                      <span className="font-sans font-bold">-{discountAmount.toLocaleString()} ر.س</span>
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
                    <span className="font-bold text-sm text-white">{locale === "ar" ? "الإجمالي الكلي" : "Grand Total"}</span>
                    <span className="font-sans font-bold text-xl text-[#D4AF37]">{total.toFixed(2)} ر.س</span>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#D4AF37] hover:bg-[#c5a028] text-[#0F1411] py-4 rounded-xl font-bold text-sm active:scale-95 transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer mt-4"
                >
                  <span>{locale === "ar" ? "تأكيد الطلب وإتمام الدفع" : "Confirm Order & Pay"}</span>
                  <span className="material-symbols-outlined text-sm">
                    {locale === "ar" ? "arrow_back" : "arrow_forward"}
                  </span>
                </button>
                <p className="text-center text-white/40 text-[10px] flex items-center justify-center gap-1.5">
                  <span className="material-symbols-outlined text-sm text-emerald-400">verified_user</span>
                  <span>{locale === "ar" ? "جميع المعاملات مشفرة وآمنة تماماً" : "Transactions are 100% encrypted & secure"}</span>
                </p>
              </div>
            </aside>
          </form>
        )}
      </main>

      <Footer />
    </div>
  );
}
