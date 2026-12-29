import { Footer, Header } from "./Chrome";
import { COMPANY, LINKS } from "./site";

const STEPS_AR = [
  "افتح بوت سي إس جلوبال على تيليجرام واختر الخدمة التي تحتاجها.",
  "أرسل بياناتك والمستندات المطلوبة للخدمة.",
  "يستلم المركز طلبك ويبدأ العمل عليه.",
  "تابع حالة طلبك من البوت حتى يكتمل.",
];
const STEPS_EN = [
  "Open the CS Global bot on Telegram and choose the service you need.",
  "Send your details and the documents the service needs.",
  "The center receives your request and starts working on it.",
  "Follow your request's status in the bot until it is done.",
];

function Steps({ items }: { items: string[] }) {
  return (
    <ol className="mt-4 grid gap-3 md:grid-cols-2">
      {items.map((s, i) => (
        <li key={s} data-reveal className="flex gap-3 rounded-xl border border-white/10 bg-white/5 p-4 leading-relaxed text-slate-200">
          <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-red-600 text-sm font-bold text-white">{i + 1}</span>
          <span>{s}</span>
        </li>
      ))}
    </ol>
  );
}

const btn = "rounded-xl px-5 py-3 font-semibold";
const main = `${btn} bg-red-600 text-white hover:bg-red-500`;
const ghost = `${btn} border border-white/30 hover:border-white`;
const h2 = "mt-14 text-2xl font-semibold text-red-500";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-black font-sans text-white">
      <Header />
      <main className="mx-auto w-full max-w-4xl px-6 py-14">
        <article lang="ar" dir="rtl">
          <div className="csg-logo mx-auto mb-8 w-56 md:w-72">
            <img src="/logo.webp" alt="شعار سي إس جلوبال" width={480} height={480} className="h-auto w-full" />
          </div>
          <h1 className="csg-rise text-center text-3xl font-bold leading-tight md:text-5xl">{COMPANY.nameAr}</h1>
          <p className="csg-rise csg-d1 mt-5 text-center text-lg leading-relaxed text-slate-300">
            اطلب خدمتك الحكومية من مركز معتمد، وأرسل مستنداتك، وتابع طلبك حتى يكتمل، كل ذلك من تيليجرام.
          </p>
          <div className="csg-rise csg-d2 mt-7 flex flex-wrap justify-center gap-3">
            <a href={LINKS.telegram} className={main}>ابدأ على تيليجرام</a>
            <a href="/centers" className={ghost}>لمراكز الخدمات</a>
          </div>

          <h2 data-reveal className={h2}>كيف تعمل</h2>
          <Steps items={STEPS_AR} />

          <h2 data-reveal className={h2}>لمراكز الخدمات</h2>
          <p data-reveal className="mt-4 leading-relaxed text-slate-300">
            سجّل مركزك على المنصة، واستقبل طلبات العملاء في لوحة واحدة، وتابع كل طلب بحالته وسجلّه.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href="/centers" className={main}>تعرّف على المنصة</a>
            <a href={LINKS.centerSignup} className={ghost}>سجّل مركزك</a>
          </div>
        </article>

        <hr className="my-16 border-white/10" />

        <article lang="en" dir="ltr">
          <h1 className="text-3xl font-bold leading-tight">{COMPANY.nameEn}</h1>
          <p className="mt-4 text-lg leading-relaxed text-slate-300">
            Request a government service from a licensed center, send your documents and follow your request until it is done, all on Telegram.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href={LINKS.telegram} className={main}>Start on Telegram</a>
            <a href="/centers" className={ghost}>For service centers</a>
          </div>
          <h2 data-reveal className={h2}>How it works</h2>
          <Steps items={STEPS_EN} />
        </article>
      </main>
      <Footer />
    </div>
  );
}
