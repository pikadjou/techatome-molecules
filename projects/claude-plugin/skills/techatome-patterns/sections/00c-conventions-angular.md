## 0. CONVENTIONS DE CODE — COMPOSANTS ANGULAR

### 0.1 `this.` obligatoire dans les templates HTML

Préfixer par `this.` les variables et méthodes issues du `.ts` dans les templates HTML : on voit ainsi d'un coup d'œil ce qui vient du composant et ce qui vient d'un bloc (`@for`, `@let`).

```html
<!-- ✅ Correct -->
<ta-loader [isLoading]="this.requestState.isLoading()">
  @if (this.form()) {
    <ta-form [inputs]="this.form() ?? []" (valid)="this.save($event)"></ta-form>
  }
  @for (item of this.items$ | async; track item.id) {
    <app-item-card [item]="item"></app-item-card>
  }
  <!-- les pipes n'ont pas de this -->
  <ta-button (action)="this.create()">{{ 'key' | translate }}</ta-button>
</ta-loader>

<!-- ❌ Incorrect -->
<ta-loader [isLoading]="requestState.isLoading()">
  <ta-form [inputs]="form() ?? []" (valid)="save($event)"></ta-form>
</ta-loader>
```

Seules exceptions : les variables de bloc Angular (`@let`, `@for`, `@if`) ne prennent pas `this.`.

```html
@let list = this.items$ | async;
<!-- this. sur l'expression source -->
@for (item of list; track item.id)
<!-- pas de this. sur la variable de boucle -->
{{ item.name }}
<!-- pas de this. sur la variable de boucle -->
```

---

### 0.2 Ordre des membres dans une classe de composant

L'ordre canonique, tel qu'appliqué dans tous les composants techatome-back :

```typescript
@Component({
  selector: 'app-my-component',    // '' pour les pages (routes), 'app-xxx' pour les composants
  standalone: true,
  imports: [...],                   // ordre alphabétique des modules
  templateUrl: './my.component.html',
  styleUrl: './my.component.scss',
  providers: [...],                 // optionnel
})
export class MyComponent extends BaseComponent implements OnInit, AfterViewInit {

  // 1. Signal inputs / outputs / @ViewChild / @ContentChild
  myInput = input<string>('');

  myEvent = output<void>();

  @ViewChild('myRef')
  myRef!: ElementRef;

  // 2. Propriétés publiques (état du composant, signals, observables exposés)
  public myData: MyType | null = null;
  public isVisible = signal(false);
  public items$ = this._myService.items.get$();

  // 3. Propriétés readonly publiques (constantes, IDs de grille)
  readonly id = 'myGridId';

  // 4. Getters publics
  get myComputed() {
    return this._myService.items.get();
  }

  // 5. Services et dépendances privées (inject)
  private readonly _myService = inject(MyService);
  private readonly _dialog = inject(MatDialog);

  // 6. Constructeur (appel super() + logique d'initialisation synchrone)
  constructor() {
    super();
    this._fetch();    // fetch initial si nécessaire
  }

  // 7. Lifecycle hooks (dans l'ordre Angular : ngOnInit > ngAfterViewInit > ngOnDestroy)
  ngOnInit() {
    this._registerSubscription(
      this._getPathParams({ id: '' }).subscribe(({ id }) => { this.id = id; })
    );
  }

  ngAfterViewInit() {
    this.form.set(this._formService.getForm(this.entity()));
  }

  // 8. Méthodes publiques (handlers d'événements, actions appelées depuis le template)
  public validation(data: any) { ... }
  public goToItem(id: string) { ... }
  public navigation = (id: string) => { ... };  // arrow function si passée en input signal

  // 9. Méthodes privées (logique interne, fetch, helpers)
  private _fetch() {
    this.requestState.asked();
    this._myService.fetchItems$().subscribe({
      complete: () => this.requestState.completed(),
      error: (err: HttpErrorResponse) => this.requestState.onError(err.status, err.statusText),
    });
  }
}
```

