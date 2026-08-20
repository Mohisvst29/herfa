"use client";

import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useLanguage } from "@/context/LanguageContext";

// Default Our Work Gallery Items
const defaultGalleryItems = [
  {
    id: "work-1",
    category: "embroidery",
    categoryAr: "مطرزات وتطريز زري",
    categoryEn: "Zari Embroidery",
    titleAr: "تطريز الزري الذهبي النادر على الجلابيات",
    titleEn: "Rare Gold Zari Embroidery on Jalabiyas",
    descAr: "حياكة يدوية خيوط ذهبية أصيلة تبرز التراث السعودي في أبهى صور الفخامة الملكية.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDBDsEZnUTkDuC7vyP-mQrnWoA3312dN3yD8RfnHgTC5nynQqWgsN4OsBOD80DpoCe2KV-GLav6WFCNZlCKRq8f8qhnw0mdsv56jfJLH2bQdxOBFDDHfDQP03I3UZcFvy2-3PYde9aDqygX84l7mRiyQ0xOReCXzOJ17tPVPvd6vGDN8jsEyZsmExblyWeOBrf1idFtlHfUAT5yMfaNYeP4PQw-73oBO9O4vM3W10gVJMXVD6y1cTPJECafFvrpsIc5yVYXy_yArUI"
  },
  {
    id: "work-2",
    category: "weaving",
    categoryAr: "حياكة الجلابيات التراثية",
    categoryEn: "Jalabiya Weaving",
    titleAr: "حياكة الحرير الهندي المخملي بأيدي سعودية",
    titleEn: "Weaving Velvet Silk by Saudi Artisans",
    descAr: "تصاميم تعكس الكشخة السعودية الأصيلة بروح التراث الملكي العريق.",
    image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: "work-3",
    category: "perfumes",
    categoryAr: "عطور ونفحات الشرق",
    categoryEn: "Oriental Perfumes",
    titleAr: "تقطير الورد الطائفي وعنبر الحرمين",
    titleEn: "Distilling Taif Rose & Amber",
    descAr: "إنتاج عطور شرقية عتيقة مستخلصة من أندر زيوت العود والعنبر.",
    image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: "work-4",
    category: "materials",
    categoryAr: "خامات نادرة ومجوهرات",
    categoryEn: "Rare Materials & Jewels",
    titleAr: "انتقاء الخامات التراثية النادرة",
    titleEn: "Selecting Heritage Materials",
    descAr: "اختيار جبال ومزارع الجزيرة العربية لأكثر الأقمشة والمكونات نقاءً.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBPnaOFVA-JidNist-qseWu-Z-VkPUOWEkqLGGMtfzVdc6UPncs6Tlspn7h-MI-IzLaWSlp-GDBIU4MZokSMHI3bQHr_o7bg3FvpYTxkOosEFasDxPijYKK1YejSVz8T2EeBBtJ0tcXzk7zsqVkoDnxza0zmfL2lyNiYq64A9me92dUevntnxR36X6MdYoIXSQyWm-MXoUgN6j1bhD2h7G7lW2JnSn_3m3ZsxtsrLhxO5E0qn_fzv49pPaNKOgNbDO86_zzobmFU44"
  },
  {
    id: "work-5",
    category: "embroidery",
    categoryAr: "مطرزات وتطريز زري",
    categoryEn: "Zari Embroidery",
    titleAr: "تطريز الأطراف الحريرية بدقة متناهية",
    titleEn: "Intricate Silk Border Embroidery",
    descAr: "دقة التفاصيل وفخامة الخياطة التي تمر باختبارات فحص الجودة الملكية.",
    image: "https://images.unsplash.com/photo-1615397323674-3ee1c3a652a2?q=80&w=1000&auto=format&fit=crop"
  },
  {
    id: "work-6",
    category: "weaving",
    categoryAr: "حياكة الجلابيات التراثية",
    categoryEn: "Jalabiya Weaving",
    titleAr: "العبايات التراثية السعودية وتفاصيل العز",
    titleEn: "Saudi Heritage Abayas Showcase",
    descAr: "مزيج فاخر بين الأصالة والمعاصرة لتمكين الحرفية السعودية في المحافل.",
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=1000&auto=format&fit=crop"
  }
];

