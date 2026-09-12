# 🔗 Link Pro — by DIGI&DO

> **L'annuaire des prestataires de confiance à Dakar.**
> Trouvez un plombier, une coiffeuse, un électricien ou un maçon près de chez vous — rapidement, simplement, en toute confiance.

Link Pro est une plateforme d'annuaire de prestataires locaux au Sénégal, développée par [DIGI&DO](https://github.com/DIGI-DO). Les prestataires s'inscrivent et apparaissent dans l'annuaire, consultable gratuitement par les particuliers et entreprises.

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
- [Licence](#licence)

---

## Aperçu

**Catégories disponibles au lancement :**

- 💅 Beauté & bien-être (coiffure, esthétique, massage...)
- 🏗️ Bâtiment (maçonnerie, peinture, menuiserie...)
- 🔧 Plomberie
- ⚡ Électricité
- 🎨 Artisanat
- 🧱 Maçonnerie

**Fonctionnalités implémentées (MVP) :**

- Recherche par catégorie, zone géographique et mot-clé
- Fiche prestataire avec description, services, contacts directs (WhatsApp, téléphone, réseaux sociaux)
- Inscription prestataire en 2 étapes (compte + profil)
- Dashboard prestataire (modifier profil, voir statistiques, gérer abonnement)
- Système d'avis et de notation (soumission + validation admin)
- Back-office admin (validation/suspension de comptes, gestion des catégories et zones, suivi des paiements)
- Authentification JWT avec rôles (ROLE_ADMIN, ROLE_PRESTATAIRE)

**Fonctionnalités prévues (V2) :**

- Intégration paiement PayDunya (Wave + Orange Money)
- Upload photo de profil
- Profils mis en avant (upsell)
- Application mobile React Native
- Avis clients visibles publiquement après validation

---

## Stack technique

| Couche                | Technologie                        | Version |
| --------------------- | ---------------------------------- | ------- |
| Frontend              | React (Create React App)           | 18.x    |
| Styles                | Tailwind CSS                       | 3.x     |
| State / Data fetching | TanStack React Query               | 5.x     |
| Formulaires           | React Hook Form                    | 7.x     |
| Routing               | React Router DOM                   | 6.x     |
| Notifications         | React Hot Toast                    | 2.x     |
| Backend               | Symfony                            | 8.1.x   |
| Authentification      | JWT (LexikJWTAuthenticationBundle) | 2.x     |
| CORS                  | NelmioCorsBundle                   | 2.x     |
| Base de données       | MySQL                              | 5.7+    |
| Icônes                | Iconify (API SVG en ligne)         | —       |
| Hébergement prévu     | VPS OVH                            | —       |

> Redis, PayDunya, Google Maps API et le stockage fichiers (S3/Cloudinary) sont prévus en V2.

---

## Prérequis

- **Node.js** >= 18.x et **npm** >= 9.x
- **PHP** >= 8.2
- **Composer** >= 2.x
- **Symfony CLI** ([installation](https://symfony.com/download))
- **MySQL** >= 5.7

---

## Installation

### 1. Cloner le dépôt

```bash
git clone https://github.com/DIGI-DO/LinkPro.git
cd linkpro
```

### 2. Backend (Symfony)

```bash
cd linkapi

# Installer les dépendances PHP
composer install

# Configurer les variables d'environnement
cp .env .env.local
# → Éditer .env.local avec vos valeurs (voir section Variables d'environnement)

# Générer les clés JWT
mkdir -p config/jwt
openssl genpkey -out config/jwt/private.pem -aes256 -algorithm rsa -pkeyopt rsa_keygen_bits:4096
openssl pkey -in config/jwt/private.pem -out config/jwt/public.pem -pubout

# Créer la base de données et exécuter les migrations
php bin/console doctrine:database:create
php bin/console doctrine:migrations:migrate

# Insérer les données de référence (catégories et zones)
# Voir section Base de données ci-dessous

# Créer le compte admin
php bin/console security:hash-password
# Puis insérer en BDD avec le hash généré (voir section Base de données)

# Démarrer le serveur
symfony server:start
```

Le backend sera disponible sur `http://localhost:8000`.

### 3. Frontend (React)

```bash
cd linkpro

# Installer les dépendances
npm install

# Configurer les variables d'environnement
echo "REACT_APP_API_URL=http://localhost:8000/api" > .env.local

# Démarrer
npm start
```

Le frontend sera disponible sur `http://localhost:3000`.

---

## Variables d'environnement

### Backend — `linkapi/.env.local`

```env
APP_ENV=dev
APP_SECRET=votre_secret_aleatoire_32_caracteres

DATABASE_URL="mysql://utilisateur:motdepasse@127.0.0.1:3306/linkpro?serverVersion=5.7"

JWT_SECRET_KEY=%kernel.project_dir%/config/jwt/private.pem
JWT_PUBLIC_KEY=%kernel.project_dir%/config/jwt/public.pem
JWT_PASSPHRASE=votre_passphrase_jwt

CORS_ALLOW_ORIGIN='^https?://(localhost|127\.0\.0\.1)(:[0-9]+)?$'
```

### Frontend — `linkpro/.env.local`

```env
REACT_APP_API_URL=http://localhost:8000/api
```

---

## Base de données

### Entités principales

| Entité        | Description                           |
| ------------- | ------------------------------------- |
| `user`        | Utilisateurs (admin, prestataire)     |
| `prestataire` | Profil et informations du prestataire |
| `categorie`   | Catégories de métiers                 |
| `zone`        | Communes et quartiers de Dakar        |
| `abonnement`  | Abonnements mensuels des prestataires |
| `paiement`    | Historique des paiements              |
| `avis`        | Notes et commentaires clients         |

### Données de référence — catégories

Les catégories utilisent des icônes SVG via l'API [Iconify](https://iconify.design) — pas de téléchargement nécessaire.

```sql
INSERT INTO categorie (nom, icone, slug) VALUES
('Beauté & bien-être', 'https://api.iconify.design/tabler/sparkles.svg?color=%23E8622A', 'beaute-bien-etre'),
('Bâtiment',           'https://api.iconify.design/tabler/building.svg?color=%23E8622A',  'batiment'),
('Plomberie',          'https://api.iconify.design/tabler/tool.svg?color=%23E8622A',       'plomberie'),
('Électricité',        'https://api.iconify.design/tabler/bolt.svg?color=%23E8622A',       'electricite'),
('Artisanat',          'https://api.iconify.design/tabler/brush.svg?color=%23E8622A',      'artisanat'),
('Maçonnerie',         'https://api.iconify.design/tabler/hammer.svg?color=%23E8622A',     'maconnerie');
```

### Données de référence — zones Dakar

```sql
INSERT INTO zone (nom, commune, latitude, longitude) VALUES
('Plateau',              'Dakar-Plateau',        14.6937, -17.4441),
('Médina',               'Médina',               14.6892, -17.4513),
('Ouakam',               'Ouakam',               14.7197, -17.4878),
('Yoff',                 'Yoff',                 14.7500, -17.4833),
('Parcelles Assainies',  'Parcelles Assainies',  14.7731, -17.4486),
('Pikine',               'Pikine',               14.7547, -17.3947),
('Guédiawaye',           'Guédiawaye',           14.7783, -17.3956),
('Grand-Dakar',          'Grand-Dakar',          14.7122, -17.4467),
('Fann-Point E',         'Fann-Point E',         14.6978, -17.4706),
('HLM',                  'HLM',                  14.7069, -17.4453);
```

### Créer le compte admin

```bash
# 1. Générer le hash du mot de passe
php bin/console security:hash-password

# 2. Insérer en base (remplacer $HASH par le hash généré)
```

```sql
INSERT INTO user (email, username, prenom, nom, telephone, roles, password, created_at)
VALUES (
  'admin@linkpro.sn',
  'admin@linkpro.sn',
  'Admin',
  'LinkPro',
  '770000000',
  '["ROLE_ADMIN"]',
  '$HASH',
  NOW()
);
```

### Commandes utiles

```bash
# Générer une migration après modification d'une entité
php bin/console doctrine:migrations:diff
php bin/console doctrine:migrations:migrate

# Réinitialiser la BDD (dev uniquement)
php bin/console doctrine:schema:drop --full-database --force
php bin/console doctrine:migrations:migrate
```

---

## Routes API

Toutes les routes sont préfixées par `/api`.

### Authentification

| Méthode | Route            | Auth | Description                       |
| ------- | ---------------- | ---- | --------------------------------- |
| `POST`  | `/auth/register` | ❌   | Créer un compte utilisateur       |
| `POST`  | `/auth/login`    | ❌   | Connexion — retourne un token JWT |
| `GET`   | `/auth/me`       | ✅   | Profil de l'utilisateur connecté  |

### Prestataires

| Méthode | Route                | Auth | Description                                                           |
| ------- | -------------------- | ---- | --------------------------------------------------------------------- |
| `GET`   | `/prestataires`      | ❌   | Recherche avec filtres (`?q=&categorie=&zone=&note_min=&sort=&page=`) |
| `GET`   | `/prestataires/{id}` | ❌   | Fiche complète d'un prestataire                                       |
| `GET`   | `/prestataires/me`   | ✅   | Mon profil prestataire                                                |
| `POST`  | `/prestataires`      | ✅   | Créer mon profil prestataire                                          |
| `PUT`   | `/prestataires/{id}` | ✅   | Modifier mon profil                                                   |

### Avis

| Méthode | Route                     | Auth | Description                                  |
| ------- | ------------------------- | ---- | -------------------------------------------- |
| `GET`   | `/prestataires/{id}/avis` | ❌   | Avis validés d'un prestataire                |
| `POST`  | `/prestataires/{id}/avis` | ❌   | Soumettre un avis (en attente de validation) |

### Référentiel

| Méthode | Route         | Auth | Description              |
| ------- | ------------- | ---- | ------------------------ |
| `GET`   | `/categories` | ❌   | Liste des catégories     |
| `GET`   | `/zones`      | ❌   | Liste des zones de Dakar |

### Admin

| Méthode  | Route                                | Auth     | Description                   |
| -------- | ------------------------------------ | -------- | ----------------------------- |
| `GET`    | `/admin/prestataires`                | ✅ ADMIN | Liste avec filtre par statut  |
| `PUT`    | `/admin/prestataires/{id}/valider`   | ✅ ADMIN | Valider un profil             |
| `PUT`    | `/admin/prestataires/{id}/suspendre` | ✅ ADMIN | Suspendre un profil           |
| `GET`    | `/admin/paiements`                   | ✅ ADMIN | Historique des paiements      |
| `POST`   | `/admin/categories`                  | ✅ ADMIN | Créer une catégorie           |
| `DELETE` | `/admin/categories/{id}`             | ✅ ADMIN | Supprimer une catégorie       |
| `POST`   | `/admin/zones`                       | ✅ ADMIN | Créer une zone                |
| `DELETE` | `/admin/zones/{id}`                  | ✅ ADMIN | Supprimer une zone            |
| `GET`    | `/admin/avis`                        | ✅ ADMIN | Avis en attente de validation |
| `PUT`    | `/admin/avis/{id}/valider`           | ✅ ADMIN | Valider un avis               |

> Les routes ✅ nécessitent un header `Authorization: Bearer {token}`.

---

## Structure du projet

```
linkpro/
├── linkpro/                          # Frontend React
│   └── src/
│       ├── Components/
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
│       │       └── index.jsx         # Spinner, Pagination, Badge, Stars, Avatar
│       ├── Pages/
│       │   ├── HomePage.jsx
│       │   ├── SearchPage.jsx
│       │   ├── PrestatairePage.jsx
│       │   ├── LoginPage.jsx
│       │   ├── RegisterPage.jsx      # Inscription en 2 étapes
│       │   ├── DashboardPage.jsx
│       │   └── AdminPage.jsx
│       ├── Hooks/
│       │   ├── usePrestataires.js
│       │   ├── useAuth.js
│       │   └── useGeolocation.js
│       ├── Services/
│       │   └── api.js                # Client Axios centralisé
│       ├── Context/
│       │   └── AuthContext.jsx
│       ├── utils/
│       │   ├── formatters.js
│       │   └── validators.js
│       └── App.js
│
└── linkapi/                          # Backend Symfony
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
    │   │   ├── ReferentielController.php  # Catégories + Zones (lecture)
    │   │   └── AdminController.php
    │   └── Repository/
    │       ├── PrestataireRepository.php
    │       ├── AvisRepository.php
    │       └── ...
    ├── config/
    │   └── packages/
    │       ├── security.yaml
    │       ├── lexik_jwt.yaml
    │       └── nelmio_cors.yaml
    ├── migrations/
    └── .env
```

---

## Conventions de code

### Git — branches

```
main        → production
develop     → développement principal
feature/xxx → nouvelle fonctionnalité
fix/xxx     → correction de bug
hotfix/xxx  → correction urgente en production
```

### Commits

Format : `type(scope): description courte`

```bash
feat(search): ajouter filtre par note minimale
fix(auth): corriger redirection admin après login
refactor(prestataire): extraire logique de sérialisation
docs(readme): mettre à jour routes API
```

Types : `feat` `fix` `refactor` `docs` `test` `chore`

### PHP

- PSR-12
- Sérialisation JSON faite manuellement dans les controllers (pas d'API Platform)
- Rôles gérés en string dans la réponse `/auth/me` : `"ROLE_ADMIN"`, `"ROLE_PRESTATAIRE"`, `"ROLE_USER"`

### JavaScript

- Composants fonctionnels React uniquement
- Casse des dossiers : `PascalCase` pour `Components/`, `Pages/`, `Context/` — `camelCase` pour `utils/`
- Imports depuis `../Services/api` (pas `../services/api` — attention à la casse)

---

## Licence

Copyright © 2026 **DIGI AND DO** — Tous droits réservés.

Ce code est la propriété exclusive de DIGI&DO. Toute reproduction, distribution ou utilisation sans autorisation écrite est interdite.

---

<p align="center">
  Fait avec ❤️ à Dakar, Sénégal &nbsp;·&nbsp; <a href="https://digiando.sn">DIGI&DO</a>
</p>
