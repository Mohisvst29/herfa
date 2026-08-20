import fs from 'fs';
import path from 'path';

const adminPath = path.resolve('src/app/admin/page.js');
let code = fs.readFileSync(adminPath, 'utf8');

// 1. Update Orders Tab Header to include search, filter, and CSV Export
const oldOrdersHeader = `        {/* TAB 2: ORDERS */}
        {activeTab === "orders" && (
          <div className="space-y-6 animate-fade-in">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold mb-1">إدارة الطلبات ({orders.length})</h1>
              <p className="text-white/60 text-xs">متابعة طلبات العملاء وتحديث حالات الشحن مع ميزة الحذف الفوري</p>
            </div>`;

const newOrdersHeader = `        {/* TAB 2: ORDERS */}
        {activeTab === "orders" && (
          <div className="space-y-6 animate-fade-in">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <h1 className="text-2xl md:text-3xl font-bold mb-1">إدارة الطلبات ({orders.length})</h1>
                <p className="text-white/60 text-xs">متابعة طلبات العملاء، طباعة الفواتير الضريبية وتصدير البيانات</p>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={exportOrdersCSV}
                  className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-4 py-2.5 rounded-xl text-xs flex items-center gap-2 cursor-pointer shadow-md transition-all"
                >
                  <span className="material-symbols-outlined text-sm">download</span>
                  <span>تصدير الطلبات CSV</span>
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
            </div>`;

if (code.includes(oldOrdersHeader)) {
  code = code.replace(oldOrdersHeader, newOrdersHeader);
}

// 2. Update orders table row to use filteredOrders and add Print Invoice button
const oldTableRowBtns = `<button
                              onClick={() => { setSelectedOrder(ord); setShowOrderModal(true); }}
                              className="p-1.5 bg-white/10 hover:bg-[#D4AF37] hover:text-black rounded-lg transition-colors cursor-pointer"
                              title="عرض التفاصيل"
                            >
                              <span className="material-symbols-outlined text-sm">visibility</span>
                            </button>`;

const newTableRowBtns = `<button
                              onClick={() => handlePrintInvoice(ord)}
                              className="p-1.5 bg-emerald-500/15 hover:bg-emerald-500 hover:text-white text-emerald-400 rounded-lg transition-colors cursor-pointer"
                              title="طباعة الفاتورة الضريبية"
                            >
                              <span className="material-symbols-outlined text-sm">print</span>
                            </button>
                            <button
                              onClick={() => { setSelectedOrder(ord); setShowOrderModal(true); }}
                              className="p-1.5 bg-white/10 hover:bg-[#D4AF37] hover:text-black rounded-lg transition-colors cursor-pointer"
                              title="عرض التفاصيل"
                            >
                              <span className="material-symbols-outlined text-sm">visibility</span>
                            </button>`;

if (code.includes(oldTableRowBtns)) {
  code = code.replace(oldTableRowBtns, newTableRowBtns);
}

// Update `orders.map((ord)` to `(filteredOrders || orders).map((ord)`
code = code.replace('{orders.map((ord) => (', '{(filteredOrders || orders).map((ord) => (');

// 3. Add Print Invoice button inside Order Modal
const oldOrderModalBtns = `<button
                onClick={() => deleteOrder(selectedOrder.id)}
                className="flex-1 bg-red-500/20 hover:bg-red-500 text-red-300 hover:text-white py-2.5 rounded-xl font-bold text-xs transition-colors"
              >
                حذف الطلب نهائياً
              </button>`;

const newOrderModalBtns = `<button
                onClick={() => handlePrintInvoice(selectedOrder)}
                className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-2.5 rounded-xl text-xs transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <span className="material-symbols-outlined text-sm">print</span>
                <span>طباعة الفاتورة</span>
              </button>
              <button
                onClick={() => deleteOrder(selectedOrder.id)}
                className="flex-1 bg-red-500/20 hover:bg-red-500 text-red-300 hover:text-white py-2.5 rounded-xl font-bold text-xs transition-colors cursor-pointer"
              >
                حذف الطلب
              </button>`;

if (code.includes(oldOrderModalBtns)) {
  code = code.replace(oldOrderModalBtns, newOrderModalBtns);
}

