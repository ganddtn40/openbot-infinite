import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/status/computerUse";

export const messages = {
  "status.computerUse.driverNotStarted": "Il driver di Controllo del computer non si è avviato. {reason}",
  "status.computerUse.driverStoppedBeforeAnswer":
    "Il driver di Controllo del computer si è fermato prima di poter rispondere.",
  "status.computerUse.driverNoAnswer": "Il driver di Controllo del computer non ha risposto. {reason}",
  "status.computerUse.driverStopped": "Il driver di Controllo del computer si è fermato.",
  "status.computerUse.unsupported": "Controllo del computer è disponibile su macOS, Windows e Linux.",
  "status.computerUse.driverMissing":
    "Questa build di Openbot Infinite non include un driver del Controllo del computer.",
  "status.computerUse.restartServer":
    "macOS blocca clic e digitazione anche se entrambi i permessi sono attivi. In Openbot Infinite su questo Mac, fai clic destro su questo server e seleziona “Riavvia server”. Se succede di nuovo, rimuovi Openbot Infinite da “Accessibilità” (“Ignora protezioni di sistema e app” in macOS 27), aggiungilo di nuovo e riavvia il server.",
  "status.computerUse.restartApp":
    "macOS blocca clic e digitazione anche se entrambi i permessi sono attivi. In Openbot Infinite su questo Mac, apri Impostazioni > Controllo PC e seleziona “Riavvia Openbot Infinite”. Se succede di nuovo, rimuovi Openbot Infinite da “Accessibilità” (“Ignora protezioni di sistema e app” in macOS 27), aggiungilo di nuovo e riavvia Openbot Infinite.",
  "status.computerUse.inputRefused":
    "Su questo desktop, Openbot Infinite non può scrivere o fare clic in altre app. Per le attività sui siti web, chiedi all’agente di usare il browser di Openbot Infinite.",
  "status.computerUse.progressActing": "Uso un’app su questo computer…",
  "status.computerUse.progressDeciding": "Decido il passaggio successivo nell’app…",
} as const satisfies PartialTranslation<typeof source>;
