/**
 * Generated bundle index. Do not edit.
 */
import * as i0 from "@angular/core";
import { OnChanges, OnDestroy, OnInit, SimpleChanges } from "@angular/core";
import { FormControl, FormGroup, FormGroupDirective, NgForm } from "@angular/forms";
import { BehaviorSubject, Observable } from "rxjs";
import { IInputsError, InputBase } from "@ta/form-model";
import { TaBaseComponent } from "@ta/utils";
import { ErrorStateMatcher } from "@angular/material/core";
export declare class FormComponent extends TaBaseComponent implements OnInit, OnChanges, OnDestroy {
  inputs: import("@angular/core").InputSignal<InputBase<any>[]>;
  askValidation$: import("@angular/core").InputSignal<Observable<null> | undefined>;
  askOnDestroy: import("@angular/core").InputSignal<boolean | undefined>;
  loader: import("@angular/core").InputSignal<boolean>;
  error: import("@angular/core").InputSignal<IInputsError>;
  border: import("@angular/core").InputSignal<boolean>;
  canDisplayButton: import("@angular/core").InputSignal<boolean>;
  buttonTitle: import("@angular/core").InputSignal<string>;
  onLive: import("@angular/core").InputSignal<boolean>;
  valid: import("@angular/core").OutputEmitterRef<{}>;
  isFormValid: import("@angular/core").OutputEmitterRef<boolean>;
  readonly form: import("@angular/core").WritableSignal<FormGroup<any>>;
  /** Le bouton désactivé a été cliqué : on dit pourquoi rien ne part. */
  readonly invalidSubmitAsked: import("@angular/core").WritableSignal<boolean>;
  private _formSubscription;
  constructor();
  ngOnInit(): void;
  ngOnChanges(simpleChanges: SimpleChanges): void;
  ngOnDestroy(): void;
  onSubmit(): void;
  handleInvalidSubmit(): void;
  isValid(): boolean;
  toFormGroup(inputs: InputBase<any>[]): FormGroup;
  private _watchForm;
  static ɵfac: i0.ɵɵFactoryDeclaration<FormComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FormComponent, "ta-form", never, {
    "inputs": {
      "alias": "inputs";
      "required": true;
      "isSignal": true;
    };
    "askValidation$": {
      "alias": "askValidation$";
      "required": false;
      "isSignal": true;
    };
    "askOnDestroy": {
      "alias": "askOnDestroy";
      "required": false;
      "isSignal": true;
    };
    "loader": {
      "alias": "loader";
      "required": false;
      "isSignal": true;
    };
    "error": {
      "alias": "error";
      "required": false;
      "isSignal": true;
    };
    "border": {
      "alias": "border";
      "required": false;
      "isSignal": true;
    };
    "canDisplayButton": {
      "alias": "canDisplayButton";
      "required": false;
      "isSignal": true;
    };
    "buttonTitle": {
      "alias": "buttonTitle";
      "required": false;
      "isSignal": true;
    };
    "onLive": {
      "alias": "onLive";
      "required": false;
      "isSignal": true;
    };
  }, {
    "valid": "valid";
    "isFormValid": "isFormValid";
  }, never, never, true, never>;
}
export declare class MyErrorStateMatcher implements ErrorStateMatcher {
  isErrorState(control: FormControl | null, form: FormGroupDirective | NgForm | null): boolean;
}
export declare class InputsComponent extends TaBaseComponent {
  input: import("@angular/core").InputSignal<InputBase<any>>;
  standaloneMode: import("@angular/core").InputSignal<boolean>;
  onFocusObs: import("@angular/core").InputSignal<Observable<void> | undefined>;
  space: import("@angular/core").InputSignal<boolean>;
  matcher: MyErrorStateMatcher;
  static ɵfac: i0.ɵɵFactoryDeclaration<InputsComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<InputsComponent, "ta-inputs", never, {
    "input": {
      "alias": "input";
      "required": true;
      "isSignal": true;
    };
    "standaloneMode": {
      "alias": "standalone";
      "required": false;
      "isSignal": true;
    };
    "onFocusObs": {
      "alias": "onFocus";
      "required": false;
      "isSignal": true;
    };
    "space": {
      "alias": "space";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
export type Layout = 'row' | 'column';
export declare class EditFieldComponent extends TaBaseComponent implements OnInit, OnChanges {
  getInput: import("@angular/core").InputSignal<() => InputBase<any>>;
  changeEditMode$: import("@angular/core").InputSignal<Observable<boolean> | null>;
  isLoading: import("@angular/core").InputSignal<boolean>;
  withBorder: import("@angular/core").InputSignal<boolean>;
  disabled: import("@angular/core").InputSignal<boolean>;
  newValue: import("@angular/core").OutputEmitterRef<unknown>;
  readonly onFocusBehavior: BehaviorSubject<void>;
  readonly renderInput: import("@angular/core").WritableSignal<InputBase<null> | null>;
  editMode: import("@angular/core").WritableSignal<boolean>;
  onDocumentClick(targetElement: HTMLElement): void;
  private _elementRef;
  constructor();
  ngOnInit(): void;
  ngOnChanges(changes: SimpleChanges): void;
  toggleEditMode(): void;
  validation(): void;
  private _setInput;
  static ɵfac: i0.ɵɵFactoryDeclaration<EditFieldComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<EditFieldComponent, "ta-edit-field", never, {
    "getInput": {
      "alias": "getInput";
      "required": true;
      "isSignal": true;
    };
    "changeEditMode$": {
      "alias": "changeEditMode$";
      "required": false;
      "isSignal": true;
    };
    "isLoading": {
      "alias": "isLoading";
      "required": false;
      "isSignal": true;
    };
    "withBorder": {
      "alias": "withBorder";
      "required": false;
      "isSignal": true;
    };
    "disabled": {
      "alias": "disabled";
      "required": false;
      "isSignal": true;
    };
  }, {
    "newValue": "newValue";
  }, never, ["*"], true, never>;
}