// 4. Add Addons Tab UI before `</main>`
const addonsTabUI = `
        {/* TAB 12: ADDONS & INTEGRATIONS */}
        {activeTab === "addons" && (
          <div className="space-y-6 animate-fade-in">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold mb-1">إدارة التطبيقات والإضافات</h1>
              <p className="text-white/60 text-xs">تفعيل وتخصيص إشعارات الواتساب، بكسل التتبع، شات الدعم وأكواد JS/CSS المخصصة</p>
            </div>

            <form onSubmit={handleSaveAddons} className="space-y-6">
              
              {/* WhatsApp Auto Notifications */}
              <div className="bg-[#141B16] border border-white/10 rounded-2xl p-6 space-y-4">
                <div className="flex items-center justify-between border-b border-white/10 pb-4">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-[#D4AF37] text-2xl">chat</span>
                    <div>
                      <h3 className="font-bold text-white text-sm">إشعارات وتنبيهات الواتساب (WhatsApp Notifications)</h3>
                      <p className="text-[11px] text-white/50">إرسال إشعار فوري وتأكيد تلقائي عبر الواتساب عند استلام الطلبات</p>
                    </div>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={addonsSettings.whatsappEnabled}
                      onChange={(e) => setAddonsSettings(prev => ({ ...prev, whatsappEnabled: e.target.checked }))}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-white/10 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-500"></div>
                  </label>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block font-bold text-white/80 mb-1.5">رقم الواتساب الرسمي للاستقبال</label>
                    <input
                      type="text"
                      value={addonsSettings.whatsappNumber}
                      onChange={(e) => setAddonsSettings(prev => ({ ...prev, whatsappNumber: e.target.value }))}
                      className="w-full bg-[#111713] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-white outline-none font-sans"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-white/80 mb-1.5">نص رسالة التأكيد التلقائية للعميل</label>
                    <input
                      type="text"
                      value={addonsSettings.whatsappMessage}
                      onChange={(e) => setAddonsSettings(prev => ({ ...prev, whatsappMessage: e.target.value }))}
                      className="w-full bg-[#111713] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-white outline-none"
                    />
                  </div>
                </div>
              </div>

              {/* Analytics & Tracking Pixels */}
              <div className="bg-[#141B16] border border-white/10 rounded-2xl p-6 space-y-4">
                <div className="flex items-center gap-3 border-b border-white/10 pb-4">
                  <span className="material-symbols-outlined text-[#D4AF37] text-2xl">analytics</span>
                  <div>
                    <h3 className="font-bold text-white text-sm">أكواد تتبع الإعلانات والتحليلات (Tracking Pixels & Analytics)</h3>
                    <p className="text-[11px] text-white/50">ربط المتجر مع Google Analytics, Facebook Pixel, TikTok Pixel, Snapchat</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block font-bold text-white/80 mb-1.5">معرف تحليلات جوجل (Google Analytics 4 ID)</label>
                    <input
                      type="text"
                      placeholder="G-XXXXXXXXXX"
                      value={addonsSettings.googleAnalyticsId}
                      onChange={(e) => setAddonsSettings(prev => ({ ...prev, googleAnalyticsId: e.target.value }))}
                      className="w-full bg-[#111713] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-white outline-none font-sans"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-white/80 mb-1.5">معرف مدير العلامات (Google Tag Manager GTM)</label>
                    <input
                      type="text"
                      placeholder="GTM-XXXXXXX"
                      value={addonsSettings.gtmId}
                      onChange={(e) => setAddonsSettings(prev => ({ ...prev, gtmId: e.target.value }))}
                      className="w-full bg-[#111713] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-white outline-none font-sans"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-white/80 mb-1.5">بكسل فيسبوك وتراسل انستغرام (Meta Facebook Pixel ID)</label>
                    <input
                      type="text"
                      placeholder="123456789012345"
                      value={addonsSettings.facebookPixelId}
                      onChange={(e) => setAddonsSettings(prev => ({ ...prev, facebookPixelId: e.target.value }))}
                      className="w-full bg-[#111713] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-white outline-none font-sans"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-white/80 mb-1.5">بكسل تيك توك (TikTok Pixel ID)</label>
                    <input
                      type="text"
                      placeholder="C1234567890"
                      value={addonsSettings.tiktokPixelId}
                      onChange={(e) => setAddonsSettings(prev => ({ ...prev, tiktokPixelId: e.target.value }))}
                      className="w-full bg-[#111713] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-white outline-none font-sans"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-white/80 mb-1.5">بكسل سناب شات (Snapchat Pixel ID)</label>
                    <input
                      type="text"
                      placeholder="SNAP-12345"
                      value={addonsSettings.snapchatPixelId}
                      onChange={(e) => setAddonsSettings(prev => ({ ...prev, snapchatPixelId: e.target.value }))}
                      className="w-full bg-[#111713] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-white outline-none font-sans"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-white/80 mb-1.5">بوابة الرسائل النصية SMS Gateway</label>
                    <select
                      value={addonsSettings.smsGatewayProvider}
                      onChange={(e) => setAddonsSettings(prev => ({ ...prev, smsGatewayProvider: e.target.value }))}
                      className="w-full bg-[#111713] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-white outline-none font-sans cursor-pointer"
                    >
                      <option value="Unifonic">Unifonic SMS (المملكة العربية السعودية)</option>
                      <option value="SMSa">SMSa Gateway</option>
                      <option value="Twilio">Twilio Global SMS</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Custom CSS & JS Injection */}
              <div className="bg-[#141B16] border border-white/10 rounded-2xl p-6 space-y-4">
                <div className="flex items-center gap-3 border-b border-white/10 pb-4">
                  <span className="material-symbols-outlined text-[#D4AF37] text-2xl">code</span>
                  <div>
                    <h3 className="font-bold text-white text-sm">أكواد التخصيص المتقدمة (Custom Scripts & Styles)</h3>
                    <p className="text-[11px] text-white/50">إضافة أنماط CSS مخصصة أو سكريبتات تتبع في رأس وتذييل الصفحة</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                  <div>
                    <label className="block font-bold text-white/80 mb-1.5">كود CSS مخصص (Custom CSS Header)</label>
                    <textarea
                      rows={4}
                      value={addonsSettings.customHeaderCss}
                      onChange={(e) => setAddonsSettings(prev => ({ ...prev, customHeaderCss: e.target.value }))}
                      className="w-full bg-[#111713] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-white outline-none font-mono text-[11px]"
                    />
                  </div>
                  <div>
                    <label className="block font-bold text-white/80 mb-1.5">كود JavaScript مخصص (Custom JS Script)</label>
                    <textarea
                      rows={4}
                      value={addonsSettings.customJsScript}
                      onChange={(e) => setAddonsSettings(prev => ({ ...prev, customJsScript: e.target.value }))}
                      className="w-full bg-[#111713] border border-white/15 focus:border-[#D4AF37] rounded-xl px-4 py-2.5 text-white outline-none font-mono text-[11px]"
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="bg-[#D4AF37] hover:bg-[#c5a028] text-[#0F1411] font-bold px-8 py-3 rounded-xl text-xs shadow-lg transition-all cursor-pointer flex items-center gap-2"
              >
                <span className="material-symbols-outlined text-base">save</span>
                <span>حفظ كافة إعدادات الإضافات والتطبيقات</span>
              </button>

            </form>
          </div>
        )}
`;

