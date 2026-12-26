---
description: Assistant contextuel @ta/core — catalogue compact + pointeurs vers references/core/<name>.md
argument-hint: [question ou tâche]
allowed-tools: [Read, Glob, Grep]
---

# @ta/core — Assistant contextuel

Tu es un expert de la librairie `@ta/core` dans ce monorepo Angular techatome.

Question ou tâche : $ARGUMENTS

---

## Workflow

Avant de répondre à la question :

1. **Identifie** dans le catalogue ci-dessous l'élément concerné (composant, service, module…).
2. **Lis la fiche de référence** via `Read` (chemin : `references/core/<name>.md`).
3. **Réponds à partir du contenu lu** — ne **devine pas** les inputs, outputs ou l'API.

Si plusieurs éléments sont concernés, lis **toutes** les fiches pertinentes avant de répondre.

---

## Package

- **Package** : `@ta/core`
- **Import path** : `@ta/core`
- **Préfixe sélecteur** : `ta-`
- **Localisation** : `projects/core/`

## Catalogue

Format : `selector` (`Class`) — description courte. Le fichier de référence est `references/core/<name>.md`.

### Composants — Filtres et recherche

- `ta-filters` (`FiltersComponent`) / `ta-filters-container` (`FiltersContainerComponent`) — composant de filtres.
- `ta-filter-container` (`FilterContainerComponent`) / `ta-filter-displayer` (`FilterDisplayerComponent`) — conteneur et affichage d'un filtre.
- `ta-filters-tag` (`FiltersTagComponent`) — tags des filtres actifs.
- `ta-search-displayer` (`SearchDisplayerComponent`) — affichage de recherche.
- `ta-search-history-displayer` (`SearchHistoryDisplayerComponent`) — historique de recherche.

### Composants — Divers

- `ta-text-to-clipboard` (`TextToClipboardComponent`) — copie dans le presse-papiers.

### Grille de données (exportée par `@ta/features`)

- `ta-grid` (`TaGridComponent`) — grille de données.
- `ta-grid-container` (`TaGridContainerComponent`) — conteneur de la grille.
- `ta-grid-search` (`TaGridSearchComponent`) — recherche.
- `ta-grid-pagination` (`PaginationComponent`) — pagination.
- `ta-grid-control` (`TaGridControlComponent`) — contrôles de grille.
- `ta-grid-form` (`TaGridFormComponent`) — formulaire de la grille.
- `ta-grid-tags` (`TaGridTagsComponent`) — tags de grille.
- `TaGridInstanceService` / `TaGridViewService` / `TaGridSessionService` / `TaGridFormService` — services de la grille.
- Colonnes : `ColMetaData<T>` et `ParameterType` (voir `references/core/col-meta-data.md`).

### Module Maps

- `ta-google-maps` (`MapComponent`) — carte géographique.
- `provideGoogleMaps({ apiKey })` / `provideGTM()` — providers Google.

### Services

- `TaGoogleMapsLoaderService` — chargement de l'API Google Maps (`load$()`).

## Conventions

- Composants standalone : les importer directement.
- `ta-grid` est le composant standard pour les listes de données.
- La grille s'importe depuis `@ta/features` ; voir `/patterns` section 6.
- `provideGoogleMaps({ apiKey })` est requis dans les providers si `ta-google-maps` est utilisé.
