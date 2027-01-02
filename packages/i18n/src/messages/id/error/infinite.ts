import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/infinite";

export const messages = {
  "error.infinite.unavailable": "Mesin Infinite sedang tidak tersedia.",
  "error.infinite.badResponse": "Mesin Infinite mengirim jawaban yang tidak dapat dibaca Openbot Infinite.",
  "error.infinite.requestFailed": "Mesin Infinite menolak permintaan (HTTP {status}).",
  "error.infinite.controlToken":
    "Token kontrol mesin Infinite hilang atau tidak valid. Hapus control.token lalu mulai ulang mesin.",
  "error.infinite.sidecarMissing":
    "Biner mesin Infinite tidak ditemukan. Bangun infinite-sidecar atau atur INFINITE_SIDECAR.",
  "error.infinite.sidecarFailed": "Mesin Infinite tidak dapat dimulai: {detail}",
  "error.infinite.sidecarExited": "Mesin Infinite tertutup sebelum menjawab.",
  "error.infinite.sidecarTimeout": "Mesin Infinite tidak menjawab dalam 20 detik.",
  "error.infinite.portBusy": "Port {port} sudah dipakai program lain.",
  "error.infinite.portHeld": "{name} (PID {pid}) memakai port mesin Infinite. Tutup lalu coba lagi.",
  "error.infinite.sidecarStale": "Mesin Infinite lama (PID {pids}) tidak melepas port {port}.",
} as const satisfies PartialTranslation<typeof source>;
