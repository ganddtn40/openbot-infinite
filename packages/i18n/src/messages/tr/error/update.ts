import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/update";

export const messages = {
  "error.update.unsupported": "Güncellemeler, kurulu masaüstü sürümlerinde kullanılabilir.",
  "error.update.notReady": "Kurulmaya hazır bir güncelleme yok.",
  "error.update.restartFailed": "Openbot Infinite, güncellemeyi kurmak için yeniden başlatılamadı.",
  "error.update.downloadStalled": "Güncelleme indirmesi yanıt vermeyi bıraktı. Tekrar deneyin.",
  "error.update.downloadStopped":
    "Güncelleme indirmesi durdu. İnternet bağlantısını kontrol edin, ardından yeniden deneyin.",
  "error.update.downloadNotChecked":
    "Openbot Infinite güncellemeyi indirdi ancak denetimini tamamlayamadı. Tekrar deneyin.",
  "error.update.installFailed": "Güncelleme kurulamadı. Openbot Infinite'tan çıkıp yeniden açın, sonra tekrar deneyin.",
  "error.update.notInstalled": "Son yeniden başlatma güncellemeyi yüklemedi. Tekrar denemek için yeniden başlatın.",
  "error.update.notInstalledAgain":
    "Güncelleme yine yüklenmedi. Openbot Infinite’u openbot.run/download adresinden indirip elle yükleyin.",
  "error.update.needsAdministrator":
    "macOS, Openbot Infinite'u değiştirmek için yönetici parolası istediğinden Openbot Infinite güncellemeyi kendisi yükleyemedi. Bu bilgisayarda Yeniden başlat'a tıklayın, ardından parolayı girin.",
  "error.update.downloadFailed": "Güncelleme indirilemedi. Yeniden deneyin.",
  "error.update.signatureNotConfirmed":
    "Openbot Infinite güncellemeyi doğrulayamadı. Tekrar deneyin. Bu hata sürerse Openbot Infinite'u openbot.run/download adresinden indirin.",
  "error.update.macSignatureRejected":
    "macOS güncellemenin imzasını doğrulayamadı. Openbot Infinite’u openbot.run/download adresinden indirip elle yükleyin.",
  "error.update.checkFailed": "Güncellemeler denetlenemedi. Tekrar deneyin.",
  "error.update.checkStalled": "Güncelleme denetimi yanıt vermeyi durdurdu. Tekrar deneyin.",
  "error.update.checkOffline": "Güncelleme hizmetine ulaşılamadı. İnternet bağlantınızı kontrol edip tekrar deneyin.",
  "error.update.checkUnavailable":
    "Güncelleme hizmeti yanıt vermedi. Openbot Infinite birkaç dakika içinde kendiliğinden yeniden dener.",
  "error.update.checkUnavailableLater":
    "Güncelleme hizmeti yanıt vermedi. Openbot Infinite yaklaşık bir saat içinde kendiliğinden yeniden dener.",
  "error.update.checkNoRelease":
    "Bu platform için yayımlanmış bir güncelleme bulunamadı. Openbot Infinite birkaç dakika içinde kendiliğinden yeniden dener.",
  "error.update.checkNoReleaseLater":
    "Bu platform için yayımlanmış bir güncelleme bulunamadı. Openbot Infinite yaklaşık bir saat içinde kendiliğinden yeniden dener.",
  "error.update.managedByNix": "Bu Openbot Infinite kopyasının güncellemelerini Nix yükler. Nix ile güncelleyin.",
  "error.update.managedByHost":
    "Bu Mac'teki güncellemeleri ana makine kurar. Güncelleme, ana makinenin bakımı çalışana kadar hazır bekler.",
  "error.update.siblingSession":
    "Bu uygulamadan başka bir Openbot Infinite oturumu hâlâ çalışıyor. Önce diğer tüm macOS kullanıcı hesaplarında Openbot Infinite'u durdurun, sonra güncellemeyi yeniden kurun.",
  "error.update.siblingSessionSameAccount":
    "Bu kullanıcı hesabında başka bir Openbot Infinite işlemi hâlâ çalışıyor. Bu işlemi kapatın, ardından güncellemeyi tekrar yükleyin.",
  "error.update.siblingCheckFailed": "Diğer Openbot Infinite oturumları doğrulanamadı. Kurmadan önce tekrar deneyin.",
  "error.update.readOnlyLocation":
    "Openbot Infinite bu konumdan güncelleme yükleyemez. Openbot Infinite'tan çıkın. Finder'da Openbot Infinite'u Uygulamalar klasörüne sürükleyin (zaten oradaysa dışarı sürükleyip geri koyun). Ardından Openbot Infinite'u açın ve güncellemeyi yeniden yükleyin.",
  "error.update.appImageMissing":
    "AppImage dosyası taşındığı, yeniden adlandırıldığı veya değiştirildiği için Openbot Infinite güncellemeyi yükleyemiyor. Openbot Infinite'tan çıkın, sonra AppImage dosyasını yeniden açın.",
  "error.update.appImageReadOnly":
    "Openbot Infinite, AppImage dosyasının bulunduğu klasöre güncelleme yükleyemiyor. Openbot Infinite'tan çıkın, AppImage dosyasını ana klasörünüzdeki bir klasöre taşıyın, sonra dosyayı açıp güncellemeyi yeniden yükleyin.",
  "error.update.remoteDisabled": "Bu bilgisayarda sunucu yöneticilerinin gönderdiği güncellemeler kapatılmış.",
  "error.update.restartStarted": "Openbot Infinite, güncellemeyi kurmak için zaten yeniden başlıyor.",
  "error.update.alreadyRestarting": "Openbot Infinite zaten yeniden başlıyor.",
} as const satisfies PartialTranslation<typeof source>;
