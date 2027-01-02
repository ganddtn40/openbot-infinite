import type { PartialTranslation } from "../../message";
import type { messages as source } from "../en/startup";

export const messages = {
  "startup.failedTitle": "تعذّر بدء تشغيل Openbot Infinite",
  "startup.failedBody":
    "{message}\n\nلم تُعَد تعيين بياناتك المحلية ولم يُكتب فوقها. راجع دليل استكشاف الأخطاء وإصلاحها لمعرفة خطوات الاسترداد.",
  "startup.damagedDataBody":
    "بيانات Openbot Infinite على هذا الكمبيوتر تالفة، ولا يستطيع Openbot Infinite فتحها. لم تتم إعادة تعيين بياناتك المحلية أو الكتابة فوقها.\n\nلا تحذف مجلد بيانات Openbot Infinite. أنشئ نسخة منه قبل أن تعيد المحاولة. إذا لم يُفتح Openbot Infinite بعد عدة محاولات، فسيعرض نافذة الاسترداد. هناك يمكنك تصدير بيانات التشخيص وإرسال الملف مع بلاغك.",
  "startup.archiveChangedTitle": "تم تغيير ملفات Openbot Infinite",
  "startup.archiveChangedBody":
    "غيّر برنامج آخر ملف Openbot Infinite المسمى app.asar. يعمل Openbot Infinite الآن، لكنه لن يفتح بعد إنهائه.\n\nلإصلاح Openbot Infinite، ثبّته من جديد. تبقى بياناتك المحلية.",
  "startup.archiveChangedDownload": "تنزيل Openbot Infinite",
  "startup.filesDamagedBody":
    "بعض ملفات Openbot Infinite تالفة أو مفقودة.\n\nلإصلاح Openbot Infinite، ثبّته من جديد. تبقى بياناتك المحلية.",
  "startup.newerDataUpdatingTitle": "جارٍ تحديث Openbot Infinite",
  "startup.newerDataUpdatingBody":
    "حفظ إصدار أحدث من Openbot Infinite بياناتك. يثبّت Openbot Infinite أحدث إصدار ثم يفتح مرة أخرى.\n\nلم تتم إعادة تعيين بياناتك المحلية أو الكتابة فوقها.",
  "startup.newerDataTitle": "ثبّت أحدث إصدار من Openbot Infinite",
  "startup.newerDataBody":
    "حفظ إصدار أحدث من Openbot Infinite بياناتك، ولا يستطيع هذا الإصدار ({version}) فتحها. ثبّت أحدث إصدار لفتح بياناتك.\n\nلم تتم إعادة تعيين بياناتك المحلية أو الكتابة فوقها.",
  "startup.newerDataDownload": "تنزيل Openbot Infinite",
  "startup.newerDataGuide": "فتح الدليل",
  "startup.newerDataQuit": "إنهاء",
  "startup.newerDataLoopTitle": "لم يُفتح أحدث إصدار من Openbot Infinite",
  "startup.newerDataLoopBody":
    "حفظ إصدار أحدث من Openbot Infinite بياناتك، ولا يستطيع هذا الإصدار ({version}) فتحها. توقف Openbot Infinite {loopVersion} قبل أن يُفتح عدة مرات متتالية، لذلك لن يُثبَّت مرة أخرى.\n\nثبّت إصدارًا أحدث من {loopVersion} عندما يتوفر. للحصول على المساعدة، افتح الدليل.\n\nلم تتم إعادة تعيين بياناتك المحلية أو الكتابة فوقها.",
  "startup.missingDataTitle": "يتعذّر على Openbot Infinite العثور على وكلائك ومحادثاتك",
  "startup.missingDataBody":
    "توجد على هذا الكمبيوتر مجلدات وكلاء من استخدام سابق لـ Openbot Infinite، لكن ملف بيانات Openbot Infinite مفقود. إذا تابعت، فسيبدأ Openbot Infinite من دون وكلاء أو محادثات. ستبقى مجلدات الوكلاء.\n\nإذا كانت لديك نسخة احتياطية، فأنهِ Openbot Infinite واستعد مجلد بيانات Openbot Infinite أولًا.",
  "startup.missingDataStart": "البدء فارغًا",
  "startup.newerDataReleases": "عرض الإصدارات",
  "startup.windowBlockedTitle": "تعذّر على Openbot Infinite فتح نافذته",
  "startup.windowBlockedBody":
    "من المحتمل أن برنامج الحماية على هذا الكمبيوتر أوقف نافذة Openbot Infinite. ثبّت أحدث إصدار من Openbot Infinite، ثم شغّله مرة أخرى. إذا لم يفتح Openbot Infinite بعد ذلك، فأضف Openbot Infinite.exe كتطبيق موثوق في برنامج الحماية. لا يحتوي التحكم الذكي في التطبيقات في أمان Windows على إعداد لذلك.\n\nلم تتم إعادة تعيين بياناتك المحلية أو الكتابة فوقها.",
  "startup.windowBlockedUpdatingBody":
    "من المحتمل أن برنامج الحماية على هذا الكمبيوتر أوقف نافذة Openbot Infinite. يثبّت Openbot Infinite أحدث إصدار ثم يفتح مرة أخرى.\n\nلم تتم إعادة تعيين بياناتك المحلية أو الكتابة فوقها.",
  "startup.recoveryWindowTitle": "استرداد Openbot Infinite",
  "startup.recoveryTitle": "لم يُفتح Openbot Infinite",
  "startup.recoveryBody": {
    zero: "توقف Openbot Infinite {version} قبل أن يُفتح {count} مرة متتالية. لم تتم إعادة تعيين بياناتك المحلية أو الكتابة فوقها.",
    one: "توقف Openbot Infinite {version} قبل أن يُفتح مرة واحدة ({count}). لم تتم إعادة تعيين بياناتك المحلية أو الكتابة فوقها.",
    two: "توقف Openbot Infinite {version} قبل أن يُفتح مرتين متتاليتين ({count}). لم تتم إعادة تعيين بياناتك المحلية أو الكتابة فوقها.",
    few: "توقف Openbot Infinite {version} قبل أن يُفتح {count} مرات متتالية. لم تتم إعادة تعيين بياناتك المحلية أو الكتابة فوقها.",
    many: "توقف Openbot Infinite {version} قبل أن يُفتح {count} مرة متتالية. لم تتم إعادة تعيين بياناتك المحلية أو الكتابة فوقها.",
    other:
      "توقف Openbot Infinite {version} قبل أن يُفتح {count} مرة متتالية. لم تتم إعادة تعيين بياناتك المحلية أو الكتابة فوقها.",
  },
  "startup.recoveryHint":
    "أعد المحاولة، أو ثبّت آخر إصدار فُتح. للحصول على المساعدة، صدّر بيانات التشخيص وأرسل الملف مع بلاغك.",
  "startup.recoveryHintLatest":
    "لم يجد Openbot Infinite إصدارًا سابقًا يستطيع فتح بياناتك. أعد المحاولة، أو ثبّت أحدث إصدار. للحصول على المساعدة، صدّر بيانات التشخيص وأرسل الملف مع بلاغك.",
  "startup.recoveryHintDamagedData":
    "بيانات Openbot Infinite على هذا الكمبيوتر تالفة. لا يستطيع إصدار آخر من Openbot Infinite فتحها. لا تحذف مجلد البيانات: افتحه وأنشئ نسخة منه. ثم صدّر بيانات التشخيص وأرسل الملف مع بلاغك.",
  "startup.recoveryRetry": "إعادة المحاولة",
  "startup.recoveryPreviousVersion": "تنزيل الإصدار السابق",
  "startup.recoveryLatestVersion": "تنزيل أحدث إصدار",
  "startup.recoveryExportDiagnostics": "تصدير التشخيص",
  "startup.recoveryOpenDataFolder": "فتح مجلد البيانات",
  "startup.recoveryQuit": "إنهاء",
  "startup.recoveryDiagnosticsSaved": "تم حفظ ملف التشخيص.",
  "startup.recoveryActionFailed": "تعذّر على Openbot Infinite تنفيذ هذا الإجراء.",
  "startup.databaseTitle": "جارٍ تجهيز بياناتك",
  "startup.databaseBody": "سيفتح Openbot Infinite تلقائيًا عند الانتهاء.",
  "startup.databaseReading": "جارٍ قراءة بياناتك",
  "startup.databaseReadAmount": "{read} من {total}",
  "startup.databaseUpdating": "جارٍ تحديث بياناتك لهذا الإصدار",
  "startup.databaseChecking": "جارٍ التحقق من عدم تلف بياناتك",
} as const satisfies PartialTranslation<typeof source>;
