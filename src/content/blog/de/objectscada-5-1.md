---
title: "OBJECTSCADA 5.1: Was ist neu"
description: "Startverriegelungen, Schritte, die während eines Alarms einfrieren, Verhältnisregelung mit PID, eine Zustandszeitleiste in Trends, Gruppen und Mehrfachbearbeitung im Prozessbild-Editor sowie ein Editor für Behälterabschnitte."
date: 2026-12-10
category: update
cover: editor
---

In Version 5.1 verhalten sich Bedienpult, Prozessbilder und Diagramme anders, daher sollten Bediener vor dem Update kurz eingewiesen werden. Hier ist, was sich geändert hat.

## Prozesslogik

- **Startverriegelungen für Programme.** Ein Programm kann Startbedingungen haben. Solange sie nicht erfüllt sind, startet es nicht – weder per Taste noch durch ein Ereignis oder eine Produktionslinie. Im SPS-Modus werden die Bedingungen in die Steuerung exportiert, sodass die SPS dieselbe Regel durchsetzt.
- **Schritt während eines Alarms einfrieren.** Eine neue Schrittoption hält die Uhr des Schritts an, solange ein von ihm überwachter ERROR-Alarm aktiv ist: Es schalten keine Weiterschaltbedingungen, und Verzögerungen und Timer verschieben sich um die eingefrorene Zeit. Wenn der Alarm zurückgeht, setzt der Schritt dort fort, wo er angehalten hat. Server-Worker und SPS verhalten sich gleich.
- **Hysterese für Alarmbedingungen.** Numerische Alarmbedingungen erhalten eine Aktivierungs- und Deaktivierungshysterese, wie sie Ereignisse bereits hatten. Beispiel: „Druck < 0,3 bar“ mit einer Deaktivierungshysterese von 1,4 löst unter 0,3 bar aus und geht erst bei 1,7 bar zurück.
- **PID: wo die Regelung beginnt.** Die SP-Aktion kann von einem festen Wert, einer Rezeptvariablen, einer Funktion oder dem letzten aktiven Ausgang des Reglers starten – statt immer von null.
- **PID mit einer mathematischen Funktion als Istwert.** So wird eine Verhältnisregelung aufgebaut: Die Funktion berechnet etwa `100 * Wasserdurchfluss / Bierdurchfluss`, und der Sollwert bleibt eine gewöhnliche Zahl aus dem Rezept. Funktioniert auf dem Server und in der SPS.

## Bedienpult

- Jeder Benutzer legt Reihenfolge und Sichtbarkeit der Bereiche und Produktionslinien im Dashboard fest.
- Der aktive Schritt kann über eine Schrittliste oder mit einer Taste **Nächster Schritt** gewechselt werden, beides mit Bestätigung.
- Das Programmfenster auf einem Prozessbild erhält Bedienelemente für Start, Pause und Stopp, **Nächster Schritt** sowie einen Reiter **Trends**, der entweder die Geräte des Schritts oder das gesamte Programm zeigt.
- Eine neue Glocken-Taste im Prozessbild-Viewer setzt alle Geräte im Alarm auf dem geöffneten Prozessbild auf einmal zurück. Von der SPS gesteuerte Geräte bleiben der Steuerung überlassen, die ihren Alarm zurücksetzt, sobald die Ursache behoben ist.

## Trends

- Diskrete Signale – Schritte, Programme, Ventile – werden als Zustandszeitleiste mit Namen und Farben dargestellt: grün für läuft bzw. offen, rot für Alarm, orange für Handbetrieb.
- Diagramme und Zeitleisten teilen Zoom und Verschieben. Ziehen in die Vergangenheit lädt diesen Zeitraum, bis zu einem Fenster von 31 Tagen.
- Diagramme auf Prozessbildern sehen aus wie die Trends-Seite und werden über den Socket statt per Timer aktualisiert.

## Prozessbild-Editor

- **Gruppen:** als Gruppe kopieren, über die Eckgriffe skalieren und eine kopierte Gruppe über Namensmasken an andere Geräte, Bereiche, Linien und Rezeptvariablen neu binden – auch beim Einfügen.
- **Sichtbarkeitsbedingungen:** Ein Element kann im Viewer ausgeblendet oder nur angezeigt werden, solange seine Bedingungen erfüllt sind.
- **Mehrfachbearbeitung:** Mehrere Elemente einer Art auswählen und über ein vollständiges Eigenschaftenfenster bearbeiten. Ein geändertes Feld gilt für alle; alles andere bleibt die eigene Einstellung jedes Elements.
- **Ctrl+Z** macht die letzte Aktion rückgängig. Das Eigenschaftenfenster kann rechts, unten oder schwebend angeordnet werden.
- Werkzeuge platzieren Elemente jetzt dort, wo Sie klicken, nicht an einer festen Stelle.

## Behälter

- Ein geometrischer Behälter erhält einen **Abschnitts-Editor**: Die Abschnitte verlaufen von unten nach oben, jeder mit Typ, Höhe und Durchmessern – Zylinder, Kegel, Kuppeln und Klöpperböden. Beim Speichern werden Gesamthöhe und maximales Volumen des Behälters festgelegt, und die SPS berechnet das Volumen nach derselben Geometrie.
- Einheitenfelder akzeptieren eine vom Benutzer eingegebene eigene Einheit.
- Behälter ohne Füllstandssensor können die Füllstandsskala und das Füllstandsabzeichen ausblenden.

## Projekt und Administration

- Der Projektimport kann in das aktuelle Projekt **zusammenführen** (neue Objekte erhalten freie IDs, bestehende bleiben erhalten) oder es **überschreiben**.
- Eine Datenbanksicherung kann die Bildbibliothek und die Alarmtöne in einem Archiv enthalten.
- Administratoren legen fest, welche Einträge des Seitenmenüs jeder Benutzer sieht.
- Die Seite der E/A-Punkte zeigt Live-Werte.

## Vor dem Update

Starten Sie das Backend mit Migrationen neu und bauen Sie Worker und Frontend neu. Für Objekte im SPS-Modus erzeugen Sie das SPS-Projekt neu und laden es in die Steuerung: Die Programmtabellen haben sich geändert und passen sonst nicht zum alten Steuerungsprogramm.

Die vollständige Liste der Änderungen steht im Changelog, der mit dem Release ausgeliefert wird. Fragen zum Update einer laufenden Anlage – [schreiben Sie uns](/de/#contact).
