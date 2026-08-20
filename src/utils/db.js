import { defaultProducts } from "../data/products";

// Initial mock orders to make the admin panel look nice on first load
const initialOrders = [
  {
    id: "ERTH-1024",
    customer: {
      firstName: "سارة",
      lastName: "الأحمد",
      email: "sara@example.com",
      phone: "+966 50 123 4567",
      address: "حي النخيل، شارع التخصصي",
      city: "riyadh"
    },
    items: [
      { name: "جلابية نجد الفاخرة", price: 1200, quantity: 1, image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBNL2DMB5RVBoyrxmqo0O2YYoqaIbSx_kIMSg1RXzcIhs_6ykQ26zyIXpp3E9cAaJ_aJhQ5eEpFnwcjhkJOY4zQNnTsTdAMGmpGukWQZ0P4A4_-wrhdtOukf-OEN7nEZw8mxrnLqaWvmFEXw-f0v9DCoGz6tX_0rgI5dD5t-qYGLMYKO95Cp0SqLwfMS_ocpVjmeoHiw75kDE-CO-3B8aOn57RsLoD1V51Vzx1EQZpWJLp4VXPhdKiHMdr7zcnCqmAwDOFXYsFkmBk" }
    ],
    subtotal: 1200,
    shipping: 0,
    vat: 180,
    total: 1380,
    status: "delivered", // pending, shipped, delivered
    date: "2026-07-10T14:30:00.000Z",
    paymentMethod: "credit"
  },
  {
    id: "ERTH-1025",
    customer: {
      firstName: "فاطمة",
      lastName: "العتيبي",
      email: "fatima@example.com",
      phone: "+966 55 987 6543",
      address: "حي الروضة، شارع خالد بن الوليد",
      city: "jeddah"
    },
    items: [
      { name: "عطر مسك \"حرفة\"", price: 450, quantity: 2, image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCrYP3YN8jQxj7wVOk7D010uNrfEXF4iBZGqwRFKJR_NNHF0gmIy0SDVMhKSgOvcbi80sgi-ZeMhWHLg9qdCCzbFfJ_8DL9UmM7F_tRu91VXVj7Lx1aEy4TFnw30OhkdIixGM9ym2a5_dxS-blteKVmgEp2rOf2qJJEFzgrl2bpX5HFl1kGv9mQA4cjS9XLdNPQGrdcl_E9S9ixm9N43YSuXdAOieY3SHDE9c5wEQx1XO9jpJeZd9-9T-cIzy6k9IgLThJsv-bCVvQ" }
    ],
    subtotal: 900,
    shipping: 35,
    vat: 135,
    total: 1070,
    status: "shipped",
    date: "2026-07-11T09:15:00.000Z",
    paymentMethod: "mada"
  }
];

export function initializeDB() {
  if (typeof window === "undefined") return;

  const existingProducts = localStorage.getItem("products");
  if (!existingProducts) {
    localStorage.setItem("products", JSON.stringify(defaultProducts));
  } else {
    try {
      const parsed = JSON.parse(existingProducts);
      let updated = false;
      const newProducts = parsed.map(p => {
        const def = defaultProducts.find(d => d.id === p.id);
        if (def && (!p.enDescription || p.enDescription !== def.enDescription || p.enName !== def.enName)) {
          updated = true;
          return { ...p, enName: def.enName, enDescription: def.enDescription };
        }
        return p;
      });
      if (updated) {
        localStorage.setItem("products", JSON.stringify(newProducts));
      }
    } catch (e) {
      localStorage.setItem("products", JSON.stringify(defaultProducts));
    }
  }

  if (!localStorage.getItem("orders")) {
    localStorage.setItem("orders", JSON.stringify(initialOrders));
  }
}

export function getProducts() {
  if (typeof window === "undefined") return defaultProducts;
  initializeDB();
  const products = localStorage.getItem("products");
  return products ? JSON.parse(products) : defaultProducts;
}

export function saveProducts(products) {
  if (typeof window === "undefined") return;
  localStorage.setItem("products", JSON.stringify(products));
  window.dispatchEvent(new Event("productsUpdated"));
}

export function getOrders() {
  if (typeof window === "undefined") return initialOrders;
  initializeDB();
  const orders = localStorage.getItem("orders");
  return orders ? JSON.parse(orders) : initialOrders;
}

export function saveOrders(orders) {
  if (typeof window === "undefined") return;
  localStorage.setItem("orders", JSON.stringify(orders));
  window.dispatchEvent(new Event("ordersUpdated"));
}

export function addOrder(orderDetails) {
  if (typeof window === "undefined") return null;
  initializeDB();
  const orders = getOrders();
  
  // Generate next order ID
  let nextIdNum = 1026;
  if (orders.length > 0) {
    const ids = orders.map(o => parseInt(o.id.replace("ERTH-", ""), 10)).filter(num => !isNaN(num));
    if (ids.length > 0) {
      nextIdNum = Math.max(...ids) + 1;
    }
  }
  
  const newOrder = {
    id: `ERTH-${nextIdNum}`,
    customer: orderDetails.customer,
    items: orderDetails.items,
    subtotal: orderDetails.subtotal,
    shipping: orderDetails.shipping,
    vat: orderDetails.vat,
    total: orderDetails.total,
    status: "pending",
    date: new Date().toISOString(),
    paymentMethod: orderDetails.paymentMethod || "credit"
  };
  
  orders.push(newOrder);
  saveOrders(orders);
  return newOrder;
}
