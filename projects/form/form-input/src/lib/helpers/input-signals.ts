import { Signal, computed } from '@angular/core';
import { toObservable, toSignal } from '@angular/core/rxjs-interop';
import { ValidationErrors } from '@angular/forms';

import { EMPTY, startWith, switchMap } from 'rxjs';

import { InputBase } from '@ta/form-model';

/**
 * Événements du contrôle (valeur, statut, touched, pristine) exposés en signal.
 * Le modèle de formulaire est un objet muté : c'est ce signal qui redemande un rendu.
 */
const controlEvents = (input: Signal<InputBase<any>>) =>
  toSignal(toObservable(input).pipe(switchMap(({ formControl }) => formControl?.events ?? EMPTY)));

/** Erreurs à afficher : contrôle invalide et déjà touché. */
export const shownErrors = (input: Signal<InputBase<any>>): Signal<ValidationErrors | null> => {
  const controlEvent = controlEvents(input);

  return computed(() => {
    controlEvent();
    const control = input().formControl;

    return control?.invalid && control.touched ? control.errors : null;
  });
};

/** Valeur courante du champ, à lire dans un `computed()` plutôt que `input().value`. */
export const inputValue = <T>(input: Signal<InputBase<T>>): Signal<T | null> =>
  toSignal(toObservable(input).pipe(switchMap(model => model.changeValue$.pipe(startWith(model.value)))), {
    initialValue: null,
  });
