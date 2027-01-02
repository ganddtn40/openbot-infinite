import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/status/messaging";

export const messages = {
  "status.messaging.working": "Sedang dikerjakan…",
  "status.messaging.queued": "Menunggu permintaan sebelumnya selesai. Jawaban akan muncul di sini.",
  "status.messaging.busy": "Terlalu banyak permintaan yang menunggu. Coba lagi nanti.",
  "status.messaging.requestRefused":
    "Pesan dari {name} tidak sampai ke agen karena terlalu banyak permintaan yang menunggu. Kirim ulang saat agen sudah senggang.",
  "status.messaging.failed":
    "Openbot Infinite gagal menyelesaikan permintaan ini. Detailnya tersedia di host Openbot Infinite.",
  "status.messaging.stalled":
    "Agen tidak menunjukkan kemajuan dalam waktu lama sehingga Openbot Infinite mengakhiri permintaan ini. Kirim ulang pesan.",
  "status.messaging.noAnswer": "Openbot Infinite selesai tanpa jawaban tertulis.",
  "status.messaging.answerNotPosted":
    "Agen sudah selesai, tetapi Openbot Infinite tidak dapat memastikan bahwa jawabannya sudah diposting di sini. Jika Anda tidak melihatnya, kirim ulang pesan Anda.",
  "status.messaging.answerNotConfirmed":
    "Openbot Infinite tidak dapat memastikan bahwa jawaban ini sudah diposting sehingga penerima mungkin tidak mendapatkannya.",
  "status.messaging.noAgent":
    "Belum ada agen yang dapat menjawab di sini. Tambahkan Slack Orchestrator di Openbot Infinite.",
  "status.messaging.delegated": "Rekan tim sedang mengerjakannya. Jawaban akan muncul di sini.",
  "status.messaging.delegatedBehindOtherWork":
    "Rekan tim akan mulai setelah menyelesaikan pekerjaan saat ini. Jawaban akan muncul di sini.",
  "status.messaging.delegatedTo": "Rekan tim {agent} sedang mengerjakannya. Jawaban akan muncul di sini.",
  "status.messaging.delegatedToBusy":
    "Rekan tim {agent} akan mulai setelah menyelesaikan pekerjaan saat ini. Jawaban akan muncul di sini.",
  "status.messaging.stopped": "Dihentikan.",
  "status.messaging.stop": "Hentikan",
  "status.messaging.approvalTitle": "Openbot Infinite meminta persetujuan untuk melanjutkan.",
  "status.messaging.approvalTitleTeammate": "Rekan tim {agent} meminta persetujuan untuk melanjutkan.",
  "status.messaging.approvalCommand": "Jalankan perintah",
  "status.messaging.approvalFileChange": "Ubah file",
  "status.messaging.approvalPermissions": "Dapatkan izin tambahan",
  "status.messaging.approve": "Setujui",
  "status.messaging.deny": "Tolak",
  "status.messaging.approvedBy": "Disetujui oleh {user}.",
  "status.messaging.deniedBy": "Ditolak oleh {user}.",
  "status.messaging.answeredOnHost": "Dijawab di host Openbot Infinite.",
  "status.messaging.requestInactive": "Permintaan ini sudah tidak aktif.",
  "status.messaging.onlyRequester": "Hanya {user} yang dapat melakukannya. Host Openbot Infinite juga dapat menjawab.",
  "status.messaging.hostOnly": "Hanya host Openbot Infinite yang dapat menjawab permintaan ini.",
  "status.messaging.approvalTooLong":
    "Permintaan ini terlalu panjang untuk ditampilkan di sini. Baca seluruhnya di Openbot Infinite, di host Openbot Infinite, untuk mengizinkannya.",
  "status.messaging.filesSkipped": "Beberapa file tidak terkirim: {names}.",
  "status.messaging.orchestratorName": "Slack Orchestrator",
  "status.messaging.orchestratorTitle": "Membalas di Slack dan bertanya kepada tim",
  "status.messaging.discordNoAgent":
    "Belum ada agen yang dapat menjawab di sini. Tambahkan Discord Orchestrator di Openbot Infinite.",
  "status.messaging.discordOrchestratorName": "Discord Orchestrator",
  "status.messaging.discordOrchestratorTitle": "Membalas di Discord dan bertanya kepada tim",
  "status.messaging.integrationsSection": "Integrasi",
  "status.messaging.signInReceived": "Openbot Infinite menerima instalasi Slack. Anda dapat menutup tab ini.",
  "status.messaging.signInUnknown":
    "Openbot Infinite tidak memulai instalasi Slack ini. Mulai lagi di Openbot Infinite.",
  "status.messaging.telegramNoAgent":
    "Belum ada agen yang dapat menjawab di sini. Di Openbot Infinite, buka Marketplace > Aplikasi > Telegram dan klik Tambahkan agen.",
  "status.messaging.telegramLinked":
    "Openbot Infinite terhubung ke obrolan ini. Sebut {bot} atau balas pesan Openbot Infinite untuk bertanya kepada agen.",
  "status.messaging.telegramNotLinked":
    "Openbot Infinite belum terhubung ke obrolan ini. Untuk menghubungkannya, buka aplikasi Openbot Infinite, buka Marketplace → Aplikasi → Telegram. Di komputer, pilih dulu Hubungkan Telegram, atau Tautkan obrolan jika sudah ada obrolan yang tertaut. Lalu pilih Tambahkan ke grup atau Buka obrolan langsung.",
  "status.messaging.telegramLinkTaken":
    "Akun Openbot Infinite lain terhubung ke obrolan ini. Untuk menghubungkannya ke Openbot Infinite Anda, putuskan dahulu koneksi di akun lain melalui Marketplace → Aplikasi → Telegram → Putuskan koneksi.",
  "status.messaging.telegramLinkLimit":
    "Jumlah obrolan Telegram di server Openbot Infinite ini sudah mencapai batas. Untuk menghubungkan obrolan ini, putuskan koneksi obrolan lain di Openbot Infinite melalui Marketplace → Aplikasi → Telegram.",
  "status.messaging.telegramLinkExpired":
    "Tautan ini kedaluwarsa atau sudah digunakan. Di Openbot Infinite, buka Marketplace → Aplikasi → Telegram. Di komputer, pilih dulu Hubungkan Telegram, atau Tautkan obrolan jika sudah ada obrolan yang tertaut. Lalu pilih lagi Buka obrolan langsung atau Tambahkan ke grup.",
  "status.messaging.telegramLinkFailed":
    "Openbot Infinite gagal menghubungkan obrolan ini. Tunggu beberapa menit. Lalu di Openbot Infinite, buka Marketplace → Aplikasi → Telegram. Di komputer, pilih dulu Hubungkan Telegram, atau Tautkan obrolan jika sudah ada obrolan yang tertaut. Setelah itu, pilih lagi Tambahkan ke grup atau Buka obrolan langsung.",
  "status.messaging.telegramLinkRefusedGroup":
    "Openbot Infinite gagal menghubungkan grup ini. Tautan mungkin kedaluwarsa, jumlah obrolan di server Openbot Infinite sudah mencapai batas, atau akun Openbot Infinite lain terhubung ke grup ini. Di Openbot Infinite, buka Marketplace → Aplikasi → Telegram. Di komputer, pilih dulu Hubungkan Telegram, atau Tautkan obrolan jika sudah ada obrolan yang tertaut. Lalu pilih lagi Tambahkan ke grup.",
  "status.messaging.telegramOrchestratorName": "Telegram Orchestrator",
  "status.messaging.telegramOrchestratorTitle": "Membalas di Telegram dan bertanya kepada tim",
  "status.messaging.whatsappGroupFailed": "Saya gagal menyelesaikan permintaan Anda.",
  "status.messaging.whatsappNoAgent":
    "Belum ada agen yang dapat menjawab di sini. Di Openbot Infinite, buka Marketplace > Aplikasi > WhatsApp dan tambahkan WhatsApp Orchestrator.",
  "status.messaging.whatsappApprovalMenu": "Balas 1 untuk menyetujui atau 2 untuk menolak.",
  "status.messaging.whatsappDenyMenu": "Balas 2 untuk menolak.",
  "status.messaging.whatsappStopMenu": "Balas stop untuk menghentikan.",
  "status.messaging.whatsappQuotedMedia": "Lampiran",
  "status.messaging.whatsappPairingCode":
    "Nomor ini hanya menjawab orang yang diizinkan pemiliknya. Berikan kode ini kepada pemilik: {code}",
  "status.messaging.whatsappPairingApproved": "Anda kini dapat mengirim permintaan ke nomor ini.",
  "status.messaging.whatsappOwnChat": "Kirim pesan ke diri sendiri",
  "status.messaging.whatsappWelcomeOwn":
    "👋 *Openbot Infinite terhubung*\n\nTulis di sini untuk bertanya kepada agen Anda. WhatsApp Orchestrator akan menjawab atau menyerahkan pekerjaan kepada agen yang sesuai.\n\nKirim *stop* untuk menghentikan permintaan.",
  "status.messaging.whatsappWelcomeDedicated":
    "👋 *Openbot Infinite terhubung*\n\nOrang yang Anda izinkan di Openbot Infinite kini dapat mengirim pesan ke nomor ini. Orang baru akan menerima kode. Setujui kode itu di bagian Permintaan di Openbot Infinite.\n\nKirim *stop* untuk menghentikan permintaan.",
  "status.messaging.whatsappOtherOpenBot":
    "Openbot Infinite lain tertaut ke nomor WhatsApp ini sehingga Anda mungkin menerima dua jawaban. Untuk mengatasinya, buka Perangkat tertaut di WhatsApp pada ponsel Anda dan keluarkan Openbot Infinite yang tidak Anda gunakan.",
  "status.messaging.whatsappPaused":
    "Openbot Infinite berhenti menjawab di sini selama 10 menit karena terlalu banyak pesan masuk dalam waktu singkat. Jika Openbot Infinite lain tertaut ke nomor ini, buka Perangkat tertaut di WhatsApp pada ponsel Anda dan keluarkan Openbot Infinite yang tidak Anda gunakan.",
  "status.messaging.whatsappNotDelivered":
    "WhatsApp tidak menerima jawaban ini sehingga penerima tidak mendapatkannya.",
  "status.messaging.whatsappPartlyDelivered":
    "WhatsApp tidak menerima seluruh jawaban ini sehingga penerima hanya mendapatkan sebagian.",
  "status.messaging.whatsappOrchestratorName": "WhatsApp Orchestrator",
  "status.messaging.whatsappOrchestratorTitle": "Membalas di WhatsApp dan bertanya kepada tim",
} as const satisfies PartialTranslation<typeof source>;
