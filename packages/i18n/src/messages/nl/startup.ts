import type { PartialTranslation } from "../../message";
import type { messages as source } from "../en/startup";

export const messages = {
  "startup.failedTitle": "Openbot Infinite kan niet starten",
  "startup.failedBody":
    "{message}\n\nJe lokale gegevens zijn niet gereset of overschreven. Bekijk de handleiding voor probleemoplossing voor herstelstappen.",
  "startup.damagedDataBody":
    "De Openbot Infinite-gegevens op deze computer zijn beschadigd, en Openbot Infinite kan ze niet openen. Je lokale gegevens zijn niet teruggezet of overschreven.\n\nVerwijder de Openbot Infinite-gegevensmap niet. Maak er een kopie van voordat je het opnieuw probeert. Als Openbot Infinite na een paar pogingen niet opent, toont het een herstelvenster. Daar kun je de diagnose exporteren en het bestand meesturen met je melding.",
  "startup.archiveChangedTitle": "Openbot Infinite-bestanden zijn gewijzigd",
  "startup.archiveChangedBody":
    "Een ander programma heeft het Openbot Infinite-bestand app.asar gewijzigd. Openbot Infinite werkt nu, maar opent niet meer nadat je het afsluit.\n\nInstalleer Openbot Infinite opnieuw om het te herstellen. Je lokale gegevens blijven bewaard.",
  "startup.archiveChangedDownload": "Openbot Infinite downloaden",
  "startup.filesDamagedBody":
    "Sommige Openbot Infinite-bestanden zijn beschadigd of ontbreken.\n\nInstalleer Openbot Infinite opnieuw om het te herstellen. Je lokale gegevens blijven bewaard.",
  "startup.newerDataUpdatingTitle": "Openbot Infinite wordt bijgewerkt",
  "startup.newerDataUpdatingBody":
    "Een nieuwere versie van Openbot Infinite heeft je gegevens opgeslagen. Openbot Infinite installeert de nieuwste versie en opent daarna opnieuw.\n\nJe lokale gegevens zijn niet gereset of overschreven.",
  "startup.newerDataTitle": "Installeer de nieuwste Openbot Infinite",
  "startup.newerDataBody":
    "Een nieuwere versie van Openbot Infinite heeft je gegevens opgeslagen, en deze versie ({version}) kan ze niet openen. Installeer de nieuwste versie om je gegevens te openen.\n\nJe lokale gegevens zijn niet gereset of overschreven.",
  "startup.newerDataDownload": "Openbot Infinite downloaden",
  "startup.newerDataGuide": "Gids openen",
  "startup.newerDataQuit": "Stoppen",
  "startup.newerDataLoopTitle": "De nieuwste Openbot Infinite opende niet",
  "startup.newerDataLoopBody":
    "Een nieuwere versie van Openbot Infinite heeft je gegevens opgeslagen, en deze versie ({version}) kan ze niet openen. Openbot Infinite {loopVersion} stopte meerdere keren achter elkaar voordat het opende, dus het wordt niet opnieuw geïnstalleerd.\n\nInstalleer een versie nieuwer dan {loopVersion} zodra er een beschikbaar is. Open de gids voor hulp.\n\nJe lokale gegevens zijn niet gereset of overschreven.",
  "startup.missingDataTitle": "Openbot Infinite kan je agents en chats niet vinden",
  "startup.missingDataBody":
    "Deze computer heeft agentmappen van een eerder gebruik van Openbot Infinite, maar het gegevensbestand van Openbot Infinite ontbreekt. Als je doorgaat, start Openbot Infinite zonder agents en zonder chats. De agentmappen blijven staan.\n\nHeb je een back-up, stop Openbot Infinite dan en zet eerst de gegevensmap van Openbot Infinite terug.",
  "startup.missingDataStart": "Leeg starten",
  "startup.newerDataReleases": "Versies tonen",
  "startup.windowBlockedTitle": "Openbot Infinite kon zijn venster niet openen",
  "startup.windowBlockedBody":
    "Beveiligingssoftware op deze computer heeft het Openbot Infinite-venster waarschijnlijk gestopt. Installeer de nieuwste versie van Openbot Infinite en start het daarna opnieuw. Opent Openbot Infinite dan nog steeds niet, voeg Openbot Infinite.exe dan in je beveiligingssoftware toe als vertrouwde toepassing. Slim app-beheer in Windows-beveiliging heeft hier geen instelling voor.\n\nJe lokale gegevens zijn niet gereset of overschreven.",
  "startup.windowBlockedUpdatingBody":
    "Beveiligingssoftware op deze computer heeft het Openbot Infinite-venster waarschijnlijk gestopt. Openbot Infinite installeert de nieuwste versie en opent daarna opnieuw.\n\nJe lokale gegevens zijn niet gereset of overschreven.",
  "startup.recoveryWindowTitle": "Openbot Infinite-herstel",
  "startup.recoveryTitle": "Openbot Infinite is niet geopend",
  "startup.recoveryBody": {
    one: "Openbot Infinite {version} stopte voordat het openging, {count} keer achter elkaar. Je lokale gegevens zijn niet gewist of overschreven.",
    other:
      "Openbot Infinite {version} stopte voordat het openging, {count} keer achter elkaar. Je lokale gegevens zijn niet gewist of overschreven.",
  },
  "startup.recoveryHint":
    "Probeer het opnieuw, of installeer de laatste versie die wel opende. Exporteer voor hulp de diagnose en stuur het bestand mee met je melding.",
  "startup.recoveryHintLatest":
    "Openbot Infinite vond geen eerdere versie die je gegevens kan openen. Probeer het opnieuw, of installeer de nieuwste versie. Exporteer voor hulp de diagnose en stuur het bestand mee met je melding.",
  "startup.recoveryHintDamagedData":
    "De Openbot Infinite-gegevens op deze computer zijn beschadigd. Een andere versie van Openbot Infinite kan ze ook niet openen. Verwijder de gegevensmap niet: open hem en maak een kopie. Exporteer daarna de diagnose en stuur het bestand mee met je melding.",
  "startup.recoveryRetry": "Opnieuw",
  "startup.recoveryPreviousVersion": "Vorige versie downloaden",
  "startup.recoveryLatestVersion": "Nieuwste versie downloaden",
  "startup.recoveryExportDiagnostics": "Diagnose exporteren",
  "startup.recoveryOpenDataFolder": "Gegevensmap openen",
  "startup.recoveryQuit": "Stoppen",
  "startup.recoveryDiagnosticsSaved": "Het diagnosebestand is opgeslagen.",
  "startup.recoveryActionFailed": "Openbot Infinite kon deze actie niet uitvoeren.",
  "startup.databaseTitle": "Je gegevens worden voorbereid",
  "startup.databaseBody": "Openbot Infinite opent vanzelf als dit klaar is.",
  "startup.databaseReading": "Je gegevens worden gelezen",
  "startup.databaseReadAmount": "{read} van {total}",
  "startup.databaseUpdating": "Je gegevens worden bijgewerkt voor deze versie",
  "startup.databaseChecking": "Je gegevens worden op schade gecontroleerd",
} as const satisfies PartialTranslation<typeof source>;
