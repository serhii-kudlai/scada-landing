---
title: "Was eine kleine Änderung an einer Produktionsschrittkette kostet"
description: "Einen Schritt in eine Schrittkette einzufügen dauert Minuten. Alles drumherum dauert Tage. Wohin diese Zeit geht und welche Logik aus der SPS herauswandern sollte – und welche nicht."
date: 2026-12-08
category: article
cover: dashboard
---

Was kostet es, einen Schritt in eine Produktionsschrittkette einzufügen?

Nicht die Engineering-Stunden. Das Ganze.

## Wohin die Zeit geht

Der Betrieb will eine Sache ändern: eine Haltezeit vor dem Entleeren einfügen, die Reihenfolge zweier Ventile tauschen, einen Rezeptparameter ändern, der vor Jahren fest einprogrammiert wurde. Eine einfache Anfrage. In der Praxis wird daraus eine Kette:

1. Die Linie läuft auf die alte Art weiter, während alle auf den Integrator warten.
2. Jemand fährt zur Anlage – oder verbindet sich aus der Ferne und hofft, dass nichts kaputtgeht.
3. Der SPS-Code ändert sich, die HMI-Bilder ändern sich, die Alarmtexte ändern sich. Die Dokumentation meist nicht.
4. Beim nächsten Mal muss derselbe Ingenieur wiederkommen, weil nur er das Projekt kennt.

Die Änderung selbst ist klein. Alles drumherum dauert Tage, und der Betrieb bezahlt jeden davon – mit Stunden des Dienstleisters, mit einem Prozess, der während des Wartens suboptimal läuft, und mit der Abhängigkeit von einer Person.

## Drei Wege, wie Betriebe damit umgehen

**Eine Schrittmatrix in der SPS.** Parametertabellen auf dem HMI lassen Bediener Zeiten und manchmal die Schrittreihenfolge anpassen. Flexibel – bis die Matrix wächst und niemand sie mehr lesen kann.

**Ein vollständiges Chargensystem.** Leistungsfähig und standardisiert, und meist preislich und personell auf große Anlagen ausgelegt, nicht auf eine Molkerei mit zwei Ingenieuren.

**Jedes Mal den Integrator rufen.** Der Standardfall. Es funktioniert, es ist langsam, und es hält die eigene Logik des Betriebs aus den Händen des Betriebs.

## Was OBJECTSCADA anders macht

In OBJECTSCADA ist eine Schrittkette eine Liste von Schritten mit Bedingungen, die im Browser bearbeitet wird. Ein Technologe öffnet das Programm, fügt einen Schritt ein, setzt seine Weiterschaltbedingung und speichert. Prozessbilder, Ereignisprotokoll, Trends und Alarme ziehen nach, weil sie aus denselben Objekten erzeugt werden – es gibt keine separaten Bilder, die neu gezeichnet werden müssen.

Rollen legen fest, wer Logik ändern, wer bedienen und wer nur zusehen darf. Jede Änderung wird ins Aktivitätsprotokoll geschrieben: wer was wann und von welcher Adresse geändert hat. Die nächste Person kann die Logik als Liste von Schritten lesen, statt jemandes Kontaktplan per Reverse Engineering zu entschlüsseln.

## Was in der SPS bleibt

Der häufigste Einwand ist berechtigt: *„Logik gehört in die SPS.“* Bei allem, was sicherheitsrelevant ist, stimmen wir vollständig zu. Verriegelungen, Not-Halt und Schutzfunktionen bleiben in der Steuerung, immer.

In die SCADA-Ebene wandert die Prozesslogik, die man tatsächlich ändern will: Schrittreihenfolge, Zeiten, Rezeptparameter und Weiterschaltbedingungen. Die SPS macht weiter, was sie am besten kann – schnelle, deterministische E/A und Schutz –, und der Betrieb erhält die Kontrolle über die Teile, die sich jeden Monat ändern.

Und wo eine Anlage die Schrittkette selbst in der Steuerung ausführen muss, erzeugt OBJECTSCADA das Siemens-Programm aus derselben Konfiguration, sodass SCADA und SPS aus einer Quelle aufgebaut werden.

## Probieren Sie es an Ihrem Prozess aus

Wenn Sie eine Schrittkette haben, die sich mehrmals im Jahr ändert, [senden Sie uns eine kurze Beschreibung](/de/#contact) – wir zeigen, wie sie in OBJECTSCADA aussieht.
