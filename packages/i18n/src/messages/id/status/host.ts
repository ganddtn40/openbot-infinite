import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/status/host";

export const messages = {
  "status.host.sessionRecovery":
    "Openbot Infinite tidak dapat membaca sesi yang tersimpan. Keyring asli mungkin terkunci atau tidak ditemukan. Pulihkan aksesnya dan mulai ulang server sebelum Anda masuk lagi atau mengatur ulang Brankas.",
  "status.host.registered": "Openbot Infinite ini telah didaftarkan untuk akses WebRTC.",
  "status.host.keyRotated": "Kunci server berubah. Perangkat tidak perlu dipasangkan ulang.",
  "status.host.identityUpdated": "Identitas server diperbarui.",
  "status.host.starting": "Memulai host WebRTC…",
  "status.host.ready": "Openbot Infinite ini siap menerima koneksi WebRTC.",
  "status.host.readyEmailSubject": "Server Openbot Infinite Anda siap",
  "status.host.readyEmailTitle": "Server Anda siap",
  "status.host.readyEmailInstructions":
    "Masuk ke Openbot Infinite dengan alamat email ini. Lalu pilih {name} dari daftar server Anda.",
  "status.host.readyEmailOpen": "Buka Openbot Infinite",
  "status.host.readyEmailHelp": "Perlu bantuan? Balas email ini.",
  "status.host.readyEmailFooter": "Anda menerima email ini karena memesan server khusus.",
  "status.host.computerLinkEmailSubject": "Siapkan Openbot Infinite di komputer Anda",
  "status.host.computerLinkEmailIntro": "Buka email ini di komputer Anda. Ponsel Anda menunggunya.",
  "status.host.computerLinkEmailStepInstall": "Unduh dan instal Openbot Infinite.",
  "status.host.computerLinkEmailStepSignIn": "Masuk dengan alamat email ini.",
  "status.host.computerLinkEmailStepPhone": "Kembali ke ponsel Anda. Ponsel terhubung sendiri.",
  "status.host.computerLinkEmailDownload": "Unduh Openbot Infinite",
  "status.host.computerLinkEmailFooter":
    "Anda menerima email ini karena Anda memintanya di aplikasi Openbot Infinite di ponsel Anda.",
  "status.host.signalLost":
    "Perangkat lain belum dapat menjangkau Openbot Infinite ini. Openbot Infinite sedang menghubungkan kembali.",
  "status.host.stopping": "Menjadikan Openbot Infinite ini pribadi…",
  "status.host.private": "Openbot Infinite ini bersifat pribadi.",
  "status.host.removed": "Openbot Infinite ini telah dihapus dari akun Anda. Publikasikan lagi untuk membagikannya.",
} as const satisfies PartialTranslation<typeof source>;
