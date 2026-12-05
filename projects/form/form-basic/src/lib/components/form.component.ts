import { AsyncPipe } from '@angular/common';
import {
  Component,
  OnChanges,
  OnDestroy,
  OnInit,
  SimpleChanges,
  input,
  output,
  signal,
} from '@angular/core';
import { FormGroup, ReactiveFormsModule } from '@angular/forms';

import deepEqual from 'fast-deep-equal';
import { Observable, Subscription, distinctUntilChanged } from 'rxjs';

import { IInputsError, InputBase } from '@ta/form-model';
import { ENotificationCode, NotificationInlineComponent } from '@ta/notification';
import { TranslatePipe } from '@ta/translation';
import { ButtonComponent, LoaderComponent, TextComponent } from '@ta/ui';
import { TaBaseComponent } from '@ta/utils';

import { TaTranslationForm } from '../translation.service';
import { InputsComponent } from './inputs/inputs.component';

@Component({
  selector: 'ta-form',
  templateUrl: './form.component.html',
  styleUrl: './form.component.scss',
  imports: [
    AsyncPipe,
    ReactiveFormsModule,
    NotificationInlineComponent,
    LoaderComponent,
    ButtonComponent,
    TranslatePipe,
    InputsComponent,
    TextComponent,
  ],
})
export class FormComponent extends TaBaseComponent implements OnInit, OnChanges, OnDestroy {
  inputs = input.required<InputBase<any>[]>();

  askValidation$ = input<Observable<null>>();

  askOnDestroy = input<boolean>();

  loader = input<boolean>(false);
  error = input<IInputsError>({ status: ENotificationCode.none, message: '' });

  border = input<boolean>(true);

  canDisplayButton = input<boolean>(true);
  buttonTitle = input<string>('form.save');
  onLive = input<boolean>(false);

  valid = output<{}>();

  isFormValid = output<boolean>();

  public readonly form = signal<FormGroup>(new FormGroup({}));

  /** Le bouton désactivé a été cliqué : on dit pourquoi rien ne part. */
  public readonly invalidSubmitAsked = signal(false);

  private _formSubscription: Subscription | null = null;

  constructor() {
    super();
    TaTranslationForm.getInstance();
  }

  ngOnInit() {
    this.form.set(this.toFormGroup(this.inputs()));
    this._watchForm();

    const askValidation = this.askValidation$();
    if (askValidation) {
      this._registerSubscription(askValidation.subscribe(_ => this.onSubmit()));
    }
  }

  ngOnChanges(simpleChanges: SimpleChanges) {
    if (simpleChanges['inputs'] && !simpleChanges['inputs'].firstChange) {
      this.form.set(this.toFormGroup(this.inputs()));
      this._watchForm();
    }
  }

  override ngOnDestroy() {
    super.ngOnDestroy();
    this._formSubscription?.unsubscribe();
    this.inputs().forEach(inputItem => {
      inputItem.destroy();
    });
    if (this.askOnDestroy()) {
      this.onSubmit();
    }
  }

  public onSubmit() {
    if (!this.isValid()) {
      // Sans ça, une soumission externe (askValidation$) échouait en silence : les erreurs
      // ne s'affichent que sur les champs touchés.
      this.form().markAllAsTouched();
      return;
    }
    this.valid.emit(this.form().value);
  }

  public handleInvalidSubmit() {
    if (!this.isValid()) {
      this.form().markAllAsTouched();
      this.invalidSubmitAsked.set(true);
    }
  }

  public isValid(): boolean {
    return this.form().valid && !this.loader();
  }

  public toFormGroup(inputs: InputBase<any>[]): FormGroup {
    const group = new FormGroup({});
    if (inputs === null || inputs.length === 0) {
      return group;
    }
    inputs.forEach(input => {
      input.createFormControl(group);
    });
    return group;
  }

  // Un formulaire reconstruit (nouveaux `inputs`) doit être écouté à son tour, l'ancien lâché.
  private _watchForm() {
    this._formSubscription?.unsubscribe();
    this._formSubscription = this.form().statusChanges.subscribe(() => this.isFormValid.emit(this.isValid()));

    if (this.onLive()) {
      this._formSubscription.add(
        this.form().valueChanges
          .pipe(distinctUntilChanged((prev, curr) => deepEqual(prev, curr)))
          .subscribe(() => this.onSubmit())
      );
    }
  }
}
