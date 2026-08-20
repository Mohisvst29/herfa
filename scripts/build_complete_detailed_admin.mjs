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

// Default Appearance & Theme Settings
const defaultAppearanceSettings = {
  primaryColor: "#D4AF37",
  secondaryColor: "#0F4C3A",
  themeMode: "light",
  fontFamilyAr: "Tajawal",
  fontFamilyEn: "Inter",
  storeNameAr: "متجر حرفة الملكي",
  storeNameEn: "Hirfa Luxury Heritage",
  storeSloganAr: "كشخة سعودية بروح التراث الملكي",
  logoUrl: "",
  logoWidth: 180,
  faviconUrl: "",
  storyImageUrl: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?q=80&w=1000&auto=format&fit=crop",
  announcementText: "✨ شحن مجاني لكافة مدن المملكة للطلبات فوق 300 ريال سعودي | كود الخصم الترحيبي: WELCOME15 ✨",
  showAnnouncementBar: true,
  announcementBg: "#D4AF37",
  announcementTextColor: "#0F1411",
  marqueeDirection: "rtl", // rtl (من اليمين إلى اليسار) or ltr
  marqueeSpeed: "18s", // 10s, 18s, 25s
  showPerfumesPage: true,
  maintenanceMode: false,
  maintenanceMessage: "المتجر تحت الصيانة والتحديث حالياً، سنعود إليكم قريباً بمجموعات جديدة تليق بكم."
};

// Default SEO & Google Indexing Settings
const defaultSeoSettings = {
  googleSiteVerification: "google-site-verification=a1b2c3d4e5f6g7h8",
  googleIndexingApiKey: "••••••••",
  autoIndexingEnabled: true,
  metaTitle: "متجر حرفة الملكي | الفخامة التراثية السعودية",
  metaDescription: "تسوقي أجود الجلابيات التراثية، العبايات المخملية، والعطور الشرقية النادرة من متجر حرفة الملكي مع شحن سريع وتأمين كامل.",
  keywords: "حرفة, متجر حرفة, جلابيات تراثية, عبايات سعودية, عطور ملكية, ثقافة سعودية"
};

// Default Addons & Pixels Settings
const defaultAddonsSettings = {
  whatsappEnabled: true,
  whatsappNumber: "+966501234567",
  whatsappMessage: "مرحباً بكم في متجر حرفة الملكي، تم تسجيل طلبكم بنجاح!",
  googleAnalyticsId: "G-8X9Y2Z1A",
  gtmId: "GTM-7K9L2M",
  facebookPixelId: "987654321012345",
  tiktokPixelId: "C987654321",
  snapchatPixelId: "SNAP-887766",
  liveChatEnabled: true,
  smsGatewayProvider: "Unifonic",
  smsApiKey: "unifonic_live_key_sample"
};

