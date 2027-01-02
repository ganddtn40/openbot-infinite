import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/update";

export const messages = {
  "error.update.unsupported": "Aktualizace jsou dostupné v nainstalovaných desktopových verzích.",
  "error.update.notReady": "Aktualizace není připravena k instalaci.",
  "error.update.restartFailed": "Openbot Infinite se nemohl restartovat kvůli instalaci aktualizace.",
  "error.update.downloadStalled": "Stahování aktualizace přestalo reagovat. Zkuste to znovu.",
  "error.update.downloadStopped":
    "Stahování aktualizace se zastavilo. Zkontrolujte připojení k internetu a zkuste to znovu.",
  "error.update.downloadNotChecked":
    "Openbot Infinite aktualizaci stáhl, ale nemohl dokončit její ověření. Zkuste to znovu.",
  "error.update.installFailed":
    "Aktualizaci se nepodařilo nainstalovat. Ukončete a znovu otevřete Openbot Infinite a zkuste to znovu.",
  "error.update.notInstalled": "Poslední restart aktualizaci nenainstaloval. Restartujte aplikaci a zkuste to znovu.",
  "error.update.notInstalledAgain":
    "Aktualizace se opět nenainstalovala. Stáhněte si Openbot Infinite z openbot.run/download a nainstalujte jej ručně.",
  "error.update.needsAdministrator":
    "Openbot Infinite nemohl aktualizaci nainstalovat sám, protože macOS vyžaduje k nahrazení aplikace Openbot Infinite heslo správce. Klikněte v tomto počítači na Restartovat a zadejte heslo.",
  "error.update.downloadFailed": "Aktualizaci se nepodařilo stáhnout. Zkuste to znovu.",
  "error.update.signatureNotConfirmed":
    "Openbot Infinite nemohl aktualizaci ověřit. Zkuste to znovu. Pokud chyba přetrvá, stáhněte si Openbot Infinite z openbot.run/download.",
  "error.update.macSignatureRejected":
    "macOS nemohl ověřit podpis aktualizace. Stáhněte si Openbot Infinite z openbot.run/download a nainstalujte jej ručně.",
  "error.update.checkFailed": "Nepodařilo se zkontrolovat aktualizace. Zkuste to znovu.",
  "error.update.checkStalled": "Kontrola aktualizací přestala reagovat. Zkuste to znovu.",
  "error.update.checkOffline":
    "Nepodařilo se spojit se službou aktualizací. Zkontrolujte připojení k internetu a zkuste to znovu.",
  "error.update.checkUnavailable":
    "Služba aktualizací neodpověděla. Openbot Infinite to za několik minut zkusí sám znovu.",
  "error.update.checkUnavailableLater":
    "Služba aktualizací neodpověděla. Openbot Infinite to přibližně za hodinu zkusí sám znovu.",
  "error.update.checkNoRelease":
    "Pro tuto platformu nebyla nalezena žádná vydaná aktualizace. Openbot Infinite to za několik minut zkusí sám znovu.",
  "error.update.checkNoReleaseLater":
    "Pro tuto platformu nebyla nalezena žádná vydaná aktualizace. Openbot Infinite to přibližně za hodinu zkusí sám znovu.",
  "error.update.managedByNix":
    "Aktualizace této kopie aplikace Openbot Infinite instaluje Nix. Aktualizujte ji pomocí Nix.",
  "error.update.managedByHost":
    "Aktualizace na tomto Macu instaluje hostitel. Aktualizace zůstává připravená do další údržby hostitele.",
  "error.update.siblingSession":
    "Z této aplikace stále běží jiná relace Openbot Infinite. Nejprve ukončete Openbot Infinite ve všech ostatních uživatelských účtech macOS a poté aktualizaci nainstalujte znovu.",
  "error.update.siblingSessionSameAccount":
    "V tomto uživatelském účtu stále běží jiný proces Openbot Infinite. Ukončete jej a poté aktualizaci nainstalujte znovu.",
  "error.update.siblingCheckFailed":
    "Nepodařilo se ověřit ostatní relace Openbot Infinite. Před instalací to zkuste znovu.",
  "error.update.readOnlyLocation":
    "Openbot Infinite nemůže z tohoto umístění instalovat aktualizace. Ukončete Openbot Infinite. Ve Finderu přetáhněte Openbot Infinite do složky Aplikace (pokud už tam je, přetáhněte jej ven a zpět dovnitř). Poté Openbot Infinite otevřete a nainstalujte aktualizaci znovu.",
  "error.update.appImageMissing":
    "Openbot Infinite nemůže aktualizaci nainstalovat, protože jeho soubor AppImage byl přesunut, přejmenován nebo nahrazen. Ukončete Openbot Infinite a otevřete soubor AppImage znovu.",
  "error.update.appImageReadOnly":
    "Openbot Infinite nemůže instalovat aktualizace ve složce svého souboru AppImage. Ukončete Openbot Infinite, přesuňte soubor AppImage do složky ve své domovské složce, pak jej otevřete a aktualizaci nainstalujte znovu.",
  "error.update.remoteDisabled": "Aktualizace od správců serveru jsou na tomto počítači vypnuté.",
  "error.update.restartStarted": "Openbot Infinite se již restartuje kvůli instalaci aktualizace.",
  "error.update.alreadyRestarting": "Openbot Infinite se již restartuje.",
} as const satisfies PartialTranslation<typeof source>;
