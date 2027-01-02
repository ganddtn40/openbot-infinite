import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/update";

export const messages = {
  "error.update.unsupported": "Pembaruan tersedia di versi desktop yang terinstal.",
  "error.update.notReady": "Belum ada pembaruan yang siap diinstal.",
  "error.update.restartFailed": "Openbot Infinite gagal dimulai ulang untuk menginstal pembaruan.",
  "error.update.downloadStalled": "Unduhan pembaruan berhenti merespons. Coba lagi.",
  "error.update.downloadStopped": "Unduhan pembaruan terhenti. Periksa koneksi internet, lalu coba lagi.",
  "error.update.downloadNotChecked":
    "Openbot Infinite sudah mengunduh pembaruan, tetapi gagal menyelesaikan pemeriksaannya. Coba lagi.",
  "error.update.installFailed": "Gagal menginstal pembaruan. Tutup dan buka kembali Openbot Infinite, lalu coba lagi.",
  "error.update.notInstalled":
    "Pembaruan tidak terinstal saat terakhir kali dimulai ulang. Mulai ulang untuk mencoba lagi.",
  "error.update.notInstalledAgain":
    "Pembaruan kembali gagal diinstal. Unduh Openbot Infinite dari openbot.run/download dan instal secara manual.",
  "error.update.needsAdministrator":
    "Openbot Infinite gagal menginstal pembaruan secara otomatis karena macOS meminta kata sandi administrator untuk mengganti Openbot Infinite. Klik Mulai ulang di komputer ini, lalu masukkan kata sandi.",
  "error.update.downloadFailed": "Gagal mengunduh pembaruan. Coba lagi.",
  "error.update.signatureNotConfirmed":
    "Openbot Infinite gagal memverifikasi pembaruan. Coba lagi. Jika kesalahan berlanjut, unduh Openbot Infinite dari openbot.run/download.",
  "error.update.macSignatureRejected":
    "macOS gagal memverifikasi tanda tangan pembaruan. Unduh Openbot Infinite dari openbot.run/download dan instal secara manual.",
  "error.update.checkFailed": "Gagal memeriksa pembaruan. Coba lagi.",
  "error.update.checkStalled": "Pemeriksaan pembaruan berhenti merespons. Coba lagi.",
  "error.update.checkOffline": "Gagal menghubungi layanan pembaruan. Periksa koneksi internet Anda, lalu coba lagi.",
  "error.update.checkUnavailable":
    "Layanan pembaruan tidak merespons. Openbot Infinite akan mencoba lagi secara otomatis dalam beberapa menit.",
  "error.update.checkUnavailableLater":
    "Layanan pembaruan tidak merespons. Openbot Infinite akan mencoba lagi secara otomatis dalam waktu sekitar satu jam.",
  "error.update.checkNoRelease":
    "Tidak ditemukan pembaruan yang dipublikasikan untuk platform ini. Openbot Infinite akan mencoba lagi secara otomatis dalam beberapa menit.",
  "error.update.checkNoReleaseLater":
    "Tidak ditemukan pembaruan yang dipublikasikan untuk platform ini. Openbot Infinite akan mencoba lagi secara otomatis dalam waktu sekitar satu jam.",
  "error.update.managedByNix": "Nix menginstal pembaruan untuk salinan Openbot Infinite ini. Perbarui dengan Nix.",
  "error.update.managedByHost":
    "Host menginstal pembaruan di Mac ini. Pembaruan tetap siap hingga host menjalankan pemeliharaan.",
  "error.update.siblingSession":
    "Sesi Openbot Infinite lain masih berjalan dari aplikasi ini. Hentikan Openbot Infinite di semua akun pengguna macOS lain terlebih dahulu, lalu instal pembaruan lagi.",
  "error.update.siblingSessionSameAccount":
    "Proses Openbot Infinite lain masih berjalan di akun pengguna ini. Tutup proses itu, lalu instal pembaruan lagi.",
  "error.update.siblingCheckFailed": "Gagal memverifikasi sesi Openbot Infinite lain. Coba lagi sebelum menginstal.",
  "error.update.readOnlyLocation":
    "Openbot Infinite tidak dapat menginstal pembaruan dari lokasi ini. Tutup Openbot Infinite. Di Finder, seret Openbot Infinite ke folder Aplikasi. Jika sudah ada di sana, seret keluar lalu masukkan kembali. Buka Openbot Infinite dan instal pembaruan lagi.",
  "error.update.appImageMissing":
    "Openbot Infinite tidak dapat menginstal pembaruan karena file AppImage-nya dipindahkan, diganti namanya, atau diganti dengan file lain. Tutup Openbot Infinite, lalu buka kembali file AppImage.",
  "error.update.appImageReadOnly":
    "Openbot Infinite tidak dapat menginstal pembaruan di folder tempat file AppImage-nya berada. Tutup Openbot Infinite, pindahkan file AppImage ke salah satu folder di dalam folder utama Anda, lalu buka file itu dan instal pembaruan lagi.",
  "error.update.remoteDisabled": "Pembaruan dari admin server dinonaktifkan di komputer ini.",
  "error.update.restartStarted": "Openbot Infinite sedang dimulai ulang untuk menginstal pembaruan.",
  "error.update.alreadyRestarting": "Openbot Infinite sedang dimulai ulang.",
} as const satisfies PartialTranslation<typeof source>;
