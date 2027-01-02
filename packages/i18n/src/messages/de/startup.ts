import type { PartialTranslation } from "../../message";
import type { messages as source } from "../en/startup";

export const messages = {
  "startup.failedTitle": "Openbot Infinite konnte nicht starten",
  "startup.failedBody":
    "{message}\n\nDeine lokalen Daten wurden weder zurückgesetzt noch überschrieben. Schritte zur Wiederherstellung findest du in der Anleitung zur Fehlerbehebung.",
  "startup.damagedDataBody":
    "Die Openbot Infinite-Daten auf diesem Computer sind beschädigt, und Openbot Infinite kann sie nicht öffnen. Deine lokalen Daten wurden weder zurückgesetzt noch überschrieben.\n\nLösche den Openbot Infinite-Datenordner nicht. Erstelle eine Kopie davon, bevor du es erneut versuchst. Wenn Openbot Infinite nach mehreren Versuchen nicht öffnet, zeigt es ein Wiederherstellungsfenster. Dort kannst du die Diagnosedaten exportieren und die Datei mit deinem Bericht senden.",
  "startup.archiveChangedTitle": "Openbot Infinite-Dateien wurden geändert",
  "startup.archiveChangedBody":
    "Ein anderes Programm hat die Openbot Infinite-Datei app.asar geändert. Openbot Infinite läuft jetzt, startet aber nicht mehr, wenn du es beendest.\n\nInstalliere Openbot Infinite erneut, um es zu reparieren. Deine lokalen Daten bleiben erhalten.",
  "startup.archiveChangedDownload": "Openbot Infinite laden",
  "startup.filesDamagedBody":
    "Einige Openbot Infinite-Dateien sind beschädigt oder fehlen.\n\nInstalliere Openbot Infinite erneut, um es zu reparieren. Deine lokalen Daten bleiben erhalten.",
  "startup.newerDataUpdatingTitle": "Openbot Infinite wird aktualisiert",
  "startup.newerDataUpdatingBody":
    "Eine neuere Version von Openbot Infinite hat deine Daten gespeichert. Openbot Infinite installiert die neueste Version und startet dann neu.\n\nDeine lokalen Daten wurden nicht zurückgesetzt oder überschrieben.",
  "startup.newerDataTitle": "Neueste Openbot Infinite-Version installieren",
  "startup.newerDataBody":
    "Eine neuere Version von Openbot Infinite hat deine Daten gespeichert, und diese Version ({version}) kann sie nicht öffnen. Installiere die neueste Version, um deine Daten zu öffnen.\n\nDeine lokalen Daten wurden nicht zurückgesetzt oder überschrieben.",
  "startup.newerDataDownload": "Openbot Infinite laden",
  "startup.newerDataGuide": "Anleitung öffnen",
  "startup.newerDataQuit": "Beenden",
  "startup.newerDataLoopTitle": "Das neueste Openbot Infinite hat sich nicht geöffnet",
  "startup.newerDataLoopBody":
    "Eine neuere Version von Openbot Infinite hat deine Daten gespeichert, und diese Version ({version}) kann sie nicht öffnen. Openbot Infinite {loopVersion} wurde mehrmals hintereinander vor dem Öffnen beendet und wird daher nicht erneut installiert.\n\nInstalliere eine Version neuer als {loopVersion}, sobald eine verfügbar ist. Für Hilfe öffne die Anleitung.\n\nDeine lokalen Daten wurden nicht zurückgesetzt oder überschrieben.",
  "startup.missingDataTitle": "Openbot Infinite findet deine Agenten und Chats nicht",
  "startup.missingDataBody":
    "Auf diesem Computer gibt es Agentenordner aus einer früheren Nutzung von Openbot Infinite, aber die Datendatei von Openbot Infinite fehlt. Wenn du fortfährst, startet Openbot Infinite ohne Agenten und ohne Chats. Die Agentenordner bleiben erhalten.\n\nWenn du ein Backup hast, beende Openbot Infinite und stelle zuerst den Datenordner von Openbot Infinite wieder her.",
  "startup.missingDataStart": "Leer starten",
  "startup.newerDataReleases": "Versionen anzeigen",
  "startup.windowBlockedTitle": "Openbot Infinite konnte sein Fenster nicht öffnen",
  "startup.windowBlockedBody":
    "Sicherheitssoftware auf diesem Computer hat wahrscheinlich das Openbot Infinite-Fenster gestoppt. Installiere die neueste Version von Openbot Infinite und starte sie dann erneut. Wenn Openbot Infinite danach nicht öffnet, füge Openbot Infinite.exe in deiner Sicherheitssoftware als vertrauenswürdige Anwendung hinzu. Die intelligente App-Steuerung in der Windows-Sicherheit hat dafür keine Einstellung.\n\nDeine lokalen Daten wurden nicht zurückgesetzt oder überschrieben.",
  "startup.windowBlockedUpdatingBody":
    "Sicherheitssoftware auf diesem Computer hat wahrscheinlich das Openbot Infinite-Fenster gestoppt. Openbot Infinite installiert die neueste Version und startet dann neu.\n\nDeine lokalen Daten wurden nicht zurückgesetzt oder überschrieben.",
  "startup.recoveryWindowTitle": "Openbot Infinite-Wiederherstellung",
  "startup.recoveryTitle": "Openbot Infinite wurde nicht geöffnet",
  "startup.recoveryBody": {
    one: "Openbot Infinite {version} wurde {count} Mal in Folge vor dem Öffnen beendet. Deine lokalen Daten wurden nicht zurückgesetzt oder überschrieben.",
    other:
      "Openbot Infinite {version} wurde {count} Mal in Folge vor dem Öffnen beendet. Deine lokalen Daten wurden nicht zurückgesetzt oder überschrieben.",
  },
  "startup.recoveryHint":
    "Versuche es erneut oder installiere die letzte Version, die sich geöffnet hat. Für Hilfe exportiere die Diagnosedaten und sende die Datei mit deinem Bericht.",
  "startup.recoveryHintLatest":
    "Openbot Infinite hat keine frühere Version gefunden, die deine Daten öffnen kann. Versuche es erneut oder installiere die neueste Version. Für Hilfe exportiere die Diagnosedaten und sende die Datei mit deinem Bericht.",
  "startup.recoveryHintDamagedData":
    "Die Openbot Infinite-Daten auf diesem Computer sind beschädigt. Eine andere Openbot Infinite-Version kann sie auch nicht öffnen. Lösche den Datenordner nicht: Öffne ihn und erstelle eine Kopie. Exportiere dann die Diagnosedaten und sende die Datei mit deinem Bericht.",
  "startup.recoveryRetry": "Wiederholen",
  "startup.recoveryPreviousVersion": "Vorherige Version laden",
  "startup.recoveryLatestVersion": "Neueste Version laden",
  "startup.recoveryExportDiagnostics": "Diagnose exportieren",
  "startup.recoveryOpenDataFolder": "Datenordner öffnen",
  "startup.recoveryQuit": "Beenden",
  "startup.recoveryDiagnosticsSaved": "Die Diagnosedatei ist gespeichert.",
  "startup.recoveryActionFailed": "Openbot Infinite konnte diese Aktion nicht ausführen.",
  "startup.databaseTitle": "Deine Daten werden vorbereitet",
  "startup.databaseBody": "Openbot Infinite öffnet sich danach von selbst.",
  "startup.databaseReading": "Daten werden gelesen",
  "startup.databaseReadAmount": "{read} von {total}",
  "startup.databaseUpdating": "Daten werden für diese Version aktualisiert",
  "startup.databaseChecking": "Daten werden auf Schäden geprüft",
} as const satisfies PartialTranslation<typeof source>;
