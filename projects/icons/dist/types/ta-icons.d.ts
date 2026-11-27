/**
 * Generated bundle index. Do not edit.
 */
import { TaSizes } from "@ta/styles";
import * as i0 from "@angular/core";
export declare class FlagIconComponent {
  code: import("@angular/core").InputSignal<string>;
  size: import("@angular/core").InputSignal<TaSizes>;
  private readonly _sanitizer;
  svgContent: import("@angular/core").Signal<import("@angular/platform-browser").SafeHtml | null>;
  getWidth(): string;
  static ɵfac: i0.ɵɵFactoryDeclaration<FlagIconComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FlagIconComponent, "ta-flag-icon", never, {
    "code": {
      "alias": "code";
      "required": true;
      "isSignal": true;
    };
    "size": {
      "alias": "size";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
export declare class TaIconsService {
  constructor();
  getIcon(icon: TaIconType): string;
  static ɵfac: i0.ɵɵFactoryDeclaration<TaIconsService, never>;
  static ɵprov: i0.ɵɵInjectableDeclaration<any>;
}
export declare enum TaIconType {
  Unknown = 0,
  Add = 1,
  Advisor = 2,
  AppStore = 3,
  Back = 4,
  BoxChecked = 5,
  BoxOut = 6,
  BoxReturn = 7,
  Building = 8,
  Cancel = 9,
  CancelLight = 10,
  Checked = 11,
  CheckLight = 12,
  Checklist = 13,
  Close = 14,
  Comment = 15,
  Company = 16,
  Contacts = 17,
  Csv = 18,
  Dashboard = 19,
  Deal = 20,
  Delete = 21,
  DeleteLight = 22,
  Devices = 23,
  Doc = 24,
  Download = 25,
  Edit = 26,
  EditBook = 27,
  Email = 28,
  ErrorLogo = 29,
  Excel = 30,
  ExclamationMark = 31,
  FileEmpty = 32,
  Filter = 33,
  Folder = 34,
  Gallery = 35,
  Gmail = 36,
  GoodJob = 37,
  Image = 38,
  Incident = 39,
  Info = 40,
  Loader = 41,
  Maintenance = 42,
  Map = 43,
  Men = 44,
  Menu = 45,
  NoAccess = 46,
  NoResult = 47,
  NotFound = 48,
  Offer = 49,
  Pdf = 50,
  Pencil = 51,
  Phone = 52,
  Plan = 53,
  Play = 54,
  PlayStore = 55,
  Ppt = 56,
  Profile = 57,
  RightArrow = 58,
  RightArrowBlack = 59,
  Rocket = 60,
  Save = 61,
  Search = 62,
  Send = 63,
  SendPlane = 64,
  Smartphone = 65,
  Snooze = 66,
  Speak = 67,
  Star = 68,
  Stop = 69,
  Target = 70,
  Task = 71,
  TeamsSupport = 72,
  TechnicalSupport = 73,
  ThumbDown = 74,
  ThumbUp = 75,
  ToDo = 76,
  Undo = 77,
  UnknownFile = 78,
  Van = 79,
  Visit = 80,
  Waiting = 81,
  Warning = 82,
  Women = 83,
  WorkInProgress = 84,
  Xls = 85
}
/**
 * @deprecated
 */
export declare class LocalIconComponent {
  /**
   * Icon to display
   */
  type: import("@angular/core").InputSignal<string | TaIconType | null>;
  /**
   * Size of the icon
   */
  size: import("@angular/core").InputSignal<TaSizes>;
  /**
   * If set to true, icon will have a rotation animation
   */
  rotation: import("@angular/core").InputSignal<boolean>;
  private readonly _iconService;
  private readonly _sanitizer;
  getSvgIcon(): import("@angular/platform-browser").SafeHtml;
  getSize(): string;
  static ɵfac: i0.ɵɵFactoryDeclaration<LocalIconComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LocalIconComponent, "ta-local-icon", never, {
    "type": {
      "alias": "type";
      "required": true;
      "isSignal": true;
    };
    "size": {
      "alias": "size";
      "required": false;
      "isSignal": true;
    };
    "rotation": {
      "alias": "rotation";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
/**
 * @deprecated
 */
export declare class MaterialIconComponent {
  /**
   * If set to true, define an outline style to the icon
   */
  outline: import("@angular/core").InputSignal<boolean>;
  /**
   * If set to true, define a sharp style to the icon
   */
  sharp: import("@angular/core").InputSignal<boolean>;
  /**
   * If set to true, define a rounded style to the icon
   */
  round: import("@angular/core").InputSignal<boolean>;
  /**
   * If set to true, define a dual tone style to the icon
   */
  dualTone: import("@angular/core").InputSignal<boolean>;
  /**
   * If set to true, define a size for the icon
   */
  type: import("@angular/core").InputSignal<"" | TaSizes>;
  getDisplayStyle(): string;
  getTypeStyle(): string;
  static ɵfac: i0.ɵɵFactoryDeclaration<MaterialIconComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MaterialIconComponent, "ta-material-icon", never, {
    "outline": {
      "alias": "outline";
      "required": false;
      "isSignal": true;
    };
    "sharp": {
      "alias": "sharp";
      "required": false;
      "isSignal": true;
    };
    "round": {
      "alias": "round";
      "required": false;
      "isSignal": true;
    };
    "dualTone": {
      "alias": "dualTone";
      "required": false;
      "isSignal": true;
    };
    "type": {
      "alias": "type";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, ["*"], true, never>;
}
export declare class FontIconComponent {
  name: import("@angular/core").InputSignal<string>;
  type: import("@angular/core").InputSignal<TaSizes>;
  static ɵfac: i0.ɵɵFactoryDeclaration<FontIconComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FontIconComponent, "ta-font-icon", never, {
    "name": {
      "alias": "name";
      "required": true;
      "isSignal": true;
    };
    "type": {
      "alias": "type";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
export declare const isFontIcon: (icon: string | TaIconType) => boolean;
export declare const getFontIcon: (icon: string | TaIconType) => string;
export declare const isLocalIcon: (icon: string | TaIconType) => boolean;