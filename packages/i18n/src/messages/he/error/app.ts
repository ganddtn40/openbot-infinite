import type { PartialTranslation } from "../../../message";
import type { messages as source } from "../../en/error/app";

export const messages = {
  "error.app.externalLinkProtocol": "אפשר לפתוח בדפדפן החיצוני רק קישורי HTTP(S).",
  "error.app.notificationsUnsupported": "המערכת הזו אינה תומכת בהתראות שולחן עבודה.",
  "error.app.notificationSettingsMissing": "במערכת הזו אין דף הגדרות התראות.",
  "error.app.notReady": "Openbot Infinite אינו מוכן.",
  "error.app.macSecureStorageUnavailable": "האחסון המאובטח של macOS אינו זמין.",
  "error.app.secretStorageUnavailable": "אחסון הסודות של המערכת אינו זמין.",
  "error.app.remoteIdentityUnavailable": "זהות המארח המרוחק אינה זמינה.",
  "error.app.iceServersMissing": "Remote Signal עדיין לא סיפק שרתי ICE.",
  "error.app.finishLocalTest": "יש לסיים את הבדיקה המקומית לפני החלפת תצוגות.",
  "error.app.windowBlockedBySecuritySoftware":
    "כנראה שתוכנת אבטחה במחשב הזה עצרה את החלון של Openbot Infinite. בתוכנת האבטחה, למשל Kaspersky, יש להוסיף את Openbot Infinite.exe כאפליקציה מהימנה. לאחר מכן יש להפעיל את Openbot Infinite שוב.",
  "error.app.fileWindowUnavailable":
    "Openbot Infinite לא יכול לפתוח חלון קבצים, כי שולחן העבודה הזה של Linux לא יכול לטעון את התמונות שלו. יש להתקין או לתקן את bubblewrap, ולהתקין פורטל שולחן עבודה עם בורר קבצים, למשל xdg-desktop-portal-gtk. לאחר מכן יש להפעיל מחדש את Openbot Infinite.",
} as const satisfies PartialTranslation<typeof source>;
