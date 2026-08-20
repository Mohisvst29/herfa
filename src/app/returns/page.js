"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useLanguage } from "@/context/LanguageContext";

export default function Returns() {
  const { locale } = useLanguage();

  return (
    <div dir={locale === "ar" ? "rtl" : "ltr"} className="bg-background text-on-surface min-h-screen selection:bg-primary/20">
      <Navbar />

      <main className="max-w-4xl mx-auto pt-36 pb-20 px-margin-mobile md:px-margin-desktop">
        <h1 className="font-display-lg text-3xl md:text-5xl text-primary font-bold text-center mb-12">
          {locale === "ar" ? "سياسة الاستبدال والاسترجاع" : "Returns & Exchanges"}
        </h1>

        <div className={`space-y-12 ${locale === "ar" ? "text-right" : "text-left"}`}>
          {/* Section 1 */}
          <section className="bg-surface-container p-8 rounded-2xl border border-outline-variant/30 shadow-xs">
            <h3 className="font-headline-lg text-xl text-primary mb-4 font-bold">
              {locale === "ar" ? "١. الفترة الزمنية المتاحة" : "1. Eligible Timeframe"}
            </h3>
            <p className="font-body-lg text-on-surface-variant leading-relaxed text-sm md:text-base">
              {locale === "ar"
                ? "يحق لعملاء متجر حرفة طلب استبدال أو استرجاع المنتجات خلال ٧ أيام عمل من تاريخ استلام الشحنة، بشرط أن تكون المنتجات بحالتها الأصلية وبغلافها الأصلي دون أي تلف أو استخدام."
                : "Hirfa customers have the right to request a return or exchange within 7 business days from the delivery date, provided the items are in their original condition and packaging without any wear or damage."}
            </p>
          </section>

          {/* Section 2 */}
          <section className="bg-surface-container p-8 rounded-2xl border border-outline-variant/30 shadow-xs">
            <h3 className="font-headline-lg text-xl text-primary mb-4 font-bold">
              {locale === "ar" ? "٢. شروط ومعايير المنتجات" : "2. Product Qualifications"}
            </h3>
            <p className="font-body-lg text-on-surface-variant leading-relaxed text-sm md:text-base">
              {locale === "ar"
                ? "لدواعي صحية وسلامة الجميع، لا نقوم باستبدال أو استرجاع مستحضرات العناية البرية أو العطور المفتوحة والمنتجات التي تم تعديل مقاساتها بطلب خاص من العميل."
                : "For hygiene and safety reasons, we do not accept returns or exchanges for opened natural care products, unsealed perfumes, or customized wear that has been custom-sized per client request."}
            </p>
          </section>

          {/* Section 3 */}
          <section className="bg-surface-container p-8 rounded-2xl border border-outline-variant/30 shadow-xs">
            <h3 className="font-headline-lg text-xl text-primary mb-4 font-bold">
              {locale === "ar" ? "٣. خطوات تقديم الطلب" : "3. Requesting Steps"}
            </h3>
            <p className="font-body-lg text-on-surface-variant leading-relaxed text-sm md:text-base">
              {locale === "ar"
                ? "لتقديم طلب استرجاع أو استبدال، يرجى التواصل مع فريق الدعم الفني لمتجر حرفة عبر صفحة اتصل بنا أو إرسال بريد إلكتروني مرفقاً برقم الطلب وصور للمنتج. سيقوم مندوب شركة الشحن باستلام المنتج منك خلال ٤٨ ساعة."
                : "To request a return or exchange, please contact Hirfa Store support team via the Contact Us page or email us with your order number and product photos. The courier will collect the items from you within 48 hours."}
            </p>
          </section>

          {/* Section 4 */}
          <section className="bg-surface-container p-8 rounded-2xl border border-outline-variant/30 shadow-xs">
            <h3 className="font-headline-lg text-xl text-primary mb-4 font-bold">
              {locale === "ar" ? "٤. استرداد المبالغ" : "4. Money Refunds"}
            </h3>
            <p className="font-body-lg text-on-surface-variant leading-relaxed text-sm md:text-base">
              {locale === "ar"
                ? "بعد استلام الشحنة المرتجعة والتأكد من سلامتها، سيتم إعادة المبلغ المدفوع إلى حسابك أو بطاقتك الائتمانية خلال ٥ إلى ١٤ يوم عمل وفقاً لسياسات البنك المصدر للبطاقة."
                : "Upon receiving and verifying the returned items, the refund will be credited back to your account or credit card within 5 to 14 business days according to the card issuer policies."}
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
