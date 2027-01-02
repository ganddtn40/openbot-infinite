import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/update";

export const messages = {
  "error.update.unsupported": "Обновления доступны в установленных версиях для компьютера.",
  "error.update.notReady": "Обновление ещё не готово к установке.",
  "error.update.restartFailed": "Openbot Infinite не удалось перезапуститься для установки обновления.",
  "error.update.downloadStalled": "Скачивание обновления перестало отвечать. Повторите попытку.",
  "error.update.downloadStopped":
    "Загрузка обновления остановилась. Проверьте подключение к интернету и повторите попытку.",
  "error.update.downloadNotChecked":
    "Openbot Infinite скачал обновление, но не смог завершить его проверку. Повторите попытку.",
  "error.update.installFailed":
    "Обновление установить не удалось. Выйдите из Openbot Infinite, откройте его снова и попробуйте ещё раз.",
  "error.update.notInstalled": "Последний перезапуск не установил обновление. Перезапустите, чтобы повторить попытку.",
  "error.update.notInstalledAgain":
    "Обновление снова не установилось. Скачайте Openbot Infinite с сайта openbot.run/download и установите его вручную.",
  "error.update.needsAdministrator":
    "Openbot Infinite не смог сам установить обновление, потому что macOS запрашивает пароль администратора для замены Openbot Infinite. Нажмите «Перезапустить» на этом компьютере, затем введите пароль.",
  "error.update.downloadFailed": "Не удалось скачать обновление. Повторите попытку.",
  "error.update.signatureNotConfirmed":
    "Openbot Infinite не удалось проверить обновление. Повторите попытку. Если ошибка повторяется, скачайте Openbot Infinite на openbot.run/download.",
  "error.update.macSignatureRejected":
    "macOS не удалось проверить подпись обновления. Скачайте Openbot Infinite с сайта openbot.run/download и установите его вручную.",
  "error.update.checkFailed": "Не удалось проверить наличие обновлений. Повторите попытку.",
  "error.update.checkStalled": "Проверка обновлений зависла. Попробуйте ещё раз.",
  "error.update.checkOffline":
    "Не удалось подключиться к службе обновлений. Проверьте подключение к интернету и повторите попытку.",
  "error.update.checkUnavailable":
    "Сервис обновлений не ответил. Через несколько минут Openbot Infinite попробует снова сам.",
  "error.update.checkUnavailableLater":
    "Сервис обновлений не ответил. Примерно через час Openbot Infinite попробует снова сам.",
  "error.update.checkNoRelease":
    "Опубликованных обновлений для этой платформы не найдено. Через несколько минут Openbot Infinite попробует снова сам.",
  "error.update.checkNoReleaseLater":
    "Опубликованных обновлений для этой платформы не найдено. Примерно через час Openbot Infinite попробует снова сам.",
  "error.update.managedByNix": "Обновления этой копии Openbot Infinite устанавливает Nix. Обновите её через Nix.",
  "error.update.managedByHost":
    "Обновления на этом Mac устанавливает хост. Обновление остаётся готовым до запуска обслуживания хоста.",
  "error.update.siblingSession":
    "Из этого приложения всё ещё работает другой сеанс Openbot Infinite. Сначала закройте Openbot Infinite во всех других учётных записях пользователей macOS, затем установите обновление снова.",
  "error.update.siblingSessionSameAccount":
    "В этой учётной записи пользователя всё ещё работает другой процесс Openbot Infinite. Закройте его и установите обновление снова.",
  "error.update.siblingCheckFailed":
    "Не удалось проверить другие сеансы Openbot Infinite. Повторите попытку перед установкой.",
  "error.update.readOnlyLocation":
    "Openbot Infinite не может устанавливать обновления из этого места. Закройте Openbot Infinite. В Finder перетащите Openbot Infinite в папку «Программы» (если он уже там, перетащите его наружу и обратно). Затем откройте Openbot Infinite и установите обновление снова.",
  "error.update.appImageMissing":
    "Openbot Infinite не может установить обновление, потому что его файл AppImage был перемещён, переименован или заменён. Закройте Openbot Infinite, затем снова откройте файл AppImage.",
  "error.update.appImageReadOnly":
    "Openbot Infinite не может устанавливать обновления в папку своего файла AppImage. Закройте Openbot Infinite, переместите файл AppImage в папку внутри домашней папки, затем откройте его и снова установите обновление.",
  "error.update.remoteDisabled": "На этом компьютере обновления по команде администраторов сервера отключены.",
  "error.update.restartStarted": "Openbot Infinite уже перезапускается, чтобы установить обновление.",
  "error.update.alreadyRestarting": "Openbot Infinite уже в процессе перезапуска.",
} as const satisfies PartialTranslation<typeof source>;
