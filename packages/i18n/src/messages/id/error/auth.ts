import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/auth";

export const messages = {
  "error.auth.serviceUnavailable":
    "Openbot Infinite gagal menghubungi layanan akun. Pastikan API berjalan, lalu coba lagi.",
  "error.auth.sessionTimeout":
    "Openbot Infinite tidak merespons tepat waktu. Periksa koneksi internet, lalu coba lagi.",
  "error.auth.networkBlocked":
    "Firewall atau proksi di jaringan ini memblokir akses Openbot Infinite ke {host}. Minta administrator jaringan mengizinkan akses ke {host}, lalu coba lagi.",
  "error.auth.signInFirst": "Masuk ke Openbot Infinite terlebih dahulu.",
  "error.auth.signInRequired": "Anda harus masuk.",
  "error.auth.accountNotSaved": "Openbot Infinite tidak dapat menyimpan akun ini. Coba masuk lagi.",
  "error.auth.chatColorUnavailable": "Layanan akun belum mendukung warna obrolan. Coba lagi nanti.",
  "error.auth.accountChangedDuringRegister": "Akun yang digunakan untuk masuk berubah saat server ini didaftarkan.",
  "error.auth.hostCredentialUnavailable": "Kredensial host jarak jauh tidak tersedia. Daftarkan ulang host.",
  "error.auth.codeNotVerified": "Gagal memverifikasi kode masuk.",
  "error.auth.earlierCodeExpired": "Kode ini sudah kedaluwarsa. Gunakan kode dari email terbaru Anda.",
  "error.auth.serviceError": "Layanan akun mengembalikan kesalahan.",
  "error.auth.serviceUnreachable":
    "Openbot Infinite gagal menghubungi layanan akun. Periksa koneksi Anda, lalu coba lagi.",
  "error.auth.serviceTimeout": "Layanan akun tidak merespons tepat waktu. Coba lagi.",
  "error.auth.serviceStatus": "Layanan akun mengembalikan kesalahan ({status}). Coba lagi nanti.",
  "error.auth.invalidHostedServer": "Layanan akun mengembalikan server terkelola yang tidak valid.",
  "error.auth.invalidServerClaim": "Layanan akun mengembalikan klaim server yang tidak valid.",
  "error.auth.invalidAccountDeletion": "Layanan akun mengembalikan status penghapusan akun yang tidak valid.",
  "error.auth.codeNotSent": "Openbot Infinite gagal mengirim kode masuk.",
  "error.auth.computerLinkLimit": "Anda terlalu sering meminta email ini. Coba lagi nanti.",
  "error.auth.computerLinkUnavailable": "Layanan akun ini tidak dapat mengirim email.",
  "error.auth.computerLinkFailed": "Openbot Infinite tidak dapat mengirim email. Coba lagi nanti.",
  "error.auth.emailUndeliverable": "Email ke alamat ini dikembalikan. Periksa alamat atau gunakan email lain.",
  "error.auth.hostedServerSessionProtected":
    "Sesi server ini tidak dapat diputuskan. Untuk menghapus server, buka Tagihan.",
  "error.auth.deliveryTimeout":
    "Openbot Infinite gagal mengonfirmasi pengiriman tepat waktu. Kode mungkin masih akan tiba. Periksa apakah kode sudah diterima sebelum mengirim ulang.",
  "error.auth.deliveryInterrupted":
    "Koneksi terputus sebelum Openbot Infinite mengonfirmasi pengiriman. Periksa apakah kode sudah diterima agar tidak mengirim kode lagi.",
  "error.auth.deliveryUnknown":
    "Openbot Infinite gagal memastikan apakah kode masuk telah dikirim. Periksa apakah kode sudah diterima sebelum mengirim ulang.",
  "error.auth.companySignInFailed": "Proses masuk melalui perusahaan tidak selesai. Coba lagi.",
  "error.auth.companySignInCancelled": "Proses masuk melalui perusahaan dibatalkan.",
  "error.auth.companySignInTimeout": "Proses masuk melalui perusahaan terlalu lama. Buka kembali halaman masuk.",
  "error.auth.companySignInRefused": "Proses masuk di perusahaan Anda dibatalkan atau ditolak.",
  "error.auth.companySignInDomainMismatch": "Domain email akun perusahaan tidak ada dalam konfigurasi.",
  "error.auth.companySignInAccountDisabled": "Perusahaan Anda menonaktifkan akun ini. Hubungi administrator Anda.",
  "error.auth.companySignInOff": "Fitur masuk melalui perusahaan dinonaktifkan untuk email ini.",
  "error.auth.companySignInEmailMissing": "Akun perusahaan Anda tidak memberikan alamat email terverifikasi.",
  "error.auth.companySignInUnavailable":
    "Openbot Infinite ini tidak dapat membuka browser untuk masuk melalui perusahaan.",
  "error.auth.companySignInProviderRejected": "Penyedia tidak menerima ID atau rahasia klien.",
  "error.auth.companySignInTokenInvalid": "Penyedia memberikan data masuk yang tidak dapat diperiksa Openbot Infinite.",
  "error.auth.companySignInProviderUnreachable": "Penyedia layanan masuk perusahaan tidak merespons.",
  "error.auth.companySignInDomainTaken": "Salah satu domain ini sudah menggunakan server lain untuk masuk.",
  "error.auth.companySignInNoServer": "Mulai server ini sebelum menyiapkan fitur masuk melalui perusahaan.",
} as const satisfies PartialTranslation<typeof source>;
