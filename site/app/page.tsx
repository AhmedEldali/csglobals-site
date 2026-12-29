import { Footer, Header } from "./Chrome";
import { COMPANY, LINKS } from "./site";

// Two audiences: people who need a government service, and the approved
// centers that provide it on the platform.
const T = {
  ar: {
    name: COMPANY.nameAr,
    lead: "منصة الخدمات الحكومية في مصر: اطلب خدمتك من مركز معتمد على المنصة، وتابع طلبك حتى يكتمل.",
    doorPublic: "أريد خدمة حكومية", doorCenters: "أنا مركز خدمات",
    publicTitle: "للجمهور: اطلب خدمتك الحكومية",
    publicLead: "بلا طوابير ولا مشاوير: ترسل طلبك ومستنداتك من هاتفك، وينفّذه مركز معتمد على المنصة.",
    publicSteps: [
      "افتح بوت سي إس جلوبال على تيليجرام واختر الخدمة التي تحتاجها.",
      "أرسل بياناتك والمستندات المطلوبة للخدمة.",
      "يستلم مركز معتمد طلبك ويبدأ العمل عليه.",
      "تابع حالة طلبك من البوت حتى يكتمل.",
    ],
    publicCta: "ابدأ على تيليجرام",
    trustTitle: "لماذا سي إس جلوبال",
    trust: [
      "المراكز على المنصة تُراجَع وتُعتمد قبل أن تستقبل الطلبات، وتحمل ترخيصاً سارياً.",
      "تعرف حالة طلبك في كل خطوة، دون أن تتصل أو تذهب.",
      "بياناتك ومستنداتك تصل إلى المركز الذي ينفّذ خدمتك فقط.",
    ],
    centersTitle: "للمراكز المعتمدة",
    centersLead: "سجّل مركزك على المنصة، واستقبل طلبات العملاء في لوحة واحدة، وتابع كل طلب بحالته وسجلّه.",
    centersCta: "تعرّف على المنصة", centersSignup: "سجّل مركزك", centersLogin: "دخول المراكز",
  },
  en: {
    name: COMPANY.nameEn,
    lead: "The government services platform in Egypt: request your service from an approved center on the platform, and follow it until it is done.",
    doorPublic: "I need a government service", doorCenters: "I run a service center",
    publicTitle: "For the public: request your government service",
    publicLead: "No queues, no trips: send your request and documents from your phone, and an approved center on the platform carries it out.",
    publicSteps: [
      "Open the CS Global bot on Telegram and choose the service you need.",
      "Send your details and the documents the service needs.",
      "An approved center receives your request and starts working on it.",
      "Follow your request's status in the bot until it is done.",
    ],
    publicCta: "Start on Telegram",
    trustTitle: "Why CS Global",
    trust: [
      "Centers on the platform are reviewed and approved before they receive requests, and hold a valid licence.",
      "You know your request's status at every step, without calling or going anywhere.",
      "Your details and documents reach only the center that carries out your service.",
    ],
    centersTitle: "For approved centers",
    centersLead: "Register your center on the platform, receive customers' requests in one dashboard, and follow each request with its status and history.",
    centersCta: "About the platform", centersSignup: "Register your center", centersLogin: "Center login",
  },
};

const btn = "rounded-xl px-5 py-3 font-semibold";
const main = `${btn} bg-red-600 text-white hover:bg-red-500`;
const ghost = `${btn} border border-white/30 hover:border-white`;
const h2 = "mt-16 text-2xl font-semibold text-red-500 md:text-3xl";

function Block({ lang }: { lang: "ar" | "en" }) {
  const t = T[lang];
  const ar = lang === "ar";
  const id = (s: string) => (ar ? s : `${s}-en`);
  return (
    <article lang={lang} dir={ar ? "rtl" : "ltr"}>
      {ar && (
        <div className="csg-logo mx-auto mb-8 w-56 md:w-72">
          <img src="/logo.webp" alt="شعار سي إس جلوبال" width={480} height={480} className="h-auto w-full" />
        </div>
      )}
      <h1 className="csg-rise text-center text-3xl font-bold leading-tight md:text-5xl">{t.name}</h1>
      <p className="csg-rise csg-d1 mx-auto mt-5 max-w-2xl text-center text-lg leading-relaxed text-slate-300">{t.lead}</p>
      <div className="csg-rise csg-d2 mt-8 grid gap-3 sm:grid-cols-2">
        <a href={`#${id("public")}`} className={`${main} text-center text-lg`}>{t.doorPublic}</a>
        <a href="/centers" className={`${ghost} text-center text-lg`}>{t.doorCenters}</a>
      </div>

      <section id={id("public")} className="scroll-mt-24">
        <h2 data-reveal className={h2}>{t.publicTitle}</h2>
        <p data-reveal className="mt-4 leading-relaxed text-slate-300">{t.publicLead}</p>
        <ol className="mt-5 grid gap-3 md:grid-cols-2">
          {t.publicSteps.map((s, i) => (
            <li key={s} data-reveal className="flex gap-3 rounded-xl border border-white/10 bg-white/5 p-4 leading-relaxed text-slate-200">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-red-600 text-sm font-bold text-white">{i + 1}</span>
              <span>{s}</span>
            </li>
          ))}
        </ol>
        <div data-reveal className="mt-6"><a href={LINKS.telegram} className={main}>{t.publicCta}</a></div>
      </section>

      <section>
        <h2 data-reveal className={h2}>{t.trustTitle}</h2>
        <ul className="mt-5 grid gap-3 md:grid-cols-3">
          {t.trust.map((s) => (
            <li key={s} data-reveal className="rounded-xl border border-white/10 bg-white/5 p-4 leading-relaxed text-slate-200">{s}</li>
          ))}
        </ul>
      </section>

      <section>
        <h2 data-reveal className={h2}>{t.centersTitle}</h2>
        <p data-reveal className="mt-4 leading-relaxed text-slate-300">{t.centersLead}</p>
        <div data-reveal className="mt-6 flex flex-wrap gap-3">
          <a href="/centers" className={main}>{t.centersCta}</a>
          <a href={LINKS.centerSignup} className={ghost}>{t.centersSignup}</a>
          <a href={LINKS.centerLogin} className={ghost}>{t.centersLogin}</a>
        </div>
      </section>
    </article>
  );
}

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-black font-sans text-white">
      <Header />
      <main className="mx-auto w-full max-w-4xl px-6 py-14">
        <Block lang="ar" />
        <hr className="my-16 border-white/10" />
        <Block lang="en" />
      </main>
      <Footer />
    </div>
  );
}
