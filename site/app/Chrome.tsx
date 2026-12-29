import Link from "next/link";
import { COMPANY, LINKS } from "./site";

export function Header() {
  return (
    <header dir="rtl" className="sticky top-0 z-10 border-b border-white/10 bg-black/85 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <a href="/" className="flex shrink-0 items-center gap-2 text-lg font-bold tracking-tight sm:text-xl">
          <img src="/logo-sm.webp" alt="" width={36} height={36} className="rounded-full" />
          <span className="whitespace-nowrap">سي إس <span className="text-red-500">جلوبال</span></span>
        </a>
        <nav className="flex items-center gap-3 whitespace-nowrap text-sm text-slate-300">
          <a href="/" className="hidden hover:text-white sm:inline">الرئيسية</a>
          <a href="/#public" className="hover:text-white">للجمهور</a>
          <a href="/centers" className="hover:text-white">للمراكز</a>
          <a href={LINKS.centerLogin} className="hidden hover:text-white sm:inline">دخول المراكز</a>
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer dir="rtl" className="mt-auto border-t border-white/10 bg-black/30">
      <div className="mx-auto grid max-w-6xl gap-8 px-6 py-10 text-sm text-slate-400 md:grid-cols-2">
        <div className="space-y-1">
          <p className="font-semibold text-white">{COMPANY.nameAr}</p>
          <p dir="ltr" className="text-right">{COMPANY.nameEn}</p>
          <p>{COMPANY.licenceAr}</p>
          <p>البطاقة الضريبية رقم <bdi dir="ltr">{COMPANY.taxId}</bdi> · السجل التجاري رقم <bdi dir="ltr">{COMPANY.commercialRegistry}</bdi></p>
          <p>{COMPANY.addressAr}</p>
          <p><a href={LINKS.email} className="text-red-500 hover:underline" dir="ltr">{COMPANY.email}</a></p>
          <p>هاتف المركز: <a href={LINKS.phone} className="text-red-500 hover:underline"><bdi dir="ltr">{COMPANY.phone}</bdi></a></p>
          <p>واتساب: <a href={LINKS.whatsapp} className="text-red-500 hover:underline"><bdi dir="ltr">{COMPANY.whatsappNumber}</bdi></a></p>
        </div>
        <div className="flex flex-wrap content-start gap-x-6 gap-y-2 md:justify-end">
          <Link href="/privacy" className="hover:text-white">الخصوصية</Link>
          <Link href="/terms" className="hover:text-white">الشروط</Link>
          <Link href="/delete-data" className="hover:text-white">حذف البيانات</Link>
        </div>
      </div>
      <p className="pb-8 text-center text-xs text-slate-500">© 2026 {COMPANY.nameAr}</p>
    </footer>
  );
}
