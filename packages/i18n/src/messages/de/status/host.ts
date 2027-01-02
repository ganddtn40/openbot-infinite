import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/status/host";

export const messages = {
  "status.host.sessionRecovery":
    "Openbot Infinite kann die gespeicherte Sitzung nicht lesen. Der ursprüngliche Schlüsselbund ist möglicherweise gesperrt oder fehlt. Stelle den Zugriff wieder her und starte den Server neu, bevor du dich erneut anmeldest oder den Tresor zurücksetzt.",
  "status.host.registered": "Dieser Openbot Infinite wurde für den WebRTC-Zugriff registriert.",
  "status.host.keyRotated": "Serverschlüssel geändert. Gekoppelte Geräte bleiben gekoppelt.",
  "status.host.identityUpdated": "Serveridentität aktualisiert.",
  "status.host.starting": "WebRTC-Host wird gestartet…",
  "status.host.ready": "Dieser Openbot Infinite ist für WebRTC-Verbindungen bereit.",
  "status.host.readyEmailSubject": "Dein Openbot Infinite-Server ist bereit",
  "status.host.readyEmailTitle": "Dein Server ist bereit",
  "status.host.readyEmailInstructions":
    "Melde dich mit dieser E-Mail-Adresse bei Openbot Infinite an. Wähle dann {name} aus deiner Serverliste aus.",
  "status.host.readyEmailOpen": "Zu Openbot Infinite",
  "status.host.readyEmailHelp": "Brauchst du Hilfe? Antworte auf diese E-Mail.",
  "status.host.readyEmailFooter":
    "Du erhältst diese E-Mail, weil du einen individuell konfigurierten Server bestellt hast.",
  "status.host.computerLinkEmailSubject": "Richte Openbot Infinite auf deinem Computer ein",
  "status.host.computerLinkEmailIntro": "Öffne diese E-Mail auf deinem Computer. Dein Telefon wartet auf ihn.",
  "status.host.computerLinkEmailStepInstall": "Lade Openbot Infinite herunter und installiere es.",
  "status.host.computerLinkEmailStepSignIn": "Melde dich mit dieser E-Mail-Adresse an.",
  "status.host.computerLinkEmailStepPhone": "Geh zurück zu deinem Telefon. Es verbindet sich von selbst.",
  "status.host.computerLinkEmailDownload": "Openbot Infinite herunterladen",
  "status.host.computerLinkEmailFooter":
    "Du erhältst diese E-Mail, weil du sie in der Openbot Infinite-App auf deinem Telefon angefordert hast.",
  "status.host.signalLost": "Andere Geräte erreichen diesen Openbot Infinite gerade nicht. Er verbindet sich erneut.",
  "status.host.stopping": "Dieser Openbot Infinite wird auf privat gesetzt…",
  "status.host.private": "Dieser Openbot Infinite ist privat.",
  "status.host.removed":
    "Dieser Openbot Infinite wurde aus deinem Konto entfernt. Veröffentliche ihn erneut, um ihn zu teilen.",
} as const satisfies PartialTranslation<typeof source>;
