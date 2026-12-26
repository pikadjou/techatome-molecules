## 0. COMPOSANTS @TA/\* D'ABORD

Quand un équivalent `@ta/*` existe, on l'utilise à la place de l'élément HTML natif ou du composant tiers : c'est ce qui garde le même rendu partout. Seules exceptions : celles actées dans `commands/ta-first.md` (`<button>` natifs de `ta-files-preview-modal` et de la toolbar `@ta/wysiswyg`).

| Besoin             | Composant à utiliser                                                                  | À la place de                           |
| ------------------ | ------------------------------------------------------------------------------------- | --------------------------------------- |
| Bouton / CTA       | `<ta-button>`                                                                         | `<button>`, `<a>` stylisé               |
| Titre / heading    | `<ta-title [level]="N">`                                                              | `<h1>`–`<h6>`                           |
| Texte / paragraphe | `<ta-text>`                                                                           | `<p>`, `<span>`                         |
| Layout de page     | `<ta-layout-page>`, `<ta-layout-header>`, `<ta-layout-content>`, `<ta-layout-nav>`    | Divs custom                             |
| Card               | `<ta-card>` + `<ta-card-header>`, `<ta-card-content>`, `<ta-card-cta>`                | Divs custom                             |
| Liste              | `<ta-list-container>` + `<ta-list-element>`, `<ta-list-title>`, `<ta-list-sub-title>` | `<ul>/<li>`, divs                       |
| Badge              | `<ta-badge>`                                                                          | `<span>` stylisé                        |
| Icône              | `<ta-font-icon>`, `<ta-material-icon>`, `<ta-local-icon>`                             | `<i>`, `<span>` avec classes            |
| Chargement         | `<ta-loader>`                                                                         | Spinners custom, `<mat-spinner>` direct |
| État vide          | `<ta-empty>`                                                                          | Divs "no data" custom                   |
| État erreur        | `<ta-error>`                                                                          | Divs d'erreur custom                    |
| Formulaire         | `<ta-form>` + modèles `Input*`                                                        | `<form>`, `<input>`, `<select>` natifs  |
| Notification       | `TaNotificationService` (`@ta/notification`)                                          | `alert()`, `mat-snackbar` direct        |
| Progression        | `<ta-progress-bar>`, `<ta-progress-circle>`                                           | `<mat-progress-bar>` direct             |
| Modal centrée      | `TaBaseModal<In, Out>` + `ModalState` + `<ta-modal>` (§5a)                            | `MatDialog.open()`, divs custom         |
| Panneau latéral    | `<ta-layout-full-panel>` (`@ta/ui`)                                                   | `mat-drawer`, divs custom               |
| Date / heure       | pipe `date` avec un format prédéfini (`shortDate`, `mediumDate`, `fullDate`, `shortTime`…), `<ta-hour-date-line>`, `<ta-time-ago>`, `<ta-duration>` | motif écrit à la main (`'EEEE d MMMM'`), locale en argument, formatage manuel |

En cas de doute, vérifier les APIs publiques de `@ta/ui`, `@ta/form-basic`, `@ta/form-input`, `@ta/icons`, `@ta/notification` avant d'utiliser un élément natif ou tiers.

**Exceptions actées (2026-09-16)** : les `<button>` natifs de `ta-files-preview-modal` (visionneuse plein écran) et de la toolbar EditorJS de `@ta/wysiswyg`. Contrôles denses propres à ces composants, `ta-button` n'ayant pas d'état « pressé » ; ne pas les signaler en revue. Leur habillage reste soumis aux règles SCSS ci-dessous.

---

