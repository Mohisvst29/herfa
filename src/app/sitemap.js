import { getProducts } from "@/utils/db";

export default async function sitemap() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://hirfa.sa";
  
  // Base routes
  const routes = [
    "",
    "/about",
    "/collections",
    "/perfumes",
    "/our-work",
    "/contact",
    "/track-order",
    "/cart",
    "/checkout",
    "/terms",
    "/returns",
    "/shipping-policy"
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date().toISOString(),
    changeFrequency: "daily",
    priority: route === "" ? 1.0 : 0.8,
  }));

  // Dynamic Product routes
  try {
    const products = getProducts() || [];
    const productRoutes = products.map((prod) => ({
      url: `${baseUrl}/product/${prod.id}`,
      lastModified: prod.updatedAt || new Date().toISOString(),
      changeFrequency: "weekly",
      priority: 0.7,
    }));

    return [...routes, ...productRoutes];
  } catch (e) {
    return routes;
  }
}
