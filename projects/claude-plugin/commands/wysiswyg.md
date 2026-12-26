---
description: Assistant contextuel @ta/wysiswyg — catalogue compact + pointeurs vers references/wysiswyg/<name>.md
argument-hint: [question ou tâche]
allowed-tools: [Read, Glob, Grep]
---

# @ta/wysiswyg — Assistant contextuel

Tu es un expert de la librairie `@ta/wysiswyg` dans ce monorepo Angular techatome.

Question ou tâche : $ARGUMENTS

**Note** : Le nom du package est intentionnellement `wysiswyg` (orthographe techatome), pas `wysiwyg`.

---

## Workflow

Avant de répondre à la question :

1. **Identifie** dans le catalogue ci-dessous l'élément concerné (composant, type, helper…).
2. **Lis la fiche de référence** via `Read` (chemin : `references/wysiswyg/<name>.md`).
3. **Réponds à partir du contenu lu** — ne **devine pas** les inputs, outputs ou la structure des données EditorJS.

Si plusieurs éléments sont concernés, lis **toutes** les fiches pertinentes avant de répondre.

---

## Package

- **Package** : `@ta/wysiswyg`
- **Import path** : `@ta/wysiswyg`
- **Préfixe sélecteur** : `ta-`
- **Localisation** : `projects/wysiswyg/`
- **Éditeur sous-jacent** : EditorJS

## Catalogue

Format : `selector` (`Class`) — description courte. Le fichier de référence est `references/wysiswyg/<name>.md`.

### Composants

- `ta-cms-editor-input` (`EditorInputComponent`) — éditeur WYSIWYG en mode édition (output : tableau de blocs).
- `ta-cms-editor-toolbar` (`EditorToolbarComponent`) — barre d'outils de l'éditeur.
- `ta-cms-editor-blocks` (`BlockTextComponent`) — rendu de blocs EditorJS en lecture seule.

### Types

- `WysiswgBlockData` — type d'un bloc de données EditorJS (`{ id, type, data }`). Réexport de `OutputBlockData`.

### Helpers

- Fonctions utilitaires pour manipulation des données EditorJS (ex: `convertBlocksToHtml`).

## Conventions

- `ta-cms-editor-input` pour l'édition, `ta-cms-editor-blocks` pour l'affichage lecture seule.
- Les données sont des tableaux de `WysiswgBlockData` (jamais `any`).
- Pour intégrer dans un formulaire, utiliser `InputWysiswyg` de `@ta/form-model`.
- Composants standalone : les importer directement.
- L'orthographe `wysiswyg` est intentionnelle dans tout le projet.
