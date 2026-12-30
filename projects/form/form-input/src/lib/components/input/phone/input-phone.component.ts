import { Component, ElementRef, ViewEncapsulation, signal, viewChild } from '@angular/core';
import { ValidatorFn } from '@angular/forms';

import intlTelInput from 'intl-tel-input';

import { InputPhone, phoneValidator } from '@ta/form-model';
import { LoaderComponent } from '@ta/ui';

import { TaAbstractInputComponent } from '../../abstract.component';
import { InputLayoutComponent } from '../../input-layout/input-layout.component';

intlTelInput.attachUtils(() => import('intl-tel-input/utils') as any);

@Component({
  selector: 'ta-input-phone',
  templateUrl: './input-phone.component.html',
  styleUrl: './input-phone.component.scss',
  // La feuille d'intl-tel-input est embarquée dans celle du composant, et son DOM ne porte aucun
  // attribut d'encapsulation : hors encapsulation, chaque règle propre est préfixée par le sélecteur.
  encapsulation: ViewEncapsulation.None,
  imports: [InputLayoutComponent, LoaderComponent],
})
export class InputPhoneComponent extends TaAbstractInputComponent<InputPhone> {
  phoneInput = viewChild.required<ElementRef<HTMLInputElement>>('phoneInput');

  public readonly isReady = signal(false);
  private _destroyed = false;
  private _iti?: ReturnType<typeof intlTelInput>;
  private _syncingFromControl = false;
  private _validator?: ValidatorFn;

  override ngAfterViewInit() {
    super.ngAfterViewInit();
    // Hors du cycle courant : l'initialisation ajoute un validateur au contrôle, déjà vérifié.
    queueMicrotask(() => this._initPhoneInput());
  }

  private _initPhoneInput() {
    // Écran quitté avant l'initialisation : rien à monter sur un champ déjà détruit.
    if (this._destroyed) {
      return;
    }
    const iti = intlTelInput(this.phoneInput().nativeElement, {
      initialCountry: 'be',
      countryOrder: this.input().preferredCountries as any,
      separateDialCode: true,
    });
    this._iti = iti;

    const control = this.input().formControl;
    if (!control) {
      return;
    }

    iti.promise.then(() => {
      // Les utilitaires arrivent en différé : le composant a pu être détruit entre-temps.
      if (this._destroyed) {
        return;
      }
      if (control.value) {
        this._writeFromControl(control.value);
      }
      control.updateValueAndValidity({ emitEvent: false });
      this.isReady.set(true);
    });

    this._validator = phoneValidator(() => this._iti);
    control.addValidators(this._validator);
    control.updateValueAndValidity({ emitEvent: false });

    this._registerSubscription(
      control.valueChanges.subscribe(value => {
        if (this._syncingFromControl) {
          return;
        }
        this._writeFromControl(value);
      })
    );

    this._iti.setDisabled(control.disabled);
    this._registerSubscription(
      control.statusChanges.subscribe(() => {
        this._iti?.setDisabled(control.disabled);
      })
    );
  }

  override ngOnDestroy() {
    this._destroyed = true;
    if (this._validator) {
      this.input().formControl?.removeValidators(this._validator);
      this._validator = undefined;
    }
    this._iti?.destroy();
    this._iti = undefined;
    super.ngOnDestroy();
  }

  public onBlur() {
    if (!this.isReady()) {
      return;
    }
    this._dispatch();
  }

  public onCountryChange() {
    if (!this.isReady()) {
      return;
    }
    this._dispatch();
    this.input().formControl?.updateValueAndValidity();
  }

  private _dispatch() {
    const control = this.input().formControl;
    if (!control) {
      return;
    }
    const fullValue = this._iti?.getNumber() ?? '';
    if (control.value !== fullValue) {
      this._syncingFromControl = true;
      control.setValue(fullValue);
      this._syncingFromControl = false;
    }
  }

  private _writeFromControl(value: unknown) {
    this._syncingFromControl = true;
    this._iti?.setNumber(typeof value === 'string' ? value : '');
    this._syncingFromControl = false;
  }
}
