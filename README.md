# SONEXA

Boutique audio de démonstration en français, avec React, TypeScript, Motion et Vite.

![Accueil sur ordinateur](docs/accueil.jpg)

![Sortie progressive des lettres au défilement](docs/pure-sound.jpg)
![Présentation en alternance](docs/features.jpg)
![Les quatre engagements Sonexa](docs/engagements.jpg)
![Portrait à Douala](docs/portrait.jpg)
![Comparateur](docs/compare.jpg)
![Pied de page](docs/footer.jpg)

## Découvrir la boutique

Le carrousel accepte les gestes tactiles. Le catalogue propose une recherche sans accents, des filtres et un tri par prix. Le panier, les favoris et les commandes simulées restent dans le navigateur. Les animations respectent les préférences de réduction des mouvements.

![Sélection de produits](docs/selection.jpg)
![Gros plan animé](docs/zoom-accueil.jpg)
![Présentation au défilement](docs/studio-accueil.jpg)
![Panier](docs/panier.jpg)

### Sur mobile

<img src="docs/mobile.jpg" alt="Accueil mobile" width="310"> <img src="docs/zoom-mobile.jpg" alt="Zoom mobile" width="310"> <img src="docs/studio-mobile.jpg" alt="Présentation mobile" width="310">

## Lancer en local

À la racine du dépôt, avec Node.js 24 installé, exécuter

```sh
npm ci
npm run dev
```

Ouvrir http://localhost:5173 dans le navigateur. Rechercher « ecouteur », ajouter Air Duo et vérifier le total de 94 € avec livraison. Passer à deux articles pour obtenir 178 € avec livraison offerte. Recharger la page pour vérifier la persistance du panier.

La commande `npm run build` vérifie les types et produit le dossier `dist`. Les transitions et la présentation synchronisée au défilement sont dans `src/Showcase.tsx`.

## Administration locale

Ouvrir le lien **Administration** du pied de page ou accéder à `/?admin`. Le gestionnaire permet de créer et modifier des fiches, choisir un visuel, archiver et restaurer des produits. Dans Commandes, sélectionner le statut de chaque commande simulée. Le suivi est visible dans Mes commandes.

![Catalogue administrateur](docs/admin.jpg)

## Périmètre

Cette démo conserve le catalogue et les commandes dans le stockage local du navigateur, sans authentification. Recharger les autres onglets pour voir les modifications. Utiliser uniquement des données fictives. Avant toute mise en production, prévoir une API avec contrôle des droits, une base de données partagée, la gestion du stock et le paiement.

Les prix sont illustratifs. Les images des Apple AirPods Pro 2, Google Pixel Buds Pro 2, Samsung Galaxy Buds3 Pro, Google Nest Audio et JBL Flip 6 sont des illustrations générées. Vérifier les fiches et remplacer les illustrations par des photos autorisées avant commercialisation.

Les portraits camerounais sont des créations générées. Les caractéristiques du comparateur sont illustratives. Le formulaire de la lettre mensuelle simule une inscription sans conserver ni transmettre l’adresse.

## Explorer un produit

Cliquer sur une carte pour ouvrir la fiche complète, ou sur l’œil pour afficher un aperçu rapide. Sur écran tactile, balayer la galerie horizontalement pour changer de vue. Les coloris supplémentaires sont des simulations visuelles et les deux dernières vues sont des agrandissements. Chaque finition conserve sa propre quantité dans le panier. L’achat direct permet de simuler une commande séparée.

![Aperçu et sélecteur de finition](docs/apercu1440.jpg)
![Fiche complète](docs/fiche1440.jpg)
![Points interactifs](docs/anatomie1440.jpg)
![Caractéristiques au défilement](docs/technique.jpg)
![Bandeau animé](docs/bandeau.jpg)

<img src="docs/apercu390.jpg" width="240" alt="Aperçu mobile"> <img src="docs/fiche390.jpg" width="240" alt="Fiche mobile"> <img src="docs/anatomie390.jpg" width="240" alt="Points interactifs sur mobile">
