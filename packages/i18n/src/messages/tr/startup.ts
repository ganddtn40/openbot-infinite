import type { PartialTranslation } from "../../message";
import type { messages as source } from "../en/startup";

export const messages = {
  "startup.failedTitle": "Openbot Infinite açılamadı",
  "startup.failedBody":
    "{message}\n\nYerel verilerinize dokunulmadı, silinmedi ya da üzerine yazılmadı. Kurtarma adımları için sorun giderme rehberine göz atın.",
  "startup.damagedDataBody":
    "Bu bilgisayardaki Openbot Infinite verileri hasarlı ve Openbot Infinite bu verileri açamıyor. Yerel verileriniz sıfırlanmadı veya üzerine yazılmadı.\n\nOpenbot Infinite veri klasörünü silmeyin. Yeniden denemeden önce klasörün bir kopyasını alın. Openbot Infinite birkaç denemeden sonra da açılmazsa bir kurtarma penceresi gösterir. Orada tanılamayı dışa aktarabilir ve dosyayı raporunuzla gönderebilirsiniz.",
  "startup.archiveChangedTitle": "Openbot Infinite dosyaları değiştirildi",
  "startup.archiveChangedBody":
    "Başka bir program Openbot Infinite’un app.asar dosyasını değiştirdi. Openbot Infinite şu an çalışıyor, ancak kapattıktan sonra açılmayacak.\n\nOnarmak için Openbot Infinite’u yeniden yükleyin. Yerel verileriniz korunur.",
  "startup.archiveChangedDownload": "Openbot Infinite’u indir",
  "startup.filesDamagedBody":
    "Bazı Openbot Infinite dosyaları hasarlı veya eksik.\n\nOnarmak için Openbot Infinite’u yeniden yükleyin. Yerel verileriniz korunur.",
  "startup.newerDataUpdatingTitle": "Openbot Infinite güncelleniyor",
  "startup.newerDataUpdatingBody":
    "Openbot Infinite’un daha yeni bir sürümü verilerinizi kaydetti. Openbot Infinite en son sürümü yüklüyor ve ardından yeniden açılacak.\n\nYerel verileriniz sıfırlanmadı veya üzerine yazılmadı.",
  "startup.newerDataTitle": "En son Openbot Infinite’u yükleyin",
  "startup.newerDataBody":
    "Openbot Infinite’un daha yeni bir sürümü verilerinizi kaydetti ve bu sürüm ({version}) onları açamıyor. Verilerinizi açmak için en son sürümü yükleyin.\n\nYerel verileriniz sıfırlanmadı veya üzerine yazılmadı.",
  "startup.newerDataDownload": "Openbot Infinite’u indir",
  "startup.newerDataGuide": "Kılavuzu aç",
  "startup.newerDataQuit": "Çık",
  "startup.newerDataLoopTitle": "En son Openbot Infinite açılmadı",
  "startup.newerDataLoopBody":
    "Openbot Infinite’un daha yeni bir sürümü verilerinizi kaydetti ve bu sürüm ({version}) onları açamıyor. Openbot Infinite {loopVersion} art arda birkaç kez açılmadan durdu, bu yüzden yeniden yüklenmiyor.\n\n{loopVersion} sürümünden daha yeni bir sürüm çıktığında onu yükleyin. Yardım almak için kılavuzu açın.\n\nYerel verileriniz sıfırlanmadı veya üzerine yazılmadı.",
  "startup.missingDataTitle": "Openbot Infinite ajanlarınızı ve sohbetlerinizi bulamıyor",
  "startup.missingDataBody":
    "Bu bilgisayarda Openbot Infinite’un önceki kullanımından kalan ajan klasörleri var, ancak Openbot Infinite veri dosyası eksik. Devam ederseniz Openbot Infinite ajanlar ve sohbetler olmadan başlar. Ajan klasörleri kalır.\n\nYedeğiniz varsa Openbot Infinite’tan çıkın ve önce Openbot Infinite veri klasörünü geri yükleyin.",
  "startup.missingDataStart": "Boş başlat",
  "startup.newerDataReleases": "Sürümleri göster",
  "startup.windowBlockedTitle": "Openbot Infinite penceresini açamadı",
  "startup.windowBlockedBody":
    "Bu bilgisayardaki güvenlik yazılımı muhtemelen Openbot Infinite penceresini durdurdu. Openbot Infinite'un en son sürümünü yükleyin, ardından yeniden başlatın. Openbot Infinite yine açılmazsa, güvenlik yazılımınızda Openbot Infinite.exe dosyasını güvenilir uygulama olarak ekleyin. Windows Güvenliği'ndeki Akıllı Uygulama Denetimi'nde bunun için bir ayar yoktur.\n\nYerel verileriniz sıfırlanmadı veya üzerine yazılmadı.",
  "startup.windowBlockedUpdatingBody":
    "Bu bilgisayardaki güvenlik yazılımı muhtemelen Openbot Infinite penceresini durdurdu. Openbot Infinite en son sürümü yüklüyor ve ardından yeniden açılacak.\n\nYerel verileriniz sıfırlanmadı veya üzerine yazılmadı.",
  "startup.recoveryWindowTitle": "Openbot Infinite kurtarma",
  "startup.recoveryTitle": "Openbot Infinite açılmadı",
  "startup.recoveryBody": {
    one: "Openbot Infinite {version}, açılmadan önce art arda {count} kez durdu. Yerel verileriniz sıfırlanmadı veya üzerine yazılmadı.",
    other:
      "Openbot Infinite {version}, açılmadan önce art arda {count} kez durdu. Yerel verileriniz sıfırlanmadı veya üzerine yazılmadı.",
  },
  "startup.recoveryHint":
    "Yeniden deneyin veya açılan son sürümü yükleyin. Yardım almak için tanılamayı dışa aktarın ve dosyayı raporunuzla gönderin.",
  "startup.recoveryHintLatest":
    "Openbot Infinite verilerinizi açabilen daha eski bir sürüm bulamadı. Yeniden deneyin veya en son sürümü yükleyin. Yardım almak için tanılamayı dışa aktarın ve dosyayı raporunuzla gönderin.",
  "startup.recoveryHintDamagedData":
    "Bu bilgisayardaki Openbot Infinite verileri hasarlı. Openbot Infinite'un başka bir sürümü de bu verileri açamaz. Veri klasörünü silmeyin: açın ve bir kopyasını alın. Ardından tanılamayı dışa aktarın ve dosyayı raporunuzla gönderin.",
  "startup.recoveryRetry": "Yeniden dene",
  "startup.recoveryPreviousVersion": "Önceki sürümü indir",
  "startup.recoveryLatestVersion": "En son sürümü indir",
  "startup.recoveryExportDiagnostics": "Tanılamayı dışa aktar",
  "startup.recoveryOpenDataFolder": "Veri klasörünü aç",
  "startup.recoveryQuit": "Çık",
  "startup.recoveryDiagnosticsSaved": "Tanılama dosyası kaydedildi.",
  "startup.recoveryActionFailed": "Openbot Infinite bu işlemi yapamadı.",
  "startup.databaseTitle": "Verileriniz hazırlanıyor",
  "startup.databaseBody": "Bu bitince Openbot Infinite kendiliğinden açılır.",
  "startup.databaseReading": "Verileriniz okunuyor",
  "startup.databaseReadAmount": "{read} / {total}",
  "startup.databaseUpdating": "Verileriniz bu sürüm için güncelleniyor",
  "startup.databaseChecking": "Verilerinizde hasar olup olmadığı denetleniyor",
} as const satisfies PartialTranslation<typeof source>;
