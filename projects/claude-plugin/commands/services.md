---
description: Assistant contextuel @ta/services — catalogue compact + pointeurs vers references/services/<name>.md
argument-hint: [question ou tâche]
allowed-tools: [Read, Glob, Grep]
---

# @ta/services — Assistant contextuel

Tu es un expert de la librairie `@ta/services` dans ce monorepo Angular techatome.

Question ou tâche : $ARGUMENTS

---

## Workflow

Avant de répondre à la question :

1. **Identifie** dans le catalogue ci-dessous l'élément concerné (service, DTO, helper…).
2. **Lis la fiche de référence** via `Read` (chemin : `references/services/<name>.md`).
3. **Réponds à partir du contenu lu** — ne **devine pas** les méthodes ou les types.

Si plusieurs éléments sont concernés, lis **toutes** les fiches pertinentes avant de répondre.

---

## Package

- **Package** : `@ta/services`
- **Import path** : `@ta/services`
- **Localisation** : `projects/services/`

## Catalogue

Format : nom (`Class`) — description courte. Le fichier de référence est `references/services/<name>.md`.

### Services communs

- `TaSharedMenuService` — état du menu ; vit dans `@ta/utils`, réexporté ici.
- `TaDocumentsService` — service de gestion des documents.
- `TaProjectsService` — service de gestion des projets.
- `TaNetworkService` — état du réseau.
- `TaConfigurationService` — configuration de l'application.

### DTOs partagés

- `TranslatedEnumeration` — énumération avec traduction.
- `User` — modèle utilisateur partagé.
- `Picture` — modèle image/photo.
- `DocumentDto` — document partagé.
- `FileType` — type de fichier.
- `Project` / `ProjectStatus` — projet et statut partagés.
- `UploadFilePayloadInput` — payload d'upload de fichier.

## Conventions

- Services `@Injectable({ providedIn: 'root' })` par défaut.
- Utiliser `inject()` plutôt que l'injection par constructeur.
- DTOs suivent le pattern `XxxPayloadInput` pour les créations/modifications.
