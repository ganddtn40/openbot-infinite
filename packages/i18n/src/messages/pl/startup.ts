import type { PartialTranslation } from "../../message";
import type { messages as source } from "../en/startup";

export const messages = {
  "startup.failedTitle": "Nie udało się uruchomić Openbot Infinite",
  "startup.failedBody":
    "{message}\n\nTwoje lokalne dane nie zostały zresetowane ani nadpisane. Kroki przywracania znajdziesz w przewodniku rozwiązywania problemów.",
  "startup.damagedDataBody":
    "Dane Openbot Infinite na tym komputerze są uszkodzone i Openbot Infinite nie może ich otworzyć. Twoje lokalne dane nie zostały zresetowane ani nadpisane.\n\nNie usuwaj folderu danych Openbot Infinite. Zrób jego kopię, zanim spróbujesz ponownie. Jeśli Openbot Infinite nie otworzy się po kilku próbach, pokaże okno odzyskiwania. Tam możesz wyeksportować diagnostykę i wysłać plik ze zgłoszeniem.",
  "startup.archiveChangedTitle": "Pliki Openbot Infinite zostały zmienione",
  "startup.archiveChangedBody":
    "Inny program zmienił plik app.asar Openbot Infinite. Openbot Infinite działa teraz, ale nie uruchomi się po zamknięciu.\n\nAby naprawić Openbot Infinite, zainstaluj go ponownie. Twoje lokalne dane zostaną zachowane.",
  "startup.archiveChangedDownload": "Pobierz Openbot Infinite",
  "startup.filesDamagedBody":
    "Niektóre pliki Openbot Infinite są uszkodzone lub ich brakuje.\n\nAby naprawić Openbot Infinite, zainstaluj go ponownie. Twoje lokalne dane zostaną zachowane.",
  "startup.newerDataUpdatingTitle": "Aktualizowanie Openbot Infinite",
  "startup.newerDataUpdatingBody":
    "Nowsza wersja Openbot Infinite zapisała Twoje dane. Openbot Infinite instaluje najnowszą wersję, a potem uruchomi się ponownie.\n\nTwoje lokalne dane nie zostały zresetowane ani nadpisane.",
  "startup.newerDataTitle": "Zainstaluj najnowszy Openbot Infinite",
  "startup.newerDataBody":
    "Nowsza wersja Openbot Infinite zapisała Twoje dane, a ta wersja ({version}) nie może ich otworzyć. Zainstaluj najnowszą wersję, aby otworzyć swoje dane.\n\nTwoje lokalne dane nie zostały zresetowane ani nadpisane.",
  "startup.newerDataDownload": "Pobierz Openbot Infinite",
  "startup.newerDataGuide": "Otwórz przewodnik",
  "startup.newerDataQuit": "Zakończ",
  "startup.newerDataLoopTitle": "Najnowszy Openbot Infinite się nie otworzył",
  "startup.newerDataLoopBody":
    "Nowsza wersja Openbot Infinite zapisała Twoje dane, a ta wersja ({version}) nie może ich otworzyć. Openbot Infinite {loopVersion} kilka razy z rzędu zatrzymał się przed otwarciem, więc nie zostanie zainstalowany ponownie.\n\nZainstaluj wersję nowszą niż {loopVersion}, gdy będzie dostępna. Aby uzyskać pomoc, otwórz przewodnik.\n\nTwoje lokalne dane nie zostały zresetowane ani nadpisane.",
  "startup.missingDataTitle": "Openbot Infinite nie może znaleźć Twoich agentów i czatów",
  "startup.missingDataBody":
    "Na tym komputerze są foldery agentów z wcześniejszego używania Openbot Infinite, ale brakuje pliku danych Openbot Infinite. Jeśli będziesz kontynuować, Openbot Infinite uruchomi się bez agentów i bez czatów. Foldery agentów pozostaną.\n\nJeśli masz kopię zapasową, zakończ Openbot Infinite i najpierw przywróć folder danych Openbot Infinite.",
  "startup.missingDataStart": "Uruchom pusty",
  "startup.newerDataReleases": "Pokaż wydania",
  "startup.windowBlockedTitle": "Openbot Infinite nie mógł otworzyć okna",
  "startup.windowBlockedBody":
    "Oprogramowanie zabezpieczające na tym komputerze prawdopodobnie zatrzymało okno Openbot Infinite. Zainstaluj najnowszą wersję Openbot Infinite, a następnie uruchom go ponownie. Jeśli Openbot Infinite nadal się nie otwiera, dodaj Openbot Infinite.exe jako zaufaną aplikację w oprogramowaniu zabezpieczającym. Inteligentna kontrola aplikacji w Zabezpieczeniach Windows nie ma takiego ustawienia.\n\nTwoje lokalne dane nie zostały zresetowane ani nadpisane.",
  "startup.windowBlockedUpdatingBody":
    "Oprogramowanie zabezpieczające na tym komputerze prawdopodobnie zatrzymało okno Openbot Infinite. Openbot Infinite instaluje najnowszą wersję, a potem uruchomi się ponownie.\n\nTwoje lokalne dane nie zostały zresetowane ani nadpisane.",
  "startup.recoveryWindowTitle": "Odzyskiwanie Openbot Infinite",
  "startup.recoveryTitle": "Openbot Infinite się nie otworzył",
  "startup.recoveryBody": {
    one: "Openbot Infinite {version} zatrzymał się przed otwarciem {count} raz z rzędu. Twoje lokalne dane nie zostały zresetowane ani nadpisane.",
    few: "Openbot Infinite {version} zatrzymał się przed otwarciem {count} razy z rzędu. Twoje lokalne dane nie zostały zresetowane ani nadpisane.",
    many: "Openbot Infinite {version} zatrzymał się przed otwarciem {count} razy z rzędu. Twoje lokalne dane nie zostały zresetowane ani nadpisane.",
    other:
      "Openbot Infinite {version} zatrzymał się przed otwarciem {count} razy z rzędu. Twoje lokalne dane nie zostały zresetowane ani nadpisane.",
  },
  "startup.recoveryHint":
    "Spróbuj ponownie albo zainstaluj ostatnią wersję, która się otwierała. Aby uzyskać pomoc, wyeksportuj diagnostykę i wyślij plik ze zgłoszeniem.",
  "startup.recoveryHintLatest":
    "Openbot Infinite nie znalazł wcześniejszej wersji, która może otworzyć Twoje dane. Spróbuj ponownie albo zainstaluj najnowszą wersję. Aby uzyskać pomoc, wyeksportuj diagnostykę i wyślij plik ze zgłoszeniem.",
  "startup.recoveryHintDamagedData":
    "Dane Openbot Infinite na tym komputerze są uszkodzone. Inna wersja Openbot Infinite też ich nie otworzy. Nie usuwaj folderu danych: otwórz go i zrób kopię. Potem wyeksportuj diagnostykę i wyślij plik ze zgłoszeniem.",
  "startup.recoveryRetry": "Spróbuj ponownie",
  "startup.recoveryPreviousVersion": "Pobierz poprzednią wersję",
  "startup.recoveryLatestVersion": "Pobierz najnowszą wersję",
  "startup.recoveryExportDiagnostics": "Eksportuj diagnostykę",
  "startup.recoveryOpenDataFolder": "Otwórz folder danych",
  "startup.recoveryQuit": "Zakończ",
  "startup.recoveryDiagnosticsSaved": "Plik diagnostyki został zapisany.",
  "startup.recoveryActionFailed": "Openbot Infinite nie mógł wykonać tej czynności.",
  "startup.databaseTitle": "Przygotowywanie Twoich danych",
  "startup.databaseBody": "Openbot Infinite otworzy się sam, gdy to się skończy.",
  "startup.databaseReading": "Odczytywanie danych",
  "startup.databaseReadAmount": "{read} z {total}",
  "startup.databaseUpdating": "Aktualizowanie danych do tej wersji",
  "startup.databaseChecking": "Sprawdzanie, czy dane nie są uszkodzone",
} as const satisfies PartialTranslation<typeof source>;