export default function OurWork() {
  const { locale, t } = useLanguage();
  const [galleryItems, setGalleryItems] = useState(defaultGalleryItems);
  const [activeFilter, setActiveFilter] = useState("all");
  const [selectedImageModal, setSelectedImageModal] = useState(null);

  useEffect(() => {
    const storedGallery = localStorage.getItem("our_work_gallery");
    if (storedGallery) {
      try {
        const parsed = JSON.parse(storedGallery);
        if (Array.isArray(parsed) && parsed.length > 0) setGalleryItems(parsed);
      } catch (e) {}
    }
  }, []);

  const filteredGallery = activeFilter === "all"
    ? galleryItems
    : galleryItems.filter(item => item.category === activeFilter);

  const steps = [
    {
      num: locale === "ar" ? "١" : "1",
      titleAr: "انتقاء الخامات النادرة",
      titleEn: "Selecting Rare Materials",
      descAr: "نبدأ بالبحث في جبال ومزارع الجزيرة العربية عن المواد الأكثر نقاءً، مثل الحرير الهندي الفاخر، والزيوت العطرية العتيقة، والورد الطائفي النادر.",
      descEn: "We start by searching the Arabian Peninsula for the purest materials, such as premium Indian silk, vintage essential oils, and rare Taif rose.",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuBPnaOFVA-JidNist-qseWu-Z-VkPUOWEkqLGGMtfzVdc6UPncs6Tlspn7h-MI-IzLaWSlp-GDBIU4MZokSMHI3bQHr_o7bg3FvpYTxkOosEFasDxPijYKK1YejSVz8T2EeBBtJ0tcXzk7zsqVkoDnxza0zmfL2lyNiYq64A9me92dUevntnxR36X6MdYoIXSQyWm-MXoUgN6j1bhD2h7G7lW2JnSn_3m3ZsxtsrLhxO5E0qn_fzv49pPaNKOgNbDO86_zzobmFU44"
    },
    {
      num: locale === "ar" ? "٢" : "2",
      titleAr: "الحياكة والتطريز اليدوي",
      titleEn: "Weaving & Hand Embroidery",
      descAr: "بأنامل حرفيات سعوديات ذوات خبرة ممتدة، تُنسج القطع والجلابيات وتُطرز يدوياً بخيوط الزري الذهبية الأصيلة لإبراز الهوية الوطنية العريقة.",
      descEn: "Woven and hand-embroidered by experienced Saudi female artisans using authentic gold zari threads to highlight our rich national identity.",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuDBDsEZnUTkDuC7vyP-mQrnWoA3312dN3yD8RfnHgTC5nynQqWgsN4OsBOD80DpoCe2KV-GLav6WFCNZlCKRq8f8qhnw0mdsv56jfJLH2bQdxOBFDDHfDQP03I3UZcFvy2-3PYde9aDqygX84l7mRiyQ0xOReCXzOJ17tPVPvd6vGDN8jsEyZsmExblyWeOBrf1idFtlHfUAT5yMfaNYeP4PQw-73oBO9O4vM3W10gVJMXVD6y1cTPJECafFvrpsIc5yVYXy_yArUI"
    },
    {
      num: locale === "ar" ? "٣" : "3",
      titleAr: "الجودة والفحص الملكي",
      titleEn: "Royal Quality Control",
      descAr: "تمر كل قطعة بمراحل فحص دقيقة واختبارات لضمان جودة حرفة الاستثنائية التي تليق بعملائنا الفخورين بهويتهم التراثية.",
      descEn: "Each item passes through rigorous inspection and quality testing to guarantee Hirfa's exceptional standards for our proud clientele.",
      img: "https://lh3.googleusercontent.com/aida-public/AB6AXuCoUXvq8di2b8ImZ6KOXa6TcsChzsbosdF7piCKD-j30qh1yIbhGJfBmv5yCvpGYp9yS3tIYJKZrt0lqg5cw_tIeuE0rVHauRj4-2ephtFjtZXIkxJgSbbPJB-DKdP_k-QeF86CkF1VUX6tKsVsDBlwyxYnAykNFFUEzYPjOiG6FS_VOfaoVxnDX6cj93L2zU9mnxxopiVtr6qISkLqimQuAR2JoZDKhHeQwNMtincYcI8KtG9uuNexc2edsWsDgjwV5jvVii3ue1A"
    }
  ];

  return (
    <div dir={locale === "ar" ? "rtl" : "ltr"} className="bg-[#fcfbf7] text-[#1e2b22] min-h-screen selection:bg-[#D4AF37]/20 font-sans">
      <Navbar />

      {/* Hero Header */}
      <section className="relative pt-36 pb-16 px-4 md:px-8 max-w-7xl mx-auto text-center animate-fade-in">
        <span className="text-xs text-[#D4AF37] uppercase tracking-[0.3em] block mb-3 font-bold">
          {locale === "ar" ? "أصالة وإبداع" : "Heritage & Artistry"}
        </span>
        <h1 className="text-3xl md:text-5xl text-[#1e2b22] font-extrabold mb-6">
          {locale === "ar" ? "أعمالنا ومعرض صور الحرفية الملكية" : "Our Work │ Craftsmanship Showcase"}
        </h1>
        <p className="text-slate-600 max-w-2xl mx-auto leading-relaxed text-sm md:text-base">
          {locale === "ar" 
            ? "استكشفي ألبوم ومعرض أعمالنا التراثية السعودية؛ من خيوط التطريز الزري اليدوية وحتى خامات الحرير والعطور الشرقية النادرة."
            : "Explore our gallery of Saudi heritage crafts, from hand-stitched gold zari embroidery to fine velvet silk and rare oriental perfumes."}
        </p>
        <div className="w-24 h-0.5 bg-[#D4AF37]/40 mx-auto mt-8"></div>
      </section>

      {/* SECTION 1: PHOTO GALLERY SHOWCASE (معرض الصور التفاعلي) */}
      <section className="py-12 px-4 md:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-2xl md:text-3xl font-bold text-[#1e2b22] mb-3">
            {locale === "ar" ? "📸 معرض الصور الحرفية لمتجر حرفة" : "📸 Craftsmanship Photo Gallery"}
          </h2>
          <p className="text-slate-500 text-xs md:text-sm">اضغطي على أي صورة لاستعراض تفاصيلها وجودتها بالكامل</p>

          {/* Category Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-2 md:gap-3 mt-6">
            {[
              { id: "all", ar: "جميع الصور", en: "All Works" },
              { id: "embroidery", ar: "مطرزات وتطريز زري", en: "Zari Embroidery" },
              { id: "weaving", ar: "حياكة الجلابيات", en: "Jalabiya Weaving" },
              { id: "perfumes", ar: "عطور ونفحات", en: "Oriental Perfumes" },
              { id: "materials", ar: "خامات نادرة", en: "Rare Materials" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id)}
                className={`px-4 py-2 rounded-full text-xs font-bold transition-all duration-300 cursor-pointer shadow-xs ${
                  activeFilter === tab.id
                    ? "bg-[#D4AF37] text-slate-950 font-extrabold shadow-md scale-105"
                    : "bg-white border border-[#D4AF37]/20 text-slate-700 hover:border-[#D4AF37] hover:text-[#D4AF37]"
                }`}
              >
                {locale === "ar" ? tab.ar : tab.en}
              </button>
            ))}
          </div>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGallery.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedImageModal(item)}
              className="group bg-white border border-[#D4AF37]/20 rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 cursor-pointer transform hover:-translate-y-1"
            >
              <div className="h-64 relative overflow-hidden bg-slate-900">
                <img
                  src={item.image}
                  alt={locale === "ar" ? item.titleAr : item.titleEn}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 opacity-90 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-60 group-hover:opacity-40 transition-opacity"></div>
                <span className="absolute top-3 right-3 bg-[#D4AF37] text-slate-950 font-bold text-[10px] px-3 py-1 rounded-full shadow-md">
                  {locale === "ar" ? item.categoryAr : item.categoryEn}
                </span>
                <div className="absolute bottom-3 left-3 bg-white/80 backdrop-blur-md p-2 rounded-full text-slate-950 opacity-0 group-hover:opacity-100 transition-opacity">
                  <span className="material-symbols-outlined text-lg">fullscreen</span>
                </div>
              </div>

              <div className="p-5 space-y-2">
                <h3 className="font-bold text-[#1e2b22] text-base group-hover:text-[#D4AF37] transition-colors">
                  {locale === "ar" ? item.titleAr : item.titleEn}
                </h3>
                <p className="text-slate-500 text-xs leading-relaxed line-clamp-2">
                  {locale === "ar" ? item.descAr : item.descEn}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION 2: WORK STEPS & NARRATIVE */}
      <section className="py-16 px-4 md:px-8 max-w-7xl mx-auto border-t border-[#D4AF37]/20 mt-16">
        <div className="text-center mb-16">
          <span className="text-xs text-[#D4AF37] uppercase tracking-widest block font-bold mb-2">رحلتنا الحرفية</span>
          <h2 className="text-2xl md:text-4xl font-extrabold text-[#1e2b22]">خطوات صناعة الفخامة التراثية</h2>
        </div>

        <div className="space-y-24">
          {steps.map((step, i) => (
            <div 
              key={i} 
              className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center ${
                i % 2 === 1 ? "lg:flex-row-reverse" : ""
              }`}
            >
              {/* Image Column */}
              <div className={`relative ${i % 2 === 1 ? "lg:order-2" : ""}`}>
                <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-xl border border-[#D4AF37]/20">
                  <img src={step.img} alt={locale === "ar" ? step.titleAr : step.titleEn} className="w-full h-full object-cover hover:scale-105 transition-transform duration-700" />
                </div>
                <div className={`absolute -top-6 ${locale === "ar" ? "-right-6" : "-left-6"} w-14 h-14 bg-[#D4AF37] text-slate-950 rounded-full flex items-center justify-center text-xl font-bold font-sans shadow-lg`}>
                  {step.num}
                </div>
              </div>

              {/* Text Column */}
              <div className={`text-[#1e2b22] ${locale === "ar" ? "text-right" : "text-left"} ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                <h3 className="text-2xl md:text-3xl text-[#1e2b22] mb-6 font-bold">
                  {locale === "ar" ? step.titleAr : step.titleEn}
                </h3>
                <p className="text-slate-600 leading-relaxed text-base md:text-lg mb-6">
                  {locale === "ar" ? step.descAr : step.descEn}
                </p>
                <div className={`w-16 h-0.5 bg-[#D4AF37] ${locale === "ar" ? "mr-0 ml-auto" : "ml-0 mr-auto"}`}></div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Workshop Manifesto */}
      <section className="py-20 bg-white border-y border-[#D4AF37]/20 my-20">
        <div className="max-w-4xl mx-auto text-center px-4">
          <span className="material-symbols-outlined text-[#D4AF37] text-6xl mb-6">
            workspace_premium
          </span>
          <h3 className="text-2xl md:text-3xl text-[#1e2b22] mb-6 font-bold">
            {locale === "ar" ? "رؤيتنا للحرفية السعودية" : "Our Vision for Saudi Craftsmanship"}
          </h3>
          <p className="text-slate-600 leading-relaxed mb-8 text-base">
            {locale === "ar"
              ? "نلتزم في حرفة بتمكين المرأة السعودية الموهوبة وتوفير بيئة تبرز المهارات المتوارثة، محوّلين الفنون اليدوية القديمة إلى أيقونات عصرية تتباهى بها كل امرأة سعودية فخورة بجذورها."
              : "At Hirfa, we are committed to empowering talented Saudi women and providing an environment that displays inherited skills, transforming ancient handcrafts into modern icons for every proud Saudi woman."}
          </p>
        </div>
      </section>

      {/* Lightbox Modal for Photo Gallery */}
      {selectedImageModal && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-[#fcfbf7] text-slate-900 border border-[#D4AF37]/30 rounded-3xl max-w-3xl w-full overflow-hidden shadow-2xl relative">
            <div className="relative h-96 bg-slate-900">
              <img
                src={selectedImageModal.image}
                alt={locale === "ar" ? selectedImageModal.titleAr : selectedImageModal.titleEn}
                className="w-full h-full object-cover"
              />
              <button
                onClick={() => setSelectedImageModal(null)}
                className="absolute top-4 left-4 bg-black/60 text-white p-2 rounded-full hover:bg-black transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <div className="p-6 space-y-3">
              <span className="bg-[#D4AF37] text-slate-950 font-bold text-xs px-3 py-1 rounded-full inline-block">
                {locale === "ar" ? selectedImageModal.categoryAr : selectedImageModal.categoryEn}
              </span>
              <h3 className="text-xl font-bold text-[#1e2b22]">
                {locale === "ar" ? selectedImageModal.titleAr : selectedImageModal.titleEn}
              </h3>
              <p className="text-slate-600 text-sm leading-relaxed">
                {locale === "ar" ? selectedImageModal.descAr : selectedImageModal.descEn}
              </p>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
