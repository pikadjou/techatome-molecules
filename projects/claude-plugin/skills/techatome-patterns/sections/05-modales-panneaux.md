## 5. MODALES ET PANNEAUX LATÉRAUX

### 5a. Modale = `ModalState` + `TaBaseModal<In, Out>` + `ta-modal` (pattern unique)

Une modale est un composant de **contenu** qui hérite de `TaBaseModal<In, Out>` (`@ta/utils`), embarque son
`<ta-modal>` (`@ta/ui`) et est piloté par un `ModalState<In, Out>` que le parent possède. Le parent pousse
l'entrée avec `asked(input)`, la modale rend son résultat avec `confirm(output)`.
**Pas de service, pas d'injection, pas de `MatDialog`.**

```typescript
// @ta/utils
class ModalState<T, U> {
  open: WritableSignal<boolean>; // false
  input: WritableSignal<T | null | undefined>; // null
  output: WritableSignal<U | null>; // null
  asked(input: T): void; // input := input ; output := null ; open := true
  completed(output: U): void; // output := output ; open := false
  dismissed(): void; // open := false
}

abstract class TaBaseModal<T, U> extends TaAbstractComponent {
  modalState = input<ModalState<T, U> | null>(null);
  closeEvent = output<U>();
  isOpen(): boolean; // modalState()?.open() ?? false
  confirm(output: U): void; // completed(output) + closeEvent.emit(output)
  dismiss(): void; // dismissed(), sans événement
}
```

**La modale** (contenu + `ta-modal` embarqué) :

```typescript
export type DeleteAccountInput = { accountName: string };

@Component({
  selector: 'app-delete-account-modal',
  templateUrl: './delete-account-modal.component.html',
  styleUrl: './delete-account-modal.component.scss',
  standalone: true,
  imports: [ButtonComponent, TaModalComponent, TextComponent, TranslateModule],
})
export class DeleteAccountModal extends TaBaseModal<DeleteAccountInput, boolean> {
  public get accountName(): string {
    return this.modalState()?.input()?.accountName ?? '';
  }

  public onYes(): void {
    this.confirm(true);
  }
}
```

```html
<ta-modal
  [open]="this.isOpen()"
  size="small"
  [title]="'account.delete.title' | translate"
  (closeEvent)="this.dismiss()"
>
  <div modal-content>
    <ta-text>{{ 'account.delete.content' | translate: { name: this.accountName } }}</ta-text>
  </div>
  <div modal-footer>
    <ta-button type="secondary" (action)="this.dismiss()">{{ 'common.cancel' | translate }}</ta-button>
    <ta-button type="danger" (action)="this.onYes()">{{ 'common.delete' | translate }}</ta-button>
  </div>
</ta-modal>
```

**Le parent** :

```typescript
public deleteModal = new ModalState<DeleteAccountInput, boolean>();

public askDelete(account: Account): void {
  this.deleteModal.asked({ accountName: account.name });
}

public onDeleteConfirmed(): void {
  this._accountsService.delete$(this.account.id).subscribe(…);
}
```

```html
<ta-button type="danger" icon="delete" (action)="this.askDelete(this.account)"
  >{{ 'common.delete' | translate }}</ta-button
>
<app-delete-account-modal
  [modalState]="this.deleteModal"
  (closeEvent)="this.onDeleteConfirmed()"
></app-delete-account-modal>
```

**`ta-modal` (le conteneur, embarqué dans la modale) :**

| Input             | Type                 | Défaut   | Description                                                                |
| ----------------- | -------------------- | -------- | -------------------------------------------------------------------------- | -------------------------------------------------------------- | ----------- | ----------------------------------------------------------------- |
| `open`            | `boolean` (required) | —        | Lier `this.isOpen()`                                                       |
| `size`            | `'small'             | 'medium' | 'large'                                                                    | 'fullscreen'`                                                  | `undefined` | 400 / 600 / 900 px / plein écran ; absent = piloté par le contenu |
| `title`           | `string`             | `''`     | Chaîne déjà traduite : `[title]="'key'                                     | translate"`                                                    |
| `overline`        | `string`             | `''`     | Surtitre en capitales                                                      |
| `tone`            | `'surface'           | 'brand'` | `'surface'`                                                                | `brand` : bandeau de marque plein, pour les modales bloquantes |
| `showClose`       | `boolean`            | `true`   | `false` : la modale projette sa propre action dans `[modal-header-action]` |
| `closeOnBackdrop` | `boolean`            | `true`   | Fermer au clic sur le fond                                                 |
| `contentFit`      | `boolean`            | `false`  | Contenu qui remplit la hauteur (visionneuse, éditeur)                      |

**Output :** `closeEvent` (croix ou fond) → `(closeEvent)="this.dismiss()"`.
**Slots :** `[modal-content]` (zone scrollable), `[modal-footer]` (pied fixe, masqué si vide), `[modal-header-action]`.

**Règles :**

- Une modale = une classe `XxxModal extends TaBaseModal<In, Out>` ; `In`/`Out` toujours explicites, `null` s'il n'y a rien.
- L'entrée se lit à la demande (`this.modalState()?.input()`), pas dans `ngOnInit` — le composant reste monté, seul `open()` bouge. État local à réinitialiser à chaque ouverture → `effect(() => { if (this.isOpen()) this._init(this.modalState()?.input()); })` dans le constructeur, champs simples uniquement.
- Le parent ne connaît que `[modalState]` et `(closeEvent)` ; jamais de `[open]` + inputs/outputs ad hoc par modale, jamais de `isModalOpen = signal(false)`.
- Annuler = `dismiss()` (rien n'est émis) ; confirmer = `confirm(result)`.
- Fiches : `references/utils/ta-base-modal.md`, `references/utils/modal-state.md`, `references/ui/layout-modal.md`.

---

### 5b. `ta-layout-full-panel` — panneau latéral fixe

Overlay fixe depuis la droite avec backdrop semi-transparent. Contrôlé via `@if` dans le parent (pas d'input `open`).

**Inputs :**
| Input | Type | Défaut | Description |
|---|---|---|---|
| `width` | `string` | `'400px'` | Largeur CSS du panneau |
| `title` | `string` | `''` | Titre affiché dans le header |

**Output :** `closeEvent = output<void>()`

**Slots de contenu :**

- `[panel-content]` — zone scrollable principale
- `[panel-footer]` — pied de panneau fixe (masqué si vide)

**Usage complet :**

```typescript
// mon-composant.component.ts
public isPanelOpen = signal(false);
```

```html
<!-- mon-composant.component.html -->
<ta-button type="secondary" (action)="this.isPanelOpen.set(true)">Ouvrir le panel</ta-button>

@if (this.isPanelOpen()) {
<ta-layout-full-panel width="400px" title="Titre du panneau" (closeEvent)="this.isPanelOpen.set(false)">
  <div panel-content class="flex-column g-space-md">
    <ta-text>Contenu du panneau.</ta-text>
  </div>
  <div panel-footer>
    <ta-button type="secondary" (action)="this.isPanelOpen.set(false)">Fermer</ta-button>
  </div>
</ta-layout-full-panel>
}
```

**Import :**

```typescript
import { LayoutFullPanelComponent } from '@ta/ui';
```

---

### 5c. `MatDialog` — legacy uniquement

Plus aucune modale des libs `@ta/*` n'utilise `MatDialog`. Ne pas en créer de nouvelle ; une modale legacy
rencontrée dans l'app se migre vers 5a (le `dialogRef.close(result)` devient `confirm(result)`, le
`MAT_DIALOG_DATA` devient `modalState().input()`).

---

