import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/update";

export const messages = {
  "error.update.unsupported": "Aktualisierungen sind in installierten Desktop-Versionen verfügbar.",
  "error.update.notReady": "Es ist keine Aktualisierung zur Installation bereit.",
  "error.update.restartFailed": "Openbot Infinite konnte zur Installation der Aktualisierung nicht neu starten.",
  "error.update.downloadStalled": "Der Download der Aktualisierung reagiert nicht mehr. Versuche es erneut.",
  "error.update.downloadStopped":
    "Der Download der Aktualisierung wurde unterbrochen. Prüfe die Internetverbindung und versuche es dann erneut.",
  "error.update.downloadNotChecked":
    "Openbot Infinite hat die Aktualisierung heruntergeladen, konnte die Prüfung aber nicht abschließen. Versuche es erneut.",
  "error.update.installFailed":
    "Die Aktualisierung konnte nicht installiert werden. Beende und öffne Openbot Infinite erneut und versuche es noch einmal.",
  "error.update.notInstalled":
    "Beim letzten Neustart wurde die Aktualisierung nicht installiert. Starte neu, um es noch einmal zu versuchen.",
  "error.update.notInstalledAgain":
    "Die Aktualisierung wurde wieder nicht installiert. Lade Openbot Infinite von openbot.run/download herunter und installiere es manuell.",
  "error.update.needsAdministrator":
    "Openbot Infinite konnte die Aktualisierung nicht selbst installieren, weil macOS ein Administratorpasswort verlangt, um Openbot Infinite zu ersetzen. Klicke auf diesem Computer auf „Neu starten“ und gib dann das Passwort ein.",
  "error.update.downloadFailed": "Die Aktualisierung konnte nicht heruntergeladen werden. Versuche es erneut.",
  "error.update.signatureNotConfirmed":
    "Openbot Infinite konnte die Aktualisierung nicht prüfen. Versuche es erneut. Wenn der Fehler bleibt, lade Openbot Infinite von openbot.run/download herunter.",
  "error.update.macSignatureRejected":
    "macOS konnte die Signatur des Updates nicht prüfen. Lade Openbot Infinite von openbot.run/download herunter und installiere es manuell.",
  "error.update.checkFailed": "Es konnte nicht nach Aktualisierungen gesucht werden. Versuche es erneut.",
  "error.update.checkStalled": "Die Suche nach Aktualisierungen reagiert nicht mehr. Versuche es erneut.",
  "error.update.checkOffline":
    "Der Aktualisierungsdienst konnte nicht erreicht werden. Prüfe deine Internetverbindung und versuche es erneut.",
  "error.update.checkUnavailable":
    "Der Aktualisierungsdienst hat nicht geantwortet. Openbot Infinite versucht es in einigen Minuten automatisch erneut.",
  "error.update.checkUnavailableLater":
    "Der Aktualisierungsdienst hat nicht geantwortet. Openbot Infinite versucht es in etwa einer Stunde automatisch erneut.",
  "error.update.checkNoRelease":
    "Für diese Plattform wurde keine veröffentlichte Aktualisierung gefunden. Openbot Infinite versucht es in einigen Minuten automatisch erneut.",
  "error.update.checkNoReleaseLater":
    "Für diese Plattform wurde keine veröffentlichte Aktualisierung gefunden. Openbot Infinite versucht es in etwa einer Stunde automatisch erneut.",
  "error.update.managedByNix":
    "Nix installiert Aktualisierungen für diese Kopie von Openbot Infinite. Aktualisiere sie mit Nix.",
  "error.update.managedByHost":
    "Aktualisierungen auf diesem Mac werden vom Host installiert. Die Aktualisierung bleibt bereit, bis die Host-Wartung ausgeführt wird.",
  "error.update.siblingSession":
    "Eine andere Openbot Infinite-Sitzung läuft noch aus dieser Anwendung. Stoppe Openbot Infinite zuerst in allen anderen macOS-Benutzerkonten und installiere die Aktualisierung erneut.",
  "error.update.siblingSessionSameAccount":
    "Ein anderer Openbot Infinite-Prozess läuft noch in diesem Benutzerkonto. Beende ihn und installiere die Aktualisierung erneut.",
  "error.update.siblingCheckFailed":
    "Andere Openbot Infinite-Sitzungen konnten nicht überprüft werden. Versuche es vor der Installation erneut.",
  "error.update.readOnlyLocation":
    "Openbot Infinite kann von diesem Ort aus keine Aktualisierungen installieren. Beende Openbot Infinite. Ziehe Openbot Infinite im Finder in den Ordner „Programme“ (wenn es schon dort ist, ziehe es heraus und wieder hinein). Öffne Openbot Infinite dann und installiere die Aktualisierung erneut.",
  "error.update.appImageMissing":
    "Openbot Infinite kann das Update nicht installieren, weil seine AppImage-Datei verschoben, umbenannt oder ersetzt wurde. Beende Openbot Infinite und öffne die AppImage-Datei dann erneut.",
  "error.update.appImageReadOnly":
    "Openbot Infinite kann im Ordner seiner AppImage-Datei keine Updates installieren. Beende Openbot Infinite, verschiebe die AppImage-Datei in einen Ordner in deinem Home-Ordner, öffne sie dann und installiere das Update erneut.",
  "error.update.remoteDisabled": "Aktualisierungen durch Serveradministratoren sind auf diesem Computer deaktiviert.",
  "error.update.restartStarted": "Openbot Infinite startet bereits zur Installation der Aktualisierung neu.",
  "error.update.alreadyRestarting": "Openbot Infinite startet bereits neu.",
} as const satisfies PartialTranslation<typeof source>;
