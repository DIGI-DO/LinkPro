# 🔗 Link Pro — by DIGI&DO

> **L'annuaire des prestataires de confiance à Dakar.**
> Trouvez un plombier, une coiffeuse, un électricien ou un maçon près de chez vous — rapidement, simplement, en toute confiance.

Link Pro est une plateforme SaaS d'annuaire de prestataires locaux au Sénégal, développée par [DIGI&DO](https://github.com/DIGI-DO). Les prestataires s'inscrivent via un abonnement mensuel et apparaissent dans l'annuaire, consultable gratuitement par les particuliers et entreprises.

---

## 📋 Sommaire

- [Aperçu](#aperçu)
- [Stack technique](#stack-technique)
- [Prérequis](#prérequis)
- [Installation](#installation)
- [Variables d'environnement](#variables-denvironnement)
- [Base de données](#base-de-données)
- [Routes API](#routes-api)
- [Structure du projet](#structure-du-projet)
- [Conventions de code](#conventions-de-code)
- [Contribuer](#contribuer)
- [Licence](#licence)

---

## Aperçu

**Catégories disponibles au lancement :**

- 💅 Beauté & bien-être (coiffure, esthétique, massage...)
- 🏗️ Bâtiment (maçonnerie, peinture, menuiserie...)
- 🔧 Plomberie
- ⚡ Électricité
- 🎨 Artisanat

**Fonctionnalités MVP :**

- Recherche par catégorie et zone géographique (commune/quartier de Dakar)
- Fiche prestataire avec photo, description, services, contacts directs (WhatsApp, téléphone)
- Inscription prestataire avec paiement par abonnement (Wave / Orange Money via PayDunya)
- Dashboard prestataire (modifier profil, voir statistiques)
- Système d'avis et de notation
- Back-office admin (validation des comptes, gestion des abonnements)

---

## Stack technique

| Couche                | Technologie                        | Version |
| --------------------- | ---------------------------------- | ------- |
| Frontend              | React (Create React App)           | 18.x    |
| Styles                | Tailwind CSS                       | 3.x     |
| State / Data fetching | TanStack React Query               | 5.x     |
| Routing               | React Router DOM                   | 6.x     |
| Backend               | Symfony                            | 7.x     |
| API                   | API Platform                       | 3.x     |
| Authentification      | JWT (LexikJWTAuthenticationBundle) | —       |
| Base de données       | MySQL                              | 8.x     |
| Cache                 | Redis                              | 7.x     |
| Paiement              | PayDunya (Wave + Orange Money)     | —       |
| Géolocalisation       | Google Maps API                    | —       |
| Stockage fichiers     | AWS S3 / Cloudinary                | —       |
| Hébergement           | VPS OVH                            | —       |
| Proxy / CDN           | Cloudflare                         | —       |

---

## Prérequis

Avant de commencer, assurez-vous d'avoir installé :

- **Node.js** >= 18.x et **npm** >= 9.x
- **PHP** >= 8.2
- **Composer** >= 2.x
- **Symfony CLI** ([installation](https://symfony.com/download))
- **MySQL** >= 8.x
- **Redis** >= 7.x (optionnel en développement)

Comptes externes nécessaires :

- [PayDunya](https://paydunya.com) — clés API paiement
- [Google Cloud Console](https://console.cloud.google.com) — clé Maps API
- AWS S3 ou [Cloudinary](https://cloudinary.com) — stockage photos

---

## Installation

### 1. Cloner le dépôt

```bash
git clone https://github.com/lordflex01/linkpro.git
cd linkpro
```

### 2. Backend (Symfony)

```bash
cd linkapi

# Installer les dépendances PHP
composer install

# Copier et configurer les variables d'environnement
cp .env.example .env
# → Éditer .env avec vos valeurs (voir section Variables d'environnement)

# Générer les clés JWT
mkdir -p config/jwt
openssl genrsa -out config/jwt/private.pem -aes256 4096
openssl rsa -pubout -in config/jwt/private.pem -out config/jwt/public.pem

# Créer la base de données et exécuter les migrations
php bin/console doctrine:database:create
php bin/console doctrine:migrations:migrate

# (Optionnel) Charger les données de démonstration
php bin/console doctrine:fixtures:load

# Démarrer le serveur de développement
symfony server:start
```

Le backend sera disponible sur `http://localhost:8000`.

### 3. Frontend (React)

```bash
cd linkpro

# Installer les dépendances Node
npm install

# Copier et configurer les variables d'environnement
cp .env.example .env.local
# → Éditer .env.local avec vos valeurs

# Démarrer le serveur de développement
npm start
```

Le frontend sera disponible sur `http://localhost:3000`.

---

## Variables d'environnement

### Backend — `linkapi/.env`

```env
# Application
APP_ENV=dev
APP_SECRET=votre_secret_aleatoire_32_caracteres

# Base de données
DATABASE_URL="mysql://utilisateur:motdepasse@127.0.0.1:3306/linkpro?serverVersion=8.0"

# JWT
JWT_SECRET_KEY=%kernel.project_dir%/config/jwt/private.pem
JWT_PUBLIC_KEY=%kernel.project_dir%/config/jwt/public.pem
JWT_PASSPHRASE=votre_passphrase_jwt

# CORS (origine autorisée du frontend)
CORS_ALLOW_ORIGIN=http://localhost:3000

# PayDunya
PAYDUNYA_MASTER_KEY=votre_master_key
PAYDUNYA_PRIVATE_KEY=votre_private_key
PAYDUNYA_TOKEN=votre_token
PAYDUNYA_MODE=test

# Google Maps
GOOGLE_MAPS_API_KEY=votre_cle_google_maps

# Stockage fichiers (choisir l'un ou l'autre)
CLOUDINARY_URL=cloudinary://api_key:api_secret@cloud_name
AWS_ACCESS_KEY_ID=votre_access_key
AWS_SECRET_ACCESS_KEY=votre_secret_key
AWS_BUCKET=linkpro-uploads
AWS_REGION=eu-west-3

# Redis (optionnel)
REDIS_URL=redis://localhost:6379
```

### Frontend — `linkpro/.env.local`

```env
REACT_APP_API_URL=http://localhost:8000/api
REACT_APP_GOOGLE_MAPS_KEY=votre_cle_google_maps
REACT_APP_APP_NAME=Link Pro
```

---

## Base de données

### Schéma — entités principales

| Entité        | Description                                   |
| ------------- | --------------------------------------------- |
| `user`        | Utilisateurs (admin, prestataire)             |
| `prestataire` | Profil et informations du prestataire         |
| `categorie`   | Catégories de métiers                         |
| `zone`        | Communes et quartiers de Dakar                |
| `abonnement`  | Abonnements mensuels des prestataires         |
| `paiement`    | Historique des paiements (Wave, Orange Money) |
| `avis`        | Notes et commentaires clients                 |

### Commandes utiles

```bash
# Créer une nouvelle migration après modification d'une entité
php bin/console doctrine:migrations:diff

# Appliquer les migrations en attente
php bin/console doctrine:migrations:migrate

# Réinitialiser la base de données (développement uniquement)
php bin/console doctrine:schema:drop --full-database --force
php bin/console doctrine:migrations:migrate
php bin/console doctrine:fixtures:load
```

---

## Routes API

Toutes les routes sont préfixées par `/api`.

### Authentification

| Méthode | Route            | Auth | Description             |
| ------- | ---------------- | ---- | ----------------------- |
| `POST`  | `/auth/register` | ❌   | Inscription prestataire |
| `POST`  | `/auth/login`    | ❌   | Connexion + token JWT   |
| `GET`   | `/auth/me`       | ✅   | Profil connecté         |

### Prestataires

| Méthode | Route                | Auth | Description                                       |
| ------- | -------------------- | ---- | ------------------------------------------------- |
| `GET`   | `/prestataires`      | ❌   | Liste avec filtres (`?categorie=&zone=&q=&page=`) |
| `GET`   | `/prestataires/{id}` | ❌   | Détail d'un prestataire                           |
| `POST`  | `/prestataires`      | ✅   | Créer son profil                                  |
| `PUT`   | `/prestataires/{id}` | ✅   | Modifier son profil                               |
| `GET`   | `/prestataires/me`   | ✅   | Mon profil prestataire                            |

### Catégories & Zones

| Méthode | Route         | Auth | Description              |
| ------- | ------------- | ---- | ------------------------ |
| `GET`   | `/categories` | ❌   | Liste des catégories     |
| `GET`   | `/zones`      | ❌   | Liste des zones/communes |

### Abonnements & Paiements

| Méthode | Route                      | Auth | Description                  |
| ------- | -------------------------- | ---- | ---------------------------- |
| `POST`  | `/abonnements/initier`     | ✅   | Initier un paiement PayDunya |
| `POST`  | `/abonnements/webhook`     | ❌   | Callback PayDunya (IPN)      |
| `GET`   | `/abonnements/{id}/statut` | ✅   | Statut d'un abonnement       |

### Avis

| Méthode | Route                     | Auth | Description           |
| ------- | ------------------------- | ---- | --------------------- |
| `GET`   | `/prestataires/{id}/avis` | ❌   | Avis d'un prestataire |
| `POST`  | `/prestataires/{id}/avis` | ❌   | Déposer un avis       |

### Admin

| Méthode | Route                                | Auth     | Description                 |
| ------- | ------------------------------------ | -------- | --------------------------- |
| `GET`   | `/admin/prestataires`                | ✅ ADMIN | Liste tous les prestataires |
| `PUT`   | `/admin/prestataires/{id}/valider`   | ✅ ADMIN | Valider un compte           |
| `PUT`   | `/admin/prestataires/{id}/suspendre` | ✅ ADMIN | Suspendre un compte         |
| `GET`   | `/admin/paiements`                   | ✅ ADMIN | Historique paiements        |

> Les routes marquées ✅ nécessitent un header `Authorization: Bearer {token}`.

---

## Structure du projet

```
linkpro/
├── linkpro/
│   ├── public/
│   │   └── index.html
│   └── src/
│       ├── components/
│       │   ├── layout/
│       │   │   ├── Navbar.jsx
│       │   │   └── Footer.jsx
│       │   ├── search/
│       │   │   ├── SearchBar.jsx
│       │   │   ├── CategoryFilter.jsx
│       │   │   └── SidebarFilters.jsx
│       │   ├── prestataire/
│       │   │   ├── PrestataireCard.jsx
│       │   │   ├── PrestataireDetail.jsx
│       │   │   ├── AvisSection.jsx
│       │   │   └── ContactSidebar.jsx
│       │   └── ui/
│       │       ├── Spinner.jsx
│       │       ├── Pagination.jsx
│       │       ├── Badge.jsx
│       │       ├── Stars.jsx
│       │       └── Avatar.jsx
│       ├── pages/
│       │   ├── HomePage.jsx
│       │   ├── SearchPage.jsx
│       │   ├── PrestatairePage.jsx
│       │   ├── LoginPage.jsx
│       │   ├── RegisterPage.jsx
│       │   ├── DashboardPage.jsx
│       │   └── AdminPage.jsx
│       ├── hooks/
│       │   ├── usePrestataires.js
│       │   ├── useAuth.js
│       │   └── useGeolocation.js
│       ├── services/
│       │   └── api.js
│       ├── context/
│       │   └── AuthContext.jsx
│       ├── utils/
│       │   ├── formatters.js
│       │   └── validators.js
│       ├── App.jsx
│       ├── index.js
│       └── index.css
│
└── linkapi/
    ├── src/
    │   ├── Entity/
    │   │   ├── User.php
    │   │   ├── Prestataire.php
    │   │   ├── Categorie.php
    │   │   ├── Zone.php
    │   │   ├── Abonnement.php
    │   │   ├── Paiement.php
    │   │   └── Avis.php
    │   ├── Controller/
    │   │   ├── AuthController.php
    │   │   ├── PrestataireController.php
    │   │   ├── CategorieController.php
    │   │   ├── ZoneController.php
    │   │   ├── AbonnementController.php
    │   │   ├── AvisController.php
    │   │   └── AdminController.php
    │   ├── Repository/
    │   │   ├── PrestataireRepository.php
    │   │   ├── AbonnementRepository.php
    │   │   └── AvisRepository.php
    │   ├── Service/
    │   │   ├── PaiementService.php
    │   │   ├── AbonnementService.php
    │   │   ├── UploadService.php
    │   │   └── SearchService.php
    │   ├── DTO/
    │   │   ├── PrestataireDTO.php
    │   │   ├── RegisterDTO.php
    │   │   └── AvisDTO.php
    │   ├── Security/
    │   │   ├── JwtAuthenticator.php
    │   │   └── Voter/
    │   │       └── PrestataireVoter.php
    │   └── EventListener/
    │       └── AbonnementExpirationListener.php
    ├── config/
    │   ├── packages/
    │   │   ├── security.yaml
    │   │   ├── lexik_jwt.yaml
    │   │   └── nelmio_cors.yaml
    │   └── routes/
    │       └── api.yaml
    ├── migrations/
    ├── composer.json
    ├── .env
    └── .env.example
```

---

## Conventions de code

### Git — branches

```
main          → production uniquement
develop       → branche de développement principale
feature/xxx   → nouvelle fonctionnalité (ex: feature/search-filters)
fix/xxx       → correction de bug (ex: fix/payment-webhook)
hotfix/xxx    → correction urgente en production
```

### Git — messages de commit

Format : `type(scope): description courte`

```bash
feat(search): ajouter filtre par note minimale
fix(auth): corriger expiration token JWT
refactor(prestataire): extraire logique upload dans service
docs(readme): mettre à jour section installation
chore(deps): mettre à jour symfony vers 7.1
```

Types : `feat` `fix` `refactor` `docs` `test` `chore` `style`

### PHP (Symfony)

- PSR-12 pour le style de code
- Un service = une responsabilité
- Toujours valider les données via DTO avant traitement
- Les réponses API suivent le format :

```json
{
  "data": { ... },
  "meta": { "page": 1, "total": 42, "totalPages": 5 }
}
```

### JavaScript (React)

- Composants fonctionnels uniquement (pas de classes)
- Un fichier = un composant
- Nommage : `PascalCase` pour les composants, `camelCase` pour les hooks et utilitaires
- Toujours documenter les props avec PropTypes ou JSDoc
- Préférer les hooks personnalisés à la logique inline dans les composants

---

## Contribuer

Ce projet est développé et maintenu par **DIGI&DO**. Les contributions extérieures ne sont pas ouvertes pour l'instant.

Pour signaler un bug ou proposer une amélioration, ouvrez une [issue GitHub](https://github.com/lordflex01/linkpro/issues).

---

## Licence

Copyright © 2026 **DIGI AND DO** — Tous droits réservés.

Ce code est la propriété exclusive de DIGI&DO. Toute reproduction, distribution ou utilisation sans autorisation écrite est interdite.

---

<p align="center">
  Fait avec ❤️ à Dakar, Sénégal &nbsp;·&nbsp; <a href="https://digiando.sn">DIGI&DO</a>
</p>
