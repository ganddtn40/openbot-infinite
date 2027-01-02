import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/update";

export const messages = {
  "error.update.unsupported": "التحديثات متاحة في إصدارات سطح المكتب المثبّتة.",
  "error.update.notReady": "لا يوجد تحديث جاهز للتثبيت.",
  "error.update.restartFailed": "تعذّر على Openbot Infinite إعادة التشغيل لتثبيت التحديث.",
  "error.update.downloadStalled": "توقف تنزيل التحديث عن الاستجابة. حاول مرة أخرى.",
  "error.update.downloadStopped": "توقف تنزيل التحديث. تحقق من الاتصال بالإنترنت، ثم حاول مرة أخرى.",
  "error.update.downloadNotChecked": "نزّل Openbot Infinite التحديث، لكن تعذّر عليه إنهاء التحقق منه. حاول مرة أخرى.",
  "error.update.installFailed": "تعذّر تثبيت التحديث. أغلق Openbot Infinite وأعد فتحه، ثم حاول مرة أخرى.",
  "error.update.notInstalled": "لم تُثبِّت إعادة التشغيل الأخيرة التحديث. أعد التشغيل للمحاولة مرة أخرى.",
  "error.update.notInstalledAgain":
    "لم يُثبَّت التحديث مرة أخرى. نزّل Openbot Infinite من openbot.run/download وثبّته يدويًا.",
  "error.update.needsAdministrator":
    "لم يتمكن Openbot Infinite من تثبيت التحديث بنفسه، لأن macOS يطلب كلمة مرور المسؤول لاستبدال Openbot Infinite. انقر على «إعادة التشغيل» على هذا الكمبيوتر، ثم أدخل كلمة المرور.",
  "error.update.downloadFailed": "تعذّر تنزيل التحديث. حاول مرة أخرى.",
  "error.update.signatureNotConfirmed":
    "تعذّر على Openbot Infinite التحقق من التحديث. حاول مرة أخرى. إذا استمر هذا الخطأ، نزّل Openbot Infinite من openbot.run/download.",
  "error.update.macSignatureRejected":
    "تعذّر على macOS التحقق من توقيع التحديث. نزّل Openbot Infinite من openbot.run/download وثبّته يدويًا.",
  "error.update.checkFailed": "تعذّر التحقق من وجود تحديثات. حاول مرة أخرى.",
  "error.update.checkStalled": "توقف التحقق من التحديثات عن الاستجابة. حاول مرة أخرى.",
  "error.update.checkOffline": "تعذّر الوصول إلى خدمة التحديث. تحقق من اتصالك بالإنترنت، ثم حاول مرة أخرى.",
  "error.update.checkUnavailable": "لم تستجب خدمة التحديث. سيحاول Openbot Infinite مرة أخرى تلقائيًا خلال بضع دقائق.",
  "error.update.checkUnavailableLater":
    "لم تستجب خدمة التحديث. سيحاول Openbot Infinite مرة أخرى تلقائيًا خلال ساعة تقريبًا.",
  "error.update.checkNoRelease":
    "لم يُعثر على تحديث منشور لهذه المنصة. سيحاول Openbot Infinite مرة أخرى تلقائيًا خلال بضع دقائق.",
  "error.update.checkNoReleaseLater":
    "لم يُعثر على تحديث منشور لهذه المنصة. سيحاول Openbot Infinite مرة أخرى تلقائيًا خلال ساعة تقريبًا.",
  "error.update.managedByNix": "يثبّت Nix التحديثات لهذه النسخة من Openbot Infinite. حدّثها باستخدام Nix.",
  "error.update.managedByHost": "يثبّت المضيف التحديثات على جهاز Mac هذا. يبقى التحديث جاهزًا حتى تُجرى صيانة المضيف.",
  "error.update.siblingSession":
    "لا تزال جلسة Openbot Infinite أخرى تعمل من هذا التطبيق. أوقف Openbot Infinite في كل حسابات مستخدمي macOS الأخرى أولًا، ثم ثبّت التحديث مرة أخرى.",
  "error.update.siblingSessionSameAccount":
    "لا تزال عملية Openbot Infinite أخرى تعمل في حساب المستخدم هذا. أغلقها، ثم ثبّت التحديث مرة أخرى.",
  "error.update.siblingCheckFailed": "تعذّر التحقق من جلسات Openbot Infinite الأخرى. حاول مرة أخرى قبل التثبيت.",
  "error.update.readOnlyLocation":
    "لا يمكن لـ Openbot Infinite تثبيت التحديثات من هذا الموقع. أغلق Openbot Infinite. في Finder، اسحب Openbot Infinite إلى مجلد التطبيقات (إذا كان موجودًا هناك بالفعل، فاسحبه خارجه ثم أعده إليه). ثم افتح Openbot Infinite وثبّت التحديث مرة أخرى.",
  "error.update.appImageMissing":
    "لا يستطيع Openbot Infinite تثبيت التحديث لأن ملف AppImage الخاص به نُقل أو أُعيدت تسميته أو استُبدل. أغلق Openbot Infinite، ثم افتح ملف AppImage مرة أخرى.",
  "error.update.appImageReadOnly":
    "لا يستطيع Openbot Infinite تثبيت التحديثات في مجلد ملف AppImage الخاص به. أغلق Openbot Infinite، وانقل ملف AppImage إلى مجلد داخل مجلدك الرئيسي، ثم افتحه وثبّت التحديث مرة أخرى.",
  "error.update.remoteDisabled": "التحديثات من مسؤولي الخوادم معطّلة على هذا الحاسوب.",
  "error.update.restartStarted": "يعيد Openbot Infinite التشغيل بالفعل لتثبيت التحديث.",
  "error.update.alreadyRestarting": "يعيد Openbot Infinite التشغيل بالفعل.",
} as const satisfies PartialTranslation<typeof source>;
