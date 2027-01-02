import type { PartialTranslation } from "../../message";
import type { messages as source } from "../en/startup";

export const messages = {
  "startup.failedTitle": "Не удалось запустить Openbot Infinite",
  "startup.failedBody":
    "{message}\n\nВаши локальные данные не сброшены и не перезаписаны. Шаги восстановления описаны в руководстве по устранению неполадок.",
  "startup.damagedDataBody":
    "Данные Openbot Infinite на этом компьютере повреждены, и Openbot Infinite не может их открыть. Ваши локальные данные не были сброшены или перезаписаны.\n\nНе удаляйте папку данных Openbot Infinite. Сделайте её копию, прежде чем пробовать снова. Если Openbot Infinite не откроется после нескольких попыток, он покажет окно восстановления. Там можно экспортировать диагностику и отправить файл вместе с отчётом.",
  "startup.archiveChangedTitle": "Файлы Openbot Infinite изменены",
  "startup.archiveChangedBody":
    "Другая программа изменила файл Openbot Infinite app.asar. Сейчас Openbot Infinite работает, но после выхода он больше не запустится.\n\nЧтобы исправить это, установите Openbot Infinite заново. Ваши локальные данные сохранятся.",
  "startup.archiveChangedDownload": "Скачать Openbot Infinite",
  "startup.filesDamagedBody":
    "Некоторые файлы Openbot Infinite повреждены или отсутствуют.\n\nЧтобы исправить это, установите Openbot Infinite заново. Ваши локальные данные сохранятся.",
  "startup.newerDataUpdatingTitle": "Обновление Openbot Infinite",
  "startup.newerDataUpdatingBody":
    "Более новая версия Openbot Infinite сохранила ваши данные. Openbot Infinite устанавливает последнюю версию и затем откроется снова.\n\nВаши локальные данные не были сброшены или перезаписаны.",
  "startup.newerDataTitle": "Установите последнюю версию Openbot Infinite",
  "startup.newerDataBody":
    "Более новая версия Openbot Infinite сохранила ваши данные, и эта версия ({version}) не может их открыть. Установите последнюю версию, чтобы открыть данные.\n\nВаши локальные данные не были сброшены или перезаписаны.",
  "startup.newerDataDownload": "Скачать Openbot Infinite",
  "startup.newerDataGuide": "Открыть руководство",
  "startup.newerDataQuit": "Выйти",
  "startup.newerDataLoopTitle": "Последняя версия Openbot Infinite не открылась",
  "startup.newerDataLoopBody":
    "Более новая версия Openbot Infinite сохранила ваши данные, и эта версия ({version}) не может их открыть. Openbot Infinite {loopVersion} несколько раз подряд останавливался до открытия, поэтому он не будет установлен снова.\n\nУстановите версию новее {loopVersion}, когда она появится. Чтобы получить помощь, откройте руководство.\n\nВаши локальные данные не были сброшены или перезаписаны.",
  "startup.missingDataTitle": "Openbot Infinite не находит ваших агентов и чаты",
  "startup.missingDataBody":
    "На этом компьютере есть папки агентов от прежнего использования Openbot Infinite, но файл данных Openbot Infinite отсутствует. Если продолжить, Openbot Infinite запустится без агентов и чатов. Папки агентов останутся.\n\nЕсли у вас есть резервная копия, закройте Openbot Infinite и сначала восстановите папку данных Openbot Infinite.",
  "startup.missingDataStart": "Начать с нуля",
  "startup.newerDataReleases": "Показать версии",
  "startup.windowBlockedTitle": "Openbot Infinite не смог открыть окно",
  "startup.windowBlockedBody":
    "Вероятно, защитная программа на этом компьютере остановила окно Openbot Infinite. Установите последнюю версию Openbot Infinite и запустите его снова. Если Openbot Infinite всё ещё не открывается, добавьте Openbot Infinite.exe в доверенные программы в защитной программе. У интеллектуального управления приложениями в «Безопасности Windows» нет такой настройки.\n\nВаши локальные данные не были сброшены или перезаписаны.",
  "startup.windowBlockedUpdatingBody":
    "Вероятно, защитная программа на этом компьютере остановила окно Openbot Infinite. Openbot Infinite устанавливает последнюю версию и затем откроется снова.\n\nВаши локальные данные не были сброшены или перезаписаны.",
  "startup.recoveryWindowTitle": "Восстановление Openbot Infinite",
  "startup.recoveryTitle": "Openbot Infinite не открылся",
  "startup.recoveryBody": {
    one: "Openbot Infinite {version} остановился до открытия {count} раз подряд. Ваши локальные данные не сброшены и не перезаписаны.",
    few: "Openbot Infinite {version} остановился до открытия {count} раза подряд. Ваши локальные данные не сброшены и не перезаписаны.",
    many: "Openbot Infinite {version} остановился до открытия {count} раз подряд. Ваши локальные данные не сброшены и не перезаписаны.",
    other:
      "Openbot Infinite {version} остановился до открытия {count} раза подряд. Ваши локальные данные не сброшены и не перезаписаны.",
  },
  "startup.recoveryHint":
    "Попробуйте снова или установите последнюю версию, которая открывалась. Чтобы получить помощь, экспортируйте диагностику и отправьте файл вместе с отчётом.",
  "startup.recoveryHintLatest":
    "Openbot Infinite не нашёл более раннюю версию, которая может открыть ваши данные. Попробуйте снова или установите последнюю версию. Чтобы получить помощь, экспортируйте диагностику и отправьте файл вместе с отчётом.",
  "startup.recoveryHintDamagedData":
    "Данные Openbot Infinite на этом компьютере повреждены. Другая версия Openbot Infinite тоже не сможет их открыть. Не удаляйте папку данных: откройте её и сделайте копию. Затем экспортируйте диагностику и отправьте файл вместе с отчётом.",
  "startup.recoveryRetry": "Повторить",
  "startup.recoveryPreviousVersion": "Скачать прошлую версию",
  "startup.recoveryLatestVersion": "Скачать последнюю версию",
  "startup.recoveryExportDiagnostics": "Экспорт диагностики",
  "startup.recoveryOpenDataFolder": "Открыть папку данных",
  "startup.recoveryQuit": "Выйти",
  "startup.recoveryDiagnosticsSaved": "Файл диагностики сохранён.",
  "startup.recoveryActionFailed": "Openbot Infinite не удалось выполнить это действие.",
  "startup.databaseTitle": "Подготовка ваших данных",
  "startup.databaseBody": "Openbot Infinite откроется сам, когда всё будет готово.",
  "startup.databaseReading": "Чтение данных",
  "startup.databaseReadAmount": "{read} из {total}",
  "startup.databaseUpdating": "Обновление данных для этой версии",
  "startup.databaseChecking": "Проверка данных на повреждения",
} as const satisfies PartialTranslation<typeof source>;
