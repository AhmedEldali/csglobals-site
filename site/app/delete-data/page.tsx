import type { Metadata } from "next";
import Legal from "../Legal";
import { COMPANY } from "../site";

export const metadata: Metadata = { title: "حذف البيانات | سي إس جلوبال" };

const en = [
  { h: "How to ask", p: [
    `Email ${COMPANY.email} with the Telegram username or phone number you used with CS Global, the request number if you have one, and whether you want all your data deleted or only one request.`,
    "We may ask you to confirm from the same Telegram account or phone number, so we know the request is yours.",
  ] },
  { h: "When it is done", p: [
    "We delete your data within 30 days of confirming your request, and we tell you when it is done.",
  ] },
  { h: "What we delete", p: [
    "Your messages, your contact details, your request records and the documents we hold for you.",
  ] },
  { h: "What we may keep", p: [
    "If the law or an open dispute requires it, we keep only the smallest record needed, such as the record of your consent to send a request to a center, until that requirement ends. Then we delete it or remove what identifies you. We tell you what we kept and why.",
  ] },
  { h: "Service centers", p: [
    "A center you sent a request to holds its own copy so it can deliver the service. We pass your deletion request to that center, and the center deletes its copy under its own obligations.",
  ] },
];

const ar = [
  { h: "كيف تطلب الحذف", p: [
    `راسل ${COMPANY.email} واذكر اسم مستخدم تيليجرام أو رقم الهاتف الذي استخدمته مع سي إس جلوبال، ورقم الطلب إن وُجد، وهل تريد حذف كل بياناتك أم طلباً واحداً فقط.`,
    "قد نطلب منك التأكيد من حساب تيليجرام نفسه أو رقم الهاتف نفسه، لنتأكد أن الطلب منك.",
  ] },
  { h: "متى يتم الحذف", p: [
    "نحذف بياناتك خلال 30 يوماً من تأكيد طلبك، ونبلغك عند الانتهاء.",
  ] },
  { h: "ما الذي نحذفه", p: [
    "رسائلك، وبيانات التواصل معك، وسجلات طلباتك، والمستندات التي نحتفظ بها لك.",
  ] },
  { h: "ما قد نحتفظ به", p: [
    "إذا ألزمنا القانون أو نزاع قائم بذلك، نحتفظ بأقل سجل لازم فقط، مثل سجل موافقتك على إرسال طلب إلى مركز، حتى ينتهي هذا الالتزام. بعدها نحذفه أو نزيل منه ما يدل عليك. ونبلغك بما احتفظنا به وسببه.",
  ] },
  { h: "مراكز الخدمات", p: [
    "المركز الذي أرسلت إليه طلباً يحتفظ بنسخته ليقدّم لك الخدمة. نوصل طلب الحذف إلى ذلك المركز، والمركز يحذف نسخته وفق التزاماته.",
  ] },
];

export default function Page() {
  return <Legal titleEn="Delete your data" titleAr="حذف بياناتك" en={en} ar={ar} />;
}
