import type { PartialTranslation } from "../../message";
import type { messages as source } from "../en/messaging";

export const messages = {
  "messaging.help.invalid_token":
    "Slack artık bu çalışma alanında Openbot Infinite'u kabul etmiyor. Kaldırılmış olabilir. Çalışma alanını yeniden bağlayın.",
  "messaging.help.secret_storage_unavailable":
    "Openbot Infinite bu bilgisayardaki kayıtlı token'ları okuyamıyor. Çalışma alanının bağlantısını kesin, sonra yeniden bağlayın.",
  "messaging.help.relay_unavailable":
    "Openbot Infinite bu bilgisayarda Slack olaylarını alamıyor. Oturum açın, Sunucu ayarlarında bu bilgisayara bir ad verin ve Openbot Infinite'u açık tutun.",
  "messaging.help.not_linked": "Bu çalışma alanı bu sunucuya bağlı değil. Bağlamak için Yeniden bağlan'ı seçin.",
  "messaging.discordHelp.invalid_token":
    "Discord artık bu Discord sunucusunda Openbot Infinite'u kabul etmiyor. Kaldırılmış olabilir. Discord sunucusunu tekrar bağlayın.",
  "messaging.discordHelp.secret_storage_unavailable":
    "Openbot Infinite bu bilgisayardaki kayıtlı belirteçleri okuyamıyor. Discord sunucusu bağlantısını kesin, ardından tekrar bağlayın.",
  "messaging.discordHelp.relay_unavailable":
    "Openbot Infinite bu bilgisayarda Discord etkinliklerini alamıyor. Oturum açın, Sunucu ayarlarından bu bilgisayara bir ad verin ve Openbot Infinite'u açık tutun.",
  "messaging.discordHelp.not_linked":
    "Bu Discord sunucusu bu Openbot Infinite sunucusuna bağlı değil. Bağlamak için Yeniden bağlan'ı seçin.",
} as const satisfies PartialTranslation<typeof source>;
