import type { PartialTranslation } from "../../message";
import type { messages as source } from "../en/startup";

export const messages = {
  "startup.failedTitle": "Openbot Infinite ishga tushmadi",
  "startup.failedBody":
    "{message}\n\nMahalliy maʼlumotlaringiz tozalanmadi va ustidan yozilmadi. Tiklash bosqichlari uchun nosozliklarni bartaraf etish qoʻllanmasiga qarang.",
  "startup.damagedDataBody":
    "Ushbu kompyuterdagi Openbot Infinite maʼlumotlari shikastlangan va Openbot Infinite ularni ocha olmaydi. Mahalliy maʼlumotlaringiz tozalanmadi va ustidan yozilmadi.\n\nOpenbot Infinite maʼlumotlar jildini oʻchirmang. Qayta urinishdan oldin uning nusxasini oling. Agar Openbot Infinite bir necha urinishdan keyin ham ochilmasa, tiklash oynasi koʻrsatiladi. U yerda diagnostikani eksport qilib, hisobotingiz bilan birga yuborishingiz mumkin.",
  "startup.archiveChangedTitle": "Openbot Infinite fayllari oʻzgartirildi",
  "startup.archiveChangedBody":
    "Boshqa dastur Openbot Infiniteʼning app.asar faylini oʻzgartirdi. Openbot Infinite hozir ishlayapti, ammo undan chiqqaningizdan keyin qayta ochilmaydi.\n\nOpenbot Infiniteʼni tuzatish uchun uni qayta oʻrnating. Mahalliy maʼlumotlaringiz saqlanib qoladi.",
  "startup.archiveChangedDownload": "Openbot Infiniteʼni yuklab olish",
  "startup.filesDamagedBody":
    "Baʼzi Openbot Infinite fayllari shikastlangan yoki yetishmayapti.\n\nOpenbot Infiniteʼni tuzatish uchun uni qayta oʻrnating. Mahalliy maʼlumotlaringiz saqlanib qoladi.",
  "startup.newerDataUpdatingTitle": "Openbot Infinite yangilanmoqda",
  "startup.newerDataUpdatingBody":
    "Maʼlumotlaringiz Openbot Infiniteʼning yangiroq versiyasi tomonidan saqlangan. Openbot Infinite eng soʻnggi versiyani oʻrnatadi va qayta ochiladi.\n\nMahalliy maʼlumotlaringiz tozalanmadi va ustidan yozilmadi.",
  "startup.newerDataTitle": "Eng soʻnggi Openbot Infiniteʼni oʻrnating",
  "startup.newerDataBody":
    "Maʼlumotlaringiz Openbot Infiniteʼning yangiroq versiyasi tomonidan saqlangan va bu versiya ({version}) ularni ocha olmaydi. Maʼlumotlaringizni ochish uchun eng soʻnggi versiyani oʻrnating.\n\nMahalliy maʼlumotlaringiz tozalanmadi va ustidan yozilmadi.",
  "startup.newerDataDownload": "Openbot Infiniteʼni yuklab olish",
  "startup.newerDataGuide": "Qoʻllanmani ochish",
  "startup.newerDataQuit": "Chiqish",
  "startup.newerDataLoopTitle": "Eng soʻnggi Openbot Infinite ochilmadi",
  "startup.newerDataLoopBody":
    "Maʼlumotlaringiz Openbot Infiniteʼning yangiroq versiyasi tomonidan saqlangan va bu versiya ({version}) ularni ocha olmaydi. Openbot Infinite {loopVersion} ketma-ket bir necha marta ochilmasdan toʻxtagani uchun qayta oʻrnatilmadi.\n\n{loopVersion} dan yangiroq versiya chiqqanda uni oʻrnating. Yordam olish uchun qoʻllanmani oching.\n\nMahalliy maʼlumotlaringiz tozalanmadi va ustidan yozilmadi.",
  "startup.missingDataTitle": "Openbot Infinite agentlaringiz va chatlaringizni topa olmadi",
  "startup.missingDataBody":
    "Ushbu kompyuterda Openbot Infiniteʼdan avval foydalanilgandagi agent jildlari mavjud, ammo Openbot Infinite maʼlumotlar fayli yoʻq. Davom etsangiz, Openbot Infinite agentlarsiz va chatlarsiz ishga tushadi. Agent jildlari saqlanib qoladi.\n\nAgar zaxira nusxangiz boʻlsa, avval Openbot Infiniteʼdan chiqing va Openbot Infinite maʼlumotlar jildini tiklang.",
  "startup.missingDataStart": "Boʻsh boshlash",
  "startup.newerDataReleases": "Versiyalarni koʻrsatish",
  "startup.windowBlockedTitle": "Openbot Infinite oʻz oynasini ocha olmadi",
  "startup.windowBlockedBody":
    "Ushbu kompyuterdagi xavfsizlik dasturi Openbot Infinite oynasini bloklagan boʻlishi mumkin. Openbot Infiniteʼning eng soʻnggi versiyasini oʻrnating va qayta ishga tushiring. Agar Openbot Infinite baribir ochilmasa, xavfsizlik dasturingizda Openbot Infinite.exe faylini ishonchli ilova sifatida qoʻshing. Windows Securityʼdagi Smart App Controlʼda buning uchun sozlama yoʻq.\n\nMahalliy maʼlumotlaringiz tozalanmadi va ustidan yozilmadi.",
  "startup.windowBlockedUpdatingBody":
    "Ushbu kompyuterdagi xavfsizlik dasturi Openbot Infinite oynasini bloklagan boʻlishi mumkin. Openbot Infinite eng soʻnggi versiyani oʻrnatadi va qayta ochiladi.\n\nMahalliy maʼlumotlaringiz tozalanmadi va ustidan yozilmadi.",
  "startup.recoveryWindowTitle": "Openbot Infiniteʼni tiklash",
  "startup.recoveryTitle": "Openbot Infinite ochilmadi",
  "startup.recoveryBody": {
    one: "Openbot Infinite {version} ochilishidan oldin ketma-ket {count} marta toʻxtadi. Mahalliy maʼlumotlaringiz tozalanmadi va ustidan yozilmadi.",
    other:
      "Openbot Infinite {version} ochilishidan oldin ketma-ket {count} marta toʻxtadi. Mahalliy maʼlumotlaringiz tozalanmadi va ustidan yozilmadi.",
  },
  "startup.recoveryHint":
    "Qayta urinib koʻring yoki oxirgi marta ochilgan versiyani oʻrnating. Yordam olish uchun diagnostikani eksport qiling va faylni hisobotingiz bilan yuboring.",
  "startup.recoveryHintLatest":
    "Openbot Infinite maʼlumotlaringizni ocha oladigan oldingi versiyani topmadi. Qayta urinib koʻring yoki eng soʻnggi versiyani oʻrnating. Yordam olish uchun diagnostikani eksport qiling va faylni hisobotingiz bilan yuboring.",
  "startup.recoveryHintDamagedData":
    "Ushbu kompyuterdagi Openbot Infinite maʼlumotlari shikastlangan. Openbot Infiniteʼning boshqa versiyasi ham ularni ocha olmaydi. Maʼlumotlar jildini oʻchirmang: uni oching va nusxasini oling. Soʻng diagnostikani eksport qiling va faylni hisobotingiz bilan yuboring.",
  "startup.recoveryRetry": "Qayta urinish",
  "startup.recoveryPreviousVersion": "Oldingi versiyani yuklab olish",
  "startup.recoveryLatestVersion": "Eng soʻnggi versiyani yuklab olish",
  "startup.recoveryExportDiagnostics": "Diagnostikani eksport qilish",
  "startup.recoveryOpenDataFolder": "Maʼlumotlar jildini ochish",
  "startup.recoveryQuit": "Chiqish",
  "startup.recoveryDiagnosticsSaved": "Diagnostika fayli saqlandi.",
  "startup.recoveryActionFailed": "Openbot Infinite bu amalni bajara olmadi.",
  "startup.databaseTitle": "Maʼlumotlaringiz tayyorlanmoqda",
  "startup.databaseBody": "Tugagach, Openbot Infinite oʻzi ochiladi.",
  "startup.databaseReading": "Maʼlumotlaringiz oʻqilmoqda",
  "startup.databaseReadAmount": "{total} dan {read}",
  "startup.databaseUpdating": "Maʼlumotlaringiz ushbu versiya uchun yangilanmoqda",
  "startup.databaseChecking": "Maʼlumotlaringiz shikastlanishga tekshirilmoqda",
} as const satisfies PartialTranslation<typeof source>;
