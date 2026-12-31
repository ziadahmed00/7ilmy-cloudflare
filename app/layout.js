import "./globals.css";
export const viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };
export const metadata = { title: "7ILMY Hair Stylist", description: "احجز ميعادك: في البيت أو في المحل" };
export default function Layout({ children }) {
  return (
    <html lang="ar-EG" dir="rtl">
      <head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Tajawal:wght@400;500;800&family=Reem+Kufi:wght@700&display=swap" /></head>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
