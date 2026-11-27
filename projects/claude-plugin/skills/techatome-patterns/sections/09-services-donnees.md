## 9. SERVICES — PATTERNS DE DONNÉES

### `HandleSimpleRequest<T>` — une seule liste/entité

```typescript
// Dans le service
public items = new HandleSimpleRequest<MyEntity[]>();

public fetchItems$() {
  return this.items.fetch(
    this._graphService.fetchPagedQueryList<MyEntity>(GET_ITEMS(), 'items', graphEndpoint.clientName)
      .pipe(map(data => data.items ?? []))
  );
}
```

```typescript
// Dans le composant
public items$ = this._myService.items.get$();  // Observable<MyEntity[]>

// Valeur synchrone (après fetch)
const current = this._myService.items.get();   // MyEntity[] | null
```

### `HandleComplexRequest<T>` — plusieurs entités indexées par ID

```typescript
// Dans le service
public itemsByTeam = new HandleComplexRequest<MyEntity[]>();
public item = new HandleComplexRequest<MyEntity | null>();

public fetchItemsByTeam$(teamId: string) {
  return this.itemsByTeam.fetch(
    teamId,
    this._graphService.fetchPagedQueryList<MyEntity>(
      GET_ITEMS(`where: { team: { id: { eq: "${teamId}" } } }`),
      'items', graphEndpoint.clientName
    ).pipe(map(data => data.items ?? []))
  );
}
```

```typescript
// Dans le composant
public teamItems$ = this._myService.itemsByTeam.get$(teamId); // Observable<MyEntity[]>

// Valeur synchrone
const items = this._myService.itemsByTeam.get(teamId);         // MyEntity[] | null
```

Différences clés :
| | `HandleSimpleRequest<T>` | `HandleComplexRequest<T>` |
|---|---|---|
| Usage | Une liste unique | Plusieurs listes/entités par clé |
| `fetch()` | `fetch(observable$)` | `fetch(id, observable$)` |
| `get()` | `get()` → `T \| null` | `get(id)` → `T \| null` |
| `get$()` | `get$()` → `Observable<T>` | `get$(id)` → `Observable<T>` |
| Stockage | `BehaviorSubject<T \| null>` | `BehaviorSubject<{ [id]: T }>` |

