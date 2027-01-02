import type { PartialTranslation } from "../../message";
import type { messages as source } from "../en/startup";

export const messages = {
  "startup.failedTitle": "Non è stato possibile avviare Openbot Infinite",
  "startup.failedBody":
    "{message}\n\nI tuoi dati locali non sono stati reimpostati né sovrascritti. Per i passaggi di ripristino, consulta la guida alla risoluzione dei problemi.",
  "startup.damagedDataBody":
    "I dati di Openbot Infinite su questo computer sono danneggiati e Openbot Infinite non riesce ad aprirli. I tuoi dati locali non sono stati reimpostati né sovrascritti.\n\nNon eliminare la cartella dati di Openbot Infinite. Fanne una copia prima di riprovare. Se Openbot Infinite non si apre dopo alcuni tentativi, mostra una finestra di ripristino. Lì puoi esportare la diagnostica e inviare il file con la tua segnalazione.",
  "startup.archiveChangedTitle": "I file di Openbot Infinite sono stati modificati",
  "startup.archiveChangedBody":
    "Un altro programma ha modificato il file app.asar di Openbot Infinite. Openbot Infinite ora funziona, ma non si aprirà più dopo la chiusura.\n\nPer ripararlo, installa di nuovo Openbot Infinite. I tuoi dati locali restano.",
  "startup.archiveChangedDownload": "Scarica Openbot Infinite",
  "startup.filesDamagedBody":
    "Alcuni file di Openbot Infinite sono danneggiati o mancanti.\n\nPer ripararlo, installa di nuovo Openbot Infinite. I tuoi dati locali restano.",
  "startup.newerDataUpdatingTitle": "Aggiornamento di Openbot Infinite",
  "startup.newerDataUpdatingBody":
    "Una versione più recente di Openbot Infinite ha salvato i tuoi dati. Openbot Infinite installa l’ultima versione e poi si riapre.\n\nI tuoi dati locali non sono stati reimpostati né sovrascritti.",
  "startup.newerDataTitle": "Installa l’ultima versione di Openbot Infinite",
  "startup.newerDataBody":
    "Una versione più recente di Openbot Infinite ha salvato i tuoi dati e questa versione ({version}) non può aprirli. Installa l’ultima versione per aprire i tuoi dati.\n\nI tuoi dati locali non sono stati reimpostati né sovrascritti.",
  "startup.newerDataDownload": "Scarica Openbot Infinite",
  "startup.newerDataGuide": "Apri guida",
  "startup.newerDataQuit": "Esci",
  "startup.newerDataLoopTitle": "L’ultima versione di Openbot Infinite non si è aperta",
  "startup.newerDataLoopBody":
    "Una versione più recente di Openbot Infinite ha salvato i tuoi dati e questa versione ({version}) non può aprirli. Openbot Infinite {loopVersion} si è fermato prima di aprirsi più volte di seguito, quindi non viene installato di nuovo.\n\nInstalla una versione più recente di {loopVersion} quando sarà disponibile. Per ricevere aiuto, apri la guida.\n\nI tuoi dati locali non sono stati reimpostati né sovrascritti.",
  "startup.missingDataTitle": "Openbot Infinite non trova i tuoi agenti e le tue chat",
  "startup.missingDataBody":
    "Questo computer contiene cartelle di agenti di un uso precedente di Openbot Infinite, ma il file di dati di Openbot Infinite manca. Se continui, Openbot Infinite si avvia senza agenti e senza chat. Le cartelle degli agenti restano.\n\nSe hai un backup, esci da Openbot Infinite e ripristina prima la cartella dati di Openbot Infinite.",
  "startup.missingDataStart": "Avvia vuoto",
  "startup.newerDataReleases": "Mostra versioni",
  "startup.windowBlockedTitle": "Openbot Infinite non è riuscito ad aprire la sua finestra",
  "startup.windowBlockedBody":
    "Probabilmente un software di sicurezza su questo computer ha fermato la finestra di Openbot Infinite. Installa l’ultima versione di Openbot Infinite, poi avvialo di nuovo. Se Openbot Infinite ancora non si apre, aggiungi Openbot Infinite.exe come applicazione attendibile nel tuo software di sicurezza. Il Controllo intelligente delle app di Sicurezza di Windows non ha un’impostazione per questo.\n\nI tuoi dati locali non sono stati reimpostati né sovrascritti.",
  "startup.windowBlockedUpdatingBody":
    "Probabilmente un software di sicurezza su questo computer ha fermato la finestra di Openbot Infinite. Openbot Infinite installa l’ultima versione e poi si riapre.\n\nI tuoi dati locali non sono stati reimpostati né sovrascritti.",
  "startup.recoveryWindowTitle": "Ripristino di Openbot Infinite",
  "startup.recoveryTitle": "Openbot Infinite non si è aperto",
  "startup.recoveryBody": {
    one: "Openbot Infinite {version} si è chiuso prima di aprirsi, {count} volta di seguito. I tuoi dati locali non sono stati reimpostati né sovrascritti.",
    other:
      "Openbot Infinite {version} si è chiuso prima di aprirsi, {count} volte di seguito. I tuoi dati locali non sono stati reimpostati né sovrascritti.",
  },
  "startup.recoveryHint":
    "Riprova, oppure installa l’ultima versione che si è aperta. Per ricevere aiuto, esporta la diagnostica e invia il file con la tua segnalazione.",
  "startup.recoveryHintLatest":
    "Openbot Infinite non ha trovato una versione precedente che possa aprire i tuoi dati. Riprova, oppure installa l’ultima versione. Per ricevere aiuto, esporta la diagnostica e invia il file con la tua segnalazione.",
  "startup.recoveryHintDamagedData":
    "I dati di Openbot Infinite su questo computer sono danneggiati. Anche un’altra versione di Openbot Infinite non riesce ad aprirli. Non eliminare la cartella dati: aprila e fanne una copia. Poi esporta la diagnostica e invia il file con la tua segnalazione.",
  "startup.recoveryRetry": "Riprova",
  "startup.recoveryPreviousVersion": "Scarica versione precedente",
  "startup.recoveryLatestVersion": "Scarica ultima versione",
  "startup.recoveryExportDiagnostics": "Esporta diagnostica",
  "startup.recoveryOpenDataFolder": "Apri cartella dati",
  "startup.recoveryQuit": "Esci",
  "startup.recoveryDiagnosticsSaved": "Il file di diagnostica è stato salvato.",
  "startup.recoveryActionFailed": "Openbot Infinite non è riuscito a eseguire questa azione.",
  "startup.databaseTitle": "Preparazione dei tuoi dati",
  "startup.databaseBody": "Openbot Infinite si aprirà da solo al termine.",
  "startup.databaseReading": "Lettura dei tuoi dati",
  "startup.databaseReadAmount": "{read} di {total}",
  "startup.databaseUpdating": "Aggiornamento dei tuoi dati per questa versione",
  "startup.databaseChecking": "Controllo di eventuali danni ai tuoi dati",
} as const satisfies PartialTranslation<typeof source>;
