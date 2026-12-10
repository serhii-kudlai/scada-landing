---
title: "OBJECTSCADA vs. FUXA"
description: "Wie sich OBJECTSCADA von FUXA, dem Open-Source-Web-SCADA/HMI, unterscheidet: Visualisierung gegenüber Prozessführung mit Schrittketten, Rezepten und Chargen — und wann FUXA die bessere Wahl ist."
competitor: "FUXA"
vendor: "frangoteam (Open Source)"
summary: "Ein Open-Source-Visualisierungswerkzeug oder ein Prozessführungssystem mit Schrittketten, Rezepten und Chargen."
order: 3
---

FUXA ist ein beliebtes Open-Source-Web-SCADA/HMI auf Basis von Node.js. Der Einstieg ist kostenlos, es läuft überall, verbindet sich mit Modbus, OPC UA, MQTT, Siemens S7 und mehr und lässt Sie Bildschirme im Browser zeichnen. Für viele kleine Projekte ist das genau das, was gebraucht wird.

## Kurz gesagt

**FUXA ist ein Visualisierungswerkzeug.** Sie binden Geräte an, zeichnen Bildschirme und verknüpfen Werte damit. Es ist schlank und offen — und die Prozesslogik, die Alarmbehandlung und die Historie rund um diese Bildschirme entwerfen Sie selbst.

**OBJECTSCADA ist ein Prozessführungssystem.** Über die Visualisierung hinaus enthält es das Objektmodell und die Prozesslogik: Schrittketten mit Weiterschaltbedingungen, Rezepte, Chargen mit Phasenhistorie, Alarmmanagement, Rollen und Audit-Trail — dazu die Codegenerierung für Siemens-SPSen.

## Im direkten Vergleich

| | FUXA | OBJECTSCADA |
|---|---|---|
| Modell | Open Source, mit kostenpflichtiger Pro-Edition | Kommerzielle Lizenz mit kostenloser Testphase |
| Schwerpunkt | Web-HMI und Visualisierung | Prozessführung: Objekte, Schrittketten, Rezepte, Chargen |
| Bildschirme | Im Browser-Editor gezeichnet | Prozessbild-Editor plus fertige Geräteobjekte mit Zuständen und Bedienelementen |
| Prozessabläufe | Im eigenen Projekt zu entwerfen | Schrittprogramme mit Weiterschaltbedingungen, Startverriegelungen und Alarmhysterese |
| Alarme | Alarmkonfiguration | Vier Prioritätsstufen, Quittierung, Sirene, Benachrichtigung per E-Mail und SMS |
| Audit | Abhängig von Edition und Einrichtung | Jede Bedienhandlung protokolliert: wer, was, wann, von wo |
| SPS-Engineering | — | Siemens-SCL-Programm und TIA-Portal-Variablentabellen aus dem Projekt generiert |
| Support | Community oder kostenpflichtige Optionen | Direkter Support vom Entwickler, Pilotprojekte |

## Wann FUXA die bessere Wahl ist

- **Einfache Dashboards und HMIs:** ein paar Geräte, ein paar Bildschirme, keine Schrittketten.
- **Kein Budget oder ein Lernprojekt**, bei dem Open Source und voller Zugriff auf den Code am wichtigsten sind.
- **Sie wollen den Code selbst erweitern** und trauen sich zu, einen eigenen Fork zu pflegen.

## Wann OBJECTSCADA besser passt

- **Der Prozess hat Schritte:** CIP, Pasteurisierung, Chargenfertigung, Dosierung — alles mit Schrittketten, Rezepten und Chargenhistorie.
- **Der Betrieb braucht Alarmmanagement und Nachvollziehbarkeit:** Quittierung, Benachrichtigungen, Rollen und Audit-Trail.
- **Sie liefern Projekte an Kunden aus** und brauchen einen Offline-Installer, Updates mit Rollback und einen Hersteller hinter dem Produkt.

## Fazit

FUXA ist ein großartiger Weg, Live-Werte kostenlos auf einen Bildschirm zu bringen. Wenn der Bildschirm nur die Oberfläche eines Prozesses ist, der in Schritten abläuft — mit Rezepten, Alarmen und Menschen, die für Änderungen verantwortlich sind —, liefert OBJECTSCADA diese Ebene direkt mit.

---

*FUXA ist ein Open-Source-Projekt von frangoteam. Die Angaben dazu beruhen auf öffentlichen Quellen, Stand Dezember 2026; die Funktionen unterscheiden sich zwischen Open-Source- und Pro-Edition, aktuelle Details erfahren Sie daher beim Projekt.*
