---
title: "Trendy dla każdego sygnału od pierwszego dnia"
description: "Gdy na linii coś pójdzie nie tak, pierwsze pytanie zawsze brzmi: „co działo się wcześniej?”. Dlaczego domyślnie archiwizujemy każdy sygnał i jak znaleźć przyczynę w kilku kliknięciach."
date: 2026-12-03
category: article
cover: trends
---

*„Możesz dodać trend dla tej temperatury?”*

W wielu projektach SCADA to zdanie oznacza: skonfigurować rejestrację dla tagu, utworzyć obiekt wykresu, umieścić go na ekranie, ustawić osie, przetestować, wdrożyć. I pomaga to dopiero od teraz.

## Pytanie, które zawsze przychodzi za późno

Gdy na linii coś pójdzie nie tak, pierwsze pytanie zawsze brzmi: *co działo się wcześniej?* Jakie było ciśnienie, gdy pompa się zatrzymała? Jak szybko spadała temperatura podczas nocnej partii?

Jeśli trendy trzeba konfigurować z wyprzedzeniem, odpowiedź zbyt często brzmi „tego nie rejestrowaliśmy”. Przyczyna przepada, a następny krok to zgadywanie.

## Każdy sygnał jest archiwizowany

W OBJECTSCADA każdy sygnał ma historię od momentu skonfigurowania urządzenia. Nie trzeba niczego włączać dla poszczególnych tagów. Aby przeanalizować zdarzenie:

1. Otwórz **Trendy** i wybierz dwa lub trzy tagi.
2. Przewiń wstecz do nocnej zmiany i powiększ moment spadku.
3. Spójrz na oś stanów pod wykresem: kroki, programy i zawory są rysowane jako kolorowe pasy, więc widać, który krok był aktywny i który zawór zamknął się w tym momencie.
4. Wróć do podglądu na żywo — to ten sam wykres.

Grupy czujników można zapisać na następny raz, a dowolny okres wyeksportować do Excel.

## Trendy tam, gdzie pracuje operator

Wykresy są nie tylko na stronie Trendy. Wykres można umieścić na ekranie synoptycznym, a okno programu ma własną zakładkę **Trendy**, która pokazuje urządzenia bieżącego kroku albo cały program. Od wersji 5.1 te wykresy odświeżają się przez socket i mają wspólne powiększanie i przesuwanie z osią stanów, a przeciągnięcie w przeszłość wczytuje ten okres.

## Wbudowana historia to sposób na znalezienie przyczyny

Nie traktujemy historii jako funkcji, którą się kupuje lub konfiguruje. To ona pozwala inżynierowi odpowiedzieć na pierwsze pytanie po incydencie — i powinna już być na miejscu, gdy to pytanie padnie.

Chcesz zobaczyć to na swoich danych? [Poproś o demo](/pl/#contact).
