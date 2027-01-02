import type { PartialTranslation } from "../../message";
import type { messages as source } from "../en/startup";

export const messages = {
  "startup.failedTitle": "Openbot Infinite לא הצליח להיפתח",
  "startup.failedBody":
    "{message}\n\nהנתונים המקומיים שלך לא אופסו ולא נדרסו. בצעדי השחזור שבמדריך לפתרון בעיות אפשר לקרוא איך להמשיך.",
  "startup.damagedDataBody":
    "הנתונים של Openbot Infinite במחשב הזה פגומים, ו-Openbot Infinite לא יכול לפתוח אותם. הנתונים המקומיים שלך לא אופסו ולא נדרסו.\n\nאל תמחק את תיקיית הנתונים של Openbot Infinite. צור ממנה עותק לפני שתנסה שוב. אם Openbot Infinite לא נפתח אחרי כמה ניסיונות, הוא מציג חלון שחזור. שם אפשר לייצא את נתוני האבחון ולשלוח את הקובץ עם הדיווח שלך.",
  "startup.archiveChangedTitle": "קובצי Openbot Infinite שונו",
  "startup.archiveChangedBody":
    "תוכנה אחרת שינתה את קובץ Openbot Infinite app.asar. Openbot Infinite פועל כעת, אך לא ייפתח לאחר היציאה ממנו.\n\nכדי לתקן את Openbot Infinite, יש להתקין אותו מחדש. הנתונים המקומיים נשמרים.",
  "startup.archiveChangedDownload": "הורדת Openbot Infinite",
  "startup.filesDamagedBody":
    "חלק מקובצי Openbot Infinite פגומים או חסרים.\n\nכדי לתקן את Openbot Infinite, יש להתקין אותו מחדש. הנתונים המקומיים נשמרים.",
  "startup.newerDataUpdatingTitle": "Openbot Infinite מתעדכן",
  "startup.newerDataUpdatingBody":
    "גרסה חדשה יותר של Openbot Infinite שמרה את הנתונים שלך. Openbot Infinite מתקין את הגרסה האחרונה ואז נפתח מחדש.\n\nהנתונים המקומיים שלך לא אופסו ולא נדרסו.",
  "startup.newerDataTitle": "התקנת Openbot Infinite העדכני ביותר",
  "startup.newerDataBody":
    "גרסה חדשה יותר של Openbot Infinite שמרה את הנתונים שלך, והגרסה הזו ({version}) אינה יכולה לפתוח אותם. יש להתקין את הגרסה האחרונה כדי לפתוח את הנתונים.\n\nהנתונים המקומיים שלך לא אופסו ולא נדרסו.",
  "startup.newerDataDownload": "הורדת Openbot Infinite",
  "startup.newerDataGuide": "פתיחת המדריך",
  "startup.newerDataQuit": "יציאה",
  "startup.newerDataLoopTitle": "הגרסה האחרונה של Openbot Infinite לא נפתחה",
  "startup.newerDataLoopBody":
    "גרסה חדשה יותר של Openbot Infinite שמרה את הנתונים שלך, והגרסה הזו ({version}) אינה יכולה לפתוח אותם. Openbot Infinite {loopVersion} נעצר לפני שנפתח כמה פעמים ברצף, ולכן הוא לא יותקן שוב.\n\nיש להתקין גרסה חדשה יותר מ-{loopVersion} כשתהיה זמינה. לקבלת עזרה, יש לפתוח את המדריך.\n\nהנתונים המקומיים שלך לא אופסו ולא נדרסו.",
  "startup.missingDataTitle": "Openbot Infinite לא מוצא את הסוכנים והצ׳אטים שלך",
  "startup.missingDataBody":
    "במחשב הזה יש תיקיות סוכנים משימוש קודם ב-Openbot Infinite, אבל קובץ הנתונים של Openbot Infinite חסר. אם ממשיכים, Openbot Infinite ייפתח בלי סוכנים ובלי צ׳אטים. תיקיות הסוכנים יישארו.\n\nאם יש לך גיבוי, יש לצאת מ-Openbot Infinite ולשחזר קודם את תיקיית הנתונים של Openbot Infinite.",
  "startup.missingDataStart": "התחלה ריקה",
  "startup.newerDataReleases": "הצגת הגרסאות",
  "startup.windowBlockedTitle": "Openbot Infinite לא הצליח לפתוח את החלון שלו",
  "startup.windowBlockedBody":
    "כנראה שתוכנת אבטחה במחשב הזה עצרה את החלון של Openbot Infinite. יש להתקין את הגרסה האחרונה של Openbot Infinite ולהפעיל אותו שוב. אם Openbot Infinite עדיין לא נפתח, יש להוסיף את Openbot Infinite.exe כאפליקציה מהימנה בתוכנת האבטחה. לבקרת אפליקציות חכמה באבטחת Windows אין הגדרה לכך.\n\nהנתונים המקומיים שלך לא אופסו ולא נדרסו.",
  "startup.windowBlockedUpdatingBody":
    "כנראה שתוכנת אבטחה במחשב הזה עצרה את החלון של Openbot Infinite. Openbot Infinite מתקין את הגרסה האחרונה ואז נפתח מחדש.\n\nהנתונים המקומיים שלך לא אופסו ולא נדרסו.",
  "startup.recoveryWindowTitle": "שחזור Openbot Infinite",
  "startup.recoveryTitle": "Openbot Infinite לא נפתח",
  "startup.recoveryBody": {
    one: "Openbot Infinite {version} נעצר לפני שנפתח, פעם אחת ({count}). הנתונים המקומיים שלך לא אופסו ולא נדרסו.",
    two: "Openbot Infinite {version} נעצר לפני שנפתח, פעמיים ברצף ({count}). הנתונים המקומיים שלך לא אופסו ולא נדרסו.",
    other: "Openbot Infinite {version} נעצר לפני שנפתח, {count} פעמים ברצף. הנתונים המקומיים שלך לא אופסו ולא נדרסו.",
  },
  "startup.recoveryHint":
    "נסה שוב, או התקן את הגרסה האחרונה שנפתחה. לקבלת עזרה, ייצא את נתוני האבחון ושלח את הקובץ עם הדיווח שלך.",
  "startup.recoveryHintLatest":
    "Openbot Infinite לא מצא גרסה קודמת שיכולה לפתוח את הנתונים שלך. נסה שוב, או התקן את הגרסה האחרונה. לקבלת עזרה, ייצא את נתוני האבחון ושלח את הקובץ עם הדיווח שלך.",
  "startup.recoveryHintDamagedData":
    "הנתונים של Openbot Infinite במחשב הזה פגומים. גם גרסה אחרת של Openbot Infinite לא יכולה לפתוח אותם. אל תמחק את תיקיית הנתונים: פתח אותה וצור עותק. אחר כך ייצא את נתוני האבחון ושלח את הקובץ עם הדיווח שלך.",
  "startup.recoveryRetry": "נסה שוב",
  "startup.recoveryPreviousVersion": "הורדת הגרסה הקודמת",
  "startup.recoveryLatestVersion": "הורדת הגרסה האחרונה",
  "startup.recoveryExportDiagnostics": "ייצוא אבחון",
  "startup.recoveryOpenDataFolder": "פתיחת תיקיית הנתונים",
  "startup.recoveryQuit": "יציאה",
  "startup.recoveryDiagnosticsSaved": "קובץ האבחון נשמר.",
  "startup.recoveryActionFailed": "Openbot Infinite לא הצליח לבצע את הפעולה הזו.",
  "startup.databaseTitle": "מכין את הנתונים שלך",
  "startup.databaseBody": "Openbot Infinite ייפתח מעצמו בסיום.",
  "startup.databaseReading": "קורא את הנתונים שלך",
  "startup.databaseReadAmount": "{read} מתוך {total}",
  "startup.databaseUpdating": "מעדכן את הנתונים שלך לגרסה הזו",
  "startup.databaseChecking": "בודק אם הנתונים שלך ניזוקו",
} as const satisfies PartialTranslation<typeof source>;
