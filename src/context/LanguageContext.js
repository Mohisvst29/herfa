"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

const LanguageContext = createContext();

const translations = {
  ar: {
    // Navbar & Common
    home: "الرئيسية",
    about: "من نحن",
    store: "المتجر",
    perfumes: "العطور",
    ourWork: "أعمالنا",
    contact: "اتصل بنا",
    cart: "السلة",
    checkout: "إتمام الطلب",
    featuredBadge: "مميز",
    detailsBtn: "التفاصيل",
    addToCartBtn: "أضف للسلة",
    currency: "ر.س",
    logoText: "حرفة",
    slogan: "كشخة سعودية بروح التراث الملكي",
    backToStore: "العودة للمتجر",
    successMsg: "تمت العملية بنجاح!",
    
    // Homepage
    heroSubtitle: "كشخة سعودية بروح التراث الملكي",
    heroTitle: "حرفة | تراثنا.. يُلبس اليوم بأناقة فاخرة",
    heroDesc: "تصاميم ومنتجات استثنائية مستوحاة من الهوية السعودية العريقة لتعبر عن شموخك وتفردك في كل مناسبة.",
    heroShopBtn: "تسوقي المجموعات الآن",
    heroPerfumesBtn: "اكتشفي روائع العطور",
    categoriesTitle: "أقسام المتجر الرئيسية",
    categoriesSubtitle: "تصفحي حسب الفئات",
    cat1: "جلابيات تراثية فاخرة",
    cat2: "عبايات مخملية وأصيلة",
    cat3: "عطور نادرة وملكية",
    cat4: "مستحضرات عناية طبيعية",
    storyTitle: "لماذا تختارين حرفة؟",
    storySubtitle: "قيمنا وفلسفتنا",
    storyDesc: "في \"حرفة\"، نحن لا نصنع مجرد منتجات، بل نخلد ثقافة وطن وتاريخاً عريقاً. نعمل عن قرب مع أمهر الحرفيين والحرفيات لتقديم قطع استثنائية تنبض بروح الماضي وجمال الحاضر.",
    storyFeature1Title: "جودة لا تضاهى ومستدامة",
    storyFeature1Desc: "ننتقي أغلى الأقمشة وزيوت العود النقية والزيوت الطبيعية النادرة لنصنع تجربة ملكية تدوم طويلاً وتواكب ذوقك الرفيع.",
    storyFeature2Title: "نقوش تراثية حصرية",
    storyFeature2Desc: "تصاميمنا مستلهمة من الهندسة المعمارية القديمة للقصور السعودية والأشكال الهندسية التقليدية لفن السدو.",
    statsTitle1: "عاماً من الخبرة العريقة",
    statsTitle2: "تصميم ملكي فريد",
    statsTitle3: "عميلة فخورة ومميزة",
    statsTitle4: "جوائز وشهادات عالمية",
    timelineTitle: "رحلة حياكة العمل",
    timelineSubtitle: "حرفية وفن",
    step1Title: "انتقاء المواد والزيوت",
    step1Desc: "نبحث في جبال ومزارع وصحاري الجزيرة العربية عن المواد الأكثر نقاءً، لنصنع خلطات عطور وأقمشة من المستوى الأول.",
    step2Title: "الحياكة والتطريز اليدوي",
    step2Desc: "بأنامل حرفيات سعوديات ذوات مهارة تاريخية، تنسج القطع وتطرز بخيوط القصب والفضة لتعطي فخامة تفوق التوقعات.",
    step3Title: "معايير الجودة والتغليف",
    step3Desc: "نمرر كل قطعة بمراحل فحص دقيقة وتجارب للثبات لنضمن جودة حرفة الملكية التي تليق بعميلاتنا وبمستوى علامتنا.",
    featuredTitle: "المختارات الملكية الأكثر طلباً",
    featuredSubtitle: "مجموعتنا المميزة",
    featuredDesc: "قطع فريدة ومحدودة تمثل أيقونات متجر حرفة",
    testimonialQuote: "\"حرفة هي وجهتي الدائمة عندما أبحث عن قطعة تميزني في المناسبات الكبرى. جودة القماش الخيالية وحرفية التطريز تجعلني أشعر بالفخر الحقيقي بهويتنا.\"",
    testimonialAuthor: "العنود بنت فيصل",
    testimonialStatus: "عميلة موثوقة",
    newsletterTitle: "كوني جزءاً من عائلة حرفة",
    newsletterDesc: "انضمي إلى مجتمعنا لتلقي النشرات البريدية الحصرية حول تشكيلاتنا المحدودة والتخفيضات الكبرى.",
    newsletterPlaceholder: "أدخلي بريدك الإلكتروني",
    newsletterBtn: "اشتركي الآن",
    
    // Footer
    footerDesc: "نحن جسر يربط بين أصالة الماضي وتطلعات المستقبل، نصنع الكشخة السعودية الفاخرة بروح التراث.",
    footerLinksTitle: "روابط هامة",
    footerPolicy1: "الشروط والخصوصية",
    footerPolicy2: "الاستبدال والاسترجاع",
    footerPolicy3: "سياسة الشحن والتوصيل",
    footerContactTitle: "تواصل معنا",
    footerCopyright: "© 2026 حرفة. جميع الحقوق محفوظة. صُنع بكل حب في المملكة العربية السعودية."
  },
  en: {
    // Navbar & Common
    home: "Home",
    about: "About Us",
    store: "Store",
    perfumes: "Perfumes",
    ourWork: "Our Work",
    contact: "Contact",
    cart: "Cart",
    checkout: "Checkout",
    featuredBadge: "Featured",
    detailsBtn: "Details",
    addToCartBtn: "Add to Cart",
    currency: "SAR",
    logoText: "Hirfa",
    slogan: "Saudi Elegance with Royal Heritage Spirit",
    backToStore: "Back to Store",
    successMsg: "Operation completed successfully!",
    
    // Homepage
    heroSubtitle: "SAUDI ELEGANCE WITH ROYAL HERITAGE SPIRIT",
    heroTitle: "Hirfa | Our Heritage.. Worn Today with Luxury Elegance",
    heroDesc: "Exceptional creations inspired by ancient Saudi identity to express your pride and uniqueness on every occasion.",
    heroShopBtn: "Shop Collections Now",
    heroPerfumesBtn: "Discover Perfumes",
    categoriesTitle: "Main Store Categories",
    categoriesSubtitle: "Browse By Category",
    cat1: "Luxury Heritage Jalabiyas",
    cat2: "Velvet & Authentic Abayas",
    cat3: "Rare Royal Perfumes",
    cat4: "Natural Body Care",
    storyTitle: "Why Choose Hirfa?",
    storySubtitle: "Our Values & Philosophy",
    storyDesc: "At Hirfa, we do not just craft products; we immortalize a nation's culture and heritage. We work closely with master artisans to deliver pieces pulsing with historical charm and modern beauty.",
    storyFeature1Title: "Unrivaled Sustainable Quality",
    storyFeature1Desc: "We select the rarest fabrics, pure oud oils, and botanical extracts to craft a royal experience tailored to your refined taste.",
    storyFeature2Title: "Exclusive Heritage Motifs",
    storyFeature2Desc: "Our designs draw inspiration from ancient Saudi palace architecture and the geometric harmony of traditional Sadu weaving.",
    statsTitle1: "Years of Heritage Mastery",
    statsTitle2: "Unique Royal Designs",
    statsTitle3: "Distinguished Happy Clients",
    statsTitle4: "Global Awards & Honors",
    timelineTitle: "The Crafting Journey",
    timelineSubtitle: "Artistry & Mastery",
    step1Title: "Material & Essence Selection",
    step1Desc: "We source from Arabian mountains, oases, and valleys for the purest natural ingredients.",
    step2Title: "Hand Weaving & Embroidery",
    step2Desc: "Skilled Saudi craftswomen weave and embroider each garment with gold and silver thread.",
    step3Title: "Quality Standard & Packaging",
    step3Desc: "Every item undergoes rigorous quality and longevity tests before luxury packaging.",
    featuredTitle: "Most Wanted Royal Collection",
    featuredSubtitle: "Our Signature Pieces",
    featuredDesc: "Unique limited editions defining the luxury standards of Hirfa.",
    testimonialQuote: "\"Hirfa is my eternal destination when seeking distinction for grand events. The fabric quality and embroidery finesse bring authentic pride to our heritage.\"",
    testimonialAuthor: "Alanoud Bint Faisal",
    testimonialStatus: "Verified VIP Client",
    newsletterTitle: "Become Part of Hirfa Family",
    newsletterDesc: "Join our exclusive circle to receive news on limited drops and private invitations.",
    newsletterPlaceholder: "Enter your email address",
    newsletterBtn: "Subscribe Now",
    
    // Footer
    footerDesc: "We are a bridge linking Saudi's rich past with future aspirations, tailoring royal Saudi elegance with the spirit of heritage.",
    footerLinksTitle: "Quick Links",
    footerPolicy1: "Terms & Privacy",
    footerPolicy2: "Returns & Exchanges",
    footerPolicy3: "Shipping & Delivery Policy",
    footerContactTitle: "Contact Us",
    footerCopyright: "© 2026 Hirfa. All rights reserved. Crafted with love in Saudi Arabia."
  }
};

