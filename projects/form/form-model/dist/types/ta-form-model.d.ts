/**
 * Generated bundle index. Do not edit.
 */
import { AbstractControl, FormGroup, ValidatorFn } from "@angular/forms";
import { Observable, Subject } from "rxjs";
import { ENotificationCode } from "@ta/notification";
import { AddressLocality, Culture, FileData, FileStructure, SubscriberHandler } from "@ta/utils";
import { TemplateRef } from "@angular/core";
import { DocumentDto, Picture } from "@ta/services";
import { TaIconType } from "@ta/icons";
import { EditorToolType, WysiswgBlockData } from "@ta/wysiswyg";
export declare function bceValidator(): ValidatorFn;
/**
 * Validator that delegates phone number validation to an intl-tel-input instance.
 *
 * - Empty control values are considered valid (use Validators.required to enforce presence).
 * - Returns `null` when the instance is not yet available or its utils script is still loading
 *   (`isValidNumber()` returns `null`), so validation is deferred until the lib is ready.
 * - Returns `{ validatePhoneNumber: true }` when the instance reports the number as invalid.
 */
export declare function phoneValidator(getInstance: () => {
  isValidNumber: () => boolean | null | undefined;
} | undefined): ValidatorFn;
export declare function slugValidator(): ValidatorFn;
export interface IInputLabel extends IInputBase<null> {
  icon?: string;
  level?: 1 | 2 | 3 | 4 | 5 | 6;
  required?: boolean;
}
export declare class InputLabel extends InputBase<null> implements IInputLabel {
  icon?: string;
  level?: 1 | 2 | 3 | 4 | 5 | 6;
  required?: boolean;
  constructor(options?: IInputLabel);
  createFormControl(group?: FormGroup): void;
}
export interface IInputsError {
  status: ENotificationCode;
  message: string;
}
export interface IInputBase<T> {
  value$?: Observable<T>;
  value?: T | null;
  key?: string;
  label?: string;
  type?: string;
  message?: string;
  controlType?: string;
  validators?: ValidatorFn[];
  class?: string;
  children?: (InputBase<any> | InputLabel)[];
  disabled?: boolean;
  readonly?: boolean;
  visible$?: Observable<boolean>;
  bindStatusToVisible?: boolean;
}
export declare class InputBase<T> implements IInputBase<T> {
  key: string;
  label: string;
  type: string;
  message: string;
  controlType: string;
  formControl?: AbstractControl;
  class: string;
  children: (InputBase<any> | InputLabel)[];
  disabled: boolean;
  readonly: boolean;
  visible$: Observable<boolean>;
  changeValue$: Subject<T | null>;
  protected _value: import("@angular/core").WritableSignal<T | null>;
  private _isVisible;
  private _validators;
  protected _subscriberHandler: SubscriberHandler;
  get value(): T | null;
  set value(value: T | null);
  /**
   * Validateurs du champ. Portés par un signal : les remplacer après coup redemande le rendu
   * des gabarits qui les lisent (marque d'obligation du libellé). Le contrôle déjà créé, lui,
   * ne suit pas tout seul : passer par `setValidators()` pour l'aligner.
   */
  get validators(): ValidatorFn[];
  set validators(validators: ValidatorFn[]);
  constructor(options?: IInputBase<any>);
  createFormControl(group?: FormGroup): void;
  /**
   * Valeur venue de la vue : le contrôle la porte déjà, on ne la lui renvoie pas.
   * Passer par le setter réécrivait le champ pendant la frappe (curseur replacé,
   * saisie intermédiaire comme « 1. » écrasée).
   */
  protected syncFromControl(value: T | null): void;
  /**
   * Remplace les validateurs du champ, contrôle compris, puis signale le nouveau statut —
   * sans rejouer `valueChanges` : la valeur n'a pas bougé, seuls les affichages d'erreur
   * et de marque d'obligation doivent suivre.
   */
  setValidators(validators: ValidatorFn[]): void;
  launchChangeValue(): void;
  disable(): void;
  setReadonly(value: boolean): void;
  enable(): void;
  destroy(): void;
}
interface IInputTemplateDynamic {
  type: FactoryInputType;
  options: IInputChildrenDynamic;
}
export interface IInputChildrenDynamic extends IInputBase<any> {
  templateChildren?: () => InputBase<any>[];
}
export interface IInputDynamic extends IInputBase<any> {
  inputsGroup?: {
    [key: string]: InputBase<any>[];
  };
  template?: IInputTemplateDynamic[];
}
export declare class InputDynamic extends InputBase<{
  [index: string]: any;
}> {
  listChanged$: Subject<void>;
  inputsGroup: {
    [key: string]: InputBase<any>[];
  };
  template: IInputTemplateDynamic[];
  firstRender: boolean;
  composedKeyForGroup: boolean;
  formControl?: FormGroup;
  constructor(options?: IInputDynamic);
  add(key?: string): void;
  remove(id: string): void;
  createFormControl(group: FormGroup): void;
  private _addControl;
  private _inputKey;
}
export type FactoryInputType = "InputCheckBox" | "InputRadio" | "InputColorPicker" | "InputDropdown" | "InputImages" | "InputLabel" | "InputLogo" | "InputNumber" | "InputPanel" | "InputSchema" | "InputTextarea" | "InputTextBox" | "InputWysiswyg" | "InputUpload";
export declare class InputFactory {
  static getInput(key: FactoryInputType, options: IInputChildrenDynamic): InputBase<any>;
}
export interface IInputCheckBox extends IInputBase<boolean> {
  toggle?: boolean;
  /** Clés de traduction des deux états d'un interrupteur. */
  onLabel?: string;
  offLabel?: string;
}
export declare class InputCheckBox extends InputBase<boolean> {
  controlType: string;
  onLabel?: string;
  offLabel?: string;
  constructor(options?: IInputCheckBox);
}
export interface IInputDropdown<T> extends IInputBase<T> {
  options$?: Observable<{
    id: string;
    name: string;
  }[]>;
  multiple?: boolean;
  showNothingOption?: boolean;
  withSearch?: boolean;
  /** Nombre maximum d'options affichées (le filtre de recherche reste sur la liste complète). */
  maxResults?: number;
  width?: string;
  valueChanged?: (data?: string) => void;
}
export declare class InputDropdown<T = string | string[]> extends InputBase<T> {
  controlType: string;
  options$: Observable<{
    id: string;
    name: string;
    disabled?: boolean;
  }[]>;
  multiple: boolean;
  showNothingOption: boolean;
  withSearch: boolean;
  maxResults?: number;
  width?: string;
  constructor(options?: IInputDropdown<T>);
}
export type InputChoicesOption = {
  id: string;
  name: string;
  disabled?: boolean;
  data: any;
};
export interface IInputChoicesListTemplate<T> {
  data: {
    items: {
      id: string;
      name: string;
      disabled?: boolean;
      data: T;
    }[];
    isselected: (option: {
      id: string;
    }) => boolean;
    select: (option: {
      id: string;
    }) => void;
    search: string | null;
    refresh: () => void;
    values: string[];
  };
}
export interface IInputChoices extends IInputDropdown<string[]> {
  onlyTemplate?: boolean;
  options$?: Observable<InputChoicesOption[]>;
  advancedSearch$?: (search?: string) => Observable<InputChoicesOption[]>;
  choiceTemplate?: {
    one?: TemplateRef<any>;
    list?: TemplateRef<any>;
  };
  showNullableFields?: boolean;
  focusSearch?: boolean;
}
export declare class InputChoices extends InputDropdown<string[]> {
  controlType: string;
  options$: Observable<InputChoicesOption[]>;
  onlyTemplate?: boolean;
  advancedSearch$: ((search?: string) => Observable<InputChoicesOption[]>) | null;
  choiceTemplate?: {
    one?: TemplateRef<any>;
    list?: TemplateRef<any>;
  };
  showNullableFields: boolean;
  focusSearch: boolean;
  constructor(options?: IInputChoices);
}
export interface IInputTextBox<T> extends IInputBase<T> {
  type?: string;
  icon?: string;
  iconClicked?: () => void;
  step?: string;
}
export declare class InputTextBox<T = string> extends InputBase<T> {
  controlType: string;
  icon?: string | null;
  iconClicked?: () => void;
  step?: string;
  constructor(options?: IInputTextBox<T>);
}
export declare class InputColorPicker extends InputTextBox {
  constructor(options?: IInputTextBox<string>);
}
export interface IInputNumber extends IInputTextBox<number> {
  decimals?: number;
}
export declare class InputNumber extends InputTextBox<number> {
  decimals: number;
  get value(): number;
  set value(value: number);
  /** Le contrôle reçoit un nombre, sans réécrire le champ en cours de frappe. */
  protected syncFromControl(value: number | null): void;
  constructor(options?: IInputNumber);
}
export declare class InputCurrency extends InputNumber {
  constructor(options?: IInputNumber);
}
export interface IInputDatePicker extends IInputBase<string | Partial<{
  start: Date | null;
  end: Date | null;
}>> {
  minDate?: Date | "today";
  maxDate?: Date | "today";
  rangeEnabled?: boolean;
}
export declare class InputDatePicker extends InputBase<Date | Partial<{
  start: Date | null;
  end: Date | null;
}>> {
  minDate: Date | null;
  maxDate: Date | null;
  rangeEnabled: boolean;
  constructor(options?: IInputDatePicker);
  parseDate(date?: Date | "today"): Date | null;
}
export declare class InputEmail extends InputTextBox {
  constructor(options?: IInputTextBox<string>);
}
export interface IInputImages extends IInputBase<DocumentDto[]> {
  files$?: Observable<FileData[]>;
  update?: (data: FileStructure[]) => Promise<Picture[]>;
  onFileDeleted?: (FileData: FileData) => void;
  removeFile$?: Observable<FileData>;
  limit?: number | null;
}
export declare class InputImages extends InputBase<DocumentDto[]> {
  files$: Observable<FileData[]> | null;
  update: ((data: FileStructure[]) => Promise<Picture[]>) | null;
  fileDeleted?: (FileData: FileData) => void;
  removeFile$: Observable<FileData> | null;
  limit: number | null;
  constructor(options?: IInputImages);
}
export interface IInputLogo extends IInputBase<DocumentDto> {
  availableFile$?: Observable<FileData>;
  update?: (data: FileStructure) => Promise<Picture>;
  onFileDeleted?: (FileData: FileData) => void;
  removeFile$?: Observable<FileData>;
}
export declare class InputLogo extends InputBase<DocumentDto> {
  availableFile$: Observable<FileData> | null;
  update: ((data: FileStructure) => Promise<Picture>) | null;
  fileDeleted?: (FileData: FileData) => void;
  removeFile$: Observable<FileData> | null;
  constructor(options?: IInputLogo);
}
type classAvailable = "with-separator" | "no-title-space" | "highlight-title" | string;
export interface IInputPanel extends IInputBase<null> {
  children?: (InputBase<any> | InputLabel)[];
  containerClass?: classAvailable[];
  contentClass?: string;
  icon?: string;
  required?: boolean;
  level?: 1 | 2 | 3 | 4 | 5 | 6;
}
export declare class InputPanel extends InputBase<any> {
  containerClass: classAvailable[];
  contentClass: string;
  icon?: string;
  required?: boolean;
  level: 1 | 2 | 3 | 4 | 5 | 6;
  constructor(options: IInputPanel);
}
export declare class InputPassword extends InputTextBox {
  constructor(options?: IInputTextBox<string>);
}
export declare class InputPhone extends InputBase<string> {
  controlType: string;
  preferredCountries: string[];
  constructor(options?: IInputTextBox<string>);
}
export interface IInputRadio<T> extends IInputBase<T> {
  options?: Observable<{
    id: T;
    name?: string;
    icon?: TaIconType;
  }[]>;
}
export declare class InputRadio<T> extends InputBase<T> {
  controlType: string;
  options: Observable<{
    id: T;
    name?: string;
    icon?: TaIconType;
  }[]>;
  constructor(options?: IInputRadio<T>);
}
export interface IInputRating<T> extends IInputBase<T> {
  max?: number;
  size?: number;
  allowHalf?: boolean;
  readonly?: boolean;
}
export declare class InputRating<T = number> extends InputBase<T> {
  controlType: string;
  max: number;
  size: number;
  allowHalf: boolean;
  constructor(options?: IInputRating<T>);
}
export interface IInputSchema extends IInputBase<string> {
  update?: (data: FileStructure[]) => Promise<Picture[]>;
}
export declare class InputSchema extends InputBase<string> {
  update: ((data: FileStructure[]) => Promise<Picture[]>) | null;
  constructor(options?: IInputSchema);
}
export interface IInputSlider extends IInputBase<number> {
  min?: number;
  max?: number;
}
export declare class InputSlider extends InputBase<number> {
  min: number;
  max: number;
  controlType: string;
  constructor(options?: IInputSlider);
}
export interface RangeSliderValue {
  min: number;
  max: number;
}
export interface IInputRangeSlider extends IInputBase<RangeSliderValue> {
  min?: number;
  max?: number;
  step?: number;
  /** `end` vaut `true` quand le curseur est en butée. */
  format?: (value: number, end: boolean) => string;
}
export declare class InputRangeSlider extends InputBase<RangeSliderValue> {
  min: number;
  max: number;
  step: number;
  format: (value: number, end: boolean) => string;
  controlType: string;
  constructor(options?: IInputRangeSlider);
}
export interface IFormSwitch extends IInputBase<unknown> {
  match?: Observable<{
    type: "textbox" | "checkbox" | "number" | "datePicker";
    prop: unknown;
  } | {
    type: "dropdown";
    prop: IInputDropdown<string>;
  }>;
}
export declare class InputSwitch extends InputBase<unknown> {
  matchtype: import("@angular/core").WritableSignal<string>;
  constructor(options: IFormSwitch);
}
export interface IInputTextarea<T> extends IInputBase<T> {}
export declare class InputTextarea extends InputBase<string> {
  controlType: string;
  constructor(options?: IInputTextarea<string>);
}
export interface IInputTimePicker extends IInputTextBox<string> {}
export declare class InputTimePicker extends InputTextBox {
  constructor(options?: IInputTimePicker);
}
export interface IWysiswyg extends IInputBase<WysiswgBlockData[]> {
  stringValue?: string | null;
  enabledTools?: EditorToolType[];
  placeholder?: string;
}
export declare class InputWysiswyg extends InputBase<WysiswgBlockData[] | null> {
  controlType: string;
  enabledTools: EditorToolType[];
  placeholder: string;
  constructor(options?: IWysiswyg);
}
export declare enum EAddressValues {
  city = "city",
  country = "country",
  floor = "floor",
  latitude = "latitude",
  longitude = "longitude",
  number = "number",
  placeId = "placeId",
  street = "street",
  zipCode = "zipCode"
}
export interface IAddressValue {
  city: string | null;
  country: string | null;
  floor: string | null;
  latitude: number | null;
  longitude: number | null;
  number: string | null;
  placeId: string | null;
  street: string | null;
  zipCode: string | null;
}
/**
 * Adresse dont toutes les parties postales sont renseignées.
 *
 * `floor` reste facultatif — un immeuble n'en a pas toujours — et les repères
 * géographiques ne participent pas à l'acheminement.
 */
