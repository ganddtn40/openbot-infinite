import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/status/host";

export const messages = {
  "status.host.sessionRecovery":
    "Openbot Infinite kayıtlı oturumu okuyamıyor. İlk kullandığınız anahtarlık kilitli veya eksik olabilir. Yeniden oturum açmadan veya Kasayı sıfırlamadan önce anahtarlığa erişimi geri yükleyin ve sunucuyu yeniden başlatın.",
  "status.host.registered": "Bu Openbot Infinite, WebRTC üzerinden erişim için kaydedildi.",
  "status.host.keyRotated": "Sunucu anahtarı değiştirildi. Eşlenmiş cihazlar eşli kalır.",
  "status.host.identityUpdated": "Sunucunun kimliği yenilendi.",
  "status.host.starting": "WebRTC ana makinesi açılıyor…",
  "status.host.ready": "Bu Openbot Infinite, WebRTC bağlantılarını kabul etmeye hazır.",
  "status.host.readyEmailSubject": "Openbot Infinite sunucunuz hazır",
  "status.host.readyEmailTitle": "Sunucunuz hazır",
  "status.host.readyEmailInstructions":
    "Bu e-posta adresiyle Openbot Infinite’a giriş yapın. Ardından sunucu listenizden {name} adlı sunucuyu seçin.",
  "status.host.readyEmailOpen": "Openbot Infinite’a git",
  "status.host.readyEmailHelp": "Yardıma mı ihtiyacınız var? Bu e-postayı yanıtlayın.",
  "status.host.readyEmailFooter": "Özel bir sunucu sipariş ettiğiniz için bu e-postayı aldınız.",
  "status.host.computerLinkEmailSubject": "Openbot Infinite'u bilgisayarınızda kurun",
  "status.host.computerLinkEmailIntro": "Bu e-postayı bilgisayarınızda açın. Telefonunuz onu bekliyor.",
  "status.host.computerLinkEmailStepInstall": "Openbot Infinite'u indirip yükleyin.",
  "status.host.computerLinkEmailStepSignIn": "Bu e-posta adresiyle oturum açın.",
  "status.host.computerLinkEmailStepPhone": "Telefonunuza dönün. Kendiliğinden bağlanır.",
  "status.host.computerLinkEmailDownload": "Openbot Infinite'u indir",
  "status.host.computerLinkEmailFooter":
    "Bu e-postayı, telefonunuzdaki Openbot Infinite uygulamasında istediğiniz için aldınız.",
  "status.host.signalLost": "Diğer cihazlar şu anda bu Openbot Infinite'a ulaşamıyor. Yeniden bağlanıyor.",
  "status.host.stopping": "Bu Openbot Infinite özel yapılıyor…",
  "status.host.private": "Bu Openbot Infinite özel.",
  "status.host.removed": "Bu Openbot Infinite hesabınızdan kaldırıldı. Paylaşmak için yeniden yayımlayın.",
} as const satisfies PartialTranslation<typeof source>;
