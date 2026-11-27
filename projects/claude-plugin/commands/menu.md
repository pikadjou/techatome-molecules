---
description: Assistant contextuel @ta/menu — catalogue compact + pointeurs vers references/menu/<name>.md
argument-hint: [question ou tâche]
allowed-tools: [Read, Glob, Grep]
---

# @ta/menu — Assistant contextuel

Tu es un expert de la librairie `@ta/menu` dans ce monorepo Angular techatome.

Question ou tâche : $ARGUMENTS

---

## Workflow

Avant de répondre à la question :

1. **Identifie** dans le catalogue ci-dessous l'élément concerné (composant, modèle, helper…).
2. **Lis la fiche de référence** via `Read` (chemin : `references/menu/<name>.md`).
3. **Réponds à partir du contenu lu** — ne **devine pas** les inputs, outputs ou la structure des modèles.

Si plusieurs éléments sont concernés, lis **toutes** les fiches pertinentes avant de répondre.

---

## Package

- **Package** : `@ta/menu`
- **Import path** : `@ta/menu`
- **Préfixe sélecteur** : `ta-`
- **Localisation** : `projects/menu/`

## Catalogue

Format : `selector` (`Class`) — description courte. Le fichier de référence est `references/menu/<name>.md`.

### Composants

- `ta-menu` (`MenuComponent`) — composant menu principal.
- `ta-menu-item` (`MenuItemComponent`) — élément de menu individuel.
- `ta-main-menu` (`MainMenuComponent`) — menu principal de l'application.
- `ta-menu-navigation` (`NavigationComponent`) — barre de navigation (fiche : `references/menu/ta-navigation.md`).
- `ta-context-menu` (`ContextMenuComponent`) — menu contextuel (clic droit / actions).
- `ta-bottom-sheet-template-basic` (`BottomSheetTemplateBasicComponent`) — template bottom sheet basique (mobile).
- `ta-bottom-sheet-template-generic` (`BottomSheetTemplateGenericComponent`) — template bottom sheet générique (mobile).

### Modèles

- `Menu` — modèle de menu racine.
- `MenuBase` — modèle de base pour les éléments de menu.
- `MenuIcon` — modèle élément avec icône.
- `MenuPanel` — modèle élément panneau.
- `MenuAction` — modèle action de menu.
- `BottomSheetData` — données pour le bottom sheet.

### Helpers et types

- `TaRoutes` / `TaRoutesCore` / `TaMainRoute` — routes du menu (voir `/patterns` section 1 pour le routing).
- Fonctions utilitaires pour la construction du menu.

## Conventions

- Labels de menu = clés de traduction (via `@ta/translation`).
- Routes dans les éléments de menu = routes Angular existantes.
- Composants standalone : les importer directement.
