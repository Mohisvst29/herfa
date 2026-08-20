"use client";

import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useLanguage } from "@/context/LanguageContext";

export default function ShippingPolicy() {
  const { locale, t } = useLanguage();
  const handleScrollTo = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      window.scrollTo({
        top: element.offsetTop - 100,
        behavior: "smooth",
      });
    }
  };

  return (
    <div dir={locale === "ar" ? "rtl" : "ltr"} className="bg-surface text-on-surface font-body-md min-h-screen">
      <Navbar />

      {/* Hero Section */}
      <header className="pt-32 pb-16 md:pt-48 md:pb-24 px-margin-mobile md:px-margin-desktop bg-surface-container-low relative overflow-hidden">
        <div className="max-w-4xl mx-auto text-center relative z-10">
          <h1 className="font-display-lg text-headline-lg-mobile md:text-display-lg text-primary mb-6">
            {locale === "ar" ? "سياسة الشحن والاسترجاع" : "Shipping & Returns Policy"}
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mx-auto">
            {locale === "ar"
              ? 'نلتزم في "حرفة" بتقديم تجربة تسوق استثنائية تعكس رقيّ التراث السعودي. نحرص على وصول مقتنياتكم بأمان وفي أبهى صورة.'
              : "At Hirfa, we are committed to providing an exceptional shopping experience that reflects the elegance of Saudi heritage. We ensure your items arrive safely and beautifully."}
          </p>
        </div>
        {/* Decorative Background Element */}
        <div className={`absolute top-0 ${locale === "ar" ? "right-0" : "left-0"} opacity-10 pointer-events-none`}>
          <img
            className="w-96 h-96 object-cover"
            alt="Saudi Sadu weaving pattern"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDbW5S15jblAUUNx5U7qKYOwPv2GXLg3_MYKFxKNuAgj6xTepJl74iY280sVh3TunOPIiG96zICr6CgEwQZzGwBFVavuV8sxDHDQbOBt8gn0_JSOhBg46cEQR_sZ7Pxk_osrjZLYHoD0tYtMuwhdSS1atD9DwHc_v1JKscRUEJN_Fo9TUw76-e40shLX7kOtAFpquOXd2eszJCRAf3p5nFs0AKDC4klF9eoSOluUsN5j4ZdkKnCdA2Gxb5Mx8AbtrOgzXHo2uO10wU"
          />
        </div>
      </header>

      <main className={`max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-16 md:py-24 ${locale === "ar" ? "text-right" : "text-left"}`}>
        {/* Grid Content */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
          {/* Sidebar Navigation (Desktop) */}
          <aside className="hidden md:block md:col-span-3 space-y-6 sticky top-32 h-fit">
            <h3 className="font-headline-md text-[20px] text-primary">
              {locale === "ar" ? "المحتويات" : "Contents"}
            </h3>
            <ul className="space-y-4 font-label-sm text-label-sm uppercase tracking-widest text-on-surface-variant">
              <li>
                <a
                  className="hover:text-primary transition-colors flex items-center gap-2 cursor-pointer text-xs"
                  onClick={(e) => handleScrollTo(e, "shipping-rates")}
                >
                  {locale === "ar" ? "الشحن والتكاليف" : "Shipping & Rates"}
                  <span className={`material-symbols-outlined text-xs ${locale === "ar" ? "rotate-0" : "rotate-180"}`}>arrow_left</span>
                </a>
              </li>
              <li>
                <a
                  className="hover:text-primary transition-colors flex items-center gap-2 cursor-pointer text-xs"
                  onClick={(e) => handleScrollTo(e, "delivery-times")}
                >
                  {locale === "ar" ? "مواعيد التسليم" : "Delivery Schedule"}
                  <span className={`material-symbols-outlined text-xs ${locale === "ar" ? "rotate-0" : "rotate-180"}`}>arrow_left</span>
                </a>
              </li>
              <li>
                <a
                  className="hover:text-primary transition-colors flex items-center gap-2 cursor-pointer text-xs"
                  onClick={(e) => handleScrollTo(e, "return-policy")}
                >
                  {locale === "ar" ? "سياسة الاسترجاع" : "Return Policy"}
                  <span className={`material-symbols-outlined text-xs ${locale === "ar" ? "rotate-0" : "rotate-180"}`}>arrow_left</span>
                </a>
              </li>
              <li>
                <a
                  className="hover:text-primary transition-colors flex items-center gap-2 cursor-pointer text-xs"
                  onClick={(e) => handleScrollTo(e, "refund-process")}
                >
                  {locale === "ar" ? "آلية استرداد الأموال" : "Refund Process"}
                  <span className={`material-symbols-outlined text-xs ${locale === "ar" ? "rotate-0" : "rotate-180"}`}>arrow_left</span>
                </a>
              </li>
            </ul>
            <div className="sadu-divider mt-8"></div>
          </aside>

          {/* Main Content Area */}
          <div className="md:col-span-9 space-y-20">
            {/* Shipping Rates Section */}
            <section className="scroll-mt-32" id="shipping-rates">
              <div className="flex items-center gap-4 mb-8">
                <span className="material-symbols-outlined text-primary text-4xl">local_shipping</span>
                <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface">
                  {locale === "ar" ? "الشحن والتكاليف" : "Shipping & Costs"}
                </h2>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="bg-surface-container p-8 rounded-xl border-b-2 border-primary-container">
                  <h4 className="font-headline-md text-headline-md text-primary mb-4">
                    {locale === "ar" ? "داخل المملكة" : "Domestic (KSA)"}
                  </h4>
                  <p className="text-on-surface-variant">
                    {locale === "ar"
                      ? "شحن مجاني لكافة الطلبات التي تتجاوز قيمتها 500 ريال سعودي. للطلبات الأقل، يتم احتساب رسوم ثابتة بقيمة 35 ريال سعودي."
                      : "Free shipping for all orders above 500 SAR. For orders below, a flat rate of 35 SAR applies."}
                  </p>
                </div>
                <div className="bg-surface-container p-8 rounded-xl border-b-2 border-primary-container">
                  <h4 className="font-headline-md text-headline-md text-primary mb-4">
                    {locale === "ar" ? "دول الخليج" : "GCC Countries"}
                  </h4>
                  <p className="text-on-surface-variant">
                    {locale === "ar"
                      ? "يتم احتساب تكلفة الشحن بناءً على وزن الشحنة ووجهتها. تبدأ الأسعار من 80 ريال سعودي للطرود الخفيفة."
                      : "Shipping costs are calculated based on weight and destination. Prices start at 80 SAR for lightweight packages."}
                  </p>
                </div>
              </div>
            </section>

            <div className="sadu-divider"></div>

            {/* Delivery Times Section with Image */}
            <section className="scroll-mt-32" id="delivery-times">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div className="order-2 lg:order-1">
                  <div className="flex items-center gap-4 mb-8">
                    <span className="material-symbols-outlined text-primary text-4xl">schedule</span>
                    <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface">
                      {locale === "ar" ? "مواعيد التسليم" : "Delivery Schedule"}
                    </h2>
                  </div>
                  <div className="space-y-6">
                    <div className="flex gap-4">
                      <span className="text-primary font-bold">01.</span>
                      <div>
                        <h5 className="font-bold text-on-surface">
                          {locale === "ar" ? "المدن الرئيسية (الرياض، جدة، الدمام)" : "Major Cities (Riyadh, Jeddah, Dammam)"}
                        </h5>
                        <p className="text-on-surface-variant">
                          {locale === "ar" ? "من 2 إلى 4 أيام عمل من تاريخ تأكيد الطلب." : "2 to 4 business days from order confirmation date."}
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <span className="text-primary font-bold">02.</span>
                      <div>
                        <h5 className="font-bold text-on-surface">
                          {locale === "ar" ? "بقية مناطق المملكة" : "Other KSA Regions"}
                        </h5>
                        <p className="text-on-surface-variant">
                          {locale === "ar" ? "من 4 إلى 7 أيام عمل." : "4 to 7 business days."}
                        </p>
                      </div>
                    </div>
                    <div className="flex gap-4">
                      <span className="text-primary font-bold">03.</span>
                      <div>
                        <h5 className="font-bold text-on-surface">
                          {locale === "ar" ? "الشحن الدولي" : "International Shipping"}
                        </h5>
                        <p className="text-on-surface-variant">
                          {locale === "ar" ? "من 7 إلى 14 يوم عمل حسب إجراءات التخليم الجمركي." : "7 to 14 business days subject to custom clearance procedures."}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="order-1 lg:order-2 rounded-2xl overflow-hidden shadow-2xl">
                  <img
                    className="w-full h-[400px] object-cover"
                    alt="Luxury delivery package"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuAeJt2HrvYn7nmb2aufnXEvt4bR_jV9zW7ELAZ-Ab17AcWLp7clHr8mmw13LH-AEunOsJ_FRSdY4Q7twp91hWeY0KskrjpvN12MEcpYuwGiC4d7uuTHFTirkLh8E0rW06UgV23C5l05NMSWNlpj1DIVKz08gPrcLTTKM_y8uoUCNRukoKKpsdPtKAEhGcl3Byr_227k9XDhIB3YmiSf13hrxO-8gr8O4NBRIyfSjlSkbBME73-ze0tZL6hjL75nup1MnL-eXTr1mhA"
                  />
                </div>
              </div>
            </section>

            <div className="sadu-divider"></div>

            {/* Return Conditions Section */}
            <section className="scroll-mt-32" id="return-policy">
              <div className="flex items-center gap-4 mb-8">
                <span className="material-symbols-outlined text-primary text-4xl">assignment_return</span>
                <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface">
                  {locale === "ar" ? "سياسة الاسترجاع" : "Return Policy"}
                </h2>
              </div>
              <div className="bg-surface-container-high p-10 rounded-2xl">
                <p className="font-body-lg text-body-lg mb-8 text-on-surface">
                  {locale === "ar"
                    ? "نحن نفخر بجودة منتجاتنا، ولكن إذا لم تكن راضياً تماماً، يمكنك طلب الاستبدال أو الاسترجاع ضمن الشروط التالية:"
                    : "We take pride in our products' quality, but if you are not fully satisfied, you can request an exchange or return under the following conditions:"}
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-primary">check_circle</span>
                    <p className="text-on-surface-variant">
                      {locale === "ar"
                        ? "يجب تقديم طلب الاسترجاع خلال 7 أيام من تاريخ استلام المنتج."
                        : "Return requests must be submitted within 7 days of receiving the product."}
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-primary">check_circle</span>
                    <p className="text-on-surface-variant">
                      {locale === "ar"
                        ? "أن يكون المنتج في حالته الأصلية وبتغليفه الأصلي مع كافة الملحقات."
                        : "The product must be in its original condition and packaging with all accessories."}
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-primary">check_circle</span>
                    <p className="text-on-surface-variant">
                      {locale === "ar"
                        ? "المنتجات المصنعة حسب الطلب (Bespoke) لا تخضع للاسترجاع إلا في حال وجود عيب مصنعي."
                        : "Custom-made (Bespoke) products are not eligible for return unless they have a manufacturing defect."}
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="material-symbols-outlined text-primary">check_circle</span>
                    <p className="text-on-surface-variant">
                      {locale === "ar"
                        ? "يتم خصم رسوم الشحن الأصلية من قيمة المبلغ المسترد."
                        : "Original shipping fees are deducted from the refunded amount."}
                    </p>
                  </div>
                </div>
              </div>
            </section>

            <div className="sadu-divider"></div>

            {/* Refund Process Bento Grid */}
            <section className="scroll-mt-32 pb-16" id="refund-process">
              <div className="flex items-center gap-4 mb-8">
                <span className="material-symbols-outlined text-primary text-4xl">payments</span>
                <h2 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-on-surface">
                  {locale === "ar" ? "آلية استرداد الأموال" : "Refund Process"}
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-2 bg-primary-container text-on-primary-container p-8 rounded-xl shadow-lg flex flex-col justify-between">
                  <div>
                    <h4 className="font-headline-md text-headline-md mb-4 text-on-primary-container">
                      {locale === "ar" ? "التحقق من المنتج" : "Product Verification"}
                    </h4>
                    <p className="opacity-90">
                      {locale === "ar"
                        ? "بمجرد استلامنا للمنتج المرتجع، سيقوم فريق الجودة بفحصه للتأكد من مطابقته لشروط الاسترجاع. ستتلقى إشعاراً عبر البريد الإلكتروني بحالة الطلب."
                        : "Once we receive the returned item, our quality control team will inspect it to ensure it matches the return conditions. You will receive an email notification regarding your request status."}
                    </p>
                  </div>
                  <div className="mt-8 flex items-center gap-2">
                    <span className="material-symbols-outlined">verified</span>
                    <span className="font-label-sm uppercase tracking-widest">
                      {locale === "ar" ? "ضمان الجودة" : "Quality Assurance"}
                    </span>
                  </div>
                </div>
                <div className="bg-surface-container p-8 rounded-xl border border-outline-variant flex flex-col justify-center text-center">
                  <h3 className="font-display-lg text-headline-lg text-primary mb-2">14</h3>
                  <p className="font-label-sm uppercase text-on-surface-variant">
                    {locale === "ar" ? "يوم عمل" : "Business Days"}
                  </p>
                  <p className="text-sm mt-4 text-on-surface-variant">
                    {locale === "ar"
                      ? "أقصى مدة لتحويل المبلغ إلى حسابك البنكي أو بطاقتك الائتمانية."
                      : "Maximum period to transfer the funds to your bank account or credit card."}
                  </p>
                </div>
                <div className="md:col-span-3 bg-surface-container-low p-8 rounded-xl border border-outline-variant text-center">
                  <p className="text-on-surface-variant italic">
                    {locale === "ar"
                      ? '"نهدف دائماً لتسهيل الإجراءات لضمان رضاكم التام وانتمائكم لعائلة حرفة."'
                      : '"We always aim to simplify procedures to guarantee your complete satisfaction and belonging to the Hirfa family."'}
                  </p>
                </div>
              </div>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
