## 10. CLASSES DE BASE

### AbstractComponent (base commune)

```typescript
// features/core/abstract/abstractComponent.ts (dans l'application)
// Hérite de TaAbstractComponent (@ta/utils) : _router, _route, _location, requestState, breakpoints,
// _registerSubscription()
export abstract class AbstractComponent extends TaAbstractComponent {
  protected _userService = inject(TA_USER_SERVICE) as unknown as UserService;
  protected _notificationService = inject(LAZY_SERVICE_TOKEN);
}
```

### Hiérarchie des classes de base

```
TaAbstractComponent (@ta/utils)
  ├── TaBaseComponent (@ta/utils)     ← composants des librairies @ta (+ trackById, trackByKey)
  ├── TaBaseModal<In, Out> (@ta/utils) ← modales (§5a)
  └── AbstractComponent (app)         ← accès _notificationService, _userService
        ├── BaseComponent (app)       ← pour les composants simples
        └── BasePage (app)            ← pour les pages (+ _getPathParams, _getQueryParams)
              └── BaseListPage<T>     ← pour les pages liste+panel (create/active/close)
```

Les classes marquées « app » vivent dans chaque application (`src/app/features/core/abstract/`) et
peuvent y varier légèrement : lire celles du projet courant avant de s'en servir.

### Règles d'utilisation

- Composant simple → étend `BaseComponent`
- Page → étend `BasePage`
- Page avec liste + panneau latéral → étend `BaseListPage<MonType>`
- Modale → étend `TaBaseModal<In, Out>` (de `@ta/utils`), pilotée par un `ModalState` du parent (§5a)
- Toujours utiliser `this._registerSubscription()` pour les subscriptions (auto-unsubscribe)
- `requestState.asked()` / `requestState.completed()` pour gérer l'état de chargement

---

