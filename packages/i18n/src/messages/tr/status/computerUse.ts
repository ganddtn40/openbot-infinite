import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/status/computerUse";

export const messages = {
  "status.computerUse.driverNotStarted": "Bilgisayar Kullanımı sürücüsü çalışmaya başlamadı. {reason}",
  "status.computerUse.driverStoppedBeforeAnswer": "Bilgisayar Kullanımı sürücüsü cevap vermeden kapandı.",
  "status.computerUse.driverNoAnswer": "Bilgisayar Kullanımı sürücüsünden cevap gelmedi. {reason}",
  "status.computerUse.driverStopped": "Bilgisayar Kullanımı sürücüsü kapandı.",
  "status.computerUse.unsupported": "Bilgisayar Kullanımı macOS, Windows ve Linux'ta kullanılabilir.",
  "status.computerUse.driverMissing": "Bu Openbot Infinite derlemesinde Bilgisayar Kullanımı sürücüsü yok.",
  "status.computerUse.restartServer":
    "Her iki izin de açık olduğu halde macOS tıklamayı ve yazmayı engelliyor. Bu Mac'teki Openbot Infinite'ta bu sunucuya sağ tıklayıp “Sunucuyu yeniden başlat”ı seçin. Yine olursa Openbot Infinite'u “Erişilebilirlik”ten (macOS 27'de “Sistem ve Uygulama Korumasını Geçersiz Kılma”) kaldırın, yeniden ekleyin ve sunucuyu yeniden başlatın.",
  "status.computerUse.restartApp":
    "Her iki izin de açık olduğu halde macOS tıklamayı ve yazmayı engelliyor. Bu Mac'teki Openbot Infinite'ta Ayarlar > Bilgisayar Kullanımı'nı açıp “Openbot Infinite'u yeniden başlat”ı seçin. Yine olursa Openbot Infinite'u “Erişilebilirlik”ten (macOS 27'de “Sistem ve Uygulama Korumasını Geçersiz Kılma”) kaldırın, yeniden ekleyin ve Openbot Infinite'u yeniden başlatın.",
  "status.computerUse.inputRefused":
    "Bu masaüstünde Openbot Infinite diğer uygulamalarda yazamaz veya tıklayamaz. Web sitelerindeki görevler için ajandan Openbot Infinite tarayıcısını kullanmasını isteyin.",
  "status.computerUse.progressActing": "Bu bilgisayarda bir uygulama kullanılıyor…",
  "status.computerUse.progressDeciding": "Uygulamadaki sonraki adım belirleniyor…",
} as const satisfies PartialTranslation<typeof source>;
