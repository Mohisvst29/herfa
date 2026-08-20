export default function robots() {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://hirfa.sa";
  
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/admin", "/api/admin/", "/checkout/"],
    },
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
