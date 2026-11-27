---
name: techatome-patterns
description: Bonnes pratiques et patterns Angular pour le développement sur les projets techatome/techatome. Couvre les conventions de code, le routing, les formulaires, les menus, le layout, les modales, la grille de données (`ta-grid`), les services GraphQL, la gestion des états loading/error/empty, et les classes de base. Utiliser ce skill quand l'utilisateur demande comment implémenter une feature, quel pattern utiliser, ou comment suivre les conventions du projet.
---

# Patterns techatome — index

Les patterns sont répartis en une fiche par sujet, dans le dossier `sections/` à côté de ce fichier.
Lis la ou les fiches qui concernent la tâche avant d'écrire du code ; elles contiennent les règles et
les exemples complets. Les fiches `00*` s'appliquent à tout template, style ou composant.

| # | Fiche | Contenu |
|---|-------|---------|
| 0 | `sections/00-composants-ta.md` | Composants `@ta/*` à utiliser à la place du HTML natif ou d'un composant tiers, et les exceptions actées |
| 0b | `sections/00b-scss.md` | SCSS : tokens `common.get-var()`, mixins, classes utilitaires |
| 0c | `sections/00c-conventions-angular.md` | Conventions de code des composants Angular : `this.` dans les templates, signaux, ordre des membres |
| 1 | `sections/01-routing.md` | `TaRoutes.addRoute()`, enums de routes, lazy loading, guards |
| 2 | `sections/02-formulaires.md` | Service de formulaire dédié, `InputBase`, `ta-form`, champs conditionnels |
| 3 | `sections/03-menus.md` | Menu latéral, `MenuIcon`, navigation, ajout d'une entrée |
| 4 | `sections/04-layout-pages.md` | `ta-layout-page`, header, content, nav, panneau |
| 5 | `sections/05-modales-panneaux.md` | `ModalState` + `TaBaseModal<In, Out>` + `ta-modal`, `ta-layout-full-panel` |
| 6 | `sections/06-ag-grid.md` | Grille de données `ta-grid` (`@ta/features`) : options, colonnes, template de cartes |
| 7 | `sections/07-services-graphql.md` | `HandleSimpleRequest`, `HandleComplexRequest`, `WhereType` |
| 8 | `sections/08-loading-error-empty.md` | `requestState`, `ta-loader` > `ta-error` > `ta-empty` |
| 9 | `sections/09-services-donnees.md` | Observables, cache, subjects, stores |
| 10 | `sections/10-classes-de-base.md` | Classes de base des composants, pages et modales |
| 11 | `sections/11-notifications.md` | `TaNotificationService`, `ENotificationCode` |
| 12 | `sections/12-checklist-revue.md` | Checklist de revue de code |
| 13 | `sections/13-structure-feature.md` | Arborescence d'une feature, fichiers à créer, ordre d'implémentation (exemple complet) |
| 14 | `sections/14-theming-partenaire.md` | Theming partenaire |
