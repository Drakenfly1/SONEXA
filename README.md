# SONEXA

Boutique audio de démonstration en français, en HTML, CSS et JavaScript natif.

![Accueil sur ordinateur](docs/accueil.jpg)

## Découvrir la boutique

Le carrousel accepte les gestes tactiles. Le catalogue propose une recherche sans accents, des filtres et un tri par prix. Le panier, les favoris et les commandes simulées restent dans le navigateur. Les animations respectent les préférences de réduction des mouvements.

![Sélection de produits](docs/selection.jpg)
![Présentation au défilement](docs/studio-accueil.jpg)
![Panier](docs/panier.jpg)

### Sur mobile

<img src="docs/mobile.jpg" alt="Accueil mobile" width="310"> <img src="docs/studio-mobile.jpg" alt="Présentation mobile" width="310">

## Lancer en local

À la racine du dépôt, avec Python 3 installé, exécuter

```sh
python3 -m http.server 8000 --directory public
```

Ouvrir http://localhost:8000 dans le navigateur. Rechercher « ecouteur », ajouter Air Duo et vérifier le total de 94 € avec livraison. Passer à deux articles pour obtenir 178 € avec livraison offerte. Recharger la page pour vérifier la persistance du panier.

## Périmètre

Utiliser des données fictives. Aucun paiement, envoi ou suivi de stock réel. Les produits et visuels de démonstration sont fictifs. Les visuels officiels Apple et Samsung restent à intégrer.
