---
title: "OBJECTSCADA ou FUXA"
description: "Comment OBJECTSCADA se compare à FUXA, le SCADA/HMI web open source : supervision face à contrôle de procédé avec séquences, recettes et lots — et quand FUXA est le meilleur choix."
competitor: "FUXA"
vendor: "frangoteam (open source)"
summary: "Un outil de visualisation open source, face à un système de contrôle de procédé avec séquences, recettes et lots."
order: 3
---

FUXA est un SCADA/HMI web open source populaire, construit sur Node.js. Il est gratuit pour démarrer, fonctionne partout, se connecte à Modbus, OPC UA, MQTT, Siemens S7 et plus encore, et permet de dessiner des écrans dans le navigateur. Pour beaucoup de petits projets, c'est exactement ce qu'il faut.

## En bref

**FUXA est un outil de visualisation.** Vous connectez des équipements, dessinez des écrans et y liez des valeurs. Il est léger et ouvert — et la logique de procédé, la gestion des alarmes et l'historique autour de ces écrans restent à concevoir par vous.

**OBJECTSCADA est un système de contrôle de procédé.** En plus de la visualisation, il inclut le modèle objet et la logique de procédé : séquences à étapes avec conditions de transition, recettes, lots avec historique des phases, gestion des alarmes, rôles et journal d'audit — ainsi que la génération de code pour automates Siemens.

## Côte à côte

| | FUXA | OBJECTSCADA |
|---|---|---|
| Modèle | Open source, avec une édition Pro payante | Licence commerciale avec essai gratuit |
| Orientation | HMI web et visualisation | Contrôle de procédé : objets, séquences, recettes, lots |
| Écrans | Dessinés dans l'éditeur du navigateur | Éditeur de synoptiques plus objets d'équipement prêts avec états et commandes |
| Séquences de procédé | À concevoir dans votre projet | Programmes à étapes avec conditions de transition, verrouillages de démarrage et hystérésis d'alarme |
| Alarmes | Configuration des alarmes | Quatre niveaux de gravité, acquittement, sirène, notifications par e-mail et SMS |
| Audit | Dépend de l'édition et de la configuration | Chaque action opérateur journalisée : qui, quoi, quand, d'où |
| Ingénierie automate | — | Programme Siemens SCL et tables de variables TIA Portal générés à partir du projet |
| Support | Communauté, ou options payantes | Support direct de l'éditeur, projets pilotes |

## Quand FUXA est le meilleur choix

- **Tableaux de bord et IHM simples :** quelques équipements, quelques écrans, pas de séquences.
- **Budget nul ou projet d'apprentissage,** où l'open source et l'accès complet au code comptent avant tout.
- **Vous voulez étendre le code vous-même** et êtes à l'aise avec la maintenance d'un fork.

## Quand OBJECTSCADA convient mieux

- **Le procédé comporte des étapes :** CIP, pasteurisation, fabrication par lots, dosage — tout ce qui implique des séquences, des recettes et un historique des lots.
- **L'exploitation a besoin de gestion des alarmes et de traçabilité des responsabilités :** acquittement, notifications, rôles et journal d'audit.
- **Vous livrez des projets à des clients** et avez besoin d'un installateur hors ligne, de mises à jour avec retour arrière et d'un éditeur derrière le produit.

## En conclusion

FUXA est un excellent moyen d'afficher gratuitement des valeurs en temps réel à l'écran. Quand l'écran n'est que la surface d'un procédé qui se déroule par étapes, avec des recettes, des alarmes et des personnes responsables des modifications, OBJECTSCADA vous apporte cette couche prête à l'emploi.

---

*FUXA est un projet open source de frangoteam. Les informations à son sujet reposent sur des sources publiques en date de décembre 2026 ; les fonctionnalités diffèrent entre les éditions open source et Pro, vérifiez donc auprès du projet pour obtenir les informations à jour.*
