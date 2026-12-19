# SONEXA

Boutique audio de démonstration en français, avec React, TypeScript, Motion et Vite.

![Accueil sur ordinateur](docs/accueil.jpg)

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

## Périmètre

Utiliser des données fictives. Aucun paiement, envoi ou suivi de stock réel. Les produits et visuels de démonstration sont fictifs. Les visuels officiels Apple et Samsung restent à intégrer.
