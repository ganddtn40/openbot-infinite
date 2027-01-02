import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/status/computerUse";

export const messages = {
  "status.computerUse.driverNotStarted": "Драйвер управления компьютером не стартовал. {reason}",
  "status.computerUse.driverStoppedBeforeAnswer":
    "Драйвер управления компьютером завершил работу раньше, чем смог ответить.",
  "status.computerUse.driverNoAnswer": "Драйвер управления компьютером не дал ответа. {reason}",
  "status.computerUse.driverStopped": "Драйвер управления компьютером остановился.",
  "status.computerUse.unsupported": "Управление компьютером работает в macOS, Windows и Linux.",
  "status.computerUse.driverMissing": "Драйвера управления компьютером в этой сборке Openbot Infinite нет.",
  "status.computerUse.restartServer":
    "macOS блокирует нажатия и ввод текста, хотя оба разрешения включены. В Openbot Infinite на этом Mac нажмите на этот сервер правой кнопкой мыши и выберите «Перезапустить сервер». Если это повторится, удалите Openbot Infinite из раздела «Универсальный доступ» («Обход защиты системы и приложений» в macOS 27), добавьте его снова и перезапустите сервер.",
  "status.computerUse.restartApp":
    "macOS блокирует нажатия и ввод текста, хотя оба разрешения включены. В Openbot Infinite на этом Mac откройте Настройки > Управление компьютером и выберите «Перезапустить Openbot Infinite». Если это повторится, удалите Openbot Infinite из раздела «Универсальный доступ» («Обход защиты системы и приложений» в macOS 27), добавьте его снова и перезапустите Openbot Infinite.",
  "status.computerUse.inputRefused":
    "На этом рабочем столе Openbot Infinite не может печатать и нажимать в других приложениях. Для задач на сайтах попросите агента использовать браузер Openbot Infinite.",
  "status.computerUse.progressActing": "Работаю в приложении на этом компьютере…",
  "status.computerUse.progressDeciding": "Решаю, что делать дальше в приложении…",
} as const satisfies PartialTranslation<typeof source>;
