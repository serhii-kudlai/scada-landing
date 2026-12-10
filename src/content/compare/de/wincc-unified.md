---
title: "OBJECTSCADA vs. WinCC Unified"
description: "Wie sich OBJECTSCADA von Siemens WinCC Unified unterscheidet: Engineering, Lizenzierung nach PowerTags und Clients, herstellerübergreifende Anbindung — und wann WinCC Unified die bessere Wahl ist."
competitor: "WinCC Unified"
vendor: "Siemens"
summary: "Engineering im TIA Portal und Lizenzen nach PowerTags oder Konfiguration im Browser ohne Begrenzung bei Tags und Clients."
order: 2
---

WinCC Unified ist das aktuelle Visualisierungssystem von Siemens: im TIA Portal projektiert, mit webbasierter Runtime und tiefer Integration in SIMATIC-Steuerungen. Auch OBJECTSCADA arbeitet eng mit Siemens-SPSen zusammen — es generiert sogar deren Programme —, geht die Aufgabe aber von der Prozessseite her an statt vom Engineering-Werkzeug.

## Kurz gesagt

**WinCC Unified lebt im TIA Portal.** Bilder, Tags und Skripte werden dort von einem Automatisierungsingenieur projektiert und in die Runtime geladen. In einer vollständig auf Siemens standardisierten Anlage ist das die naheliegende Wahl.

**OBJECTSCADA lebt im Browser.** Geräte, Schrittketten, Rezepte und Alarme werden im laufenden System konfiguriert, und die Technologen der Anlage können die Prozesslogik selbst ändern — mit Rollen und Audit-Trail. Für Siemens S7-1200 und S7-1500 wird das SPS-Programm aus genau dieser Konfiguration generiert.

## Im direkten Vergleich

| | WinCC Unified | OBJECTSCADA |
|---|---|---|
| Engineering | TIA Portal, durch einen Automatisierungsingenieur | Im Browser, im laufenden System |
| Prozesslogik ändern | Im TIA Portal bearbeiten und laden | Schritte und Bedingungen im Browser bearbeiten; Rollen und Audit-Trail |
| Lizenzierung | Runtime-Lizenzen gestaffelt nach PowerTags; zusätzliche Client-Lizenzen | Keine Begrenzung bei Tags oder Clients; Zeit- oder Dauerlizenz |
| Bedien-Clients | Webbasierte Clients, eine begrenzte Anzahl in der Runtime enthalten | Jeder Browser auf jedem PC, Panel oder Tablet |
| Eigene Logik | Skripting in JavaScript | Konfiguration und mathematische Funktionen, kein Skripting nötig |
| Steuerungen | Optimiert für SIMATIC; andere Hersteller über Treiber und OPC UA | Siemens S7, Modbus TCP, OPC UA, MQTT, EtherNet/IP |
| SPS-Code | Separat im TIA Portal geschrieben | SCL-Programm und Variablentabellen aus dem SCADA-Projekt generiert |

## Wann WinCC Unified die bessere Wahl ist

- **Die Anlage ist auf Siemens standardisiert** und die Spezifikation des Kunden schreibt WinCC vor.
- **Unified Comfort Panels** und dasselbe Engineering für Panels und PC-Runtime sind Ihnen wichtig.
- **Sie brauchen den weltweiten Support und die Zertifizierungen von Siemens** hinter der Visualisierungsebene.

## Wann OBJECTSCADA besser passt

- **Client- und Tag-Zahlen wachsen**, und Sie wollen nicht, dass jede neue Bedienstation oder Tag-Stufe eine neue Lizenz bedeutet.
- **Gemischte Ausrüstung:** Siemens neben Modbus-Geräten, OPC-UA-Servern, MQTT-Sensoren oder Allen-Bradley-Steuerungen.
- **Prozessänderungen ohne TIA Portal:** Technologen passen Schrittketten und Rezepte selbst an, und die Änderung wird protokolliert.

## Fazit

WinCC Unified ist die sichere Wahl, wenn alles Siemens ist und das Engineering im TIA Portal stattfindet. OBJECTSCADA behält die Siemens-Integration bei — bis hin zur Generierung des SPS-Codes —, verlagert aber alltägliche Prozessänderungen in den Browser und hebt die Begrenzungen bei Tags und Clients auf.

---

*SIMATIC, WinCC und TIA Portal sind Marken der Siemens AG. Die Angaben zu WinCC Unified beruhen auf öffentlichen Quellen, Stand Dezember 2026; die Lizenzierung unterscheidet sich je nach Version, aktuelle Details erfragen Sie daher bitte bei Siemens.*
