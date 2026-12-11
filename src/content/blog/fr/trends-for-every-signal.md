---
title: "Des tendances pour chaque signal, dès le premier jour"
description: "Quand quelque chose tourne mal sur une ligne, la première question est toujours « que s'est-il passé avant ? ». Pourquoi nous archivons chaque signal par défaut et comment trouver une cause en quelques clics."
date: 2026-12-03
category: article
cover: trends
---

*« Tu peux ajouter une tendance pour cette température ? »*

Dans beaucoup de projets SCADA, cette phrase signifie : configurer l'archivage de la variable, créer un objet graphique, le placer sur un écran, régler les axes, tester, déployer. Et cela ne sert qu'à partir de maintenant.

## La question qui arrive toujours trop tard

Quand quelque chose tourne mal sur une ligne, la première question est toujours *que s'est-il passé avant ?* Quelle était la pression quand la pompe s'est arrêtée ? À quelle vitesse la température a-t-elle chuté pendant le lot de nuit ?

Si les tendances doivent être configurées à l'avance, la réponse est trop souvent « on n'enregistrait pas ça ». La cause est perdue, et la suite relève de la devinette.

## Chaque signal est archivé

Dans OBJECTSCADA, chaque signal a un historique dès que l'équipement est configuré. Il n'y a rien à activer variable par variable. Pour analyser un événement :

1. Ouvrez **Tendances** et choisissez deux ou trois variables.
2. Remontez jusqu'à l'équipe de nuit et zoomez sur la chute.
3. Regardez la frise d'états sous le graphique : étapes, programmes et vannes sont tracés sous forme de bandes colorées, vous voyez donc quelle étape était en cours et quelle vanne s'est fermée à ce moment-là.
4. Revenez au temps réel — c'est le même graphique.

Les groupes de capteurs peuvent être enregistrés pour la fois suivante, et n'importe quelle période peut être exportée vers Excel.

## Des tendances là où travaille l'opérateur

Les graphiques ne se trouvent pas que sur la page Tendances. Un graphique peut être placé sur un synoptique, et la fenêtre de programme possède son propre onglet **Tendances** qui affiche soit les équipements de l'étape en cours, soit le programme entier. Depuis la version 5.1, ces graphiques se mettent à jour via le socket et partagent le zoom et le déplacement avec la frise, et faire glisser vers le passé charge la période correspondante.

## L'historique intégré, c'est ce qui permet de trouver la cause

Nous ne considérons pas l'historique comme une fonction qu'on achète ou qu'on configure. C'est ce qui permet à un ingénieur de répondre à la première question après un incident — et il devrait déjà être là quand cette question arrive.

Vous voulez le voir sur vos données ? [Demandez une démo](/fr/#contact).
