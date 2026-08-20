"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { getOrders } from "@/utils/db";

export default function TrackOrderPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [searched, setSearched] = useState(false);
  const [matchedOrders, setMatchedOrders] = useState([]);
  const [allOrders, setAllOrders] = useState([]);

  useEffect(() => {
    setAllOrders(getOrders() || []);
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    const query = searchQuery.trim().toLowerCase();
    const cleanQueryPhone = query.replace(/[^0-9]/g, "");

    const found = allOrders.filter((ord) => {
      const ordIdMatch = ord.id?.toLowerCase().includes(query);
      const trackingMatch = ord.trackingNumber?.toLowerCase().includes(query);
      const phoneClean = ord.customer?.phone?.replace(/[^0-9]/g, "") || "";
      const phoneMatch = cleanQueryPhone.length >= 4 && phoneClean.includes(cleanQueryPhone);

      return ordIdMatch || trackingMatch || phoneMatch;
    });

    setMatchedOrders(found);
    setSearched(true);
  };

  const getStepIndex = (status) => {
    switch (status) {
      case "pending": return 1;
      case "processing": return 2;
      case "shipped": return 3;
      case "delivered": return 4;
      case "cancelled": return 0;
      default: return 1;
    }
  };

  return (
    <div className="min-h-screen bg-[#fcfbf7] text-[#1e2b22] font-sans flex flex-col justify-between" dir="rtl">
      <Navbar />

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 py-12 md:py-16">
        
        {/* Header Title */}
        <div className="text-center mb-10">
          <span className="bg-[#D4AF37]/15 text-[#D4AF37] border border-[#D4AF37]/30 text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest inline-block mb-3">
            تتبع شحنتك المباشر 📦
          </span>
          <h1 className="text-3xl md:text-5xl font-extrabold text-[#1e2b22] mb-3">تتبع حركة طلبك وشحنتك</h1>
          <p className="text-slate-600 text-sm md:text-base max-w-xl mx-auto">
            أدخلي <strong>رقم الشحنة</strong> أو <strong>رقم الجوال المسجل</strong> أو <strong>رقم الطلب</strong> لمتابعة خط الشحن والتوصيل فورياً
          </p>
        </div>

        {/* Search Box */}
        <form onSubmit={handleSearch} className="bg-white border border-[#D4AF37]/30 rounded-3xl p-4 md:p-6 shadow-xl mb-12 max-w-2xl mx-auto">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-[#D4AF37] text-xl">
                local_shipping
              </span>
              <input
                type="text"
                required
                placeholder="أدخلي رقم الشحنة (مثال: SMSA-9988) أو رقم الجوال..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-[#fcfbf7] border border-slate-200 focus:border-[#D4AF37] rounded-2xl pr-12 pl-4 py-3.5 text-sm text-[#1e2b22] outline-none font-bold"
              />
            </div>
            <button
              type="submit"
              className="bg-[#D4AF37] hover:bg-[#c5a028] text-slate-950 font-bold px-8 py-3.5 rounded-2xl text-sm transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer shrink-0"
            >
              <span className="material-symbols-outlined text-base">search</span>
              <span>تتبع الشحنة الآن</span>
            </button>
          </div>
        </form>

        {/* Search Results */}
        {searched && (
          <div className="space-y-8 animate-fade-in">
            {matchedOrders.length === 0 ? (
              <div className="bg-white border border-slate-200 rounded-3xl p-10 text-center shadow-sm max-w-lg mx-auto">
                <span className="material-symbols-outlined text-5xl text-slate-300 mb-3">search_off</span>
                <h3 className="text-lg font-bold text-[#1e2b22] mb-1">لم نجد شحنة مطابقة لبحثك</h3>
                <p className="text-slate-500 text-xs mb-6">يرجى التأكد من كتابة رقم الجوال الصحيح أو رقم البوليصة المرفق في رسالة التأكيد.</p>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 bg-[#1e2b22] text-[#D4AF37] font-bold px-6 py-2.5 rounded-xl text-xs"
                >
                  <span className="material-symbols-outlined text-sm">support_agent</span>
                  <span>التواصل مع خدمة العملاء</span>
                </Link>
              </div>
            ) : (
              matchedOrders.map((ord) => {
                const currentStep = getStepIndex(ord.status);
                const isCancelled = ord.status === "cancelled";

                return (
                  <div key={ord.id} className="bg-white border border-[#D4AF37]/30 rounded-3xl p-6 md:p-8 shadow-xl space-y-6">
                    
                    {/* Order Summary Header */}
                    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pb-6 border-b border-slate-100">
                      <div>
                        <div className="flex items-center gap-3 mb-1">
                          <span className="text-[#D4AF37] font-bold text-lg font-sans">طلب #{ord.id}</span>
                          <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-bold px-3 py-0.5 rounded-full">
                            {isCancelled ? "ملغي" : ord.status === "shipped" ? "الشحنة في الطريق 🚚" : ord.status === "delivered" ? "تم التوصيل 🎉" : "جاري التجهيز ⏳"}
                          </span>
                        </div>
                        <p className="text-slate-500 text-xs">
                          العميل: <strong className="text-slate-800">{ord.customer?.firstName} {ord.customer?.lastName}</strong> | المدينة: <strong className="text-slate-800">{ord.customer?.city || "الرياض"}</strong>
                        </p>
                      </div>

                      <div className="text-left font-mono text-xs bg-slate-50 p-3 rounded-2xl border border-slate-200 w-full sm:w-auto">
                        <div className="text-slate-400 text-[10px] uppercase font-bold">رقم تتبع البوليصة</div>
                        <div className="text-[#D4AF37] font-bold text-sm">{ord.trackingNumber || "SMSA-PENDING-998"}</div>
                        <div className="text-slate-500 text-[10px] mt-0.5">شركة الشحن: SMSA Express / Aramex</div>
                      </div>
                    </div>

                    {/* Tracking Timeline */}
                    {!isCancelled && (
                      <div className="py-4">
                        <h4 className="font-bold text-sm text-[#1e2b22] mb-6">مراحل الشحن والتسليم المباشرة:</h4>
                        
                        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 relative">
                          {[
                            { step: 1, label: "تأكيد الطلب", desc: "تم استلام طلبك بنجاح", icon: "task_alt" },
                            { step: 2, label: "الحياكة والتجهيز", desc: "تغليف المنتج وتجهيزه", icon: "inventory_2" },
                            { step: 3, label: "الشحنة مع الناقل", desc: "تسليم البوليصة لشركة الشحن", icon: "local_shipping" },
                            { step: 4, label: "تم التوصيل", desc: "تسليم الشحنة للعميل", icon: "home_pin" },
                          ].map((item) => {
                            const isDone = currentStep >= item.step;
                            return (
                              <div
                                key={item.step}
                                className={`p-4 rounded-2xl border transition-all ${
                                  isDone
                                    ? "bg-emerald-50/60 border-emerald-300 text-emerald-950"
                                    : "bg-slate-50 border-slate-200 text-slate-400"
                                }`}
                              >
                                <div className="flex items-center gap-3 mb-2">
                                  <span
                                    className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                                      isDone ? "bg-emerald-600 text-white shadow-md" : "bg-slate-200 text-slate-500"
                                    }`}
                                  >
                                    <span className="material-symbols-outlined text-base">{item.icon}</span>
                                  </span>
                                  <span className="font-bold text-xs">{item.label}</span>
                                </div>
                                <p className="text-[11px] text-slate-600 mr-11">{item.desc}</p>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {/* Item Details */}
                    <div className="pt-4 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs">
                      <div>
                        <span className="text-slate-500 font-bold">محتويات الشحنة: </span>
                        <span className="font-bold text-slate-800">
                          {ord.items?.map((it) => `${it.name} (×${it.quantity})`).join(", ")}
                        </span>
                      </div>

                      <a
                        href={`https://wa.me/966501234567?text=${encodeURIComponent(`مرحباً، أود استفسار عن حالة الشحنة رقم: ${ord.id}`)}`}
                        target="_blank"
                        rel="noreferrer"
                        className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 cursor-pointer shadow-md"
                      >
                        <span className="material-symbols-outlined text-sm">chat</span>
                        <span>متابعة الشحنة مع الدعم عبر الواتساب</span>
                      </a>
                    </div>

                  </div>
                );
              })
            )}
          </div>
        )}

      </main>

      <Footer />
    </div>
  );
}
