import { Footer, Header } from "./Chrome";
import { UPDATED_AR, UPDATED_EN } from "./site";

export type Section = { h: string; p: string[] };

// Arabic first: csglobals.com serves Egypt.
export default function Legal({ titleEn, titleAr, en, ar }: { titleEn: string; titleAr: string; en: Section[]; ar: Section[] }) {
  return (
    <div className="flex min-h-screen flex-col bg-[#0b1220] font-sans text-white">
      <Header />
      <main className="mx-auto w-full max-w-3xl px-6 py-14">
        <article lang="ar" dir="rtl">
          <h1 className="text-3xl font-bold">{titleAr}</h1>
          <p className="mt-2 text-sm text-slate-500">آخر تحديث: {UPDATED_AR}</p>
          {ar.map((s) => (
            <section key={s.h} className="mt-8">
              <h2 className="text-xl font-semibold text-amber-400">{s.h}</h2>
              {s.p.map((x) => <p key={x} className="mt-3 leading-relaxed text-slate-300">{x}</p>)}
            </section>
          ))}
        </article>
        <hr className="my-14 border-white/10" />
        <article lang="en">
          <h1 className="text-3xl font-bold">{titleEn}</h1>
          <p className="mt-2 text-sm text-slate-500">Last updated: {UPDATED_EN}</p>
          {en.map((s) => (
            <section key={s.h} className="mt-8">
              <h2 className="text-xl font-semibold text-amber-400">{s.h}</h2>
              {s.p.map((x) => <p key={x} className="mt-3 leading-relaxed text-slate-300">{x}</p>)}
            </section>
          ))}
        </article>
      </main>
      <Footer />
    </div>
  );
}
