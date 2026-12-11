---
title: "OBJECTSCADA ou WinCC Unified"
description: "Comment OBJECTSCADA se compare à Siemens WinCC Unified : ingénierie, licences par PowerTags et par clients, connectivité multi-constructeurs — et quand WinCC Unified est le meilleur choix."
competitor: "WinCC Unified"
vendor: "Siemens"
summary: "Ingénierie dans TIA Portal et licences par PowerTags, face à une configuration dans le navigateur sans limite de variables ni de clients."
order: 2
---

WinCC Unified est le système de supervision actuel de Siemens : configuré dans TIA Portal, avec un runtime web et une intégration poussée avec les automates SIMATIC. OBJECTSCADA travaille lui aussi étroitement avec les automates Siemens — il génère même leurs programmes — mais aborde le travail du côté du procédé plutôt que de l'outil d'ingénierie.

## En bref

**WinCC Unified vit dans TIA Portal.** Les écrans, variables et scripts y sont conçus par un automaticien puis chargés dans le runtime. C'est le choix naturel dans une usine entièrement standardisée sur Siemens.

**OBJECTSCADA vit dans le navigateur.** Les équipements, séquences, recettes et alarmes sont configurés dans le système en fonctionnement, et les technologues de l'usine peuvent modifier eux-mêmes la logique de procédé, avec des rôles et un journal d'audit. Pour les Siemens S7-1200 et S7-1500, le programme automate est généré à partir de cette même configuration.

## Côte à côte

| | WinCC Unified | OBJECTSCADA |
|---|---|---|
| Ingénierie | TIA Portal, par un automaticien | Dans le navigateur, dans le système en fonctionnement |
| Modifier la logique de procédé | Modifier dans TIA Portal puis charger | Modifier étapes et conditions dans le navigateur ; rôles et journal d'audit |
| Licence | Licences runtime par paliers de PowerTags ; licences client supplémentaires | Aucune limite de variables ni de clients ; licence à durée limitée ou perpétuelle |
| Clients opérateur | Clients web, un nombre limité inclus avec le runtime | N'importe quel navigateur sur n'importe quel PC, pupitre ou tablette |
| Logique spécifique | Scripting JavaScript | Configuration et fonctions mathématiques, sans scripting |
| Automates | Optimisé pour SIMATIC ; autres constructeurs via des drivers et OPC UA | Siemens S7, Modbus TCP, OPC UA, MQTT, EtherNet/IP |
| Code automate | Écrit séparément dans TIA Portal | Programme SCL et tables de variables générés à partir du projet SCADA |

## Quand WinCC Unified est le meilleur choix

- **L'usine est standardisée sur Siemens** et le cahier des charges du client impose WinCC.
- **Les pupitres Unified Comfort** et une même ingénierie pour les pupitres et le runtime PC sont importants pour vous.
- **Vous avez besoin du support mondial et des certifications de Siemens** derrière la couche de supervision.

## Quand OBJECTSCADA convient mieux

- **Le nombre de clients et de variables augmente** et vous ne voulez pas que chaque nouveau poste opérateur ou palier de variables implique une nouvelle licence.
- **Équipements hétérogènes :** du Siemens à côté d'appareils Modbus, de serveurs OPC UA, de capteurs MQTT ou d'automates Allen-Bradley.
- **Modifications de procédé sans TIA Portal :** les technologues ajustent eux-mêmes séquences et recettes, et la modification est journalisée.

## En conclusion

WinCC Unified est le choix sûr quand tout est Siemens et que l'ingénierie se fait dans TIA Portal. OBJECTSCADA conserve l'intégration Siemens — jusqu'à la génération du code automate — tout en déplaçant les modifications de procédé courantes vers le navigateur et en supprimant les limites de variables et de clients.

---

*SIMATIC, WinCC et TIA Portal sont des marques de Siemens AG. Les informations sur WinCC Unified reposent sur des sources publiques en date de décembre 2026 ; les licences diffèrent selon la version, vérifiez donc auprès de Siemens pour obtenir les informations à jour.*
