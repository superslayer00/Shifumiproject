# Shifumi

Le pierre-feuille-ciseaux contre l'ordinateur, en HTML, CSS et JavaScript.
Un clic sur un signe lance une manche : l'ordinateur tire au hasard, le
résultat s'affiche et le score se met à jour.

C'est un projet de début de formation, fait pour manipuler le DOM, les
événements et l'affichage d'un score, sans bibliothèque ni outil de build.

![Aperçu du jeu](apercu.png)

## Jouer

Ouvre `index.html` dans un navigateur. C'est tout.

Ou, depuis ce dossier, avec un petit serveur local :

```bash
python3 -m http.server 8000
```

Puis ouvre http://localhost:8000

## Règles

- La pierre bat les ciseaux.
- Les ciseaux battent le papier.
- Le papier bat la pierre.
- Deux signes identiques font une égalité.

Le bouton **Rejouer** remet le score et le plateau à zéro.

## Structure

```
index.html   # la page : le plateau, le score et les trois boutons
style.css    # la mise en forme (papier, encre, rouge vermillon)
script.js    # le hasard, les règles, le score et les clics
apercu.png   # capture d'écran de la page
```

Le code JavaScript tient en quelques fonctions : `choisirSigneOrdi` tire un
signe au hasard, `quiGagne` applique les règles, `jouer` met à jour la page et
`rejouer` remet tout à zéro.

## Ce que j'ai appris

Lire et modifier des éléments de la page avec `querySelector` et `textContent`,
réagir à un clic avec `addEventListener`, et ranger les règles du jeu dans des
fonctions simples pour pouvoir les relire facilement.
