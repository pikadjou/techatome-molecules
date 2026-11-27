## 2. FORMULAIRES

### Pattern complet : Service de formulaire + composant d'édition

**Service de formulaire** (`services/tasks/form/tasks.service.ts`) :

```typescript
import { Injectable, inject } from '@angular/core';
import { Validators } from '@angular/forms';

import {
  InputBase,
  InputCheckBox,
  InputChoices,
  InputDatePicker,
  InputPanel,
  InputTextBox,
  InputWysiswyg,
} from '@ta/form-model';

// Déclarer les clés comme enum pour éviter les typos
export enum EMyFormFields {
  title = 'title',
  status = 'status',
  assigneeId = 'assigneeId',
  dueDate = 'dueDate',
  description = 'description',
}

@Injectable({ providedIn: 'root' })
export class MyFormService {
  private _usersService = inject(UsersService); // service de l'application

  // Construire le formulaire (prend l'entité existante pour l'édition, null pour la création)
  public getForm(entity: MyEntity | null): InputBase<any>[] {
    return [
      new InputPanel({
        key: 'main-panel',
        label: 'my-feature.form.main.label',
        containerClass: ['highlight-title space-between bdp-b color-border-primary py-space-md'],
        contentClass: 'col-6 flex-column',
        children: [
          new InputTextBox({
            key: EMyFormFields.title,
            label: 'my-feature.form.title',
            validators: [Validators.required],
            value: entity?.title ?? '',
          }),
          new InputChoices({
            key: EMyFormFields.assigneeId,
            label: 'my-feature.form.assignee',
            multiple: false,
            withSearch: true,
            options: this._usersService.fetchUsers$().pipe(
              filter(isNonNullable),
              map(users => users.map(u => ({ id: u.id, name: fullName(u), data: u })))
            ),
            value: entity?.assigneeId ? [entity.assigneeId] : [],
          }),
          new InputDatePicker({
            key: EMyFormFields.dueDate,
            label: 'my-feature.form.dueDate',
            minDate: 'today',
            value: entity?.dueDate ?? null,
          }),
        ],
      }),
    ];
  }

  // Formatter les données du formulaire pour la création
  public formatCreateForm(data: any): MyCreationPayloadInput {
    return {
      assigneeId: data[EMyFormFields.assigneeId]?.[0] ?? null,
      dueDate: data[EMyFormFields.dueDate] ?? null,
      title: data[EMyFormFields.title],
    };
  }

  // Formatter les données du formulaire pour la mise à jour
  public formatUpdateForm(id: string, data: any): Partial<MyModifierPayloadInput> {
    const modified = getModifiedValues(data, existingEntity);
    return {
      id,
      ...modified,
      ...graphQlUpdateFields(modified), // pour GraphQL updatedFields
    };
  }
}
```

**Composant d'édition** (placé dans un `<ta-layout-full-panel>`, voir §5b) :

```typescript
// components/my-entity/edit/edit.component.ts
import { Component, effect, inject, input, output, signal } from '@angular/core';

import { Subject } from 'rxjs';

import { FormComponent } from '@ta/form-basic';
import { InputBase } from '@ta/form-model';
import { ENotificationCode } from '@ta/notification';
import { ButtonComponent } from '@ta/ui';

@Component({
  selector: 'app-my-entity-edit',
  standalone: true,
  imports: [ButtonComponent, FormComponent, TranslatePipe],
  templateUrl: './edit.component.html',
})
export class EditComponent extends BaseComponent {
  entity = input<MyEntity | null>(null);
  closeEvent = output<void>();

  public form = signal<InputBase<any>[] | null>(null);
  public formValidity = signal(false);

  readonly askValidation$ = new Subject<null>();

  private _formService = inject(MyFormService);
  private _entityService = inject(MyEntityService);

  constructor() {
    super();
    effect(() => this.form.set(this._formService.getForm(this.entity())));
  }

  public validation(data: any) {
    this.requestState.asked(); // démarre l'état de chargement

    const entity = this.entity();
    const request$ = entity?.id
      ? this._entityService.update$(this._formService.formatUpdateForm(entity.id, data))
      : this._entityService.create$(this._formService.formatCreateForm(data));

    this._registerSubscription(
      request$.subscribe({
        complete: () => {
          this.requestState.completed();
          this._notificationService.addNotification('notification.common.success', ENotificationCode.success);
          this.closeEvent.emit();
        },
        // Les erreurs GraphQL sont déjà affichées via NOTIFICATION_HANDLER_TOKEN
        error: () => this.requestState.completed(),
      })
    );
  }
}
```

**Template du formulaire d'édition** (`edit.component.html`) :

```html
<div class="flex-column g-space-md full-width">
  @if (this.form(); as form) {
    <ta-form
      [inputs]="form"
      [askValidation$]="this.askValidation$"
      [canDisplayButton]="false"
      [loader]="this.requestState.isLoading()"
      (valid)="this.validation($event)"
      (isFormValid)="this.formValidity.set($event)"
    ></ta-form>
  }
  <ta-button (action)="this.askValidation$.next(null)">{{ 'form.save' | translate }}</ta-button>
</div>
```

`_notificationService` vient de la classe de base de l'application (§10).

### Champs dynamiques (visibilité et options réactives)

```typescript
// Un champ peut dépendre de la valeur d'un autre via changeValue$
const teamInput = new InputChoices({
  key: 'teamId',
  label: 'Équipe',
  multiple: false,
  options: teams$,
});

const assigneeInput = new InputChoices({
  key: 'assigneeId',
  label: 'Assigné à',
  multiple: false,
  // Visible seulement si une équipe est sélectionnée
  visible$: teamInput.changeValue$.pipe(map(value => !!value)),
  // Options filtrées selon l'équipe sélectionnée
  options: teamInput.changeValue$.pipe(
    filter(isNonNullable),
    switchMap(teamId => this._usersService.getUsersByTeam$(teamId))
  ),
});
```

### Règles formulaires

- **Toujours** utiliser un service dédié (`MyFormService`) pour construire les champs — jamais de `new InputXxx()` inline dans le composant
- **Toujours** déclarer les clés de champs dans un `enum` (`EMyFormFields`)
- Les `label` sont des **clés de traduction**, jamais du texte direct
- `ngAfterViewInit` pour initialiser `form.set()` si `@ViewChild('formComponent')` est utilisé
- Utiliser `AbstractPanelFormLayout` comme base pour les formulaires dans un panneau latéral
- Utiliser `getModifiedValues()` + `graphQlUpdateFields()` pour les updates GraphQL
- Les `validators` Angular vont dans les `InputBase` (ex: `validators: [Validators.required]`)

---

