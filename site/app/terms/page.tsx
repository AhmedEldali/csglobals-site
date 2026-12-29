import type { Metadata } from "next";
import Legal from "../Legal";
import { COMPANY } from "../site";

export const metadata: Metadata = { title: "شروط الاستخدام | سي إس جلوبال" };

const ar = [
  { h: "عن هذه الشروط", p: [`تنطبق هذه الشروط على موقع csglobals.com وبوت سي إس جلوبال ومنصة الطلبات التي تقدّمها ${COMPANY.nameAr}. باستخدامك لها فإنك توافق على هذه الشروط.`] },
  { h: "دورنا", p: [
    "نستقبل طلبات الخدمات الحكومية وننفّذها أو نوصلها إلى مركز الخدمة المختص، ونتيح لك متابعتها.",
    "لا نضمن قرار أي جهة حكومية، ومدة إنجاز الخدمة ورسومها الحكومية تحددها الجهة المختصة.",
  ] },
  { h: "العملاء", p: [
    "قدّم بيانات صحيحة، ولا ترفع إلا مستندات تخصّك أو مخوّلاً بمشاركتها.",
    "رسوم الخدمة تُبلَّغ بها قبل تنفيذها، وتُدفع للمركز الذي ينفّذها.",
  ] },
  { h: "مراكز الخدمات", p: [
    "يجب أن يحمل المركز ترخيصاً سارياً، وأن يقدّم بيانات صحيحة، وأن يتعامل مع بيانات العملاء وفق القانون، وأن يقدّم الخدمات التي يعرضها.",
    "يحق لنا إيقاف أي مركز يخالف هذه الشروط.",
  ] },
  { h: "الاستخدام المقبول", p: ["لا تسئ استخدام المنصة، ولا ترسل محتوى مخالفاً للقانون، ولا تحاول الوصول إلى بيانات مستخدمين آخرين، ولا تعطّل الخدمة."] },
  { h: "المسؤولية", p: [
    "نعمل على أن تبقى المنصة متاحة ودقيقة، لكن لا نضمن أن تعمل دون انقطاع دائماً. وفي الحدود التي يسمح بها القانون، لا نتحمّل مسؤولية الخسائر غير المباشرة.",
  ] },
  { h: "القانون", p: ["تخضع هذه الشروط لقوانين جمهورية مصر العربية، وتختص المحاكم المصرية بالنزاعات."] },
  { h: "التواصل", p: [`لأي سؤال عن هذه الشروط: ${COMPANY.email}.`] },
];

const en = [
  { h: "About these terms", p: [`These terms apply to the csglobals.com website, the CS Global bot and the requests platform provided by ${COMPANY.nameEn}. By using them you accept these terms.`] },
  { h: "Our role", p: [
    "We receive requests for government services and carry them out or pass them to the competent service center, and let you follow them.",
    "We do not guarantee the decision of any government authority; processing times and government fees are set by the competent authority.",
  ] },
  { h: "Customers", p: [
    "Give accurate information and upload only documents that are yours or that you are authorised to share.",
    "You are told the service fee before the service is carried out, and you pay it to the center that carries it out.",
  ] },
  { h: "Service centers", p: [
    "Centers must hold a valid licence, provide accurate details, handle customers' data lawfully and deliver the services they list.",
    "We may suspend a center that breaks these terms.",
  ] },
  { h: "Acceptable use", p: ["Do not misuse the platform, send unlawful content, try to access other users' data, or disrupt the service."] },
  { h: "Liability", p: [
    "We work to keep the platform available and accurate but cannot promise it will always be uninterrupted. To the extent the law allows, we are not liable for indirect losses.",
  ] },
  { h: "Law", p: ["These terms are governed by the laws of the Arab Republic of Egypt, and disputes go to the Egyptian courts."] },
  { h: "Contact", p: [`Questions about these terms: ${COMPANY.email}.`] },
];

export default function Page() {
  return <Legal titleEn="Terms of use" titleAr="شروط الاستخدام" en={en} ar={ar} />;
}
