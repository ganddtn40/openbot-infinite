import type { PartialTranslation } from "../../message";
import type { messages as source } from "../en/window";

export const messages = {
  "window.localHostTitle": "Host Lokal Openbot Infinite",
  "window.localClientTitle": "Klien Lokal Openbot Infinite",
  "window.computerUsePermissionTitle": "Aktifkan Kendali Komputer",
  "window.rendererStoppedTitle": "Openbot Infinite berhenti berfungsi",
  "window.rendererStoppedBody":
    "Jendela berhenti merespons beberapa kali. Obrolan Anda tersimpan dan agen Anda tetap bekerja.",
  "window.rendererStoppedReload": "Muat ulang",
} as const satisfies PartialTranslation<typeof source>;