export type IPostalAddress = Partial<IAddressValue> & {
  city: string;
  country: string;
  number: string;
  street: string;
  zipCode: string;
};
export interface IInputAddress extends IInputBase<Partial<IAddressValue>> {
  /**
   * Adresse facultative : laissée entièrement vide, elle est valide et ses sous-champs
   * n'affichent pas leur marque d'obligation ; dès qu'une partie est saisie, la rue et la
   * commune redeviennent requises. Le pays, semé par défaut, ne compte pas comme une saisie.
   * Les validateurs posés sur le champ lui-même restent alors actifs (« complète ou vide »).
   * `false` à défaut : la rue et la commune sont toujours exigées.
   */
  optional?: boolean;
  /** Codes pays ISO alpha-2 à mettre en évidence en tête de liste (ex. ['BE', 'FR']). */
  priorityCountries?: string[];
}
export declare class InputAddress extends InputBase<Partial<IAddressValue>> {
  controlType: string;
  optional: boolean;
  priorityCountries: string[];
  constructor(options?: IInputAddress);
  /**
   * Aucune partie de l'adresse n'est saisie ? Le pays ne compte pas — le composant le sème
   * par défaut — ni les repères géographiques, qui n'existent pas sans adresse.
   */
  static isEmpty(address: Partial<IAddressValue> | null | undefined): boolean;
  /**
   * Valeur brute du formulaire → adresse normalisée.
   *
   * Les chaînes sont détourées : une recherche Google ou une saisie manuelle
   * laisse volontiers une espace en tête ou en fin, et chaque consommateur
   * refaisait le travail de son côté. Le reste passe tel quel — coordonnées et
   * `placeId` compris, à charge de l'appelant de ne transmettre que ce que son
   * API accepte.
   */
  static formatAddressForm(data: any): {
    city: any;
    country: any;
    floor: any;
    number: any;
    placeId: any;
    street: any;
    zipCode: any;
  } | null;
  /**
   * L'adresse porte-t-elle de quoi écrire une enveloppe ?
   *
   * `Validators.required` posé sur le champ ne garantit que la présence d'une
   * valeur, pas celle de ses parties : une recherche abandonnée en cours de
   * route rend une adresse partielle, qu'une API postale rejettera. `floor`
   * reste facultatif — un immeuble n'en a pas toujours.
   */
  static isComplete(address: Partial<IAddressValue> | null | undefined): address is IPostalAddress;
  private static _trim;
}
export interface IInputLocality<T> extends IInputBase<T> {
  /**
   * Code pays ISO alpha-2 dont on propose les localités. Chaque émission recharge
   * la liste ; un changement de pays vide le choix courant. `BE` à défaut.
   */
  country$?: Observable<string>;
  /** Plusieurs localités à la fois : la valeur est alors un tableau. */
  multiple?: boolean;
}
/**
 * Code postal + commune choisis dans la liste officielle du pays — jamais saisis
 * librement. C'est la brique « localité » de l'adresse, utilisable seule : une
 * zone de recherche, un périmètre d'intervention.
 *
 * Valeur : `AddressLocality` (ou `AddressLocality[]` si `multiple`), `null` tant
 * que rien n'est choisi.
 */
