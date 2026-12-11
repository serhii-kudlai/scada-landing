---
title: "Le coût d'une petite modification dans une séquence de production"
description: "Ajouter une étape à une séquence prend quelques minutes. Tout ce qui l'entoure prend des jours. Où passe ce temps, et quelle logique doit — ou ne doit pas — sortir de l'automate."
date: 2026-12-08
category: article
cover: dashboard
---

Combien coûte l'ajout d'une étape à une séquence de production ?

Pas les heures d'ingénierie. L'ensemble.

## Où passe le temps

L'usine veut changer une seule chose : ajouter une temporisation avant la vidange, inverser l'ordre de deux vannes, modifier un paramètre de recette codé en dur il y a des années. Une demande simple. En pratique, elle se transforme en une chaîne :

1. La ligne continue de tourner à l'ancienne pendant que tout le monde attend l'intégrateur.
2. Quelqu'un se déplace sur site — ou se connecte à distance en espérant que rien ne casse.
3. Le code de l'automate change, les écrans HMI changent, les textes d'alarme changent. La documentation, en général, non.
4. La fois suivante, le même ingénieur doit revenir, car lui seul connaît le projet.

La modification elle-même est petite. Tout ce qui l'entoure prend des jours, et l'usine paie chacun d'eux — en heures de prestataire, en un procédé qui tourne de façon sous-optimale pendant l'attente, et en dépendance envers une seule personne.

## Trois façons dont les usines s'en sortent

**Une matrice d'étapes dans l'automate.** Des tables de paramètres exposées sur le HMI permettent aux opérateurs d'ajuster les durées et parfois l'ordre des étapes. Flexible — jusqu'à ce que la matrice grossisse et que plus personne ne puisse la lire.

**Un système batch complet.** Puissant et standardisé, et généralement tarifé et dimensionné en personnel pour de grandes usines, pas pour une laiterie avec deux ingénieurs.

**Appeler l'intégrateur à chaque fois.** L'option par défaut. Ça marche, c'est lent, et la logique propre de l'usine reste hors de portée de l'usine.

## Ce qu'OBJECTSCADA fait autrement

Dans OBJECTSCADA, une séquence est une liste d'étapes avec des conditions, éditée dans le navigateur. Un technologue ouvre le programme, insère une étape, définit sa condition de transition et enregistre. Les synoptiques, le journal des événements, les tendances et les alarmes suivent, car ils sont générés à partir des mêmes objets — il n'y a pas d'écrans séparés à redessiner.

Les rôles déterminent qui peut modifier la logique, qui peut piloter et qui peut seulement observer. Chaque modification est inscrite dans le journal d'activité : qui a modifié quoi, quand et depuis quelle adresse. La personne suivante peut lire la logique comme une liste d'étapes au lieu de faire la rétro-ingénierie du ladder de quelqu'un d'autre.

## Ce qui reste dans l'automate

L'objection la plus fréquente est légitime : *« la logique a sa place dans l'automate »*. Pour tout ce qui touche à la sécurité, nous sommes entièrement d'accord. Verrouillages, arrêts d'urgence et protections restent dans l'automate, toujours.

Ce qui passe dans la couche SCADA, c'est la logique de procédé que l'on veut réellement modifier : ordre des étapes, durées, paramètres de recette et conditions de transition. L'automate continue de faire ce qu'il fait le mieux — des E/S rapides et déterministes et la protection — et l'usine reprend la main sur les parties qui changent tous les mois.

Et lorsqu'un site a besoin que la séquence elle-même s'exécute dans l'automate, OBJECTSCADA génère le programme Siemens à partir de la même configuration, de sorte que le SCADA et l'automate sont construits à partir d'une source unique.

## Essayez-le sur votre procédé

Si vous avez une séquence qui change plusieurs fois par an, [envoyez-nous une courte description](/fr/#contact) — nous vous montrerons à quoi elle ressemble dans OBJECTSCADA.
