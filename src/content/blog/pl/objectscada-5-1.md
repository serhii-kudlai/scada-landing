---
title: "OBJECTSCADA 5.1: co nowego"
description: "Blokady startu, kroki zamrażane na czas alarmu, regulacja proporcji z PID, oś stanów na trendach, grupy i edycja zbiorcza w edytorze ekranów oraz edytor sekcji zbiornika."
date: 2026-12-10
category: update
cover: editor
---

W wersji 5.1 pulpit operatora, ekrany synoptyczne i wykresy działają inaczej, dlatego przed aktualizacją operatorzy powinni przejść krótki instruktaż. Oto co się zmieniło.

## Logika procesu

- **Blokady startu programu.** Program może mieć warunki startu. Dopóki nie są spełnione, program nie wystartuje — ani z przycisku, ani od zdarzenia, ani z linii produkcyjnej. W trybie PLC warunki są eksportowane do sterownika, więc sterownik PLC egzekwuje tę samą regułę.
- **Zamrożenie kroku na czas alarmu.** Nowa opcja kroku zatrzymuje zegar kroku, dopóki aktywny jest obserwowany przez niego alarm ERROR: żadne przejścia nie są wykonywane, a opóźnienia i timery przesuwają się o czas zamrożenia. Gdy alarm ustąpi, krok kontynuuje od miejsca, w którym się zatrzymał. Worker serwera i sterownik PLC zachowują się tak samo.
- **Histereza dla warunków alarmów.** Liczbowe warunki alarmów otrzymują histerezę aktywacji i dezaktywacji, tak jak miały już zdarzenia. Na przykład „ciśnienie < 0,3 bar” z histerezą dezaktywacji 1,4 zadziała poniżej 0,3 bar, a ustąpi dopiero przy 1,7 bar.
- **PID: od czego zaczyna się regulacja.** Akcja SP może startować od stałej wartości, zmiennej receptury, funkcji lub ostatniego aktywnego wyjścia regulatora — zamiast zawsze od zera.
- **PID z funkcją matematyczną jako wartością procesową.** Tak buduje się regulację proporcji: funkcja oblicza na przykład `100 * przepływ wody / przepływ piwa`, a wartość zadana pozostaje zwykłą liczbą z receptury. Działa na serwerze i w sterowniku PLC.

## Pulpit operatora

- Każdy użytkownik ustala kolejność i widoczność obszarów oraz linii produkcyjnych na pulpicie.
- Aktywny krok można zmienić z listy kroków lub przyciskiem **Następny krok**, w obu przypadkach z potwierdzeniem.
- Okno programu na ekranie synoptycznym otrzymuje przyciski start, pauza i stop, **Następny krok** oraz zakładkę **Trendy**, która pokazuje urządzenia kroku albo cały program.
- Nowy przycisk z dzwonkiem w podglądzie ekranu resetuje naraz wszystkie urządzenia w stanie alarmu na otwartym ekranie. Urządzenia sterowane przez PLC pozostają w gestii sterownika, który kasuje ich alarm, gdy przyczyna zniknie.

## Trendy

- Sygnały dyskretne — kroki, programy, zawory — są rysowane jako oś stanów z nazwami i kolorami: zielony dla pracy lub otwarcia, czerwony dla alarmu, pomarańczowy dla trybu ręcznego.
- Wykresy i osie stanów mają wspólne powiększanie i przesuwanie. Przeciągnięcie w przeszłość wczytuje ten okres, do okna 31 dni.
- Wykresy na ekranach synoptycznych wyglądają jak strona Trendy i odświeżają się przez socket zamiast według timera.

## Edytor ekranów

- **Grupy:** kopiowanie jako grupa, skalowanie za uchwyty narożne oraz ponowne powiązanie skopiowanej grupy z innymi urządzeniami, obszarami, liniami i zmiennymi receptury według masek nazw — również przy wklejaniu.
- **Warunki widoczności:** element można ukryć w podglądzie lub pokazywać tylko wtedy, gdy jego warunki są spełnione.
- **Edycja zbiorcza:** zaznacz kilka elementów jednego rodzaju i edytuj je w jednym pełnym panelu właściwości. Zmienione pole stosuje się do wszystkich; reszta pozostaje własnym ustawieniem każdego elementu.
- **Ctrl+Z** cofa ostatnią czynność. Panel właściwości może być po prawej, na dole lub pływający.
- Narzędzia umieszczają teraz elementy tam, gdzie klikniesz, a nie w stałym miejscu.

## Zbiorniki

- Zbiornik geometryczny otrzymuje **edytor sekcji**: sekcje idą od dołu do góry, każda z typem, wysokością i średnicami — walce, stożki, kopuły i dennice. Ich zapisanie ustala całkowitą wysokość i maksymalną objętość zbiornika, a sterownik PLC oblicza objętość według tej samej geometrii.
- Pola jednostek przyjmują własną jednostkę wpisaną przez użytkownika.
- Zbiorniki bez czujnika poziomu mogą ukryć skalę poziomu i znacznik napełnienia.

## Projekt i administracja

- Import projektu może **scalić** go z bieżącym projektem (nowe obiekty dostają wolne ID, istniejące pozostają) albo go **nadpisać**.
- Kopia zapasowa bazy danych może zawierać bibliotekę obrazów i dźwięki alarmów w jednym archiwum.
- Administratorzy wybierają, które pozycje menu bocznego widzi każdy użytkownik.
- Strona punktów we/wy pokazuje bieżące wartości.

## Przed aktualizacją

Uruchom ponownie backend z migracjami i przebuduj workera oraz frontend. Dla obiektów w trybie PLC wygeneruj ponownie projekt PLC i wgraj go do sterownika: tabele programów się zmieniły i w przeciwnym razie nie będą pasować do starego programu sterownika.

Pełna lista zmian znajduje się w changelogu dołączonym do wydania. Pytania dotyczące aktualizacji działającego zakładu — [napisz do nas](/pl/#contact).
