import { Tajawal } from "next/font/google";
import { LanguageProvider } from "@/context/LanguageContext";
import DynamicSiteFeatures from "@/components/DynamicSiteFeatures";
import "./globals.css";

const tajawal = Tajawal({
  variable: "--font-tajawal",
  subsets: ["arabic"],
  weight: ["200", "300", "400", "500", "700", "800", "900"],
});

export const metadata = {
  title: "حرفة | Hirfa - كشخة سعودية بروح التراث",
  description: "اكتشفي فخامة التراث السعودي في تصاميم عصرية تجمع بين الأصالة والأناقة في متجر حرفة.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={`${tajawal.variable} bg-[#fcfbf7] text-[#1e2b22] font-body-md antialiased`}
        suppressHydrationWarning
      >
        <LanguageProvider>
          {children}
          <DynamicSiteFeatures />
        </LanguageProvider>
      </body>
    </html>
  );
}