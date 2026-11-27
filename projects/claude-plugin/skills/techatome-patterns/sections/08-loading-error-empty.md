## 8. LOADING / ERROR / EMPTY — GESTION DES ÉTATS

### Principe : `RequestState` + composants `ta-loader` / `ta-error` / `ta-empty`

`RequestState` est disponible sur tous les composants via `this.requestState` (hérité de `TaAbstractComponent`).

### Cycle de vie d'une requête

```typescript
private _fetch() {
  this.requestState.asked();         // démarre le spinner, reset l'erreur
  this._myService.fetchData$().subscribe({
    complete: () => this.requestState.completed(),    // arrête le spinner
    error: (err: HttpErrorResponse) =>
      this.requestState.onError(err.status, err.statusText), // affiche l'erreur
  });
}
```

Méthodes disponibles sur `requestState` :

- `asked()` — démarre le chargement
- `completed()` — termine le chargement (succès)
- `onError(status, message)` — termine avec une erreur
- `clean()` — remet à zéro (utile avant un refresh)
- `isLoading()` — retourne `boolean` (signal)
- `getErrorMessage()` — retourne le message d'erreur
- `getErrorStatus()` — retourne le code HTTP

### Template standard d'imbrication

```html
<ta-loader [isLoading]="this.requestState.isLoading()">
  <ta-error [message]="this.requestState.getErrorMessage()" [code]="this.requestState.getErrorStatus()">
    <ta-empty [isEmpty]="((this.items$ | async)?.length || 0) === 0">
      <!-- Contenu principal (liste, grille, carte...) -->
      @for (item of this.items$ | async; track item.id) {
      <app-item-card [item]="item"></app-item-card>
      }
    </ta-empty>
  </ta-error>
</ta-loader>
```

### `ta-loader` — état de chargement

```html
<!-- Spinner simple -->
<ta-loader [isLoading]="this.requestState.isLoading()">
  <!-- le contenu n'est rendu que quand isLoading = false -->
</ta-loader>

<!-- Avec skeleton placeholder -->
<ta-loader [isLoading]="this.requestState.isLoading()" [skeleton]="'list'"> </ta-loader>
```

### `ta-error` — état d'erreur

```html
<!-- Affiche un message d'erreur si message !== '' -->
<ta-error [message]="this.requestState.getErrorMessage()" [code]="this.requestState.getErrorStatus()">
  <!-- contenu normal si pas d'erreur -->
</ta-error>
```

### `ta-empty` — état vide

```html
<!-- Light (par défaut) — icône minimaliste -->
<ta-empty [isEmpty]="!list || list.length === 0">
  <!-- contenu si non vide -->
</ta-empty>

<!-- Heavy — grande illustration + message personnalisé -->
<ta-empty
  [isEmpty]="!list || list.length === 0"
  icon="ghost"
  iconSize="xl"
  [isLight]="false"
  text="my-feature.empty.message"
>
  <!-- contenu si non vide -->
</ta-empty>

<!-- Sans message -->
<ta-empty [isEmpty]="condition" [showMessage]="false"> </ta-empty>
```

Inputs de `ta-empty` :

- `isEmpty: boolean` — contrôle l'affichage (obligatoire)
- `isLight: boolean` — `true` = icône simple, `false` = grande illustration (default: `true`)
- `showMessage: boolean` — afficher le texte ou non (default: `true`)
- `text: string` — clé de traduction du message (default: `'container.empty.light-message'`)
- `type: MessageLevel` — niveau du message : `'info'`, `'warning'`, `'danger'` (default: `'info'`)
- `icon: TaIconType | string` — icône (default: `'ghost'`)
- `iconSize: TaSizes | 'xl'` — taille de l'icône (default: `'lg'`)

### Exemple complet : liste de cards avec refresh

```typescript
// list.component.ts
@Component({
  standalone: true,
  imports: [AsyncPipe, EmptyComponent, ErrorComponent, LoaderComponent /* ... */],
  templateUrl: './list.component.html',
})
export class ListComponent extends BaseComponent implements OnInit {
  refresh$ = input.required<Subject<void>>();

  private readonly _myService = inject(MyService);
  public items$ = this._myService.items.get$();

  constructor() {
    super();
    this._fetch();
  }

  ngOnInit() {
    // Recharger quand le parent émet un refresh
    this._registerSubscription(this.refresh$().subscribe({ next: () => this._fetch() }));
  }

  private _fetch() {
    this.requestState.asked();
    this._myService.fetchItems$().subscribe({
      complete: () => this.requestState.completed(),
      error: (error: HttpErrorResponse) => this.requestState.onError(error.status, error.statusText),
    });
  }
}
```

```html
<!-- list.component.html -->
<ta-loader [isLoading]="this.requestState.isLoading()">
  <ta-error [message]="this.requestState.getErrorMessage()" [code]="this.requestState.getErrorStatus()">
    <ta-empty [isEmpty]="((this.items$ | async)?.length || 0) === 0">
      <div class="row row-cols-1 row-cols-md-2 row-cols-lg-3">
        @for (item of this.items$ | async; track item.id) {
        <app-item-card [item]="item"></app-item-card>
        }
      </div>
    </ta-empty>
  </ta-error>
</ta-loader>
```

### Imports nécessaires

```typescript
import { EmptyComponent, ErrorComponent, LoaderComponent } from '@ta/ui';

// ta-empty, ta-error, ta-loader : composants standalone, à lister dans `imports`
```

### Règles loading/error/empty

- **Toujours** encapsuler avec `ta-loader` > `ta-error` > (optionnel) `ta-empty` — dans cet ordre
- **Toujours** appeler `requestState.asked()` juste avant le subscribe, pas avant
- **Toujours** gérer `error:` dans le subscribe pour appeler `requestState.onError()`
- Utiliser `@let list = this.items$ | async;` pour éviter les doubles pipes `async` dans le template
- `ta-empty` n'est pas obligatoire pour les grilles AG Grid (elles gèrent leur propre état vide)
- Ne **pas** utiliser `ta-loader` si le composant n'a pas de requête asynchrone

---