if (!code.includes('activeTab === "addons"')) {
  code = code.replace('</main>', addonsTabUI + '\n      </main>');
}

// 5. Add Printable Tax Invoice Modal before final `</div>`
const taxInvoiceModalUI = `
      {/* 5. Tax Invoice Modal */}
      {showInvoiceModal && invoiceOrder && (
        <div className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4">
          <div className="bg-white text-slate-900 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 md:p-8 shadow-2xl relative">
            {/* Header controls for screen */}
            <div className="flex justify-between items-center border-b pb-4 mb-6 print:hidden">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-emerald-600 text-2xl">receipt_long</span>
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
                <button
                  onClick={() => setShowInvoiceModal(false)}
                  className="text-slate-400 hover:text-slate-700 p-1"
                >
                  <span className="material-symbols-outlined">close</span>
                </button>
              </div>
            </div>

            {/* Printable Invoice Paper Area */}
            <div id="printable-invoice" className="p-4 bg-white text-slate-900 font-sans" dir="rtl">
              {/* Invoice Top Header */}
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
                  <div className="text-xs text-slate-600">رقم الفاتورة: <span className="font-bold text-slate-900 font-mono">#{invoiceOrder.id}</span></div>
                  <div className="text-xs text-slate-600">تاريخ الإصدار: <span className="font-bold text-slate-900 font-mono">{invoiceOrder.createdAt ? new Date(invoiceOrder.createdAt).toLocaleDateString('ar-SA') : new Date().toLocaleDateString('ar-SA')}</span></div>
                  <div className="text-xs text-slate-600">طريقة الدفع: <span className="font-bold text-slate-900">{invoiceOrder.paymentMethod?.toUpperCase() || "MADA"}</span></div>
                  <div className="text-xs text-slate-600">حالة الفاتورة: <span className="font-bold text-emerald-700">مدفوعة ومعتمدة</span></div>
                </div>
              </div>

              {/* Customer Info Box */}
              <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 mb-6 grid grid-cols-2 gap-4 text-xs">
                <div>
                  <div className="text-slate-400 font-bold mb-1 uppercase tracking-wider text-[10px]">بيانات العميل</div>
                  <div className="font-bold text-slate-800 text-sm mb-0.5">{invoiceOrder.customer?.firstName} {invoiceOrder.customer?.lastName || 'عميل مميز'}</div>
                  <div className="text-slate-600 font-mono">{invoiceOrder.customer?.phone || '0500000000'}</div>
                  <div className="text-slate-600">{invoiceOrder.customer?.email || 'customer@example.com'}</div>
                </div>
                <div>
                  <div className="text-slate-400 font-bold mb-1 uppercase tracking-wider text-[10px]">عنوان التوصيل والشحن</div>
                  <div className="font-bold text-slate-800">{invoiceOrder.customer?.city || 'الرياض'}</div>
                  <div className="text-slate-600">{invoiceOrder.customer?.address || 'المملكة العربية السعودية'}</div>
                </div>
              </div>

              {/* Items Table */}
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
                  {invoiceOrder.items?.map((item, index) => (
                    <tr key={index} className="text-slate-800">
                      <td className="p-3 font-bold">{item.name}</td>
                      <td className="p-3 text-center font-mono font-bold">{item.quantity}</td>
                      <td className="p-3 text-center font-mono">{item.price} ر.س</td>
                      <td className="p-3 text-left font-mono font-bold text-slate-900">{(item.price * item.quantity).toFixed(2)} ر.س</td>
                    </tr>
                  ))}
                </tbody>
              </table>

              {/* Financial Totals */}
              <div className="flex justify-between items-end border-t-2 border-slate-900 pt-4">
                <div className="text-[10px] text-slate-500 max-w-xs space-y-1">
                  <p className="font-bold text-slate-700">شكراً لتسوقكم من متجر إرث الملكي.</p>
                  <p>جميع الأسعار المدونة تشمل ضريبة القيمة المضافة بنسبة 15%.</p>
                  <p className="font-mono text-slate-400 mt-2">VAT NO: 300984726100003</p>
                </div>
                <div className="w-64 space-y-2 text-xs">
                  <div className="flex justify-between text-slate-600">
                    <span>المجموع قبل الضريبة:</span>
                    <span className="font-mono">{((invoiceOrder.total || 0) / 1.15).toFixed(2)} ر.س</span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>ضريبة القيمة المضافة (15%):</span>
                    <span className="font-mono font-bold">{((invoiceOrder.total || 0) - ((invoiceOrder.total || 0) / 1.15)).toFixed(2)} ر.س</span>
                  </div>
                  <div className="flex justify-between text-slate-600">
                    <span>رسوم الشحن والتوصيل:</span>
                    <span className="font-mono text-emerald-700 font-bold">مجاني</span>
                  </div>
                  <div className="flex justify-between border-t border-slate-900 pt-2 text-sm font-black text-slate-900">
                    <span>الإجمالي النهائي:</span>
                    <span className="font-mono text-emerald-800">{invoiceOrder.total} ر.س</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Print Footer Controls */}
            <div className="mt-6 pt-4 border-t border-slate-100 flex justify-end gap-3 print:hidden">
              <button
                onClick={() => window.print()}
                className="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-6 py-2.5 rounded-xl text-xs flex items-center gap-2 cursor-pointer shadow-md"
              >
                <span className="material-symbols-outlined text-base">print</span>
                <span>طباعة الفاتورة الآن</span>
              </button>
              <button
                onClick={() => setShowInvoiceModal(false)}
                className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-bold px-5 py-2.5 rounded-xl text-xs cursor-pointer"
              >
                إغلاق
              </button>
            </div>
          </div>
        </div>
      )}
`;

if (!code.includes('showInvoiceModal && invoiceOrder')) {
  code = code.replace(/(\n\s*<\/div>\s*\);\s*})/, taxInvoiceModalUI + '\n$1');
}

fs.writeFileSync(adminPath, code, 'utf8');
console.log('Appended Admin UI components successfully!');
