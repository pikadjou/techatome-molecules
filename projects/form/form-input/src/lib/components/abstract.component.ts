import {
  AfterViewInit,
  Component,
  ElementRef,
  OnDestroy,
  OnInit,
  input,
  output,
  viewChild,
} from '@angular/core';
import { Validators } from '@angular/forms';
import { ErrorStateMatcher } from '@angular/material/core';

import { EMPTY, Observable, Subject, delay, merge } from 'rxjs';

import { InputBase } from '@ta/form-model';
import { TaBaseComponent } from '@ta/utils';

@Component({ template: '' })
export abstract class TaAbstractInputComponent<C extends InputBase<any>, V = unknown>
  extends TaBaseComponent
  implements OnInit, AfterViewInit, OnDestroy
{
  input = input.required<C>();

  matcher = input<ErrorStateMatcher>(new ErrorStateMatcher());

  standalone = input<boolean>(false);

  /** Prend le focus dès que le champ est affiché (recherche d'une liste qui s'ouvre). */
  autoFocus = input<boolean>(false);

  private readonly _autoFocus$ = new Subject<void>();

  onFocus = input<Observable<void> | undefined>(undefined);

  valueChanged = output<V>();

  focusedElement = viewChild('focusedElement', { read: ElementRef });

  readonly validators = Validators;

  constructor() {
    super();
  }

  ngOnInit() {
    if (this.standalone()) {
      this.input().createFormControl();
    }
    this._registerSubscription(
      this.input().changeValue$.subscribe({
        next: value => this.onChange(value),
      })
    );
  }

  ngAfterViewInit() {
    this._registerSubscription(
      merge(this._autoFocus$, this.onFocus() ?? EMPTY)
        .pipe(delay(1))
        .subscribe({
          next: () => {
            const focused = this.focusedElement();
            if (focused) {
              focused.nativeElement.click();
              focused.nativeElement.focus();
            }
          },
        })
    );
    if (this.autoFocus()) {
      this._autoFocus$.next();
    }
  }

  override ngOnDestroy() {
    super.ngOnDestroy();
    if (this.standalone()) {
      this.input().destroy();
    }
  }

  public onChange(value: V) {
    this.valueChanged.emit(value);
  }
}