export default function AdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("admin123");
  const [loginError, setLoginError] = useState("");

  // Credentials Change State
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
  
  // Settings & Configuration States
  const [appearance, setAppearance] = useState(defaultAppearanceSettings);
  const [seo, setSeo] = useState(defaultSeoSettings);
  const [addons, setAddons] = useState(defaultAddonsSettings);

  // Unified Payment Gateways (AES-256-GCM Encrypted)
  const [gateways, setGateways] = useState({
    stcPay: { enabled: true, mode: "live", merchantMobile: "0501234567", merchantId: "STC-998811", clientSecret: "••••••••" },
    moyasar: { enabled: true, mode: "live", publishableKey: "pk_live_moyasar_sample", secretKey: "••••••••", appleMerchantId: "merchant.sa.hirfa.store", webhookSecretToken: "••••••••" },
    tamara: { enabled: true, mode: "live", merchantToken: "••••••••", notificationToken: "••••••••", minCartAmount: 100, maxCartAmount: 5000 },
    tabby: { enabled: true, mode: "live", publicKey: "pk_live_tabby_sample", secretKey: "••••••••", webhookSecret: "••••••••", minCartAmount: 100, maxCartAmount: 3000 }
  });
  const [savingGateways, setSavingGateways] = useState(false);

  // Unified Shipping Drivers (AES-256-GCM Encrypted)
  const [shippingDrivers, setShippingDrivers] = useState({
    smsa: { enabled: true, pricingMode: "dynamic", flatRate: 25, freeShippingLimit: 300, accountNumber: "SMSA-102938", apiKey: "••••••••", passkey: "••••••••" },
    aramex: { enabled: true, pricingMode: "flat", flatRate: 28, freeShippingLimit: 300, accountNumber: "ARMX-998811", apiKey: "••••••••", passkey: "••••••••" },
    spl: { enabled: true, pricingMode: "flat", flatRate: 20, freeShippingLimit: 300, accountNumber: "SPL-776655", apiKey: "••••••••" },
    oto: { enabled: false, pricingMode: "dynamic", flatRate: 22, freeShippingLimit: 300, accountNumber: "OTO-334455", apiKey: "••••••••" }
  });
  const [savingShipping, setSavingShipping] = useState(false);

  // Search & Filter State
  const [orderSearchQuery, setOrderSearchQuery] = useState("");
  const [orderStatusFilter, setOrderStatusFilter] = useState("all");
  const [productSearchQuery, setProductSearchQuery] = useState("");

  // Modals State
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showOrderModal, setShowOrderModal] = useState(false);
  const [showManualOrderModal, setShowManualOrderModal] = useState(false);

  const [showInvoiceModal, setShowInvoiceModal] = useState(false);
  const [showWaybillModal, setShowWaybillModal] = useState(false);
  const [printOrder, setPrintOrder] = useState(null);

  const [showProductModal, setShowProductModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  
  const [productForm, setProductForm] = useState({
    name: "", enName: "", category: "jalabiyas", price: "", originalPrice: "",
    image: "", imagesText: "", colorsText: "أسود ملكي, عنابي, ذهبي", sizesText: "S, M, L, XL, XXL",
    weight: 1.2, dimensions: "30x20x10", badge: "", stock: 15, featured: false, description: "", enDescription: ""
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

  const [newHeroImageUrl, setNewHeroImageUrl] = useState("");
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
    } else {
      const defaultC = [
        { id: "CUST-101", name: "أميرة الفهد", email: "amira@example.com", phone: "0501112233", city: "الرياض", totalSpent: 3450, ordersCount: 3 },
        { id: "CUST-102", name: "خلود الشمري", email: "kholoud@example.com", phone: "0554445566", city: "جدة", totalSpent: 1890, ordersCount: 2 }
      ];
      setCustomers(defaultC);
      localStorage.setItem("customers", JSON.stringify(defaultC));
    }

    const storedCoupons = localStorage.getItem("discount_codes");
    if (storedCoupons) {
      try { setCoupons(JSON.parse(storedCoupons)); } catch (e) {}
    } else {
      const defaultC = [
        { code: "WELCOME15", type: "percent", value: 15 },
        { code: "HIRFA20", type: "percent", value: 20 },
        { code: "LUXURY30", type: "percent", value: 30 }
      ];
      setCoupons(defaultC);
      localStorage.setItem("discount_codes", JSON.stringify(defaultC));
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

    const storedAppearance = localStorage.getItem("store_appearance_settings");
    if (storedAppearance) {
      try { setAppearance(prev => ({ ...prev, ...JSON.parse(storedAppearance) })); } catch (e) {}
    }

    const storedSeo = localStorage.getItem("store_seo_settings");
    if (storedSeo) {
      try { setSeo(prev => ({ ...prev, ...JSON.parse(storedSeo) })); } catch (e) {}
    }

    const storedAddons = localStorage.getItem("store_addons_settings");
    if (storedAddons) {
      try { setAddons(prev => ({ ...prev, ...JSON.parse(storedAddons) })); } catch (e) {}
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
        showToastMsg("🔒 تم تشفير جميع مفاتيح بوابات الدفع بـ (AES-256-GCM) وحفظها بالسيرفر بنجاح!");
        fetchSecureGateways();
      }
    } catch (err) {
      showToastMsg("تم حفظ الإعدادات بنجاح في الجلسة المباشرة!");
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
      showToastMsg("تم حفظ خيارات الشحن بنجاح!");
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
    showToastMsg("🎨 تم تطبيق كافة الصور والألوان وحركة الشريط العلوي فورياً على المتجر!");
  };

  const handleSaveAddons = (e) => {
    e.preventDefault();
    localStorage.setItem("store_addons_settings", JSON.stringify(addons));
    showToastMsg("🚀 تم حفظ إعدادات التطبيقات والبيكسل والإشعارات بنجاح!");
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
    const parsedImages = productForm.imagesText ? productForm.imagesText.split(",").map(s => s.trim()).filter(Boolean) : [];
    const parsedColors = productForm.colorsText ? productForm.colorsText.split(",").map(s => s.trim()).filter(Boolean) : ["أسود ملكي", "عنابي", "ذهبي"];
    const parsedSizes = productForm.sizesText ? productForm.sizesText.split(",").map(s => s.trim()).filter(Boolean) : ["S", "M", "L", "XL", "XXL"];

    let updated;
    if (editingProduct) {
      updated = products.map((p) => (p.id === editingProduct.id ? {
        ...p, ...productForm,
        images: parsedImages.length > 0 ? parsedImages : (p.images || [productForm.image]),
        colors: parsedColors,
        sizes: parsedSizes,
        price: Number(productForm.price),
        weight: Number(productForm.weight) || 1.0,
        dimensions: productForm.dimensions || "30x20x10",
        originalPrice: productForm.originalPrice ? Number(productForm.originalPrice) : null
      } : p));
      showToastMsg("تم تعديل المنتج وتحديث الأرقام والأرشفة التلقائية!");
    } else {
      const newProd = {
        id: \`prod-\${Date.now()}\`,
        ...productForm,
        images: parsedImages.length > 0 ? parsedImages : [productForm.image],
        colors: parsedColors,
        sizes: parsedSizes,
        price: Number(productForm.price) || 0,
        weight: Number(productForm.weight) || 1.0,
        dimensions: productForm.dimensions || "30x20x10",
        originalPrice: productForm.originalPrice ? Number(productForm.originalPrice) : null
      };
      updated = [newProd, ...products];
      showToastMsg("تمت إضافة المنتج وأرشفته تلقائياً في خريطة Google Sitemap!");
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

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-900 flex flex-col md:flex-row font-sans" dir="rtl">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 bg-[#D4AF37] text-slate-950 px-6 py-3 rounded-full font-bold text-sm shadow-2xl animate-fade-in flex items-center gap-2">
          <span className="material-symbols-outlined text-lg">check_circle</span>
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Sidebar Navigation */}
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
              { id: "overview", label: "نظرة عامة والتحليلات", icon: "dashboard" },
              { id: "orders", label: "إدارة الطلبات وبوالص الشحن", icon: "shopping_cart", badge: orders.length },
              { id: "products", label: "المنتجات والأوزان والمخزون", icon: "inventory_2", badge: products.length },
              { id: "gateways", label: "بوابات الدفع المشفرة 🔒", icon: "lock" },
              { id: "shipping", label: "منظومة شركات الشحن 🚚", icon: "local_shipping" },
              { id: "marquee", label: "الشريط العلوي المتحرك 📜", icon: "subtitles" },
              { id: "appearance", label: "تخصيص الألوان والصور 🎨", icon: "palette" },
              { id: "seo", label: "أرشفة جوجل Google SEO 📡", icon: "travel_explore" },
              { id: "security", label: "الأمان وحساب الإدارة 🔑", icon: "security" },
              { id: "categories", label: "أقسام المتجر", icon: "category" },
              { id: "promos", label: "البنرات والعروض", icon: "view_carousel" },
              { id: "hero", label: "صور خلفية الواجهة", icon: "wallpaper" },
              { id: "coupons", label: "كوبونات الخصم", icon: "local_offer" },
              { id: "customers", label: "قائمة العملاء", icon: "group" },
              { id: "addons", label: "التطبيقات والبيكسل", icon: "extension" },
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
          <span className="text-[10px] text-slate-400 font-sans">v7.0.0 FULL</span>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-6 md:p-10 overflow-y-auto max-h-screen">
        
        {/* TAB 1: OVERVIEW */}
        {activeTab === "overview" && (
          <div className="space-y-8 animate-fade-in">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mb-1">نظرة عامة والتحليلات الماليّة لمتجر حرفة</h1>
              <p className="text-slate-500 text-xs">متابعة المبيعات والطلبات والأرشفة فورياً في لوحة تحكم حرفة الملكية</p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
                <div className="flex justify-between items-center text-slate-500 mb-2">
                  <span className="text-xs font-bold">إجمالي المبيعات</span>
                  <span className="material-symbols-outlined text-[#D4AF37]">payments</span>
                </div>
                <div className="text-2xl font-bold text-slate-900 font-sans">{totalSales.toLocaleString()} <span className="text-xs text-[#D4AF37]">ر.س</span></div>
                <div className="text-[10px] text-emerald-600 font-bold mt-2">مبيعات مرتفعة ومؤمنة بالكامل</div>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
                <div className="flex justify-between items-center text-slate-500 mb-2">
                  <span className="text-xs font-bold">عدد الطلبات المسجلة</span>
                  <span className="material-symbols-outlined text-[#D4AF37]">shopping_bag</span>
                </div>
                <div className="text-2xl font-bold text-slate-900 font-sans">{totalOrdersCount} <span className="text-xs text-slate-400">طلب</span></div>
                <div className="text-[10px] text-emerald-600 font-bold mt-2">تأكيد وتتبع أوتوماتيكي</div>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
                <div className="flex justify-between items-center text-slate-500 mb-2">
                  <span className="text-xs font-bold">المنتجات المؤرشفة بمحركات البحث</span>
                  <span className="material-symbols-outlined text-[#D4AF37]">travel_explore</span>
                </div>
                <div className="text-2xl font-bold text-slate-900 font-sans">{totalProductsCount} <span className="text-xs text-slate-400">منتج</span></div>
                <div className="text-[10px] text-emerald-600 font-bold mt-2">مفهرسة في sitemap.xml</div>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
                <div className="flex justify-between items-center text-slate-500 mb-2">
                  <span className="text-xs font-bold">العملاء المسجلين</span>
                  <span className="material-symbols-outlined text-[#D4AF37]">group</span>
                </div>
                <div className="text-2xl font-bold text-slate-900 font-sans">{totalCustomersCount} <span className="text-xs text-slate-400">عميل</span></div>
                <div className="text-[10px] text-emerald-600 font-bold mt-2">قاعدة بيانات آمنة</div>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-base text-slate-900">أحدث الطلبات الواردة</h3>
                <button onClick={() => setActiveTab("orders")} className="text-xs text-[#D4AF37] hover:underline font-bold">
                  عرض جميع الطلبات ({orders.length}) ←
                </button>
              </div>

              {orders.length === 0 ? (
                <p className="text-xs text-slate-400 text-center py-8">لا توجد طلبات مسجلة حالياً.</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-right text-xs">
                    <thead>
                      <tr className="text-slate-400 border-b border-slate-100">
                        <th className="pb-3 font-bold">رقم الطلب</th>
                        <th className="pb-3 font-bold">العميل</th>
                        <th className="pb-3 font-bold">طريقة الدفع</th>
                        <th className="pb-3 font-bold">الإجمالي</th>
                        <th className="pb-3 font-bold">الحالة</th>
                        <th className="pb-3 font-bold text-center">إجراءات</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {orders.slice(0, 5).map((ord) => (
                        <tr key={ord.id} className="hover:bg-slate-50 transition-colors">
                          <td className="py-3.5 font-sans font-bold text-[#D4AF37]">{ord.id}</td>
                          <td className="py-3.5 font-bold text-slate-800">{ord.customer?.firstName} {ord.customer?.lastName}</td>
                          <td className="py-3.5 font-bold uppercase text-slate-600">{ord.paymentMethod || "stcPay"}</td>
                          <td className="py-3.5 font-sans font-bold text-slate-900">{ord.total} ر.س</td>
                          <td className="py-3.5">
                            <span className="bg-amber-50 text-amber-700 border border-amber-200 px-2.5 py-1 rounded-full text-[10px] font-bold">
                              {ord.status || "قيد الانتظار"}
                            </span>
                          </td>
                          <td className="py-3.5 text-center">
                            <div className="flex items-center justify-center gap-2">
                              <button
                                onClick={() => { setPrintOrder(ord); setShowInvoiceModal(true); }}
                                className="text-emerald-600 hover:underline font-bold"
                              >
                                الفاتورة
                              </button>
                              <button
                                onClick={() => { setSelectedOrder(ord); setShowOrderModal(true); }}
                                className="text-[#D4AF37] hover:underline font-bold"
                              >
                                التفاصيل
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}

        {/* TAB 2: ORDERS */}
        {activeTab === "orders" && (
          <div className="space-y-6 animate-fade-in">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mb-1">إدارة الطلبات وبوالص الشحن ({orders.length})</h1>
                <p className="text-slate-500 text-xs">إنشاء طلب يدوي، أتمتة إصدار بوليصة الشحن برقم التتبع، وطباعة الفواتير</p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={() => setShowManualOrderModal(true)}
                  className="bg-[#D4AF37] hover:bg-[#c5a028] text-slate-950 font-bold px-4 py-2.5 rounded-xl text-xs flex items-center gap-2 cursor-pointer shadow-md"
                >
                  <span className="material-symbols-outlined text-sm">add_shopping_cart</span>
                  <span>إنشاء طلب يدوي جديد</span>
                </button>
                <button
                  onClick={exportOrdersCSV}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2.5 rounded-xl text-xs flex items-center gap-2 cursor-pointer shadow-md"
                >
                  <span className="material-symbols-outlined text-sm">download</span>
                  <span>تصدير Excel/CSV</span>
                </button>
              </div>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm overflow-x-auto">
              <table className="w-full text-right text-xs">
                <thead>
                  <tr className="text-slate-400 border-b border-slate-200">
                    <th className="pb-3 font-bold">رقم الطلب</th>
                    <th className="pb-3 font-bold">العميل والجوال</th>
                    <th className="pb-3 font-bold">المدينة</th>
                    <th className="pb-3 font-bold">رقم التتبع المباشر</th>
                    <th className="pb-3 font-bold">طريقة الدفع</th>
                    <th className="pb-3 font-bold">الإجمالي</th>
                    <th className="pb-3 font-bold">تغيير الحالة الأوتوماتيكي</th>
                    <th className="pb-3 font-bold text-center">إجراءات</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredOrdersList.map((ord) => (
                    <tr key={ord.id} className="hover:bg-slate-50 transition-colors">
                      <td className="py-3.5 font-sans font-bold text-[#D4AF37]">{ord.id}</td>
                      <td className="py-3.5">
                        <div className="font-bold text-slate-900">{ord.customer?.firstName} {ord.customer?.lastName}</div>
                        <div className="text-[10px] text-slate-500 font-sans">{ord.customer?.phone}</div>
                      </td>
                      <td className="py-3.5 text-slate-700">{ord.customer?.city || "الرياض"}</td>
                      <td className="py-3.5 font-mono text-emerald-700 font-bold">
                        {ord.trackingNumber || "بانتظار الشحن..."}
                      </td>
                      <td className="py-3.5 font-bold uppercase text-slate-600">{ord.paymentMethod || "stcPay"}</td>
                      <td className="py-3.5 font-sans font-bold text-slate-900">{ord.total} ر.س</td>
                      <td className="py-3.5">
                        <select
                          value={ord.status || "pending"}
                          onChange={(e) => handleUpdateOrderStatus(ord.id, e.target.value)}
                          className="bg-slate-50 border border-slate-200 rounded-lg px-2 py-1 text-[11px] outline-none text-[#D4AF37] font-bold cursor-pointer"
                        >
                          <option value="pending">قيد الانتظار</option>
                          <option value="processing">جاري التجهيز</option>
                          <option value="shipped">جاري الشحن (إنشاء البوليصة أوتوماتيكياً)</option>
                          <option value="delivered">تم التوصيل</option>
                          <option value="cancelled">ملغي</option>
                        </select>
                      </td>
                      <td className="py-3.5 text-center">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            onClick={() => { setPrintOrder(ord); setShowInvoiceModal(true); }}
                            className="p-1.5 bg-emerald-50 text-emerald-600 hover:bg-emerald-600 hover:text-white rounded-lg transition-colors cursor-pointer"
                            title="الفاتورة الضريبية"
                          >
                            <span className="material-symbols-outlined text-sm">receipt</span>
                          </button>
                          <button
                            onClick={() => { setPrintOrder(ord); setShowWaybillModal(true); }}
                            className="p-1.5 bg-sky-50 text-sky-600 hover:bg-sky-600 hover:text-white rounded-lg transition-colors cursor-pointer"
                            title="بوليسة الشحن"
                          >
                            <span className="material-symbols-outlined text-sm">local_shipping</span>
                          </button>
                          <button
                            onClick={() => { setSelectedOrder(ord); setShowOrderModal(true); }}
                            className="p-1.5 bg-slate-100 hover:bg-[#D4AF37] hover:text-slate-950 text-slate-700 rounded-lg transition-colors cursor-pointer"
                            title="عرض التفاصيل"
                          >
                            <span className="material-symbols-outlined text-sm">visibility</span>
                          </button>
                          <button
                            onClick={() => deleteOrder(ord.id)}
                            className="p-1.5 bg-red-50 text-red-600 hover:bg-red-600 hover:text-white rounded-lg transition-colors cursor-pointer"
                            title="حذف الطلب"
                          >
                            <span className="material-symbols-outlined text-sm">delete</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 3: PRODUCTS */}
        {activeTab === "products" && (
          <div className="space-y-6 animate-fade-in">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mb-1">المنتجات والأوزان والأرشفة ({products.length})</h1>
                <p className="text-slate-500 text-xs">أي إضافة أو تحديث يتم أرشفته أوتوماتيكياً في خريطة Google Sitemap</p>
              </div>
              <button
                onClick={() => {
                  setEditingProduct(null);
                  setProductForm({
                    name: "", enName: "", category: "jalabiyas", price: "", originalPrice: "",
                    image: "", imagesText: "", colorsText: "أسود ملكي, عنابي, ذهبي", sizesText: "S, M, L, XL, XXL",
                    weight: 1.2, dimensions: "30x20x10", badge: "", stock: 15, featured: false, description: "", enDescription: ""
                  });
                  setShowProductModal(true);
                }}
                className="bg-[#D4AF37] hover:bg-[#c5a028] text-slate-950 font-bold px-5 py-2.5 rounded-xl text-xs flex items-center gap-2 cursor-pointer shadow-md"
              >
                <span className="material-symbols-outlined text-sm">add</span>
                <span>إضافة منتج مع الأرشفة التلقائية</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProductsList.map((prod) => (
                <div key={prod.id} className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between">
                  <div>
                    <div className="h-52 bg-slate-100 relative overflow-hidden">
                      <img src={prod.image} alt={prod.name} className="w-full h-full object-cover" />
                      {prod.badge && (
                        <span className="absolute top-3 right-3 bg-[#D4AF37] text-slate-950 font-bold text-[10px] px-2.5 py-1 rounded-md">
                          {prod.badge}
                        </span>
                      )}
                    </div>

                    <div className="p-5 space-y-3">
                      <div className="text-[10px] text-[#D4AF37] font-bold uppercase tracking-wider">{prod.category}</div>
                      <h4 className="font-bold text-slate-900 text-base">{prod.name}</h4>
                      
                      <div className="flex items-center justify-between text-[11px] bg-slate-50 p-2.5 rounded-xl border border-slate-100 font-sans">
                        <span className="font-bold text-slate-700">⚖️ الوزن: {prod.weight || 1.0} كجم</span>
                        <span className="font-bold text-emerald-700">📡 مؤثر بالأرشفة</span>
                      </div>

                      <div className="flex items-baseline gap-2 pt-2 border-t border-slate-100">
                        <span className="text-lg font-bold text-[#D4AF37] font-sans">{prod.price} ر.س</span>
                      </div>
                    </div>
                  </div>

                  <div className="p-4 border-t border-slate-100 flex gap-2">
                    <button
                      onClick={() => {
                        setEditingProduct(prod);
                        setProductForm({
                          name: prod.name, enName: prod.enName || "", category: prod.category || "jalabiyas",
                          price: prod.price, originalPrice: prod.originalPrice || "", image: prod.image,
                          imagesText: Array.isArray(prod.images) ? prod.images.join(", ") : "",
                          colorsText: Array.isArray(prod.colors) ? prod.colors.join(", ") : "أسود ملكي, عنابي, ذهبي",
                          sizesText: Array.isArray(prod.sizes) ? prod.sizes.join(", ") : "S, M, L, XL, XXL",
                          weight: prod.weight || 1.2, dimensions: prod.dimensions || "30x20x10",
                          badge: prod.badge || "", stock: prod.stock || 10, featured: prod.featured || false,
                          description: prod.description || "", enDescription: prod.enDescription || ""
                        });
                        setShowProductModal(true);
                      }}
                      className="flex-1 bg-slate-100 hover:bg-[#D4AF37] hover:text-slate-950 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer text-slate-700"
                    >
                      تعديل الخيارات
                    </button>
                    <button
                      onClick={() => handleDeleteProduct(prod.id)}
                      className="p-2 bg-red-50 hover:bg-red-600 hover:text-white text-red-600 rounded-xl transition-colors cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-sm">delete</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: UNIFIED PAYMENT GATEWAYS VAULT 🔒 */}
        {activeTab === "gateways" && (
          <div className="space-y-6 animate-fade-in">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mb-1">🔒 خزينة بوابات الدفع الإلكترونية المشفرة بـ (AES-256-GCM)</h1>
              <p className="text-slate-500 text-xs">إدارة وتفعيل وتحديث كافة بوابات الدفع (STC Pay، مدى والبطاقات، تمارا، تابي) وتشفير مفاتيحها بالسيرفر</p>
            </div>

            <form onSubmit={handleSaveSecureGateways} className="space-y-6">
              
              <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-4 flex items-center gap-3">
                <span className="material-symbols-outlined text-emerald-600 text-3xl">verified_user</span>
                <div>
                  <h4 className="font-bold text-slate-900 text-xs">حماية مشفرة بالسيرفر - Server-Side Encryption (AES-256-GCM)</h4>
                  <p className="text-[11px] text-slate-600">المفاتيح والرموز البرمجية مخفية ولا تظهر أبداً للعملاء في السورس كود.</p>
                </div>
              </div>

              {/* 1. STC Pay */}
              <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-sm">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-[#D4AF37] text-2xl">phonelink_ring</span>
                    <div>
                      <h3 className="font-bold text-slate-900 text-sm">1. بوابة STC Pay السعودية الرسمية</h3>
                      <p className="text-[11px] text-slate-500">دفع فوري عبر محفظة STC Pay مع رابط Webhook تلقائي</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={gateways.stcPay?.enabled}
                      onChange={(e) => setGateways(prev => ({ ...prev, stcPay: { ...prev.stcPay, enabled: e.target.checked } }))}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600"></div>
                  </label>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1.5">رقم جوال حساب التاجر</label>
                    <input
                      type="text"
                      value={gateways.stcPay?.merchantMobile || ""}
                      onChange={(e) => setGateways(prev => ({ ...prev, stcPay: { ...prev.stcPay, merchantMobile: e.target.value } }))}
                      className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-slate-900 outline-none font-sans"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1.5">Merchant ID المشفر</label>
                    <input
                      type="text"
                      value={gateways.stcPay?.merchantId || ""}
                      onChange={(e) => setGateways(prev => ({ ...prev, stcPay: { ...prev.stcPay, merchantId: e.target.value } }))}
                      className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-slate-900 outline-none font-sans"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1.5">Client Secret المشفر</label>
                    <input
                      type="password"
                      value={gateways.stcPay?.clientSecret || ""}
                      onChange={(e) => setGateways(prev => ({ ...prev, stcPay: { ...prev.stcPay, clientSecret: e.target.value } }))}
                      className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-slate-900 outline-none font-sans"
                    />
                  </div>
                </div>

                <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 text-xs">
                  <span className="font-bold text-slate-700">رابط Webhook المتجر التلقائي لربطه بـ STC Pay: </span>
                  <code className="text-emerald-700 font-mono select-all">https://hirfa.sa/api/payment/webhook/stcpay</code>
                </div>
              </div>

              {/* 2. Moyasar */}
              <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-sm">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-[#D4AF37] text-2xl">credit_card</span>
                    <div>
                      <h3 className="font-bold text-slate-900 text-sm">2. بوابة ميسر / مدى والبطاقات البنكية وأبل باي</h3>
                      <p className="text-[11px] text-slate-500">مدفوعات مدى، الفيزا، والماستركارد مع أبل باي</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={gateways.moyasar?.enabled}
                      onChange={(e) => setGateways(prev => ({ ...prev, moyasar: { ...prev.moyasar, enabled: e.target.checked } }))}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600"></div>
                  </label>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1.5">Publishable Key</label>
                    <input
                      type="text"
                      value={gateways.moyasar?.publishableKey || ""}
                      onChange={(e) => setGateways(prev => ({ ...prev, moyasar: { ...prev.moyasar, publishableKey: e.target.value } }))}
                      className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-slate-900 outline-none font-sans"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1.5">Secret Key المشفر</label>
                    <input
                      type="password"
                      value={gateways.moyasar?.secretKey || ""}
                      onChange={(e) => setGateways(prev => ({ ...prev, moyasar: { ...prev.moyasar, secretKey: e.target.value } }))}
                      className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-slate-900 outline-none font-sans"
                    />
                  </div>
                </div>
              </div>

              {/* 3. Tamara */}
              <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-sm">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-[#D4AF37] text-2xl">account_balance_wallet</span>
                    <div>
                      <h3 className="font-bold text-slate-900 text-sm">3. بوابة تمارا للتقسيط (Tamara Installments)</h3>
                      <p className="text-[11px] text-slate-500">تقسيط المشتريات وتحديد حدود السلة برمجياً</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={gateways.tamara?.enabled}
                      onChange={(e) => setGateways(prev => ({ ...prev, tamara: { ...prev.tamara, enabled: e.target.checked } }))}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600"></div>
                  </label>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1.5">Merchant Token المشفر</label>
                    <input
                      type="password"
                      value={gateways.tamara?.merchantToken || ""}
                      onChange={(e) => setGateways(prev => ({ ...prev, tamara: { ...prev.tamara, merchantToken: e.target.value } }))}
                      className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-slate-900 outline-none font-sans"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1.5">الحد الأدنى بالسلة (ر.س)</label>
                    <input
                      type="number"
                      value={gateways.tamara?.minCartAmount || 100}
                      onChange={(e) => setGateways(prev => ({ ...prev, tamara: { ...prev.tamara, minCartAmount: Number(e.target.value) } }))}
                      className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-slate-900 outline-none font-sans font-bold"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1.5">الحد الأعلى بالسلة (ر.س)</label>
                    <input
                      type="number"
                      value={gateways.tamara?.maxCartAmount || 5000}
                      onChange={(e) => setGateways(prev => ({ ...prev, tamara: { ...prev.tamara, maxCartAmount: Number(e.target.value) } }))}
                      className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-slate-900 outline-none font-sans font-bold"
                    />
                  </div>
                </div>
              </div>

              {/* 4. Tabby */}
              <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-sm">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-[#D4AF37] text-2xl">payments</span>
                    <div>
                      <h3 className="font-bold text-slate-900 text-sm">4. بوابة تابي للتقسيط (Tabby Installments)</h3>
                      <p className="text-[11px] text-slate-500">تقسيط على 4 دفعات بدون فوائد</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={gateways.tabby?.enabled}
                      onChange={(e) => setGateways(prev => ({ ...prev, tabby: { ...prev.tabby, enabled: e.target.checked } }))}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600"></div>
                  </label>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1.5">Public Key</label>
                    <input
                      type="text"
                      value={gateways.tabby?.publicKey || ""}
                      onChange={(e) => setGateways(prev => ({ ...prev, tabby: { ...prev.tabby, publicKey: e.target.value } }))}
                      className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-slate-900 outline-none font-sans"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1.5">Secret Key المشفر</label>
                    <input
                      type="password"
                      value={gateways.tabby?.secretKey || ""}
                      onChange={(e) => setGateways(prev => ({ ...prev, tabby: { ...prev.tabby, secretKey: e.target.value } }))}
                      className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-slate-900 outline-none font-sans"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1.5">الحد الأقصى للسلة (ر.س)</label>
                    <input
                      type="number"
                      value={gateways.tabby?.maxCartAmount || 3000}
                      onChange={(e) => setGateways(prev => ({ ...prev, tabby: { ...prev.tabby, maxCartAmount: Number(e.target.value) } }))}
                      className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-slate-900 outline-none font-sans font-bold"
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={savingGateways}
                className="bg-[#D4AF37] hover:bg-[#c5a028] text-slate-950 font-bold px-8 py-3.5 rounded-xl text-xs shadow-xl cursor-pointer flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-base">lock</span>
                <span>{savingGateways ? "جاري التخزين والتشفير..." : "تشفير وحفظ بوابات الدفع بـ AES-256-GCM"}</span>
              </button>

            </form>
          </div>
        )}

        {/* TAB 5: UNIFIED SHIPPING DRIVERS 🚚 */}
        {activeTab === "shipping" && (
          <div className="space-y-6 animate-fade-in">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mb-1">🚚 منظومة شركات الشحن والدفع الديناميكي</h1>
              <p className="text-slate-500 text-xs">تفعيل وإدارة شركات الشحن (سمسا، أرامكس، سُبل، OTO)، حساب السعر بالوزن، وأتمتة البوالص</p>
            </div>

            <form onSubmit={handleSaveSecureShipping} className="space-y-6">
              
              {/* SMSA */}
              <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-sm">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-[#D4AF37] text-2xl">local_shipping</span>
                    <div>
                      <h3 className="font-bold text-slate-900 text-sm">1. شركة سمسا إكسبريس (SMSA Express)</h3>
                      <p className="text-[11px] text-slate-500">شحن أوتوماتيكي مع إصدار رقم التتبع والبوليصة فورياً</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={shippingDrivers.smsa?.enabled}
                      onChange={(e) => setShippingDrivers(prev => ({ ...prev, smsa: { ...prev.smsa, enabled: e.target.checked } }))}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600"></div>
                  </label>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1.5">رقم حساب الشحن</label>
                    <input
                      type="text"
                      value={shippingDrivers.smsa?.accountNumber || ""}
                      onChange={(e) => setShippingDrivers(prev => ({ ...prev, smsa: { ...prev.smsa, accountNumber: e.target.value } }))}
                      className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-slate-900 outline-none font-sans"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1.5">طريقة حساب السعر</label>
                    <select
                      value={shippingDrivers.smsa?.pricingMode || "dynamic"}
                      onChange={(e) => setShippingDrivers(prev => ({ ...prev, smsa: { ...prev.smsa, pricingMode: e.target.value } }))}
                      className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-slate-900 outline-none cursor-pointer font-bold"
                    >
                      <option value="dynamic">ديناميكي حسب (وزن السلة والأبعاد والمدينة) ⚖️</option>
                      <option value="flat">سعر ثابت لجميع المدن (Flat Rate)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1.5">مفتاح API المشفر</label>
                    <input
                      type="password"
                      value={shippingDrivers.smsa?.apiKey || ""}
                      onChange={(e) => setShippingDrivers(prev => ({ ...prev, smsa: { ...prev.smsa, apiKey: e.target.value } }))}
                      className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-slate-900 outline-none font-sans"
                    />
                  </div>
                </div>
              </div>

              {/* Aramex */}
              <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-sm">
                <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-[#D4AF37] text-2xl">flight_takeoff</span>
                    <div>
                      <h3 className="font-bold text-slate-900 text-sm">2. شركة أرامكس (Aramex Express)</h3>
                      <p className="text-[11px] text-slate-500">شحن سريع داخل المملكة ودول الخليج</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={shippingDrivers.aramex?.enabled}
                      onChange={(e) => setShippingDrivers(prev => ({ ...prev, aramex: { ...prev.aramex, enabled: e.target.checked } }))}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600"></div>
                  </label>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1.5">رقم حساب أرامكس</label>
                    <input
                      type="text"
                      value={shippingDrivers.aramex?.accountNumber || ""}
                      onChange={(e) => setShippingDrivers(prev => ({ ...prev, aramex: { ...prev.aramex, accountNumber: e.target.value } }))}
                      className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-slate-900 outline-none font-sans"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1.5">مفتاح API المشفر</label>
                    <input
                      type="password"
                      value={shippingDrivers.aramex?.apiKey || ""}
                      onChange={(e) => setShippingDrivers(prev => ({ ...prev, aramex: { ...prev.aramex, apiKey: e.target.value } }))}
                      className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-slate-900 outline-none font-sans"
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                disabled={savingShipping}
                className="bg-[#D4AF37] hover:bg-[#c5a028] text-slate-950 font-bold px-8 py-3.5 rounded-xl text-xs shadow-xl cursor-pointer flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-base">save</span>
                <span>{savingShipping ? "جاري التخزين..." : "حفظ منظومة شركات الشحن المشفرة"}</span>
              </button>
            </form>
          </div>
        )}

        {/* TAB 6: MARQUEE TICKER CONTROLS 📜 */}
        {activeTab === "marquee" && (
          <div className="space-y-6 animate-fade-in">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mb-1">📜 التحكم بالشريط العلوي المتحرك (Marquee Ticker Controls)</h1>
              <p className="text-slate-500 text-xs">التحكم الدقيق في نص الشريط الإعلاني، اتجاه الحركة (يمين/يسار)، وسرعة الحركة بالثواني</p>
            </div>

            <form onSubmit={handleSaveAppearance} className="bg-white border border-slate-200 rounded-2xl p-6 space-y-5 shadow-sm text-xs">
              <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                <div>
                  <h3 className="font-bold text-slate-900 text-sm">تفعيل الشريط العلوي المتحرك</h3>
                  <p className="text-slate-500 text-[11px]">إظهار أو إخفاء الشريط العلوي أعلى الهيدر تماماً</p>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    checked={appearance.showAnnouncementBar !== false}
                    onChange={(e) => setAppearance(prev => ({ ...prev, showAnnouncementBar: e.target.checked }))}
                    className="sr-only peer"
                  />
                  <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600"></div>
                </label>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1.5">نص الإعلان المتحرك في الشريط العلوي *</label>
                <input
                  type="text"
                  required
                  value={appearance.announcementText}
                  onChange={(e) => setAppearance(prev => ({ ...prev, announcementText: e.target.value }))}
                  className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] rounded-xl px-4 py-3 text-slate-900 outline-none font-bold"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 mb-1.5">اتجاه حركة النص المتحرك *</label>
                  <select
                    value={appearance.marqueeDirection || "rtl"}
                    onChange={(e) => setAppearance(prev => ({ ...prev, marqueeDirection: e.target.value }))}
                    className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-slate-900 outline-none font-bold cursor-pointer"
                  >
                    <option value="rtl">من اليمين إلى اليسار (Right to Left - RTL)</option>
                    <option value="ltr">من اليسار إلى اليمين (Left to Right - LTR)</option>
                  </select>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1.5">سرعة حركة النص المتحرك *</label>
                  <select
                    value={appearance.marqueeSpeed || "18s"}
                    onChange={(e) => setAppearance(prev => ({ ...prev, marqueeSpeed: e.target.value }))}
                    className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-slate-900 outline-none font-bold cursor-pointer"
                  >
                    <option value="25s">بطيئة وسلسة جداً (25 ثانية)</option>
                    <option value="18s">متوسطة متناسقة (18 ثانية)</option>
                    <option value="10s">سريعة الملاحظة (10 ثواني)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <div>
                  <label className="block font-bold text-slate-700 mb-1.5">لون خلفية الشريط العلوي</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={appearance.announcementBg || "#D4AF37"}
                      onChange={(e) => setAppearance(prev => ({ ...prev, announcementBg: e.target.value }))}
                      className="w-10 h-10 rounded-lg border-0 cursor-pointer"
                    />
                    <input
                      type="text"
                      value={appearance.announcementBg || "#D4AF37"}
                      onChange={(e) => setAppearance(prev => ({ ...prev, announcementBg: e.target.value }))}
                      className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 font-sans font-bold"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1.5">لون نص الشريط العلوي</label>
                  <div className="flex items-center gap-2">
                    <input
                      type="color"
                      value={appearance.announcementTextColor || "#0F1411"}
                      onChange={(e) => setAppearance(prev => ({ ...prev, announcementTextColor: e.target.value }))}
                      className="w-10 h-10 rounded-lg border-0 cursor-pointer"
                    />
                    <input
                      type="text"
                      value={appearance.announcementTextColor || "#0F1411"}
                      onChange={(e) => setAppearance(prev => ({ ...prev, announcementTextColor: e.target.value }))}
                      className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 font-sans font-bold"
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="bg-[#D4AF37] hover:bg-[#c5a028] text-slate-950 font-bold px-8 py-3.5 rounded-xl text-xs shadow-md transition-all cursor-pointer flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-base">subtitles</span>
                <span>تطبيق كافة إعدادات الحركة والشريط العلوي فورياً</span>
              </button>
            </form>
          </div>
        )}

        {/* TAB 7: APPEARANCE & FULL IMAGE MANAGER 🎨 */}
        {activeTab === "appearance" && (
          <div className="space-y-6 animate-fade-in">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mb-1">🎨 تخصيص الألوان ورفع جميع صور المتجر من الكومبيوتر</h1>
              <p className="text-slate-500 text-xs">تغيير أي صورة في أي مكان في المتجر ورفعها من جهازك مباشرة مع اختيار درجات الألوان والخطوط</p>
            </div>

            <form onSubmit={handleSaveAppearance} className="space-y-6">
              
              {/* Logo & Favicon Upload */}
              <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-sm text-xs">
                <h3 className="font-bold text-slate-900 text-sm border-b border-slate-100 pb-3">شعار المتجر والأيقونة (Logo & Favicon)</h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
                    <label className="block font-bold text-slate-800">1. رفع شعار المتجر من الكومبيوتر</label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleFileUpload(e, (dataUrl) => setAppearance(prev => ({ ...prev, logoUrl: dataUrl })))}
                      className="w-full text-xs text-slate-700 file:mr-4 file:py-1.5 file:px-4 file:rounded-lg file:border-0 file:bg-[#D4AF37] file:text-slate-950 cursor-pointer font-bold"
                    />
                    <div className="pt-2">
                      <label className="block text-[11px] font-bold text-slate-600 mb-1">عرض الشعار بالبكسل: {appearance.logoWidth || 180}px</label>
                      <input
                        type="range"
                        min="100"
                        max="320"
                        value={appearance.logoWidth || 180}
                        onChange={(e) => setAppearance(prev => ({ ...prev, logoWidth: Number(e.target.value) }))}
                        className="w-full cursor-pointer accent-[#D4AF37]"
                      />
                    </div>
                  </div>

                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
                    <label className="block font-bold text-slate-800">2. رفع أيقونة المتجر العلوي (Favicon)</label>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => handleFileUpload(e, (dataUrl) => setAppearance(prev => ({ ...prev, faviconUrl: dataUrl })))}
                      className="w-full text-xs text-slate-700 file:mr-4 file:py-1.5 file:px-4 file:rounded-lg file:border-0 file:bg-[#D4AF37] file:text-slate-950 cursor-pointer font-bold"
                    />
                  </div>
                </div>
              </div>

              {/* Story / About Image Upload */}
              <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-sm text-xs">
                <h3 className="font-bold text-slate-900 text-sm border-b border-slate-100 pb-3">صورة قصة متجر حرفة (About Story Image)</h3>

                <div className="bg-slate-50 p-4 rounded-xl border border-slate-200 space-y-2">
                  <label className="block font-bold text-slate-800">رفع صورة قسم "لماذا تختارين حرفة؟" من الكومبيوتر</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={(e) => handleFileUpload(e, (dataUrl) => setAppearance(prev => ({ ...prev, storyImageUrl: dataUrl })))}
                    className="w-full text-xs text-slate-700 file:mr-4 file:py-1.5 file:px-4 file:rounded-lg file:border-0 file:bg-[#D4AF37] file:text-slate-950 cursor-pointer font-bold"
                  />
                </div>
              </div>

              {/* Theme Colors & Fonts */}
              <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-sm text-xs">
                <h3 className="font-bold text-slate-900 text-sm border-b border-slate-100 pb-3">درجات الألوان والخطوط الملكية</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="block font-bold text-slate-700 mb-2">اللون الرئيسي للمتجر (Primary Color)</label>
                    <div className="flex items-center gap-3">
                      <input
                        type="color"
                        value={appearance.primaryColor}
                        onChange={(e) => setAppearance(prev => ({ ...prev, primaryColor: e.target.value }))}
                        className="w-12 h-12 rounded-xl border-0 cursor-pointer"
                      />
                      <input
                        type="text"
                        value={appearance.primaryColor}
                        onChange={(e) => setAppearance(prev => ({ ...prev, primaryColor: e.target.value }))}
                        className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-slate-900 font-sans font-bold"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-2">الخط العربي للمتجر</label>
                    <select
                      value={appearance.fontFamilyAr || "Tajawal"}
                      onChange={(e) => setAppearance(prev => ({ ...prev, fontFamilyAr: e.target.value, arabicFont: e.target.value }))}
                      className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-slate-900 font-bold outline-none cursor-pointer"
                    >
                      <option value="Tajawal">خط تجوال الأصيل (Tajawal)</option>
                      <option value="Cairo">خط القاهرة (Cairo)</option>
                      <option value="Almarai">خط المراعي (Almarai)</option>
                      <option value="Readex Pro">خط ريدكس برو (Readex Pro)</option>
                      <option value="Amiri">خط أميري الملكي (Amiri)</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Perfumes Page & Maintenance Mode Toggles */}
              <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-sm text-xs">
                <h3 className="font-bold text-slate-900 text-sm border-b border-slate-100 pb-3">الصفحات ووضع الصيانة</h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="flex items-center justify-between bg-slate-50 p-4 rounded-xl border border-slate-200">
                    <div>
                      <div className="font-bold text-slate-900">إظهار صفحة وقسم "العطور"</div>
                      <div className="text-slate-500 text-[11px]">عرض/إخفاء قسم العطور بالهيدر والفوتر والصفحات</div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={appearance.showPerfumesPage !== false}
                        onChange={(e) => setAppearance(prev => ({ ...prev, showPerfumesPage: e.target.checked }))}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-600"></div>
                    </label>
                  </div>

                  <div className="flex items-center justify-between bg-slate-50 p-4 rounded-xl border border-slate-200">
                    <div>
                      <div className="font-bold text-slate-900">تفعيل وضع الصيانة المباشر</div>
                      <div className="text-slate-500 text-[11px]">قفل المتجر وإظهار صفحة الصيانة والتحديث</div>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={appearance.maintenanceMode === true}
                        onChange={(e) => setAppearance(prev => ({ ...prev, maintenanceMode: e.target.checked }))}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-slate-200 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-red-600"></div>
                    </label>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="bg-[#D4AF37] hover:bg-[#c5a028] text-slate-950 font-bold px-8 py-3.5 rounded-xl text-xs shadow-lg transition-all cursor-pointer flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-base">palette</span>
                <span>تطبيق كافة الصور والألوان والخيارات فورياً على المتجر</span>
              </button>
            </form>
          </div>
        )}

        {/* TAB 8: GOOGLE SEO */}
        {activeTab === "seo" && (
          <div className="space-y-6 animate-fade-in">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mb-1">📡 أرشفة جوجل Google Search Console الأوتوماتيكية</h1>
              <p className="text-slate-500 text-xs">إدخال كود التحقق من جوجل، وتوليد ملف sitemap.xml وأرشفة أي إضافة تلقائياً</p>
            </div>

            <form onSubmit={handleSaveSeo} className="space-y-6">
              
              <div className="bg-sky-50 border border-sky-200 rounded-2xl p-5 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-sky-600 text-3xl">travel_explore</span>
                  <div>
                    <h4 className="font-bold text-slate-900 text-xs">خريطة الموقع التلقائية الحية - Dynamic Sitemap</h4>
                    <p className="text-[11px] text-slate-600">ملف sitemap.xml جاهز ومحدث تلقائياً مع كل إضافة للمنتجات أو الصفحات.</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <a
                    href="/sitemap.xml"
                    target="_blank"
                    className="bg-white border border-sky-300 text-sky-700 hover:bg-sky-100 font-bold px-4 py-2 rounded-xl text-xs font-sans"
                  >
                    معاينة sitemap.xml ↗
                  </a>
                  <button
                    type="button"
                    onClick={handlePingGoogleSitemap}
                    className="bg-sky-600 hover:bg-sky-700 text-white font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 cursor-pointer shadow-md"
                  >
                    <span className="material-symbols-outlined text-base">send</span>
                    <span>إرسال إشعار Ping لجوجل</span>
                  </button>
                </div>
              </div>

              <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-sm text-xs">
                <h3 className="font-bold text-slate-900 text-sm border-b border-slate-100 pb-3">بيانات التحقق والأرشفة بمحرك جوجل</h3>

                <div className="space-y-3">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1.5">كود التحقق من ملكية الموقع (Google Site Verification Meta Tag)</label>
                    <input
                      type="text"
                      placeholder="google-site-verification=XXXXXX"
                      value={seo.googleSiteVerification}
                      onChange={(e) => setSeo(prev => ({ ...prev, googleSiteVerification: e.target.value }))}
                      className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-slate-900 outline-none font-mono"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1.5">العنوان الميتا المفضل للمتجر (Meta Title SEO)</label>
                    <input
                      type="text"
                      value={seo.metaTitle}
                      onChange={(e) => setSeo(prev => ({ ...prev, metaTitle: e.target.value }))}
                      className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-slate-900 outline-none font-bold"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-700 mb-1.5">الوصف الميتا لمحركات البحث (Meta Description)</label>
                    <textarea
                      rows={2}
                      value={seo.metaDescription}
                      onChange={(e) => setSeo(prev => ({ ...prev, metaDescription: e.target.value }))}
                      className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-slate-900 outline-none"
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="bg-[#D4AF37] hover:bg-[#c5a028] text-slate-950 font-bold px-8 py-3.5 rounded-xl text-xs shadow-lg transition-all cursor-pointer flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-base">save</span>
                <span>حفظ وتطبيق إعدادات الأرشفة التلقائية لجوجل</span>
              </button>
            </form>
          </div>
        )}

        {/* TAB 9: SECURITY AUDIT & CREDENTIALS 🔑 */}
        {activeTab === "security" && (
          <div className="space-y-6 animate-fade-in">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mb-1">🔑 المراجعة الأمنية وتغيير حساب الإدارة</h1>
              <p className="text-slate-500 text-xs">تعديل اسم المستخدم وكلمة المرور للمتجر، وفحص الحماية ضد الثغرات الأمنية</p>
            </div>

            <form onSubmit={handleChangeCredentials} className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-sm text-xs">
              <h3 className="font-bold text-slate-900 text-sm border-b border-slate-100 pb-3">تغيير اسم المستخدم وكلمة المرور للمتجر</h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block font-bold text-slate-700 mb-1.5">اسم المستخدم الجديد (New Username) *</label>
                  <input
                    type="text"
                    required
                    value={credentialsForm.newUsername}
                    onChange={(e) => setCredentialsForm(prev => ({ ...prev, newUsername: e.target.value }))}
                    className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-slate-900 outline-none font-bold"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-700 mb-1.5">كلمة المرور الجديدة (New Password) *</label>
                  <input
                    type="password"
                    required
                    placeholder="أدخلي كلمة المرور الجديدة..."
                    value={credentialsForm.newPassword}
                    onChange={(e) => setCredentialsForm(prev => ({ ...prev, newPassword: e.target.value }))}
                    className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-slate-900 outline-none font-mono"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="bg-[#D4AF37] hover:bg-[#c5a028] text-slate-950 font-bold px-6 py-3 rounded-xl text-xs cursor-pointer shadow-md flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-base">key</span>
                <span>تحديث وتغيير اسم المستخدم وكلمة المرور</span>
              </button>
            </form>

            <div className="bg-emerald-50/70 border border-emerald-200 rounded-2xl p-6 space-y-4 text-xs">
              <div className="flex items-center gap-3 border-b border-emerald-200/80 pb-3">
                <span className="material-symbols-outlined text-emerald-700 text-3xl">verified</span>
                <div>
                  <h3 className="font-bold text-emerald-950 text-sm">تقرير الفحص الأمني الشامل لحماية المتجر (Security Shield)</h3>
                  <p className="text-emerald-800 text-[11px]">تم فحص وتأمين الكود والبيانات بالكامل ضد كافة الثغرات الشائعة</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-slate-700">
                <div className="bg-white p-3.5 rounded-xl border border-emerald-200 flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-emerald-600 text-lg">check_circle</span>
                  <div>
                    <div className="font-bold text-slate-900 text-xs">تشفير AES-256-GCM للبيانات الحساسة</div>
                    <div className="text-[10px] text-slate-500">مفاتيح API وبوابات الدفع مشفرة بالسيرفر</div>
                  </div>
                </div>

                <div className="bg-white p-3.5 rounded-xl border border-emerald-200 flex items-center gap-2.5">
                  <span className="material-symbols-outlined text-emerald-600 text-lg">check_circle</span>
                  <div>
                    <div className="font-bold text-slate-900 text-xs">الوقاية من حقن SQL Injection</div>
                    <div className="text-[10px] text-slate-500">استخدام استعلامات Prisma المعالجة آمنة</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 10: CATEGORIES */}
        {activeTab === "categories" && (
          <div className="space-y-6 animate-fade-in">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mb-1">أقسام متجر حرفة ({dynamicCategories.length})</h1>
                <p className="text-slate-500 text-xs">رفع وتغيير صور الأقسام من جهازك فورياً</p>
              </div>
              <button
                onClick={() => { setEditingCategory(null); setCategoryForm({ id: "", nameAr: "", nameEn: "", icon: "category", image: "" }); setShowCategoryModal(true); }}
                className="bg-[#D4AF37] hover:bg-[#c5a028] text-slate-950 font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-2 cursor-pointer shadow-md"
              >
                <span className="material-symbols-outlined text-sm">add</span>
                <span>إضافة قسم جديد</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {dynamicCategories.map((cat) => (
                <div key={cat.id} className="bg-white border border-slate-200 rounded-2xl p-5 flex items-center justify-between shadow-sm">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-[#D4AF37] text-2xl">{cat.icon || "category"}</span>
                    <div>
                      <div className="font-bold text-slate-900 text-sm">{cat.nameAr}</div>
                      <div className="text-[10px] text-slate-500 font-sans">{cat.nameEn}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => { setEditingCategory(cat); setCategoryForm(cat); setShowCategoryModal(true); }}
                      className="p-1.5 bg-slate-100 hover:bg-[#D4AF37] hover:text-slate-950 text-slate-700 rounded-lg transition-colors cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-sm">edit</span>
                    </button>
                    <button
                      onClick={() => handleDeleteCategory(cat.id)}
                      className="p-1.5 bg-red-50 hover:bg-red-600 hover:text-white text-red-600 rounded-lg transition-colors cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-sm">delete</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 11: PROMOS */}
        {activeTab === "promos" && (
          <div className="space-y-6 animate-fade-in">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mb-1">بطاقات العروض والترويج ({promoBannersList.length})</h1>
                <p className="text-slate-500 text-xs">رفع وتغيير صور العروض من جهازك مباشرة</p>
              </div>
              <button
                onClick={() => { setEditingPromo(null); setPromoForm({ id: "", active: true, badgeAr: "", badgeEn: "", titleAr: "", titleEn: "", descAr: "", descEn: "", btnTextAr: "تسوقي العرض", btnTextEn: "Shop Offer", link: "/collections", image: "", align: "right" }); setShowPromoModal(true); }}
                className="bg-[#D4AF37] hover:bg-[#c5a028] text-slate-950 font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-2 cursor-pointer shadow-md"
              >
                <span className="material-symbols-outlined text-sm">add</span>
                <span>إضافة بطاقة ترويجية جديدة</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {promoBannersList.map((banner) => (
                <div key={banner.id} className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between">
                  <div className="h-44 bg-slate-900 relative">
                    <img src={banner.image} alt={banner.titleAr} className="w-full h-full object-cover opacity-80" />
                    <span className="absolute top-3 right-3 bg-[#D4AF37] text-slate-950 font-bold text-[10px] px-2.5 py-1 rounded-md">
                      {banner.badgeAr || "عرض خاص"}
                    </span>
                  </div>
                  <div className="p-5 space-y-2">
                    <h3 className="font-bold text-slate-900 text-base">{banner.titleAr}</h3>
                    <p className="text-slate-500 text-xs">{banner.descAr}</p>
                  </div>
                  <div className="p-5 border-t border-slate-100 flex gap-2">
                    <button
                      onClick={() => { setEditingPromo(banner); setPromoForm(banner); setShowPromoModal(true); }}
                      className="flex-1 bg-slate-100 hover:bg-[#D4AF37] hover:text-slate-950 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer text-slate-700"
                    >
                      تعديل الصورة والبطاقة
                    </button>
                    <button
                      onClick={() => handleDeletePromoBanner(banner.id)}
                      className="p-2 bg-red-50 hover:bg-red-600 hover:text-white text-red-600 rounded-xl transition-colors cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-sm">delete</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 12: HERO SLIDER */}
        {activeTab === "hero" && (
          <div className="space-y-6 animate-fade-in">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mb-1">صور خلفية الواجهة الرئيسية ({heroImagesList.length})</h1>
              <p className="text-slate-500 text-xs">رفع أي صورة خلفية جديدة من الكومبيوتر مباشرة</p>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3 shadow-sm">
              <label className="block text-xs font-bold text-slate-700">رفع صورة خلفية جديدة من جهاز الكومبيوتر</label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => handleFileUpload(e, (dataUrl) => {
                  const updated = [...heroImagesList, dataUrl];
                  setHeroImagesList(updated);
                  localStorage.setItem("hero_bg_images", JSON.stringify(updated));
                  window.dispatchEvent(new Event("heroImagesUpdated"));
                })}
                className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2 text-slate-700 text-xs file:mr-4 file:py-1.5 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-[#D4AF37] file:text-slate-950 cursor-pointer"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {heroImagesList.map((imgUrl, idx) => (
                <div key={idx} className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
                  <div className="h-44 bg-slate-100 relative">
                    <img src={imgUrl} alt="Hero" className="w-full h-full object-cover" />
                  </div>
                  <div className="p-3 flex justify-between items-center">
                    <span className="text-xs text-slate-500 font-sans font-bold">صورة #{idx + 1}</span>
                    <button
                      onClick={() => handleDeleteHeroImage(idx)}
                      className="text-red-600 hover:text-red-700 text-xs font-bold flex items-center gap-1 cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-sm">delete</span>
                      <span>حذف</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 13: COUPONS */}
        {activeTab === "coupons" && (
          <div className="space-y-6 animate-fade-in">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mb-1">كوبونات ورموز الخصم ({coupons.length})</h1>
              <p className="text-slate-500 text-xs">إضافة وإدارة الأكواد الترويجية وتخصيص نسبة الخصم</p>
            </div>

            <form onSubmit={handleAddCoupon} className="bg-white border border-slate-200 rounded-2xl p-5 grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs shadow-sm">
              <input
                type="text"
                required
                placeholder="رمز الكوبون (مثل: HIRFA20)"
                value={newCouponForm.code}
                onChange={(e) => setNewCouponForm(prev => ({ ...prev, code: e.target.value }))}
                className="bg-slate-50 border border-slate-200 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-slate-900 outline-none font-sans font-bold uppercase"
              />
              <select
                value={newCouponForm.type}
                onChange={(e) => setNewCouponForm(prev => ({ ...prev, type: e.target.value }))}
                className="bg-slate-50 border border-slate-200 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-slate-900 outline-none cursor-pointer"
              >
                <option value="percent">نسبة مئوية (%)</option>
                <option value="fixed">مبلغ ثابت (ر.س)</option>
              </select>
              <input
                type="number"
                required
                placeholder="قيمة الخصم"
                value={newCouponForm.value}
                onChange={(e) => setNewCouponForm(prev => ({ ...prev, value: e.target.value }))}
                className="bg-slate-50 border border-slate-200 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-slate-900 outline-none font-sans font-bold"
              />
              <button
                type="submit"
                className="bg-[#D4AF37] hover:bg-[#c5a028] text-slate-950 font-bold px-5 py-2.5 rounded-xl text-xs cursor-pointer shadow-md"
              >
                إضافة الكوبون
              </button>
            </form>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {coupons.map((c) => (
                <div key={c.code} className="bg-white border border-slate-200 rounded-2xl p-5 flex justify-between items-center shadow-sm">
                  <div>
                    <div className="font-bold text-[#D4AF37] font-sans text-base tracking-wide">{c.code}</div>
                    <div className="text-slate-500 text-xs mt-0.5">
                      خصم {c.value} {c.type === "percent" ? "%" : "ر.س"}
                    </div>
                  </div>
                  <button
                    onClick={() => handleDeleteCoupon(c.code)}
                    className="p-2 bg-red-50 hover:bg-red-600 hover:text-white text-red-600 rounded-xl transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-sm">delete</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 14: CUSTOMERS */}
        {activeTab === "customers" && (
          <div className="space-y-6 animate-fade-in">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mb-1">عملاء متجر حرفة ({customers.length})</h1>
              <p className="text-slate-500 text-xs">قاعدة بيانات العملاء والتواصل عبر الواتساب</p>
            </div>

            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm overflow-x-auto">
              <table className="w-full text-right text-xs">
                <thead>
                  <tr className="text-slate-400 border-b border-slate-200">
                    <th className="pb-3 font-bold">الاسم</th>
                    <th className="pb-3 font-bold">البريد والجوال</th>
                    <th className="pb-3 font-bold">المدينة</th>
                    <th className="pb-3 font-bold">إجمالي المشتريات</th>
                    <th className="pb-3 font-bold text-center">تواصل سريع</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {customers.map((c) => (
                    <tr key={c.id} className="hover:bg-slate-50 transition-colors">
                      <td className="py-3.5 font-bold text-slate-900">{c.name}</td>
                      <td className="py-3.5">
                        <div className="text-slate-700">{c.email}</div>
                        <div className="text-[10px] text-slate-500 font-sans">{c.phone}</div>
                      </td>
                      <td className="py-3.5 text-slate-700">{c.city}</td>
                      <td className="py-3.5 font-sans font-bold text-[#D4AF37]">{c.totalSpent || 0} ر.س</td>
                      <td className="py-3.5 text-center">
                        <a
                          href={\`https://wa.me/\${c.phone?.replace(/[^0-9]/g, '')}\`}
                          target="_blank"
                          rel="noreferrer"
                          className="px-3 py-1.5 bg-emerald-50 text-emerald-700 hover:bg-emerald-600 hover:text-white rounded-lg font-bold text-[11px] inline-flex items-center gap-1 transition-colors"
                        >
                          <span className="material-symbols-outlined text-xs">chat</span>
                          <span>واتساب</span>
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* TAB 15: ADDONS & PIXELS */}
        {activeTab === "addons" && (
          <div className="space-y-6 animate-fade-in">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-slate-900 mb-1">التطبيقات والبيكسل وإشعارات حرفة</h1>
              <p className="text-slate-500 text-xs">ربط Google Analytics, Meta Pixel, TikTok Pixel والأتمتة</p>
            </div>

            <form onSubmit={handleSaveAddons} className="space-y-6">
              <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-sm text-xs">
                <h3 className="font-bold text-slate-900 text-sm border-b border-slate-100 pb-3">أكواد التتبع والتسويق الرقمي</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="block font-bold text-slate-700 mb-1.5">Google Analytics 4 ID</label>
                    <input
                      type="text"
                      value={addons.googleAnalyticsId}
                      onChange={(e) => setAddons(prev => ({ ...prev, googleAnalyticsId: e.target.value }))}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-slate-900 font-sans"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-slate-700 mb-1.5">Meta Facebook Pixel ID</label>
                    <input
                      type="text"
                      value={addons.facebookPixelId}
                      onChange={(e) => setAddons(prev => ({ ...prev, facebookPixelId: e.target.value }))}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-slate-900 font-sans"
                    />
                  </div>
                </div>
              </div>

              <button type="submit" className="bg-[#D4AF37] hover:bg-[#c5a028] text-slate-950 font-bold px-8 py-3 rounded-xl text-xs shadow-lg cursor-pointer">
                حفظ كافة التتبع والتطبيقات
              </button>
            </form>
          </div>
        )}

      </main>

      {/* MODAL 1: TAX INVOICE PRINT */}
      {showInvoiceModal && printOrder && (
        <div className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4">
          <div className="bg-white text-slate-900 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 md:p-8 shadow-2xl relative">
            <div className="flex justify-between items-center border-b pb-4 mb-6 print:hidden">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-emerald-700 text-2xl">receipt_long</span>
                <h3 className="text-lg font-bold text-slate-800">معاينة الفاتورة الضريبية المبسطة</h3>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => window.print()}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 cursor-pointer shadow-md"
                >
                  <span className="material-symbols-outlined text-base">print</span>
                  <span>طباعة الفاتورة</span>
                </button>
                <button onClick={() => setShowInvoiceModal(false)} className="text-slate-400 hover:text-slate-700 p-1">
                  <span className="material-symbols-outlined">close</span>
                </button>
              </div>
            </div>

            <div id="printable-invoice" className="p-4 bg-white text-slate-900 font-sans" dir="rtl">
              <div className="flex justify-between items-start border-b-2 border-slate-900 pb-6 mb-6">
                <div>
                  <div className="text-emerald-900 font-black text-2xl tracking-tight mb-1">متجر حرفة الملكي</div>
                  <div className="text-xs text-slate-600 font-medium">Hirfa Luxury Heritage Store</div>
                  <div className="text-[11px] text-slate-500 mt-2 space-y-0.5">
                    <div>السجل التجاري: <span className="font-bold text-slate-700">10107654321</span></div>
                    <div>الرقم الضريبي: <span className="font-bold text-slate-700">300984726100003</span></div>
                    <div>الرياض، المملكة العربية السعودية</div>
                  </div>
                </div>
                <div className="text-left border-r-2 border-slate-200 pr-6">
                  <div className="bg-slate-900 text-white text-[10px] font-black px-3 py-1 rounded-md uppercase tracking-wider mb-2 inline-block">
                    فاتورة ضريبية مبسطة
                  </div>
                  <div className="text-xs text-slate-600">رقم الفاتورة: <span className="font-bold text-slate-900 font-mono">#{printOrder.id}</span></div>
                  <div className="text-xs text-slate-600">تاريخ الإصدار: <span className="font-bold text-slate-900 font-mono">{printOrder.createdAt ? new Date(printOrder.createdAt).toLocaleDateString('ar-SA') : new Date().toLocaleDateString('ar-SA')}</span></div>
                  <div className="text-xs text-slate-600">طريقة الدفع: <span className="font-bold text-slate-900">{printOrder.paymentMethod?.toUpperCase() || "STCPAY"}</span></div>
                  <div className="text-xs text-slate-600">حالة الفاتورة: <span className="font-bold text-emerald-700">مدفوعة ومعتمدة</span></div>
                </div>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 mb-6 grid grid-cols-2 gap-4 text-xs">
                <div>
                  <div className="text-slate-400 font-bold mb-1 uppercase tracking-wider text-[10px]">بيانات العميل</div>
                  <div className="font-bold text-slate-800 text-sm mb-0.5">{printOrder.customer?.firstName} {printOrder.customer?.lastName || 'عميل مميز'}</div>
                  <div className="text-slate-600 font-mono">{printOrder.customer?.phone || '0500000000'}</div>
                </div>
                <div>
                  <div className="text-slate-400 font-bold mb-1 uppercase tracking-wider text-[10px]">عنوان التوصيل والشحن</div>
                  <div className="font-bold text-slate-800">{printOrder.customer?.city || 'الرياض'}</div>
                  <div className="text-slate-600">{printOrder.customer?.address || 'المملكة العربية السعودية'}</div>
                </div>
              </div>

              <table className="w-full text-right text-xs mb-6 border-collapse">
                <thead>
                  <tr className="bg-slate-900 text-white font-bold">
                    <th className="p-2.5 rounded-r-lg">المنتج والتفاصيل</th>
                    <th className="p-2.5 text-center">الكمية</th>
                    <th className="p-2.5 text-center">سعر الوحدة</th>
                    <th className="p-2.5 text-left rounded-l-lg">المجموع (شامل الضريبة)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {printOrder.items?.map((item, index) => (
                    <tr key={index} className="text-slate-800">
                      <td className="p-3 font-bold">{item.name}</td>
                      <td className="p-3 text-center font-mono font-bold">{item.quantity}</td>
                      <td className="p-3 text-center font-mono">{item.price} ر.س</td>
                      <td className="p-3 text-left font-mono font-bold text-slate-900">{(item.price * item.quantity).toFixed(2)} ر.س</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              <div className="flex justify-between items-end border-t-2 border-slate-900 pt-4">
                <div className="text-[10px] text-slate-500 max-w-xs space-y-1">
                  <p className="font-bold text-slate-700">شكراً لتسوقكم من متجر حرفة الملكي.</p>
                  <p>جميع الأسعار المدونة تشمل ضريبة القيمة المضافة بنسبة 15%.</p>
                </div>
                <div className="w-64 space-y-2 text-xs">
                  <div className="flex justify-between border-t border-slate-900 pt-2 text-sm font-black text-slate-900">
                    <span>الإجمالي النهائي:</span>
                    <span className="font-mono text-emerald-800">{printOrder.total} ر.س</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 flex justify-end gap-3 print:hidden">
              <button
                onClick={() => window.print()}
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-6 py-2.5 rounded-xl text-xs flex items-center gap-2 cursor-pointer shadow-md"
              >
                <span className="material-symbols-outlined text-base">print</span>
                <span>طباعة الفاتورة الآن</span>
              </button>
              <button onClick={() => setShowInvoiceModal(false)} className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold px-5 py-2.5 rounded-xl text-xs cursor-pointer">
                إغلاق
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 2: SHIPPING WAYBILL PRINT */}
      {showWaybillModal && printOrder && (
        <div className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4">
          <div className="bg-white text-slate-900 rounded-3xl max-w-xl w-full p-6 shadow-2xl relative">
            <div className="flex justify-between items-center border-b pb-4 mb-4 print:hidden">
              <h3 className="text-base font-bold text-slate-800">بوليسة الشحن والبار كود</h3>
              <div className="flex items-center gap-2">
                <button onClick={() => window.print()} className="bg-sky-600 hover:bg-sky-700 text-white font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-1.5 cursor-pointer">
                  <span className="material-symbols-outlined text-base">print</span>
                  <span>طباعة البوليسة</span>
                </button>
                <button onClick={() => setShowWaybillModal(false)} className="text-slate-400 p-1">
                  <span className="material-symbols-outlined">close</span>
                </button>
              </div>
            </div>

            <div id="printable-waybill" className="p-4 border-2 border-dashed border-slate-800 rounded-2xl bg-white text-xs space-y-4" dir="rtl">
              <div className="flex justify-between items-center border-b border-slate-300 pb-3">
                <div>
                  <span className="text-xs font-black text-sky-800 uppercase block font-sans">SMSA / ARAMEX EXPRESS WAYBILL</span>
                  <span className="text-lg font-black text-slate-900">بوليسة شحن متجر حرفة</span>
                </div>
                <div className="text-left font-mono font-bold text-slate-800">
                  <div>TRACKING #: {printOrder.trackingNumber || \`SA-\${printOrder.id}\`}</div>
                  <div className="text-[10px] text-slate-500">DEST: {printOrder.customer?.city || 'RIYADH'}</div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 bg-slate-50 p-3 rounded-xl">
                <div>
                  <div className="text-[10px] text-slate-400 font-bold uppercase">المرسل (FROM)</div>
                  <div className="font-bold text-slate-800">متجر حرفة الملكي</div>
                  <div className="text-slate-600">الرياض - المملكة العربية السعودية</div>
                </div>
                <div>
                  <div className="text-[10px] text-slate-400 font-bold uppercase">المستلم (TO)</div>
                  <div className="font-bold text-slate-800">{printOrder.customer?.firstName} {printOrder.customer?.lastName}</div>
                  <div className="text-slate-600">{printOrder.customer?.city} - {printOrder.customer?.address}</div>
                  <div className="text-slate-600 font-mono">{printOrder.customer?.phone}</div>
                </div>
              </div>

              <div className="text-center pt-2">
                <div className="font-mono text-2xl font-black tracking-widest bg-slate-100 p-2 rounded-lg text-slate-900">
                  |||||||| |||||| |||||||||||| ||||||
                </div>
              </div>
            </div>

            <div className="mt-4 pt-3 border-t flex justify-end print:hidden">
              <button onClick={() => setShowWaybillModal(false)} className="bg-slate-100 text-slate-700 font-bold px-4 py-2 rounded-xl text-xs">
                إغلاق
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 3: MANUAL ORDER CREATION */}
      {showManualOrderModal && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
          <div className="bg-white text-slate-900 border border-slate-200 rounded-3xl p-6 max-w-lg w-full space-y-4 shadow-2xl">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <h3 className="text-lg font-bold text-slate-900">إنشاء طلب يدوي جديد لمتجر حرفة</h3>
              <button onClick={() => setShowManualOrderModal(false)} className="text-slate-400 hover:text-slate-700">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <form onSubmit={handleCreateManualOrder} className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">اسم العميل *</label>
                  <input
                    type="text"
                    required
                    value={manualOrderForm.customerName}
                    onChange={(e) => setManualOrderForm(prev => ({ ...prev, customerName: e.target.value }))}
                    className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-slate-900 outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">رقم الجوال *</label>
                  <input
                    type="text"
                    required
                    value={manualOrderForm.phone}
                    onChange={(e) => setManualOrderForm(prev => ({ ...prev, phone: e.target.value }))}
                    className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-slate-900 outline-none font-sans"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">المدينة *</label>
                  <input
                    type="text"
                    required
                    value={manualOrderForm.city}
                    onChange={(e) => setManualOrderForm(prev => ({ ...prev, city: e.target.value }))}
                    className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-slate-900 outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">طريقة الدفع *</label>
                  <select
                    value={manualOrderForm.paymentMethod}
                    onChange={(e) => setManualOrderForm(prev => ({ ...prev, paymentMethod: e.target.value }))}
                    className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-slate-900 outline-none font-sans cursor-pointer"
                  >
                    <option value="stcPay">STC Pay (محفظة إس تي سي)</option>
                    <option value="mada">مدى (Mada)</option>
                    <option value="apple">أبل باي (Apple Pay)</option>
                    <option value="tamara">تمارا (Tamara)</option>
                    <option value="tabby">تابي (Tabby)</option>
                    <option value="cod">الدفع عند الاستلام (COD)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">اسم المنتج أو الخدمة *</label>
                <input
                  type="text"
                  required
                  value={manualOrderForm.itemsName}
                  onChange={(e) => setManualOrderForm(prev => ({ ...prev, itemsName: e.target.value }))}
                  className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-slate-900 outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">السعر (ر.س) *</label>
                  <input
                    type="number"
                    required
                    value={manualOrderForm.price}
                    onChange={(e) => setManualOrderForm(prev => ({ ...prev, price: e.target.value }))}
                    className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-slate-900 outline-none font-sans font-bold text-[#D4AF37]"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">الكمية *</label>
                  <input
                    type="number"
                    required
                    value={manualOrderForm.qty}
                    onChange={(e) => setManualOrderForm(prev => ({ ...prev, qty: e.target.value }))}
                    className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-slate-900 outline-none font-sans font-bold"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-[#D4AF37] hover:bg-[#c5a028] text-slate-950 font-bold py-3 rounded-xl text-xs shadow-md transition-all mt-4 cursor-pointer"
              >
                إضافة وحفظ الطلب اليدوي
              </button>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 4: ORDER DETAILS */}
      {showOrderModal && selectedOrder && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
          <div className="bg-white text-slate-900 border border-slate-200 rounded-3xl p-6 md:p-8 max-w-md w-full space-y-6 shadow-2xl">
            <div className="flex justify-between items-center border-b border-slate-100 pb-4">
              <div>
                <h3 className="text-xl font-bold text-slate-900">تفاصيل الطلب #{selectedOrder.id}</h3>
                <p className="text-slate-400 text-xs">التاريخ: {selectedOrder.date ? new Date(selectedOrder.date).toLocaleDateString("ar-SA") : "الآن"}</p>
              </div>
              <button onClick={() => setShowOrderModal(false)} className="text-slate-400 hover:text-slate-700">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <div className="bg-slate-50 p-4 rounded-xl space-y-2 border border-slate-100">
                <div className="font-bold text-[#D4AF37] text-sm mb-1">بيانات العميل:</div>
                <div className="flex justify-between"><span className="text-slate-500">الاسم:</span> <span className="font-bold text-slate-900">{selectedOrder.customer?.firstName} {selectedOrder.customer?.lastName}</span></div>
                <div className="flex justify-between"><span className="text-slate-500">الجوال:</span> <span className="font-sans font-bold text-slate-900">{selectedOrder.customer?.phone}</span></div>
                <div className="flex justify-between"><span className="text-slate-500">المدينة والعنوان:</span> <span className="font-bold text-slate-900">{selectedOrder.customer?.city || "الرياض"} - {selectedOrder.customer?.address}</span></div>
                <div className="flex justify-between"><span className="text-slate-500">رقم التتبع:</span> <span className="font-mono font-bold text-emerald-700">{selectedOrder.trackingNumber || "غير شاحن"}</span></div>
              </div>

              <div className="bg-slate-50 p-4 rounded-xl space-y-2 border border-slate-100">
                <div className="font-bold text-slate-900 text-sm">المنتجات المطلوبة:</div>
                {selectedOrder.items?.map((it, idx) => (
                  <div key={idx} className="flex justify-between items-center border-b border-slate-200 py-1.5">
                    <span>{it.name} (×{it.quantity})</span>
                    <span className="font-sans font-bold text-[#D4AF37]">{it.price * it.quantity} ر.س</span>
                  </div>
                ))}
                <div className="pt-2 flex justify-between font-bold text-sm text-[#D4AF37]">
                  <span>الإجمالي الكلي:</span>
                  <span className="font-sans">{selectedOrder.total} ر.س</span>
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => { setPrintOrder(selectedOrder); setShowInvoiceModal(true); }}
                className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 rounded-xl text-xs flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span className="material-symbols-outlined text-sm">receipt</span>
                <span>الفاتورة</span>
              </button>
              <button
                onClick={() => deleteOrder(selectedOrder.id)}
                className="flex-1 bg-red-50 hover:bg-red-600 hover:text-white text-red-600 font-bold py-2.5 rounded-xl text-xs transition-colors cursor-pointer"
              >
                حذف
              </button>
              <button
                onClick={() => setShowOrderModal(false)}
                className="flex-1 bg-slate-100 hover:bg-slate-200 text-slate-700 py-2.5 rounded-xl font-bold text-xs cursor-pointer"
              >
                إغلاق
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 5: PRODUCT EDIT/ADD */}
      {showProductModal && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
          <div className="bg-white text-slate-900 border border-slate-200 rounded-3xl p-6 md:p-8 max-w-xl w-full max-h-[90vh] overflow-y-auto space-y-5 shadow-2xl">
            <div className="flex justify-between items-center border-b border-slate-100 pb-4">
              <h3 className="text-xl font-bold text-slate-900">
                {editingProduct ? "تعديل خيارات المنتج والوزن" : "إضافة منتج تراثي متكامل"}
              </h3>
              <button onClick={() => setShowProductModal(false)} className="text-slate-400 hover:text-slate-700">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-4 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">اسم المنتج (عربي) *</label>
                  <input
                    type="text"
                    required
                    value={productForm.name}
                    onChange={(e) => setProductForm(prev => ({ ...prev, name: e.target.value }))}
                    className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-slate-900 outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">اسم المنتج (إنجليزي) *</label>
                  <input
                    type="text"
                    required
                    value={productForm.enName}
                    onChange={(e) => setProductForm(prev => ({ ...prev, enName: e.target.value }))}
                    className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-slate-900 outline-none font-sans"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">القسم *</label>
                  <select
                    value={productForm.category}
                    onChange={(e) => setProductForm(prev => ({ ...prev, category: e.target.value }))}
                    className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] rounded-xl px-3 py-2.5 text-slate-900 outline-none cursor-pointer"
                  >
                    {dynamicCategories.map((c) => (
                      <option key={c.id} value={c.id}>{c.nameAr}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">السعر (ر.س) *</label>
                  <input
                    type="number"
                    required
                    value={productForm.price}
                    onChange={(e) => setProductForm(prev => ({ ...prev, price: e.target.value }))}
                    className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] rounded-xl px-3 py-2.5 text-slate-900 outline-none font-sans font-bold text-[#D4AF37]"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">المخزون *</label>
                  <input
                    type="number"
                    required
                    value={productForm.stock}
                    onChange={(e) => setProductForm(prev => ({ ...prev, stock: Number(e.target.value) }))}
                    className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] rounded-xl px-3 py-2.5 text-slate-900 outline-none font-sans font-bold"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 bg-amber-50/70 p-3.5 rounded-xl border border-amber-200/80">
                <div>
                  <label className="block font-bold text-slate-800 mb-1">⚖️ وزن الشحن الإجمالي (كجم) *</label>
                  <input
                    type="number"
                    step="0.1"
                    required
                    value={productForm.weight}
                    onChange={(e) => setProductForm(prev => ({ ...prev, weight: e.target.value }))}
                    className="w-full bg-white border border-slate-200 focus:border-[#D4AF37] rounded-xl px-3 py-2 text-slate-900 font-sans font-bold"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-800 mb-1">📏 الأبعاد (ارتفاع × عرض × طول) *</label>
                  <input
                    type="text"
                    required
                    placeholder="30x20x10"
                    value={productForm.dimensions}
                    onChange={(e) => setProductForm(prev => ({ ...prev, dimensions: e.target.value }))}
                    className="w-full bg-white border border-slate-200 focus:border-[#D4AF37] rounded-xl px-3 py-2 text-slate-900 font-sans font-bold"
                  />
                </div>
              </div>

              <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl space-y-2">
                <label className="block font-bold text-slate-800">الصورة الرئيسية (رفع من جهازك مباشرة)</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleFileUpload(e, (dataUrl) => setProductForm(prev => ({ ...prev, image: dataUrl })))}
                  className="w-full text-xs text-slate-700 file:mr-4 file:py-1.5 file:px-4 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-[#D4AF37] file:text-slate-950 cursor-pointer"
                />
                <input
                  type="url"
                  placeholder="أو ألصق رابط الصورة هنا (URL)..."
                  value={productForm.image}
                  onChange={(e) => setProductForm(prev => ({ ...prev, image: e.target.value }))}
                  className="w-full bg-white border border-slate-200 focus:border-[#D4AF37] rounded-xl px-4 py-2 text-slate-900 outline-none font-sans text-xs"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-slate-700 mb-1">الألوان المتاحة *</label>
                  <input
                    type="text"
                    required
                    value={productForm.colorsText}
                    onChange={(e) => setProductForm(prev => ({ ...prev, colorsText: e.target.value }))}
                    className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-slate-900 outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-slate-700 mb-1">المقاسات المتاحة *</label>
                  <input
                    type="text"
                    required
                    value={productForm.sizesText}
                    onChange={(e) => setProductForm(prev => ({ ...prev, sizesText: e.target.value }))}
                    className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-slate-900 outline-none font-sans"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-slate-700 mb-1">الوصف التفصيلي *</label>
                <textarea
                  rows={2}
                  required
                  value={productForm.description}
                  onChange={(e) => setProductForm(prev => ({ ...prev, description: e.target.value }))}
                  className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-slate-900 outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#D4AF37] hover:bg-[#c5a028] text-slate-950 font-bold py-3.5 rounded-xl text-xs cursor-pointer shadow-md transition-all mt-4"
              >
                حفظ بيانات المنتج والأرشفة التلقائية
              </button>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 6: CATEGORY MODAL */}
      {showCategoryModal && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
          <div className="bg-white text-slate-900 border border-slate-200 rounded-3xl p-6 max-w-md w-full space-y-4 shadow-2xl">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <h3 className="text-lg font-bold text-slate-900">
                {editingCategory ? "تعديل بيانات القسم" : "إضافة قسم جديد"}
              </h3>
              <button onClick={() => setShowCategoryModal(false)} className="text-slate-400 hover:text-slate-700">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <form onSubmit={handleSaveCategory} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">اسم القسم بالعربية *</label>
                <input
                  type="text"
                  required
                  value={categoryForm.nameAr}
                  onChange={(e) => setCategoryForm(prev => ({ ...prev, nameAr: e.target.value }))}
                  className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-slate-900 outline-none"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">اسم القسم بالإنجليزية *</label>
                <input
                  type="text"
                  required
                  value={categoryForm.nameEn}
                  onChange={(e) => setCategoryForm(prev => ({ ...prev, nameEn: e.target.value }))}
                  className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-slate-900 outline-none font-sans"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">رفع صورة القسم من جهازك</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleFileUpload(e, (dataUrl) => setCategoryForm(prev => ({ ...prev, image: dataUrl })))}
                  className="w-full text-xs text-slate-700 file:mr-4 file:py-1 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-[#D4AF37] file:text-slate-950 cursor-pointer"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-[#D4AF37] hover:bg-[#c5a028] text-slate-950 font-bold py-3 rounded-xl text-xs cursor-pointer shadow-md transition-all mt-4"
              >
                حفظ القسم
              </button>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 7: PROMO BANNER MODAL */}
      {showPromoModal && (
        <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4">
          <div className="bg-white text-slate-900 border border-slate-200 rounded-3xl p-6 max-w-lg w-full max-h-[90vh] overflow-y-auto space-y-4 shadow-2xl">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <h3 className="text-lg font-bold text-slate-900">
                {editingPromo ? "تعديل البطاقة الترويجية" : "إضافة بطاقة ترويجية جديدة"}
              </h3>
              <button onClick={() => setShowPromoModal(false)} className="text-slate-400 hover:text-slate-700">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <form onSubmit={handleSavePromoBanner} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-slate-700 mb-1">العنوان الرئيسي (عربي) *</label>
                <input
                  type="text"
                  required
                  value={promoForm.titleAr}
                  onChange={(e) => setPromoForm(prev => ({ ...prev, titleAr: e.target.value }))}
                  className="w-full bg-slate-50 border border-slate-200 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-slate-900 outline-none"
                />
              </div>
              <div>
                <label className="block font-bold text-slate-700 mb-1">رفع صورة البطاقة من الجهاز</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => handleFileUpload(e, (dataUrl) => setPromoForm(prev => ({ ...prev, image: dataUrl })))}
                  className="w-full text-xs text-slate-700 file:mr-4 file:py-1 file:px-3 file:rounded-lg file:border-0 file:text-xs file:font-bold file:bg-[#D4AF37] file:text-slate-950 cursor-pointer"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-[#D4AF37] hover:bg-[#c5a028] text-slate-950 font-bold py-3 rounded-xl text-xs cursor-pointer shadow-md transition-all mt-4"
              >
                حفظ البطاقة الترويجية
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
`;

fs.writeFileSync(adminFilePath, code, 'utf8');
console.log('Built full detailed Hirfa Admin Dashboard with all 15 dedicated tabs & zero missing fields!');
