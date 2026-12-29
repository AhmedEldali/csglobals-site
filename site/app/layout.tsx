import type { Metadata } from "next";
import "./globals.css";
import Reveal from "./Reveal";

export const metadata: Metadata = {
  icons: { icon: "/icon.png" },
  title: "سي إس جلوبال للخدمات الحكومية | CS Global Government Services",
  description: "اطلب خدمتك الحكومية من مركز معتمد في مصر، وتابع طلبك حتى يكتمل. CS Global Government Services, Egypt.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl" className="h-full antialiased">
      <head>
        <link rel="stylesheet" href="/fonts/cairo.css" />
      </head>
      <body className="min-h-full flex flex-col">{children}<Reveal /></body>
    </html>
  );
}
