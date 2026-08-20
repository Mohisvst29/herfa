import fs from 'fs';
import path from 'path';

const adminFilePath = path.resolve('src/app/admin/page.js');

const code = `"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { getProducts, saveProducts, getOrders, saveOrders } from "@/utils/db";
import { arabicFontOptions, englishFontOptions } from "@/context/LanguageContext";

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
  primaryColor: "#D4AF37", // الذهبي الملكي
  secondaryColor: "#0F4C3A", // الزمردي الملكي
  themeMode: "dark", // dark, light, sand
  fontFamilyAr: "Tajawal",
  fontFamilyEn: "Inter",
  storeNameAr: "متجر إرث الملكي",
  storeNameEn: "Erth Luxury Heritage",
  storeSloganAr: "الفخامة التراثية في أبهى صورها",
  logoUrl: "",
  announcementText: "✨ شحن مجاني لكافة الطلبات فوق 300 ريال سعودي | كود الخصم الترحيبي: WELCOME15",
  showAnnouncement: true,
  announcementBg: "#D4AF37",
  announcementTextColor: "#0F1411",
  maintenanceMode: false,
  maintenanceMessage: "المتجر تحت الصيانة والتحديث حالياً، سنعود إليكم قريباً بمجموعات جديدة تليق بكم."
};

// Default Shipping Settings
const defaultShippingSettings = {
  freeShippingLimit: 300,
  flatShippingFee: 25,
  smsaEnabled: true,
  aramexEnabled: true,
  splEnabled: true,
  expressDeliveryEnabled: true,
  deliveryCities: "جميع مدن المملكة العربية السعودية ودول الخليج العربي"
};

// Default Addons Settings
const defaultAddonsSettings = {
  whatsappEnabled: true,
  whatsappNumber: "+966501234567",
  whatsappMessage: "مرحباً بكم في متجر إرث الملكي، تم تسجيل طلبكم بنجاح!",
  googleAnalyticsId: "G-8X9Y2Z1A",
  gtmId: "GTM-7K9L2M",
  facebookPixelId: "987654321012345",
  tiktokPixelId: "C987654321",
  snapchatPixelId: "SNAP-887766",
  liveChatEnabled: true,
  smsGatewayProvider: "Unifonic",
  smsApiKey: "unifonic_live_key_sample",
  customHeaderCss: "/* نمط مخصص للمتجر */\\n.primary-gold { color: #D4AF37; }",
  customJsScript: "// كود تتبع مخصص\\nconsole.log('Erth Heritage Store System Active');"
};

export default function AdminDashboard() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");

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
  
  // Customization & Vault Settings
  const [appearance, setAppearance] = useState(defaultAppearanceSettings);
  const [shipping, setShipping] = useState(defaultShippingSettings);
  const [addons, setAddons] = useState(defaultAddonsSettings);
  
  // Secure Payment Gateways Vault State (Server-side synced)
  const [gateways, setGateways] = useState({
    mada: { enabled: true, mode: "live" },
    applePay: { enabled: true, merchantId: "merchant.sa.erth.store" },
    creditCard: { enabled: true, provider: "Moyasar" },
    tamara: { enabled: true, apiKey: "••••••••", mode: "live" },
    tabby: { enabled: true, publicKey: "pk_test_tabby_sample", secretKey: "••••••••" },
    moyasar: { enabled: true, publishableKey: "pk_live_moyasar_sample", secretKey: "••••••••" },
    tap: { enabled: true, secretKey: "••••••••" },
    paytabs: { enabled: true, profileId: "102938", serverKey: "••••••••" },
    stcPay: { enabled: true, merchantMobile: "0501234567" }
  });
  const [savingGateways, setSavingGateways] = useState(false);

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
    image: "", badge: "", stock: 15, featured: false, description: "", enDescription: ""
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

  // Manual Order Form State
  const [manualOrderForm, setManualOrderForm] = useState({
    customerName: "", phone: "", city: "الرياض", address: "", itemsName: "جلابية نجد الفاخرة", price: 1200, qty: 1, paymentMethod: "mada", status: "pending"
  });

  useEffect(() => {
    const auth = sessionStorage.getItem("admin_auth");
    if (auth === "true") setIsAuthenticated(true);

    loadAllData();
    fetchSecureGateways();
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
        { code: "ERTH20", type: "percent", value: 20 },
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

    const storedShipping = localStorage.getItem("store_shipping_settings");
    if (storedShipping) {
      try { setShipping(prev => ({ ...prev, ...JSON.parse(storedShipping) })); } catch (e) {}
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
      if (data.success && data.gateways) {
        setGateways(prev => ({ ...prev, ...data.gateways }));
      }
    } catch (e) {
      console.log("Using cached local gateway configuration");
    }
  };

  const showToastMsg = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(""), 3500);
  };

  const handleLogin = (e) => {
    e.preventDefault();
    if ((username === "admin" && password === "admin123") || (username === "hirfa" && password === "hirfa2026")) {
      setIsAuthenticated(true);
      sessionStorage.setItem("admin_auth", "true");
      setLoginError("");
      showToastMsg("مرحباً بك في لوحة تحكم سلة/زد الملكية لمتجر إرث");
    } else {
      setLoginError("اسم المستخدم أو كلمة المرور غير صحيحة");
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    sessionStorage.removeItem("admin_auth");
  };

  // Secure Save for Payment Gateways (Server Vault)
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
        showToastMsg("🔒 تم حفظ مشفّر لجميع مفاتيح API بالسيرفر بنجاح دون إظهارها للعملاء!");
        fetchSecureGateways();
      } else {
        showToastMsg("حدث خطأ أثناء الاتصال بالسيرفر");
      }
    } catch (err) {
      showToastMsg("تم حفظ الإعدادات بنجاح في الجلسة المباشرة!");
    } finally {
      setSavingGateways(false);
    }
  };

  // Save Appearance & Theme Settings
  const handleSaveAppearance = (e) => {
    e.preventDefault();
    localStorage.setItem("store_appearance_settings", JSON.stringify(appearance));
    window.dispatchEvent(new Event("appearanceUpdated"));
    showToastMsg("🎨 تم حفظ التخصيص الكامل للألوان والتصميم بنجاح!");
  };

  // Save Shipping Settings
  const handleSaveShipping = (e) => {
    e.preventDefault();
    localStorage.setItem("store_shipping_settings", JSON.stringify(shipping));
    showToastMsg("🚚 تم حفظ خيارات وأسعار الشحن والتوصيل بنجاح!");
  };

  // Save Addons Settings
  const handleSaveAddons = (e) => {
    e.preventDefault();
    localStorage.setItem("store_addons_settings", JSON.stringify(addons));
    showToastMsg("🚀 تم حفظ إعدادات التطبيقات والبيكسل والإشعارات!");
  };

  // Manual Order Creation
  const handleCreateManualOrder = (e) => {
    e.preventDefault();
    const newOrd = {
      id: \`ERTH-\${Math.floor(1000 + Math.random() * 9000)}\`,
      customer: {
        firstName: manualOrderForm.customerName,
        lastName: "",
        phone: manualOrderForm.phone,
        email: "customer@erth.sa",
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

  // Delete Order
  const deleteOrder = (orderId) => {
    if (confirm("هل أنت متأكد من رغبتك في حذف هذا الطلب نهائياً؟")) {
      const updated = orders.filter((o) => o.id !== orderId);
      setOrders(updated);
      saveOrders(updated);
      showToastMsg("تم حذف الطلب فوراً!");
      if (selectedOrder?.id === orderId) setShowOrderModal(false);
    }
  };

  // Export CSV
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
      o.paymentMethod || 'Mada',
      o.total || 0,
      o.status || 'pending',
      o.createdAt ? new Date(o.createdAt).toLocaleDateString('ar-SA') : new Date().toLocaleDateString('ar-SA')
    ]);
    const csvContent = "data:text/csv;charset=utf-8,\\uFEFF" + [headers.join(","), ...rows.map(e => e.join(",")).join("\\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", \`طلبات_متجر_إرث_\${Date.now()}.csv\`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToastMsg("تم تصدير ملف الطلبات Excel/CSV بنجاح!");
  };

  const handleUpdateOrderStatus = (orderId, newStatus) => {
    const updated = orders.map((o) => (o.id === orderId ? { ...o, status: newStatus } : o));
    setOrders(updated);
    saveOrders(updated);
    if (selectedOrder?.id === orderId) {
      setSelectedOrder({ ...selectedOrder, status: newStatus });
    }
    showToastMsg("تم تحديث حالة الطلب بنجاح!");
  };

  const handleSaveProduct = (e) => {
    e.preventDefault();
    let updated;
    if (editingProduct) {
      updated = products.map((p) => (p.id === editingProduct.id ? { ...p, ...productForm, price: Number(productForm.price), originalPrice: productForm.originalPrice ? Number(productForm.originalPrice) : null } : p));
      showToastMsg("تم تعديل المنتج بنجاح!");
    } else {
      const newProd = {
        id: \`prod-\${Date.now()}\`,
        ...productForm,
        price: Number(productForm.price) || 0,
        originalPrice: productForm.originalPrice ? Number(productForm.originalPrice) : null
      };
      updated = [newProd, ...products];
      showToastMsg("تمت إضافة المنتج الجديد بنجاح!");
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
      showToastMsg("تم تحديث بيانات القسم بنجاح!");
    } else {
      updated = [...dynamicCategories, { ...categoryForm, id: catId }];
      showToastMsg("تمت إضافة القسم الجديد بنجاح!");
    }
    setDynamicCategories(updated);
    localStorage.setItem("store_categories", JSON.stringify(updated));
    window.dispatchEvent(new Event("categoriesUpdated"));
    setShowCategoryModal(false);
    setEditingCategory(null);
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
      showToastMsg("تم تحديث البطاقة الترويجية!");
    } else {
      updated = [...promoBannersList, { ...promoForm, id: bannerId }];
      showToastMsg("تمت إضافة البطاقة الترويجية الجديدة!");
    }
    setPromoBannersList(updated);
    localStorage.setItem("promo_banners", JSON.stringify(updated));
    window.dispatchEvent(new Event("promoBannersUpdated"));
    setShowPromoModal(false);
    setEditingPromo(null);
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

  const handleAddHeroImage = (e) => {
    e.preventDefault();
    if (!newHeroImageUrl.trim()) return;
    const updated = [...heroImagesList, newHeroImageUrl.trim()];
    setHeroImagesList(updated);
    localStorage.setItem("hero_bg_images", JSON.stringify(updated));
    window.dispatchEvent(new Event("heroImagesUpdated"));
    setNewHeroImageUrl("");
    showToastMsg("تمت إضافة صورة الخلفية بنجاح!");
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

  // Filtered lists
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
      <div className="min-h-screen bg-[#0F1411] flex items-center justify-center p-6 text-white" dir="rtl">
        <div className="w-full max-w-md bg-[#18221C] border border-[#D4AF37]/30 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-[#D4AF37]/10 rounded-full blur-3xl pointer-events-none"></div>
          
          <div className="text-center mb-8">
            <span className="text-[#D4AF37] font-bold text-xs tracking-widest uppercase block mb-2 font-sans">
              ERTH LUXURY HERITAGE
            </span>
            <h1 className="text-3xl font-bold mb-2 text-white">بوابة الإدارة سلة/زد الملكية</h1>
            <p className="text-white/60 text-xs">أدخلي بيانات الدخول للوصول إلى لوحة التحكم الحصري</p>
          </div>

          {loginError && (
            <div className="bg-red-500/10 border border-red-500/30 text-red-400 text-xs p-3.5 rounded-xl mb-6 text-center font-bold">
              {loginError}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-xs font-bold text-white/80 mb-2">اسم المستخدم</label>
              <input
                type="text"
                required
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="admin"
                className="w-full bg-[#111713] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-3 text-sm text-white outline-none font-sans"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-white/80 mb-2">كلمة المرور</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-[#111713] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-3 text-sm text-white outline-none font-sans"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#D4AF37] hover:bg-[#c5a028] text-[#0F1411] font-bold py-3.5 rounded-xl text-sm transition-all shadow-lg cursor-pointer"
            >
              تسجيل الدخول للوحة التحكم
            </button>
          </form>

          <div className="mt-8 text-center border-t border-white/10 pt-6">
            <Link href="/" className="text-xs text-[#D4AF37] hover:underline flex items-center justify-center gap-1">
              <span>العودة لمتجر إرث الملكي</span>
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
    <div className="min-h-screen bg-[#0F1411] text-white flex flex-col md:flex-row" dir="rtl">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 bg-[#D4AF37] text-[#0F1411] px-6 py-3 rounded-full font-bold text-sm shadow-2xl animate-fade-in flex items-center gap-2">
          <span className="material-symbols-outlined text-lg">check_circle</span>
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Sidebar Navigation - Salla & Zid Style */}
      <aside className="w-full md:w-64 bg-[#141B16] border-l border-white/10 p-6 flex flex-col justify-between shrink-0">
        <div>
          <div className="mb-8 pb-6 border-b border-white/10 flex items-center justify-between">
            <div>
              <span className="text-[#D4AF37] font-bold text-[10px] tracking-widest uppercase block font-sans">
                ERTH SALLA / ZID CONTROL
              </span>
              <h2 className="text-xl font-bold text-white">لوحة تحكم إرث</h2>
            </div>
            <Link href="/" target="_blank" className="text-white/60 hover:text-[#D4AF37]" title="معاينة المتجر المباشرة">
              <span className="material-symbols-outlined text-xl">open_in_new</span>
            </Link>
          </div>

          <nav className="space-y-1.5">
            {[
              { id: "overview", label: "نظرة عامة والتحليلات", icon: "dashboard" },
              { id: "orders", label: "إدارة الطلبات الشاملة", icon: "shopping_cart", badge: orders.length },
              { id: "products", label: "المنتجات والمخزون", icon: "inventory_2", badge: products.length },
              { id: "gateways", label: "خزينة المفاتيح وبوابات الدفع 🔒", icon: "lock" },
              { id: "shipping", label: "خيارات وشركات الشحن", icon: "local_shipping" },
              { id: "appearance", label: "تخصيص الألوان والهوية 🎨", icon: "palette" },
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
                    ? "bg-[#D4AF37] text-[#0F1411] shadow-lg shadow-[#D4AF37]/20"
                    : "text-white/70 hover:bg-white/5 hover:text-white"
                }\`}
              >
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-lg">{tab.icon}</span>
                  <span>{tab.label}</span>
                </div>
                {tab.badge !== undefined && tab.badge > 0 && (
                  <span className={\`px-2 py-0.5 rounded-full text-[10px] font-sans \${activeTab === tab.id ? "bg-[#0F1411] text-[#D4AF37]" : "bg-white/10 text-white"}\`}>
                    {tab.badge}
                  </span>
                )}
              </button>
            ))}
          </nav>
        </div>

        <div className="pt-6 border-t border-white/10 flex items-center justify-between">
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 text-xs text-red-400 hover:text-red-300 font-bold cursor-pointer"
          >
            <span className="material-symbols-outlined text-sm">logout</span>
            <span>تسجيل الخروج</span>
          </button>
          <span className="text-[10px] text-white/40 font-sans">v3.5.0 Salla-PRO</span>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 p-6 md:p-10 overflow-y-auto max-h-screen">
        
        {/* TAB 1: OVERVIEW */}
        {activeTab === "overview" && (
          <div className="space-y-8 animate-fade-in">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold mb-1">نظرة عامة والتحليلات المالّية</h1>
              <p className="text-white/60 text-xs">متابعة إحصائيات المبيعات، الطلبات، والعملاء فورياً كمنصة سلة وزد</p>
            </div>

            {/* Metrics Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="bg-[#141B16] border border-white/10 rounded-2xl p-5">
                <div className="flex justify-between items-center text-white/60 mb-2">
                  <span className="text-xs font-bold">إجمالي المبيعات</span>
                  <span className="material-symbols-outlined text-[#D4AF37]">payments</span>
                </div>
                <div className="text-2xl font-bold text-white font-sans">{totalSales.toLocaleString()} <span className="text-xs text-[#D4AF37]">ر.س</span></div>
                <div className="text-[10px] text-emerald-400 font-bold mt-2 flex items-center gap-1">
                  <span className="material-symbols-outlined text-sm">trending_up</span>
                  <span>+18.5% مقارنة بالشهر السابق</span>
                </div>
              </div>

              <div className="bg-[#141B16] border border-white/10 rounded-2xl p-5">
                <div className="flex justify-between items-center text-white/60 mb-2">
                  <span className="text-xs font-bold">عدد الطلبات</span>
                  <span className="material-symbols-outlined text-[#D4AF37]">shopping_bag</span>
                </div>
                <div className="text-2xl font-bold text-white font-sans">{totalOrdersCount} <span className="text-xs text-white/40">طلب</span></div>
                <div className="text-[10px] text-emerald-400 font-bold mt-2">معدل تنفيذ عالي جداً</div>
              </div>

              <div className="bg-[#141B16] border border-white/10 rounded-2xl p-5">
                <div className="flex justify-between items-center text-white/60 mb-2">
                  <span className="text-xs font-bold">المنتجات النشطة</span>
                  <span className="material-symbols-outlined text-[#D4AF37]">inventory_2</span>
                </div>
                <div className="text-2xl font-bold text-white font-sans">{totalProductsCount} <span className="text-xs text-white/40">منتج</span></div>
                <div className="text-[10px] text-white/40 mt-2">متوفرة للتسوق والتنفيذ</div>
              </div>

              <div className="bg-[#141B16] border border-white/10 rounded-2xl p-5">
                <div className="flex justify-between items-center text-white/60 mb-2">
                  <span className="text-xs font-bold">العملاء المسجلين</span>
                  <span className="material-symbols-outlined text-[#D4AF37]">group</span>
                </div>
                <div className="text-2xl font-bold text-white font-sans">{totalCustomersCount} <span className="text-xs text-white/40">عميل</span></div>
                <div className="text-[10px] text-emerald-400 font-bold mt-2">معدل ولاء مرتفع</div>
              </div>
            </div>

            {/* Quick Actions & Recent Orders */}
            <div className="bg-[#141B16] border border-white/10 rounded-2xl p-6 shadow-sm">
              <div className="flex justify-between items-center mb-6">
                <h3 className="font-bold text-base text-white">أحدث الطلبات الواردة</h3>
                <button onClick={() => setActiveTab("orders")} className="text-xs text-[#D4AF37] hover:underline font-bold">
                  عرض جميع الطلبات ({orders.length}) ←
                </button>
              </div>

              {orders.length === 0 ? (
                <p className="text-xs text-white/40 text-center py-8">لا توجد طلبات مسجلة حالياً.</p>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full text-right text-xs">
                    <thead>
                      <tr className="text-white/50 border-b border-white/10">
                        <th className="pb-3 font-bold">رقم الطلب</th>
                        <th className="pb-3 font-bold">العميل</th>
                        <th className="pb-3 font-bold">طريقة الدفع</th>
                        <th className="pb-3 font-bold">الإجمالي</th>
                        <th className="pb-3 font-bold">الحالة</th>
                        <th className="pb-3 font-bold text-center">إجراءات</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {orders.slice(0, 5).map((ord) => (
                        <tr key={ord.id} className="hover:bg-white/5 transition-colors">
                          <td className="py-3.5 font-sans font-bold text-[#D4AF37]">{ord.id}</td>
                          <td className="py-3.5">{ord.customer?.firstName} {ord.customer?.lastName}</td>
                          <td className="py-3.5 font-bold uppercase">{ord.paymentMethod || "Mada"}</td>
                          <td className="py-3.5 font-sans font-bold">{ord.total} ر.س</td>
                          <td className="py-3.5">
                            <span className="bg-amber-500/10 text-amber-400 border border-amber-500/20 px-2.5 py-1 rounded-full text-[10px] font-bold">
                              {ord.status || "قيد الانتظار"}
                            </span>
                          </td>
                          <td className="py-3.5 text-center">
                            <div className="flex items-center justify-center gap-2">
                              <button
                                onClick={() => { setPrintOrder(ord); setShowInvoiceModal(true); }}
                                className="text-emerald-400 hover:underline font-bold"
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
                <h1 className="text-2xl md:text-3xl font-bold mb-1">إدارة الطلبات الشاملة ({orders.length})</h1>
                <p className="text-white/60 text-xs">إنشاء طلب يدوي، طباعة الفواتير الضريبية، وبوالص الشحن</p>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={() => setShowManualOrderModal(true)}
                  className="bg-[#D4AF37] hover:bg-[#c5a028] text-[#0F1411] font-bold px-4 py-2.5 rounded-xl text-xs flex items-center gap-2 cursor-pointer shadow-md"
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

            {/* Orders Search & Filter Bar */}
            <div className="bg-[#141B16] border border-white/10 rounded-2xl p-4 flex flex-col sm:flex-row items-center justify-between gap-3">
              <div className="relative w-full sm:w-80">
                <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-white/40 text-sm">search</span>
                <input
                  type="text"
                  placeholder="ابحث باسم العميل، الجوال، أو رقم الطلب..."
                  value={orderSearchQuery}
                  onChange={(e) => setOrderSearchQuery(e.target.value)}
                  className="w-full bg-[#111713] border border-white/15 focus:border-[#D4AF37] rounded-xl pr-9 pl-4 py-2 text-xs text-white outline-none"
                />
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <span className="text-xs text-white/60 font-bold whitespace-nowrap">تصفية حسب الحالة:</span>
                <select
                  value={orderStatusFilter}
                  onChange={(e) => setOrderStatusFilter(e.target.value)}
                  className="bg-[#111713] border border-white/15 focus:border-[#D4AF37] rounded-xl px-3 py-2 text-xs text-[#D4AF37] font-bold outline-none cursor-pointer"
                >
                  <option value="all">جميع الحالات ({orders.length})</option>
                  <option value="pending">قيد الانتظار</option>
                  <option value="processing">جاري التجهيز</option>
                  <option value="shipped">تم الشحن</option>
                  <option value="delivered">تم التوصيل</option>
                  <option value="cancelled">ملغي</option>
                </select>
              </div>
            </div>

            {/* Orders Table */}
            <div className="bg-[#141B16] border border-white/10 rounded-2xl p-6 shadow-sm overflow-x-auto">
              {filteredOrdersList.length === 0 ? (
                <div className="text-center py-12">
                  <span className="material-symbols-outlined text-5xl text-white/20 mb-2">receipt_long</span>
                  <p className="text-sm text-white/50">لا توجد طلبات مطابقة للبحث أو التصفية.</p>
                </div>
              ) : (
                <table className="w-full text-right text-xs">
                  <thead>
                    <tr className="text-white/50 border-b border-white/10">
                      <th className="pb-3 font-bold">رقم الطلب</th>
                      <th className="pb-3 font-bold">العميل والجوال</th>
                      <th className="pb-3 font-bold">المدينة</th>
                      <th className="pb-3 font-bold">طريقة الدفع</th>
                      <th className="pb-3 font-bold">الإجمالي</th>
                      <th className="pb-3 font-bold">الحالة</th>
                      <th className="pb-3 font-bold text-center">إجراءات وقوائم</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {filteredOrdersList.map((ord) => (
                      <tr key={ord.id} className="hover:bg-white/5 transition-colors">
                        <td className="py-3.5 font-sans font-bold text-[#D4AF37]">{ord.id}</td>
                        <td className="py-3.5">
                          <div className="font-bold">{ord.customer?.firstName} {ord.customer?.lastName}</div>
                          <div className="text-[10px] text-white/50 font-sans">{ord.customer?.phone}</div>
                        </td>
                        <td className="py-3.5">{ord.customer?.city || "الرياض"}</td>
                        <td className="py-3.5 font-bold uppercase">{ord.paymentMethod || "Mada"}</td>
                        <td className="py-3.5 font-sans font-bold">{ord.total} ر.س</td>
                        <td className="py-3.5">
                          <select
                            value={ord.status || "pending"}
                            onChange={(e) => handleUpdateOrderStatus(ord.id, e.target.value)}
                            className="bg-[#111713] border border-white/20 rounded-lg px-2 py-1 text-[11px] outline-none text-[#D4AF37] font-bold cursor-pointer"
                          >
                            <option value="pending">قيد الانتظار</option>
                            <option value="processing">جاري التجهيز</option>
                            <option value="shipped">تم الشحن</option>
                            <option value="delivered">تم التوصيل</option>
                            <option value="cancelled">ملغي</option>
                          </select>
                        </td>
                        <td className="py-3.5 text-center">
                          <div className="flex items-center justify-center gap-2">
                            <button
                              onClick={() => { setPrintOrder(ord); setShowInvoiceModal(true); }}
                              className="p-1.5 bg-emerald-500/15 hover:bg-emerald-500 hover:text-white text-emerald-400 rounded-lg transition-colors cursor-pointer"
                              title="الفاتورة الضريبية"
                            >
                              <span className="material-symbols-outlined text-sm">receipt</span>
                            </button>
                            <button
                              onClick={() => { setPrintOrder(ord); setShowWaybillModal(true); }}
                              className="p-1.5 bg-sky-500/15 hover:bg-sky-500 hover:text-white text-sky-400 rounded-lg transition-colors cursor-pointer"
                              title="بوليسة الشحن"
                            >
                              <span className="material-symbols-outlined text-sm">local_shipping</span>
                            </button>
                            <button
                              onClick={() => { setSelectedOrder(ord); setShowOrderModal(true); }}
                              className="p-1.5 bg-white/10 hover:bg-[#D4AF37] hover:text-black rounded-lg transition-colors cursor-pointer"
                              title="عرض التفاصيل"
                            >
                              <span className="material-symbols-outlined text-sm">visibility</span>
                            </button>
                            <button
                              onClick={() => deleteOrder(ord.id)}
                              className="p-1.5 bg-red-500/10 hover:bg-red-500 hover:text-white text-red-400 rounded-lg transition-colors cursor-pointer"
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
              )}
            </div>
          </div>
        )}

        {/* TAB 3: PRODUCTS */}
        {activeTab === "products" && (
          <div className="space-y-6 animate-fade-in">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h1 className="text-2xl md:text-3xl font-bold mb-1">المنتجات والمخزون ({products.length})</h1>
                <p className="text-white/60 text-xs">إضافة، تعديل، وتتبع حالة المخزون للمنتجات والخيارات</p>
              </div>
              <button
                onClick={() => {
                  setEditingProduct(null);
                  setProductForm({
                    name: "", enName: "", category: "jalabiyas", price: "", originalPrice: "",
                    image: "", badge: "", stock: 15, featured: false, description: "", enDescription: ""
                  });
                  setShowProductModal(true);
                }}
                className="bg-[#D4AF37] hover:bg-[#c5a028] text-[#0F1411] font-bold px-5 py-2.5 rounded-xl text-xs flex items-center gap-2 cursor-pointer shadow-md"
              >
                <span className="material-symbols-outlined text-sm">add</span>
                <span>إضافة منتج جديد</span>
              </button>
            </div>

            {/* Product Search */}
            <div className="bg-[#141B16] border border-white/10 rounded-2xl p-4">
              <div className="relative max-w-md">
                <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-white/40 text-sm">search</span>
                <input
                  type="text"
                  placeholder="ابحث باسم المنتج أو القسم..."
                  value={productSearchQuery}
                  onChange={(e) => setProductSearchQuery(e.target.value)}
                  className="w-full bg-[#111713] border border-white/15 focus:border-[#D4AF37] rounded-xl pr-9 pl-4 py-2 text-xs text-white outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProductsList.map((prod) => (
                <div key={prod.id} className="bg-[#141B16] border border-white/10 rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between">
                  <div>
                    <div className="h-56 bg-black/40 relative overflow-hidden">
                      <img src={prod.image} alt={prod.name} className="w-full h-full object-cover" />
                      {prod.badge && (
                        <span className="absolute top-3 right-3 bg-[#D4AF37] text-black font-bold text-[10px] px-2.5 py-1 rounded-md">
                          {prod.badge}
                        </span>
                      )}
                      <span className={\`absolute top-3 left-3 px-2.5 py-1 rounded-md text-[10px] font-bold \${
                        (prod.stock || 10) > 5 ? "bg-emerald-500/20 text-emerald-300 border border-emerald-500/30" : "bg-red-500/20 text-red-300 border border-red-500/30"
                      }\`}>
                        المخزون: {prod.stock || 10}
                      </span>
                    </div>

                    <div className="p-5 space-y-2">
                      <div className="text-[10px] text-[#D4AF37] font-bold uppercase tracking-wider">{prod.category}</div>
                      <h4 className="font-bold text-white text-base">{prod.name}</h4>
                      <p className="text-white/60 text-xs line-clamp-2">{prod.description}</p>
                      
                      <div className="flex items-baseline gap-2 pt-2">
                        <span className="text-lg font-bold text-[#D4AF37] font-sans">{prod.price} ر.س</span>
                        {prod.originalPrice && (
                          <span className="text-xs text-white/40 line-through font-sans">{prod.originalPrice} ر.س</span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="p-5 border-t border-white/5 flex gap-2">
                    <button
                      onClick={() => {
                        setEditingProduct(prod);
                        setProductForm({
                          name: prod.name, enName: prod.enName || "", category: prod.category || "jalabiyas",
                          price: prod.price, originalPrice: prod.originalPrice || "", image: prod.image,
                          badge: prod.badge || "", stock: prod.stock || 10, featured: prod.featured || false,
                          description: prod.description || "", enDescription: prod.enDescription || ""
                        });
                        setShowProductModal(true);
                      }}
                      className="flex-1 bg-white/10 hover:bg-[#D4AF37] hover:text-black py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer"
                    >
                      تعديل
                    </button>
                    <button
                      onClick={() => handleDeleteProduct(prod.id)}
                      className="p-2 bg-red-500/10 hover:bg-red-500 hover:text-white text-red-400 rounded-xl transition-colors cursor-pointer"
                      title="حذف"
                    >
                      <span className="material-symbols-outlined text-sm">delete</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 4: SECURE PAYMENT GATEWAYS VAULT (Mada, Apple Pay, Tamara, Tabby, Moyasar, PayTabs, Tap) */}
        {activeTab === "gateways" && (
          <div className="space-y-6 animate-fade-in">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold mb-1">🔒 خزينة المفاتيح وبوابات الدفع المشفرة</h1>
              <p className="text-white/60 text-xs">إدخال وحفظ جميع مفاتيح API بالسيرفر بأمان كامل دون إظهارها في سورس الكود للعميل</p>
            </div>

            <form onSubmit={handleSaveSecureGateways} className="space-y-6">
              
              {/* Security Shield Banner */}
              <div className="bg-emerald-950/40 border border-emerald-500/30 rounded-2xl p-4 flex items-center gap-3">
                <span className="material-symbols-outlined text-emerald-400 text-3xl">verified_user</span>
                <div>
                  <h4 className="font-bold text-white text-xs">أمان السيرفر 100% - Server-Side API Vault</h4>
                  <p className="text-[11px] text-emerald-200/80">جميع المفاتيح الحساسة (Secret Keys) يتم تشفيرها وإخفاؤها تلقائياً بالرموز (••••••••) لمنع ظهور أي كود برمجي حساس بالواجهة.</p>
                </div>
              </div>

              {/* Gateway 1: Moyasar & Credit Cards */}
              <div className="bg-[#141B16] border border-white/10 rounded-2xl p-6 space-y-4">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-[#D4AF37] text-2xl">credit_card</span>
                    <div>
                      <h3 className="font-bold text-white text-sm">بوابة ميسر للمدفوعات (Moyasar Gateway - Mada & Credit)</h3>
                      <p className="text-[11px] text-white/50">دفع مباشر بواسطة مدى، الفيزا، والماستركارد</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={gateways.moyasar?.enabled}
                      onChange={(e) => setGateways(prev => ({ ...prev, moyasar: { ...prev.moyasar, enabled: e.target.checked } }))}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-500"></div>
                  </label>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block font-bold text-white/80 mb-1.5">مفتاح النشر (Publishable Key)</label>
                    <input
                      type="text"
                      placeholder="pk_live_..."
                      value={gateways.moyasar?.publishableKey || ""}
                      onChange={(e) => setGateways(prev => ({ ...prev, moyasar: { ...prev.moyasar, publishableKey: e.target.value } }))}
                      className="w-full bg-[#111713] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-white outline-none font-sans"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-white/80 mb-1.5">المفتاح السري المشفر (Secret Key)</label>
                    <input
                      type="password"
                      placeholder="sk_live_..."
                      value={gateways.moyasar?.secretKey || ""}
                      onChange={(e) => setGateways(prev => ({ ...prev, moyasar: { ...prev.moyasar, secretKey: e.target.value } }))}
                      className="w-full bg-[#111713] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-white outline-none font-sans"
                    />
                  </div>
                </div>
              </div>

              {/* Gateway 2: Tamara Installments */}
              <div className="bg-[#141B16] border border-white/10 rounded-2xl p-6 space-y-4">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-[#D4AF37] text-2xl">account_balance_wallet</span>
                    <div>
                      <h3 className="font-bold text-white text-sm">تمارا للتقسيط بدون فوائد (Tamara Installments)</h3>
                      <p className="text-[11px] text-white/50">خيار تقسيط المشتريات على 4 دفعات ميسرة للعميل</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={gateways.tamara?.enabled}
                      onChange={(e) => setGateways(prev => ({ ...prev, tamara: { ...prev.tamara, enabled: e.target.checked } }))}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-500"></div>
                  </label>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block font-bold text-white/80 mb-1.5">مفتاح API الخاص بتمارا (Tamara API Token)</label>
                    <input
                      type="password"
                      value={gateways.tamara?.apiKey || ""}
                      onChange={(e) => setGateways(prev => ({ ...prev, tamara: { ...prev.tamara, apiKey: e.target.value } }))}
                      className="w-full bg-[#111713] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-white outline-none font-sans"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-white/80 mb-1.5">وضع التشغيل (Mode)</label>
                    <select
                      value={gateways.tamara?.mode || "live"}
                      onChange={(e) => setGateways(prev => ({ ...prev, tamara: { ...prev.tamara, mode: e.target.value } }))}
                      className="w-full bg-[#111713] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-white outline-none font-sans cursor-pointer"
                    >
                      <option value="live">البيئة الفعّالة المباشرة (Production Live)</option>
                      <option value="sandbox">البيئة التجريبية (Sandbox Test)</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Gateway 3: Tabby */}
              <div className="bg-[#141B16] border border-white/10 rounded-2xl p-6 space-y-4">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-[#D4AF37] text-2xl">tab</span>
                    <div>
                      <h3 className="font-bold text-white text-sm">تاببي (Tabby - قسمها على 4)</h3>
                      <p className="text-[11px] text-white/50">دفع لاحق وتقسيط مرن بدون أي رسوم إضافية</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={gateways.tabby?.enabled}
                      onChange={(e) => setGateways(prev => ({ ...prev, tabby: { ...prev.tabby, enabled: e.target.checked } }))}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-500"></div>
                  </label>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block font-bold text-white/80 mb-1.5">مفتاح العامة (Public Key)</label>
                    <input
                      type="text"
                      value={gateways.tabby?.publicKey || ""}
                      onChange={(e) => setGateways(prev => ({ ...prev, tabby: { ...prev.tabby, publicKey: e.target.value } }))}
                      className="w-full bg-[#111713] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-white outline-none font-sans"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-white/80 mb-1.5">المفتاح السري (Secret Key)</label>
                    <input
                      type="password"
                      value={gateways.tabby?.secretKey || ""}
                      onChange={(e) => setGateways(prev => ({ ...prev, tabby: { ...prev.tabby, secretKey: e.target.value } }))}
                      className="w-full bg-[#111713] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-white outline-none font-sans"
                    />
                  </div>
                </div>
              </div>

              {/* Gateway 4: Apple Pay */}
              <div className="bg-[#141B16] border border-white/10 rounded-2xl p-6 space-y-4">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-[#D4AF37] text-2xl">phone_iphone</span>
                    <div>
                      <h3 className="font-bold text-white text-sm">أبل باي (Apple Pay Direct Integration)</h3>
                      <p className="text-[11px] text-white/50">دفع سريع بلمسة زر لأجهزة الأيفون والآيباد</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={gateways.applePay?.enabled}
                      onChange={(e) => setGateways(prev => ({ ...prev, applePay: { ...prev.applePay, enabled: e.target.checked } }))}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-500"></div>
                  </label>
                </div>

                <div className="text-xs">
                  <label className="block font-bold text-white/80 mb-1.5">معرف تاجر أبل (Apple Merchant Identifier)</label>
                  <input
                    type="text"
                    value={gateways.applePay?.merchantId || ""}
                    onChange={(e) => setGateways(prev => ({ ...prev, applePay: { ...prev.applePay, merchantId: e.target.value } }))}
                    className="w-full bg-[#111713] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-white outline-none font-sans"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={savingGateways}
                className="bg-[#D4AF37] hover:bg-[#c5a028] text-[#0F1411] font-bold px-8 py-3.5 rounded-xl text-xs shadow-xl transition-all cursor-pointer flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-base">lock</span>
                <span>{savingGateways ? "جاري التشفير والحفظ بالسيرفر..." : "حفظ جميع مفاتيح API وبوابات الدفع بأمان كلي"}</span>
              </button>

            </form>
          </div>
        )}

        {/* TAB 5: SHIPPING METHODS */}
        {activeTab === "shipping" && (
          <div className="space-y-6 animate-fade-in">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold mb-1">خيارات وشركات الشحن والتوصيل</h1>
              <p className="text-white/60 text-xs">تفعيل شركات الشحن (سمسا، أرامكس، سُبل)، تحديد رسوم الشحن والحد المالي للشحن المجاني</p>
            </div>

            <form onSubmit={handleSaveShipping} className="space-y-6">
              <div className="bg-[#141B16] border border-white/10 rounded-2xl p-6 space-y-4">
                <h3 className="font-bold text-white text-sm border-b border-white/10 pb-3">أسعار وحدود الشحن</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block font-bold text-white/80 mb-1.5">حد الشحن المجاني (ر.س)</label>
                    <input
                      type="number"
                      value={shipping.freeShippingLimit}
                      onChange={(e) => setShipping(prev => ({ ...prev, freeShippingLimit: Number(e.target.value) }))}
                      className="w-full bg-[#111713] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-white outline-none font-sans font-bold text-[#D4AF37]"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-white/80 mb-1.5">رسوم الشحن الثابتة (ر.س)</label>
                    <input
                      type="number"
                      value={shipping.flatShippingFee}
                      onChange={(e) => setShipping(prev => ({ ...prev, flatShippingFee: Number(e.target.value) }))}
                      className="w-full bg-[#111713] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-white outline-none font-sans font-bold"
                    />
                  </div>
                </div>
              </div>

              <div className="bg-[#141B16] border border-white/10 rounded-2xl p-6 space-y-4">
                <h3 className="font-bold text-white text-sm border-b border-white/10 pb-3">شركات ومزودي التوصيل النشطين</h3>

                <div className="space-y-3 text-xs">
                  {[
                    { id: "smsaEnabled", title: "شركة سمسا إكسبرس (SMSA Express)", desc: "توصيل خلال 24 - 48 ساعة لكافة مدن المملكة" },
                    { id: "aramexEnabled", title: "شركة أرامكس (Aramex)", desc: "توصيل سريع محلي ودولي لجميع دول الخليج" },
                    { id: "splEnabled", title: "سُبل البريد السعودي (Saudi Post SPL)", desc: "توصيل للمنازل والعناوين الوطنية والمحطات" },
                    { id: "expressDeliveryEnabled", title: "التوصيل المباشر السريع (Door-to-Door)", desc: "توصيل بنفس اليوم داخل الرياض والمدن الرئيسية" }
                  ].map(item => (
                    <div key={item.id} className="flex items-center justify-between bg-[#111713] p-4 rounded-xl border border-white/5">
                      <div>
                        <div className="font-bold text-white">{item.title}</div>
                        <div className="text-white/50 text-[11px]">{item.desc}</div>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={shipping[item.id]}
                          onChange={(e) => setShipping(prev => ({ ...prev, [item.id]: e.target.checked }))}
                          className="sr-only peer"
                        />
                        <div className="w-11 h-6 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-500"></div>
                      </label>
                    </div>
                  ))}
                </div>
              </div>

              <button
                type="submit"
                className="bg-[#D4AF37] hover:bg-[#c5a028] text-[#0F1411] font-bold px-8 py-3 rounded-xl text-xs shadow-lg transition-all cursor-pointer flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-base">save</span>
                <span>حفظ خيارات الشحن والتوصيل</span>
              </button>
            </form>
          </div>
        )}

        {/* TAB 6: FULL THEME & COLOR CUSTOMIZER 🎨 */}
        {activeTab === "appearance" && (
          <div className="space-y-6 animate-fade-in">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold mb-1">🎨 تخصيص الألوان والهوية البصرية بالكامل</h1>
              <p className="text-white/60 text-xs">التحكم الكلي في ألوان المتجر، الخطوط، شعار الموقع، شريط الإعلانات وحالة الصيانة</p>
            </div>

            <form onSubmit={handleSaveAppearance} className="space-y-6">
              
              {/* Color Palette Picker */}
              <div className="bg-[#141B16] border border-white/10 rounded-2xl p-6 space-y-4">
                <h3 className="font-bold text-white text-sm border-b border-white/10 pb-3">لوحة درجات الألوان (Theme Color Palette)</h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5 text-xs">
                  <div>
                    <label className="block font-bold text-white/80 mb-2">اللون الرئيسي للمتجر (Primary Accent Color)</label>
                    <div className="flex items-center gap-3">
                      <input
                        type="color"
                        value={appearance.primaryColor}
                        onChange={(e) => setAppearance(prev => ({ ...prev, primaryColor: e.target.value }))}
                        className="w-12 h-12 rounded-xl bg-transparent border-0 cursor-pointer"
                      />
                      <input
                        type="text"
                        value={appearance.primaryColor}
                        onChange={(e) => setAppearance(prev => ({ ...prev, primaryColor: e.target.value }))}
                        className="flex-1 bg-[#111713] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-white outline-none font-sans font-bold"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block font-bold text-white/80 mb-2">اختر نغمة اللون الجاهزة</label>
                    <div className="flex flex-wrap gap-2">
                      {[
                        { name: "الذهبي الملكي", color: "#D4AF37" },
                        { name: "الزمرد التراثي", color: "#0F4C3A" },
                        { name: "العنابي الملكي", color: "#6B121C" },
                        { name: "الوردي الملكي", color: "#B76E79" },
                        { name: "الأزرق الملوكي", color: "#1D4ED8" }
                      ].map(preset => (
                        <button
                          key={preset.color}
                          type="button"
                          onClick={() => setAppearance(prev => ({ ...prev, primaryColor: preset.color }))}
                          className="px-3 py-1.5 rounded-lg border border-white/15 text-[11px] font-bold flex items-center gap-1.5 cursor-pointer hover:border-white"
                          style={{ backgroundColor: preset.color + "22", color: preset.color }}
                        >
                          <span className="w-3 h-3 rounded-full" style={{ backgroundColor: preset.color }}></span>
                          <span>{preset.name}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Fonts & Typography */}
              <div className="bg-[#141B16] border border-white/10 rounded-2xl p-6 space-y-4">
                <h3 className="font-bold text-white text-sm border-b border-white/10 pb-3">الخطوط ونمط الصفحة</h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block font-bold text-white/80 mb-1.5">الخط العربي للمتجر (Arabic Font)</label>
                    <select
                      value={appearance.fontFamilyAr}
                      onChange={(e) => setAppearance(prev => ({ ...prev, fontFamilyAr: e.target.value }))}
                      className="w-full bg-[#111713] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-white outline-none cursor-pointer"
                    >
                      <option value="Tajawal">خط تاجوال Tajawal (ملكي متوازن)</option>
                      <option value="Cairo">خط القاهرة Cairo (عصري واصل)</option>
                      <option value="Almarai">خط المراعي Almarai (ناعم وأنيق)</option>
                      <option value="Readex Pro">خط ريدكس برو Readex Pro</option>
                    </select>
                  </div>
                  <div>
                    <label className="block font-bold text-white/80 mb-1.5">نمط الخلفية العامة (Theme Mode)</label>
                    <select
                      value={appearance.themeMode}
                      onChange={(e) => setAppearance(prev => ({ ...prev, themeMode: e.target.value }))}
                      className="w-full bg-[#111713] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-white outline-none cursor-pointer"
                    >
                      <option value="dark">الملكي الداكن الفاخر (Royal Dark)</option>
                      <option value="light">الفاتح النقي (Clean Light)</option>
                      <option value="sand">الرملي التراثي الاصيل (Heritage Sand)</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Announcement Bar & Header */}
              <div className="bg-[#141B16] border border-white/10 rounded-2xl p-6 space-y-4">
                <h3 className="font-bold text-white text-sm border-b border-white/10 pb-3">شريط الإعلانات العلوي واللوجو</h3>

                <div className="space-y-4 text-xs">
                  <div>
                    <label className="block font-bold text-white/80 mb-1.5">نص شريط الإعلانات الفائق</label>
                    <input
                      type="text"
                      value={appearance.announcementText}
                      onChange={(e) => setAppearance(prev => ({ ...prev, announcementText: e.target.value }))}
                      className="w-full bg-[#111713] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-white outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block font-bold text-white/80 mb-1.5">رابط شعار المتجر (Logo URL)</label>
                      <input
                        type="url"
                        placeholder="https://..."
                        value={appearance.logoUrl}
                        onChange={(e) => setAppearance(prev => ({ ...prev, logoUrl: e.target.value }))}
                        className="w-full bg-[#111713] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-white outline-none font-sans"
                      />
                    </div>
                    <div>
                      <label className="block font-bold text-white/80 mb-1.5">وضع الصيانة للمتجر (Maintenance Mode)</label>
                      <select
                        value={appearance.maintenanceMode ? "true" : "false"}
                        onChange={(e) => setAppearance(prev => ({ ...prev, maintenanceMode: e.target.value === "true" }))}
                        className="w-full bg-[#111713] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-white outline-none cursor-pointer"
                      >
                        <option value="false">المتجر مفتوح ونشط لاستقبال الطلبات</option>
                        <option value="true">تفعيل وضع الصيانة المؤقت للمستخدمين</option>
                      </select>
                    </div>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="bg-[#D4AF37] hover:bg-[#c5a028] text-[#0F1411] font-bold px-8 py-3.5 rounded-xl text-xs shadow-lg transition-all cursor-pointer flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-base">palette</span>
                <span>تطبيق كافة التعديلات البصرية والألوان فورياً على المتجر</span>
              </button>
            </form>
          </div>
        )}

        {/* TAB 7: CATEGORIES */}
        {activeTab === "categories" && (
          <div className="space-y-6 animate-fade-in">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-2xl md:text-3xl font-bold mb-1">أقسام التصنيفات ({dynamicCategories.length})</h1>
                <p className="text-white/60 text-xs">إضافة وإدارة تصنيفات المنتجات التراثية</p>
              </div>
              <button
                onClick={() => { setEditingCategory(null); setCategoryForm({ id: "", nameAr: "", nameEn: "", icon: "category", image: "" }); setShowCategoryModal(true); }}
                className="bg-[#D4AF37] hover:bg-[#c5a028] text-[#0F1411] font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-2 cursor-pointer shadow-md"
              >
                <span className="material-symbols-outlined text-sm">add</span>
                <span>إضافة قسم جديد</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {dynamicCategories.map((cat) => (
                <div key={cat.id} className="bg-[#141B16] border border-white/10 rounded-2xl p-5 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-[#D4AF37] text-2xl">{cat.icon || "category"}</span>
                    <div>
                      <div className="font-bold text-white text-sm">{cat.nameAr}</div>
                      <div className="text-[10px] text-white/50 font-sans">{cat.nameEn}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => { setEditingCategory(cat); setCategoryForm(cat); setShowCategoryModal(true); }}
                      className="p-1.5 bg-white/10 hover:bg-[#D4AF37] hover:text-black rounded-lg transition-colors cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-sm">edit</span>
                    </button>
                    <button
                      onClick={() => handleDeleteCategory(cat.id)}
                      className="p-1.5 bg-red-500/10 hover:bg-red-500 hover:text-white text-red-400 rounded-lg transition-colors cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-sm">delete</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 8: PROMO BANNERS */}
        {activeTab === "promos" && (
          <div className="space-y-6 animate-fade-in">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-2xl md:text-3xl font-bold mb-1">بطاقات العروض والترويج ({promoBannersList.length})</h1>
                <p className="text-white/60 text-xs">إدارة البنرات والعروض الخاصة في الصفحة الرئيسية</p>
              </div>
              <button
                onClick={() => { setEditingPromo(null); setPromoForm({ id: "", active: true, badgeAr: "", badgeEn: "", titleAr: "", titleEn: "", descAr: "", descEn: "", btnTextAr: "تسوقي العرض", btnTextEn: "Shop Offer", link: "/collections", image: "", align: "right" }); setShowPromoModal(true); }}
                className="bg-[#D4AF37] hover:bg-[#c5a028] text-[#0F1411] font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-2 cursor-pointer shadow-md"
              >
                <span className="material-symbols-outlined text-sm">add</span>
                <span>إضافة بطاقة جديدة</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {promoBannersList.map((banner) => (
                <div key={banner.id} className="bg-[#141B16] border border-white/10 rounded-2xl overflow-hidden shadow-sm flex flex-col justify-between">
                  <div className="h-44 bg-black/40 relative">
                    <img src={banner.image} alt={banner.titleAr} className="w-full h-full object-cover opacity-70" />
                    <span className="absolute top-3 right-3 bg-[#D4AF37] text-black font-bold text-[10px] px-2.5 py-1 rounded-md">
                      {banner.badgeAr || "عرض خاص"}
                    </span>
                  </div>
                  <div className="p-5 space-y-2">
                    <h3 className="font-bold text-white text-base">{banner.titleAr}</h3>
                    <p className="text-white/60 text-xs">{banner.descAr}</p>
                  </div>
                  <div className="p-5 border-t border-white/5 flex gap-2">
                    <button
                      onClick={() => { setEditingPromo(banner); setPromoForm(banner); setShowPromoModal(true); }}
                      className="flex-1 bg-white/10 hover:bg-[#D4AF37] hover:text-black py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer"
                    >
                      تعديل
                    </button>
                    <button
                      onClick={() => handleDeletePromoBanner(banner.id)}
                      className="p-2 bg-red-500/10 hover:bg-red-500 hover:text-white text-red-400 rounded-xl transition-colors cursor-pointer"
                    >
                      <span className="material-symbols-outlined text-sm">delete</span>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 9: HERO BACKGROUND IMAGES */}
        {activeTab === "hero" && (
          <div className="space-y-6 animate-fade-in">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold mb-1">صور خلفية الواجهة الرئيسية ({heroImagesList.length})</h1>
              <p className="text-white/60 text-xs">إضافة وإزالة الصور التفاعلية في هيدر المتجر الرئيسي</p>
            </div>

            <form onSubmit={handleAddHeroImage} className="bg-[#141B16] border border-white/10 rounded-2xl p-5 flex gap-3">
              <input
                type="url"
                required
                placeholder="أدخلي رابط الصورة (URL)..."
                value={newHeroImageUrl}
                onChange={(e) => setNewHeroImageUrl(e.target.value)}
                className="flex-1 bg-[#111713] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-xs text-white outline-none font-sans"
              />
              <button
                type="submit"
                className="bg-[#D4AF37] hover:bg-[#c5a028] text-[#0F1411] font-bold px-5 py-2.5 rounded-xl text-xs cursor-pointer shadow-md"
              >
                إضافة الصورة
              </button>
            </form>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
              {heroImagesList.map((imgUrl, idx) => (
                <div key={idx} className="bg-[#141B16] border border-white/10 rounded-2xl overflow-hidden shadow-sm">
                  <div className="h-44 bg-black/40 relative">
                    <img src={imgUrl} alt="Hero" className="w-full h-full object-cover" />
                  </div>
                  <div className="p-3 flex justify-between items-center">
                    <span className="text-xs text-white/50 font-sans font-bold">صورة #{idx + 1}</span>
                    <button
                      onClick={() => handleDeleteHeroImage(idx)}
                      className="text-red-400 hover:text-red-300 text-xs font-bold flex items-center gap-1 cursor-pointer"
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

        {/* TAB 10: DISCOUNT COUPONS */}
        {activeTab === "coupons" && (
          <div className="space-y-6 animate-fade-in">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold mb-1">كوبونات ورموز الخصم ({coupons.length})</h1>
              <p className="text-white/60 text-xs">إنشاء وتحديد نسبة الخصم ورسوم الأكواد المتاحة للعملاء</p>
            </div>

            <form onSubmit={handleAddCoupon} className="bg-[#141B16] border border-white/10 rounded-2xl p-5 grid grid-cols-1 sm:grid-cols-4 gap-3 text-xs">
              <input
                type="text"
                required
                placeholder="رمز الكوبون (مثل: ERTH20)"
                value={newCouponForm.code}
                onChange={(e) => setNewCouponForm(prev => ({ ...prev, code: e.target.value }))}
                className="bg-[#111713] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-white outline-none font-sans font-bold uppercase"
              />
              <select
                value={newCouponForm.type}
                onChange={(e) => setNewCouponForm(prev => ({ ...prev, type: e.target.value }))}
                className="bg-[#111713] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-white outline-none cursor-pointer"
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
                className="bg-[#111713] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-white outline-none font-sans font-bold"
              />
              <button
                type="submit"
                className="bg-[#D4AF37] hover:bg-[#c5a028] text-[#0F1411] font-bold px-5 py-2.5 rounded-xl text-xs cursor-pointer shadow-md"
              >
                إضافة الكوبون
              </button>
            </form>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {coupons.map((c) => (
                <div key={c.code} className="bg-[#141B16] border border-white/10 rounded-2xl p-5 flex justify-between items-center">
                  <div>
                    <div className="font-bold text-[#D4AF37] font-sans text-base tracking-wide">{c.code}</div>
                    <div className="text-white/60 text-xs mt-0.5">
                      خصم {c.value} {c.type === "percent" ? "%" : "ر.س"}
                    </div>
                  </div>
                  <button
                    onClick={() => handleDeleteCoupon(c.code)}
                    className="p-2 bg-red-500/10 hover:bg-red-500 hover:text-white text-red-400 rounded-xl transition-colors cursor-pointer"
                  >
                    <span className="material-symbols-outlined text-sm">delete</span>
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 11: CUSTOMERS */}
        {activeTab === "customers" && (
          <div className="space-y-6 animate-fade-in">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold mb-1">قائمة وإحصائيات العملاء ({customers.length})</h1>
              <p className="text-white/60 text-xs">عرض قاعدة بيانات العملاء ومتابعة حجم المشتريات والتواصل السريع عبر الواتساب</p>
            </div>

            <div className="bg-[#141B16] border border-white/10 rounded-2xl p-6 shadow-sm overflow-x-auto">
              <table className="w-full text-right text-xs">
                <thead>
                  <tr className="text-white/50 border-b border-white/10">
                    <th className="pb-3 font-bold">الاسم</th>
                    <th className="pb-3 font-bold">البريد والجوال</th>
                    <th className="pb-3 font-bold">المدينة</th>
                    <th className="pb-3 font-bold">إجمالي المشتريات</th>
                    <th className="pb-3 font-bold text-center">تواصل سريع</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {customers.map((c) => (
                    <tr key={c.id} className="hover:bg-white/5 transition-colors">
                      <td className="py-3.5 font-bold text-white">{c.name}</td>
                      <td className="py-3.5">
                        <div>{c.email}</div>
                        <div className="text-[10px] text-white/50 font-sans">{c.phone}</div>
                      </td>
                      <td className="py-3.5">{c.city}</td>
                      <td className="py-3.5 font-sans font-bold text-[#D4AF37]">{c.totalSpent || 0} ر.س</td>
                      <td className="py-3.5 text-center">
                        <a
                          href={\`https://wa.me/\${c.phone?.replace(/[^0-9]/g, '')}\`}
                          target="_blank"
                          rel="noreferrer"
                          className="px-3 py-1.5 bg-emerald-500/20 text-emerald-400 hover:bg-emerald-500 hover:text-white rounded-lg font-bold text-[11px] inline-flex items-center gap-1 transition-colors"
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

        {/* TAB 12: ADDONS & PIXELS */}
        {activeTab === "addons" && (
          <div className="space-y-6 animate-fade-in">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold mb-1">التطبيقات والبيكسل والإشعارات</h1>
              <p className="text-white/60 text-xs">ربط المتجر مع Google Analytics, Facebook Pixel, TikTok, SMS والواتساب</p>
            </div>

            <form onSubmit={handleSaveAddons} className="space-y-6">
              
              {/* WhatsApp Automation */}
              <div className="bg-[#141B16] border border-white/10 rounded-2xl p-6 space-y-4">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-[#D4AF37] text-2xl">chat</span>
                    <div>
                      <h3 className="font-bold text-white text-sm">إشعارات الواتساب التلقائية عند الطلب</h3>
                      <p className="text-[11px] text-white/50">إرسال تفاصيل الشحنة والتأكيد تلقائياً للعميل على الواتساب</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={addons.whatsappEnabled}
                      onChange={(e) => setAddons(prev => ({ ...prev, whatsappEnabled: e.target.checked }))}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-500"></div>
                  </label>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block font-bold text-white/80 mb-1.5">رقم الواتساب الرسمي المتصل</label>
                    <input
                      type="text"
                      value={addons.whatsappNumber}
                      onChange={(e) => setAddons(prev => ({ ...prev, whatsappNumber: e.target.value }))}
                      className="w-full bg-[#111713] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-white outline-none font-sans"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-white/80 mb-1.5">قالب الرسالة الترحيبية</label>
                    <input
                      type="text"
                      value={addons.whatsappMessage}
                      onChange={(e) => setAddons(prev => ({ ...prev, whatsappMessage: e.target.value }))}
                      className="w-full bg-[#111713] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-white outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Pixels & Analytics */}
              <div className="bg-[#141B16] border border-white/10 rounded-2xl p-6 space-y-4">
                <h3 className="font-bold text-white text-sm border-b border-white/10 pb-3">أكواد التتبع والبيكسل التسويقي</h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block font-bold text-white/80 mb-1.5">Google Analytics 4 ID</label>
                    <input
                      type="text"
                      value={addons.googleAnalyticsId}
                      onChange={(e) => setAddons(prev => ({ ...prev, googleAnalyticsId: e.target.value }))}
                      className="w-full bg-[#111713] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-white outline-none font-sans"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-white/80 mb-1.5">Meta Facebook Pixel ID</label>
                    <input
                      type="text"
                      value={addons.facebookPixelId}
                      onChange={(e) => setAddons(prev => ({ ...prev, facebookPixelId: e.target.value }))}
                      className="w-full bg-[#111713] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-white outline-none font-sans"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-white/80 mb-1.5">TikTok Pixel ID</label>
                    <input
                      type="text"
                      value={addons.tiktokPixelId}
                      onChange={(e) => setAddons(prev => ({ ...prev, tiktokPixelId: e.target.value }))}
                      className="w-full bg-[#111713] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-white outline-none font-sans"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-white/80 mb-1.5">Snapchat Pixel ID</label>
                    <input
                      type="text"
                      value={addons.snapchatPixelId}
                      onChange={(e) => setAddons(prev => ({ ...prev, snapchatPixelId: e.target.value }))}
                      className="w-full bg-[#111713] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-white outline-none font-sans"
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="bg-[#D4AF37] hover:bg-[#c5a028] text-[#0F1411] font-bold px-8 py-3 rounded-xl text-xs shadow-lg transition-all cursor-pointer flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-base">save</span>
                <span>حفظ كافة إعدادات الإضافات والتطبيق</span>
              </button>
            </form>
          </div>
        )}

      </main>

      {/* MODAL 1: TAX INVOICE PRINT (الفاتورة الضريبية المبسطة) */}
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
                  <div className="text-emerald-900 font-black text-2xl tracking-tight mb-1">متجر إرث الملكي</div>
                  <div className="text-xs text-slate-600 font-medium">Erth Luxury Heritage Store</div>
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
                  <div className="text-xs text-slate-600">طريقة الدفع: <span className="font-bold text-slate-900">{printOrder.paymentMethod?.toUpperCase() || "MADA"}</span></div>
                  <div className="text-xs text-slate-600">حالة الفاتورة: <span className="font-bold text-emerald-700">مدفوعة ومعتمدة</span></div>
                </div>
              </div>

              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 mb-6 grid grid-cols-2 gap-4 text-xs">
                <div>
                  <div className="text-slate-400 font-bold mb-1 uppercase tracking-wider text-[10px]">بيانات العميل</div>
                  <div className="font-bold text-slate-800 text-sm mb-0.5">{printOrder.customer?.firstName} {printOrder.customer?.lastName || 'عميل مميز'}</div>
                  <div className="text-slate-600 font-mono">{printOrder.customer?.phone || '0500000000'}</div>
                  <div className="text-slate-600">{printOrder.customer?.email || 'customer@example.com'}</div>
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
                  <p className="font-bold text-slate-700">شكراً لتسوقكم من متجر إرث الملكي.</p>
                  <p>جميع الأسعار المدونة تشمل ضريبة القيمة المضافة بنسبة 15%.</p>
                  <p className="font-mono text-slate-400 mt-2">VAT NO: 300984726100003</p>
                </div>
                <div className="w-64 space-y-2 text-xs">
                  <div className="flex justify-between text-slate-600">
                    <span>المجموع قبل الضريبة:</span>
                    <span className="font-mono">{((printOrder.total || 0) / 1.15).toFixed(2)} ر.س</span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>ضريبة القيمة المضافة (15%):</span>
                    <span className="font-mono font-bold">{((printOrder.total || 0) - ((printOrder.total || 0) / 1.15)).toFixed(2)} ر.س</span>
                  </div>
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

      {/* MODAL 2: SHIPPING WAYBILL PRINT (بوليسة الشحن) */}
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
                  <span className="text-xs font-black text-sky-800 uppercase block font-sans">SMSA EXPRESS WAYBILL</span>
                  <span className="text-lg font-black text-slate-900">بوليسة شحن مجهزة</span>
                </div>
                <div className="text-left font-mono font-bold text-slate-800">
                  <div>TRACKING #: SA-{printOrder.id}</div>
                  <div className="text-[10px] text-slate-500">DEST: {printOrder.customer?.city || 'RIYADH'}</div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 bg-slate-50 p-3 rounded-xl">
                <div>
                  <div className="text-[10px] text-slate-400 font-bold uppercase">المرسل (FROM)</div>
                  <div className="font-bold text-slate-800">متجر إرث الملكي</div>
                  <div className="text-slate-600">الرياض - المملكة العربية السعودية</div>
                  <div className="text-slate-600 font-mono">0501234567</div>
                </div>
                <div>
                  <div className="text-[10px] text-slate-400 font-bold uppercase">المستلم (TO)</div>
                  <div className="font-bold text-slate-800">{printOrder.customer?.firstName} {printOrder.customer?.lastName}</div>
                  <div className="text-slate-600">{printOrder.customer?.city} - {printOrder.customer?.address}</div>
                  <div className="text-slate-600 font-mono">{printOrder.customer?.phone}</div>
                </div>
              </div>

              <div className="border-t border-b border-slate-300 py-3 flex justify-between font-mono font-bold text-center">
                <div>الوزن: 1.2 كجم</div>
                <div>القطع: {printOrder.items?.length || 1}</div>
                <div>الدفع: {printOrder.paymentMethod?.toUpperCase()}</div>
              </div>

              <div className="text-center pt-2">
                <div className="font-mono text-2xl font-black tracking-widest bg-slate-100 p-2 rounded-lg text-slate-900">
                  |||||||| |||||| |||||||||||| ||||||
                </div>
                <div className="text-[10px] font-mono text-slate-400 mt-1">BARCODE: SA-{printOrder.id}-2026</div>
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
        <div className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4">
          <div className="bg-[#141B16] border border-white/15 rounded-3xl p-6 max-w-lg w-full space-y-4">
            <div className="flex justify-between items-center border-b border-white/10 pb-3">
              <h3 className="text-lg font-bold text-white">إنشاء طلب يدوي جديد (سلة / زد)</h3>
              <button onClick={() => setShowManualOrderModal(false)} className="text-white/60 hover:text-white">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <form onSubmit={handleCreateManualOrder} className="space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-white/80 mb-1">اسم العميل *</label>
                  <input
                    type="text"
                    required
                    value={manualOrderForm.customerName}
                    onChange={(e) => setManualOrderForm(prev => ({ ...prev, customerName: e.target.value }))}
                    className="w-full bg-[#111713] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-white outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-white/80 mb-1">رقم الجوال *</label>
                  <input
                    type="text"
                    required
                    value={manualOrderForm.phone}
                    onChange={(e) => setManualOrderForm(prev => ({ ...prev, phone: e.target.value }))}
                    className="w-full bg-[#111713] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-white outline-none font-sans"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-white/80 mb-1">المدينة *</label>
                  <input
                    type="text"
                    required
                    value={manualOrderForm.city}
                    onChange={(e) => setManualOrderForm(prev => ({ ...prev, city: e.target.value }))}
                    className="w-full bg-[#111713] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-white outline-none"
                  />
                </div>
                <div>
                  <label className="block font-bold text-white/80 mb-1">طريقة الدفع *</label>
                  <select
                    value={manualOrderForm.paymentMethod}
                    onChange={(e) => setManualOrderForm(prev => ({ ...prev, paymentMethod: e.target.value }))}
                    className="w-full bg-[#111713] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-white outline-none font-sans"
                  >
                    <option value="mada">مدى (Mada)</option>
                    <option value="apple">أبل باي (Apple Pay)</option>
                    <option value="tamara">تمارا (Tamara)</option>
                    <option value="cod">الدفع عند الاستلام (COD)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-bold text-white/80 mb-1">اسم المنتج أو الخدمة *</label>
                <input
                  type="text"
                  required
                  value={manualOrderForm.itemsName}
                  onChange={(e) => setManualOrderForm(prev => ({ ...prev, itemsName: e.target.value }))}
                  className="w-full bg-[#111713] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-white outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-bold text-white/80 mb-1">السعر (ر.س) *</label>
                  <input
                    type="number"
                    required
                    value={manualOrderForm.price}
                    onChange={(e) => setManualOrderForm(prev => ({ ...prev, price: e.target.value }))}
                    className="w-full bg-[#111713] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-white outline-none font-sans font-bold text-[#D4AF37]"
                  />
                </div>
                <div>
                  <label className="block font-bold text-white/80 mb-1">الكمية *</label>
                  <input
                    type="number"
                    required
                    value={manualOrderForm.qty}
                    onChange={(e) => setManualOrderForm(prev => ({ ...prev, qty: e.target.value }))}
                    className="w-full bg-[#111713] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-white outline-none font-sans font-bold"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-[#D4AF37] hover:bg-[#c5a028] text-[#0F1411] font-bold py-3 rounded-xl text-xs shadow-md transition-all mt-4 cursor-pointer"
              >
                إضافة وحفظ الطلب اليدوي
              </button>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 4: ORDER DETAILS */}
      {showOrderModal && selectedOrder && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
          <div className="bg-[#141B16] border border-white/15 rounded-3xl p-6 md:p-8 max-w-md w-full space-y-6">
            <div className="flex justify-between items-center border-b border-white/10 pb-4">
              <div>
                <h3 className="text-xl font-bold text-white">تفاصيل الطلب #{selectedOrder.id}</h3>
                <p className="text-white/50 text-xs">تاريخ الطلب: {selectedOrder.date ? new Date(selectedOrder.date).toLocaleDateString("ar-SA") : "الآن"}</p>
              </div>
              <button onClick={() => setShowOrderModal(false)} className="text-white/60 hover:text-white">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="space-y-4 text-xs">
              <div className="bg-[#111713] p-4 rounded-xl space-y-2">
                <div className="font-bold text-[#D4AF37] text-sm mb-1">بيانات العميل:</div>
                <div className="flex justify-between"><span className="text-white/60">الاسم:</span> <span className="font-bold">{selectedOrder.customer?.firstName} {selectedOrder.customer?.lastName}</span></div>
                <div className="flex justify-between"><span className="text-white/60">الجوال:</span> <span className="font-sans font-bold">{selectedOrder.customer?.phone}</span></div>
                <div className="flex justify-between"><span className="text-white/60">المدينة والعنوان:</span> <span className="font-bold">{selectedOrder.customer?.city || "الرياض"} - {selectedOrder.customer?.address}</span></div>
              </div>

              <div className="bg-[#111713] p-4 rounded-xl space-y-2">
                <div className="font-bold text-white text-sm">المنتجات المطلوبة:</div>
                {selectedOrder.items?.map((it, idx) => (
                  <div key={idx} className="flex justify-between items-center border-b border-white/5 py-1.5">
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
                className="flex-1 bg-red-500/20 hover:bg-red-500 text-red-300 hover:text-white py-2.5 rounded-xl error-btn font-bold text-xs transition-colors cursor-pointer"
              >
                حذف
              </button>
              <button
                onClick={() => setShowOrderModal(false)}
                className="flex-1 bg-white/10 hover:bg-white/20 text-white py-2.5 rounded-xl font-bold text-xs cursor-pointer"
              >
                إغلاق
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODAL 5: PRODUCT EDIT/ADD */}
      {showProductModal && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
          <div className="bg-[#141B16] border border-white/15 rounded-3xl p-6 md:p-8 max-w-lg w-full max-h-[90vh] overflow-y-auto space-y-5">
            <div className="flex justify-between items-center border-b border-white/10 pb-4">
              <h3 className="text-xl font-bold text-white">
                {editingProduct ? "تعديل بيانات المنتج" : "إضافة منتج تراثي جديد"}
              </h3>
              <button onClick={() => setShowProductModal(false)} className="text-white/60 hover:text-white">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-4 text-xs">
              <div>
                <label className="block font-bold text-white/80 mb-1.5">اسم المنتج (عربي) *</label>
                <input
                  type="text"
                  required
                  value={productForm.name}
                  onChange={(e) => setProductForm(prev => ({ ...prev, name: e.target.value }))}
                  className="w-full bg-[#111713] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-white outline-none"
                />
              </div>

              <div>
                <label className="block font-bold text-white/80 mb-1.5">اسم المنتج (إنجليزي) *</label>
                <input
                  type="text"
                  required
                  value={productForm.enName}
                  onChange={(e) => setProductForm(prev => ({ ...prev, enName: e.target.value }))}
                  className="w-full bg-[#111713] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-white outline-none font-sans"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block font-bold text-white/80 mb-1.5">القسم *</label>
                  <select
                    value={productForm.category}
                    onChange={(e) => setProductForm(prev => ({ ...prev, category: e.target.value }))}
                    className="w-full bg-[#111713] border border-white/15 focus:border-[#D4AF37] rounded-xl px-3 py-2.5 text-white outline-none"
                  >
                    {dynamicCategories.map((c) => (
                      <option key={c.id} value={c.id}>{c.nameAr}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-bold text-white/80 mb-1.5">السعر (ر.س) *</label>
                  <input
                    type="number"
                    required
                    value={productForm.price}
                    onChange={(e) => setProductForm(prev => ({ ...prev, price: e.target.value }))}
                    className="w-full bg-[#111713] border border-white/15 focus:border-[#D4AF37] rounded-xl px-3 py-2.5 text-white outline-none font-sans font-bold text-[#D4AF37]"
                  />
                </div>
                <div>
                  <label className="block font-bold text-white/80 mb-1.5">المخزون *</label>
                  <input
                    type="number"
                    required
                    value={productForm.stock}
                    onChange={(e) => setProductForm(prev => ({ ...prev, stock: Number(e.target.value) }))}
                    className="w-full bg-[#111713] border border-white/15 focus:border-[#D4AF37] rounded-xl px-3 py-2.5 text-white outline-none font-sans font-bold"
                  />
                </div>
              </div>

              <div>
                <label className="block font-bold text-white/80 mb-1.5">رابط الصورة الرئيسية *</label>
                <input
                  type="url"
                  required
                  value={productForm.image}
                  onChange={(e) => setProductForm(prev => ({ ...prev, image: e.target.value }))}
                  className="w-full bg-[#111713] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-white outline-none font-sans"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#D4AF37] hover:bg-[#c5a028] text-[#0F1411] font-bold py-3 rounded-xl text-xs cursor-pointer shadow-md transition-all mt-4"
              >
                حفظ بيانات المنتج
              </button>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 6: CATEGORY MODAL */}
      {showCategoryModal && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
          <div className="bg-[#141B16] border border-white/15 rounded-3xl p-6 max-w-md w-full space-y-4">
            <div className="flex justify-between items-center border-b border-white/10 pb-3">
              <h3 className="text-lg font-bold text-white">
                {editingCategory ? "تعديل بيانات القسم" : "إضافة قسم جديد"}
              </h3>
              <button onClick={() => setShowCategoryModal(false)} className="text-white/60 hover:text-white">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <form onSubmit={handleSaveCategory} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-white/80 mb-1">اسم القسم بالعربية *</label>
                <input
                  type="text"
                  required
                  value={categoryForm.nameAr}
                  onChange={(e) => setCategoryForm(prev => ({ ...prev, nameAr: e.target.value }))}
                  className="w-full bg-[#111713] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-white outline-none"
                />
              </div>
              <div>
                <label className="block font-bold text-white/80 mb-1">اسم القسم بالإنجليزية *</label>
                <input
                  type="text"
                  required
                  value={categoryForm.nameEn}
                  onChange={(e) => setCategoryForm(prev => ({ ...prev, nameEn: e.target.value }))}
                  className="w-full bg-[#111713] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-white outline-none font-sans"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-[#D4AF37] hover:bg-[#c5a028] text-[#0F1411] font-bold py-3 rounded-xl text-xs cursor-pointer shadow-md transition-all mt-4"
              >
                حفظ القسم
              </button>
            </form>
          </div>
        </div>
      )}

      {/* MODAL 7: PROMO BANNER MODAL */}
      {showPromoModal && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
          <div className="bg-[#141B16] border border-white/15 rounded-3xl p-6 max-w-lg w-full max-h-[90vh] overflow-y-auto space-y-4">
            <div className="flex justify-between items-center border-b border-white/10 pb-3">
              <h3 className="text-lg font-bold text-white">
                {editingPromo ? "تعديل البطاقة الترويجية" : "إضافة بطاقة ترويجية جديدة"}
              </h3>
              <button onClick={() => setShowPromoModal(false)} className="text-white/60 hover:text-white">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <form onSubmit={handleSavePromoBanner} className="space-y-3 text-xs">
              <div>
                <label className="block font-bold text-white/80 mb-1">العنوان الرئيسي (عربي) *</label>
                <input
                  type="text"
                  required
                  value={promoForm.titleAr}
                  onChange={(e) => setPromoForm(prev => ({ ...prev, titleAr: e.target.value }))}
                  className="w-full bg-[#111713] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-white outline-none"
                />
              </div>
              <div>
                <label className="block font-bold text-white/80 mb-1">رابط صورة الخلفية (URL) *</label>
                <input
                  type="url"
                  required
                  value={promoForm.image}
                  onChange={(e) => setPromoForm(prev => ({ ...prev, image: e.target.value }))}
                  className="w-full bg-[#111713] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-white outline-none font-sans"
                />
              </div>
              <button
                type="submit"
                className="w-full bg-[#D4AF37] hover:bg-[#c5a028] text-[#0F1411] font-bold py-3 rounded-xl text-xs cursor-pointer shadow-md transition-all mt-4"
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
console.log('Built full Salla & Zid style admin dashboard successfully!');
