import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/update";

export const messages = {
  "error.update.unsupported": "Yangilanishlar oʻrnatilgan kompyuter versiyalarida mavjud.",
  "error.update.notReady": "Yangilanish oʻrnatishga tayyor emas.",
  "error.update.restartFailed": "Openbot Infinite yangilanishni oʻrnatish uchun qayta ishga tusha olmadi.",
  "error.update.downloadStalled": "Yangilanishni yuklab olish javob bermay qoʻydi. Qayta urinib koʻring.",
  "error.update.downloadStopped":
    "Yangilanishni yuklab olish toʻxtadi. Internet aloqasini tekshirib, qayta urinib koʻring.",
  "error.update.downloadNotChecked":
    "Openbot Infinite yangilanishni yuklab oldi, lekin tekshiruvni yakunlay olmadi. Qayta urinib koʻring.",
  "error.update.installFailed":
    "Yangilanishni oʻrnatib boʻlmadi. Openbot Infinite ilovasidan chiqib, qayta oching, soʻngra yana urinib koʻring.",
  "error.update.notInstalled":
    "Oxirgi qayta ishga tushirishda yangilanish oʻrnatilmadi. Qayta urinish uchun qayta ishga tushiring.",
  "error.update.notInstalledAgain":
    "Yangilanish yana oʻrnatilmadi. Openbot Infinite ilovasini openbot.run/download sahifasidan yuklab olib, qoʻlda oʻrnating.",
  "error.update.needsAdministrator":
    "Openbot Infinite yangilanishni mustaqil oʻrnata olmadi, chunki macOS Openbot Infinite ilovasini almashtirish uchun administrator parolini soʻraydi. Ushbu kompyuterda Qayta ishga tushirish tugmasini bosing, soʻngra parolni kiriting.",
  "error.update.downloadFailed": "Yangilanishni yuklab olib boʻlmadi. Qayta urinib koʻring.",
  "error.update.signatureNotConfirmed":
    "Openbot Infinite yangilanishni tasdiqlay olmadi. Qayta urinib koʻring. Agar bu xato davom etsa, Openbot Infinite ilovasini openbot.run/download sahifasidan yuklab oling.",
  "error.update.macSignatureRejected":
    "macOS yangilanish imzosini tasdiqlay olmadi. Openbot Infinite ilovasini openbot.run/download sahifasidan yuklab olib, qoʻlda oʻrnating.",
  "error.update.checkFailed": "Yangilanishlarni tekshirib boʻlmadi. Qayta urinib koʻring.",
  "error.update.checkStalled": "Yangilanishlarni tekshirish javob bermay qoʻydi. Qayta urinib koʻring.",
  "error.update.checkOffline":
    "Yangilanish xizmatiga ulanib boʻlmadi. Internet aloqangizni tekshirib, qayta urinib koʻring.",
  "error.update.checkUnavailable":
    "Yangilanish xizmati javob bermadi. Openbot Infinite bir necha daqiqadan keyin oʻzi qayta urinib koʻradi.",
  "error.update.checkUnavailableLater":
    "Yangilanish xizmati javob bermadi. Openbot Infinite taxminan bir soatdan keyin oʻzi qayta urinib koʻradi.",
  "error.update.checkNoRelease":
    "Ushbu platforma uchun nashr qilingan yangilanish topilmadi. Openbot Infinite bir necha daqiqadan keyin oʻzi qayta urinib koʻradi.",
  "error.update.checkNoReleaseLater":
    "Ushbu platforma uchun nashr qilingan yangilanish topilmadi. Openbot Infinite taxminan bir soatdan keyin oʻzi qayta urinib koʻradi.",
  "error.update.managedByNix":
    "Ushbu Openbot Infinite nusxasi uchun yangilanishlarni Nix oʻrnatadi. Uni Nix orqali yangilang.",
  "error.update.managedByHost":
    "Ushbu Mac qurilmasida yangilanishlarni xost oʻrnatadi. Xost texnik xizmati ishga tushgunicha yangilanish tayyor holda turadi.",
  "error.update.siblingSession":
    "Ushbu ilovadan boshqa bir Openbot Infinite seansi hali ham ishlamoqda. Avval boshqa barcha macOS foydalanuvchi hisoblarida Openbot Infinite ilovasini toʻxtating, soʻngra yangilanishni qayta oʻrnating.",
  "error.update.siblingSessionSameAccount":
    "Ushbu foydalanuvchi hisobida boshqa bir Openbot Infinite jarayoni hali ham ishlamoqda. Undan chiqing, soʻngra yangilanishni qayta oʻrnating.",
  "error.update.siblingCheckFailed":
    "Boshqa Openbot Infinite seanslarini tekshirib boʻlmadi. Oʻrnatishdan oldin qayta urinib koʻring.",
  "error.update.readOnlyLocation":
    "Openbot Infinite ushbu joylashuvdan yangilanishlarni oʻrnata olmaydi. Openbot Infinite ilovasidan chiqing. Finder oynasida Openbot Infinite ilovasini Applications jildiga tortib oʻtkazing (agar u allaqachon oʻsha yerda boʻlsa, tashqariga olib qayta ichkariga qoʻying). Soʻngra Openbot Infinite ilovasini ochib, yangilanishni qayta oʻrnating.",
  "error.update.appImageMissing":
    "Openbot Infinite yangilanishni oʻrnata olmayapti, chunki uning AppImage fayli koʻchirilgan, nomi oʻzgartirilgan yoki almashtirilgan. Openbot Infinite ilovasidan chiqing, soʻngra AppImage faylini qayta oching.",
  "error.update.appImageReadOnly":
    "Openbot Infinite oʻzining AppImage fayli joylashgan jildda yangilanishlarni oʻrnata olmaydi. Openbot Infinite ilovasidan chiqing, AppImage faylini uy jildingizdagi biror jildga koʻchiring, soʻngra uni ochib yangilanishni qayta oʻrnating.",
  "error.update.remoteDisabled": "Ushbu kompyuterda server adminlari tomonidan yangilash oʻchirilgan.",
  "error.update.restartStarted": "Openbot Infinite yangilanishni oʻrnatish uchun allaqachon qayta ishga tushmoqda.",
  "error.update.alreadyRestarting": "Openbot Infinite allaqachon qayta ishga tushmoqda.",
} as const satisfies PartialTranslation<typeof source>;
