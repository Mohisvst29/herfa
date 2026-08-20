"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

export default function HomeAlt() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    // Scroll interaction for Navigation
    const handleScroll = () => {
      if (window.scrollY > 100) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);

    // Intersection Observer for Animation
    const observerOptions = { threshold: 0.15 };
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          if (entry.target.querySelector("#stat1")) {
            animateCounters();
          }
        }
      });
    }, observerOptions);

    document.querySelectorAll(".fade-in-section").forEach((section) => observer.observe(section));

    // Counter Animation
    function animateCounters() {
      const stats = [
        { id: "stat1", target: 20 },
        { id: "stat2", target: 500 },
        { id: "stat3", target: 10000 },
        { id: "stat4", target: 15 },
      ];
      stats.forEach((stat) => {
        const element = document.getElementById(stat.id);
        if (!element || element.dataset.animated) return;
        element.dataset.animated = "true";
        let current = 0;
        const duration = 2000;
        const steps = 60;
        const increment = stat.target / steps;
        const stepTime = duration / steps;

        const timer = setInterval(() => {
          current += increment;
          if (current >= stat.target) {
            let text = stat.target;
            if (stat.id === "stat3") text = stat.target / 1000 + "k+";
            else text += "+";
            element.innerText = text;
            clearInterval(timer);
          } else {
            element.innerText = Math.floor(current);
          }
        }, stepTime);
      });
    }

    return () => {
      window.removeEventListener("scroll", handleScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <>
      {/* TopNavBar */}
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-500 border-b border-outline-variant/30 ${
          scrolled ? "py-2 shadow-lg bg-surface/95" : "py-4 bg-surface/80 backdrop-blur-xl"
        }`}
        id="top-nav"
      >
        <div className="flex justify-between items-center w-full px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto rtl">
          <div className="flex items-center gap-12">
            <h1 className="font-headline text-3xl md:text-4xl gold-text tracking-tight">
              حرفة
            </h1>
            <div className="hidden lg:flex gap-8 items-center">
              <Link
                className="font-body text-sm font-medium gold-text border-b-2 border-primary-container pb-1 transition-all"
                href="/"
              >
                الرئيسية
              </Link>
              <Link
                className="font-body text-sm font-medium text-on-surface-variant hover:text-primary transition-colors"
                href="#"
              >
                من نحن
              </Link>
              <Link
                className="font-body text-sm font-medium text-on-surface-variant hover:text-primary transition-colors"
                href="#"
              >
                المتجر
              </Link>
              <Link
                className="font-body text-sm font-medium text-on-surface-variant hover:text-primary transition-colors"
                href="/perfumes"
              >
                العطور
              </Link>
              <Link
                className="font-body text-sm font-medium text-on-surface-variant hover:text-primary transition-colors"
                href="#"
              >
                المقالات
              </Link>
              <Link
                className="font-body text-sm font-medium text-on-surface-variant hover:text-primary transition-colors"
                href="#"
              >
                تواصل معنا
              </Link>
              <Link
                className="font-body text-sm font-medium text-on-surface-variant hover:text-primary transition-colors whitespace-nowrap"
                href="#"
              >
                سياسة الخصوصية والاسترجاع
              </Link>
            </div>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-4 ml-4">
              <button className="material-symbols-outlined text-on-surface-variant hover:text-primary transition-colors">
                search
              </button>
              <button className="material-symbols-outlined text-on-surface-variant hover:text-primary transition-colors">
                shopping_cart
              </button>
              <span className="text-xs font-bold text-on-surface-variant cursor-pointer hover:text-primary transition-colors">
                EN
              </span>
            </div>
            <button className="gold-bg text-on-primary-container px-8 py-2.5 rounded-full font-bold text-xs uppercase tracking-wider hover:opacity-90 transition-all active:scale-95 shadow-sm">
              تسوق الآن
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative h-screen flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center scale-105"
          style={{
            backgroundImage:
              "url('https://lh3.googleusercontent.com/aida-public/AB6AXuCS_g0yxNh_Q9jOoLDoYA0JYnobp6sDnRpCijhKoA09vXvbnmbOkE3-5QOG7iaCxKZiOECEYOdMQCJKWlqpmFOKsNC1DahKduXZATEIYXU_zO7ZMZJM6seT-BDff29iBCRYcjySE5CHfE5xWZ6pM3u8rSd1nU5in_MDSw9xuzsiciY_sPplHee6DNpjhxPQuO1M_RpPL_j9F_eqa0o1UJrzPSN6j0USAJQ7r2ekLkUqb2yaOxQ_fhqgQ6xpO1KEWf830e72PoNl7CM')",
          }}
        ></div>
        <div className="absolute inset-0 hero-gradient"></div>
        <div className="relative z-10 text-center max-w-5xl px-margin-mobile mt-20">
          <span className="inline-block px-5 py-2 border gold-border gold-text font-bold text-[11px] uppercase tracking-[0.4em] mb-10 rounded-full bg-surface/20 backdrop-blur-sm">
            إطلاق حصري: مجموعة الشتاء 2024
          </span>
          <h2 className="font-headline text-5xl md:text-7xl lg:text-8xl text-on-surface mb-8 leading-tight tracking-tight">
            سحر نجد.. <br className="hidden md:block" /> يروى في قطع عصرية فاخرة
          </h2>
          <p className="font-body text-body-lg text-on-surface-variant mb-12 max-w-2xl mx-auto leading-relaxed">
            نحتفي بالهوية السعودية عبر تصاميم تجمع بين دفء الماضي وخطوط
            المستقبل. اكتشفي مجموعتنا الجديدة المستوحاة من رمال العلا.
          </p>
          <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
            <button className="gold-bg text-on-primary-container px-14 py-5 rounded-full font-bold hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
              تسوقي المجموعة الجديدة
            </button>
            <button className="group flex items-center gap-3 text-on-surface font-medium hover:text-primary transition-colors duration-300">
              <span className="border-b border-transparent group-hover:border-primary">
                شاهدي الفيلم القصير
              </span>
              <span className="material-symbols-outlined rounded-full border border-outline p-2 group-hover:bg-primary group-hover:text-white group-hover:border-primary transition-all">
                play_arrow
              </span>
            </button>
          </div>
        </div>
        <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 opacity-60">
          <span className="text-[10px] tracking-[0.5em] font-bold uppercase">
            اكتشفي المزيد
          </span>
          <span className="material-symbols-outlined text-primary-container text-3xl animate-bounce">
            expand_more
          </span>
        </div>
      </header>

      {/* Featured Products */}
      <section className="py-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto fade-in-section">
        <div className="flex flex-col md:flex-row justify-between items-end mb-20 gap-8">
          <div className="max-w-xl">
            <span className="gold-text font-bold text-xs uppercase tracking-[0.3em] mb-4 block">
              المختارات الحصرية
            </span>
            <h3 className="font-headline text-4xl md:text-5xl text-on-surface">
              قطع أيقونية لا تُنسى
            </h3>
            <div className="w-20 h-1 gold-bg mt-6"></div>
            <p className="text-on-surface-variant mt-8 text-body-lg">
              نقدم لكِ نخبة من المنتجات التي صُممت بعناية فائقة لتكون رفيقة
              أناقتكِ الدائمة، مستوحاة من عراقة الأرض.
            </p>
          </div>
          <Link
            className="gold-text font-bold text-sm border-b-2 gold-border pb-1 hover:opacity-70 transition-all flex items-center gap-2 group"
            href="#"
          >
            عرض كافة المنتجات
            <span className="material-symbols-outlined text-sm group-hover:translate-x-[-4px] transition-transform">
              arrow_back
            </span>
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          <div className="group">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl mb-8 bg-surface-container">
              <img
                alt="عباءة سديم"
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDbN4zyoed5e3lEw8EQUCSk9S3sgPv-0evtp4KqLayCB3QMvSHUnrOnYGiZ_mVxGcbse5sTUcmgid3xTGdtjbOHRbzxRzwomZpTddr5og2rAgZ4gqUrUbwc3FZId5gCiTinxhS_ilKjnTa1JAJCCux13BEq6z6Z67zDpVdfBGi5MOWKH1eCLs7a8-vJVTQ_Z6hLzjKA746BrX6XK0iF0HGqBF7aL5b8lntFwkwAhFbdqRpDCnOLf6V0UMRj161FUsf8eit9g84960M"
              />
              <div className="absolute top-6 right-6 bg-white/95 backdrop-blur-md px-4 py-1.5 rounded-full text-[10px] font-black gold-text shadow-lg uppercase tracking-wider">
                الأكثر مبيعاً
              </div>
              <button className="absolute bottom-6 left-6 right-6 bg-on-surface text-surface py-4 rounded-xl opacity-0 translate-y-6 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 font-bold text-xs uppercase tracking-widest shadow-2xl">
                إضافة للسلة
              </button>
            </div>
            <div className="flex justify-between items-start px-2">
              <div>
                <h4 className="font-headline text-2xl text-on-surface mb-1">
                  عباءة "سديم" الحريرية
                </h4>
                <p className="text-on-surface-variant text-sm font-medium">
                  حرير طبيعي - تطريز يدوي فاخر
                </p>
              </div>
              <span className="font-bold gold-text text-lg">٢,٤٥٠ ر.س</span>
            </div>
          </div>
          <div className="group">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl mb-8 bg-surface-container">
              <img
                alt="عطر رمال"
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuD6YR0MA6gvVj959kPP6xQh0w1_oLBiDYFEb_HCBn_pVBg09eWIUf1DfDysflTpZYC2fJaHIbkmnpjezs00KPOPZ1J6g2ZgPYb7qRja00FYTBnLnEV8gQ2ceTOr-QNm-OPXCkXdrR5oST6YmRZNC0fGR_ZIPeweu8OvJFxaMjqIdmR_lkf9UvXMlTdAXpSy6i0Ob4CX-QRCEdy3Uxs5tG11lXVZPvS6lW-JG7fj-Jpe6-NIm1QhfMAAyxtnhqjJ2AWpRK9Z2nGIEaQ"
              />
              <button className="absolute bottom-6 left-6 right-6 bg-on-surface text-surface py-4 rounded-xl opacity-0 translate-y-6 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 font-bold text-xs uppercase tracking-widest shadow-2xl">
                إضافة للسلة
              </button>
            </div>
            <div className="flex justify-between items-start px-2">
              <div>
                <h4 className="font-headline text-2xl text-on-surface mb-1">
                  عطر "رمال" المركز
                </h4>
                <p className="text-on-surface-variant text-sm font-medium">
                  خشب الصندل - عنبر معتق
                </p>
              </div>
              <span className="font-bold gold-text text-lg">٧٨٠ ر.س</span>
            </div>
          </div>
          <div className="group">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl mb-8 bg-surface-container">
              <img
                alt="حقيبة السراب"
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBWVUAmqyzLPnRsn-Xe3teUPtqx517ehvbjLq5e7Gh_fzPbZNoKdMhB8CCe867pNLMkT6Lf6d4f4JyrwO8oucA7RTpek9p4WZ98LMjhNGrtUj4XVPCgrA3tAoSOV-kegNAr8u7Yfe7Lv5cE-szBjX-ZF5GCLlSgQJnHxxxbtFcMmHuSWf1S3aRaSWPhAEAZv-Xs5mMPON9Vc0Zh9PJjywIGlI0cWQqUNzD6BV7w9P8_unQt4plIo44T_JjtJCacpX2OCFPT54jMZPU"
              />
              <div className="absolute top-6 right-6 gold-bg text-on-primary-container px-4 py-1.5 rounded-full text-[10px] font-black shadow-lg uppercase tracking-wider">
                إصدار محدود
              </div>
              <button className="absolute bottom-6 left-6 right-6 bg-on-surface text-surface py-4 rounded-xl opacity-0 translate-y-6 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-500 font-bold text-xs uppercase tracking-widest shadow-2xl">
                إضافة للسلة
              </button>
            </div>
            <div className="flex justify-between items-start px-2">
              <div>
                <h4 className="font-headline text-2xl text-on-surface mb-1">
                  حقيبة "السراب" الجلدية
                </h4>
                <p className="text-on-surface-variant text-sm font-medium">
                  جلد نعام فاخر - إبزيم ذهبي
                </p>
              </div>
              <span className="font-bold gold-text text-lg">٣,١٠٠ ر.س</span>
            </div>
          </div>
        </div>
      </section>

      {/* From Us / Story Section */}
      <section className="bg-surface-container py-section-gap relative overflow-hidden">
        <div className="absolute inset-0 sadu-pattern"></div>
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="order-2 lg:order-1 relative fade-in-section">
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-6">
                  <img
                    alt="حرفة"
                    className="rounded-2xl w-full aspect-[3/4] object-cover shadow-2xl hover:scale-[1.02] transition-transform duration-500"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDBDsEZnUTkDuC7vyP-mQrnWoA3312dN3yD8RfnHgTC5nynQqWgsN4OsBOD80DpoCe2KV-GLav6WFCNZlCKRq8f8qhnw0mdsv56jfJLH2bQdxOBFDDHfDQP03I3UZcFvy2-3PYde9aDqygX84l7mRiyQ0xOReCXzOJ17tPVPvd6vGDN8jsEyZsmExblyWeOBrf1idFtlHfUAT5yMfaNYeP4PQw-73oBO9O4vM3W10gVJMXVD6y1cTPJECafFvrpsIc5yVYXy_yArUI"
                  />
                  <div className="gold-bg p-8 rounded-2xl text-on-primary-container shadow-xl">
                    <h5 className="font-headline text-2xl mb-3">أصالة سعودية</h5>
                    <p className="text-sm opacity-90 leading-relaxed font-medium">
                      كل قطعة هي امتداد لتاريخنا العريق، تُصنع بأيدي حرفيات يقدّرن
                      معنى الأصالة الحقيقي.
                    </p>
                  </div>
                </div>
                <div className="pt-16 space-y-6">
                  <div className="aspect-square bg-surface-dim rounded-2xl flex flex-col items-center justify-center p-8 text-center border border-outline-variant/50 shadow-inner group hover:bg-surface-container-high transition-colors">
                    <span className="material-symbols-outlined gold-text text-6xl mb-4 group-hover:scale-110 transition-transform">
                      diamond
                    </span>
                    <p className="font-headline text-xl">جودة بلا تنازلات</p>
                    <p className="text-xs text-on-surface-variant mt-2">
                      معايير عالمية بروح محلية
                    </p>
                  </div>
                  <img
                    alt="موديل"
                    className="rounded-2xl w-full aspect-[3/4] object-cover shadow-2xl hover:scale-[1.02] transition-transform duration-500"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBPnaOFVA-JidNist-qseWu-Z-VkPUOWEkqLGGMtfzVdc6UPncs6Tlspn7h-MI-IzLaWSlp-GDBIU4MZokSMHI3bQHr_o7bg3FvpYTxkOosEFasDxPijYKK1YejSVz8T2EeBBtJ0tcXzk7zsqVkoDnxza0zmfL2lyNiYq64A9me92dUevntnxR36X6MdYoIXSQyWm-MXoUgN6j1bhD2h7G7lW2JnSn_3m3ZsxtsrLhxO5E0qn_fzv49pPaNKOgNbDO86_zzobmFU44"
                  />
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2 fade-in-section">
              <span className="gold-text font-bold text-xs uppercase tracking-[0.4em] mb-6 block">
                قصتنا - من نحن
              </span>
              <h3 className="font-headline text-5xl md:text-6xl text-on-surface mb-10 leading-[1.1] tracking-tight">
                حرفة.. <br /> حيث تلتقي الحكاية{" "}
                <span className="gold-text italic">بالفخامة</span>
              </h3>
              <div className="space-y-8 text-on-surface-variant font-body text-lg leading-relaxed">
                <p>
                  بدأت "حرفة" كحلم لتوثيق الجمال المختبئ في ثنايا التراث السعودي،
                  وتحويله إلى واقع ملموس يمكن ارتداؤه واقتناؤه في أرقى المحافل
                  العالمية.
                </p>
                <p>
                  نحن نؤمن بأن الفخامة الحقيقية تكمن في التفاصيل التي لا تُرى إلا
                  بالبصيرة؛ في لمسة الحرير النقي، وفي ثبات العطر النادر، وفي فخر
                  الانتماء لأرض الجود.
                </p>
                <ul className="space-y-5 pt-4">
                  <li className="flex items-center gap-4 group">
                    <span className="w-2 h-2 gold-bg rounded-full group-hover:scale-150 transition-transform"></span>
                    <span className="font-medium text-on-surface">
                      تمكين الحرفيين المحليين في كافة مناطق المملكة.
                    </span>
                  </li>
                  <li className="flex items-center gap-4 group">
                    <span className="w-2 h-2 gold-bg rounded-full group-hover:scale-150 transition-transform"></span>
                    <span className="font-medium text-on-surface">
                      استخدام مواد مستدامة تحافظ على جمال طبيعة أرضنا.
                    </span>
                  </li>
                  <li className="flex items-center gap-4 group">
                    <span className="w-2 h-2 gold-bg rounded-full group-hover:scale-150 transition-transform"></span>
                    <span className="font-medium text-on-surface">
                      تصاميم حصرية لا تتكرر، تمنحك تفرداً وتألقاً تاماً.
                    </span>
                  </li>
                </ul>
                <div className="pt-10">
                  <button className="border-2 gold-border gold-text px-12 py-5 rounded-full hover:bg-[#d4af37] hover:text-on-primary-container transition-all duration-500 font-bold text-sm uppercase tracking-widest">
                    تعرفي على رحلتنا كاملة
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 gold-bg text-on-primary-container overflow-hidden">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
          <div className="fade-in-section">
            <div className="font-headline text-5xl md:text-7xl mb-4" id="stat1">
              0
            </div>
            <div className="text-[10px] font-black uppercase tracking-[0.4em] opacity-80">
              عاماً من الخبرة
            </div>
          </div>
          <div className="fade-in-section" style={{ transitionDelay: "100ms" }}>
            <div className="font-headline text-5xl md:text-7xl mb-4" id="stat2">
              0
            </div>
            <div className="text-[10px] font-black uppercase tracking-[0.4em] opacity-80">
              تصميم فريد
            </div>
          </div>
          <div className="fade-in-section" style={{ transitionDelay: "200ms" }}>
            <div className="font-headline text-5xl md:text-7xl mb-4" id="stat3">
              0
            </div>
            <div className="text-[10px] font-black uppercase tracking-[0.4em] opacity-80">
              عميلة سعيدة
            </div>
          </div>
          <div className="fade-in-section" style={{ transitionDelay: "300ms" }}>
            <div className="font-headline text-5xl md:text-7xl mb-4" id="stat4">
              0
            </div>
            <div className="text-[10px] font-black uppercase tracking-[0.4em] opacity-80">
              جوائز تميز
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto">
        <div className="bg-surface-container-low rounded-[4rem] p-12 md:p-28 text-center relative shadow-sm border border-outline-variant/30">
          <span className="material-symbols-outlined gold-text opacity-20 text-8xl absolute top-12 left-1/2 -translate-x-1/2 select-none">
            format_quote
          </span>
          <div className="max-w-4xl mx-auto relative z-10">
            <p className="font-headline text-3xl md:text-5xl text-on-surface mb-16 italic leading-relaxed">
              "حرفة هي وجهتي الدائمة عندما أبحث عن قطعة تميزني في المناسبات الكبرى.
              جودة القماش والاهتمام المذهل بالتفاصيل يجعلك تشعرين بالفخر حقاً
              بهويتنا."
            </p>
            <div className="flex items-center justify-center gap-6">
              <div className="text-right">
                <h6 className="font-bold text-on-surface text-xl">العنود بنت فيصل</h6>
                <p className="text-xs gold-text font-bold uppercase tracking-widest mt-1">
                  عميلة دائمة وفخورة
                </p>
              </div>
              <div className="w-16 h-16 gold-border border-2 rounded-full p-1 overflow-hidden">
                <img
                  alt="avatar"
                  className="w-full h-full object-cover rounded-full"
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuAKy0lV2wBGGM9cEdGGkX4yrl8u_eg92WUYzlTR2vSd213I3uuy2-K_Sszp7uDx188qtQkWUxfH98B1R11zGSFuaJrR0epZzkQ4mpxik3cIOn-_xwXxB6rjOBElj5eXXaFYcb9PXse7cwbjvMx6ACAdBmBCeVvIAD_PcBjoYgWXfSKhwzXRsag2wfj7FW9bGFW5t7j--qPgmY-zsV1U3FTR9BzokabfYk_-MckWi4dsp0B3BcTsI6kuMoHHjDGWt2ozczkwSRBQg_U"
                />
              </div>
            </div>
          </div>
          <div className="flex justify-center gap-3 mt-16">
            <div className="w-2.5 h-2.5 rounded-full gold-bg"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-outline-variant/50 hover:bg-primary-container transition-colors cursor-pointer"></div>
            <div className="w-2.5 h-2.5 rounded-full bg-outline-variant/50 hover:bg-primary-container transition-colors cursor-pointer"></div>
          </div>
        </div>
      </section>

      {/* CTA Newsletter */}
      <section className="relative h-[650px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAsq7O0EKhelbtGdZtWMd49wdnIY3CCGu47FC9Wqzs1sg0keJM3sCzgtUpIrfb89RM8rkFf2hbhpmhXXh0_favzwwp74ndzF_Fnplyp3DdOvvyWHRD8lmGG4uBi6IumcJY0YYWVP4qSJEGIZt7zyedzwqtgCkyaWAa9AcCBEcT2h3dBHfaU4v6k49HbBN1uvTfIaYU6EeqO3di_wD5GRrK3j10lrpDfK3RhrOz1ImtddNorL95H-wVxQd3tkZmtHjNolynU7lO-n9M')",
          }}
        ></div>
        <div className="absolute inset-0 bg-black/50 backdrop-blur-[2px]"></div>
        <div className="relative z-10 text-center text-white px-margin-mobile">
          <h3 className="font-headline text-5xl md:text-6xl mb-8 tracking-tight">
            كوني جزءاً من القصة
          </h3>
          <p className="font-body text-body-lg mb-12 max-w-2xl mx-auto opacity-90 leading-relaxed">
            انضمي إلى مجتمع "حرفة" الراقي وكوني أول من يتعرف على مجموعاتنا الحصرية
            والقطع النادرة المصممة خصيصاً لكِ.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center items-center max-w-2xl mx-auto">
            <input
              className="bg-white/10 backdrop-blur-md border border-white/30 rounded-full px-8 py-5 w-full md:flex-1 text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-primary-container text-right"
              placeholder="بريدك الإلكتروني الراقي"
              type="email"
            />
            <button className="gold-bg text-on-primary-container px-12 py-5 rounded-full font-bold hover:bg-white hover:text-on-surface transition-all w-full md:w-auto shadow-2xl">
              اشتركي الآن
            </button>
          </div>
          <p className="mt-6 text-[10px] uppercase tracking-[0.2em] opacity-50 font-bold">
            نحترم خصوصيتكِ تماماً كما نحترم تراثنا.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-surface-container-lowest border-t border-outline-variant/30 py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto rtl">
          <div className="space-y-8">
            <h4 className="font-headline text-4xl gold-text">حرفة</h4>
            <p className="text-on-surface-variant font-body leading-relaxed">
              نحن جسر يربط بين عراقة الماضي السعودي وتطلعات المستقبل، نصنع الفخامة
              بروح الأصالة لنقدم للعالم هوية لا تشبه إلا نفسها.
            </p>
            <div className="flex gap-4">
              <Link
                className="w-12 h-12 border border-outline-variant/50 rounded-full flex items-center justify-center text-on-surface-variant hover:gold-bg hover:text-on-primary-container hover:border-primary-container transition-all"
                href="#"
              >
                <span className="material-symbols-outlined text-[20px]">
                  public
                </span>
              </Link>
              <Link
                className="w-12 h-12 border border-outline-variant/50 rounded-full flex items-center justify-center text-on-surface-variant hover:gold-bg hover:text-on-primary-container hover:border-primary-container transition-all"
                href="#"
              >
                <span className="material-symbols-outlined text-[20px]">share</span>
              </Link>
              <Link
                className="w-12 h-12 border border-outline-variant/50 rounded-full flex items-center justify-center text-on-surface-variant hover:gold-bg hover:text-on-primary-container hover:border-primary-container transition-all"
                href="#"
              >
                <span className="material-symbols-outlined text-[20px]">
                  photo_camera
                </span>
              </Link>
            </div>
          </div>
          <div>
            <h5 className="font-headline text-xl mb-10 gold-text">روابط سريعة</h5>
            <ul className="space-y-5 font-medium">
              <li>
                <Link
                  className="text-on-surface-variant hover:text-primary transition-colors flex items-center gap-2 group"
                  href="#"
                >
                  <span className="w-1 h-1 gold-bg rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  عن العلامة التجارية
                </Link>
              </li>
              <li>
                <Link
                  className="text-on-surface-variant hover:text-primary transition-colors flex items-center gap-2 group"
                  href="#"
                >
                  <span className="w-1 h-1 gold-bg rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  المتجر الرئيسي
                </Link>
              </li>
              <li>
                <Link
                  className="text-on-surface-variant hover:text-primary transition-colors flex items-center gap-2 group"
                  href="#"
                >
                  <span className="w-1 h-1 gold-bg rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  أعمالنا اليدوية
                </Link>
              </li>
              <li>
                <Link
                  className="text-on-surface-variant hover:text-primary transition-colors flex items-center gap-2 group"
                  href="#"
                >
                  <span className="w-1 h-1 gold-bg rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  المدونة والمقالات
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h5 className="font-headline text-xl mb-10 gold-text">
              الدعم والمساعدة
            </h5>
            <ul className="space-y-5 font-medium">
              <li>
                <Link
                  className="text-on-surface-variant hover:text-primary transition-colors flex items-center gap-2 group"
                  href="#"
                >
                  <span className="w-1 h-1 gold-bg rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  سياسة الخصوصية
                </Link>
              </li>
              <li>
                <Link
                  className="text-on-surface-variant hover:text-primary transition-colors flex items-center gap-2 group"
                  href="#"
                >
                  <span className="w-1 h-1 gold-bg rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  الشروط والأحكام
                </Link>
              </li>
              <li>
                <Link
                  className="text-on-surface-variant hover:text-primary transition-colors flex items-center gap-2 group"
                  href="#"
                >
                  <span className="w-1 h-1 gold-bg rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  سياسة الاسترجاع
                </Link>
              </li>
              <li>
                <Link
                  className="text-on-surface-variant hover:text-primary transition-colors flex items-center gap-2 group"
                  href="#"
                >
                  <span className="w-1 h-1 gold-bg rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                  تتبع طلبك
                </Link>
              </li>
            </ul>
          </div>
          <div>
            <h5 className="font-headline text-xl mb-10 gold-text">تواصل معنا</h5>
            <ul className="space-y-6">
              <li className="flex items-start gap-4 text-on-surface-variant">
                <span className="material-symbols-outlined gold-text mt-1">
                  location_on
                </span>
                <span className="font-medium">
                  الرياض، حي المربع، مركز التراث السعودي، المملكة العربية السعودية
                </span>
              </li>
              <li className="flex items-center gap-4 text-on-surface-variant">
                <span className="material-symbols-outlined gold-text">call</span>
                <span className="font-medium" dir="ltr">
                  +966 800 123 4567
                </span>
              </li>
              <li className="flex items-center gap-4 text-on-surface-variant">
                <span className="material-symbols-outlined gold-text">mail</span>
                <span className="font-medium">contact@hirfa.sa</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop mt-24 pt-12 border-t border-outline-variant/30 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs font-bold text-on-surface-variant uppercase tracking-widest">
            © 2024 حرفة. جميع الحقوق محفوظة.
          </p>
          <p className="text-xs gold-text font-black uppercase tracking-[0.3em]">
            صُنع بكل فخر في المملكة العربية السعودية
          </p>
        </div>
      </footer>
    </>
  );
}
