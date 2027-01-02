import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/status/host";

export const messages = {
  "status.host.sessionRecovery":
    "Openbot Infinite nemůže přečíst uloženou relaci. Původní klíčenka může být zamčená nebo chybí. Obnovte k ní přístup a restartujte server, než se znovu přihlásíte nebo resetujete Trezor.",
  "status.host.registered": "Tento Openbot Infinite byl zaregistrován pro přístup přes WebRTC.",
  "status.host.keyRotated": "Klíč serveru byl změněn. Spárovaná zařízení zůstávají spárovaná.",
  "status.host.identityUpdated": "Identita serveru byla aktualizována.",
  "status.host.starting": "Spouštění hostitele WebRTC…",
  "status.host.ready": "Tento Openbot Infinite je připraven na připojení WebRTC.",
  "status.host.readyEmailSubject": "Váš server Openbot Infinite je připraven",
  "status.host.readyEmailTitle": "Váš server je připraven",
  "status.host.readyEmailInstructions":
    "Přihlaste se do Openbot Infiniteu pomocí této e-mailové adresy. Pak ze seznamu serverů vyberte {name}.",
  "status.host.readyEmailOpen": "Přejít do Openbot Infiniteu",
  "status.host.readyEmailHelp": "Potřebujete pomoc? Odpovězte na tento e-mail.",
  "status.host.readyEmailFooter": "Tento e-mail jste obdrželi, protože jste si objednali vlastní server.",
  "status.host.computerLinkEmailSubject": "Nastavte si Openbot Infinite na počítači",
  "status.host.computerLinkEmailIntro": "Otevřete tento e-mail na počítači. Váš telefon na něj čeká.",
  "status.host.computerLinkEmailStepInstall": "Stáhněte a nainstalujte Openbot Infinite.",
  "status.host.computerLinkEmailStepSignIn": "Přihlaste se pomocí této e-mailové adresy.",
  "status.host.computerLinkEmailStepPhone": "Vraťte se na telefon. Připojí se sám.",
  "status.host.computerLinkEmailDownload": "Stáhnout Openbot Infinite",
  "status.host.computerLinkEmailFooter":
    "Tento e-mail jste obdrželi, protože jste o něj požádali v aplikaci Openbot Infinite v telefonu.",
  "status.host.signalLost":
    "Ostatní zařízení se k tomuto Openbot Infiniteu nyní nemohou připojit. Znovu se připojí automaticky.",
  "status.host.stopping": "Přepínání tohoto Openbot Infiniteu na soukromý…",
  "status.host.private": "Tento Openbot Infinite je soukromý.",
  "status.host.removed":
    "Tento Openbot Infinite byl odebrán z vašeho účtu. Chcete-li jej sdílet, publikujte jej znovu.",
} as const satisfies PartialTranslation<typeof source>;
