import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/status/messaging";

export const messages = {
  "status.messaging.working": "جارٍ العمل على ذلك…",
  "status.messaging.queued": "في الانتظار حتى ينتهي طلب سابق. ستصل الإجابة هنا.",
  "status.messaging.busy": "هناك طلبات كثيرة جدًا في الانتظار. أعد المحاولة لاحقًا.",
  "status.messaging.requestRefused":
    "لم تصل رسالة من {name} إلى الوكيل لأن طلبات كثيرة جدًا كانت في الانتظار. أرسلها مرة أخرى عندما يصبح الوكيل متاحًا.",
  "status.messaging.failed": "تعذّر على Openbot Infinite إنهاء هذا الطلب. التفاصيل لدى مضيف Openbot Infinite.",
  "status.messaging.stalled":
    "لم يُظهر الوكيل أي تقدّم لمدة طويلة، لذا أنهى Openbot Infinite هذا الطلب. أرسل الرسالة مرة أخرى.",
  "status.messaging.noAnswer": "انتهى Openbot Infinite دون إجابة مكتوبة.",
  "status.messaging.answerNotPosted":
    "أنهى الوكيل عمله، لكن Openbot Infinite لم يتمكن من التأكد من نشر الإجابة هنا. إذا لم ترها، أرسل رسالتك مرة أخرى.",
  "status.messaging.answerNotConfirmed":
    "لم يتمكن Openbot Infinite من التأكد من نشر هذه الإجابة، لذا قد لا يكون الشخص قد استلمها.",
  "status.messaging.noAgent": "لا يوجد وكيل يستطيع الإجابة هنا بعد. أضف Slack Orchestrator في Openbot Infinite.",
  "status.messaging.delegated": "يعمل زميل على ذلك. ستصل الإجابة هنا.",
  "status.messaging.delegatedBehindOtherWork": "سيبدأ زميل العمل على ذلك بعد إنهاء عمله الحالي. ستصل الإجابة هنا.",
  "status.messaging.delegatedTo": "يعمل زميل العمل {agent} على ذلك. ستصل الإجابة هنا.",
  "status.messaging.delegatedToBusy": "سيبدأ زميل العمل {agent} العمل على ذلك بعد إنهاء عمله الحالي. ستصل الإجابة هنا.",
  "status.messaging.stopped": "تم الإيقاف.",
  "status.messaging.stop": "إيقاف",
  "status.messaging.approvalTitle": "يطلب Openbot Infinite الموافقة للمتابعة.",
  "status.messaging.approvalTitleTeammate": "يطلب الزميل {agent} الموافقة للمتابعة.",
  "status.messaging.approvalCommand": "تشغيل أمر",
  "status.messaging.approvalFileChange": "تغيير الملفات",
  "status.messaging.approvalPermissions": "الحصول على أذونات إضافية",
  "status.messaging.approve": "موافقة",
  "status.messaging.deny": "رفض",
  "status.messaging.approvedBy": "وافق عليه {user}.",
  "status.messaging.deniedBy": "رفضه {user}.",
  "status.messaging.answeredOnHost": "تمت الإجابة على مضيف Openbot Infinite.",
  "status.messaging.requestInactive": "لم يعد هذا الطلب نشطًا.",
  "status.messaging.onlyRequester": "لا يستطيع فعل ذلك إلا {user}. يستطيع مضيف Openbot Infinite أيضًا الإجابة.",
  "status.messaging.hostOnly": "لا يستطيع الإجابة على هذا الطلب إلا مضيف Openbot Infinite.",
  "status.messaging.approvalTooLong":
    "هذا الطلب أطول من أن يُعرض هنا. اقرأه كاملًا في Openbot Infinite على مضيف Openbot Infinite للسماح به.",
  "status.messaging.filesSkipped": "لم تُرسَل بعض الملفات: {names}.",
  "status.messaging.orchestratorName": "Slack Orchestrator",
  "status.messaging.orchestratorTitle": "يجيب في Slack ويسأل الفريق",
  "status.messaging.discordNoAgent":
    "لا يوجد وكيل يستطيع الإجابة هنا بعد. أضف Discord Orchestrator في Openbot Infinite.",
  "status.messaging.discordOrchestratorName": "Discord Orchestrator",
  "status.messaging.discordOrchestratorTitle": "يجيب في Discord ويسأل الفريق",
  "status.messaging.integrationsSection": "التكاملات",
  "status.messaging.signInReceived": "استلم Openbot Infinite تثبيت Slack. يمكنك إغلاق علامة التبويب هذه.",
  "status.messaging.signInUnknown": "لم يبدأ Openbot Infinite تثبيت Slack هذا. ابدأه مرة أخرى في Openbot Infinite.",
  "status.messaging.telegramNoAgent":
    "لا يوجد وكيل يستطيع الإجابة هنا بعد. في Openbot Infinite، افتح المتجر > التطبيقات > Telegram وانقر على إضافة وكيل.",
  "status.messaging.telegramLinked":
    "Openbot Infinite متصل بهذه الدردشة. اذكر {bot} أو ردّ على رسالة من Openbot Infinite لسؤال الوكلاء.",
  "status.messaging.telegramNotLinked":
    "Openbot Infinite غير متصل بهذه الدردشة. لربطه، افتح تطبيق Openbot Infinite وانتقل إلى المتجر ← التطبيقات ← Telegram. على الكمبيوتر، اختر أولًا «ربط Telegram»، أو «ربط دردشة» إذا كانت لديك دردشات مرتبطة. ثم اختر «إضافة إلى مجموعة» أو «فتح دردشة مباشرة».",
  "status.messaging.telegramLinkTaken":
    "حساب Openbot Infinite آخر متصل بهذه الدردشة. لربطها بحسابك في Openbot Infinite، اقطع الاتصال أولًا في الحساب الآخر: المتجر ← التطبيقات ← Telegram ← «قطع الاتصال».",
  "status.messaging.telegramLinkLimit":
    "وصل خادم Openbot Infinite هذا إلى الحد الأقصى لدردشات Telegram. لربط هذه الدردشة، اقطع الاتصال بدردشة أخرى في Openbot Infinite: المتجر ← التطبيقات ← Telegram.",
  "status.messaging.telegramLinkExpired":
    "انتهت صلاحية هذا الرابط أو سبق استخدامه. في Openbot Infinite، انتقل إلى المتجر ← التطبيقات ← Telegram. على الكمبيوتر، اختر أولًا «ربط Telegram»، أو «ربط دردشة» إذا كانت لديك دردشات مرتبطة. ثم اختر «فتح دردشة مباشرة» أو «إضافة إلى مجموعة» مرة أخرى.",
  "status.messaging.telegramLinkFailed":
    "تعذّر على Openbot Infinite ربط هذه الدردشة. انتظر بضع دقائق، ثم في Openbot Infinite انتقل إلى المتجر ← التطبيقات ← Telegram. على الكمبيوتر، اختر أولًا «ربط Telegram»، أو «ربط دردشة» إذا كانت لديك دردشات مرتبطة. بعد ذلك اختر «إضافة إلى مجموعة» أو «فتح دردشة مباشرة» مرة أخرى.",
  "status.messaging.telegramLinkRefusedGroup":
    "تعذّر على Openbot Infinite ربط هذه المجموعة. الأسباب المحتملة: انتهت صلاحية الرابط، أو وصل خادم Openbot Infinite إلى الحد الأقصى للدردشات، أو أن حساب Openbot Infinite آخر متصل بهذه المجموعة. في Openbot Infinite، انتقل إلى المتجر ← التطبيقات ← Telegram. على الكمبيوتر، اختر أولًا «ربط Telegram»، أو «ربط دردشة» إذا كانت لديك دردشات مرتبطة. ثم اختر «إضافة إلى مجموعة» مرة أخرى.",
  "status.messaging.telegramOrchestratorName": "Telegram Orchestrator",
  "status.messaging.telegramOrchestratorTitle": "يجيب في Telegram ويسأل الفريق",
  "status.messaging.whatsappGroupFailed": "تعذّر عليّ إكمال طلبك.",
  "status.messaging.whatsappNoAgent":
    "لا يوجد وكيل يستطيع الإجابة هنا بعد. في Openbot Infinite، انتقل إلى المتجر ← التطبيقات ← WhatsApp وأضف WhatsApp Orchestrator.",
  "status.messaging.whatsappApprovalMenu": "أرسل 1 للموافقة أو 2 للرفض.",
  "status.messaging.whatsappDenyMenu": "أرسل 2 للرفض.",
  "status.messaging.whatsappStopMenu": "أرسل stop للإيقاف.",
  "status.messaging.whatsappQuotedMedia": "مرفق",
  "status.messaging.whatsappPairingCode":
    "يجيب هذا الرقم عن الأشخاص الذين سمح لهم مالكه فقط. أعطِ المالك هذا الرمز: {code}",
  "status.messaging.whatsappPairingApproved": "يمكنك الآن إرسال الطلبات إلى هذا الرقم.",
  "status.messaging.whatsappOwnChat": "مراسلة نفسك",
  "status.messaging.whatsappWelcomeOwn":
    "👋 *Openbot Infinite متصل*\n\nاكتب هنا لتسأل وكلاءك. يجيب WhatsApp Orchestrator، أو يسند العمل إلى الوكيل المناسب.\n\nأرسل *stop* لإيقاف طلب.",
  "status.messaging.whatsappWelcomeDedicated":
    "👋 *Openbot Infinite متصل*\n\nيستطيع الأشخاص الذين تسمح لهم في Openbot Infinite الكتابة الآن إلى هذا الرقم. يحصل الشخص الجديد على رمز: وافق عليه في Openbot Infinite ضمن الطلبات.\n\nأرسل *stop* لإيقاف طلب.",
  "status.messaging.whatsappOtherOpenBot":
    "يوجد Openbot Infinite آخر مرتبط برقم واتساب هذا، لذلك قد تصلك إجابتان. لإصلاح ذلك، افتح الأجهزة المرتبطة في واتساب على هاتفك وسجّل الخروج من Openbot Infinite الذي لا تستخدمه.",
  "status.messaging.whatsappPaused":
    "توقّف Openbot Infinite عن الرد هنا لمدة 10 دقائق: وصلت رسائل كثيرة جدًا في وقت قصير. إذا كان Openbot Infinite آخر مرتبطًا بهذا الرقم، فافتح الأجهزة المرتبطة في واتساب على هاتفك وسجّل الخروج من Openbot Infinite الذي لا تستخدمه.",
  "status.messaging.whatsappNotDelivered": "لم يقبل واتساب هذه الإجابة، لذلك لم يستلمها الشخص.",
  "status.messaging.whatsappPartlyDelivered": "لم يقبل واتساب هذه الإجابة كاملة، لذلك استلم الشخص جزءًا منها فقط.",
  "status.messaging.whatsappOrchestratorName": "WhatsApp Orchestrator",
  "status.messaging.whatsappOrchestratorTitle": "يجيب في WhatsApp ويسأل الفريق",
} as const satisfies PartialTranslation<typeof source>;
