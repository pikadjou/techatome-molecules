/**
 * Generated bundle index. Do not edit.
 */
import { InputBase, InputCheckBox, InputChoices, InputChoicesOption, InputComponent, InputCulture, InputDatePicker, InputDropdown, InputImages, InputLabel, InputLogo, InputNumber, InputPhone, InputRadio, InputRangeSlider, InputRating, InputSchema, InputSlider, InputSwitch, InputTextBox, InputTextarea, InputTimePicker, InputUpload, InputWysiswyg, RangeSliderValue } from "@ta/form-model";
import * as i0 from "@angular/core";
import { AfterViewInit, ElementRef, OnDestroy, OnInit, Provider } from "@angular/core";
import { FormControl, FormGroup, ValidatorFn, Validators } from "@angular/forms";
import { ErrorStateMatcher } from "@angular/material/core";
import { BehaviorSubject, Observable, Subject } from "rxjs";
import { FileData, FileStructure, ModalState, TaBaseComponent, TaBaseModal } from "@ta/utils";
import { MatDatepicker, MatDatepickerInputEvent } from "@angular/material/datepicker";
import { TaOverlayPanelComponent } from "@ta/ui";
import { TaSizes } from "@ta/styles";
import { DocumentDto } from "@ta/services";
import { EditorInputSavedData } from "@ta/wysiswyg";
import { TaLazyTranslationService } from "@ta/translation";
export declare abstract class TaAbstractInputComponent<C extends InputBase<any>, V = unknown> extends TaBaseComponent implements OnInit, AfterViewInit, OnDestroy {
  input: import("@angular/core").InputSignal<C>;
  matcher: import("@angular/core").InputSignal<ErrorStateMatcher>;
  standalone: import("@angular/core").InputSignal<boolean>;
  /** Prend le focus dès que le champ est affiché (recherche d'une liste qui s'ouvre). */
  autoFocus: import("@angular/core").InputSignal<boolean>;
  private readonly _autoFocus$;
  onFocus: import("@angular/core").InputSignal<Observable<void> | undefined>;
  valueChanged: import("@angular/core").OutputEmitterRef<V>;
  focusedElement: import("@angular/core").Signal<ElementRef<any> | undefined>;
  readonly validators: typeof Validators;
  constructor();
  ngOnInit(): void;
  ngAfterViewInit(): void;
  ngOnDestroy(): void;
  onChange(value: V): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<TaAbstractInputComponent<any, any>, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TaAbstractInputComponent<any, any>, "ng-component", never, {
    "input": {
      "alias": "input";
      "required": true;
      "isSignal": true;
    };
    "matcher": {
      "alias": "matcher";
      "required": false;
      "isSignal": true;
    };
    "standalone": {
      "alias": "standalone";
      "required": false;
      "isSignal": true;
    };
    "autoFocus": {
      "alias": "autoFocus";
      "required": false;
      "isSignal": true;
    };
    "onFocus": {
      "alias": "onFocus";
      "required": false;
      "isSignal": true;
    };
  }, {
    "valueChanged": "valueChanged";
  }, never, never, true, never>;
}
export declare class CheckboxComponent extends TaAbstractInputComponent<InputCheckBox, boolean> {
  constructor();
  static ɵfac: i0.ɵɵFactoryDeclaration<CheckboxComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CheckboxComponent, "ta-input-checkbox", never, {}, {}, never, never, true, never>;
}
export declare class ColorPickerComponent extends TaAbstractInputComponent<InputTextBox> {
  constructor();
  onChangeValue(value: string): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<ColorPickerComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ColorPickerComponent, "ta-input-color-picker", never, {}, {}, never, never, true, never>;
}
export declare class DatePickerComponent extends TaAbstractInputComponent<InputDatePicker> {
  picker: import("@angular/core").Signal<MatDatepicker<any>>;
  readonly range: FormGroup<{
    start: FormControl<Date | null>;
    end: FormControl<Date | null>;
  }>;
  constructor();
  onDateSelect(event: MatDatepickerInputEvent<Date>): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<DatePickerComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DatePickerComponent, "ta-input-date-picker", never, {}, {}, never, never, true, never>;
}
export declare class DropdownComponent extends TaAbstractInputComponent<InputDropdown<any>, any> {
  space: import("@angular/core").InputSignal<boolean>;
  overlayPanelRef: import("@angular/core").Signal<TaOverlayPanelComponent>;
  readonly optionsList: import("@angular/core").WritableSignal<{
    id: string;
    name: string;
    disabled?: boolean;
  }[]>;
  readonly filteredOptions: import("@angular/core").WritableSignal<{
    id: string;
    name: string;
    disabled?: boolean;
  }[]>;
  constructor();
  ngOnInit(): void;
  private _cap;
  getOptionName(id: any): string;
  onMenuSelect(selectedId: any): void;
  onOverlayClosed(): void;
  isSelected(id: any): boolean;
  selectOption(id: any, event: MouseEvent): void;
  onSearchChange(event: Event): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<DropdownComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DropdownComponent, "ta-input-dropdown", never, {
    "space": {
      "alias": "space";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
export declare class LabelComponent extends TaAbstractInputComponent<InputLabel> {
  constructor();
  static ɵfac: i0.ɵɵFactoryDeclaration<LabelComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LabelComponent, "ta-input-label", never, {}, {}, never, never, true, never>;
}
export declare class RadioComponent extends TaAbstractInputComponent<InputRadio<any>> {
  constructor();
  iconSize(option: {
    name?: string;
  }): TaSizes;
  hasLabel(option: {
    name?: string;
  }): boolean;
  onOptionClicked(optionId: any): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<RadioComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RadioComponent, "ta-input-radio", never, {}, {}, never, never, true, never>;
}
export declare class RatingComponent extends TaAbstractInputComponent<InputRating, number> implements OnInit {
  constructor();
  ngOnInit(): void;
  onRatingChange(value: number): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<RatingComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RatingComponent, "ta-input-rating", never, {}, {}, never, never, true, never>;
}
export declare class SliderComponent extends TaAbstractInputComponent<InputSlider> {
  constructor();
  static ɵfac: i0.ɵɵFactoryDeclaration<SliderComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SliderComponent, "ta-input-slider", never, {}, {}, never, never, true, never>;
}
export declare class RangeSliderComponent extends TaAbstractInputComponent<InputRangeSlider, RangeSliderValue> {
  readonly low: import("@angular/core").Signal<number>;
  readonly high: import("@angular/core").Signal<number>;
  readonly lowPercent: import("@angular/core").Signal<number>;
  readonly highPercent: import("@angular/core").Signal<number>;
  readonly lowLabel: import("@angular/core").Signal<string>;
  readonly highLabel: import("@angular/core").Signal<string>;
  private readonly _first;
  private readonly _second;
  readonly first: import("@angular/core").Signal<number>;
  readonly second: import("@angular/core").Signal<number>;
  onFirst(value: number): void;
  onSecond(value: number): void;
  private _move;
  private _isInSync;
  private _percent;
  static ɵfac: i0.ɵɵFactoryDeclaration<RangeSliderComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RangeSliderComponent, "ta-input-range-slider", never, {}, {}, never, never, true, never>;
}
export declare class SwitchComponent extends TaAbstractInputComponent<InputSwitch> {
  constructor();
  static ɵfac: i0.ɵɵFactoryDeclaration<SwitchComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SwitchComponent, "ta-input-switch", never, {}, {}, never, never, true, never>;
}
export declare class TextareaComponent extends TaAbstractInputComponent<InputTextarea> {
  constructor();
  static ɵfac: i0.ɵɵFactoryDeclaration<TextareaComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TextareaComponent, "ta-input-textarea", never, {}, {}, never, never, true, never>;
}
export declare class TextBoxComponent extends TaAbstractInputComponent<InputTextBox, string> implements OnInit {
  space: import("@angular/core").InputSignal<boolean>;
  readonly hide: import("@angular/core").WritableSignal<boolean>;
  readonly isPassword: import("@angular/core").Signal<boolean>;
  constructor();
  ngOnInit(): void;
  iconClicked(): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<TextBoxComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TextBoxComponent, "ta-input-textbox", never, {
    "space": {
      "alias": "space";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
/** Convertit une heure « HH:mm » en date du jour (le sélecteur Material ne manipule que des dates). */
export declare const timeToDate: (time: string | null | undefined) => Date | null;
/** Convertit une date en heure « HH:mm », le format porté par le formulaire. */
export declare const dateToTime: (date: Date | null | undefined) => string | null;
export declare class TimePickerComponent extends TaAbstractInputComponent<InputTimePicker> implements OnInit {
  /** Contrôle interne en `Date` ; le contrôle du formulaire reste une chaîne « HH:mm ». */
  readonly timeControl: FormControl<Date | null>;
  constructor();
  ngOnInit(): void;
  onBlur(): void;
  private _syncFromForm;
  private _syncDisabled;
  static ɵfac: i0.ɵɵFactoryDeclaration<TimePickerComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TimePickerComponent, "ta-input-time-picker", never, {}, {}, never, never, true, never>;
}
export declare class ToggleComponent extends TaAbstractInputComponent<InputCheckBox, boolean> {
  /** Nom de l'état courant, si `onLabel` / `offLabel` sont définis. */
  stateLabel(): string | null;
  constructor();
  static ɵfac: i0.ɵɵFactoryDeclaration<ToggleComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ToggleComponent, "ta-input-toggle", never, {}, {}, never, never, true, never>;
}
export declare class InputImagesComponent extends TaAbstractInputComponent<InputImages> implements OnInit {
  readonly showTakePhoto: import("@angular/core").WritableSignal<boolean>;
  private _documentsService;
  constructor();
  ngOnInit(): Promise<void>;
  openGallery(): Promise<void>;
  takePhoto(): Promise<void>;
  onFileDeleted(fileData: DocumentDto): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<InputImagesComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<InputImagesComponent, "ta-input-images", never, {}, {}, never, never, true, never>;
}
export declare class InputImageComponent extends TaAbstractInputComponent<InputImages> {
  private readonly _value;
  readonly selection: import("@angular/core").Signal<string[] | undefined>;
  readonly userInfo: import("@angular/core").Signal<{
    picture: string;
    firstname: string;
    lastname: string;
  } | undefined>;
  readonly isLimitReached: import("@angular/core").Signal<boolean>;
  static ɵfac: i0.ɵɵFactoryDeclaration<InputImageComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<InputImageComponent, "ta-input-image", never, {}, {}, never, never, true, never>;
}
export declare class InputLogoComponent extends TaAbstractInputComponent<InputLogo> implements OnInit {
  readonly showTakePhoto: import("@angular/core").WritableSignal<boolean>;
  private _documentsService;
  constructor();
  ngOnInit(): Promise<void>;
  openCamera(): Promise<void>;
  openGallery(): Promise<void>;
  removeLogo(): void;
  private _uploadLogo;
  static ɵfac: i0.ɵɵFactoryDeclaration<InputLogoComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<InputLogoComponent, "ta-input-logo", never, {}, {}, never, never, true, never>;
}
export declare class InputSchemaComponent extends TaAbstractInputComponent<InputSchema> {
  schemaModal: ModalState<null, {
    file: FileStructure;
  }>;
  private readonly _value;
  readonly pics: import("@angular/core").Signal<FileData<any>[] | null>;
  readonly isCircularButton: import("@angular/core").Signal<boolean>;
  constructor();
  openDialog(): void;
  onSavedFile(data: {
    file: FileStructure;
  }): Promise<void>;
  static ɵfac: i0.ɵɵFactoryDeclaration<InputSchemaComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<InputSchemaComponent, "ta-input-schema", never, {}, {}, never, never, true, never>;
}
export declare class SearchFieldComponent extends TaAbstractInputComponent<InputTextBox | InputNumber> implements OnInit, OnDestroy {
  isOpen: import("@angular/core").InputSignal<boolean>;
  placeholder: import("@angular/core").InputSignal<string>;
  space: import("@angular/core").InputSignal<boolean>;
  type: import("@angular/core").InputSignal<TaSizes>;
  valueCompleted: import("@angular/core").OutputEmitterRef<string | number>;
  readonly isDeployed: import("@angular/core").WritableSignal<boolean>;
  readonly focusTextBox: import("@angular/core").WritableSignal<boolean>;
  constructor();
  ngOnInit(): void;
  ngOnDestroy(): void;
  iconClicked(): void;
  focus(): void;
  focusOut(): void;
  keyPress: (event: KeyboardEvent) => void;
  static ɵfac: i0.ɵɵFactoryDeclaration<SearchFieldComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SearchFieldComponent, "ta-search-field", never, {
    "isOpen": {
      "alias": "isOpen";
      "required": false;
      "isSignal": true;
    };
    "placeholder": {
      "alias": "placeholder";
      "required": false;
      "isSignal": true;
    };
    "space": {
      "alias": "space";
      "required": false;
      "isSignal": true;
    };
    "type": {
      "alias": "type";
      "required": false;
      "isSignal": true;
    };
  }, {
    "valueCompleted": "valueCompleted";
  }, never, never, true, never>;
}
export declare class InputChoicesComponent extends TaAbstractInputComponent<InputChoices> {
  overlayPanelRef: import("@angular/core").Signal<TaOverlayPanelComponent>;
  inputSearch: InputTextBox<string>;
  inputNullable: InputCheckBox;
  readonly filteredOptions$: import("@angular/core").WritableSignal<Observable<{
    id: string;
    name: string;
    disabled?: boolean;
    data: any;
  }[]> | null>;
  bOptions$: BehaviorSubject<InputChoicesOption[]>;
  readonly searchFocus: Subject<void>;
  constructor();
  ngOnInit(): void;
  ngAfterViewInit(): void;
  getName$(id: string): Observable<string>;
  refresh: () => void;
  /** La recherche ne survit pas à la fermeture : à la réouverture, la liste repart entière. */
  onOverlayClosed(): void;
  selectNullable(select: boolean): void;
  select: (option: {
    id: string;
  }) => void;
  isSelected: (option: {
    id: string;
  }) => boolean;
  clear(): void;
  close(): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<InputChoicesComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<InputChoicesComponent, "ta-input-choices", never, {}, {}, never, never, true, never>;
}
export declare class WysiswygComponent extends TaAbstractInputComponent<InputWysiswyg> {
  set(value: EditorInputSavedData): void;
  clear(): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<WysiswygComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<WysiswygComponent, "ta-input-wysiswyg", never, {}, {}, never, never, true, never>;
}
export declare class InputPhoneComponent extends TaAbstractInputComponent<InputPhone> {
  phoneInput: import("@angular/core").Signal<ElementRef<HTMLInputElement>>;
  readonly isReady: import("@angular/core").WritableSignal<boolean>;
  private _iti?;
  private _stylesheetReady$?;
  private _syncingFromControl;
  private _validator?;
  ngOnInit(): void;
  ngAfterViewInit(): void;
  private _initPhoneInput;
  ngOnDestroy(): void;
  onBlur(): void;
  onCountryChange(): void;
  private _dispatch;
  private _writeFromControl;
  static ɵfac: i0.ɵɵFactoryDeclaration<InputPhoneComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<InputPhoneComponent, "ta-input-phone", never, {}, {}, never, never, true, never>;
}
type InProgressFile = {
  name: string;
  progress: number;
  completed: DocumentDto | null;
};
export declare class UploadComponent extends TaAbstractInputComponent<InputUpload> implements OnInit {
  uploadStatusChanged: import("@angular/core").OutputEmitterRef<boolean>;
  fileDropEl: import("@angular/core").Signal<ElementRef<HTMLElement> | undefined>;
  private readonly _documentsService;
  private _invervalId;
  readonly inProgressFiles: import("@angular/core").WritableSignal<InProgressFile[]>;
  constructor();
  ngOnInit(): void;
  ngOnDestroy(): void;
  onFileDropped($event: any): void;
  fileBrowseHandler(files: any): void;
  openDocument(doc: DocumentDto): void;
  isValidDocumentList(): boolean;
  validation(): void;
  deleteInProgressFile(name: string): void;
  deleteFile(id: string): void;
  prepareFilesList(files: File[]): void;
  uploadFile(): Promise<void>;
  private _refreshUploadStatus;
  private _localToFile;
  static ɵfac: i0.ɵɵFactoryDeclaration<UploadComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<UploadComponent, "ta-input-upload", never, {}, {
    "uploadStatusChanged": "uploadStatusChanged";
  }, never, never, true, never>;
}
export declare class CultureComponent extends TaAbstractInputComponent<InputCulture> {
  constructor();
  static ɵfac: i0.ɵɵFactoryDeclaration<CultureComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CultureComponent, "ta-input-culture", never, {}, {}, never, never, true, never>;
}
export declare class ComponentSelectorModal extends TaBaseModal<InputComponent, string> {
  readonly selectedValue$: Subject<string>;
  constructor();
  select(value: string): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<ComponentSelectorModal, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ComponentSelectorModal, "ta-component-selector-modal", never, {}, {}, never, never, true, never>;
}
export declare class ComponentInputComponent extends TaAbstractInputComponent<InputComponent> {
  selectorModal: ModalState<InputComponent, string>;
  open(): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<ComponentInputComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ComponentInputComponent, "ta-input-component", never, {}, {}, never, never, true, never>;
}
export declare class FormLabelComponent {
  input: import("@angular/core").InputSignal<{
    label: string;
    validators: ValidatorFn[];
  }>;
  withMarginBottom: import("@angular/core").InputSignal<boolean>;
  /**
   * `field` intitule un champ de saisie ; `choice` enonce l'option d'une case,
   * d'un radio ou d'un interrupteur — c'est alors du texte courant, pas un
   * intitule, et il se lit a la taille du corps de texte.
   */
  variant: import("@angular/core").InputSignal<"field" | "choice">;
  readonly validators: typeof Validators;
  static ɵfac: i0.ɵɵFactoryDeclaration<FormLabelComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FormLabelComponent, "ta-form-label", never, {
    "input": {
      "alias": "input";
      "required": true;
      "isSignal": true;
    };
    "withMarginBottom": {
      "alias": "withMarginBottom";
      "required": false;
      "isSignal": true;
    };
    "variant": {
      "alias": "variant";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
export interface TaFormProviderOptions {
  /** Clé Google Maps (Places) utilisée par l'autocomplétion d'adresse. */
  googleMapsApiKey: string;
}
export declare const provideForm: (options: TaFormProviderOptions) => Provider;
export declare class TaTranslationInput extends TaLazyTranslationService {
  constructor();
  static ɵfac: i0.ɵɵFactoryDeclaration<TaTranslationInput, never>;
  static ɵprov: i0.ɵɵInjectableDeclaration<any>;
}
export {};