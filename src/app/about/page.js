"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { useLanguage } from "@/context/LanguageContext";

export default function AboutPage() {
  const { storeAdvanced } = useLanguage();

  const storyImage = storeAdvanced?.storyImageUrl || "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=1000&auto=format&fit=crop";
  const freelanceDocNumber = storeAdvanced?.freelanceDocNumber || "FL-99881122";

  return (
    <div className="min-h-screen bg-[#fcfbf7] text-[#1e2b22] font-sans flex flex-col justify-between" dir="rtl">
      <Navbar />

      <main className="flex-1">
        {/* Hero Banner Header */}
        <section className="relative bg-[#1e2b22] text-white py-20 px-6 overflow-hidden">
          <div className="absolute inset-0 bg-black/40 z-10"></div>
          <img
            src={storyImage}
            alt="قصة متجر حرفة"
            className="absolute inset-0 w-full h-full object-cover opacity-40"
          />
          <div className="max-w-4xl mx-auto text-center relative z-20 space-y-4">
            <span className="bg-[#D4AF37]/20 text-[#D4AF37] border border-[#D4AF37]/40 text-xs font-bold px-4 py-1.5 rounded-full uppercase tracking-widest inline-block">
              عن متجر حرفة الملكي 👑
            </span>
            <h1 className="text-3xl md:text-5xl font-extrabold text-white">حكاية أصالة وتراث سعودي عريق</h1>
            <p className="text-slate-200 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
              تأسست "حرفة" لتجسد أرقى معاني الفخامة التراثية في حياكة الجلابيات النجدية والعبايات الفاخرة وابتكار العطور الشرقية النادرة
            </p>
          </div>
        </section>

        {/* Core Story Section */}
        <section className="max-w-6xl mx-auto px-6 py-16 md:py-24 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="text-[#D4AF37] font-bold text-xs uppercase tracking-widest">قصتنا وتأسيسنا</span>
            <h2 className="text-3xl font-extrabold text-[#1e2b22] leading-tight">
              نبتكر قطعاً فنية تتوارثها الأجيال بروح التراث السعودي الأصيل
            </h2>
            <p className="text-slate-600 text-sm md:text-base leading-relaxed">
              في متجر حرفة الملكي، نجعل من كل قطعة حكاية فخر وتاريخ. نعتمد في خياطتنا وتصميمنا على أيدي حرفيات وحرفيين سعوديين يدمجون بين الدقة التراثية اليدوية والتصاميم العصرية الحديثة التي تناسب المرأة والرجل الباحثين عن التميز.
            </p>

            <div className="grid grid-cols-2 gap-4 pt-4">
              <div className="bg-white border border-[#D4AF37]/30 p-4 rounded-2xl shadow-sm">
                <div className="text-2xl font-black text-[#D4AF37] font-sans">100%</div>
                <div className="text-xs font-bold text-[#1e2b22] mt-1">حياكة يدوية سعودية أصيلة</div>
              </div>

              <div className="bg-white border border-[#D4AF37]/30 p-4 rounded-2xl shadow-sm">
                <div className="text-2xl font-black text-[#D4AF37] font-sans">وثيقة موثقة</div>
                <div className="text-xs font-bold text-[#1e2b22] mt-1">وثيقة عمل حر رقم: {freelanceDocNumber}</div>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 bg-[#D4AF37]/20 rounded-3xl transform rotate-2"></div>
            <img
              src={storyImage}
              alt="حرفة التراث"
              className="relative rounded-3xl shadow-2xl w-full h-[400px] object-cover border-2 border-[#D4AF37]/40"
            />
          </div>
        </section>

        {/* Values Cards */}
        <section className="bg-white border-y border-[#D4AF37]/20 py-16 px-6">
          <div className="max-w-6xl mx-auto space-y-12">
            <div className="text-center space-y-2">
              <span className="text-[#D4AF37] text-xs font-bold uppercase tracking-widest">قيمنا الثابتة</span>
              <h2 className="text-3xl font-extrabold text-[#1e2b22]">لماذا تختارين متجر حرفة؟</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-[#fcfbf7] border border-slate-200 p-8 rounded-3xl text-center space-y-4 hover:border-[#D4AF37] transition-all">
                <div className="w-14 h-14 mx-auto rounded-full bg-[#D4AF37]/15 text-[#D4AF37] flex items-center justify-center font-bold">
                  <span className="material-symbols-outlined text-3xl">workspace_premium</span>
                </div>
                <h3 className="font-bold text-lg text-[#1e2b22]">جودة ملكية فاخرة</h3>
                <p className="text-slate-600 text-xs leading-relaxed">
                  ننتقي أفخر أنواع المخمل والحرير والأقمشة التراثية المنسوجة بعناية فائقة لتصمد وتدوم.
                </p>
              </div>

              <div className="bg-[#fcfbf7] border border-slate-200 p-8 rounded-3xl text-center space-y-4 hover:border-[#D4AF37] transition-all">
                <div className="w-14 h-14 mx-auto rounded-full bg-[#D4AF37]/15 text-[#D4AF37] flex items-center justify-center font-bold">
                  <span className="material-symbols-outlined text-3xl">verified</span>
                </div>
                <h3 className="font-bold text-lg text-[#1e2b22]">توثيق واعتماد رسمي</h3>
                <p className="text-slate-600 text-xs leading-relaxed">
                  متجر موثق برقم وثيقة العمل الحر ({freelanceDocNumber}) مع ضمان ذهبي وحماية لجميع المدفوعات.
                </p>
              </div>

              <div className="bg-[#fcfbf7] border border-slate-200 p-8 rounded-3xl text-center space-y-4 hover:border-[#D4AF37] transition-all">
                <div className="w-14 h-14 mx-auto rounded-full bg-[#D4AF37]/15 text-[#D4AF37] flex items-center justify-center font-bold">
                  <span className="material-symbols-outlined text-3xl">local_shipping</span>
                </div>
                <h3 className="font-bold text-lg text-[#1e2b22]">شحن سريع لكافة المدن</h3>
                <p className="text-slate-600 text-xs leading-relaxed">
                  ربط أوتوماتيكي مع سمسا وأرامكس وسُبل لتغطية كافة مدن المملكة والخليج بشحن آمن وتتبع مباشر.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
