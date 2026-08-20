import fs from 'fs';
import path from 'path';

const adminPath = path.resolve('src/app/admin/page.js');
let code = fs.readFileSync(adminPath, 'utf8');

// 1. Define defaultAddonsSettings
const addonsConfigStr = `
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
  smsApiKey: "unifonic_live_api_key_sample",
  customHeaderCss: "/* نمط مخصص */\\n.custom-badge { background: #D4AF37; color: #000; }",
  customJsScript: "// كود تتبع مخصص\\nconsole.log('Erth Store Custom Script Loaded');"
};
`;

if (!code.includes('defaultAddonsSettings')) {
  code = code.replace('const defaultAdvancedSettings = {', addonsConfigStr + '\nconst defaultAdvancedSettings = {');
}

// 2. Add addons states inside component
const newStates = `
  const [addonsSettings, setAddonsSettings] = useState(defaultAddonsSettings);
  const [orderSearchQuery, setOrderSearchQuery] = useState("");
  const [orderStatusFilter, setOrderStatusFilter] = useState("all");
  const [showInvoiceModal, setShowInvoiceModal] = useState(false);
  const [invoiceOrder, setInvoiceOrder] = useState(null);
`;

if (!code.includes('showInvoiceModal')) {
  code = code.replace('const [advancedSettings, setAdvancedSettings] = useState(defaultAdvancedSettings);', 'const [advancedSettings, setAdvancedSettings] = useState(defaultAdvancedSettings);' + newStates);
}

// 3. Add loadAllData for addons
const addonsLoadStr = `
    const storedAddons = localStorage.getItem("store_addons_settings");
    if (storedAddons) {
      try { setAddonsSettings(prev => ({ ...prev, ...JSON.parse(storedAddons) })); } catch (e) {}
    }
`;

if (!code.includes('store_addons_settings')) {
  code = code.replace('const storedAdv = localStorage.getItem("store_advanced_settings");', addonsLoadStr + '\n    const storedAdv = localStorage.getItem("store_advanced_settings");');
}

// 4. Add handlers for addons, CSV export, invoice print
const handlersStr = `
  const handleSaveAddons = (e) => {
    e.preventDefault();
    localStorage.setItem("store_addons_settings", JSON.stringify(addonsSettings));
    showToastMsg("تم حفظ إعدادات التطبيقات والإضافات بنجاح!");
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
      o.paymentMethod || 'Mada',
      o.total || 0,
      o.status || 'pending',
      o.createdAt ? new Date(o.createdAt).toLocaleDateString('ar-SA') : new Date().toLocaleDateString('ar-SA')
    ]);
    const csvContent = "data:text/csv;charset=utf-8,\\uFEFF" + [headers.join(","), ...rows.map(e => e.join(","))].join("\\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", \`طلبات_متجر_إرث_\${Date.now()}.csv\`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToastMsg("تم تصدير ملف الطلبات بنجاح!");
  };

  const handlePrintInvoice = (order) => {
    setInvoiceOrder(order);
    setShowInvoiceModal(true);
  };
`;

if (!code.includes('handleSaveAddons')) {
  code = code.replace('const handleLogout = () => {', handlersStr + '\n  const handleLogout = () => {');
}

// 5. Add Tab navigation item for Addons
if (!code.includes('id: "addons"')) {
  code = code.replace(
    '{ id: "customers", label: "قائمة العملاء", icon: "group" },',
    '{ id: "customers", label: "قائمة العملاء", icon: "group" },\n              { id: "addons", label: "التطبيقات والإضافات", icon: "extension" },'
  );
}

fs.writeFileSync(adminPath, code, 'utf8');
console.log('Enhanced admin dashboard base logic successfully!');
