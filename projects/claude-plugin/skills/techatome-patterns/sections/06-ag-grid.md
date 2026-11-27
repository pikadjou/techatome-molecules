## 6. GRILLE DE DONNÉES (`ta-grid`, listes)

La grille vient de `@ta/features`. `ta-grid-container` porte les données et l'état (filtres, tri,
pagination) ; les composants placés à l'intérieur (`ta-grid`, `ta-grid-search`, `ta-grid-control`,
`ta-grid-tags`, `ta-grid-pagination`) s'y rattachent par le même `gridId`.

### Options de grille

```typescript
// model/estate-grid.ts
import { GridOptions, ParameterType } from '@ta/features';

export const estateGridOptions: GridOptions<Estate> = () => ({
  colsMetaData: [
    { name: 'available', type: ParameterType.Boolean },
    { name: 'createdDate', type: ParameterType.DateTime },
    { name: 'id', notDisplayable: true, type: ParameterType.Number },
  ],
  key: 'estates', // identifiant unique de la grille
  model: 'estates',
});
```

### Composant de liste

```typescript
// components/estates-list/estates-list.component.ts
import { TaGridComponent, TaGridContainerComponent } from '@ta/features';
import { EmptyComponent, ErrorComponent, LoaderComponent } from '@ta/ui';

@Component({
  selector: 'app-estates-list',
  standalone: true,
  imports: [AsyncPipe, EmptyComponent, ErrorComponent, LoaderComponent, TaGridComponent, TaGridContainerComponent],
  templateUrl: './estates-list.component.html',
})
export class EstatesListComponent extends BaseComponent {
  public readonly estates$ = this._estateService.estates.get$();
  public readonly gridOptions = estateGridOptions();

  private readonly _estateService = inject(EstateService);

  constructor() {
    super();
    this._fetch();
  }

  public open(estate: Estate) {
    this._router.navigateByUrl(TaRoutes.getAbsoluteUrl([EEstateRoute.list, EEstateRoute.view], { id: estate.id }));
  }

  private _fetch() {
    this.requestState.asked();
    this._registerSubscription(
      this._estateService.fetchEstates$().subscribe({
        complete: () => this.requestState.completed(),
        error: (error: HttpErrorResponse) => this.requestState.onError(error.status, error.message),
      })
    );
  }
}
```

### Template de grille

```html
<!-- estates-list.component.html -->
@let estates = this.estates$ | async;

<ta-loader [isLoading]="this.requestState.isLoading()">
  <ta-error [message]="this.requestState.getErrorMessage()" [code]="this.requestState.getErrorStatus()">
    @if (estates) {
      <ta-grid-container
        [gridId]="this.gridOptions.key"
        [initialData]="estates"
        [colsMetaData]="this.gridOptions.colsMetaData"
      >
        <ng-template #cardTemplate let-items="items">
          <div class="flex-column g-space-md">
            @for (estate of items; track estate.id) {
              <app-estate-card [estate]="estate"></app-estate-card>
            }
          </div>
        </ng-template>
        <ta-grid
          [gridId]="this.gridOptions.key"
          [cardTemplate]="cardTemplate"
          (rowClicked)="this.open($event)"
        ></ta-grid>
      </ta-grid-container>
    }
  </ta-error>
</ta-loader>
```

### Entrées utiles

- `ta-grid-container` : `gridId` (requis), `initialData`, `colsMetaData`, `model`, `preset`, `initialFilter`,
  `dataService` (données côté serveur), `pagination`, `pageSize`.
- `ta-grid` : `gridId` et `cardTemplate` (requis), `showSelection`, `density`, `emptyText`, `emptySubtitle`,
  `emptyIcon` ; sorties `(rowClicked)` et `(selectionChanged)`.
- `ta-grid-control` : `gridId`, `show`, `compact`. `ta-grid-search` : `gridId`, `placeholder`.

Pour le détail, lire `references/core/ta-grid*.md` et les sources dans
`projects/features/src/lib/features/grid/`.

---
