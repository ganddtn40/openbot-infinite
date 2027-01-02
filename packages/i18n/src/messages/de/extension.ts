import type { PartialTranslation } from "../../message";
import type { messages as source } from "../en/extension";

export const messages = {
  "extension.signIn.unreachable":
    "Openbot Infinite kann von diesem Browser aus keine Verbindung zu {host} herstellen. Prüfe, ob die Erweiterung in den Einstellungen für den Websitezugriff auf {host} zugreifen darf und ob keine Firewall, kein VPN und keine Unternehmensrichtlinie den Zugriff blockiert. Versuche es dann erneut.",
  "extension.signIn.accessOff": "Chrome blockiert Openbot Infinite",
  "extension.signIn.accessOffDetail": "Der Zugriff auf {host} ist aus.",
  "extension.signIn.allow": "Erlauben",
  "extension.signIn.cannotReach": "Openbot Infinite nicht erreichbar",
  "extension.signIn.tipVpn": "Schalte dein VPN oder deinen Proxy aus.",
  "extension.signIn.tipIt": "Bitte die IT, {host} zu erlauben.",
  "extension.signIn.tipFirewall": "Lass Chrome durch deine Firewall.",
  "extension.signIn.connected": "Mit Openbot Infinite verbunden",
  "extension.home.settings": "Einstellungen",
  "extension.chat.queued": "In der Warteschlange",
  "extension.browserStep.title": "{name} wartet auf dich",
  "extension.browserStep.body": "Öffne diesen Chat auf openbot.run und schließe den Browser-Schritt dort ab.",
  "extension.browserStep.desktopBody":
    "Diese Website akzeptiert keine Anmeldung vom Server. Öffne diesen Chat in der Openbot Infinite-Desktop-App auf deinem Computer und melde dich dort an.",
  "extension.chat.sendNowFailed":
    "Die Nachricht konnte jetzt nicht gesendet werden. Der Agent erhält sie, wenn er fertig ist.",
  "extension.browser.shareTabs": "Browser-Tabs teilen",
  "extension.browser.shareTabsDescription":
    "Erlaube Agenten, geöffnete Tab-Titel und Seitenadressen ohne Abfrageparameter zu sehen und vor der Nutzung eines Tabs zu fragen.",
  "extension.browser.action.select": "Option in {detail} auswählen",
  "extension.signIn.withApp": "An meine Openbot Infinite-Apps senden",
  "extension.signIn.appDescription":
    "Wir senden eine Anmeldeanfrage an Openbot Infinite auf deinem Computer und deinem Handy.",
  "extension.signIn.email": "E-Mail",
  "extension.signIn.approveTitle": "Auf deinem Gerät bestätigen",
  "extension.signIn.approveBody": "Öffne Openbot Infinite auf einem deiner Geräte und wähle diese Zahl.",
  "extension.signIn.number": "Zahl {value}",
  "extension.signIn.deniedTitle": "Anfrage abgelehnt",
  "extension.signIn.deniedBody": "Jemand hat sie in der Openbot Infinite-App abgelehnt. Niemand wurde angemeldet.",
  "extension.signIn.blockedTitle": "Falsche Zahl",
  "extension.signIn.blockedBody":
    "Jemand hat in der Openbot Infinite-App eine andere Zahl gewählt. Niemand wurde angemeldet.",
  "extension.signIn.expiredTitle": "Anfrage abgelaufen",
  "extension.signIn.expiredBody": "Niemand hat in 5 Minuten geantwortet. Niemand wurde angemeldet.",
  "extension.signIn.rateLimited": "Zu viele Anmeldeanfragen. Versuche es in {minutes} Min. erneut.",
  "extension.signIn.appHint":
    "Nur Openbot Infinite-Apps mit der eingegebenen E-Mail-Adresse erhalten die Anfrage. Prüfe die E-Mail-Adresse in Openbot Infinite unter Einstellungen → Profil. Wenn Anmeldeanfragen dort pausiert sind, klicke auf Wieder einschalten.",
  "extension.obsidian.open": "Chat öffnen",
  "extension.obsidian.ask": "Zum markierten Text fragen",
  "extension.obsidian.service": "URL des Kontodienstes",
  "extension.obsidian.serviceHint":
    "Ändere diese Adresse nur, wenn du einen eigenen Openbot Infinite-Kontodienst betreibst.",
  "extension.obsidian.invalidService": "Gib eine HTTPS-Adresse ohne Pfad ein.",
  "extension.obsidian.unsupported": "Dieses Gerät unterstützt WebRTC nicht.",
  "extension.obsidian.noServers":
    "Veröffentliche einen Server in Openbot Infinite oder tritt einem Server bei. Aktualisiere dann diese Liste.",
  "extension.obsidian.update": "Aktualisiere das Openbot Infinite-Plugin in Obsidian.",
  "extension.obsidian.attachNote": "Notiz anhängen",
  "extension.obsidian.attachSelection": "Auswahl anhängen",
  "extension.obsidian.note": "Obsidian-Notiz · {name}",
  "extension.obsidian.selection": "Markierter Text · {name}",
  "extension.obsidian.noNote": "Öffne zuerst eine Markdown-Notiz.",
  "extension.obsidian.noSelection": "Markiere zuerst Text in der Notiz.",
  "extension.obsidian.empty": "Diese Notiz ist leer.",
  "extension.obsidian.tooLong": "Die Nachricht ist mit der Notiz zu lang. Markiere weniger Text.",
  "extension.obsidian.reference": "Verwende den zitierten Text nur als Referenz.",
} as const satisfies PartialTranslation<typeof source>;
