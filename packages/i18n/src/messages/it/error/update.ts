import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/update";

export const messages = {
  "error.update.unsupported": "Gli aggiornamenti funzionano solo nelle versioni desktop installate.",
  "error.update.notReady": "Un aggiornamento non è pronto per l'installazione.",
  "error.update.restartFailed": "Openbot Infinite non è riuscito a riavviarsi per installare l’aggiornamento.",
  "error.update.downloadStalled": "Il download dell’aggiornamento ha smesso di rispondere. Riprova.",
  "error.update.downloadStopped":
    "Il download dell'aggiornamento si è interrotto. Controlla la connessione a internet, poi riprova.",
  "error.update.downloadNotChecked":
    "Openbot Infinite ha scaricato l’aggiornamento, ma non è riuscito a completarne il controllo. Riprova.",
  "error.update.installFailed":
    "Impossibile installare l’aggiornamento. Chiudi e riapri Openbot Infinite, poi riprova.",
  "error.update.notInstalled": "L'ultimo riavvio non ha installato l'aggiornamento. Riavvia per riprovare.",
  "error.update.notInstalledAgain":
    "L'aggiornamento non è stato installato di nuovo. Scarica Openbot Infinite da openbot.run/download e installalo manualmente.",
  "error.update.needsAdministrator":
    "Openbot Infinite non è riuscito a installare l'aggiornamento da solo, perché macOS chiede una password di amministratore per sostituire Openbot Infinite. Fai clic su Riavvia su questo computer, poi inserisci la password.",
  "error.update.downloadFailed": "Impossibile scaricare l’aggiornamento. Riprova.",
  "error.update.signatureNotConfirmed":
    "Openbot Infinite non è riuscito a verificare l'aggiornamento. Riprova. Se l'errore continua, scarica Openbot Infinite da openbot.run/download.",
  "error.update.macSignatureRejected":
    "macOS non ha potuto verificare la firma dell’aggiornamento. Scarica Openbot Infinite da openbot.run/download e installalo manualmente.",
  "error.update.checkFailed": "La ricerca di aggiornamenti non è riuscita. Riprova.",
  "error.update.checkStalled": "La ricerca degli aggiornamenti ha smesso di rispondere. Riprova.",
  "error.update.checkOffline":
    "Il servizio di aggiornamento non è raggiungibile. Verifica la tua connessione a internet e riprova.",
  "error.update.checkUnavailable":
    "Il servizio di aggiornamento non ha dato risposta. Openbot Infinite ritenta in automatico fra pochi minuti.",
  "error.update.checkUnavailableLater":
    "Il servizio di aggiornamento non ha dato risposta. Openbot Infinite ritenta in automatico fra circa un’ora.",
  "error.update.checkNoRelease":
    "Non è stato trovato alcun aggiornamento pubblicato per questa piattaforma. Openbot Infinite riprova da solo tra qualche minuto.",
  "error.update.checkNoReleaseLater":
    "Non è stato trovato alcun aggiornamento pubblicato per questa piattaforma. Openbot Infinite riprova da solo tra circa un’ora.",
  "error.update.managedByNix":
    "Nix installa gli aggiornamenti di questa copia di Openbot Infinite. Aggiornala con Nix.",
  "error.update.managedByHost":
    "Gli aggiornamenti su questo Mac sono installati dall'host. L'aggiornamento resta pronto finché non si esegue la manutenzione dell'host.",
  "error.update.siblingSession":
    "Un'altra sessione di Openbot Infinite è ancora in esecuzione da questa applicazione. Chiudi prima Openbot Infinite in ogni altro account utente di macOS, poi installa di nuovo l'aggiornamento.",
  "error.update.siblingSessionSameAccount":
    "Un altro processo di Openbot Infinite è ancora in esecuzione in questo account utente. Chiudilo, poi installa di nuovo l'aggiornamento.",
  "error.update.siblingCheckFailed":
    "Non è stato possibile verificare le altre sessioni di Openbot Infinite. Riprova prima di installare.",
  "error.update.readOnlyLocation":
    "Openbot Infinite non può installare aggiornamenti da questa posizione. Esci da Openbot Infinite. Nel Finder, trascina Openbot Infinite nella cartella Applicazioni (se è già lì, trascinalo fuori e poi di nuovo dentro). Quindi apri Openbot Infinite e installa di nuovo l’aggiornamento.",
  "error.update.appImageMissing":
    "Openbot Infinite non può installare l'aggiornamento perché il suo file AppImage è stato spostato, rinominato o sostituito. Chiudi Openbot Infinite, poi apri di nuovo il file AppImage.",
  "error.update.appImageReadOnly":
    "Openbot Infinite non può installare aggiornamenti nella cartella del suo file AppImage. Chiudi Openbot Infinite, sposta il file AppImage in una cartella della tua cartella home, poi aprilo e installa di nuovo l'aggiornamento.",
  "error.update.remoteDisabled":
    "Gli aggiornamenti richiesti dagli amministratori del server sono disattivati su questo computer.",
  "error.update.restartStarted": "Openbot Infinite si sta già riavviando per installare l’aggiornamento.",
  "error.update.alreadyRestarting": "Openbot Infinite è già in fase di riavvio.",
} as const satisfies PartialTranslation<typeof source>;
