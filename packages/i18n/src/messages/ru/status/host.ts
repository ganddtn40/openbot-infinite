import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/status/host";

export const messages = {
  "status.host.sessionRecovery":
    "Openbot Infinite не может прочитать сохранённый сеанс. Исходная связка ключей может быть заблокирована или отсутствовать. Восстановите доступ к ней и перезапустите сервер, прежде чем снова войти в аккаунт или сбросить хранилище.",
  "status.host.registered": "Этот Openbot Infinite зарегистрирован, теперь к нему есть доступ через WebRTC.",
  "status.host.keyRotated": "Ключ сервера изменён. Связанные устройства остаются связанными.",
  "status.host.identityUpdated": "Идентификатор сервера изменён.",
  "status.host.starting": "Хост WebRTC запускается…",
  "status.host.ready": "Этот Openbot Infinite готов к подключениям через WebRTC.",
  "status.host.readyEmailSubject": "Ваш сервер Openbot Infinite готов",
  "status.host.readyEmailTitle": "Ваш сервер готов",
  "status.host.readyEmailInstructions":
    "Войдите в Openbot Infinite с этим адресом электронной почты. Затем выберите {name} в списке серверов.",
  "status.host.readyEmailOpen": "Перейти в Openbot Infinite",
  "status.host.readyEmailHelp": "Нужна помощь? Ответьте на это письмо.",
  "status.host.readyEmailFooter": "Вы получили это письмо, потому что заказали сервер с индивидуальной конфигурацией.",
  "status.host.computerLinkEmailSubject": "Настройте Openbot Infinite на компьютере",
  "status.host.computerLinkEmailIntro": "Откройте это письмо на компьютере. Телефон его ждёт.",
  "status.host.computerLinkEmailStepInstall": "Скачайте и установите Openbot Infinite.",
  "status.host.computerLinkEmailStepSignIn": "Войдите с этим адресом эл. почты.",
  "status.host.computerLinkEmailStepPhone": "Вернитесь к телефону. Он подключится сам.",
  "status.host.computerLinkEmailDownload": "Скачать Openbot Infinite",
  "status.host.computerLinkEmailFooter":
    "Вы получили это письмо, потому что запросили его в приложении Openbot Infinite на телефоне.",
  "status.host.signalLost":
    "Другие устройства сейчас не могут подключиться к этому Openbot Infinite. Он подключается снова.",
  "status.host.stopping": "Перевод этого Openbot Infinite в приватный режим…",
  "status.host.private": "Этот Openbot Infinite закрыт для подключений.",
  "status.host.removed":
    "Этот Openbot Infinite удалён из вашего аккаунта. Опубликуйте его снова, чтобы открыть доступ.",
} as const satisfies PartialTranslation<typeof source>;
