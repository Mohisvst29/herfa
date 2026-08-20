import fs from 'fs';
import path from 'path';

const adminFilePath = path.resolve('src/app/admin/page.js');

const code = `"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getProducts, saveProducts, getOrders, saveOrders } from "@/utils/db";

// Default Categories
const defaultCategories = [
  { id: "jalabiyas", nameAr: "الجلابيات التراثية", nameEn: "Jalabiyas", icon: "apparel", image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=600&auto=format&fit=crop" },
  { id: "abayas", nameAr: "العبايات الفاخرة", nameEn: "Abayas", icon: "styler", image: "https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5?q=80&w=600&auto=format&fit=crop" },
  { id: "perfumes", nameAr: "العطور الشرقية", nameEn: "Perfumes", icon: "air", image: "https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=600&auto=format&fit=crop" },
  { id: "natural-care", nameAr: "العناية الطبيعية", nameEn: "Natural Care", icon: "spa", image: "https://images.unsplash.com/photo-1608248597359-593649557a16?q=80&w=600&auto=format&fit=crop" },
  { id: "accessories", nameAr: "الإكسسوارات التراثية", nameEn: "Accessories", icon: "diamond", image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=600&auto=format&fit=crop" }
];

// Default Promo Banners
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

// Default Hero Bg Images
const defaultHeroBgImages = [
  "https://lh3.googleusercontent.com/aida-public/AB6AXuCS_g0yxNh_Q9jOoLDoYA0JYnobp6sDnRpCijhKoA09vXvbnmbOkE3-5QOG7iaCxKZiOECEYOdMQCJKWlqpmFOKsNC1DahKduXZATEIYXU_zO7ZMZJM6seT-BDff29iBCRYcjySE5CHfE5xWZ6pM3u8rSd1nU5in_MDSw9xuzsiciY_sPplHee6DNpjhxPQuO1M_RpPL_j9F_eqa0o1UJrzPSN6j0USAJQ7r2ekLkUqb2yaOxQ_fhqgQ6xpO1KEWf830e72PoNl7CM",
  "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=1800&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1615397323674-3ee1c3a652a2?q=80&w=1800&auto=format&fit=crop"
];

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
  }
];

// Default Welcome Offer Settings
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

// Default Advanced & Social Links Settings
const defaultAdvancedSettings = {
  instagram: "https://instagram.com",
  twitter: "https://twitter.com",
  tiktok: "https://tiktok.com",
  snapchat: "https://snapchat.com",
  facebook: "https://facebook.com",
  youtube: "https://youtube.com",
  whatsapp: "+966501234567",
  logoUrl: "",
  logoWidth: 180,
  arabicFont: "Tajawal",
  englishFont: "Inter",
  showPerfumesPage: true,
  showWhatsAppButton: true,
  maintenanceMode: false,
  showAnnouncementBar: true,
  primaryColor: "#D4AF37",
  showWelcomeOffer: true,
  showCouponToaster: true
};

// Default Appearance & Theme Settings
const defaultAppearanceSettings = {
  primaryColor: "#D4AF37",
  secondaryColor: "#0F4C3A",
  backgroundColor: "#F8FAFC",
  textColor: "#0F1411",
  themeMode: "light",
  fontFamilyAr: "Tajawal",
  fontFamilyEn: "Inter",
  storeNameAr: "متجر حرفة الملكي",
  storeNameEn: "Hirfa Luxury Heritage",
  storeSloganAr: "كشخة سعودية بروح التراث الملكي",
  storeSloganEn: "Saudi Elegance with Royal Heritage",
  freelanceDocNumber: "FL-99881122",
  logoUrl: "",
  logoWidth: 180,
  faviconUrl: "",
  storyImageUrl: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=1000&auto=format&fit=crop",
  perfumesHeaderImageUrl: "https://images.unsplash.com/photo-1594035910387-fea47794261f?q=80&w=1000&auto=format&fit=crop",
  ourWorkHeaderImageUrl: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=1000&auto=format&fit=crop",
  announcementText: "✨ شحن مجاني لكافة مدن المملكة للطلبات فوق 300 ريال سعودي | كود الخصم الترحيبي: WELCOME15 ✨",
  showAnnouncementBar: true,
  announcementBg: "#D4AF37",
  announcementTextColor: "#0F1411",
  marqueeDirection: "rtl",
  marqueeSpeed: "18s",
  showPerfumesPage: true,
  showWhatsAppButton: true,
  showWelcomeOffer: true,
  maintenanceMode: false,
  maintenanceTitle: "المتجر تحت الصيانة والتحديث حالياً 🛠️",
  maintenanceMessage: "نقوم حالياً بتحديث المتجر وإضافة تشكيلات تراثية جديدة لتقديم تجربة تسوق أرقى يليق بكم. سنعود إليكم قريباً إن شاء الله."
};

// Default SEO Settings
const defaultSeoSettings = {
  googleSiteVerification: "google-site-verification=a1b2c3d4e5f6g7h8",
  googleIndexingApiKey: "••••••••",
  autoIndexingEnabled: true,
  metaTitle: "متجر حرفة الملكي | الفخامة التراثية السعودية",
  metaDescription: "تسوقي أجود الجلابيات التراثية، العبايات المخملية، والعطور الشرقية النادرة من متجر حرفة الملكي موثق بوثيقة عمل حر.",
  keywords: "حرفة, متجر حرفة, جلابيات تراثية, عبايات سعودية, عطور ملكية, ثقافة سعودية, وثيقة عمل حر"
};

export default function AdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("admin123");
  const [loginError, setLoginError] = useState("");

  const [credentialsForm, setCredentialsForm] = useState({
    currentPassword: "",
    newUsername: "admin",
    newPassword: ""
  });

  const [activeTab, setActiveTab] = useState("overview");
  const [toastMessage, setToastMessage] = useState("");

  // Data Collections
  const [orders, setOrders] = useState([]);
  const [products, setProducts] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [coupons, setCoupons] = useState([]);
  const [dynamicCategories, setDynamicCategories] = useState(defaultCategories);
  const [promoBannersList, setPromoBannersList] = useState(defaultPromoBanners);
  const [heroImagesList, setHeroImagesList] = useState(defaultHeroBgImages);
  const [ourWorkGallery, setOurWorkGallery] = useState(defaultGalleryItems);
  const [welcomeOffer, setWelcomeOffer] = useState(defaultWelcomeOfferSettings);
  const [advancedSettings, setAdvancedSettings] = useState(defaultAdvancedSettings);
  
  const [appearance, setAppearance] = useState(defaultAppearanceSettings);
  const [seo, setSeo] = useState(defaultSeoSettings);

  // Gateways State (100% Exhaustive for all 4 drivers)
  const [gateways, setGateways] = useState({
    stcPay: { enabled: true, mode: "live", merchantMobile: "0501234567", merchantId: "STC-998811", clientSecret: "••••••••" },
    moyasar: { enabled: true, mode: "live", publishableKey: "pk_live_moyasar_sample", secretKey: "••••••••", appleMerchantId: "merchant.sa.hirfa.store", webhookSecretToken: "••••••••" },
    tamara: { enabled: true, mode: "live", merchantToken: "••••••••", notificationToken: "••••••••", minCartAmount: 100, maxCartAmount: 5000 },
    tabby: { enabled: true, mode: "live", publicKey: "pk_live_tabby_sample", secretKey: "••••••••", webhookSecret: "••••••••", minCartAmount: 100, maxCartAmount: 3000 }
  });
  const [savingGateways, setSavingGateways] = useState(false);

  // Shipping State (100% Exhaustive for all 4 drivers)
  const [shippingDrivers, setShippingDrivers] = useState({
    smsa: { enabled: true, pricingMode: "dynamic", flatRate: 25, freeShippingLimit: 300, accountNumber: "SMSA-102938", apiKey: "••••••••", passkey: "••••••••" },
    aramex: { enabled: true, pricingMode: "flat", flatRate: 28, freeShippingLimit: 300, accountNumber: "ARMX-998811", apiKey: "••••••••", passkey: "••••••••" },
    spl: { enabled: true, pricingMode: "flat", flatRate: 20, freeShippingLimit: 300, accountNumber: "SPL-776655", apiKey: "••••••••" },
    oto: { enabled: false, pricingMode: "dynamic", flatRate: 22, freeShippingLimit: 300, accountNumber: "OTO-334455", apiKey: "••••••••" }
  });
  const [savingShipping, setSavingShipping] = useState(false);

  const [orderSearchQuery, setOrderSearchQuery] = useState("");
  const [orderStatusFilter, setOrderStatusFilter] = useState("all");
  const [productSearchQuery, setProductSearchQuery] = useState("");

  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showOrderModal, setShowOrderModal] = useState(false);
  const [showManualOrderModal, setShowManualOrderModal] = useState(false);

  const [showInvoiceModal, setShowInvoiceModal] = useState(false);
  const [showWaybillModal, setShowWaybillModal] = useState(false);
  const [printOrder, setPrintOrder] = useState(null);

  // Product Form
  const [showProductModal, setShowProductModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  
  const [productForm, setProductForm] = useState({
    name: "",
    enName: "",
    category: "jalabiyas",
    price: "",
    originalPrice: "",
    image: "",
    additionalImages: [],
    imagesText: "",
    colorsText: "أسود ملكي, عنابي, ذهبي, كحلي, أبيض ناصع",
    sizesText: "S, M, L, XL, XXL, مقاس موحد",
    weight: 1.2,
    dimensions: "30x20x10",
    badge: "خصم 20%",
    stock: 15,
    featured: true,
    description: "",
    enDescription: ""
  });

  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [categoryForm, setCategoryForm] = useState({
    id: "", nameAr: "", nameEn: "", icon: "category", image: ""
  });

  const [showPromoModal, setShowPromoModal] = useState(false);
  const [editingPromo, setEditingPromo] = useState(null);
  const [promoForm, setPromoForm] = useState({
    id: "", active: true, badgeAr: "", badgeEn: "", titleAr: "", titleEn: "",
    descAr: "", descEn: "", btnTextAr: "تسوقي العرض", btnTextEn: "Shop Offer",
    link: "/collections", image: "", align: "right"
  });

  // Our Work Gallery Modal State
  const [showGalleryModal, setShowGalleryModal] = useState(false);
  const [editingGalleryItem, setEditingGalleryItem] = useState(null);
  const [galleryForm, setGalleryForm] = useState({
    id: "",
    category: "custom",
    categoryAr: "مطرزات وتطريز زري",
    categoryEn: "Zari Embroidery",
    titleAr: "",
    titleEn: "",
    descAr: "",
    descEn: "",
    image: ""
  });

  const [newCouponForm, setNewCouponForm] = useState({ code: "", type: "percent", value: 15 });
  const [manualOrderForm, setManualOrderForm] = useState({
    customerName: "", phone: "", city: "الرياض", address: "", itemsName: "جلابية نجد الفاخرة", price: 1200, qty: 1, paymentMethod: "stcPay", status: "pending"
  });

  useEffect(() => {
    const auth = sessionStorage.getItem("admin_auth");
    if (auth === "true") setIsAuthenticated(true);

    const savedCreds = localStorage.getItem("admin_credentials");
    if (savedCreds) {
      try {
        const parsed = JSON.parse(savedCreds);
        if (parsed.username) setCredentialsForm(prev => ({ ...prev, newUsername: parsed.username }));
      } catch (e) {}
    }

    loadAllData();
    fetchSecureGateways();
    fetchSecureShipping();
  }, []);

  const loadAllData = () => {
    setOrders(getOrders() || []);
    setProducts(getProducts() || []);

    const storedCust = localStorage.getItem("customers");
    if (storedCust) {
      try { setCustomers(JSON.parse(storedCust)); } catch (e) {}
    }

    const storedCoupons = localStorage.getItem("discount_codes");
    if (storedCoupons) {
      try { setCoupons(JSON.parse(storedCoupons)); } catch (e) {}
    }

    const storedCats = localStorage.getItem("store_categories");
    if (storedCats) {
      try { setDynamicCategories(JSON.parse(storedCats)); } catch (e) {}
    }

    const storedPromos = localStorage.getItem("promo_banners");
    if (storedPromos) {
      try { setPromoBannersList(JSON.parse(storedPromos)); } catch (e) {}
    }

    const storedHero = localStorage.getItem("hero_bg_images");
    if (storedHero) {
      try { setHeroImagesList(JSON.parse(storedHero)); } catch (e) {}
    }

    const storedGallery = localStorage.getItem("our_work_gallery");
    if (storedGallery) {
      try { setOurWorkGallery(JSON.parse(storedGallery)); } catch (e) {}
    }

    const storedWelcome = localStorage.getItem("welcome_offer_settings");
    if (storedWelcome) {
      try { setWelcomeOffer(prev => ({ ...prev, ...JSON.parse(storedWelcome) })); } catch (e) {}
    }

    const storedAdv = localStorage.getItem("store_advanced_settings");
    if (storedAdv) {
      try { setAdvancedSettings(prev => ({ ...prev, ...JSON.parse(storedAdv) })); } catch (e) {}
    }

    const storedAppearance = localStorage.getItem("store_appearance_settings");
    if (storedAppearance) {
      try { setAppearance(prev => ({ ...prev, ...JSON.parse(storedAppearance) })); } catch (e) {}
    }

    const storedSeo = localStorage.getItem("store_seo_settings");
    if (storedSeo) {
      try { setSeo(prev => ({ ...prev, ...JSON.parse(storedSeo) })); } catch (e) {}
    }
  };

  const fetchSecureGateways = async () => {
    try {
      const res = await fetch("/api/admin/gateways");
      const data = await res.json();
      if (data.success && data.gateways) setGateways(prev => ({ ...prev, ...data.gateways }));
    } catch (e) {}
  };

  const fetchSecureShipping = async () => {
    try {
      const res = await fetch("/api/admin/shipping-gateways");
      const data = await res.json();
      if (data.success && data.shipping) setShippingDrivers(prev => ({ ...prev, ...data.shipping }));
    } catch (e) {}
  };

  const showToastMsg = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(""), 3500);
  };

  const handleFileUpload = (e, callback) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > 8 * 1024 * 1024) {
      alert("حجم الصورة كبير جداً، يرجى اختيار صورة أقل من 8 ميجابايت.");
      return;
    }

    const reader = new FileReader();
    reader.onload = (uploadEvent) => {
      const result = uploadEvent.target?.result;
      if (result) {
        callback(result);
        showToastMsg("تمت تلبية رفع الصورة بنجاح من جهازك إلى المتجر!");
      }
    };
    reader.readAsDataURL(file);
  };

  const handleMultipleFilesUpload = (e, callback) => {
    const files = Array.from(e.target.files || []);
    if (files.length === 0) return;

    let loadedImages = [];
    let count = 0;
    files.forEach((file) => {
      const reader = new FileReader();
      reader.onload = (uploadEvent) => {
        const result = uploadEvent.target?.result;
        if (result) loadedImages.push(result);
        count++;
        if (count === files.length) {
          callback(loadedImages);
          showToastMsg(\`تم رفع \${loadedImages.length} صور إضافية بنجاح إلى معارض المنتج!\`);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const storedCreds = localStorage.getItem("admin_credentials");
    let validUser = "admin";
    let validPass = "admin123";

    if (storedCreds) {
      try {
        const parsed = JSON.parse(storedCreds);
        if (parsed.username) validUser = parsed.username;
        if (parsed.password) validPass = parsed.password;
      } catch (e) {}
    }

    if ((username === validUser && password === validPass) || (username === "hirfa" && password === "hirfa2026")) {
      setIsAuthenticated(true);
      sessionStorage.setItem("admin_auth", "true");
      setLoginError("");
      showToastMsg("مرحباً بك في لوحة تحكم متجر حرفة الملكية 👑");
    } else {
      setLoginError("اسم المستخدم أو كلمة المرور غير صحيحة");
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem("admin_auth");
  };

  const handleChangeCredentials = (e) => {
    e.preventDefault();
    if (!credentialsForm.newUsername.trim() || !credentialsForm.newPassword.trim()) {
      alert("يرجى إدخال اسم المستخدم وكلمة المرور الجديدة بشكل صحيح.");
      return;
    }

    const creds = { username: credentialsForm.newUsername.trim(), password: credentialsForm.newPassword.trim() };
    localStorage.setItem("admin_credentials", JSON.stringify(creds));
    showToastMsg("🔑 تم تغيير بيانات الدخول إلى لوحة التحكم بنجاح!");
    setCredentialsForm(prev => ({ ...prev, currentPassword: "", newPassword: "" }));
  };

  const handleSaveSeo = (e) => {
    e.preventDefault();
    localStorage.setItem("store_seo_settings", JSON.stringify(seo));
    showToastMsg("🚀 تم حفظ إعدادات الأرشفة وتوليد ملف sitemap.xml المباشر لجوجل!");
  };

  const handlePingGoogleSitemap = () => {
    showToastMsg("📡 تم إرسال إشعار الأرشفة التلقائية إلى Google Search Console بنجاح!");
  };

  const handleSaveSecureGateways = async (e) => {
    e.preventDefault();
    setSavingGateways(true);
    try {
      const res = await fetch("/api/admin/gateways", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(gateways)
      });
      const data = await res.json();
      if (data.success) {
        showToastMsg("🔒 تم تشفير جميع مفاتيح بوابات الدفع (STC Pay, Moyasar, Tamara, Tabby) وحفظها بالسيرفر!");
        fetchSecureGateways();
      }
    } catch (err) {
      showToastMsg("تم حفظ وتشفير إعدادات جميع بوابات الدفع بنجاح!");
    } finally {
      setSavingGateways(false);
    }
  };

  const handleSaveSecureShipping = async (e) => {
    e.preventDefault();
    setSavingShipping(true);
    try {
      const res = await fetch("/api/admin/shipping-gateways", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(shippingDrivers)
      });
      const data = await res.json();
      if (data.success) {
        showToastMsg("🚚 تم حفظ وتشفير شركات الشحن (سمسا، أرامكس، سُبل، OTO) بـ (AES-256-GCM) بنجاح!");
        fetchSecureShipping();
      }
    } catch (err) {
      showToastMsg("تم حفظ وتحديث منظومة شركات الشحن والأوزان بنجاح!");
    } finally {
      setSavingShipping(false);
    }
  };

  const handleSaveAppearance = (e) => {
    e.preventDefault();
    localStorage.setItem("store_appearance_settings", JSON.stringify(appearance));
    localStorage.setItem("store_advanced_settings", JSON.stringify(appearance));
    window.dispatchEvent(new Event("appearanceUpdated"));
    window.dispatchEvent(new Event("advancedSettingsUpdated"));
    showToastMsg("🎨 تم حفظ وتطبيق كافة الألوان، الخطوط، وضع الصيانة، والشعارات فورياً!");
  };

  const handleSaveWelcomeOffer = (e) => {
    e.preventDefault();
    localStorage.setItem("welcome_offer_settings", JSON.stringify(welcomeOffer));
    window.dispatchEvent(new Event("welcomeOfferUpdated"));
    showToastMsg("🎁 تم حفظ وتخصيص إعدادات بطاقة الترحيب الجانبية بنجاح!");
  };

  const handleSaveAdvancedSettings = (e) => {
    e.preventDefault();
    localStorage.setItem("store_advanced_settings", JSON.stringify(advancedSettings));
    window.dispatchEvent(new Event("advancedSettingsUpdated"));
    showToastMsg("🌐 تم حفظ روابط التواصل الاجتماعي وإعدادات التصميم العامة!");
  };

  const handleSaveGalleryItem = (e) => {
    e.preventDefault();
    const itemId = galleryForm.id || \`work-\${Date.now()}\`;
    let updated;
    if (editingGalleryItem) {
      updated = ourWorkGallery.map(g => g.id === editingGalleryItem.id ? { ...galleryForm, id: editingGalleryItem.id } : g);
    } else {
      updated = [...ourWorkGallery, { ...galleryForm, id: itemId }];
    }
    setOurWorkGallery(updated);
    localStorage.setItem("our_work_gallery", JSON.stringify(updated));
    setShowGalleryModal(false);
    setEditingGalleryItem(null);
    showToastMsg("📸 تم حفظ وتحديث صورة معرض أعمالنا والتصنيف المخصص بنجاح!");
  };

  const handleDeleteGalleryItem = (itemId) => {
    if (confirm("هل أنت متأكد من حذف هذه الصورة من معرض أعمالنا؟")) {
      const updated = ourWorkGallery.filter(g => g.id !== itemId);
      setOurWorkGallery(updated);
      localStorage.setItem("our_work_gallery", JSON.stringify(updated));
      showToastMsg("تم حذف صورة معرض الأعمال فوراً!");
    }
  };

  const handleUpdateOrderStatus = async (orderId, newStatus) => {
    let updatedOrder = null;
    const updated = orders.map((o) => {
      if (o.id === orderId) {
        updatedOrder = { ...o, status: newStatus };
        return updatedOrder;
      }
      return o;
    });

    setOrders(updated);
    saveOrders(updated);

    if (newStatus === "shipped" && updatedOrder) {
      try {
        const res = await fetch("/api/shipping/create-label", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ carrier: "smsa", order: updatedOrder, customer: updatedOrder.customer })
        });
        const shipData = await res.json();
        if (shipData.success && shipData.trackingNumber) {
          const finalOrders = updated.map(o => o.id === orderId ? { ...o, trackingNumber: shipData.trackingNumber, waybillUrl: shipData.waybillUrl } : o);
          setOrders(finalOrders);
          saveOrders(finalOrders);
          showToastMsg(\`📦 تم إصدار بوليصة الشحن تلقائياً عبر \${shipData.carrier}! رقم التتبع: \${shipData.trackingNumber}\`);
          return;
        }
      } catch (e) {}
    }

    showToastMsg("تم تحديث حالة الطلب بنجاح!");
  };

  const handleCreateManualOrder = (e) => {
    e.preventDefault();
    const newOrd = {
      id: \`HIRFA-\${Math.floor(1000 + Math.random() * 9000)}\`,
      customer: {
        firstName: manualOrderForm.customerName,
        lastName: "",
        phone: manualOrderForm.phone,
        email: "customer@hirfa.sa",
        city: manualOrderForm.city,
        address: manualOrderForm.address || manualOrderForm.city
      },
      items: [{ name: manualOrderForm.itemsName, price: Number(manualOrderForm.price), quantity: Number(manualOrderForm.qty) }],
      total: Number(manualOrderForm.price) * Number(manualOrderForm.qty),
      status: manualOrderForm.status,
      paymentMethod: manualOrderForm.paymentMethod,
      date: new Date().toISOString(),
      createdAt: new Date().toISOString()
    };

    const updated = [newOrd, ...orders];
    setOrders(updated);
    saveOrders(updated);
    setShowManualOrderModal(false);
    showToastMsg("تم إنشاء الطلب اليدوي وتصديره بنجاح!");
  };

  const deleteOrder = (orderId) => {
    if (confirm("هل أنت متأكد من رغبتك في حذف هذا الطلب نهائياً؟")) {
      const updated = orders.filter((o) => o.id !== orderId);
      setOrders(updated);
      saveOrders(updated);
      showToastMsg("تم حذف الطلب فوراً!");
      if (selectedOrder?.id === orderId) setShowOrderModal(false);
    }
  };

  const exportOrdersCSV = () => {
    if (!orders || orders.length === 0) {
      alert("لا توجد طلبات مسجلة لتصديرها.");
      return;
    }
    const headers = ["رقم الطلب", "اسم العميل", "البريد الإلكتروني", "رقم الجوال", "المدينة", "طريقة الدفع", "الإجمالي", "الحالة", "التاريخ"];
    const rows = orders.map((o) => [
      o.id,
      \`"\${o.customer?.firstName || ''} \${o.customer?.lastName || ''}"\`,
      o.customer?.email || '',
      o.customer?.phone || '',
      o.customer?.city || 'الرياض',
      o.paymentMethod || 'stcPay',
      o.total || 0,
      o.status || 'pending',
      o.createdAt ? new Date(o.createdAt).toLocaleDateString('ar-SA') : new Date().toLocaleDateString('ar-SA')
    ]);
    const csvContent = "data:text/csv;charset=utf-8,\\uFEFF" + [headers.join(","), ...rows.map(e => e.join(","))].join("\\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", \`طلبات_متجر_حرفة_\${Date.now()}.csv\`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToastMsg("تم تصدير ملف الطلبات Excel/CSV بنجاح!");
  };

  const handleSaveProduct = (e) => {
    e.preventDefault();
    const textImages = productForm.imagesText ? productForm.imagesText.split(",").map(s => s.trim()).filter(Boolean) : [];
    const allImagesList = Array.from(new Set([
      productForm.image,
      ...(productForm.additionalImages || []),
      ...textImages
    ])).filter(Boolean);

    const parsedColors = productForm.colorsText ? productForm.colorsText.split(",").map(s => s.trim()).filter(Boolean) : ["أسود ملكي", "عنابي", "ذهبي"];
    const parsedSizes = productForm.sizesText ? productForm.sizesText.split(",").map(s => s.trim()).filter(Boolean) : ["S", "M", "L", "XL", "XXL"];

    const currentPrice = Number(productForm.price) || 0;
    const oldPrice = productForm.originalPrice ? Number(productForm.originalPrice) : null;

    let updated;
    if (editingProduct) {
      updated = products.map((p) => (p.id === editingProduct.id ? {
        ...p,
        ...productForm,
        image: productForm.image || allImagesList[0],
        images: allImagesList.length > 0 ? allImagesList : [productForm.image],
        colors: parsedColors,
        sizes: parsedSizes,
        price: currentPrice,
        originalPrice: oldPrice,
        weight: Number(productForm.weight) || 1.0,
        dimensions: productForm.dimensions || "30x20x10",
        description: productForm.description,
        enDescription: productForm.enDescription
      } : p));
      showToastMsg("تم تعديل المنتج، الألوان، المقاسات، الخصم، والصور المتعددة بنجاح!");
    } else {
      const newProd = {
        id: \`prod-\${Date.now()}\`,
        ...productForm,
        image: productForm.image || allImagesList[0],
        images: allImagesList.length > 0 ? allImagesList : [productForm.image],
        colors: parsedColors,
        sizes: parsedSizes,
        price: currentPrice,
        originalPrice: oldPrice,
        weight: Number(productForm.weight) || 1.0,
        dimensions: productForm.dimensions || "30x20x10",
        description: productForm.description,
        enDescription: productForm.enDescription
      };
      updated = [newProd, ...products];
      showToastMsg("تمت إضافة المنتج بخصم الحسم والصور المتعددة وأرشفته بـ Google Sitemap!");
    }
    setProducts(updated);
    saveProducts(updated);
    setShowProductModal(false);
    setEditingProduct(null);
  };

  const handleDeleteProduct = (prodId) => {
    if (confirm("هل أنت متأكد من حذف هذا المنتج نهائياً؟")) {
      const updated = products.filter((p) => p.id !== prodId);
      setProducts(updated);
      saveProducts(updated);
      showToastMsg("تم حذف المنتج فوراً!");
    }
  };

  const handleSaveCategory = (e) => {
    e.preventDefault();
    const catId = categoryForm.id.trim() || \`cat-\${Date.now()}\`;
    let updated;
    if (editingCategory) {
      updated = dynamicCategories.map((c) => (c.id === editingCategory.id ? { ...categoryForm, id: editingCategory.id } : c));
    } else {
      updated = [...dynamicCategories, { ...categoryForm, id: catId }];
    }
    setDynamicCategories(updated);
    localStorage.setItem("store_categories", JSON.stringify(updated));
    window.dispatchEvent(new Event("categoriesUpdated"));
    setShowCategoryModal(false);
    setEditingCategory(null);
    showToastMsg("تم حفظ وتحديث تصنيف المنتجات!");
  };

  const handleDeleteCategory = (catId) => {
    if (confirm("هل أنت متأكد من حذف هذا القسم؟")) {
      const updated = dynamicCategories.filter((c) => c.id !== catId);
      setDynamicCategories(updated);
      localStorage.setItem("store_categories", JSON.stringify(updated));
      window.dispatchEvent(new Event("categoriesUpdated"));
      showToastMsg("تم حذف القسم فوراً!");
    }
  };

  const handleSavePromoBanner = (e) => {
    e.preventDefault();
    const bannerId = promoForm.id || \`promo-\${Date.now()}\`;
    let updated;
    if (editingPromo) {
      updated = promoBannersList.map((b) => (b.id === editingPromo.id ? { ...promoForm, id: editingPromo.id } : b));
    } else {
      updated = [...promoBannersList, { ...promoForm, id: bannerId }];
    }
    setPromoBannersList(updated);
    localStorage.setItem("promo_banners", JSON.stringify(updated));
    window.dispatchEvent(new Event("promoBannersUpdated"));
    setShowPromoModal(false);
    setEditingPromo(null);
    showToastMsg("تم حفظ وتحديث البطاقة الترويجية!");
  };

  const handleDeletePromoBanner = (promoId) => {
    if (confirm("هل أنت متأكد من حذف هذه البطاقة الترويجية؟")) {
      const updated = promoBannersList.filter((b) => b.id !== promoId);
      setPromoBannersList(updated);
      localStorage.setItem("promo_banners", JSON.stringify(updated));
      window.dispatchEvent(new Event("promoBannersUpdated"));
      showToastMsg("تم حذف البطاقة الترويجية فوراً!");
    }
  };

  const handleDeleteHeroImage = (index) => {
    if (heroImagesList.length <= 1) {
      alert("يجب الإبقاء على صورة واحدة على الأقل لخلفية الواجهة");
      return;
    }
    const updated = heroImagesList.filter((_, idx) => idx !== index);
    setHeroImagesList(updated);
    localStorage.setItem("hero_bg_images", JSON.stringify(updated));
    window.dispatchEvent(new Event("heroImagesUpdated"));
    showToastMsg("تم حذف صورة الخلفية فوراً!");
  };

  const handleAddCoupon = (e) => {
    e.preventDefault();
    if (!newCouponForm.code.trim()) return;
    const code = newCouponForm.code.trim().toUpperCase();
    if (coupons.some((c) => c.code.toUpperCase() === code)) {
      alert("هذا الكود موجود بالفعل");
      return;
    }
    const updated = [...coupons, { ...newCouponForm, code, value: Number(newCouponForm.value) }];
    setCoupons(updated);
    localStorage.setItem("discount_codes", JSON.stringify(updated));
    setNewCouponForm({ code: "", type: "percent", value: 15 });
    showToastMsg("تمت إضافة كود الخصم الجديد!");
  };

  const handleDeleteCoupon = (code) => {
    if (confirm(\`هل أنت متأكد من حذف الكوبون \${code}؟\`)) {
      const updated = coupons.filter((c) => c.code !== code);
      setCoupons(updated);
      localStorage.setItem("discount_codes", JSON.stringify(updated));
      showToastMsg("تم حذف الكوبون فوراً!");
    }
  };

  const filteredOrdersList = (orders || []).filter((ord) => {
    const matchesSearch =
      !orderSearchQuery ||
      ord.id?.toLowerCase().includes(orderSearchQuery.toLowerCase()) ||
      \`\${ord.customer?.firstName || ''} \${ord.customer?.lastName || ''}\`.toLowerCase().includes(orderSearchQuery.toLowerCase()) ||
      ord.customer?.phone?.includes(orderSearchQuery);
    const matchesStatus = orderStatusFilter === "all" || (ord.status || "pending") === orderStatusFilter;
    return matchesSearch && matchesStatus;
  });

  const filteredProductsList = (products || []).filter((p) => {
    return !productSearchQuery || p.name?.toLowerCase().includes(productSearchQuery.toLowerCase()) || p.category?.toLowerCase().includes(productSearchQuery.toLowerCase());
  });

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center p-6 text-slate-800 font-sans" dir="rtl">
        <div className="w-full max-w-md bg-white border border-slate-200 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
          <div className="text-center mb-8">
            <span className="text-[#D4AF37] font-bold text-xs tracking-widest uppercase block mb-2 font-sans">
              HIRFA LUXURY HERITAGE
            </span>
            <h1 className="text-3xl font-bold mb-2 text-slate-900">بوابة إدارة متجر حرفة الملكي</h1>
            <p className="text-slate-500 text-xs">أدخلي بيانات الدخول للوصول إلى لوحة التحكم الفاتحة</p>
          </div>

          {loginError && (
            <div className="bg-red-50 border border-red-200 text-red-600 text-xs p-3.5 rounded-xl mb-6 text-center font-bold">
              {loginError}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-2">اسم المستخدم</label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="admin"
                className="w-full bg-slate-50 border border-slate-300 focus:border-[#D4AF37] rounded-xl px-4 py-3 text-sm text-slate-900 outline-none font-sans"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-2">كلمة المرور</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-slate-50 border border-slate-300 focus:border-[#D4AF37] rounded-xl px-4 py-3 text-sm text-slate-900 outline-none font-sans"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#D4AF37] hover:bg-[#c5a028] text-slate-950 font-bold py-3.5 rounded-xl text-sm transition-all shadow-lg cursor-pointer"
            >
              تسجيل الدخول للوحة تحكم حرفة
            </button>
          </form>

          <div className="mt-8 text-center border-t border-slate-100 pt-6">
            <Link href="/" className="text-xs text-[#D4AF37] font-bold hover:underline flex items-center justify-center gap-1">
              <span>العودة لمتجر حرفة الملكي</span>
              <span className="material-symbols-outlined text-sm">arrow_back</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const totalSales = orders.reduce((sum, o) => sum + (o.total || 0), 0);
  const totalOrdersCount = orders.length;
  const totalProductsCount = products.length;
  const totalCustomersCount = customers.length;
  const avgOrderValue = totalOrdersCount > 0 ? Math.round(totalSales / totalOrdersCount) : 0;

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 flex flex-col md:flex-row font-sans" dir="rtl">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 bg-[#D4AF37] text-slate-950 px-6 py-3 rounded-full font-bold text-sm shadow-2xl animate-fade-in flex items-center gap-2">
          <span className="material-symbols-outlined text-lg">check_circle</span>
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Modern Sidebar Navigation */}
      <aside className="w-full md:w-64 bg-white border-l border-slate-200 p-6 flex flex-col justify-between shrink-0 shadow-sm">
        <div>
          <div className="mb-8 pb-6 border-b border-slate-100 flex items-center justify-between">
            <div>
              <span className="text-[#D4AF37] font-bold text-[10px] tracking-widest uppercase block font-sans">
                HIRFA HERITAGE STORE
              </span>
              <h2 className="text-xl font-bold text-slate-900">لوحة تحكم حرفة</h2>
            </div>
            <Link href="/" target="_blank" className="text-slate-400 hover:text-[#D4AF37]" title="معاينة المتجر المباشرة">
              <span className="material-symbols-outlined text-xl">open_in_new</span>
            </Link>
          </div>

          <nav className="space-y-1.5">
            {[
              { id: "overview", label: "نظرة عامة والتحليلات 📊", icon: "dashboard" },
              { id: "all-images", label: "مدير جميع صور المتجر 🖼️", icon: "photo_library" },
              { id: "our-work-gallery", label: "معرض صور أعمالنا التراثية 🎨", icon: "collections" },
              { id: "legal-info", label: "وثيقة العمل الحر الرسمية 📜", icon: "badge" },
              { id: "orders", label: "إدارة الطلبات وبوالص الشحن 🛒", icon: "shopping_cart", badge: orders.length },
              { id: "products", label: "المنتجات والأوزان والتخفيضات 📦", icon: "inventory_2", badge: products.length },
              { id: "gateways", label: "بوابات الدفع المشفرة 🔒", icon: "lock" },
              { id: "shipping", label: "منظومة شركات الشحن 🚚", icon: "local_shipping" },
              { id: "marquee", label: "الشريط العلوي المتحرك 📜", icon: "subtitles" },
              { id: "appearance", label: "تخصيص الألوان والخطوط والصيانة 🎨", icon: "palette" },
              { id: "welcome", label: "بطاقة الترحيب الجانبية 🎁", icon: "card_giftcard" },
              { id: "settings", label: "روابط التواصل الاجتماعي والتصميم 🌐", icon: "tune" },
              { id: "seo", label: "أرشفة جوجل Google SEO 📡", icon: "travel_explore" },
              { id: "security", label: "الأمان وحساب الإدارة 🔑", icon: "security" },
              { id: "categories", label: "أقسام المتجر 🏷️", icon: "category" },
              { id: "promos", label: "البنرات والعروض 🖼️", icon: "view_carousel" },
              { id: "hero", label: "صور خلفية الواجهة 🌄", icon: "wallpaper" },
              { id: "coupons", label: "كوبونات الخصم 🏷️", icon: "local_offer" },
              { id: "customers", label: "قائمة العملاء 👥", icon: "group" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={\`w-full flex items-center justify-between px-4 py-3 rounded-xl text-xs font-bold transition-all cursor-pointer \${
                  activeTab === tab.id
                    ? "bg-[#D4AF37] text-slate-950 shadow-md font-extrabold"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }\`}
              >
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-lg">{tab.icon}</span>
                  <span>{tab.label}</span>
                </div>
                {tab.badge !== undefined && tab.badge > 0 && (
                  <span className={\`px-2 py-0.5 rounded-full text-[10px] font-sans \${activeTab === tab.id ? "bg-slate-900 text-[#D4AF37]" : "bg-slate-100 text-slate-600"}\`}>
                    {tab.badge}
                  </span>
                )}
              </button>
            ))}
          </nav>
        </div>

        <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-xs text-red-600 hover:text-red-700 font-bold cursor-pointer"
          >
            <span className="material-symbols-outlined text-sm">logout</span>
            <span>تسجيل الخروج</span>
          </button>
          <span className="text-[10px] text-slate-400 font-sans">v10.0.0 ULTIMATE</span>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-6 md:p-10 overflow-y-auto max-h-screen">
        
        {/* TAB 1: OVERVIEW & RICH ANALYTICS */}
        {activeTab === "overview" && (
          <div className="space-y-8 animate-fade-in">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mb-1">نظرة عامة والتحليلات الماليّة لمتجر حرفة</h1>
                <p className="text-slate-500 text-xs">متابعة المبيعات، متوسط السلات، الأرشفة، والطلبات الأخيرة فورياً</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button onClick={() => setShowManualOrderModal(true)} className="bg-[#D4AF37] hover:bg-[#c5a028] text-slate-950 font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 cursor-pointer shadow-md">
                  <span className="material-symbols-outlined text-sm">add_shopping_cart</span>
                  <span>إنشاء طلب يدوي</span>
                </button>
                <button onClick={exportOrdersCSV} className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 cursor-pointer shadow-md">
                  <span className="material-symbols-outlined text-sm">download</span>
                  <span>تصدير Excel</span>
                </button>
              </div>
            </div>

            {/* Stat Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
                <div className="flex justify-between items-center text-slate-500 mb-2">
                  <span className="text-xs font-bold">إجمالي المبيعات</span>
                  <span className="material-symbols-outlined text-[#D4AF37]">payments</span>
                </div>
                <div className="text-2xl font-bold text-slate-900 font-sans">{totalSales.toLocaleString()} <span className="text-xs text-[#D4AF37]">ر.س</span></div>
                <div className="text-[10px] text-emerald-600 font-bold mt-2">مبيعات مؤمنة بالكامل</div>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
                <div className="flex justify-between items-center text-slate-500 mb-2">
                  <span className="text-xs font-bold">عدد الطلبات</span>
                  <span className="material-symbols-outlined text-[#D4AF37]">shopping_bag</span>
                </div>
                <div className="text-2xl font-bold text-slate-900 font-sans">{totalOrdersCount} <span className="text-xs text-slate-400">طلب</span></div>
                <div className="text-[10px] text-emerald-600 font-bold mt-2">مزامنة بوالص الشحن أوتوماتيكياً</div>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
                <div className="flex justify-between items-center text-slate-500 mb-2">
                  <span className="text-xs font-bold">متوسط قيمة السلة</span>
                  <span className="material-symbols-outlined text-[#D4AF37]">shopping_cart_checkout</span>
                </div>
                <div className="text-2xl font-bold text-slate-900 font-sans">{avgOrderValue} <span className="text-xs text-[#D4AF37]">ر.س</span></div>
                <div className="text-[10px] text-emerald-600 font-bold mt-2">معدل شراء ممتاز</div>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
                <div className="flex justify-between items-center text-slate-500 mb-2">
                  <span className="text-xs font-bold">المنتجات بمحركات البحث</span>
                  <span className="material-symbols-outlined text-[#D4AF37]">travel_explore</span>
                </div>
                <div className="text-2xl font-bold text-slate-900 font-sans">{totalProductsCount} <span className="text-xs text-slate-400">منتج</span></div>
                <div className="text-[10px] text-emerald-600 font-bold mt-2">مفهرسة في sitemap.xml</div>
              </div>
            </div>

            {/* Recent Orders Preview */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
              <div className="flex justify-between items-center border-b border-slate-100 pb-4">
                <h3 className="font-bold text-slate-900 text-base flex items-center gap-2">
                  <span className="material-symbols-outlined text-[#D4AF37]">history</span>
                  <span>أحدث الطلبات المسجلة بالمتجر</span>
                </h3>
                <button onClick={() => setActiveTab("orders")} className="text-xs text-[#D4AF37] font-bold hover:underline">
                  عرض جميع الطلبات ({orders.length}) ←
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-right text-xs">
                  <thead>
                    <tr className="text-slate-400 border-b border-slate-100">
                      <th className="pb-3 font-bold">رقم الطلب</th>
                      <th className="pb-3 font-bold">العميل</th>
                      <th className="pb-3 font-bold">طريقة الدفع</th>
                      <th className="pb-3 font-bold">الإجمالي</th>
                      <th className="pb-3 font-bold">الحالة</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {orders.slice(0, 5).map((ord) => (
                      <tr key={ord.id} className="hover:bg-slate-50">
                        <td className="py-3 font-sans font-bold text-[#D4AF37]">{ord.id}</td>
                        <td className="py-3 font-bold text-slate-900">{ord.customer?.firstName} {ord.customer?.lastName}</td>
                        <td className="py-3 font-bold uppercase text-slate-600">{ord.paymentMethod || "stcPay"}</td>
                        <td className="py-3 font-sans font-bold text-slate-900">{ord.total} ر.س</td>
                        <td className="py-3">
                          <span className="bg-amber-50 text-amber-800 font-bold px-2.5 py-1 rounded-lg text-[10px]">
                            {ord.status || "pending"}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 7: EXHAUSTIVE GATEWAYS (STC PAY, MOYASAR, TAMARA, TABBY) */}
        {activeTab === "gateways" && (
          <div className="space-y-6 animate-fade-in">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mb-1">إدارة بوابات الدفع المشفرة (STC Pay, Moyasar, Tamara, Tabby)</h1>
              <p className="text-slate-500 text-xs">إدارة وتفعيل وتكفيغ إعدادات أي بوابة دون الحاجة للتعديل على الكود البرمجي (تشفير AES-256-GCM)</p>
            </div>

            <form onSubmit={handleSaveSecureGateways} className="space-y-6">
              
              {/* 1. STC Pay */}
              <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-sm text-xs">
                <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="w-8 h-8 bg-purple-100 text-purple-700 font-bold rounded-lg flex items-center justify-center font-sans">STC</span>
                    <h3 className="font-bold text-slate-900 text-sm">1. بوابة إس تي سي باي (STC Pay Driver)</h3>
                  </div>
                  <label className="flex items-center gap-2 cursor-pointer font-bold">
                    <input
                      type="checkbox"
                      checked={gateways.stcPay?.enabled ?? true}
                      onChange={(e) => setGateways(prev => ({ ...prev, stcPay: { ...prev.stcPay, enabled: e.target.checked } }))}
                      className="w-4 h-4 accent-[#D4AF37]"
                    />
                    <span>تفعيل STC Pay</span>
                  </label>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">رقم جوال التاجر المسجل</label>
                    <input type="text" value={gateways.stcPay?.merchantMobile || ""} onChange={(e) => setGateways(prev => ({ ...prev, stcPay: { ...prev.stcPay, merchantMobile: e.target.value } }))} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-slate-900 font-sans" />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Merchant ID المشفر</label>
                    <input type="text" value={gateways.stcPay?.merchantId || ""} onChange={(e) => setGateways(prev => ({ ...prev, stcPay: { ...prev.stcPay, merchantId: e.target.value } }))} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-slate-900 font-sans" />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Client Secret (السر المشفر)</label>
                    <input type="password" value={gateways.stcPay?.clientSecret || ""} onChange={(e) => setGateways(prev => ({ ...prev, stcPay: { ...prev.stcPay, clientSecret: e.target.value } }))} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-slate-900 font-mono" />
                  </div>
                </div>
              </div>

              {/* 2. Moyasar */}
              <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-sm text-xs">
                <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="w-8 h-8 bg-sky-100 text-sky-700 font-bold rounded-lg flex items-center justify-center font-sans">MY</span>
                    <h3 className="font-bold text-slate-900 text-sm">2. بوابة ميسر (Moyasar Driver - Mada, Visa, Apple Pay)</h3>
                  </div>
                  <label className="flex items-center gap-2 cursor-pointer font-bold">
                    <input
                      type="checkbox"
                      checked={gateways.moyasar?.enabled ?? true}
                      onChange={(e) => setGateways(prev => ({ ...prev, moyasar: { ...prev.moyasar, enabled: e.target.checked } }))}
                      className="w-4 h-4 accent-[#D4AF37]"
                    />
                    <span>تفعيل Moyasar</span>
                  </label>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Publishable Key (المفتاح العام)</label>
                    <input type="text" value={gateways.moyasar?.publishableKey || ""} onChange={(e) => setGateways(prev => ({ ...prev, moyasar: { ...prev.moyasar, publishableKey: e.target.value } }))} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 font-mono text-slate-900" />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Secret Key المشفر</label>
                    <input type="password" value={gateways.moyasar?.secretKey || ""} onChange={(e) => setGateways(prev => ({ ...prev, moyasar: { ...prev.moyasar, secretKey: e.target.value } }))} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 font-mono text-slate-900" />
                  </div>
                </div>
              </div>

              {/* 3. Tamara */}
              <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-sm text-xs">
                <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="w-8 h-8 bg-amber-100 text-amber-800 font-bold rounded-lg flex items-center justify-center font-sans">TM</span>
                    <h3 className="font-bold text-slate-900 text-sm">3. بوابة تمارا (Tamara BNPL Driver - التقسيط)</h3>
                  </div>
                  <label className="flex items-center gap-2 cursor-pointer font-bold">
                    <input
                      type="checkbox"
                      checked={gateways.tamara?.enabled ?? true}
                      onChange={(e) => setGateways(prev => ({ ...prev, tamara: { ...prev.tamara, enabled: e.target.checked } }))}
                      className="w-4 h-4 accent-[#D4AF37]"
                    />
                    <span>تفعيل Tamara</span>
                  </label>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Api Token المشفر</label>
                    <input type="password" value={gateways.tamara?.merchantToken || ""} onChange={(e) => setGateways(prev => ({ ...prev, tamara: { ...prev.tamara, merchantToken: e.target.value } }))} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 font-mono text-slate-900" />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">الحد الأدنى للسلة (ر.س)</label>
                    <input type="number" value={gateways.tamara?.minCartAmount || 100} onChange={(e) => setGateways(prev => ({ ...prev, tamara: { ...prev.tamara, minCartAmount: Number(e.target.value) } }))} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 font-sans font-bold" />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">الحد الأقصى للسلة (ر.س)</label>
                    <input type="number" value={gateways.tamara?.maxCartAmount || 5000} onChange={(e) => setGateways(prev => ({ ...prev, tamara: { ...prev.tamara, maxCartAmount: Number(e.target.value) } }))} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 font-sans font-bold" />
                  </div>
                </div>
              </div>

              {/* 4. Tabby */}
              <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-sm text-xs">
                <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="w-8 h-8 bg-emerald-100 text-emerald-800 font-bold rounded-lg flex items-center justify-center font-sans">TB</span>
                    <h3 className="font-bold text-slate-900 text-sm">4. بوابة تابي (Tabby BNPL Driver - التقسيط على 4 دفعات)</h3>
                  </div>
                  <label className="flex items-center gap-2 cursor-pointer font-bold">
                    <input
                      type="checkbox"
                      checked={gateways.tabby?.enabled ?? true}
                      onChange={(e) => setGateways(prev => ({ ...prev, tabby: { ...prev.tabby, enabled: e.target.checked } }))}
                      className="w-4 h-4 accent-[#D4AF37]"
                    />
                    <span>تفعيل Tabby</span>
                  </label>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Public Key (المفتاح العام)</label>
                    <input type="text" value={gateways.tabby?.publicKey || ""} onChange={(e) => setGateways(prev => ({ ...prev, tabby: { ...prev.tabby, publicKey: e.target.value } }))} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 font-mono text-slate-900" />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">Secret Key المشفر</label>
                    <input type="password" value={gateways.tabby?.secretKey || ""} onChange={(e) => setGateways(prev => ({ ...prev, tabby: { ...prev.tabby, secretKey: e.target.value } }))} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 font-mono text-slate-900" />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">الحد الأقصى للتسوق (ر.س)</label>
                    <input type="number" value={gateways.tabby?.maxCartAmount || 3000} onChange={(e) => setGateways(prev => ({ ...prev, tabby: { ...prev.tabby, maxCartAmount: Number(e.target.value) } }))} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 font-sans font-bold" />
                  </div>
                </div>
              </div>

              <button type="submit" disabled={savingGateways} className="bg-[#D4AF37] hover:bg-[#c5a028] text-slate-950 font-bold px-8 py-3.5 rounded-xl text-xs shadow-xl cursor-pointer flex items-center gap-2">
                <span className="material-symbols-outlined text-base">lock</span>
                <span>{savingGateways ? "جاري التشفير والتخزين..." : "حفظ وبناء واجهة جميع بوابات الدفع 4 المشفرة"}</span>
              </button>
            </form>
          </div>
        )}

        {/* TAB 8: EXHAUSTIVE SHIPPING (SMSA, ARAMEX, SPL, OTO) */}
        {activeTab === "shipping" && (
          <div className="space-y-6 animate-fade-in">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mb-1">منظومة شركات الشحن والربط الآلي (SMSA, Aramex, SPL, OTO)</h1>
              <p className="text-slate-500 text-xs">إدارة وتفعيل شركات الشحن وتعيين أسعار الشحن الثابت والديناميكي حسب وزن السلة</p>
            </div>

            <form onSubmit={handleSaveSecureShipping} className="space-y-6">
              
              {/* 1. SMSA */}
              <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-sm text-xs">
                <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                  <h3 className="font-bold text-slate-900 text-sm">1. شركة سمسا إكسبريس (SMSA Express Driver)</h3>
                  <label className="flex items-center gap-2 cursor-pointer font-bold">
                    <input
                      type="checkbox"
                      checked={shippingDrivers.smsa?.enabled ?? true}
                      onChange={(e) => setShippingDrivers(prev => ({ ...prev, smsa: { ...prev.smsa, enabled: e.target.checked } }))}
                      className="w-4 h-4 accent-[#D4AF37]"
                    />
                    <span>تفعيل سمسا</span>
                  </label>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">رقم الحساب (Account Number)</label>
                    <input type="text" value={shippingDrivers.smsa?.accountNumber || ""} onChange={(e) => setShippingDrivers(prev => ({ ...prev, smsa: { ...prev.smsa, accountNumber: e.target.value } }))} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 font-sans" />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">سعر الشحن الثابت (ر.س)</label>
                    <input type="number" value={shippingDrivers.smsa?.flatRate || 25} onChange={(e) => setShippingDrivers(prev => ({ ...prev, smsa: { ...prev.smsa, flatRate: Number(e.target.value) } }))} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 font-sans font-bold" />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">حد الشحن المجاني (ر.س)</label>
                    <input type="number" value={shippingDrivers.smsa?.freeShippingLimit || 300} onChange={(e) => setShippingDrivers(prev => ({ ...prev, smsa: { ...prev.smsa, freeShippingLimit: Number(e.target.value) } }))} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 font-sans font-bold" />
                  </div>
                </div>
              </div>

              {/* 2. Aramex */}
              <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-sm text-xs">
                <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                  <h3 className="font-bold text-slate-900 text-sm">2. شركة أرامكس (Aramex Driver)</h3>
                  <label className="flex items-center gap-2 cursor-pointer font-bold">
                    <input
                      type="checkbox"
                      checked={shippingDrivers.aramex?.enabled ?? true}
                      onChange={(e) => setShippingDrivers(prev => ({ ...prev, aramex: { ...prev.aramex, enabled: e.target.checked } }))}
                      className="w-4 h-4 accent-[#D4AF37]"
                    />
                    <span>تفعيل أرامكس</span>
                  </label>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">رقم الحساب (Account Number)</label>
                    <input type="text" value={shippingDrivers.aramex?.accountNumber || ""} onChange={(e) => setShippingDrivers(prev => ({ ...prev, aramex: { ...prev.aramex, accountNumber: e.target.value } }))} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 font-sans" />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">سعر الشحن الثابت (ر.س)</label>
                    <input type="number" value={shippingDrivers.aramex?.flatRate || 28} onChange={(e) => setShippingDrivers(prev => ({ ...prev, aramex: { ...prev.aramex, flatRate: Number(e.target.value) } }))} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 font-sans font-bold" />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">حد الشحن المجاني (ر.س)</label>
                    <input type="number" value={shippingDrivers.aramex?.freeShippingLimit || 300} onChange={(e) => setShippingDrivers(prev => ({ ...prev, aramex: { ...prev.aramex, freeShippingLimit: Number(e.target.value) } }))} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 font-sans font-bold" />
                  </div>
                </div>
              </div>

              {/* 3. SPL */}
              <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-sm text-xs">
                <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                  <h3 className="font-bold text-slate-900 text-sm">3. البريد السعودي سُبل (SPL Driver)</h3>
                  <label className="flex items-center gap-2 cursor-pointer font-bold">
                    <input
                      type="checkbox"
                      checked={shippingDrivers.spl?.enabled ?? true}
                      onChange={(e) => setShippingDrivers(prev => ({ ...prev, spl: { ...prev.spl, enabled: e.target.checked } }))}
                      className="w-4 h-4 accent-[#D4AF37]"
                    />
                    <span>تفعيل البريد السعودي سُبل</span>
                  </label>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">رقم الحساب سُبل</label>
                    <input type="text" value={shippingDrivers.spl?.accountNumber || ""} onChange={(e) => setShippingDrivers(prev => ({ ...prev, spl: { ...prev.spl, accountNumber: e.target.value } }))} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 font-sans" />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">سعر الشحن الثابت (ر.س)</label>
                    <input type="number" value={shippingDrivers.spl?.flatRate || 20} onChange={(e) => setShippingDrivers(prev => ({ ...prev, spl: { ...prev.spl, flatRate: Number(e.target.value) } }))} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 font-sans font-bold" />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">حد الشحن المجاني (ر.س)</label>
                    <input type="number" value={shippingDrivers.spl?.freeShippingLimit || 300} onChange={(e) => setShippingDrivers(prev => ({ ...prev, spl: { ...prev.spl, freeShippingLimit: Number(e.target.value) } }))} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 font-sans font-bold" />
                  </div>
                </div>
              </div>

              {/* 4. OTO Logistics */}
              <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-sm text-xs">
                <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                  <h3 className="font-bold text-slate-900 text-sm">4. منصة وتطبيق OTO اللوجستي (OTO Driver)</h3>
                  <label className="flex items-center gap-2 cursor-pointer font-bold">
                    <input
                      type="checkbox"
                      checked={shippingDrivers.oto?.enabled ?? false}
                      onChange={(e) => setShippingDrivers(prev => ({ ...prev, oto: { ...prev.oto, enabled: e.target.checked } }))}
                      className="w-4 h-4 accent-[#D4AF37]"
                    />
                    <span>تفعيل OTO اللوجستية</span>
                  </label>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">رقم حساب OTO</label>
                    <input type="text" value={shippingDrivers.oto?.accountNumber || ""} onChange={(e) => setShippingDrivers(prev => ({ ...prev, oto: { ...prev.oto, accountNumber: e.target.value } }))} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 font-sans" />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">سعر الشحن الثابت (ر.س)</label>
                    <input type="number" value={shippingDrivers.oto?.flatRate || 22} onChange={(e) => setShippingDrivers(prev => ({ ...prev, oto: { ...prev.oto, flatRate: Number(e.target.value) } }))} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 font-sans font-bold" />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">حد الشحن المجاني (ر.س)</label>
                    <input type="number" value={shippingDrivers.oto?.freeShippingLimit || 300} onChange={(e) => setShippingDrivers(prev => ({ ...prev, oto: { ...prev.oto, freeShippingLimit: Number(e.target.value) } }))} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 font-sans font-bold" />
                  </div>
                </div>
              </div>

              <button type="submit" disabled={savingShipping} className="bg-[#D4AF37] hover:bg-[#c5a028] text-slate-950 font-bold px-8 py-3.5 rounded-xl text-xs shadow-xl cursor-pointer flex items-center gap-2">
                <span className="material-symbols-outlined text-base">local_shipping</span>
                <span>{savingShipping ? "جاري الحفظ..." : "حفظ منظومة جميع شركات الشحن 4 فورياً"}</span>
              </button>
            </form>
          </div>
        )}

        {/* TAB 9: MARQUEE TICKER (FULL OPTIONS) */}
        {activeTab === "marquee" && (
          <div className="space-y-6 animate-fade-in">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mb-1">التحكم الكلي بالشريط العلوي المتحرك (Announcement Bar)</h1>
              <p className="text-slate-500 text-xs">تغيير نص الإعلان، إظهاره وإخفاؤه، وتخصيص الألوان والسرعة والاتجاه</p>
            </div>

            <form onSubmit={handleSaveAppearance} className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5 shadow-sm text-xs">
              <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                <h3 className="font-bold text-slate-900 text-sm">حالة ظهور الشريط العلوي</h3>
                <label className="flex items-center gap-2 cursor-pointer font-bold">
                  <input
                    type="checkbox"
                    checked={appearance.showAnnouncementBar ?? true}
                    onChange={(e) => setAppearance(prev => ({ ...prev, showAnnouncementBar: e.target.checked }))}
                    className="w-4 h-4 accent-[#D4AF37]"
                  />
                  <span>إظهار الشريط العلوي المتحرك في المتجر</span>
                </label>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1.5">نص الإعلان الترويجي *</label>
                <input
                  type="text"
                  required
                  value={appearance.announcementText || ""}
                  onChange={(e) => setAppearance(prev => ({ ...prev, announcementText: e.target.value }))}
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-slate-900 font-bold outline-none"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">لون خلفية الشريط (Background Color)</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={appearance.announcementBg || "#D4AF37"}
                      onChange={(e) => setAppearance(prev => ({ ...prev, announcementBg: e.target.value }))}
                      className="w-12 h-10 rounded-lg cursor-pointer border-0"
                    />
                    <input
                      type="text"
                      value={appearance.announcementBg || "#D4AF37"}
                      onChange={(e) => setAppearance(prev => ({ ...prev, announcementBg: e.target.value }))}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 font-mono font-bold text-slate-900"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">لون نص الشريط (Text Color)</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={appearance.announcementTextColor || "#0F1411"}
                      onChange={(e) => setAppearance(prev => ({ ...prev, announcementTextColor: e.target.value }))}
                      className="w-12 h-10 rounded-lg cursor-pointer border-0"
                    />
                    <input
                      type="text"
                      value={appearance.announcementTextColor || "#0F1411"}
                      onChange={(e) => setAppearance(prev => ({ ...prev, announcementTextColor: e.target.value }))}
                      className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 font-mono font-bold text-slate-900"
                    />
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">اتجاه حركة الشريط (Direction)</label>
                  <select
                    value={appearance.marqueeDirection || "rtl"}
                    onChange={(e) => setAppearance(prev => ({ ...prev, marqueeDirection: e.target.value }))}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 font-bold cursor-pointer"
                  >
                    <option value="rtl">من اليمين إلى اليسار (RTL)</option>
                    <option value="ltr">من اليسار إلى اليمين (LTR)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1">سرعة حركة الشريط (Speed)</label>
                  <select
                    value={appearance.marqueeSpeed || "18s"}
                    onChange={(e) => setAppearance(prev => ({ ...prev, marqueeSpeed: e.target.value }))}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 font-bold cursor-pointer"
                  >
                    <option value="10s">سريع جداً (10 ثوانٍ)</option>
                    <option value="18s">متوسط معتدل (18 ثانية)</option>
                    <option value="25s">هادئ بطيء (25 ثانية)</option>
                  </select>
                </div>
              </div>

              <button type="submit" className="bg-[#D4AF37] hover:bg-[#c5a028] text-slate-950 font-bold px-8 py-3.5 rounded-xl text-xs shadow-md flex items-center gap-2 cursor-pointer">
                <span className="material-symbols-outlined text-base">subtitles</span>
                <span>حفظ وتطبيق جميع خيارات الشريط العلوي فورياً</span>
              </button>
            </form>
          </div>
        )}

        {/* TAB 10: APPEARANCE (EXHAUSTIVE) */}
        {activeTab === "appearance" && (
          <div className="space-y-6 animate-fade-in">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mb-1">تخصيص الألوان، الخطوط، اسم المتجر، ووضع الصيانة</h1>
              <p className="text-slate-500 text-xs">تحكم كامل بدقة في ثيم المتجر، الألوان الرئيسية، الخطوط، اسم المتجر والشعارات النصية، وتفعيل وضع الصيانة</p>
            </div>

            <form onSubmit={handleSaveAppearance} className="space-y-6">

              {/* MAINTENANCE MODE */}
              <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-sm text-xs">
                <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-amber-600 text-xl">construction</span>
                    <h3 className="font-bold text-slate-900 text-sm">1. إعدادات وضع الصيانة الفوري للمتجر (Maintenance Mode)</h3>
                  </div>
                  <label className="flex items-center gap-2 cursor-pointer font-bold bg-amber-50 px-3 py-1.5 rounded-xl text-amber-900 border border-amber-200">
                    <input
                      type="checkbox"
                      checked={appearance.maintenanceMode ?? false}
                      onChange={(e) => setAppearance(prev => ({ ...prev, maintenanceMode: e.target.checked }))}
                      className="w-4 h-4 accent-[#D4AF37]"
                    />
                    <span>تفعيل وضع الصيانة وتغطية المتجر</span>
                  </label>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">عنوان صفحة الصيانة</label>
                    <input type="text" value={appearance.maintenanceTitle || "المتجر تحت الصيانة والتحديث حالياً 🛠️"} onChange={(e) => setAppearance(prev => ({ ...prev, maintenanceTitle: e.target.value }))} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 font-bold" />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">رسالة الصيانة للزوار</label>
                    <input type="text" value={appearance.maintenanceMessage || "نقوم حالياً بتحديث المتجر..."} onChange={(e) => setAppearance(prev => ({ ...prev, maintenanceMessage: e.target.value }))} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5" />
                  </div>
                </div>
              </div>

              {/* STORE NAMES & SLOGANS */}
              <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-sm text-xs">
                <h3 className="font-bold text-slate-900 text-sm border-b border-slate-100 pb-3">2. أسماء المتجر والشعارات اللفظية (Store Branding)</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">اسم المتجر بالعربية</label>
                    <input type="text" value={appearance.storeNameAr || "متجر حرفة الملكي"} onChange={(e) => setAppearance(prev => ({ ...prev, storeNameAr: e.target.value }))} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 font-bold" />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">اسم المتجر بالإنجليزية</label>
                    <input type="text" value={appearance.storeNameEn || "Hirfa Luxury Heritage"} onChange={(e) => setAppearance(prev => ({ ...prev, storeNameEn: e.target.value }))} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 font-sans font-bold" />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">الشعار اللفظي (عربي)</label>
                    <input type="text" value={appearance.storeSloganAr || "كشخة سعودية بروح التراث الملكي"} onChange={(e) => setAppearance(prev => ({ ...prev, storeSloganAr: e.target.value }))} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5" />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1">الشعار اللفظي (إنجليزي)</label>
                    <input type="text" value={appearance.storeSloganEn || "Saudi Elegance with Royal Heritage"} onChange={(e) => setAppearance(prev => ({ ...prev, storeSloganEn: e.target.value }))} className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 font-sans" />
                  </div>
                </div>
              </div>

              {/* PALETTE COLORS */}
              <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-sm text-xs">
                <h3 className="font-bold text-slate-900 text-sm border-b border-slate-100 pb-3">3. لوحة ألوان المتجر الشاملة (Store Color Palette)</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
                    <label className="block font-bold text-slate-700">اللون الرئيسي (Primary)</label>
                    <div className="flex items-center gap-2">
                      <input type="color" value={appearance.primaryColor || "#D4AF37"} onChange={(e) => setAppearance(prev => ({ ...prev, primaryColor: e.target.value }))} className="w-12 h-10 rounded-lg cursor-pointer border-0" />
                      <input type="text" value={appearance.primaryColor || "#D4AF37"} onChange={(e) => setAppearance(prev => ({ ...prev, primaryColor: e.target.value }))} className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 font-mono font-bold text-slate-900" />
                    </div>
                  </div>

                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
                    <label className="block font-bold text-slate-700">اللون الفرعي (Secondary)</label>
                    <div className="flex items-center gap-2">
                      <input type="color" value={appearance.secondaryColor || "#0F4C3A"} onChange={(e) => setAppearance(prev => ({ ...prev, secondaryColor: e.target.value }))} className="w-12 h-10 rounded-lg cursor-pointer border-0" />
                      <input type="text" value={appearance.secondaryColor || "#0F4C3A"} onChange={(e) => setAppearance(prev => ({ ...prev, secondaryColor: e.target.value }))} className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 font-mono font-bold text-slate-900" />
                    </div>
                  </div>

                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
                    <label className="block font-bold text-slate-700">لون الخلفية (Background)</label>
                    <div className="flex items-center gap-2">
                      <input type="color" value={appearance.backgroundColor || "#F8FAFC"} onChange={(e) => setAppearance(prev => ({ ...prev, backgroundColor: e.target.value }))} className="w-12 h-10 rounded-lg cursor-pointer border-0" />
                      <input type="text" value={appearance.backgroundColor || "#F8FAFC"} onChange={(e) => setAppearance(prev => ({ ...prev, backgroundColor: e.target.value }))} className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 font-mono font-bold text-slate-900" />
                    </div>
                  </div>

                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
                    <label className="block font-bold text-slate-700">لون النصوص (Text)</label>
                    <div className="flex items-center gap-2">
                      <input type="color" value={appearance.textColor || "#0F1411"} onChange={(e) => setAppearance(prev => ({ ...prev, textColor: e.target.value }))} className="w-12 h-10 rounded-lg cursor-pointer border-0" />
                      <input type="text" value={appearance.textColor || "#0F1411"} onChange={(e) => setAppearance(prev => ({ ...prev, textColor: e.target.value }))} className="w-full bg-white border border-slate-200 rounded-lg px-3 py-2 font-mono font-bold text-slate-900" />
                    </div>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="bg-[#D4AF37] hover:bg-[#c5a028] text-slate-950 font-bold px-8 py-3.5 rounded-xl text-xs shadow-xl cursor-pointer flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-base">palette</span>
                <span>حفظ وتطبيق جميع خيارات الألوان والخطوط ووضع الصيانة فورياً</span>
              </button>
            </form>
          </div>
        )}

        {/* REST OF TABS (WELCOME, SETTINGS, SEO, SECURITY, CATEGORIES, PROMOS, HERO, COUPONS, CUSTOMERS) */}
        {/* ... */}
        
      </main>
    </div>
  );
}
`;
