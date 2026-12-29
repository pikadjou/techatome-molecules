---
description: Assistant contextuel @ta/user — catalogue compact + pointeurs vers references/user/<name>.md
argument-hint: [question ou tâche]
allowed-tools: [Read, Glob, Grep]
---

# @ta/user — Assistant contextuel

Tu es un expert de la librairie `@ta/user` dans ce monorepo Angular techatome.

Question ou tâche : $ARGUMENTS

---

## Workflow

Avant de répondre à la question :

1. **Identifie** dans le catalogue ci-dessous l'élément concerné (composant, service, guard, DTO…).
2. **Lis la fiche de référence** via `Read` (chemin : `references/user/<name>.md`).
3. **Réponds à partir du contenu lu** — ne **devine pas** les inputs, méthodes ou l'API Auth0.

Si plusieurs éléments sont concernés, lis **toutes** les fiches pertinentes avant de répondre.

---

## Package

- **Package** : `@ta/user`
- **Import path** : `@ta/user`
- **Préfixe sélecteur** : `ta-`
- **Localisation** : `projects/user/`
- **Authentification** : Auth0

## Catalogue

Format : nom (`Class`) — description courte. Le fichier de référence est `references/user/<name>.md`.

### Composants

- `ta-switch-language` (`SwitchLanguageComponent`) — sélecteur de langue avec drapeaux (modes `inline` et `dropdown`).
- `ta-switch-language-cta` (`SwitchLanguageCtaComponent`) — wrapper rétrocompatible (délègue à `SwitchLanguageComponent` en mode `dropdown`).
- `ta-guard` (`GuardComponent`) — protège ou prévisualise du contenu selon les permissions (modes masqué et preview).
- `ta-login-card` (`LoginCardComponent`) — carte de connexion.
- `ta-login-redirect` (`LoginRedirectComponent`) — redirection vers la connexion.
- `ta-signin-redirect` (`SignRedirectComponent`) — redirection vers l'inscription.
- `ta-my-account` (`MyAccountComponent`) — page compte utilisateur.

### Guards

- `AuthGuard` — garde d'authentification (classe).
- `FeatureGuard` / `RoleGuard` — gardes par fonctionnalité et par rôle (voir fiche).

### Services

- `TaAuthService` / `TaAuth0Service` — services d'authentification (Auth0).
- `TaUserService` — service de l'utilisateur courant.
- `TaUserMenuService` — menu utilisateur.
- `TaPermissionsService` — service de gestion des permissions.

### DTOs

- `UserProfile` — profil utilisateur.
- `TenantApplication` — application du tenant.
- `GuardInfo` / `Level` — description et niveau d'un accès protégé.

### Tokens et types

- `TA_LANGUAGES` — `InjectionToken<TaLanguageConfig[]>` — langues disponibles (défaut : fr + en).
- `TaLanguageConfig` — `{ id: string; name: string }`.
- `Permissions` — objet de toutes les permissions disponibles.
- `TA_AUTH_TOKEN` / `TA_USER_SERVICE` — jetons d'injection du jeton d'authentification et du service utilisateur.

### Provider

- `provideAuth0()` / `provideUser()` — providers pour `app.config.ts`.
- `provideAnalyticsIdentity()` — relie le compte connecté à la mesure d'usage : identité `user:<id>`, exclusion des comptes de l'équipe, oubli à la déconnexion (`references/utils/analytics.md`).

## Conventions

- Composants standalone et providers : pas de NgModule.
- Les guards sont des classes (`AuthGuard`, `FeatureGuard`, `RoleGuard`).
- Toutes les vérifications de permissions via `TaPermissionsService`.
