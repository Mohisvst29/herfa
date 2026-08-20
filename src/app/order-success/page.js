"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useLanguage } from "@/context/LanguageContext";
import { getOrders } from "@/utils/db";

export default function OrderSuccess() {
  const { locale, t } = useLanguage();
  const [showTracking, setShowTracking] = useState(false);
  const [lastOrder, setLastOrder] = useState(null);

  useEffect(() => {
    // Micro-interaction: Subtle Confetti Effect
    const createConfetti = () => {
      const colors = ["#D4AF37", "#735c00", "#fbdbb0"];
      const container = document.body;

      for (let i = 0; i < 50; i++) {
        const confetti = document.createElement("div");
        confetti.style.position = "fixed";
        confetti.style.width = "8px";
        confetti.style.height = "8px";
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.opacity = "0.6";
        confetti.style.pointerEvents = "none";
        confetti.style.zIndex = "100";
        confetti.style.borderRadius = "50%";
        confetti.style.left = Math.random() * 100 + "vw";
        confetti.style.top = "-10px";
        confetti.style.transform = `rotate(${Math.random() * 360}deg)`;

        container.appendChild(confetti);

        const duration = 2000 + Math.random() * 3000;
        const animation = confetti.animate(
          [
            { transform: `translateY(0) rotate(0deg)`, opacity: 1 },
            { transform: `translateY(100vh) rotate(${Math.random() * 720}deg)`, opacity: 0 },
          ],
          {
            duration: duration,
            easing: "cubic-bezier(.22,.61,.36,1)",
          }
        );

        animation.onfinish = () => confetti.remove();
      }
    };

    const timer = setTimeout(createConfetti, 500);

    // Retrieve the last order
    const orders = getOrders();
    if (orders && orders.length > 0) {
      setLastOrder(orders[orders.length - 1]);
    }

    return () => clearTimeout(timer);
  }, []);

  return (
    <div dir={locale === "ar" ? "rtl" : "ltr"} className="bg-background text-on-surface font-body-md min-h-screen">
      <Navbar />

      <main className={`pt-[120px] pb-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto ${locale === "ar" ? "rtl" : "ltr"}`}>
        {/* Success Header Section */}
        <section className="flex flex-col items-center text-center mb-section-gap">
          <div className="relative w-24 h-24 mb-8">
            <div className="absolute inset-0 bg-primary/10 rounded-full animate-ping"></div>
            <div className="relative flex items-center justify-center w-full h-full bg-surface-container rounded-full border border-primary/20">
              <span className="material-symbols-outlined text-primary text-[48px] font-fill-1">
                check_circle
              </span>
            </div>
          </div>
          <h1 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary mb-4">
            {locale === "ar" ? "شكراً لثقتك بنا" : "Thank You for Your Trust"}
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
            {locale === "ar"
              ? 'تم استلام طلبك بنجاح. نحن فخورون باختيارك لـ "حرفة" لتكون جزءاً من يومك. فريقنا يعمل الآن بعناية فائقة لتجهيز طلبك بما يليق بتراثنا العريق.'
              : "Your order has been received successfully. We are proud of your choice of 'Hirfa' to be part of your day. Our team is now working with great care to prepare your order in a way that fits our ancient heritage."}
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <div className="bg-surface-container-low px-8 py-4 rounded-xl border border-outline-variant">
              <span className="block font-label-sm text-on-surface-variant mb-1 uppercase tracking-widest text-xs">
                {locale === "ar" ? "رقم الطلب" : "Order Number"}
              </span>
              <span className="block font-headline-md text-headline-md text-primary">#{lastOrder ? lastOrder.id.replace("HIRFA-", "") : "99281"}</span>
            </div>
            <div className="bg-surface-container-low px-8 py-4 rounded-xl border border-outline-variant">
              <span className="block font-label-sm text-on-surface-variant mb-1 uppercase tracking-widest text-xs">
                {locale === "ar" ? "التوصيل المتوقع" : "Expected Delivery"}
              </span>
              <span className="block font-headline-md text-headline-md text-secondary font-sans">
                {locale === "ar" ? "خلال ٣-٥ أيام عمل" : "Within 3-5 business days"}
              </span>
            </div>
          </div>
        </section>

        {/* Main Content Grid */}
        <div className={`grid grid-cols-1 lg:grid-cols-12 gap-gutter items-start ${locale === "ar" ? "text-right" : "text-left"}`}>
          {/* Summary Column */}
          <div className="lg:col-span-7 space-y-8">
            <div className="bg-surface-container-lowest p-8 rounded-xl shadow-sm border border-outline-variant/30">
              <h2 className="font-headline-md text-headline-md text-on-surface mb-8">
                {locale === "ar" ? "ملخص المشتريات" : "Purchase Summary"}
              </h2>
              <div className="space-y-6">
                {lastOrder ? (
                  lastOrder.items.map((item, idx) => (
                    <div key={idx}>
                      {idx > 0 && <div className="sadu-divider my-6"></div>}
                      <div className="flex gap-6 items-center">
                        <div className="w-24 h-32 flex-shrink-0 bg-surface-container rounded-lg overflow-hidden border border-outline-variant/20">
                          <img
                            className="w-full h-full object-cover"
                            alt={item.name}
                            src={item.image}
                          />
                        </div>
                        <div className="flex-grow text-right">
                          <h3 className="font-body-lg text-body-lg font-bold text-on-surface mb-1">
                            {item.name}
                          </h3>
                          <p className="text-on-surface-variant text-body-md mb-2 font-sans">
                            {locale === "ar" 
                              ? `الكمية: ${item.quantity} | المقاس: ${item.size || "M"} | اللون: ${item.color || "Default"}`
                              : `Qty: ${item.quantity} | Size: ${item.size || "M"} | Color: ${item.color || "Default"}`}
                          </p>
                          <p className="text-primary font-bold">{item.price.toLocaleString()} {t("currency")}</p>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <>
                    {/* Product Item 1 */}
                    <div className="flex gap-6 items-center">
                      <div className="w-24 h-32 flex-shrink-0 bg-surface-container rounded-lg overflow-hidden">
                        <img
                          className="w-full h-full object-cover"
                          alt={locale === "ar" ? "عباية سديم" : "Abaya Sadeem"}
                          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCMTY0CCm7HHtNo_QT3WCxKuD4PE5s3Oyj9v1jb0QmNPwmrXLejWtskCRSmgtwjdVLdHYf0TSW2mmjCRBVu-RL2jdB5uj8saBz5YFXo-slMUcbNI5324n7GqU2AstWBa8-FM7SBdGf5oXLvOTqfHcBba0NXCFKE1EFXhP3FZj8kR1OG0Vm9Zqvwxt-C3PsSxGQ-2sESpS4mR_XwzkXYXiDgv0NhhJ_Nu6_wIULOZqIWpsyKt60dsZ-gV6OUT4efUZ1LW5XWl1E7N4M"
                        />
                      </div>
                      <div className="flex-grow">
                        <h3 className="font-body-lg text-body-lg font-bold text-on-surface mb-1">
                          {locale === "ar" ? "عباية \"سديم\" - تطريز يدوي" : "Abaya \"Sadeem\" - Hand Embroidered"}
                        </h3>
                        <p className="text-on-surface-variant text-body-md mb-2 font-sans">
                          {locale === "ar" ? "المقاس: 54 | اللون: بيج رملي" : "Size: 54 | Color: Sandy Beige"}
                        </p>
                        <p className="text-primary font-bold">1,450 {t("currency")}</p>
                      </div>
                    </div>

                    <div className="sadu-divider"></div>

                    {/* Product Item 2 */}
                    <div className="flex gap-6 items-center">
                      <div className="w-24 h-32 flex-shrink-0 bg-surface-container rounded-lg overflow-hidden">
                        <img
                          className="w-full h-full object-cover"
                          alt={locale === "ar" ? "عطر مبخرة" : "Mabkhara Perfume"}
                          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCK0tEaJkqG38cGpJ1QwC_MRPzy9QqcKpAGRk61pwq59-nJqzYR-Nj2Vlznlne-3pmfhsn4fZJ6JcNEFeYrkG5CZTBebwh45oV2-qo8FvBjQoWpAy94qESAQzUumdMSWa99RC8dvvMLDhqXLttJO1xGLAqIgpxR0FiZM7zKAJI35pxKO6PPcPlGMoDMx9G0qOX6HcGT4EGfYOvthRY55DADopDtdehYx6ov-WPZ2waHiB7U-8YyuE4yuQKdhCw1Xsv5OCFm1Yn4V90"
                        />
                      </div>
                      <div className="flex-grow">
                        <h3 className="font-body-lg text-body-lg font-bold text-on-surface mb-1">
                          {locale === "ar" ? "عطر \"مبخرة\" - 100 مل" : "Mabkhara Perfume - 100ml"}
                        </h3>
                        <p className="text-on-surface-variant text-body-md mb-2">
                          {locale === "ar" ? "الكمية: 1" : "Quantity: 1"}
                        </p>
                        <p className="text-primary font-bold">680 {t("currency")}</p>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>

            <div className="bg-surface-container-lowest p-8 rounded-xl shadow-sm border border-outline-variant/30">
              <h2 className="font-headline-md text-headline-md text-on-surface mb-6">
                {locale === "ar" ? "تفاصيل الشحن" : "Shipping Details"}
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <span className="block font-label-sm text-on-surface-variant mb-2 uppercase tracking-widest text-xs">
                    {locale === "ar" ? "عنوان التوصيل" : "Delivery Address"}
                  </span>
                  <p className="text-body-md leading-relaxed text-on-surface-variant">
                    {lastOrder ? (
                      <>
                        <span className="font-bold text-on-surface">{lastOrder.customer.firstName} {lastOrder.customer.lastName}</span>
                        <br />
                        {lastOrder.customer.address}
                        <br />
                        {lastOrder.customer.city}
                        <br />
                        {locale === "ar" ? "رقم الجوال: " : "Phone: "}{lastOrder.customer.phone}
                      </>
                    ) : (
                      locale === "ar" ? (
                        <>
                          حي النخيل، شارع الأمير نايف
                          <br />
                          الرياض 12345
                          <br />
                          المملكة العربية السعودية
                        </>
                      ) : (
                        <>
                          Al-Nakheel District, Prince Naif St
                          <br />
                          Riyadh 12345
                          <br />
                          Saudi Arabia
                        </>
                      )
                    )}
                  </p>
                </div>
                <div>
                  <span className="block font-label-sm text-on-surface-variant mb-2 uppercase tracking-widest text-xs">
                    {locale === "ar" ? "طريقة الدفع" : "Payment Method"}
                  </span>
                  <p className="text-body-md flex items-center gap-2 text-on-surface-variant">
                    <span className="material-symbols-outlined text-secondary">
                      {lastOrder && lastOrder.paymentMethod === "apple" ? "phone_iphone" : "credit_card"}
                    </span>
                    {lastOrder ? (
                      lastOrder.paymentMethod === "mada" ? (locale === "ar" ? "بطاقة مدى" : "Mada Card") :
                      lastOrder.paymentMethod === "tamara" ? (locale === "ar" ? "تمارا (دفعات)" : "Tamara") :
                      lastOrder.paymentMethod === "stc_pay" ? (locale === "ar" ? "stc pay" : "stc pay") :
                      lastOrder.paymentMethod === "apple" ? (locale === "ar" ? "Apple Pay" : "Apple Pay") :
                      (locale === "ar" ? "بطاقة ائتمان" : "Credit Card")
                    ) : (
                      locale === "ar" ? "بطاقة مدى (**** 4432)" : "Mada Card (**** 4432)"
                    )}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Billing Side Column */}
          <div className="lg:col-span-5 lg:sticky lg:top-32 space-y-6">
            <div className="bg-surface-container-high p-8 rounded-xl border border-primary/10">
              <h2 className="font-headline-md text-headline-md text-on-surface mb-6">
                {locale === "ar" ? "الفاتورة" : "Invoice"}
              </h2>
              <div className="space-y-4 mb-8">
                <div className="flex justify-between items-center text-on-surface-variant">
                  <span>{locale === "ar" ? "المجموع الفرعي" : "Subtotal"}</span>
                  <span className="font-sans">{lastOrder ? lastOrder.subtotal.toLocaleString() : "2,130"} {t("currency")}</span>
                </div>
                {lastOrder && lastOrder.discount > 0 && (
                  <div className="flex justify-between items-center text-emerald-600 font-bold">
                    <span>{locale === "ar" ? "الخصم" : "Discount"}</span>
                    <span className="font-sans">-{lastOrder.discount.toLocaleString()} {t("currency")}</span>
                  </div>
                )}
                <div className="flex justify-between items-center text-on-surface-variant">
                  <span>{locale === "ar" ? "الشحن" : "Shipping"}</span>
                  <span className={`font-sans ${lastOrder && lastOrder.shipping === 0 ? "text-primary font-bold" : ""}`}>
                    {lastOrder 
                      ? (lastOrder.shipping === 0 ? (locale === "ar" ? "مجاني" : "Free") : `${lastOrder.shipping} ${t("currency")}`) 
                      : (locale === "ar" ? "مجاني" : "Free")}
                  </span>
                </div>
                <div className="flex justify-between items-center text-on-surface-variant">
                  <span>{locale === "ar" ? "ضريبة القيمة المضافة (15%)" : "VAT (15%)"}</span>
                  <span className="font-sans">{lastOrder ? lastOrder.vat.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2}) : "319.50"} {t("currency")}</span>
                </div>
                <div className="border-t border-outline-variant pt-4 flex justify-between items-center">
                  <span className="font-headline-md text-on-surface text-[20px] font-bold">{locale === "ar" ? "الإجمالي" : "Total"}</span>
                  <span className="font-headline-md text-primary text-[20px] font-bold font-sans">{lastOrder ? lastOrder.total.toLocaleString(undefined, {minimumFractionDigits: 2, maximumFractionDigits: 2}) : "2,449.50"} {t("currency")}</span>
                </div>
              </div>
              <div className="space-y-3">
                <button onClick={() => setShowTracking(true)} className="w-full bg-primary-container text-on-primary-container py-4 rounded-xl font-bold hover:shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-2 cursor-pointer">
                  <span className="material-symbols-outlined">local_shipping</span>
                  {locale === "ar" ? "تتبع طلبك الآن" : "Track Your Order Now"}
                </button>
                <Link
                  href="/collections"
                  className="w-full bg-transparent border border-outline text-on-surface py-4 rounded-xl font-bold hover:bg-surface-variant transition-all active:scale-[0.98] flex items-center justify-center cursor-pointer"
                >
                  {locale === "ar" ? "العودة للتسوق" : "Return to Shopping"}
                </Link>
              </div>
            </div>
            <div className="bg-primary/5 p-6 rounded-xl border border-primary/10 flex items-start gap-4">
              <span className="material-symbols-outlined text-primary font-fill-1">info</span>
              <div>
                <h4 className="font-bold text-on-surface mb-1">{locale === "ar" ? "هل لديك استفسار؟" : "Have a Question?"}</h4>
                <p className="text-body-md text-on-surface-variant">
                  {locale === "ar"
                    ? "فريق خدمة العملاء متواجد لمساعدتك على مدار الساعة عبر الواتساب أو البريد الإلكتروني."
                    : "Our customer service team is available to assist you 24/7 via WhatsApp or email."}
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />

      {showTracking && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-6">
          <div className={`bg-surface-container-lowest border border-outline-variant/30 rounded-3xl p-8 max-w-md w-full shadow-2xl animate-fade-in ${locale === "ar" ? "text-right rtl" : "text-left ltr"}`}>
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-headline-md text-headline-md text-primary">
                {locale === "ar" ? "تتبع حالة الطلب" : "Track Order Status"}
              </h3>
              <button onClick={() => setShowTracking(false)} className="w-8 h-8 rounded-full border border-outline-variant text-on-surface-variant flex items-center justify-center hover:bg-surface-variant/30 cursor-pointer">
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>

            <div className="space-y-6">
              <div className="bg-surface-container-low p-4 rounded-xl border border-outline-variant/20 font-sans text-sm space-y-2">
                <div className="flex justify-between text-on-surface-variant">
                  <span>{locale === "ar" ? "رقم التتبع:" : "Tracking Number:"}</span>
                  <span className="font-bold text-on-surface font-sans">
                    {lastOrder ? `TRK-${lastOrder.id.replace("HIRFA-", "")}92` : "HIRFA-98273615"}
                  </span>
                </div>
                <div className="flex justify-between text-on-surface-variant">
                  <span>{locale === "ar" ? "شركة الشحن:" : "Carrier:"}</span>
                  <span className="font-bold text-on-surface">
                    {lastOrder && lastOrder.shippingMethod === "smsa" ? (locale === "ar" ? "سمسا (SMSA)" : "SMSA") :
                     lastOrder && lastOrder.shippingMethod === "dhl" ? (locale === "ar" ? "دي إتش إل (DHL)" : "DHL") :
                     (locale === "ar" ? "أرامكس (Aramex)" : "Aramex")}
                  </span>
                </div>
                <div className="flex justify-between text-on-surface-variant">
                  <span>{locale === "ar" ? "تاريخ التوصيل المتوقع:" : "Expected Delivery:"}</span>
                  <span className="font-bold text-primary">
                    {locale === "ar" ? "خلال ٣-٥ أيام عمل" : "Within 3-5 business days"}
                  </span>
                </div>
              </div>

              <div className={`space-y-6 relative mr-4 py-2 ${locale === "ar" ? "border-r-2 border-outline-variant/30 pr-6 mr-4" : "border-l-2 border-outline-variant/30 pl-6 ml-4"}`}>
                <div className="relative">
                  <span className={`absolute ${locale === "ar" ? "-right-[31px]" : "-left-[31px]"} top-1.5 w-4 h-4 rounded-full bg-primary flex items-center justify-center text-white ring-4 ring-primary/20`}></span>
                  <h4 className="font-bold text-sm text-primary font-sans">
                    {locale === "ar" ? "تم استلام الطلب وتأكيده" : "Order received & confirmed"}
                  </h4>
                  <p className="text-xs text-on-surface-variant/70 mt-1 font-sans">
                    {lastOrder ? new Date(lastOrder.date).toLocaleString(locale === "ar" ? "ar-SA" : "en-US") : (locale === "ar" ? "٧ يوليو ٢٠٢٦ - ٠٦:٢٥ ص" : "July 7, 2026 - 06:25 AM")}
                  </p>
                </div>
                <div className="relative">
                  <span className={`absolute ${locale === "ar" ? "-right-[31px]" : "-left-[31px]"} top-1.5 w-4 h-4 rounded-full bg-primary flex items-center justify-center text-white ring-4 ring-primary/20`}></span>
                  <h4 className="font-bold text-sm text-primary font-sans">
                    {locale === "ar" ? "تمت معالجة الدفع بأمان" : "Payment processed securely"}
                  </h4>
                  <p className="text-xs text-on-surface-variant/70 mt-1 font-sans">
                    {lastOrder ? new Date(new Date(lastOrder.date).getTime() + 60000).toLocaleString(locale === "ar" ? "ar-SA" : "en-US") : (locale === "ar" ? "٧ يوليو ٢٠٢٦ - ٠٦:٢٦ ص" : "July 7, 2026 - 06:26 AM")}
                  </p>
                </div>
                <div className="relative">
                  <span className={`absolute ${locale === "ar" ? "-right-[29px]" : "-left-[29px]"} top-1.5 w-3 h-3 rounded-full bg-outline-variant`}></span>
                  <h4 className="font-bold text-sm text-on-surface-variant font-sans">
                    {locale === "ar" ? "جاري تجهيز الشحنة" : "Shipment preparing"}
                  </h4>
                  <p className="text-xs text-on-surface-variant/50 mt-1">
                    {locale === "ar" ? "في مركز التوزيع الرئيسي بالرياض" : "At Riyadh distribution center"}
                  </p>
                </div>
                <div className="relative">
                  <span className={`absolute ${locale === "ar" ? "-right-[29px]" : "-left-[29px]"} top-1.5 w-3 h-3 rounded-full bg-outline-variant`}></span>
                  <h4 className="font-bold text-sm text-on-surface-variant font-sans">
                    {locale === "ar" ? "شحن الطلب (تسليم أرامكس)" : "Order shipped (Aramex pickup)"}
                  </h4>
                  <p className="text-xs text-on-surface-variant/50 mt-1">
                    {locale === "ar" ? "بانتظار شركة التوصيل" : "Awaiting courier pickup"}
                  </p>
                </div>
              </div>
            </div>

            <button onClick={() => setShowTracking(false)} className="w-full bg-primary text-on-primary py-4 rounded-xl font-bold mt-8 hover:brightness-110 active:scale-95 transition-all cursor-pointer">
              {locale === "ar" ? "إغلاق النافذة" : "Close"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
