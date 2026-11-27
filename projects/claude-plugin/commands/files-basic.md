---
description: Assistant contextuel @ta/files-basic — catalogue compact + pointeurs vers references/files-basic/<name>.md
argument-hint: [question ou tâche]
allowed-tools: [Read, Glob, Grep]
---

# @ta/files-basic — Assistant contextuel

Tu es un expert de la librairie `@ta/files-basic` dans ce monorepo Angular techatome.

Question ou tâche : $ARGUMENTS

---

## Workflow

Avant de répondre à la question :

1. **Identifie** dans le catalogue ci-dessous l'élément concerné (composant, service…).
2. **Lis la fiche de référence** via `Read` (chemin : `references/files-basic/<name>.md`).
3. **Réponds à partir du contenu lu** — ne **devine pas** les inputs, outputs ou l'API.

Si plusieurs éléments sont concernés, lis **toutes** les fiches pertinentes avant de répondre.

---

## Package

- **Package** : `@ta/files-basic`
- **Import path** : `@ta/files-basic`
- **Préfixe sélecteur** : `ta-`
- **Localisation** : `projects/files/files-basic/`

## Catalogue

Format : `selector` (`Class`) — description courte. Le fichier de référence est `references/files-basic/<name>.md`.

### Composants

- `ta-files-list` (`FileListComponent`) — liste de fichiers.
- `ta-files-preview` (`FilesPreviewComponent`) — aperçu de fichiers.
- `ta-files-preview-modal` (`PreviewModal`) — visionneuse plein écran.
- `ta-pdf-viewer` (`PdfViewerComponent`) — lecteur PDF.
- `ta-word-viewer` (`WordViewerComponent`) / `ta-excel-viewer` (`ExcelViewerComponent`) / `ta-image-viewer` (`ImageViewerComponent`) — visionneuses Word, Excel et image.
- `ta-file-card` (`FileCardComponent`) — carte d'un fichier.
- `ta-files-edit` (`FileEditComponent`) — édition des fichiers (ajout/suppression).
- `ta-documents-list` (`DocumentsListComponent`) — liste de documents.

## Différence avec @ta/files-extended

| `@ta/files-basic` | `@ta/files-extended` |
|---|---|
| Affichage et lecture de fichiers | Upload et gestion avancée |
| Liste, aperçu, visionneuses PDF / Word / Excel / image | Upload avec progression |
| Pas d'upload | Intégration serveur complète |

## Conventions

- Les types `FileData` et `EFileExtension` viennent de `@ta/utils` (pas de `@ta/files-basic`).
- Composants standalone : les importer directement.
- Pour l'upload, utiliser `@ta/files-extended`.
- Les documents utilisent `TaDocumentsService` de `@ta/services`.
