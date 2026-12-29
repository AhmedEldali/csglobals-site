import type { Metadata } from "next";
import { Footer, Header } from "../Chrome";
import { LINKS } from "../site";

export const metadata: Metadata = {
  title: "للمراكز | سي إس جلوبال",
  description: "منصة سي إس جلوبال لمراكز الخدمات في مصر: طلبات العملاء في لوحة واحدة، ومتابعتها حتى تكتمل.",
};

type Copy = {
  title: string; lead: string; how: string; steps: string[]; get: string; gets: string[];
  pricing: string; plans: { h: string; p: string }[]; join: string; joinSteps: string[]; cta: string; bot: string;
  login: string; haveAccount: string; newCenter: string;
};

const AR: Copy = {
  title: "منصة سي إس جلوبال لمراكز الخدمات",
  lead: "طلبات عملائك مرتّبة في لوحة واحدة، وهم يتابعونها حتى تكتمل.",
  how: "كيف تعمل",
  steps: [
    "العميل يفتح بوت مركزك على تيليجرام ويختار الخدمة التي يحتاجها.",
    "يرسل بياناته والمستندات المطلوبة للخدمة.",
    "يصل الطلب إلى لوحة مركزك مع بيانات العميل ومستنداته.",
    "يتابع العميل حالة طلبه، وأنت تحدّثها من لوحتك.",
  ],
  get: "ما يحصل عليه مركزك",
  gets: [
    "لوحة طلبات واحدة: كل طلب بحالته وسجلّه وبيانات العميل.",
    "عملاء من تيليجرام.",
    "إشعار لك عند وصول كل طلب جديد.",
    "بوت باسم مركزك يستقبل عملاءك مباشرة.",
  ],
  pricing: "تجربة مجانية الآن",
  plans: [
    { h: "بلا رسوم خلال التجربة", p: "سجّل مركزك واستقبل طلبات العملاء مجاناً خلال فترة التجربة." },
    { h: "لا رسوم دون علمك", p: "سنعلن الاشتراك لاحقاً، ونبلغك بالسعر قبل أي رسوم. ولك أن تقرر بعدها هل تستمر." },
  ],
  join: "كيف تسجّل مركزك",
  joinSteps: [
    "املأ نموذج التسجيل ببيانات المركز والرخصة.",
    "يراجع فريق سي إس جلوبال الطلب ويعتمد المركز.",
    "أنشئ بوت تيليجرام لمركزك من @BotFather، وألصق رمزه في لوحتك.",
    "أضف خدماتك وساعات العمل وموقعك، وابدأ باستقبال الطلبات.",
  ],
  cta: "سجّل مركزك",
  login: "دخول المراكز",
  haveAccount: "لديك حساب؟ ادخل إلى لوحة مركزك",
  newCenter: "مركز جديد؟ أنشئ حساباً",
  bot: "جرّب بوت سي إس جلوبال",
};

const EN: Copy = {
  title: "CS Global for service centers",
  lead: "Your customers' requests sit in one dashboard, and they follow them until they are done.",
  how: "How it works",
  steps: [
    "The customer opens your center's bot on Telegram and chooses the service they need.",
    "They send their details and the documents the service needs.",
    "The request reaches your dashboard with the customer's details and documents.",
    "The customer follows its status, and you update it from your dashboard.",
  ],
  get: "What your center gets",
  gets: [
    "One requests dashboard: each request with its status, history and customer details.",
    "Customers from Telegram.",
    "A notice to you for every new request.",
    "A bot with your center's name that receives your customers directly.",
  ],
  pricing: "Free trial now",
  plans: [
    { h: "No fees during the trial", p: "Register your center and receive customer requests for free during the trial." },
    { h: "No fees without notice", p: "We will announce a subscription later and tell you the price before any fee. Then you decide whether to continue." },
  ],
  join: "How to register your center",
  joinSteps: [
    "Fill in the registration form with your center and licence details.",
    "The CS Global team reviews it and approves the center.",
    "Create a Telegram bot for your center with @BotFather and paste its token in your dashboard.",
    "Add your services, working hours and location, and start receiving requests.",
  ],
  cta: "Register your center",
  login: "Center login",
  haveAccount: "Have an account? Log in to your dashboard",
  newCenter: "New center? Create an account",
  bot: "Try the CS Global bot",
};

function Block({ c, lang }: { c: Copy; lang: "ar" | "en" }) {
  const h2 = "mt-12 text-2xl font-semibold text-red-500";
  return (
    <article lang={lang} dir={lang === "ar" ? "rtl" : "ltr"}>
      <h1 className="csg-rise text-3xl font-bold leading-tight md:text-4xl">{c.title}</h1>
      <p className="mt-4 text-lg leading-relaxed text-slate-300">{c.lead}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <a href={LINKS.centerLogin} className="rounded-xl bg-red-600 px-5 py-3 font-semibold text-white hover:bg-red-500">{c.login}</a>
        <a href={LINKS.centerSignup} className="rounded-xl border border-white/30 px-5 py-3 font-semibold hover:border-white">{c.newCenter}</a>
        <a href={LINKS.telegram} className="rounded-xl border border-white/30 px-5 py-3 font-semibold hover:border-white">{c.bot}</a>
      </div>

      <h2 className={h2}>{c.how}</h2>
      <ol className="mt-4 grid gap-3 md:grid-cols-2">
        {c.steps.map((s, i) => (
          <li key={s} data-reveal className="flex gap-3 rounded-xl border border-white/10 bg-white/5 p-4 leading-relaxed text-slate-200">
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-red-600 text-sm font-bold text-white">{i + 1}</span>
            <span>{s}</span>
          </li>
        ))}
      </ol>

      <h2 className={h2}>{c.get}</h2>
      <ul className="mt-4 space-y-2">
        {c.gets.map((g) => <li key={g} className="leading-relaxed text-slate-300">• {g}</li>)}
      </ul>

      <h2 className={h2}>{c.pricing}</h2>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {c.plans.map((p) => (
          <div key={p.h} data-reveal className="rounded-xl border border-white/10 bg-white/5 p-5">
            <h3 className="text-lg font-semibold">{p.h}</h3>
            <p className="mt-2 leading-relaxed text-slate-300">{p.p}</p>
          </div>
        ))}
      </div>

      <h2 className={h2}>{c.join}</h2>
      <ol className="mt-4 space-y-2">
        {c.joinSteps.map((s, i) => <li key={s} className="leading-relaxed text-slate-300">{i + 1}. {s}</li>)}
      </ol>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <a href={LINKS.centerSignup} className="inline-block rounded-xl bg-red-600 px-5 py-3 font-semibold text-white hover:bg-red-500">{c.cta}</a>
        <a href={LINKS.centerLogin} className="underline underline-offset-4 hover:text-white">{c.haveAccount}</a>
      </div>
    </article>
  );
}

export default function Page() {
  return (
    <div className="flex min-h-screen flex-col bg-[#030712] font-sans text-white">
      <Header />
      <main className="mx-auto w-full max-w-4xl px-6 py-14">
        <Block c={AR} lang="ar" />
        <hr className="my-16 border-white/10" />
        <Block c={EN} lang="en" />
      </main>
      <Footer />
    </div>
  );
}
