# SiriusXM

Radio satellite : voyez ce que joue votre chaîne SiriusXM.

## Installation

1. Dans Gladys, ouvrez **Intégrations**, puis le store des intégrations externes.
2. Cherchez **SiriusXM** et cliquez sur **Installer**.
3. Attendez le démarrage du conteneur : l'intégration apparaît dans la liste.

## Configuration

Ouvrez l'onglet **Configuration** et renseignez :

- **Chaîne** : l'identifiant de la chaîne SiriusXM à suivre (par défaut `siriusxmhits1`).
- **Intervalle de rafraîchissement** : fréquence de lecture du morceau en cours, en secondes (60 à 3600).

L'intégration interroge le cloud SiriusXM : elle nécessite Internet et fonctionne partout où le service est accessible. Aucun compte n'est demandé.

## Utilisation

Allez dans **Découverte**, ajoutez l'appareil **SiriusXM** : il expose l'état de lecture, le titre et l'artiste de la chaîne (lecture seule).

## Scènes et tableaux de bord

- **Déclencheur** _Morceau changé_ : se déclenche quand la chaîne démarre un nouveau morceau. Filtre optionnel sur l'artiste ; variables `title`, `artist` et `channel`.
- **Action** _Lire le morceau en cours_ : lit le morceau en cours d'une chaîne (celle configurée par défaut) et renvoie `title`, `artist` et `playing` aux actions suivantes.
- **Widget** _En cours de lecture_ : titre, artiste, chaîne et bouton d'actualisation.

## Aide

Une question ou un problème ? Demandez sur le [forum de la communauté Gladys](https://community.gladysassistant.com) ou ouvrez une issue sur le [dépôt GitHub](https://github.com/gboulvin/gladys-siriusxm/issues).