### 0.3 Exemples réels extraits du projet

**Composant avec grille AG Grid** (`all-list.component.ts`) :

```typescript
export class AllListComponent extends BaseComponent {
  // 1. Signal inputs
  forcedFilter = input<any>({});

  // 2. Propriétés publiques
  public tasks$ = this._tasksService.tasks.get$();

  // 3. Readonly
  readonly gridOptions = taskGridOptions();

  // 5. Services privés (inject)
  private readonly _tasksService = inject(AppTasksService);

  // 6. Constructeur
  constructor() { super(); this._fetch(); }

  // 7. ngOnInit
  ngOnInit() { this._grid = this._dataService.get(this.id, true); ... }

  // 8. Méthodes publiques
  public goToTask(taskId: string, openInExternalLink = false) { ... }

  // 9. Méthodes privées
  private _fetch() { ... }
}
```

**Composant formulaire avec AfterViewInit** (`edit.component.ts`) :

```typescript
export class EditComponent extends AbstractPanelFormLayout implements AfterViewInit {
  // 1. Signal inputs / outputs / @ViewChild
  colorSet = input<ColorSet | null>(null);
  closeEvent = output();
  @ViewChild('formComponent') formComponent!: FormComponent;

  // 2. Propriétés publiques + signals
  public form = signal<InputBase<any>[] | null>(null);

  // 5. Services privés
  private readonly _formService = inject(ColorSetFormService);
  private readonly _colorSetService = inject(ColorSetsService);
  private _notificationService = inject(LAZY_SERVICE_TOKEN);

  // 4. Getters publics
  public get colorSetPreview(): ColorSet { return { ... }; }

  // 7. ngAfterViewInit
  ngAfterViewInit(): void { this.form.set(this._formService.getForm(this.colorSet())); }

  // 8. Méthodes publiques
  public validation(data: any) { ... }
}
```

**Page de détail avec route params** (`view.component.ts`) :

```typescript
export class ViewPage extends BasePage implements AfterViewInit {
  // 1. @ViewChild
  @ViewChild('taskStatusTemplate', { read: TemplateRef })
  filterTemplate!: TemplateRef<{ status: number }>;

  // 2. Propriétés publiques
  public id = '';
  public readonly = signal(false);

  // 5. Services privés
  private readonly _tasksService = inject(AppTasksService);
  private readonly _readonlyContextService = inject(TaReadOnlyContextService);

  // 3. Readonly public
  readonly sharedService = inject(SharedCommunicationsService);

  // 4. Getter public
  get contactId$() { return this._tasksService.task.get$(this.id).pipe(...); }

  // 7. Lifecycle
  ngOnInit() { ... }
  ngAfterViewInit() { ... }

  // 8. Méthodes publiques
  public navigation = (id: string) => { ... };
}
```

### 0.4 Règles du décorateur `@Component`

