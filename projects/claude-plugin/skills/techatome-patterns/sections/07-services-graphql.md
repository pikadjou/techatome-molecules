## 7. SERVICES GRAPHQL

### Pattern service GraphQL

```typescript
// services/my-entity/my-entity.service.ts
import { Injectable, inject } from '@angular/core';

import { GraphEndpoint, HandleComplexRequest, HandleSimpleRequest, enrichWith, TaBaseService } from '@ta/server';

const graphEndpoint: GraphEndpoint = {
  clientName: 'myService',
  endpoint: 'my-entity',
};

@Injectable({ providedIn: 'root' })
export class MyEntityService extends TaBaseService {
  // HandleSimpleRequest : un seul état (pas de clé)
  public entities = new HandleSimpleRequest<MyEntity[]>();

  // HandleComplexRequest : état par clé (ex: par ID)
  public entity = new HandleComplexRequest<MyEntity | null>();

  constructor() {
    super();
    super.registerRoutes({ graphEndpoint });
  }

  public fetchEntities$() {
    return this.entities.fetch(
      this._graphService
        .fetchPagedQueryList<MyEntity>(GET_ENTITIES('', `id name status`), 'myEntities', graphEndpoint.clientName)
        .pipe(
          filter(isNonNullable),
          map(data => data.items)
        )
    );
  }

  public fetchEntity$(id: string) {
    return this.entity.fetch(
      id,
      this._graphService
        .fetchPagedQueryList<MyEntity>(
          GET_ENTITIES(`where: { id: { eq: "${id}" } }`, `id name status description`),
          'myEntities',
          graphEndpoint.clientName
        )
        .pipe(
          filter(isNonNullable),
          map(data => data.items?.[0] ?? null)
        )
    );
  }

  public create$(payload: MyCreationPayloadInput) {
    return this._graphService.mutateBuilder<MyEntity>(
      CREATE_ENTITY(payload),
      graphEndpoint.clientName,
      ['myEntities'] // cache keys à invalider
    );
  }

  public update$(payload: Partial<MyModifierPayloadInput>) {
    return this._graphService
      .mutateBuilder<MyEntity>(UPDATE_ENTITY(payload), graphEndpoint.clientName, ['myEntities'])
      .pipe(mergeMap(() => this.fetchEntity$(payload.id ?? '')));
  }
}
```

### Enrichissement des données (pattern enrichWith)

```typescript
// Enrichir des entités avec des données d'un autre service
private _enrichWithUsers(entities: { items?: MyEntity[] }) {
  return enrichWith<MyEntity>(
    entities,
    item => item.userId,          // extraire l'ID à résoudre
    ids => this._usersService.fetchUsersByIds$(ids), // charger en batch
    'user'                        // clé à ajouter sur l'entité
  );
}

// Chaîner plusieurs enrichissements
return this._graphService.fetchPagedQueryList<MyEntity>(/* ... */).pipe(
  filter(isNonNullable),
  mergeMap(entities => this._enrichWithUsers(entities)),
  mergeMap(entities => this._enrichWithContacts(entities)),
  map(data => data.items)
);
```

---