// Default categories list
const defaultCategories = [
  { id: "jalabiyas", nameAr: "الجلابيات", nameEn: "Jalabiyas", icon: "apparel", image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=600&auto=format&fit=crop" },
  { id: "abayas", nameAr: "العبايات", nameEn: "Abayas", icon: "styler", image: "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?q=80&w=600&auto=format&fit=crop" },
  { id: "perfumes", nameAr: "العطور", nameEn: "Perfumes", icon: "air", image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=600&auto=format&fit=crop" },
  { id: "natural-care", nameAr: "العناية الطبيعية", nameEn: "Natural Care", icon: "spa", image: "https://images.unsplash.com/photo-1608248597359-593649557a16?q=80&w=600&auto=format&fit=crop" },
  { id: "accessories", nameAr: "الإكسسوارات", nameEn: "Accessories", icon: "diamond", image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=600&auto=format&fit=crop" }
];

// Default Promotional Banners on Homepage
const defaultPromoBanners = [
  {
    id: "promo-1",
    active: true,
    badgeAr: "عروض استثنائية",
    badgeEn: "Exceptional Offers",
    titleAr: "تخفيضات الصيف الملكية",
    titleEn: "Royal Summer Sale",
    descAr: "احصلي على خصم يصل إلى 40% على مجموعة الجلابيات المختارة.",
    descEn: "Get up to 40% off on selected jalabiyas collection.",
    btnTextAr: "تسوقي العرض",
    btnTextEn: "Shop Offer",
    link: "/collections",
    image: "https://images.unsplash.com/photo-1615397323674-3ee1c3a652a2?q=80&w=1000&auto=format&fit=crop",
    gradient: "from-black/80 via-black/40 to-transparent",
    align: "left"
  },
  {
    id: "promo-2",
    active: true,
    badgeAr: "حصرياً لدينا",
    badgeEn: "Exclusive to us",
    titleAr: "العطور الشرقية النادرة",
    titleEn: "Rare Oriental Perfumes",
    descAr: "اشتري عطرين واحصلي على الثالث مجاناً لفترة محدودة.",
    descEn: "Buy 2 perfumes and get the 3rd free for a limited time.",
    btnTextAr: "اكتشفي الآن",
    btnTextEn: "Discover Now",
    link: "/collections?cat=perfumes",
    image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=1000&auto=format&fit=crop",
    gradient: "from-black/80 via-black/40 to-transparent",
    align: "right"
  }
];

// Default Hero Slideshow Background Images
const defaultHeroBgImages = [
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCS_g0yxNh_Q9jOoLDoYA0JYnobp6sDnRpCijhKoA09vXvbnmbOkE3-5QOG7iaCxKZiOECEYOdMQCJKWlqpmFOKsNC1DahKduXZATEIYXU_zO7ZMZJM6seT-BDff29iBCRYcjySE5CHfE5xWZ6pM3u8rSd1nU5in_MDSw9xuzsiciY_sPplHee6DNpjhxPQuO1M_RpPL_j9F_eqa0o1UJrzPSN6j0USAJQ7r2ekLkUqb2yaOxQ_fhqgQ6xpO1KEWf830e72PoNl7CM",
  "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=1800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1615397323674-3ee1c3a652a2?q=80&w=1800&auto=format&fit=crop"
];

// Default Payment Gateways Settings
const defaultPaymentSettings = {
  mada: true,
  apple: true,
  credit: true,
  tamara: true,
  tabby: true,
  cod: true,
  stc_pay: true,
  defaultMethod: "mada"
};

// Default Welcome Offer Card Settings
const defaultWelcomeOfferSettings = {
  enabled: true,
  titleAr: "هدية ترحيبية خاصة لكِ!",
  titleEn: "A Welcome Gift For You!",
  descAr: "احصلي على خصم 15% على أول طلب لكِ من متجر حرفة باستخدام كود الترحيب.",
  descEn: "Get 15% off your first order at Hirfa using the welcome code.",
  discount: "15%",
  code: "WELCOME15",
  btnTextAr: "تسوقي الآن",
  btnTextEn: "Shop Now",
  link: "/collections"
};

// Default store advanced settings
const defaultStoreAdvanced = {
  // Social Media
  instagram: "https://instagram.com",
  twitter: "https://twitter.com",
  tiktok: "https://tiktok.com",
  snapchat: "https://snapchat.com",
  facebook: "https://facebook.com",
  youtube: "https://youtube.com",
  whatsapp: "+966501234567",
  // Logo
  logoUrl: "",
  logoWidth: 180,
  // Fonts
  arabicFont: "Tajawal",
  englishFont: "Inter",
  // Feature Toggles
  showPerfumesPage: true,
  showWhatsAppButton: true,
  showWelcomeOffer: true,
  showCouponToaster: true,
  maintenanceMode: false,
  // Marquee / Announcement ticker
  showAnnouncementBar: true,
  // Store primary color
  primaryColor: "#D4AF37"
};

export const arabicFontOptions = [
  { value: "Tajawal", label: "Tajawal" },
  { value: "Cairo", label: "Cairo" },
  { value: "Almarai", label: "Almarai" },
  { value: "Noto Kufi Arabic", label: "Noto Kufi Arabic" },
  { value: "Changa", label: "Changa" },
  { value: "Lateef", label: "Lateef" },
  { value: "Amiri", label: "Amiri" },
  { value: "Readex Pro", label: "Readex Pro" },
  { value: "IBM Plex Sans Arabic", label: "IBM Plex Sans Arabic" }
];

export const englishFontOptions = [
  { value: "Inter", label: "Inter" },
  { value: "Roboto", label: "Roboto" },
  { value: "Playfair Display", label: "Playfair Display" },
  { value: "Outfit", label: "Outfit" },
  { value: "Poppins", label: "Poppins" },
  { value: "Montserrat", label: "Montserrat" },
  { value: "Lora", label: "Lora" },
  { value: "DM Sans", label: "DM Sans" },
  { value: "Cormorant Garamond", label: "Cormorant Garamond" }
];

export const LanguageProvider = ({ children }) => {
  const [locale, setLocale] = useState("ar");
  const [customTranslations, setCustomTranslations] = useState({ ar: {}, en: {} });
  const [siteAssets, setSiteAssets] = useState({});
  const [offerCards, setOfferCards] = useState([]);
  const [promoBanners, setPromoBanners] = useState(defaultPromoBanners);
  const [heroBgImages, setHeroBgImages] = useState(defaultHeroBgImages);
  const [paymentSettings, setPaymentSettings] = useState(defaultPaymentSettings);
  const [welcomeOffer, setWelcomeOffer] = useState(defaultWelcomeOfferSettings);
  const [categories, setCategories] = useState(defaultCategories);
  const [storeAdvanced, setStoreAdvanced] = useState(defaultStoreAdvanced);

  useEffect(() => {
    const savedLocale = localStorage.getItem("locale");
    if (savedLocale === "en" || savedLocale === "ar") {
      setLocale(savedLocale);
      document.documentElement.dir = savedLocale === "ar" ? "rtl" : "ltr";
      document.documentElement.lang = savedLocale;
    }

    const loadDynamicData = () => {
      // Translations
      const savedTrans = localStorage.getItem("site_translations");
      if (savedTrans) {
        try { setCustomTranslations(JSON.parse(savedTrans)); } catch (e) {}
      }

      // Assets
      const savedAssets = localStorage.getItem("site_assets");
      if (savedAssets) {
        try { setSiteAssets(JSON.parse(savedAssets)); } catch (e) {}
      }

      // Offer cards
      const savedOffers = localStorage.getItem("offer_cards");
      if (savedOffers) {
        try { setOfferCards(JSON.parse(savedOffers)); } catch (e) {}
      }

      // Promo Banners (Top Cards)
      const savedPromos = localStorage.getItem("promo_banners");
      if (savedPromos) {
        try {
          const parsed = JSON.parse(savedPromos);
          if (Array.isArray(parsed) && parsed.length > 0) setPromoBanners(parsed);
        } catch (e) {}
      }

      // Hero Images
      const savedHeroImgs = localStorage.getItem("hero_bg_images");
      if (savedHeroImgs) {
        try {
          const parsed = JSON.parse(savedHeroImgs);
          if (Array.isArray(parsed) && parsed.length > 0) setHeroBgImages(parsed);
        } catch (e) {}
      }

      // Payment Gateways Settings
      const savedPayments = localStorage.getItem("payment_settings");
      if (savedPayments) {
        try { setPaymentSettings(prev => ({ ...prev, ...JSON.parse(savedPayments) })); } catch (e) {}
      }

      // Welcome Offer Card Settings
      const savedWelcome = localStorage.getItem("welcome_offer_settings");
      if (savedWelcome) {
        try { setWelcomeOffer(prev => ({ ...prev, ...JSON.parse(savedWelcome) })); } catch (e) {}
      }

      // Categories
      const savedCats = localStorage.getItem("store_categories");
      if (savedCats) {
        try { setCategories(JSON.parse(savedCats)); } catch (e) {}
      }

      // Advanced store settings
      const savedAdvanced = localStorage.getItem("store_advanced_settings");
      if (savedAdvanced) {
        try { setStoreAdvanced(prev => ({ ...prev, ...JSON.parse(savedAdvanced) })); } catch (e) {}
      }
    };

    loadDynamicData();

    window.addEventListener("translationsUpdated", loadDynamicData);
    window.addEventListener("assetsUpdated", loadDynamicData);
    window.addEventListener("offersUpdated", loadDynamicData);
    window.addEventListener("promoBannersUpdated", loadDynamicData);
    window.addEventListener("heroImagesUpdated", loadDynamicData);
    window.addEventListener("paymentSettingsUpdated", loadDynamicData);
    window.addEventListener("welcomeOfferUpdated", loadDynamicData);
    window.addEventListener("categoriesUpdated", loadDynamicData);
    window.addEventListener("advancedSettingsUpdated", loadDynamicData);
    window.addEventListener("appearanceUpdated", loadDynamicData);
    window.addEventListener("store_appearance_settings", loadDynamicData);

    return () => {
      window.removeEventListener("translationsUpdated", loadDynamicData);
      window.removeEventListener("assetsUpdated", loadDynamicData);
      window.removeEventListener("offersUpdated", loadDynamicData);
      window.removeEventListener("promoBannersUpdated", loadDynamicData);
      window.removeEventListener("heroImagesUpdated", loadDynamicData);
      window.removeEventListener("paymentSettingsUpdated", loadDynamicData);
      window.removeEventListener("welcomeOfferUpdated", loadDynamicData);
      window.removeEventListener("categoriesUpdated", loadDynamicData);
      window.removeEventListener("advancedSettingsUpdated", loadDynamicData);
      window.removeEventListener("appearanceUpdated", loadDynamicData);
      window.removeEventListener("store_appearance_settings", loadDynamicData);
    };
  }, []);

  // Dynamically inject Google Fonts link when fonts change
  useEffect(() => {
    const arFont = storeAdvanced.arabicFont || "Tajawal";
    const enFont = storeAdvanced.englishFont || "Inter";
    const fontFamilies = [arFont, enFont].map(f => f.replace(/ /g, "+")).join("&family=");
    const fontUrl = `https://fonts.googleapis.com/css2?family=${fontFamilies}:wght@200;300;400;500;600;700;800;900&display=swap`;

    let linkEl = document.getElementById("dynamic-google-fonts");
    if (!linkEl) {
      linkEl = document.createElement("link");
      linkEl.id = "dynamic-google-fonts";
      linkEl.rel = "stylesheet";
      document.head.appendChild(linkEl);
    }
    linkEl.href = fontUrl;

    document.documentElement.style.setProperty("--font-arabic", `'${arFont}', sans-serif`);
    document.documentElement.style.setProperty("--font-english", `'${enFont}', sans-serif`);
  }, [storeAdvanced.arabicFont, storeAdvanced.englishFont]);

  const changeLanguage = (newLocale) => {
    if (newLocale === "en" || newLocale === "ar") {
      setLocale(newLocale);
      localStorage.setItem("locale", newLocale);
      document.documentElement.dir = newLocale === "ar" ? "rtl" : "ltr";
      document.documentElement.lang = newLocale;
    }
  };

  const t = (key) => {
    if (customTranslations?.[locale]?.[key]) {
      return customTranslations[locale][key];
    }
    return translations[locale] ? (translations[locale][key] || translations["ar"][key] || key) : key;
  };

  const getAsset = (key, defaultVal) => {
    return siteAssets?.[key] !== undefined && siteAssets?.[key] !== "" ? siteAssets[key] : defaultVal;
  };

  const getOfferCards = () => offerCards || [];
  const getPromoBanners = () => promoBanners || defaultPromoBanners;
  const getHeroBgImages = () => heroBgImages || defaultHeroBgImages;
  const getPaymentSettings = () => paymentSettings || defaultPaymentSettings;
  const getWelcomeOffer = () => welcomeOffer || defaultWelcomeOfferSettings;
  const getCategories = () => categories || defaultCategories;
  const getStoreAdvanced = () => storeAdvanced || defaultStoreAdvanced;

  
  // Dynamically update primary theme color
  useEffect(() => {
    if (storeAdvanced?.primaryColor) {
      document.documentElement.style.setProperty("--color-primary", storeAdvanced.primaryColor);
      document.documentElement.style.setProperty("--primary-gold", storeAdvanced.primaryColor);
    }
  }, [storeAdvanced?.primaryColor]);
  
  return (
    <LanguageContext.Provider value={{ 
      locale, changeLanguage, t, getAsset, getOfferCards, 
      promoBanners, getPromoBanners,
      heroBgImages, getHeroBgImages,
      paymentSettings, getPaymentSettings,
      welcomeOffer, getWelcomeOffer,
      customTranslations, siteAssets, 
      categories, getCategories,
      storeAdvanced, getStoreAdvanced
    }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    return { 
      locale: "ar", changeLanguage: () => {}, t: (k) => k, 
      getAsset: (k, d) => d, getOfferCards: () => [], 
      promoBanners: defaultPromoBanners, getPromoBanners: () => defaultPromoBanners,
      heroBgImages: defaultHeroBgImages, getHeroBgImages: () => defaultHeroBgImages,
      paymentSettings: defaultPaymentSettings, getPaymentSettings: () => defaultPaymentSettings,
      welcomeOffer: defaultWelcomeOfferSettings, getWelcomeOffer: () => defaultWelcomeOfferSettings,
      customTranslations: {ar:{}, en:{}}, siteAssets: {},
      categories: defaultCategories, getCategories: () => defaultCategories,
      storeAdvanced: defaultStoreAdvanced, getStoreAdvanced: () => defaultStoreAdvanced
    };
  }
  return context;
};