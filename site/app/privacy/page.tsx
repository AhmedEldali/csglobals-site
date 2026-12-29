import type { Metadata } from "next";
import Legal from "../Legal";
import { COMPANY } from "../site";

export const metadata: Metadata = { title: "سياسة الخصوصية | سي إس جلوبال" };

const ar = [
  { h: "من نحن", p: [`تغطي هذه السياسة موقع csglobals.com وبوت سي إس جلوبال على تيليجرام ومنصة الطلبات التي تديرها ${COMPANY.nameAr}، ${COMPANY.licenceAr}، ${COMPANY.addressAr}. للتواصل: ${COMPANY.email}.`] },
  { h: "ما البيانات التي نجمعها", p: [
    "من العملاء: الاسم، ورقم الهاتف، وبيانات حساب تيليجرام والرسائل التي ترسلها إلى البوت، والخدمة التي تطلبها، والمستندات التي تختار رفعها لهذا الطلب.",
    "من مراكز الخدمات: بيانات المركز والترخيص، والموقع وساعات العمل، وحسابات الموظفين، والإعدادات اللازمة لربط بوت المركز.",
  ] },
  { h: "لماذا نستخدمها", p: [
    "لننفّذ طلبك أو نوصله إلى المركز الذي يقدّم الخدمة، ونطلعك على حالته، ونقدّم الدعم.",
    "لا نبيع البيانات الشخصية، ولا نستخدم مستنداتك في الإعلانات.",
  ] },
  { h: "من يستلم البيانات", p: [
    "المركز الذي يقدّم الخدمة يستلم طلبك ومستنداتك، لأنه ينفّذها.",
    `${COMPANY.providerAr}، التي توفّر التقنية التي تعمل عليها المنصة، وتعالج البيانات نيابة عنا ولأجل تشغيل الخدمة فقط.`,
    "مزوّدو الخدمات الذين يساعدوننا في تشغيل المنصة، مثل الاستضافة وتيليجرام، ومزوّدو الذكاء الاصطناعي حين يكونون مفعّلين، فيعالجون نص الرسالة أو صوتها لفهم ما تحتاجه. المستندات المرفوعة لا تُرسل إلى مزوّدي الذكاء الاصطناعي.",
    "الجهات الرسمية، حين يُلزمنا القانون بذلك.",
  ] },
  { h: "مدة الحفظ", p: [
    "تُحفظ سجلات الطلبات والمستندات المدة اللازمة لإتمام الطلب والوفاء بالالتزامات القانونية، ووفق إعدادات الحفظ لدى المركز، ثم تُحذف.",
  ] },
  { h: "حقوقك", p: [
    `يمكنك طلب الاطلاع على بياناتك الشخصية أو تصحيحها أو حذفها، أو الاعتراض على استخدامها، بمراسلة ${COMPANY.email}. نرد خلال 30 يوماً. هذه الحقوق وفق قانون حماية البيانات الشخصية المصري رقم 151 لسنة 2020. ولحذف بياناتك راجع csglobals.com/delete-data.`,
  ] },
  { h: "الأمان", p: ["الوصول مقصور على الموظفين المخوّلين، والأسرار مخزّنة مشفّرة، ولكل مركز حسابه المستقل."] },
  { h: "التعديلات", p: ["ننشر أي تعديل على هذه السياسة في هذه الصفحة مع تاريخ جديد."] },
];

const en = [
  { h: "Who we are", p: [`This policy covers the csglobals.com website, the CS Global Telegram bot and the requests platform operated by ${COMPANY.nameEn}, ${COMPANY.licenceEn}, ${COMPANY.addressEn}. Contact: ${COMPANY.email}.`] },
  { h: "What we collect", p: [
    "From customers: your name, phone number, Telegram user details and the messages you send the bot, the service you request, and the documents you choose to upload for that request.",
    "From service centers: center and licence details, location and working hours, staff accounts, and the settings needed to connect the center's bot.",
  ] },
  { h: "Why we use it", p: [
    "To carry out your request or pass it to the center that provides the service, keep you updated on its status, and provide support.",
    "We do not sell personal data and we do not use your documents for advertising.",
  ] },
  { h: "Who receives it", p: [
    "The center that provides the service receives your request and documents, because it carries it out.",
    `${COMPANY.providerEn}, which provides the technology the platform runs on, and processes data on our behalf only to run the service.`,
    "Service providers that help us run the platform, such as hosting and Telegram, and, where enabled, AI providers that process the text or voice of a message to understand what you need. Uploaded documents are not sent to AI providers.",
    "Authorities, when the law requires it.",
  ] },
  { h: "How long we keep it", p: [
    "Request records and documents are kept for as long as needed to complete the request and meet legal obligations, and according to the center's retention settings, then deleted.",
  ] },
  { h: "Your rights", p: [
    `You can ask to access, correct or delete your personal data, or object to its use, by emailing ${COMPANY.email}. We reply within 30 days. These rights follow Egypt's Personal Data Protection Law No. 151 of 2020. To delete your data, see csglobals.com/delete-data.`,
  ] },
  { h: "Security", p: ["Access is limited to authorised staff and secrets are stored encrypted. Each center works in its own account."] },
  { h: "Changes", p: ["We will post any change to this policy on this page with a new date."] },
];

export default function Page() {
  return <Legal titleEn="Privacy policy" titleAr="سياسة الخصوصية" en={en} ar={ar} />;
}
