## 4. LAYOUT DE PAGES

### Page de premier niveau (avec menu nav principal)

Utiliser le composant shell de l'application, `LayoutFirstLevelComponent` ou `LayoutSecondLevelComponent` (définis dans l'application à partir des `ta-layout-*` de `@ta/ui`) :

```html
<!-- layout-first-level.component.html -->
<ta-layout-page>
  <ta-layout-header><!-- contenu optionnel --></ta-layout-header>
  <ta-layout-title>
    <ta-title>
      <ng-content select="app-layout-title"></ng-content>
    </ta-title>
  </ta-layout-title>
  <ta-layout-content>
    <ng-content select="app-layout-content"></ng-content>
  </ta-layout-content>
  <ta-layout-nav>
    @defer (on immediate; prefetch on immediate) {
    <app-main-menu></app-main-menu>
    }
  </ta-layout-nav>
</ta-layout-page>
```

**Utilisation dans une page** :

```html
<!-- pages/list/list.component.html -->
<app-layout-first-level>
  <app-layout-title>{{ 'tasks.page.title' | translate }}</app-layout-title>
  <app-layout-content>
    <!-- contenu principal -->
    <app-task-all-list></app-task-all-list>
  </app-layout-content>
</app-layout-first-level>
```

### Panel latéral (liste + formulaire côte à côte)

Pattern `BaseListPage<T>` :

```typescript
// pages/teams/list/list.component.ts
@Component({
  standalone: true,
  imports: [ButtonComponent, LayoutFullPanelComponent, ListComponent, EditComponent, TranslatePipe /* ... */],
  templateUrl: './list.component.html',
})
export class TeamsPage extends BaseListPage<Team> {}
```

```html
<!-- list.component.html -->
<div class="flex-column g-space-sm">
  <div class="d-flex ml-a">
    <ta-button (action)="this.create()">{{ 'teams.cta.creation' | translate }}</ta-button>
  </div>
  <app-teams-list (open)="this.active($event)" [refresh$]="this.refresh$"></app-teams-list>
</div>

@if (this.isShowPanel()) {
<ta-layout-full-panel width="400px" [title]="'teams.edit.title' | translate" (closeEvent)="this.close()">
  <div panel-content class="d-flex full-width">
    <app-team-edit [team]="this.activeItem" (closeEvent)="this.close()"></app-team-edit>
  </div>
</ta-layout-full-panel>
}
```

> **Slots `ta-layout-full-panel` :** utiliser `[panel-content]` pour le contenu scrollable et `[panel-footer]` pour les actions fixes en bas. Le panneau s'affiche via `@if` dans le parent (pas d'input `open`).

`BaseListPage<T>` fournit :

- `activeItem: T | null` — élément sélectionné pour l'édition
- `creation: boolean` — mode création
- `refresh$: Subject<void>` — signal de rafraîchissement de la liste
- `isShowPanel()` — true si panel ouvert
- `create()` — ouvre le panel en mode création
- `active(item)` — ouvre le panel en mode édition
- `close()` — ferme le panel + émet `refresh$`

---

