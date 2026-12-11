---
title: "OBJECTSCADA 5.1 : les nouveautés"
description: "Verrouillages de démarrage, étapes figées pendant une alarme, régulation de rapport avec PID, une frise d'états sur les tendances, groupes et édition en masse dans l'éditeur de synoptiques, et un éditeur de sections de cuve."
date: 2026-12-10
category: update
cover: editor
---

Dans la version 5.1, le pupitre opérateur, les synoptiques et les graphiques se comportent différemment : les opérateurs devraient donc recevoir une courte présentation avant la mise à jour. Voici ce qui a changé.

## Logique de procédé

- **Verrouillages de démarrage du programme.** Un programme peut avoir des conditions de démarrage. Tant qu'elles ne sont pas remplies, il ne démarre pas — ni depuis un bouton, ni depuis un événement, ni depuis une ligne de production. En mode automate, les conditions sont exportées vers l'automate, qui applique ainsi la même règle.
- **Figer une étape pendant une alarme.** Une nouvelle option d'étape arrête l'horloge de l'étape tant qu'une alarme ERROR qu'elle surveille est active : aucune transition n'est franchie, et les retards et temporisations sont décalés de la durée du gel. Lorsque l'alarme disparaît, l'étape reprend là où elle s'était arrêtée. Le worker serveur et l'automate se comportent de la même façon.
- **Hystérésis pour les conditions d'alarme.** Les conditions d'alarme numériques disposent d'une hystérésis d'activation et de désactivation, comme les événements en avaient déjà. Par exemple, « pression < 0,3 bar » avec une hystérésis de désactivation de 1,4 se déclenche sous 0,3 bar et ne disparaît qu'à 1,7 bar.
- **PID : point de départ de la régulation.** L'action SP peut partir d'une valeur fixe, d'une variable de recette, d'une fonction ou de la dernière sortie active du régulateur — au lieu de toujours partir de zéro.
- **PID avec une fonction mathématique comme variable de procédé.** C'est ainsi que l'on construit une régulation de rapport : la fonction calcule, par exemple, `100 * débit d'eau / débit de bière`, et la consigne reste un nombre ordinaire issu de la recette. Fonctionne sur le serveur et dans l'automate.

## Pupitre opérateur

- Chaque utilisateur définit l'ordre et la visibilité des zones et des lignes de production sur le tableau de bord.
- L'étape active peut être changée depuis une liste d'étapes ou avec un bouton **Étape suivante**, avec confirmation dans les deux cas.
- La fenêtre de programme sur un synoptique reçoit des commandes de démarrage, pause et arrêt, **Étape suivante** et un onglet **Tendances** qui affiche soit les équipements de l'étape, soit le programme entier.
- Un nouveau bouton cloche dans la visionneuse de synoptiques réarme d'un coup tous les équipements en alarme du synoptique ouvert. Les équipements pilotés par l'automate sont laissés à l'automate, qui efface leur alarme dès que la cause a disparu.

## Tendances

- Les signaux discrets — étapes, programmes, vannes — sont tracés sous forme de frise d'états avec noms et couleurs : vert pour en marche ou ouverte, rouge pour alarme, orange pour mode manuel.
- Graphiques et frises partagent le zoom et le déplacement. Faire glisser vers le passé charge la période correspondante, jusqu'à une fenêtre de 31 jours.
- Les graphiques des synoptiques ont le même aspect que la page Tendances et se mettent à jour via le socket plutôt que par minuterie.

## Éditeur de synoptiques

- **Groupes :** copier en tant que groupe, mettre à l'échelle par les poignées d'angle, et réaffecter un groupe copié à d'autres équipements, zones, lignes et variables de recette par masques de noms — y compris au collage.
- **Conditions de visibilité :** un élément peut être masqué dans la visionneuse ou affiché uniquement tant que ses conditions sont remplies.
- **Édition en masse :** sélectionnez plusieurs éléments d'un même type et modifiez-les via un seul panneau de propriétés complet. Un champ modifié s'applique à tous ; tout le reste reste propre à chaque élément.
- **Ctrl+Z** annule la dernière action. Le panneau de propriétés peut se placer à droite, en bas ou flotter.
- Les outils placent désormais les éléments là où vous cliquez, et non à un emplacement fixe.

## Cuves

- Une cuve géométrique reçoit un **éditeur de sections** : les sections vont de bas en haut, chacune avec un type, une hauteur et des diamètres — cylindres, cônes, dômes et fonds bombés. Leur enregistrement fixe la hauteur totale et le volume maximal de la cuve, et l'automate calcule le volume selon la même géométrie.
- Les champs d'unité acceptent une unité personnalisée saisie par l'utilisateur.
- Les cuves sans capteur de niveau peuvent masquer l'échelle de niveau et le badge de remplissage.

## Projet et administration

- L'import de projet peut **fusionner** avec le projet courant (les nouveaux objets reçoivent des ID libres, les existants sont conservés) ou l'**écraser**.
- Une sauvegarde de la base de données peut inclure la bibliothèque d'images et les sons d'alarme dans une seule archive.
- Les administrateurs choisissent les éléments du menu latéral visibles par chaque utilisateur.
- La page des points d'E/S affiche les valeurs en temps réel.

## Avant la mise à jour

Redémarrez le backend avec les migrations et reconstruisez le worker et le frontend. Pour les objets en mode automate, régénérez le projet automate et chargez-le dans l'automate : les tables du programme ont changé et ne correspondront pas sinon à l'ancien programme de l'automate.

La liste complète des modifications figure dans le changelog livré avec la version. Des questions sur la mise à jour d'une installation en service ? [Écrivez-nous](/fr/#contact).
