"use client";

import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useLanguage } from "@/context/LanguageContext";

export default function Contact() {
  const { locale, t } = useLanguage();
  const [formState, setFormState] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormState({ name: "", email: "", phone: "", subject: "", message: "" });
    }, 5000);
  };

  const handleChange = (e) => {
    setFormState({ ...formState, [e.target.id]: e.target.value });
  };

  return (
    <div dir={locale === "ar" ? "rtl" : "ltr"} className="bg-surface text-on-surface font-body-md selection:bg-primary-container/30 min-h-screen">
      <Navbar />

      <main className={`pt-24 ${locale === "ar" ? "rtl text-right" : "ltr text-left"}`}>
        {/* Banner Section */}
        <section className="relative h-[300px] flex items-center justify-center overflow-hidden bg-surface-container-high">
          <div className="absolute inset-0 sadu-pattern opacity-10"></div>
          <div className="relative z-10 text-center max-w-4xl px-margin-mobile">
            <h1 className="font-headline-lg text-headline-lg text-primary mb-4">
              {locale === "ar" ? "تواصل معنا" : "Contact Us"}
            </h1>
            <p className="font-body-lg text-on-surface-variant max-w-2xl mx-auto">
              {locale === "ar"
                ? "يسعدنا دائماً الإجابة على استفساراتكم وتقديم الدعم لكم لمشاركة رحلة الفخامة والأصالة."
                : "We are always happy to answer your inquiries and provide support to share the journey of luxury and authenticity."}
            </p>
          </div>
        </section>

        {/* Contact Content Grid */}
        <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-16 md:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
            {/* Contact Details Cards */}
            <div className="lg:col-span-5 space-y-8">
              <h2 className="font-headline-md text-headline-md text-primary mb-4">
                {locale === "ar" ? "معلومات الاتصال" : "Contact Information"}
              </h2>
              <p className="text-on-surface-variant mb-10 leading-relaxed">
                {locale === "ar"
                  ? "يمكنك الاتصال بنا مباشرة أو زيارة صالة العرض الخاصة بنا في الرياض. فريق الدعم متاح لخدمتك دائماً."
                  : "You can contact us directly or visit our showroom in Riyadh. Our support team is always available to serve you."}
              </p>

              {/* Detail Card 1 */}
              <div className="flex gap-6 p-6 rounded-2xl bg-surface-container-low border border-outline-variant/30">
                <span className="material-symbols-outlined text-primary text-4xl flex-shrink-0">
                  location_on
                </span>
                <div>
                  <h4 className="font-bold text-on-surface text-lg mb-2">
                    {locale === "ar" ? "العنوان" : "Address"}
                  </h4>
                  <p className="text-on-surface-variant">
                    {locale === "ar"
                      ? "الرياض، حي المربع، صالة عرض حرفة التراثية"
                      : "Riyadh, Al-Murabba District, Hirfa Heritage Showroom"}
                  </p>
                  <span className="text-xs text-primary font-bold mt-2 block cursor-pointer hover:underline">
                    {locale === "ar" ? "عرض على خرائط جوجل ➔" : "View on Google Maps ➔"}
                  </span>
                </div>
              </div>

              {/* Detail Card 2 */}
              <div className="flex gap-6 p-6 rounded-2xl bg-surface-container-low border border-outline-variant/30">
                <span className="material-symbols-outlined text-primary text-4xl flex-shrink-0">
                  call
                </span>
                <div>
                  <h4 className="font-bold text-on-surface text-lg mb-2">
                    {locale === "ar" ? "الهاتف والدعم" : "Phone & Support"}
                  </h4>
                  <p className="text-on-surface-variant font-sans font-bold">
                    +966 800 123 4567
                  </p>
                  <p className="text-xs text-on-surface-variant/60 mt-1">
                    {locale === "ar" ? "الرقم المجاني: 800-HIRFA-STORE" : "Toll Free: 800-HIRFA-STORE"}
                  </p>
                </div>
              </div>

              {/* Detail Card 3 */}
              <div className="flex gap-6 p-6 rounded-2xl bg-surface-container-low border border-outline-variant/30">
                <span className="material-symbols-outlined text-primary text-4xl flex-shrink-0">
                  mail
                </span>
                <div>
                  <h4 className="font-bold text-on-surface text-lg mb-2">
                    {locale === "ar" ? "البريد الإلكتروني" : "Email Address"}
                  </h4>
                  <p className="text-on-surface-variant font-sans font-bold">
                    contact@hirfa.sa
                  </p>
                  <p className="text-xs text-on-surface-variant/60 mt-1">
                    {locale === "ar" ? "الاستفسارات التجارية: sales@hirfa.sa" : "Business Inquiries: sales@hirfa.sa"}
                  </p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-7 bg-surface-container-lowest p-8 md:p-12 rounded-3xl border border-outline-variant/20 shadow-xl shadow-tertiary/5 relative">
              <h2 className="font-headline-md text-headline-md text-primary mb-6">
                {locale === "ar" ? "أرسل لنا رسالة" : "Send Us a Message"}
              </h2>
              <p className="text-on-surface-variant mb-10">
                {locale === "ar"
                  ? "عبّئ النموذج أدناه وسنقوم بالرد على استفسارك خلال ٢٤ ساعة عمل كحد أقصى."
                  : "Fill out the form below and we will respond to your inquiry within 24 business hours maximum."}
              </p>

              {submitted && (
                <div className="mb-8 p-6 bg-primary-container text-on-primary-container rounded-2xl border border-primary/20 flex items-center gap-3 animate-fade-in font-bold">
                  <span className="material-symbols-outlined text-2xl">check_circle</span>
                  <span>
                    {locale === "ar"
                      ? "تم إرسال رسالتك بنجاح! شكراً لتواصلك مع حرفة."
                      : "Your message has been sent successfully! Thank you for contacting Hirfa."}
                  </span>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="relative group">
                    <input
                      type="text"
                      id="name"
                      required
                      value={formState.name}
                      onChange={handleChange}
                      className={`peer w-full bg-transparent border-0 border-b-2 border-outline-variant py-3 focus:ring-0 transition-all placeholder-transparent ${locale === "ar" ? "text-right" : "text-left"}`}
                      placeholder={locale === "ar" ? "الاسم الكامل" : "Full Name"}
                    />
                    <label
                      htmlFor="name"
                      className={`absolute top-3 ${locale === "ar" ? "right-0 origin-[right]" : "left-0 origin-[left]"} text-on-surface-variant/60 duration-300 transform -translate-y-6 scale-75 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 peer-focus:text-primary`}
                    >
                      {locale === "ar" ? "الاسم الكامل" : "Full Name"}
                    </label>
                  </div>
                  <div className="relative group">
                    <input
                      type="email"
                      id="email"
                      required
                      value={formState.email}
                      onChange={handleChange}
                      className={`peer w-full bg-transparent border-0 border-b-2 border-outline-variant py-3 focus:ring-0 transition-all placeholder-transparent ${locale === "ar" ? "text-right" : "text-left"}`}
                      placeholder={locale === "ar" ? "البريد الإلكتروني" : "Email Address"}
                    />
                    <label
                      htmlFor="email"
                      className={`absolute top-3 ${locale === "ar" ? "right-0 origin-[right]" : "left-0 origin-[left]"} text-on-surface-variant/60 duration-300 transform -translate-y-6 scale-75 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 peer-focus:text-primary`}
                    >
                      {locale === "ar" ? "البريد الإلكتروني" : "Email Address"}
                    </label>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div className="relative group">
                    <input
                      type="tel"
                      id="phone"
                      value={formState.phone}
                      onChange={handleChange}
                      className={`peer w-full bg-transparent border-0 border-b-2 border-outline-variant py-3 focus:ring-0 transition-all placeholder-transparent ${locale === "ar" ? "text-right" : "text-left"}`}
                      placeholder={locale === "ar" ? "رقم الجوال" : "Phone Number"}
                    />
                    <label
                      htmlFor="phone"
                      className={`absolute top-3 ${locale === "ar" ? "right-0 origin-[right]" : "left-0 origin-[left]"} text-on-surface-variant/60 duration-300 transform -translate-y-6 scale-75 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 peer-focus:text-primary`}
                    >
                      {locale === "ar" ? "رقم الجوال (اختياري)" : "Phone Number (Optional)"}
                    </label>
                  </div>
                  <div className="relative group">
                    <input
                      type="text"
                      id="subject"
                      required
                      value={formState.subject}
                      onChange={handleChange}
                      className={`peer w-full bg-transparent border-0 border-b-2 border-outline-variant py-3 focus:ring-0 transition-all placeholder-transparent ${locale === "ar" ? "text-right" : "text-left"}`}
                      placeholder={locale === "ar" ? "الموضوع" : "Subject"}
                    />
                    <label
                      htmlFor="subject"
                      className={`absolute top-3 ${locale === "ar" ? "right-0 origin-[right]" : "left-0 origin-[left]"} text-on-surface-variant/60 duration-300 transform -translate-y-6 scale-75 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 peer-focus:text-primary`}
                    >
                      {locale === "ar" ? "الموضوع" : "Subject"}
                    </label>
                  </div>
                </div>

                <div className="relative group">
                  <textarea
                    id="message"
                    required
                    rows="4"
                    value={formState.message}
                    onChange={handleChange}
                    className={`peer w-full bg-transparent border-x-0 border-t-0 border-b-2 border-outline-variant py-3 focus:ring-0 transition-all placeholder-transparent resize-none ${locale === "ar" ? "text-right" : "text-left"}`}
                    placeholder={locale === "ar" ? "الرسالة" : "Message"}
                  ></textarea>
                  <label
                    htmlFor="message"
                    className={`absolute top-3 ${locale === "ar" ? "right-0 origin-[right]" : "left-0 origin-[left]"} text-on-surface-variant/60 duration-300 transform -translate-y-6 scale-75 peer-placeholder-shown:scale-100 peer-placeholder-shown:translate-y-0 peer-focus:scale-75 peer-focus:-translate-y-6 peer-focus:text-primary`}
                  >
                    {locale === "ar" ? "تفاصيل رسالتك" : "Message Details"}
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full bg-primary text-on-primary py-5 rounded-full font-bold text-lg hover:scale-[1.02] active:scale-95 transition-all shadow-lg shadow-primary/20 flex items-center justify-center gap-3 cursor-pointer"
                >
                  <span>{locale === "ar" ? "إرسال الرسالة" : "Send Message"}</span>
                  <span className="material-symbols-outlined">{locale === "ar" ? "send" : "arrow_forward"}</span>
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
