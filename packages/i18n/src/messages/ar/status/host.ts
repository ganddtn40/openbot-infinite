import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/status/host";

export const messages = {
  "status.host.sessionRecovery":
    "يتعذر على Openbot Infinite قراءة الجلسة المحفوظة. قد تكون حلقة المفاتيح الأصلية مقفلة أو مفقودة. استعد الوصول إليها وأعد تشغيل الخادم قبل تسجيل الدخول مجددًا أو إعادة تعيين الخزنة.",
  "status.host.registered": "تم تسجيل Openbot Infinite هذا للوصول عبر WebRTC.",
  "status.host.keyRotated": "تغيّر مفتاح الخادم. تبقى الأجهزة المقترنة مقترنة.",
  "status.host.identityUpdated": "تم تحديث هوية الخادم.",
  "status.host.starting": "جارٍ تشغيل مضيف WebRTC…",
  "status.host.ready": "Openbot Infinite هذا جاهز لاتصالات WebRTC.",
  "status.host.readyEmailSubject": "خادم Openbot Infinite الخاص بك جاهز",
  "status.host.readyEmailTitle": "خادمك جاهز",
  "status.host.readyEmailInstructions":
    "سجّل الدخول إلى Openbot Infinite باستخدام عنوان البريد الإلكتروني هذا. ثم اختر {name} من قائمة خوادمك.",
  "status.host.readyEmailOpen": "الانتقال إلى Openbot Infinite",
  "status.host.readyEmailHelp": "هل تحتاج إلى مساعدة؟ ردّ على هذه الرسالة.",
  "status.host.readyEmailFooter": "تلقيت هذه الرسالة لأنك طلبت خادمًا مخصصًا.",
  "status.host.computerLinkEmailSubject": "جهّز Openbot Infinite على حاسوبك",
  "status.host.computerLinkEmailIntro": "افتح هذه الرسالة على حاسوبك. هاتفك في انتظاره.",
  "status.host.computerLinkEmailStepInstall": "نزّل Openbot Infinite وثبّته.",
  "status.host.computerLinkEmailStepSignIn": "سجّل الدخول بعنوان البريد الإلكتروني هذا.",
  "status.host.computerLinkEmailStepPhone": "عُد إلى هاتفك. سيتصل تلقائيًا.",
  "status.host.computerLinkEmailDownload": "تنزيل Openbot Infinite",
  "status.host.computerLinkEmailFooter": "تلقيت هذه الرسالة لأنك طلبتها في تطبيق Openbot Infinite على هاتفك.",
  "status.host.signalLost": "لا يمكن للأجهزة الأخرى الوصول إلى Openbot Infinite هذا الآن. سيتصل مرة أخرى.",
  "status.host.stopping": "جارٍ جعل Openbot Infinite هذا خاصًا…",
  "status.host.private": "Openbot Infinite هذا خاص.",
  "status.host.removed": "أُزيل Openbot Infinite هذا من حسابك. انشره مرة أخرى لمشاركته.",
} as const satisfies PartialTranslation<typeof source>;
