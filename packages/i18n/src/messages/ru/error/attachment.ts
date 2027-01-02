import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/attachment";

export const messages = {
  "error.attachment.notFound": "Такого вложения нет.",
  "error.attachment.fileTooLarge": "Файл превышает лимит в 100 МБ.",
  "error.attachment.namedFileTooLarge": "{name} превышает лимит 100 МБ.",
  "error.attachment.emptyFile":
    "Файл {name} пуст, или Openbot Infinite не может его прочитать. Сохраните файл заново, затем прикрепите его снова.",
  "error.attachment.totalTooLarge": "Вложения превышают общий лимит в 250 МБ.",
  "error.attachment.unavailable": "Этого файла больше нет.",
  "error.attachment.noApp":
    "Ни одно приложение на этом компьютере не открыло этот файл. Скачайте его, а затем откройте в файловом менеджере.",
  "error.attachment.downloadsUnavailable":
    "Openbot Infinite не может найти или создать папку «Загрузки». Проверьте папку и повторите попытку.",
  "error.attachment.tooMany": "Выберите не больше файлов: {limit}.",
  "error.attachment.hiddenFiles":
    "Другие файлы в этом сообщении ({total}): {names}. Обновите Openbot Infinite, чтобы их увидеть.",
  "error.attachment.mediaUnsupported":
    "Вложения MP3 и MOV на этом сервере не поддерживаются. Обновите Openbot Infinite на хосте и повторите.",
  "error.attachment.emlUnsupported":
    "Вложения EML на этом сервере не поддерживаются. Обновите Openbot Infinite на хосте и повторите.",
  "error.attachment.zipUnsupported":
    "Этот сервер не поддерживает вложения ZIP. Обновите Openbot Infinite на хосте и повторите попытку.",
  "error.attachment.mp4Unsupported":
    "Этот сервер не поддерживает вложения MP4. Обновите Openbot Infinite на хосте и повторите попытку.",
  "error.attachment.svgUnsupported":
    "Этот сервер не поддерживает вложения SVG. Обновите Openbot Infinite на хосте и повторите попытку.",
  "error.attachment.previewTooLarge": "Файл превышает лимит в 100 МБ.",
} as const satisfies PartialTranslation<typeof source>;
