## 3. MENUS

### Menu principal (MenuIcon avec lien)

```typescript
// services/menus.service.ts
import { of } from 'rxjs';

import { Menu, MenuBase, MenuCollapse, MenuIcon, MenuPanel, TaRoutes } from '@ta/menu';
import { TaPermissionsService } from '@ta/user';

@Injectable({ providedIn: 'root' })
export class AppMenuService {
  private _permissionsService = inject(TaPermissionsService);

  public getMainMenu() {
    const items = [
      new MenuIcon({
        exact: true,
        icon: 'home',
        key: 'dashboard',
        label: 'app.menu.main.dashboard',
        link: '/',
        order: 1,
      }),
      new MenuIcon({
        icon: 'task',
        key: 'tasks',
        label: 'app.menu.main.tasks',
        link: TaRoutes.getAbsoluteUrl([ETasksRoute.tasks, ETasksRoute.summary]),
        order: 2,
        // Contrôle de visibilité via permissions (Observable<boolean>)
        visible$: this._permissionsService.canAccess$('ticketing', 'authorize'),
      }),
      new MenuIcon({
        icon: 'calendar-event-line',
        key: 'plannings',
        label: 'app.menu.main.plannings',
        link: TaRoutes.getAbsoluteUrl([EPlanningsRoute.plannings]),
        order: 3,
        // Visibilité via flag d'environnement
        visible$: of(environment.PLANNING.enable),
      }),
    ];

    return new Menu({
      direction: 'responsive',
      elements: items.sort((a, b) => a.order - b.order),
    });
  }
}
```

### Menu hiérarchique (MenuCollapse avec enfants)

```typescript
public getSettingsMenu() {
  const items = [
    new MenuCollapse({
      exact: true,
      icon: 'Users',
      key: 'user',
      label: 'app.menu.settings.users',
      order: 1,
      children: [
        new MenuBase({
          key: 'users',
          label: 'app.menu.settings.users',
          link: TaRoutes.getAbsoluteUrl([ESettingsRoute.settings, ESettingsRoute.users]),
          order: 1,
        }),
        new MenuBase({
          key: 'functions',
          label: 'app.menu.settings.functions',
          link: TaRoutes.getAbsoluteUrl([ESettingsRoute.settings, ESettingsRoute.functions]),
          order: 2,
        }),
      ],
    }),
  ];
  return new Menu({ direction: 'responsive', elements: items });
}
```

### Menu avec panel (notifications, compte utilisateur)

```typescript
// MenuPanel : ouvre un panneau avec un TemplateRef
public getUserMenu(
  accountTemplate: TemplateRef<any>,
  notifTemplate: TemplateRef<any>,
  notifCounterTemplate: TemplateRef<any>
) {
  return new Menu({
    direction: 'responsive',
    elements: [
      new MenuPanel({
        endingIcon: 'icon-back',
        icon: 'contacts',
        key: 'account',
        label: 'app.menu.user.account',
        options: { extraTemplate: notifCounterTemplate },
        order: 1,
        template: accountTemplate,
      }),
      new MenuPanel({
        icon: 'notifications',
        key: 'notif',
        label: 'app.menu.user.notifications',
        order: 2,
        template: notifTemplate,
      }),
    ],
  });
}
```

### Menu avec callback (actions)

```typescript
// MenuIcon avec callback au lieu de link
new MenuIcon({
  callback: (data?: any) => this.handleAction(data),
  defaultOpen: true,
  disabled: false,
  key: 'my-action',
  label: 'Action',
  order: 1,
});
```

### Règles menus

- **Toujours** trier les éléments par `order` : `items.sort((a, b) => a.order - b.order)`
- **Toujours** `sort-keys` : les clés de l'objet passé au constructeur doivent être **triées alphabétiquement**
- Les `label` sont des **clés de traduction**
- `visible$` accepte un `Observable<boolean>` — utiliser `of(true/false)` pour les valeurs statiques
- Utiliser `TaRoutes.getAbsoluteUrl()` (pas `getUrl()`) pour les liens de menu
- Types disponibles : `MenuIcon` (lien + icône), `MenuBase` (lien simple), `MenuCollapse` (groupe repliable), `MenuPanel` (ouvre un panneau), `MenuCollapse` (sous-menu)

---

