import { Component, OnInit } from '@angular/core';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { provideNativeDateAdapter } from '@angular/material/core';
import { MatInputModule } from '@angular/material/input';
import { MatTimepickerModule } from '@angular/material/timepicker';

import { InputTimePicker } from '@ta/form-model';

import { TaAbstractInputComponent } from '../../abstract.component';
import { InputLayoutComponent } from '../../input-layout/input-layout.component';

const TIME_PATTERN = /^(\d{1,2}):(\d{2})/;

/** Convertit une heure « HH:mm » en date du jour (le sélecteur Material ne manipule que des dates). */
export const timeToDate = (time: string | null | undefined): Date | null => {
  const match = TIME_PATTERN.exec(time ?? '');
  if (!match) {
    return null;
  }
  const hours = Number(match[1]);
  const minutes = Number(match[2]);
  if (hours > 23 || minutes > 59) {
    return null;
  }
  const date = new Date();
  date.setHours(hours, minutes, 0, 0);
  return date;
};

/** Convertit une date en heure « HH:mm », le format porté par le formulaire. */
export const dateToTime = (date: Date | null | undefined): string | null => {
  if (!date || Number.isNaN(date.getTime())) {
    return null;
  }
  return `${String(date.getHours()).padStart(2, '0')}:${String(date.getMinutes()).padStart(2, '0')}`;
};

@Component({
  selector: 'ta-input-time-picker',
  templateUrl: './time-picker.component.html',
  styleUrl: './time-picker.component.scss',
  imports: [InputLayoutComponent, ReactiveFormsModule, MatInputModule, MatTimepickerModule],
  providers: [provideNativeDateAdapter()],
})
export class TimePickerComponent extends TaAbstractInputComponent<InputTimePicker> implements OnInit {
  /** Contrôle interne en `Date` ; le contrôle du formulaire reste une chaîne « HH:mm ». */
  public readonly timeControl = new FormControl<Date | null>(null);

  constructor() {
    super();
  }

  override ngOnInit() {
    super.ngOnInit();

    const formControl = this.input().formControl;
    this._syncFromForm(formControl?.value ?? this.input().value);
    if (!formControl) {
      return;
    }

    this._registerSubscription(
      this.timeControl.valueChanges.subscribe({
        next: date => {
          const time = dateToTime(date);
          if (time !== (formControl.value ?? null)) {
            formControl.setValue(time);
            formControl.markAsDirty();
          }
        },
      })
    );
    this._registerSubscription(
      formControl.valueChanges.subscribe({
        next: value => this._syncFromForm(value),
      })
    );
    this._registerSubscription(
      formControl.statusChanges.subscribe({
        next: () => this._syncDisabled(formControl.disabled),
      })
    );
    this._syncDisabled(formControl.disabled);
  }

  public onBlur() {
    this.input().formControl?.markAsTouched();
  }

  private _syncFromForm(value: string | null | undefined) {
    if (dateToTime(this.timeControl.value) !== (dateToTime(timeToDate(value)) ?? null)) {
      this.timeControl.setValue(timeToDate(value), { emitEvent: false });
    }
  }

  private _syncDisabled(disabled: boolean) {
    if (disabled && this.timeControl.enabled) {
      this.timeControl.disable({ emitEvent: false });
    } else if (!disabled && this.timeControl.disabled) {
      this.timeControl.enable({ emitEvent: false });
    }
  }
}
