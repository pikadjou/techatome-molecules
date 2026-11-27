## 1. ROUTING

### Structure de base d'un fichier de routes feature

**Étape 1 — Déclarer l'enum et enregistrer les routes dans `TaRoutes`**

```typescript
// features/tasks/tasks.routes.ts
import { Routes } from '@angular/router';

import { TaRoutes } from '@ta/menu';

export enum ETasksRoute {
  tasks = 'tasks',
  list = 'list',
  view = 'view',
  summary = 'summary',
}

// Enregistrement centralisé des URLs (obligatoire pour TaRoutes.getAbsoluteUrl)
TaRoutes.addRoute({
  key: ETasksRoute.tasks,
  url: 'tasks',
  children: [
    { key: ETasksRoute.summary, url: 'summary' },
    { key: ETasksRoute.list, url: 'list' },
    { key: ETasksRoute.view, url: 'view/:id' }, // paramètre dynamique
  ],
});

export const tasksRoutes: Routes = [
  {
    path: '',
    redirectTo: TaRoutes.getUrl([ETasksRoute.tasks, ETasksRoute.summary]),
    pathMatch: 'full',
  },
  {
    path: '',
    loadComponent: () => import('./pages/base.component').then(c => c.TasksPage), // layout shell
    children: [
      {
        path: TaRoutes.getUrl([ETasksRoute.tasks, ETasksRoute.summary]),
        loadComponent: () => import('./pages/summary/summary.component').then(c => c.SummaryPage),
      },
      {
        path: TaRoutes.getUrl([ETasksRoute.tasks, ETasksRoute.list]),
        loadComponent: () => import('./pages/list/list.component').then(c => c.ListPage),
      },
    ],
  },
  // Route de détail HORS du shell (pas de menu latéral)
  {
    path: TaRoutes.getUrl([ETasksRoute.tasks, ETasksRoute.view]),
    loadComponent: () => import('./pages/view/view.component').then(c => c.ViewPage),
  },
];
```

### Enregistrement dans app.routes.ts

```typescript
// app.routes.ts
import { AuthGuard, FeatureGuard } from '@ta/user';

import { ETasksRoute, tasksRoutes } from './features/tasks/tasks.routes';

export const routes: Routes = [
  {
    path: TaRoutes.getUrl([ETasksRoute.tasks]),
    children: tasksRoutes,
    canActivate: [AuthGuard, FeatureGuard], // guards en tableau
    data: { feature: 'ticketing', level: 'authorize' }, // data pour FeatureGuard
  },
];
```

### Navigation programmatique

```typescript
// Depuis n'importe quel composant étendant BaseComponent ou BasePage
import { TaRoutes } from '@ta/menu';

import { ETasksRoute } from '../tasks.routes';

// Naviguer vers une route avec paramètres
this._router.navigateByUrl(TaRoutes.getAbsoluteUrl([ETasksRoute.tasks, ETasksRoute.view], { id: taskId }));

// Ouvrir dans un nouvel onglet
window.open(TaRoutes.getAbsoluteUrl([ETasksRoute.tasks, ETasksRoute.view], { id: taskId }), '_blank');
```

### Lire les paramètres de route dans une Page

```typescript
// BasePage expose _getPathParams, _getQueryParams, _getParentParams
export class ViewPage extends BasePage implements OnInit {
  public id = '';

  ngOnInit() {
    this._registerSubscription(
      this._getPathParams({ id: '' }).subscribe(({ id }) => {
        this.id = id;
        // charger les données avec this.id
      })
    );
  }
}
```

### Règles de routing

- **Toujours** utiliser `TaRoutes.addRoute()` + `TaRoutes.getUrl()` — jamais de strings URL hardcodées
- **Toujours** `loadComponent: () => import(...).then(c => c.MyPage)` — lazy loading systématique
- **Guards** : `AuthGuard` pour l'authentification, `FeatureGuard` + `data: { feature, level }` pour les permissions
- **Redirections** : utiliser `redirectTo` + `pathMatch: 'full'` sur le path vide
- **Shell pattern** : une page parente avec `children` pour les pages avec menu latéral commun

---

