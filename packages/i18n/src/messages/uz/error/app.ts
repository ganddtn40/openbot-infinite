import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/app";

export const messages = {
  "error.app.externalLinkProtocol": "Tashqi brauzerda faqat HTTP(S) havolalari ochilishi mumkin.",
  "error.app.notificationsUnsupported": "Bu tizim ish stoli bildirishnomalarini qoʻllab-quvvatlamaydi.",
  "error.app.notificationSettingsMissing": "Bu tizimda bildirishnoma sozlamalari sahifasi mavjud emas.",
  "error.app.notReady": "Openbot Infinite tayyor emas.",
  "error.app.macSecureStorageUnavailable": "macOS xavfsiz xotirasi mavjud emas.",
  "error.app.secretStorageUnavailable": "Tizim maxfiy xotirasi mavjud emas.",
  "error.app.remoteIdentityUnavailable": "Masofaviy xost identifikatori mavjud emas.",
  "error.app.iceServersMissing": "Remote Signal hali ICE serverlarini taqdim etmadi.",
  "error.app.finishLocalTest": "Ekranlarni almashtirishdan oldin mahalliy testni yakunlang.",
  "error.app.windowBlockedBySecuritySoftware":
    "Bu kompyuterdagi xavfsizlik dasturi Openbot Infinite oynasini toʻxtatgan boʻlishi mumkin. Xavfsizlik dasturingizda, masalan Kaspersky da, Openbot Infinite.exe faylini ishonchli ilova sifatida qoʻshing. Soʻng Openbot Infinite dasturini qayta ishga tushiring.",
  "error.app.fileWindowUnavailable":
    "Openbot Infinite fayl oynasini ocha olmaydi, chunki bu Linux ish stoli uning uchun tasvirlarni yuklay olmaydi. bubblewrap dasturini oʻrnating yoki tiklang hamda fayl tanlagichli ish stoli portalini, masalan xdg-desktop-portal-gtk ni oʻrnating. Soʻng Openbot Infinite dasturini qayta ishga tushiring.",
} as const satisfies PartialTranslation<typeof source>;
