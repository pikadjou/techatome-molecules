/**
 * Generated bundle index. Do not edit.
 */
import { TaAbstractComponent, TaBaseComponent } from "@ta/utils";
import * as i0 from "@angular/core";
import { OnInit, TemplateRef } from "@angular/core";
import { ActivatedRouteSnapshot, QueryParamsHandling } from "@angular/router";
import { BehaviorSubject, Observable } from "rxjs";
import { MatMenuTrigger } from "@angular/material/menu";
import { TaIconType } from "@ta/icons";
import { TaSizes } from "@ta/styles";
export declare class MenuBase {
  key: string;
  label: string;
  order: number;
  link: string;
  callback?: (data?: any) => void;
  style: string;
  children: MenuBase[];
  visible$: Observable<boolean>;
  defaultOpen: boolean;
  exact: boolean;
  replaceUrl: boolean;
  queryParamsHandling: QueryParamsHandling;
  disabled: boolean;
  translationData?: any;
  endingIcon?: string;
  iconsColor?: string;
  options?: {
    notificationBadge?: {
      label: number;
      style?: string;
    };
    extraTemplate?: TemplateRef<any>;
  };
  constructor(options?: IMenuBaseOption);
  get isMenuPanel(): boolean;
}
export interface IMenuBaseOption {
  key?: string;
  label?: string;
  order?: number;
  link?: string;
  callback?: (data?: any) => void;
  style?: string;
  children?: MenuBase[];
  visible$?: Observable<boolean>;
  defaultOpen?: boolean;
  exact?: boolean;
  replaceUrl?: boolean;
  queryParamsHandling?: QueryParamsHandling;
  disabled?: boolean;
  translationData?: object;
  endingIcon?: string;
  iconsColor?: string;
  options?: {
    notificationBadge?: {
      label: number;
      style?: string;
    };
    extraTemplate?: TemplateRef<any>;
  };
}
export declare class Menu<T = MenuBase> {
  direction: "horizontal" | "vertical" | "responsive";
  elements: T[];
  constructor(options?: IMenuOption<T>);
}
export interface IMenuOption<T = MenuBase> {
  direction?: "horizontal" | "vertical" | "responsive";
  elements?: T[];
}
export declare class MenuComponent extends TaBaseComponent {
  menu: import("@angular/core").InputSignal<Menu<import("@ta/menu").MenuBase>>;
  container: import("@angular/core").InputSignal<"second" | "overflow" | "main" | "panel">;
  readonly containerCss: import("@angular/core").Signal<string>;
  constructor();
  static ɵfac: i0.ɵɵFactoryDeclaration<MenuComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MenuComponent, "ta-menu", never, {
    "menu": {
      "alias": "menu";
      "required": true;
      "isSignal": true;
    };
    "container": {
      "alias": "container";
      "required": true;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
declare class MenuAction extends MenuBase {
  action: Function;
  constructor(options: IMenuIconOption$1);
}
interface IMenuIconOption$1 extends IMenuBaseOption {
  action: Function;
}
export declare class MenuIcon extends MenuBase {
  icon: string | TaIconType;
  constructor(options: IMenuIconOption);
}
export interface IMenuIconOption extends IMenuBaseOption {
  icon?: string | TaIconType;
}
export declare class MenuPanel extends MenuIcon {
  template: TemplateRef<any>;
  get isMenuPanel(): boolean;
  constructor(options: IMenuPanelOption);
}
export interface IMenuPanelOption extends IMenuIconOption {
  template: TemplateRef<any>;
}
export declare class MenuItemComponent extends TaBaseComponent implements OnInit {
  item: import("@angular/core").InputSignal<MenuBase | MenuIcon | MenuAction | MenuPanel>;
  styleType: import("@angular/core").InputSignal<String>;
  triggerMenu: import("@angular/core").Signal<MatMenuTrigger>;
  readonly typeToken: MenuIcon | MenuAction | MenuBase | MenuPanel;
  isOpen: boolean;
  isMobileModalOpen: import("@angular/core").WritableSignal<boolean>;
  /** Suit la largeur de l'écran : `breakpoints.isLessThanXS` n'est lu qu'une fois, au chargement. */
  readonly isMobileView: import("@angular/core").Signal<boolean>;
  constructor();
  ngOnInit(): void;
  getStyleType(): string;
  hasFontIcon(): boolean;
  hasIconImage(): boolean;
  getIcon(): string | import("@ta/icons").TaIconType;
  getFontIcon(): string;
  hasChild(): boolean;
  toggle(): void;
  getTemplate(): import("@angular/core").TemplateRef<any> | null;
  trackByFn(index: any, item: MenuBase): string;
  /**
   * Un item à panneau s'ouvre aussi au survol : sur une barre horizontale, on parcourt les
   * rubriques à la souris sans cliquer. Sans panneau, ou sur mobile, le survol ne fait rien.
   */
  openPanelOnHover(): void;
  executeCallback(): void;
  getLink(): string;
  static ɵfac: i0.ɵɵFactoryDeclaration<MenuItemComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MenuItemComponent, "ta-menu-item", never, {
    "item": {
      "alias": "item";
      "required": true;
      "isSignal": true;
    };
    "styleType": {
      "alias": "styleType";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
/** `surface` : bandeau blanc ; `brand` : bandeau de marque plein, navigation inversée. */
export type MainMenuTone = 'surface' | 'brand';
export declare class MainMenuComponent extends TaBaseComponent {
  menuMain: import("@angular/core").InputSignal<Menu<import("@ta/menu").MenuBase>>;
  tone: import("@angular/core").InputSignal<MainMenuTone>;
  /** Bloc de marque projeté à la place du logo. */
  logoTemplate: import("@angular/core").InputSignal<TemplateRef<any> | undefined>;
  menuUser: import("@angular/core").InputSignal<Menu<import("@ta/menu").MenuBase> | undefined>;
  userMenuTemplate: import("@angular/core").InputSignal<TemplateRef<any> | undefined>;
  direction: import("@angular/core").InputSignal<"horizontal" | "vertical">;
  /** Force le menu replié (burger) au-delà du mobile, quand les entrées ne tiennent pas sur la largeur. */
  collapsed: import("@angular/core").InputSignal<boolean>;
  private _sharedMenu;
  /** Suit la largeur de l'écran : `breakpoints.isMobile` n'est lu qu'une fois, au chargement. */
  readonly isMobileView: import("@angular/core").Signal<boolean>;
  readonly isPanelOpen: import("@angular/core").WritableSignal<boolean>;
  navigateToHome(): void;
  toggleView(): void;
  toggleMobilePanel(): void;
  closeMobilePanel(): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<MainMenuComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MainMenuComponent, "ta-main-menu", never, {
    "menuMain": {
      "alias": "menuMain";
      "required": true;
      "isSignal": true;
    };
    "tone": {
      "alias": "tone";
      "required": false;
      "isSignal": true;
    };
    "logoTemplate": {
      "alias": "logoTemplate";
      "required": false;
      "isSignal": true;
    };
    "menuUser": {
      "alias": "menuUser";
      "required": false;
      "isSignal": true;
    };
    "userMenuTemplate": {
      "alias": "userMenuTemplate";
      "required": false;
      "isSignal": true;
    };
    "direction": {
      "alias": "direction";
      "required": false;
      "isSignal": true;
    };
    "collapsed": {
      "alias": "collapsed";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
export interface BottomSheetData {
  label: string;
  icon?: string;
  subtitle?: string;
  secure?: boolean;
  action: (data?: any) => void;
}
export interface BottomSheetTemplateBasicParams {
  orientation: 'horizontal' | 'vertical';
  menu$: Observable<BottomSheetData[]>;
}
export declare class BottomSheetTemplateBasicComponent {
  data: BottomSheetTemplateBasicParams;
  typeItem: {
    item: BottomSheetData;
  };
  constructor(data: BottomSheetTemplateBasicParams);
  static ɵfac: i0.ɵɵFactoryDeclaration<BottomSheetTemplateBasicComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BottomSheetTemplateBasicComponent, "ta-bottom-sheet-template-basic", never, {}, {}, never, never, true, never>;
}
export type BottomSheetTemplateGenericParams<T = any> = {
  maxHeight?: number;
  template: TemplateRef<any>;
  context?: T;
};
export declare class BottomSheetTemplateGenericComponent {
  data: BottomSheetTemplateGenericParams;
  constructor(data: BottomSheetTemplateGenericParams);
  static ɵfac: i0.ɵɵFactoryDeclaration<BottomSheetTemplateGenericComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BottomSheetTemplateGenericComponent, "ta-bottom-sheet-template-generic", never, {}, {}, never, never, true, never>;
}
export declare class ContextMenuComponent extends TaBaseComponent {
  menu: import("@angular/core").InputSignal<Menu<MenuBase>>;
  constructor();
  hasFontIcon(item: MenuIcon | MenuAction | MenuBase): boolean;
  hasIconImage(item: MenuIcon | MenuAction | MenuBase): boolean;
  getIcon(item: MenuIcon | MenuAction | MenuBase): string | import("@ta/icons").TaIconType;
  getFontIcon(item: Menu | MenuIcon | MenuBase): string;
  getLink(item: MenuIcon | MenuAction | MenuBase): string;
  getRoute(item: MenuIcon | MenuAction | MenuBase): string[];
  static ɵfac: i0.ɵɵFactoryDeclaration<ContextMenuComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ContextMenuComponent, "ta-context-menu", never, {
    "menu": {
      "alias": "menu";
      "required": true;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
export declare enum TaMainRoute {
  HOME = "HOME",
  USERLOGIN = "USERLOGIN",
  SINGIN = "SINGIN",
  USERLOGOUT = "USERLOGOUT",
  NOTIFICATIONS = "NOTIFICATIONS",
  REDIRECT = "REDIRECT"
}
export interface IRoute {
  key: string;
  url: string;
  canActivate?: boolean;
  children?: IRoute[];
}
export declare class TaRoutesCore {
  routes: IRoute[];
  constructor();
  addRoute(route: IRoute): void;
  addRoutes(routes: IRoute[]): void;
  getHome(): string;
  getLogin(): string;
  getSign(): string;
  getLogout(): string;
  getUrl(eNums: string[], params?: {}, strict?: boolean): string;
  getAbsoluteUrl(eNums: string[], params?: {}, strict?: boolean): string;
  addQueryParamsToUrl(route: ActivatedRouteSnapshot, params?: {
    [index: string]: any;
  }): string;
  getPermission(eNums: any[]): boolean;
  private _replaceParams;
  private _removeParams;
  private _getRouteByENum;
  private _getUrl;
  private _getByENum;
}
export declare const TaRoutes: TaRoutesCore;
export declare class NavigationComponent extends TaAbstractComponent implements OnInit {
  menu: import("@angular/core").InputSignal<Menu<MenuBase>>;
  container: import("@angular/core").InputSignal<"tags" | "tab" | "submenu">;
  swiper: import("@angular/core").InputSignal<boolean>;
  options: import("@angular/core").InputSignal<{
    spaceElement?: TaSizes | null;
  }>;
  manuallyChanged$: import("@angular/core").InputSignal<Observable<string> | undefined>;
  readonly hasFontIcon: (item: Menu | MenuIcon | MenuBase) => boolean;
  readonly getFontIcon: (item: Menu | MenuIcon | MenuBase) => string;
  readonly typeItem: {
    item: MenuBase | MenuAction | MenuIcon;
  };
  readonly activeKey: import("@angular/core").WritableSignal<string>;
  private readonly _host;
  private readonly _injector;
  constructor();
  ngOnInit(): void;
  getSpaceClass(): string;
  getLink(item: MenuIcon | MenuAction | MenuBase): string;
  callback(item: MenuBase): void;
  /** Un onglet-lien devient actif par le routeur : on amène à l'écran celui qu'on vient de toucher. */
  reveal(event: Event): void;
  /**
   * Sur un écran étroit la barre défile : l'onglet actif peut se trouver hors champ. Une fois la
   * classe `active` rendue, on fait défiler la barre jusqu'à lui.
   */
  private _revealActive;
  /** `nearest` sur les deux axes : la barre défile, la page ne bouge pas. */
  private _scrollIntoBar;
  isActive(item: MenuBase): boolean;
  static ɵfac: i0.ɵɵFactoryDeclaration<NavigationComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<NavigationComponent, "ta-menu-navigation", never, {
    "menu": {
      "alias": "menu";
      "required": true;
      "isSignal": true;
    };
    "container": {
      "alias": "container";
      "required": true;
      "isSignal": true;
    };
    "swiper": {
      "alias": "swiper";
      "required": false;
      "isSignal": true;
    };
    "options": {
      "alias": "options";
      "required": false;
      "isSignal": true;
    };
    "manuallyChanged$": {
      "alias": "manuallyChanged$";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
export declare class FilterHelper {
  refresh$: BehaviorSubject<string>;
  get filter(): string;
  set filter(filter: string);
  private _filter;
  private _items;
  constructor(items: {
    key?: string;
    label: string;
    defaultOpen: boolean;
    order?: number;
    visible$?: Observable<boolean>;
    translationData?: {};
    options?: {
      notificationBadge: {
        label: number;
        style?: string;
      };
    };
  }[]);
  getMenu(): Menu<MenuBase>;
  updateMenuDatas(data: {
    key: string;
    translationData?: object;
    options?: {
      notificationBadge: {
        label: number;
        style?: string;
      };
    };
    visible$?: Observable<boolean>;
  }[]): void;
  private _getKey;
}
export {};