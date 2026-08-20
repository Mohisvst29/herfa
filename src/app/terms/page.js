"use client";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useLanguage } from "@/context/LanguageContext";

export default function Terms() {
  const { locale } = useLanguage();

  return (
    <div dir={locale === "ar" ? "rtl" : "ltr"} className="bg-background text-on-surface min-h-screen selection:bg-primary/20">
      <Navbar />

      <main className="max-w-4xl mx-auto pt-36 pb-20 px-margin-mobile md:px-margin-desktop">
        <h1 className="font-display-lg text-3xl md:text-5xl text-primary font-bold text-center mb-12">
          {locale === "ar" ? "الشروط وسياسة الخصوصية" : "Terms & Privacy Policy"}
        </h1>

        <div className={`space-y-12 ${locale === "ar" ? "text-right" : "text-left"}`}>
          {/* Section 1 */}
          <section className="bg-surface-container p-8 rounded-2xl border border-outline-variant/30 shadow-xs">
            <h3 className="font-headline-lg text-xl text-primary mb-4 font-bold">
              {locale === "ar" ? "١. مقدمة وتمهيد" : "1. Introduction"}
            </h3>
            <p className="font-body-lg text-on-surface-variant leading-relaxed text-sm md:text-base">
              {locale === "ar"
                ? "مرحباً بكم في متجر حرفة الإلكتروني. يُعد استخدامكم للمتجر موافقة كاملة على الشروط والأحكام الخاصة بنا المذكورة في هذه الصفحة. نحن نلتزم بحفظ خصوصيتكم وأمان بياناتكم بأعلى المعايير."
                : "Welcome to Hirfa Online Store. Your use of this store constitutes complete agreement to our terms and conditions. We are committed to protecting your privacy and securing your data with the highest standards."}
            </p>
          </section>

          {/* Section 2 */}
          <section className="bg-surface-container p-8 rounded-2xl border border-outline-variant/30 shadow-xs">
            <h3 className="font-headline-lg text-xl text-primary mb-4 font-bold">
              {locale === "ar" ? "٢. سياسة جمع وحفظ البيانات" : "2. Data Privacy & Collection"}
            </h3>
            <p className="font-body-lg text-on-surface-variant leading-relaxed text-sm md:text-base">
              {locale === "ar"
                ? "نقوم بجمع البيانات الشخصية مثل الاسم، العنوان، والبريد الإلكتروني فقط لإتمام طلبات الشراء والتوصيل بأمان. لا نقوم بمشاركة أي من بياناتك مع أطراف ثالثة خارج شركات الشحن وبوابات الدفع الرسمية المعتمدة."
                : "We collect personal data such as name, address, and email solely to process purchase orders and secure deliveries. We never share your data with third parties outside of approved shipping companies and official payment gateways."}
            </p>
          </section>

          {/* Section 3 */}
          <section className="bg-surface-container p-8 rounded-2xl border border-outline-variant/30 shadow-xs">
            <h3 className="font-headline-lg text-xl text-primary mb-4 font-bold">
              {locale === "ar" ? "٣. حقوق الملكية الفكرية" : "3. Intellectual Property Rights"}
            </h3>
            <p className="font-body-lg text-on-surface-variant leading-relaxed text-sm md:text-base">
              {locale === "ar"
                ? "جميع المحتويات المعروضة في متجر حرفة من صور وتصاميم ونصوص وشعارات هي ملكية فكرية حصرية لعلامتنا التجارية. يُمنع منعاً باتاً نسخها أو استخدامها لأغراض تجارية دون إذن رسمي مسبق."
                : "All content displayed in Hirfa Store including images, designs, texts, and logos is the exclusive intellectual property of our brand. Copying or using it for commercial purposes without official prior permission is strictly prohibited."}
            </p>
          </section>

          {/* Section 4 */}
          <section className="bg-surface-container p-8 rounded-2xl border border-outline-variant/30 shadow-xs">
            <h3 className="font-headline-lg text-xl text-primary mb-4 font-bold">
              {locale === "ar" ? "٤. تعديل الشروط" : "4. Terms Modifications"}
            </h3>
            <p className="font-body-lg text-on-surface-variant leading-relaxed text-sm md:text-base">
              {locale === "ar"
                ? "يحتفظ متجر حرفة بالحق في تعديل أو تحديث هذه الشروط في أي وقت. سنقوم بنشر التحديثات مباشرة على هذه الصفحة لتكون متاحة لجميع عملائنا الكرام."
                : "Hirfa Store reserves the right to modify or update these terms at any time. We will publish updates directly to this page to make them available for our valued customers."}
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