- `selector: ''` sur les **pages** (composants chargés via routing) — pas de sélecteur HTML
- `selector: 'app-xxx'` sur les **composants réutilisables** (préfixe `app-` dans l'app, `ta-` dans les libs)
- `standalone: true` **toujours**
- `styleUrl` (singulier) et non `styleUrls` (pluriel) — nouvelle syntaxe Angular 17+
- `imports` dans l'ordre alphabétique des noms de modules

### 0.5 Conventions de nommage

| Type                   | Suffix classe | Exemple                                        |
| ---------------------- | ------------- | ---------------------------------------------- |
| Page chargée par route | `Page`        | `TeamsPage`, `AllTasksListPage`                |
| Composant réutilisable | `Component`   | `AllListComponent`, `EditComponent`            |
| Modale (`TaBaseModal`) | `Modal`       | `DocumentAttachmentModal`                      |
| Service métier         | `Service`     | `AppTasksService`, `AppTeamsService`           |
| Service de formulaire  | `FormService` | `AppTasksFormService`, `ColorSetFormService` |

- Propriétés privées et méthodes privées : préfixées par `_` → `_myService`, `_fetch()`
- Services injectés : toujours `private readonly` (sauf si besoin de réassignation)
- Méthodes lifecycle Angular (`ngOnInit`, `ngAfterViewInit`) : sans modificateur d'accès
- Méthodes publiques : `public` explicite

### 0.6 Pas d'assertion non-null `!` dans les templates

```html
<!-- ❌ Interdit -->
@if (this.menuUser()) {
<ta-menu [menu]="this.menuUser()!"></ta-menu>
}

<!-- ✅ Correct : le @if capture la valeur -->
@if (this.menuUser(); as menuUser) {
<ta-menu [menu]="menuUser"></ta-menu>
}
```

### 0.7 Variantes d'un composant : `[ngClass]` dans le template, règles dans le SCSS

Les classes de variante ne se posent pas par `host: { '[class.x]': … }` dans le décorateur : le template
porte un `[ngClass]="this.getClass()"` sur son élément racine et le SCSS fait le reste (c'est le pattern de
`ta-label`, `ta-button`, `ta-data-grid`).

```typescript
// ❌ Interdit
@Component({
  host: { '[class.row]': "this.orientation() === 'row'", '[attr.data-columns]': 'this.columns()' },
})

// ✅ Correct
export class DataGridComponent {
  columns = input<1 | 2 | 3 | 4>(2);
  orientation = input<'row' | 'stack' | 'fact'>('row');

  public getClass(): string {
    return `data-grid-${this.orientation()} columns-${this.columns()}`;
  }
}
```

```html
<div class="data-grid" [ngClass]="this.getClass()"><ng-content></ng-content></div>
```

```scss
.data-grid.columns-2 { grid-template-columns: repeat(2, minmax(0, 1fr)); }
:host-context(.data-grid-row) { … } // depuis un enfant
```

### 0.8 Dates : formats déjà prévus, jamais de motif à la main

```html
<!-- ❌ Interdit : motif maison, locale passée en argument -->
{{ visit.startAt | date: 'EEEE d MMMM' : undefined : this.locale }}

<!-- ✅ Correct : formats prédéfinis d'Angular, qui suivent LOCALE_ID -->
{{ visit.startAt | date: 'fullDate' }} {{ visit.startAt | date: 'shortTime' }}
<ta-hour-date-line [startDate]="visit.startAt" [endDate]="visit.endAt"></ta-hour-date-line>
<ta-time-ago [date]="visit.updatedAt"></ta-time-ago>
```

Formats admis : `short`, `medium`, `long`, `full`, `shortDate`, `mediumDate`, `longDate`, `fullDate`,
`shortTime`, `mediumTime`, `longTime`, `fullTime`. Pas de locale en argument : `LOCALE_ID` s'en charge.

### 0.9 Commentaires : une ligne maximum, et seulement si nécessaire

Par défaut, pas de commentaire : le nom de la classe, de la méthode ou de la variable doit suffire.
Un commentaire n'est écrit que s'il apprend quelque chose que le code ne montre pas (contrainte
externe, piège non évident), et il tient alors sur **une seule ligne**. Jamais de JSDoc multi-ligne,
de bannière de section (`// ---- Scène ----`), de paragraphe qui justifie un choix de design, ni de
commentaire qui paraphrase le code. Vaut pour TS, HTML et SCSS.

```typescript
// ❌
/**
 * Clés de traduction des deux états d'un interrupteur. Sans elles, la
 * position du curseur est la seule indication ; avec, l'état se lit. À poser
 * quand se tromper coûte cher — ce qui est publié, ce qui est notifié.
 */
onLabel?: string;

// ✅
/** Clés de traduction des deux états d'un interrupteur. */
onLabel?: string;
```

---