export declare class InputLocality<T = AddressLocality | AddressLocality[]> extends InputBase<T> {
  controlType: string;
  country$: Observable<string> | null;
  multiple: boolean;
  constructor(options?: IInputLocality<T>);
  /** Identifiant d'une localité dans une liste de choix : le couple code postal + commune. */
  static localityId(locality: Pick<AddressLocality, 'city' | 'zipCode'>): string;
}
export type InputUploadValue = {
  id: string;
  url: string;
  name?: string;
};
export interface IInputUpload extends IInputBase<InputUploadValue[]> {
  confirmButton?: boolean;
}
export declare class InputUpload extends InputBase<InputUploadValue[]> {
  confirmButton: boolean;
  constructor(options: IInputUpload);
  confirmValue(ids: InputUploadValue[]): void;
}
export interface IInputTranslation extends IInputDynamic {
  mainCulture?: Culture;
}
export declare class InputTranslation extends InputDynamic {
  mainCulture: Culture | null;
  constructor(options: IInputTranslation);
  add(culture: string): void;
  createFormControl(group: FormGroup): void;
  private _fill;
}
export interface IInputCulture extends Omit<IInputDropdown<string>, "options"> {}
export declare class InputCulture extends InputDropdown<string> {
  controlType: string;
  constructor(options?: IInputCulture);
}
export type TypeComponentInputToken = {
  selectedValue$: Subject<string>;
};
export interface IInputComponent<T> extends IInputBase<T> {
  icon?: TaIconType;
  template?: TemplateRef<TypeComponentInputToken>;
}
export declare class InputComponent extends InputBase<string> {
  controlType: string;
  icon?: TaIconType | null;
  template?: TemplateRef<TypeComponentInputToken>;
  readonly selectedValue$: Subject<string>;
  constructor(options?: IInputComponent<string>);
}
export {};