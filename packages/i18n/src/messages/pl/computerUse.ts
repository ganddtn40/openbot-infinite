import type { PartialTranslation } from "../../message";
import type { messages as source } from "../en/computerUse";

export const messages = {
  "computerUse.permission.screenRecording.title": "Nagrywanie ekranu",
  "computerUse.permission.screenRecording.description": "Pozwala Openbot Infinite widzieć okna aplikacji.",
  "computerUse.permission.screenRecording.stillMissing":
    "Jeśli przełącznik jest już włączony, usuń Openbot Infinite z Nagrywania ekranu i dźwięku systemowego przyciskiem − i dodaj go ponownie. Następnie uruchom ponownie Openbot Infinite.",
  "computerUse.permission.screenRecording.pane": "Nagrywanie ekranu i dźwięku systemowego",
  "computerUse.permission.accessibility.title": "Dostępność",
  "computerUse.permission.accessibility.description": "Pozwala Openbot Infinite klikać i pisać.",
  "computerUse.permission.accessibility.stillMissing":
    "Jeśli przełącznik jest już włączony, usuń Openbot Infinite z Dostępności przyciskiem − i dodaj go ponownie.",
  "computerUse.permission.accessibility.pane": "Dostępność",
  "computerUse.permission.accessibility.newName":
    "W macOS 27 strona „Dostępność” nazywa się „Obejście ochrony systemowej i aplikacji”.",
  "computerUse.error.check": "Openbot Infinite nie mógł sprawdzić Sterowania komputerem.",
  "computerUse.error.openSettings": "Openbot Infinite nie mógł otworzyć Ustawień systemowych.",
  "computerUse.error.startDriver": "Openbot Infinite nie mógł uruchomić sterownika Sterowania komputerem.",
  "computerUse.checkAgain": "Sprawdź ponownie",
  "computerUse.checking": "Sprawdzanie Sterowania komputerem",
  "computerUse.unavailable.title": "Sterowanie komputerem nie jest jeszcze dostępne",
  "computerUse.permissions.title": "Uprawnienia systemowe",
  "computerUse.permissions.description": "Uprawnieniami zarządza macOS.",
  "computerUse.browserProfileAccess.title": "Używaj zalogowanych profili przeglądarki",
  "computerUse.browserProfileAccess.description":
    "Wszyscy agenci z dostępem do tego komputera mogą korzystać ze zdalnego debugowania, aby uzyskać dostęp do Twoich kont w Chrome i innych obsługiwanych przeglądarkach. Zmiana ustawienia ponownie uruchamia funkcję obsługi komputera.",
  "computerUse.ready.title": "Sterowanie komputerem jest gotowe",
  "computerUse.ready.description":
    "Openbot Infinite widzi aplikacje na tym komputerze i może ich używać. Ten system nie wymaga dodatkowych uprawnień.",
  "computerUse.limited.title": "Sterowanie komputerem jest ograniczone na tym pulpicie",
  "computerUse.openSettingsFailed.title": "Nie udało się otworzyć Ustawień systemowych",
  "computerUse.restartRequired.title": "Wymagane ponowne uruchomienie",
  "computerUse.restartRequired.description":
    "macOS nadal blokuje klikanie i pisanie. Jeśli to wróci po ponownym uruchomieniu, usuń Openbot Infinite z Dostępności i dodaj go ponownie.",
  "computerUse.restartRequired.action": "Uruchom ponownie Openbot Infinite",
  "computerUse.compact.title": "Włącz Sterowanie komputerem",
  "computerUse.compact.description": "Pozwól Openbot Infinite widzieć aplikacje na tym komputerze i ich używać.",
  "computerUse.granted": "Przyznano",
  "computerUse.opening": "Otwieranie…",
  "computerUse.manage": "Zarządzaj",
  "computerUse.grant": "Przyznaj",
  "computerUse.manageLabel": "Zarządzaj: {permission}",
  "computerUse.grantLabel": "Przyznaj: {permission}",
  "computerUse.help.title": "Włącz: {permission}",
  "computerUse.help.enabled": "Włączono {permission}",
  "computerUse.help.enableApp": "Włącz przełącznik obok {name}.",
  "computerUse.help.ifMissing": "Jeśli aplikacji nie ma na liście, przeciągnij ją tam.",
  "computerUse.help.select": "Naciśnij {shortcut}, aby zaznaczyć obszar.",
  "computerUse.help.reopen": "Jeśli macOS o to poprosi, zamknij i ponownie otwórz {name}.",
  "computerUse.help.dragLabel": "Przeciągnij {name} do Ustawień systemowych lub naciśnij, aby pokazać w Finderze",
  "computerUse.help.showInFinder": "Pokaż w Finderze",
  "computerUse.help.revealFailed": "Nie udało się pokazać aplikacji w Finderze.",
  "computerUse.help.dragFailed": "Nie udało się przeciągnąć aplikacji.",
  "computerUse.highlight.working": "Openbot Infinite pracuje w: {title}",
} as const satisfies PartialTranslation<typeof source>;
