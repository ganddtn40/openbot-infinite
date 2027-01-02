import type { PartialTranslation } from "../../message";
import type { messages as source } from "../en/startup";

export const messages = {
  "startup.failedTitle": "Openbot Infinite se nepodařilo spustit",
  "startup.failedBody":
    "{message}\n\nVaše místní data nebyla resetována ani přepsána. Postup obnovení najdete v průvodci řešením potíží.",
  "startup.damagedDataBody":
    "Data aplikace Openbot Infinite v tomto počítači jsou poškozena a Openbot Infinite je nemůže otevřít. Vaše místní data nebyla resetována ani přepsána.\n\nNemažte datovou složku Openbot Infinite. Než to zkusíte znovu, udělejte si její kopii. Pokud se Openbot Infinite po několika pokusech neotevře, zobrazí okno pro obnovení. V něm můžete exportovat diagnostiku a poslat soubor spolu s hlášením.",
  "startup.archiveChangedTitle": "Soubory aplikace Openbot Infinite byly změněny",
  "startup.archiveChangedBody":
    "Jiný program změnil soubor app.asar aplikace Openbot Infinite. Openbot Infinite teď běží, ale po ukončení se už neotevře.\n\nChcete-li Openbot Infinite opravit, nainstalujte ho znovu. Vaše místní data zůstanou zachována.",
  "startup.archiveChangedDownload": "Stáhnout Openbot Infinite",
  "startup.filesDamagedBody":
    "Některé soubory aplikace Openbot Infinite jsou poškozené nebo chybí.\n\nChcete-li Openbot Infinite opravit, nainstalujte ho znovu. Vaše místní data zůstanou zachována.",
  "startup.newerDataUpdatingTitle": "Aktualizace aplikace Openbot Infinite",
  "startup.newerDataUpdatingBody":
    "Vaše data uložila novější verze aplikace Openbot Infinite. Openbot Infinite nainstaluje nejnovější verzi a pak se znovu otevře.\n\nVaše místní data nebyla resetována ani přepsána.",
  "startup.newerDataTitle": "Nainstalujte nejnovější Openbot Infinite",
  "startup.newerDataBody":
    "Vaše data uložila novější verze aplikace Openbot Infinite a tato verze ({version}) je nedokáže otevřít. Chcete-li svá data otevřít, nainstalujte nejnovější verzi.\n\nVaše místní data nebyla resetována ani přepsána.",
  "startup.newerDataDownload": "Stáhnout Openbot Infinite",
  "startup.newerDataGuide": "Otevřít průvodce",
  "startup.newerDataQuit": "Ukončit",
  "startup.newerDataLoopTitle": "Nejnovější Openbot Infinite se neotevřel",
  "startup.newerDataLoopBody":
    "Vaše data uložila novější verze aplikace Openbot Infinite a tato verze ({version}) je nedokáže otevřít. Openbot Infinite {loopVersion} se několikrát za sebou zastavil před otevřením, proto se znovu neinstaluje.\n\nAž bude dostupná verze novější než {loopVersion}, nainstalujte ji. Nápovědu najdete v průvodci.\n\nVaše místní data nebyla resetována ani přepsána.",
  "startup.missingDataTitle": "Openbot Infinite nemůže najít vaše agenty a chaty",
  "startup.missingDataBody":
    "Tento počítač obsahuje složky agentů z dřívějšího používání aplikace Openbot Infinite, ale datový soubor Openbot Infinite chybí. Pokud budete pokračovat, Openbot Infinite se spustí bez agentů a bez chatů. Složky agentů zůstanou zachovány.\n\nPokud máte zálohu, nejprve ukončete Openbot Infinite a obnovte datovou složku Openbot Infinite.",
  "startup.missingDataStart": "Spustit prázdné",
  "startup.newerDataReleases": "Zobrazit vydání",
  "startup.windowBlockedTitle": "Openbot Infinite nemohl otevřít své okno",
  "startup.windowBlockedBody":
    "Bezpečnostní software v tomto počítači pravděpodobně zablokoval okno aplikace Openbot Infinite. Nainstalujte nejnovější verzi aplikace Openbot Infinite a pak ji spusťte znovu. Pokud se Openbot Infinite stále neotevře, přidejte ve svém bezpečnostním softwaru Openbot Infinite.exe jako důvěryhodnou aplikaci. Funkce Smart App Control v Zabezpečení Windows pro toto nemá nastavení.\n\nVaše místní data nebyla resetována ani přepsána.",
  "startup.windowBlockedUpdatingBody":
    "Bezpečnostní software v tomto počítači pravděpodobně zablokoval okno aplikace Openbot Infinite. Openbot Infinite nainstaluje nejnovější verzi a pak se znovu otevře.\n\nVaše místní data nebyla resetována ani přepsána.",
  "startup.recoveryWindowTitle": "Obnovení aplikace Openbot Infinite",
  "startup.recoveryTitle": "Openbot Infinite se neotevřel",
  "startup.recoveryBody": {
    one: "Openbot Infinite {version} se zastavil před otevřením ({count}× za sebou). Vaše místní data nebyla resetována ani přepsána.",
    few: "Openbot Infinite {version} se zastavil před otevřením ({count}× za sebou). Vaše místní data nebyla resetována ani přepsána.",
    many: "Openbot Infinite {version} se zastavil před otevřením ({count}× za sebou). Vaše místní data nebyla resetována ani přepsána.",
    other:
      "Openbot Infinite {version} se zastavil před otevřením ({count}× za sebou). Vaše místní data nebyla resetována ani přepsána.",
  },
  "startup.recoveryHint":
    "Zkuste to znovu nebo nainstalujte poslední verzi, která se otevřela. Chcete-li pomoc, exportujte diagnostiku a pošlete soubor spolu s hlášením.",
  "startup.recoveryHintLatest":
    "Openbot Infinite nenašel žádnou starší verzi, která by dokázala otevřít vaše data. Zkuste to znovu nebo nainstalujte nejnovější verzi. Chcete-li pomoc, exportujte diagnostiku a pošlete soubor spolu s hlášením.",
  "startup.recoveryHintDamagedData":
    "Data aplikace Openbot Infinite v tomto počítači jsou poškozena. Jiná verze aplikace Openbot Infinite je nemůže otevřít. Datovou složku nemažte: otevřete ji a udělejte si kopii. Pak exportujte diagnostiku a pošlete soubor spolu s hlášením.",
  "startup.recoveryRetry": "Zkusit znovu",
  "startup.recoveryPreviousVersion": "Stáhnout předchozí verzi",
  "startup.recoveryLatestVersion": "Stáhnout nejnovější verzi",
  "startup.recoveryExportDiagnostics": "Exportovat diagnostiku",
  "startup.recoveryOpenDataFolder": "Otevřít datovou složku",
  "startup.recoveryQuit": "Ukončit",
  "startup.recoveryDiagnosticsSaved": "Soubor diagnostiky byl uložen.",
  "startup.recoveryActionFailed": "Openbot Infinite nemohl tuto akci provést.",
  "startup.databaseTitle": "Příprava vašich dat",
  "startup.databaseBody": "Jakmile bude vše hotovo, Openbot Infinite se sám otevře.",
  "startup.databaseReading": "Čtení vašich dat",
  "startup.databaseReadAmount": "{read} z {total}",
  "startup.databaseUpdating": "Aktualizace vašich dat pro tuto verzi",
  "startup.databaseChecking": "Kontrola vašich dat na poškození",
} as const satisfies PartialTranslation<typeof source>;
