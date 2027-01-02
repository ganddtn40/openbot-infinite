import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/update";

export const messages = {
  "error.update.unsupported": "Updates zijn beschikbaar in geïnstalleerde desktopbuilds.",
  "error.update.notReady": "Er is geen update klaar om te installeren.",
  "error.update.restartFailed": "Openbot Infinite kon niet herstarten om de update te installeren.",
  "error.update.downloadStalled": "De download van de update reageert niet meer. Probeer het opnieuw.",
  "error.update.downloadStopped":
    "De download van de update is gestopt. Controleer de internetverbinding en probeer het opnieuw.",
  "error.update.downloadNotChecked":
    "Openbot Infinite heeft de update gedownload, maar kon de controle niet afronden. Probeer het opnieuw.",
  "error.update.installFailed":
    "Kan de update niet installeren. Stop Openbot Infinite, open het opnieuw en probeer het nog eens.",
  "error.update.notInstalled":
    "Bij de laatste herstart is de update niet geïnstalleerd. Start opnieuw om het nog eens te proberen.",
  "error.update.notInstalledAgain":
    "De update is opnieuw niet geïnstalleerd. Download Openbot Infinite van openbot.run/download en installeer het handmatig.",
  "error.update.needsAdministrator":
    "Openbot Infinite kon de update niet zelf installeren, omdat macOS om een beheerderswachtwoord vraagt om Openbot Infinite te vervangen. Klik op deze computer op Herstarten en voer dan het wachtwoord in.",
  "error.update.downloadFailed": "Kan de update niet downloaden. Probeer het opnieuw.",
  "error.update.signatureNotConfirmed":
    "Openbot Infinite kan de update niet verifiëren. Probeer het opnieuw. Blijft deze fout terugkomen, download Openbot Infinite dan via openbot.run/download.",
  "error.update.macSignatureRejected":
    "macOS kon de handtekening van de update niet verifiëren. Download Openbot Infinite van openbot.run/download en installeer het handmatig.",
  "error.update.checkFailed": "Kan niet controleren op updates. Probeer het opnieuw.",
  "error.update.checkStalled": "De controle op updates reageert niet meer. Probeer het opnieuw.",
  "error.update.checkOffline":
    "Kan de updateservice niet bereiken. Controleer je internetverbinding en probeer het opnieuw.",
  "error.update.checkUnavailable":
    "De updateservice reageerde niet. Openbot Infinite probeert het over een paar minuten zelf opnieuw.",
  "error.update.checkUnavailableLater":
    "De updateservice reageerde niet. Openbot Infinite probeert het over ongeveer een uur zelf opnieuw.",
  "error.update.checkNoRelease":
    "Er is geen gepubliceerde update gevonden voor dit platform. Openbot Infinite probeert het over een paar minuten zelf opnieuw.",
  "error.update.checkNoReleaseLater":
    "Er is geen gepubliceerde update gevonden voor dit platform. Openbot Infinite probeert het over ongeveer een uur zelf opnieuw.",
  "error.update.managedByNix": "Nix installeert updates voor deze kopie van Openbot Infinite. Werk hem bij met Nix.",
  "error.update.managedByHost":
    "Updates op deze Mac worden door de host geïnstalleerd. De update blijft klaarstaan tot het onderhoud van de host draait.",
  "error.update.siblingSession":
    "Er draait nog een andere Openbot Infinite-sessie vanuit deze app. Stop Openbot Infinite eerst in alle andere macOS-gebruikersaccounts en installeer de update dan opnieuw.",
  "error.update.siblingSessionSameAccount":
    "Er draait nog een ander Openbot Infinite-proces in dit gebruikersaccount. Stop het en installeer de update dan opnieuw.",
  "error.update.siblingCheckFailed":
    "Kan andere Openbot Infinite-sessies niet controleren. Probeer het opnieuw voordat je installeert.",
  "error.update.readOnlyLocation":
    "Openbot Infinite kan vanaf deze locatie geen updates installeren. Sluit Openbot Infinite af. Sleep Openbot Infinite in de Finder naar de map Apps (staat het er al, sleep het er dan uit en weer in). Open Openbot Infinite daarna en installeer de update opnieuw.",
  "error.update.appImageMissing":
    "Openbot Infinite kan de update niet installeren, omdat het AppImage-bestand is verplaatst, hernoemd of vervangen. Sluit Openbot Infinite af en open het AppImage-bestand opnieuw.",
  "error.update.appImageReadOnly":
    "Openbot Infinite kan geen updates installeren in de map van het AppImage-bestand. Sluit Openbot Infinite af, verplaats het AppImage-bestand naar een map in je thuismap, open het en installeer de update opnieuw.",
  "error.update.remoteDisabled": "Updates door serverbeheerders staan uit op deze computer.",
  "error.update.restartStarted": "Openbot Infinite herstart al om de update te installeren.",
  "error.update.alreadyRestarting": "Openbot Infinite herstart al.",
} as const satisfies PartialTranslation<typeof source>;
