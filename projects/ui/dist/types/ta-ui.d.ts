/**
 * Generated bundle index. Do not edit.
 */
import * as i0 from "@angular/core";
import { AfterViewChecked, AfterViewInit, ElementRef, InjectionToken, OnChanges, OnInit, SimpleChanges, TemplateRef, Type } from "@angular/core";
import { Civility, Culture, MessageLevel, TaAnalyticsConsentChoice, TaAnalyticsService, TaBaseComponent, TaBaseModal } from "@ta/utils";
import { ColorType, TaSizes, TaState } from "@ta/styles";
import { TaIconType } from "@ta/icons";
import { Observable } from "rxjs";
import { TaWebPushService, WebPushPermission } from "@ta/capacitor";
import { MatDrawer } from "@angular/material/sidenav";
import { ConnectedPosition } from "@angular/cdk/overlay";
import { TaBaseService } from "@ta/server";
import { TaLazyTranslationService } from "@ta/translation";
export declare class TaTreeChildrenComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<TaTreeChildrenComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TaTreeChildrenComponent, "ta-tree-children", never, {}, {}, never, ["*"], true, never>;
}
export declare class TaTreeContainerComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<TaTreeContainerComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TaTreeContainerComponent, "ta-tree-container", never, {}, {}, never, ["*"], true, never>;
}
export declare class TaTreeItemComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<TaTreeItemComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TaTreeItemComponent, "ta-tree-item", never, {}, {}, never, ["*"], true, never>;
}
/**
 * Bandeau de consentement à la mesure d'usage (`provideAnalytics`, @ta/utils). Affiché tant que
 * la personne n'a pas répondu, et seulement si une clé de projet est configurée. Accepter et
 * refuser ont le même poids ; l'application fonctionne pareil dans les deux cas. Le choix se
 * change ensuite dans les réglages (`ta-analytics-consent-setting`).
 */
export declare class AnalyticsConsentBannerComponent extends TaBaseComponent {
  /** Clé de traduction du texte : à remplacer si l'application collecte autre chose que le socle. */
  message: import("@angular/core").InputSignal<string>;
  /** Politique de confidentialité ; sans elle, pas de lien « En savoir plus ». */
  privacyUrl: import("@angular/core").InputSignal<string | null>;
  readonly analytics: TaAnalyticsService;
  private readonly _document;
  constructor();
  choose(choice: TaAnalyticsConsentChoice): void;
  openPrivacy(): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<AnalyticsConsentBannerComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AnalyticsConsentBannerComponent, "ta-analytics-consent-banner", never, {
    "message": {
      "alias": "message";
      "required": false;
      "isSignal": true;
    };
    "privacyUrl": {
      "alias": "privacyUrl";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
/**
 * Interrupteur « mesure d'usage » des réglages : permet de revenir sur le choix du bandeau
 * (`ta-analytics-consent-banner`). Ne rend rien quand la mesure n'est pas configurée ou que
 * l'appareil en est exclu.
 */
export declare class AnalyticsConsentSettingComponent extends TaBaseComponent {
  /** Politique de confidentialité ; sans elle, pas de lien « En savoir plus ». */
  privacyUrl: import("@angular/core").InputSignal<string | null>;
  readonly analytics: TaAnalyticsService;
  readonly granted: import("@angular/core").Signal<boolean>;
  private readonly _document;
  constructor();
  onToggle(value: boolean): void;
  openPrivacy(): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<AnalyticsConsentSettingComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AnalyticsConsentSettingComponent, "ta-analytics-consent-setting", never, {
    "privacyUrl": {
      "alias": "privacyUrl";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
export type BadgeType = 'danger' | 'warning' | 'success' | 'primary' | 'secondary' | 'info' | 'purple' | 'orange';
export declare class BadgeComponent {
  /**
   * Text to display in badge
   */
  value: import("@angular/core").InputSignal<string>;
  /**
   * Style of badge
   */
  type: import("@angular/core").InputSignal<BadgeType>;
  /**
   * @deprecated
   * showClickOption
   */
  showClickOption: import("@angular/core").InputSignal<boolean>;
  icon: import("@angular/core").InputSignal<string | undefined>;
  clickAction: import("@angular/core").OutputEmitterRef<void>;
  constructor();
  getClass(): string;
  click(): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<BadgeComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BadgeComponent, "ta-badge", never, {
    "value": {
      "alias": "value";
      "required": true;
      "isSignal": true;
    };
    "type": {
      "alias": "type";
      "required": false;
      "isSignal": true;
    };
    "showClickOption": {
      "alias": "showClickOption";
      "required": false;
      "isSignal": true;
    };
    "icon": {
      "alias": "icon";
      "required": false;
      "isSignal": true;
    };
  }, {
    "clickAction": "clickAction";
  }, never, never, true, never>;
}
export declare class BooleanIconComponent {
  /**
   * Boolean value to display (can be null or undefined for unknown state)
   */
  value: import("@angular/core").InputSignal<boolean | null | undefined>;
  /**
   * Size of the icon
   */
  size: import("@angular/core").InputSignal<TaSizes>;
  constructor();
  getIconName(): string;
  getClass(): string;
  isNullValue(): boolean;
  static ɵfac: i0.ɵɵFactoryDeclaration<BooleanIconComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BooleanIconComponent, "ta-boolean-icon", never, {
    "value": {
      "alias": "value";
      "required": false;
      "isSignal": true;
    };
    "size": {
      "alias": "size";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
export declare class BulletComponent {
  size: import("@angular/core").InputSignal<TaSizes>;
  /** `notif` : pastille de comptage ; `notif-highlight` : en couleur secondaire de marque, pour un bandeau de marque. */
  type: import("@angular/core").InputSignal<ColorType | "notif" | "notif-highlight">;
  getClass(): string;
  static ɵfac: i0.ɵɵFactoryDeclaration<BulletComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BulletComponent, "ta-bullet", never, {
    "size": {
      "alias": "size";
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
export interface ActionButtonData {
  callback: (data?: any) => void;
  icon: TaIconType | string;
  label?: string;
}
export declare class ActionButtonComponent {
  /**
   * List of action available
   */
  actions: import("@angular/core").InputSignal<ActionButtonData[]>;
  isFontIcon(action: ActionButtonData): boolean;
  getFontIcon(action: ActionButtonData): string;
  isLocalIcon(action: ActionButtonData): boolean;
  readonly isOpen: import("@angular/core").WritableSignal<boolean>;
  openBullet(): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<ActionButtonComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ActionButtonComponent, "ta-action-button", never, {
    "actions": {
      "alias": "actions";
      "required": true;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
export declare class ButtonComponent {
  /**
   * Is button type
   */
  state: import("@angular/core").InputSignal<TaState>;
  /**
   * Indicate the button type
   */
  type: import("@angular/core").InputSignal<"primary" | "secondary" | "tertiary" | "danger" | "invert">;
  size: import("@angular/core").InputSignal<"small" | "medium" | "large">;
  icon: import("@angular/core").InputSignal<string | null>;
  /**
   * Class - Add custom classes separates by space
   * Outline - Draw a border around the button when true
   * Rounded - Make button rounded when true
   * Circular - Make button circular when true
   * Square - Make button a rounded square (icon only) when true
   */
  options: import("@angular/core").InputSignal<{
    class?: string;
    circular?: boolean | "big" | "small";
    square?: boolean | "big" | "small";
    border?: boolean;
  } | null>;
  stopPropagationActivation: import("@angular/core").InputSignal<boolean>;
  /**
   * Event emitted when button is clicked
   */
  action: import("@angular/core").OutputEmitterRef<void>;
  constructor();
  handleClick(): void;
  getClass(): {
    [index: string]: boolean;
  };
  static ɵfac: i0.ɵɵFactoryDeclaration<ButtonComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ButtonComponent, "ta-button", never, {
    "state": {
      "alias": "state";
      "required": false;
      "isSignal": true;
    };
    "type": {
      "alias": "type";
      "required": false;
      "isSignal": true;
    };
    "size": {
      "alias": "size";
      "required": false;
      "isSignal": true;
    };
    "icon": {
      "alias": "icon";
      "required": false;
      "isSignal": true;
    };
    "options": {
      "alias": "options";
      "required": false;
      "isSignal": true;
    };
    "stopPropagationActivation": {
      "alias": "stopPropagationActivation";
      "required": false;
      "isSignal": true;
    };
  }, {
    "action": "action";
  }, never, ["*"], true, never>;
}
export declare class CopyLinkButtonComponent {
  /**
   * Button state
   */
  state: import("@angular/core").InputSignal<TaState>;
  /**
   * Button size
   */
  size: import("@angular/core").InputSignal<"small" | "medium" | "large">;
  /**
   * Text to copy to clipboard
   */
  value: import("@angular/core").InputSignal<string | null>;
  stopPropagationActivation: import("@angular/core").InputSignal<boolean>;
  /**
   * Event emitted when button is clicked (after copy)
   */
  action: import("@angular/core").OutputEmitterRef<void>;
  constructor();
  handleClick(): Promise<void>;
  private _sizeMap;
  getIconSize(): TaSizes;
  getClass(): {
    [index: string]: boolean;
  };
  static ɵfac: i0.ɵɵFactoryDeclaration<CopyLinkButtonComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CopyLinkButtonComponent, "ta-copy-link-button", never, {
    "state": {
      "alias": "state";
      "required": false;
      "isSignal": true;
    };
    "size": {
      "alias": "size";
      "required": false;
      "isSignal": true;
    };
    "value": {
      "alias": "value";
      "required": false;
      "isSignal": true;
    };
    "stopPropagationActivation": {
      "alias": "stopPropagationActivation";
      "required": false;
      "isSignal": true;
    };
  }, {
    "action": "action";
  }, never, ["*"], true, never>;
}
export interface DualButtonInput {
  icon: string;
  label: string;
  callback: () => void;
}
export declare class DualButtonComponent {
  isFull: import("@angular/core").InputSignal<boolean>;
  first: import("@angular/core").InputSignal<DualButtonInput>;
  second: import("@angular/core").InputSignal<DualButtonInput>;
  type: import("@angular/core").InputSignal<"primary" | "secondary">;
  constructor();
  getClass(): {
    [index: string]: boolean;
  };
  static ɵfac: i0.ɵɵFactoryDeclaration<DualButtonComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DualButtonComponent, "ta-dual-button", never, {
    "isFull": {
      "alias": "isFull";
      "required": false;
      "isSignal": true;
    };
    "first": {
      "alias": "first";
      "required": true;
      "isSignal": true;
    };
    "second": {
      "alias": "second";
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
export declare class ItsmeButtonComponent {
  /**
   * Button state
   */
  state: import("@angular/core").InputSignal<TaState>;
  /**
   * Button size
   */
  size: import("@angular/core").InputSignal<"small" | "medium" | "large">;
  /**
   * Display mode: 'full' shows logo + text, 'logo' shows only the logo
   */
  mode: import("@angular/core").InputSignal<"full" | "logo">;
  stopPropagationActivation: import("@angular/core").InputSignal<boolean>;
  /**
   * Event emitted when button is clicked
   */
  action: import("@angular/core").OutputEmitterRef<void>;
  constructor();
  handleClick(): void;
  getClass(): {
    [index: string]: boolean;
  };
  static ɵfac: i0.ɵɵFactoryDeclaration<ItsmeButtonComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ItsmeButtonComponent, "ta-itsme-button", never, {
    "state": {
      "alias": "state";
      "required": false;
      "isSignal": true;
    };
    "size": {
      "alias": "size";
      "required": false;
      "isSignal": true;
    };
    "mode": {
      "alias": "mode";
      "required": false;
      "isSignal": true;
    };
    "stopPropagationActivation": {
      "alias": "stopPropagationActivation";
      "required": false;
      "isSignal": true;
    };
  }, {
    "action": "action";
  }, never, ["*"], true, never>;
}
export declare class VeriffButtonComponent {
  /**
   * Button state
   */
  state: import("@angular/core").InputSignal<TaState>;
  /**
   * Button size
   */
  size: import("@angular/core").InputSignal<"small" | "medium" | "large">;
  /**
   * Display mode: 'full' shows logo + text, 'logo' shows only the logo
   */
  mode: import("@angular/core").InputSignal<"full" | "logo">;
  stopPropagationActivation: import("@angular/core").InputSignal<boolean>;
  /**
   * Event emitted when button is clicked
   */
  action: import("@angular/core").OutputEmitterRef<void>;
  constructor();
  handleClick(): void;
  getClass(): {
    [index: string]: boolean;
  };
  static ɵfac: i0.ɵɵFactoryDeclaration<VeriffButtonComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<VeriffButtonComponent, "ta-veriff-button", never, {
    "state": {
      "alias": "state";
      "required": false;
      "isSignal": true;
    };
    "size": {
      "alias": "size";
      "required": false;
      "isSignal": true;
    };
    "mode": {
      "alias": "mode";
      "required": false;
      "isSignal": true;
    };
    "stopPropagationActivation": {
      "alias": "stopPropagationActivation";
      "required": false;
      "isSignal": true;
    };
  }, {
    "action": "action";
  }, never, ["*"], true, never>;
}
export declare class MessengerButtonComponent {
  /**
   * Button state
   */
  state: import("@angular/core").InputSignal<TaState>;
  /**
   * Button size
   */
  size: import("@angular/core").InputSignal<"small" | "medium" | "large">;
  /**
   * Display mode: 'full' shows logo + text, 'logo' shows only the logo
   */
  mode: import("@angular/core").InputSignal<"full" | "logo">;
  /**
   * URL to share via Messenger. If provided, clicking opens Messenger with this link.
   */
  url: import("@angular/core").InputSignal<string | null>;
  stopPropagationActivation: import("@angular/core").InputSignal<boolean>;
  /**
   * Event emitted when button is clicked
   */
  action: import("@angular/core").OutputEmitterRef<void>;
  constructor();
  handleClick(): void;
  getClass(): {
    [index: string]: boolean;
  };
  static ɵfac: i0.ɵɵFactoryDeclaration<MessengerButtonComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MessengerButtonComponent, "ta-messenger-button", never, {
    "state": {
      "alias": "state";
      "required": false;
      "isSignal": true;
    };
    "size": {
      "alias": "size";
      "required": false;
      "isSignal": true;
    };
    "mode": {
      "alias": "mode";
      "required": false;
      "isSignal": true;
    };
    "url": {
      "alias": "url";
      "required": false;
      "isSignal": true;
    };
    "stopPropagationActivation": {
      "alias": "stopPropagationActivation";
      "required": false;
      "isSignal": true;
    };
  }, {
    "action": "action";
  }, never, ["*"], true, never>;
}
export declare class ShareButtonComponent {
  /**
   * Button state
   */
  state: import("@angular/core").InputSignal<TaState>;
  /**
   * Button size
   */
  size: import("@angular/core").InputSignal<"small" | "medium" | "large">;
  /**
   * Title for the native share dialog
   */
  shareTitle: import("@angular/core").InputSignal<string>;
  /**
   * Text message to share
   */
  message: import("@angular/core").InputSignal<string | null>;
  /**
   * URL to share
   */
  url: import("@angular/core").InputSignal<string | null>;
  stopPropagationActivation: import("@angular/core").InputSignal<boolean>;
  /**
   * Event emitted when button is clicked
   */
  action: import("@angular/core").OutputEmitterRef<void>;
  constructor();
  handleClick(): Promise<void>;
  private _sizeMap;
  getIconSize(): TaSizes;
  getClass(): {
    [index: string]: boolean;
  };
  static ɵfac: i0.ɵɵFactoryDeclaration<ShareButtonComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ShareButtonComponent, "ta-share-button", never, {
    "state": {
      "alias": "state";
      "required": false;
      "isSignal": true;
    };
    "size": {
      "alias": "size";
      "required": false;
      "isSignal": true;
    };
    "shareTitle": {
      "alias": "shareTitle";
      "required": false;
      "isSignal": true;
    };
    "message": {
      "alias": "message";
      "required": false;
      "isSignal": true;
    };
    "url": {
      "alias": "url";
      "required": false;
      "isSignal": true;
    };
    "stopPropagationActivation": {
      "alias": "stopPropagationActivation";
      "required": false;
      "isSignal": true;
    };
  }, {
    "action": "action";
  }, never, ["*"], true, never>;
}
export declare class ButtonToolComponent {
  state: import("@angular/core").InputSignal<TaState>;
  type: import("@angular/core").InputSignal<"primary">;
  size: import("@angular/core").InputSignal<TaSizes>;
  icon: import("@angular/core").InputSignal<string | null>;
  stopPropagationActivation: import("@angular/core").InputSignal<boolean>;
  readonly: import("@angular/core").InputSignal<boolean>;
  /**
   * Event emitted when button is clicked
   */
  action: import("@angular/core").OutputEmitterRef<void>;
  constructor();
  handleClick(): void;
  getClass(): {
    [index: string]: boolean;
  };
  static ɵfac: i0.ɵɵFactoryDeclaration<ButtonToolComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ButtonToolComponent, "ta-button-tool", never, {
    "state": {
      "alias": "state";
      "required": false;
      "isSignal": true;
    };
    "type": {
      "alias": "type";
      "required": false;
      "isSignal": true;
    };
    "size": {
      "alias": "size";
      "required": false;
      "isSignal": true;
    };
    "icon": {
      "alias": "icon";
      "required": false;
      "isSignal": true;
    };
    "stopPropagationActivation": {
      "alias": "stopPropagationActivation";
      "required": false;
      "isSignal": true;
    };
    "readonly": {
      "alias": "readonly";
      "required": false;
      "isSignal": true;
    };
  }, {
    "action": "action";
  }, never, never, true, never>;
}
export declare class WhatsappButtonComponent {
  /**
   * Button state
   */
  state: import("@angular/core").InputSignal<TaState>;
  /**
   * Button size
   */
  size: import("@angular/core").InputSignal<"small" | "medium" | "large">;
  /**
   * Display mode: 'full' shows logo + text, 'logo' shows only the logo
   */
  mode: import("@angular/core").InputSignal<"full" | "logo">;
  /**
   * Message to share via WhatsApp. If provided, clicking opens WhatsApp with this message.
   */
  message: import("@angular/core").InputSignal<string | null>;
  stopPropagationActivation: import("@angular/core").InputSignal<boolean>;
  /**
   * Event emitted when button is clicked
   */
  action: import("@angular/core").OutputEmitterRef<void>;
  constructor();
  handleClick(): void;
  getClass(): {
    [index: string]: boolean;
  };
  static ɵfac: i0.ɵɵFactoryDeclaration<WhatsappButtonComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<WhatsappButtonComponent, "ta-whatsapp-button", never, {
    "state": {
      "alias": "state";
      "required": false;
      "isSignal": true;
    };
    "size": {
      "alias": "size";
      "required": false;
      "isSignal": true;
    };
    "mode": {
      "alias": "mode";
      "required": false;
      "isSignal": true;
    };
    "message": {
      "alias": "message";
      "required": false;
      "isSignal": true;
    };
    "stopPropagationActivation": {
      "alias": "stopPropagationActivation";
      "required": false;
      "isSignal": true;
    };
  }, {
    "action": "action";
  }, never, ["*"], true, never>;
}
/** Case à cocher hors formulaire ; dans un formulaire, utiliser `ta-input-checkbox`. */
export declare class CheckboxComponent {
  checked: import("@angular/core").InputSignal<boolean>;
  disabled: import("@angular/core").InputSignal<boolean>;
  checkedChange: import("@angular/core").OutputEmitterRef<boolean>;
  toggle(): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<CheckboxComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CheckboxComponent, "ta-checkbox", never, {
    "checked": {
      "alias": "checked";
      "required": false;
      "isSignal": true;
    };
    "disabled": {
      "alias": "disabled";
      "required": false;
      "isSignal": true;
    };
  }, {
    "checkedChange": "checkedChange";
  }, never, ["*"], true, never>;
}
export declare class CivilityComponent {
  /**
   * Define the civility to display
   */
  civility: import("@angular/core").InputSignal<Civility | null>;
  constructor();
  getIcon(): string;
  static ɵfac: i0.ɵɵFactoryDeclaration<CivilityComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CivilityComponent, "ta-civility", never, {
    "civility": {
      "alias": "civility";
      "required": true;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
export declare class ContactInformationComponent {
  /**
   * Text to display
   */
  value: import("@angular/core").InputSignal<string | null>;
  /**
   * Material icon to display
   */
  icon: import("@angular/core").InputSignal<string | undefined>;
  /**
   * Local icon to display
   */
  localIcon: import("@angular/core").InputSignal<TaIconType | undefined>;
  constructor();
  static ɵfac: i0.ɵɵFactoryDeclaration<ContactInformationComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ContactInformationComponent, "ta-contact-information", never, {
    "value": {
      "alias": "value";
      "required": true;
      "isSignal": true;
    };
    "icon": {
      "alias": "icon";
      "required": false;
      "isSignal": true;
    };
    "localIcon": {
      "alias": "localIcon";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, ["*"], true, never>;
}
export declare enum CriticityStatus {
  Unknown = 0,
  P1 = 1,
  P2 = 2,
  P3 = 3
}
export declare const criticityLabel: (criticity: CriticityStatus) => string;
export declare class CriticityComponent {
  criticity: import("@angular/core").InputSignal<number>;
  constructor();
  label(): string;
  type(): "primary" | "danger" | "warning" | "success";
  static ɵfac: i0.ɵɵFactoryDeclaration<CriticityComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CriticityComponent, "ta-criticity", never, {
    "criticity": {
      "alias": "criticity";
      "required": true;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
export declare class CultureComponent {
  cultures: import("@angular/core").InputSignal<Culture[]>;
  constructor();
  static ɵfac: i0.ɵɵFactoryDeclaration<CultureComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CultureComponent, "ta-culture", never, {
    "cultures": {
      "alias": "cultures";
      "required": true;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
interface Department {
  id: number;
  name: string | null;
  iconPath: string | null;
}
export declare class DepartmentIconListComponent {
  /**
   * List of departments object to display
   */
  departments: import("@angular/core").InputSignal<Department[]>;
  withName: import("@angular/core").InputSignal<boolean>;
  static ɵfac: i0.ɵɵFactoryDeclaration<DepartmentIconListComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DepartmentIconListComponent, "ta-department-icon-list", never, {
    "departments": {
      "alias": "departments";
      "required": true;
      "isSignal": true;
    };
    "withName": {
      "alias": "withName";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
export declare class DepartmentsComponent {
  /**
   * List of departments object to display
   */
  departments: import("@angular/core").InputSignal<Department[]>;
  /**
   * List of professions to display
   */
  professions: import("@angular/core").InputSignal<string[]>;
  static ɵfac: i0.ɵɵFactoryDeclaration<DepartmentsComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DepartmentsComponent, "ta-departments", never, {
    "departments": {
      "alias": "departments";
      "required": true;
      "isSignal": true;
    };
    "professions": {
      "alias": "professions";
      "required": true;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
export declare class DepartmentProfessionsComponent {
  /**
   * List of professions to display
   */
  professions: import("@angular/core").InputSignal<string[]>;
  /**
   * font-size
   */
  fontSize: import("@angular/core").InputSignal<TaSizes>;
  maxVisible: import("@angular/core").InputSignal<number | undefined>;
  readonly visibleProfessions: import("@angular/core").Signal<string[]>;
  constructor();
  static ɵfac: i0.ɵɵFactoryDeclaration<DepartmentProfessionsComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DepartmentProfessionsComponent, "ta-department-professions", never, {
    "professions": {
      "alias": "professions";
      "required": true;
      "isSignal": true;
    };
    "fontSize": {
      "alias": "fontSize";
      "required": false;
      "isSignal": true;
    };
    "maxVisible": {
      "alias": "maxVisible";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
export declare class DurationComponent {
  startDate: import("@angular/core").InputSignal<string | number>;
  endDate: import("@angular/core").InputSignal<string | number>;
  readonly interval: import("@angular/core").Signal<globalThis.Duration | null>;
  constructor();
  static ɵfac: i0.ɵɵFactoryDeclaration<DurationComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DurationComponent, "ta-duration", never, {
    "startDate": {
      "alias": "startDate";
      "required": false;
      "isSignal": true;
    };
    "endDate": {
      "alias": "endDate";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
export declare class ExpandableTextComponent {
  height: import("@angular/core").InputSignal<number>;
  readonly showFullText: import("@angular/core").WritableSignal<boolean>;
  showButton: boolean;
  private readonly _myText;
  constructor();
  get textHeight(): string;
  get hasFixedHeight(): boolean;
  get hasTooBigText(): boolean;
  toggleText(): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<ExpandableTextComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ExpandableTextComponent, "ta-expandable-text", never, {
    "height": {
      "alias": "height";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, ["*"], true, never>;
}
export interface ExpansionPanelInput {
  title: TemplateRef<any>;
  content: TemplateRef<any>;
  context?: object;
}
export declare class TaExpansionPanelComponent extends TaBaseComponent {
  templates: import("@angular/core").InputSignal<ExpansionPanelInput[]>;
  constructor();
  static ɵfac: i0.ɵɵFactoryDeclaration<TaExpansionPanelComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TaExpansionPanelComponent, "ta-expansion-panel", never, {
    "templates": {
      "alias": "templates";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
export declare class FileImageComponent {
  fileName: import("@angular/core").InputSignal<string>;
  size: import("@angular/core").InputSignal<TaSizes>;
  readonly extIcon: import("@angular/core").Signal<TaIconType>;
  static ɵfac: i0.ɵɵFactoryDeclaration<FileImageComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<FileImageComponent, "ta-file-image", never, {
    "fileName": {
      "alias": "fileName";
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
export declare class HourDateLineComponent {
  /**
   * Start date
   */
  startDate: import("@angular/core").InputSignal<Date | null>;
  /**
   * End date
   */
  endDate: import("@angular/core").InputSignal<Date | null>;
  static ɵfac: i0.ɵɵFactoryDeclaration<HourDateLineComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<HourDateLineComponent, "ta-hour-date-line", never, {
    "startDate": {
      "alias": "startDate";
      "required": true;
      "isSignal": true;
    };
    "endDate": {
      "alias": "endDate";
      "required": true;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
export type LabelType = ColorType | 'neutral';
export declare class LabelComponent {
  size: import("@angular/core").InputSignal<TaSizes>;
  type: import("@angular/core").InputSignal<LabelType>;
  /** Icône affichée devant le contenu. */
  icon: import("@angular/core").InputSignal<string | undefined>;
  /** `pill` force la capsule, `theme` suit le rayon du thème. */
  shape: import("@angular/core").InputSignal<"theme" | "pill">;
  getClass(): string;
  static ɵfac: i0.ɵɵFactoryDeclaration<LabelComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LabelComponent, "ta-label", never, {
    "size": {
      "alias": "size";
      "required": false;
      "isSignal": true;
    };
    "type": {
      "alias": "type";
      "required": false;
      "isSignal": true;
    };
    "icon": {
      "alias": "icon";
      "required": false;
      "isSignal": true;
    };
    "shape": {
      "alias": "shape";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, ["*"], true, never>;
}
export declare class LinkComponent {
  state: import("@angular/core").InputSignal<TaState>;
  underline: import("@angular/core").InputSignal<boolean>;
  bold: import("@angular/core").InputSignal<boolean>;
  size: import("@angular/core").InputSignal<TaSizes>;
  icon: import("@angular/core").InputSignal<string | null>;
  action: import("@angular/core").OutputEmitterRef<void>;
  constructor();
  handleClick(): void;
  getClass(): {
    [index: string]: boolean;
  };
  static ɵfac: i0.ɵɵFactoryDeclaration<LinkComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LinkComponent, "ta-link", never, {
    "state": {
      "alias": "state";
      "required": false;
      "isSignal": true;
    };
    "underline": {
      "alias": "underline";
      "required": false;
      "isSignal": true;
    };
    "bold": {
      "alias": "bold";
      "required": false;
      "isSignal": true;
    };
    "size": {
      "alias": "size";
      "required": false;
      "isSignal": true;
    };
    "icon": {
      "alias": "icon";
      "required": false;
      "isSignal": true;
    };
  }, {
    "action": "action";
  }, never, ["*"], true, never>;
}
export declare class WrappedIconComponent {
  size: import("@angular/core").InputSignal<TaSizes>;
  type: import("@angular/core").InputSignal<ColorType>;
  icon: import("@angular/core").InputSignal<string>;
  getClass(): string;
  static ɵfac: i0.ɵɵFactoryDeclaration<WrappedIconComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<WrappedIconComponent, "ta-wrapped-icon", never, {
    "size": {
      "alias": "size";
      "required": false;
      "isSignal": true;
    };
    "type": {
      "alias": "type";
      "required": false;
      "isSignal": true;
    };
    "icon": {
      "alias": "icon";
      "required": true;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
export declare class ProgressComponent {
  size: import("@angular/core").InputSignal<TaSizes>;
  type: import("@angular/core").InputSignal<ColorType>;
  value: import("@angular/core").InputSignal<number>;
  getClass(): string;
  getProgressStyle(): {
    width: string;
  };
  static ɵfac: i0.ɵɵFactoryDeclaration<ProgressComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ProgressComponent, "ta-progress", never, {
    "size": {
      "alias": "size";
      "required": false;
      "isSignal": true;
    };
    "type": {
      "alias": "type";
      "required": false;
      "isSignal": true;
    };
    "value": {
      "alias": "value";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, ["*"], true, never>;
}
export declare class LogoComponent {
  /**
   * If set, logo white or black version will be taken
   */
  color: import("@angular/core").InputSignal<"white" | "black" | undefined>;
  /**
   * If set, logo oneline version will be taken
   */
  type: import("@angular/core").InputSignal<"oneline" | undefined>;
  /**
   * Set the logo width in %
   */
  widthPercentage: import("@angular/core").InputSignal<number>;
  readonly imageWidth: import("@angular/core").Signal<string>;
  constructor();
  getImagePath(): string;
  static ɵfac: i0.ɵɵFactoryDeclaration<LogoComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LogoComponent, "ta-logo", never, {
    "color": {
      "alias": "color";
      "required": false;
      "isSignal": true;
    };
    "type": {
      "alias": "type";
      "required": false;
      "isSignal": true;
    };
    "widthPercentage": {
      "alias": "widthPercentage";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
export declare class MegaoctetComponent {
  octet: import("@angular/core").InputSignal<number>;
  icon: import("@angular/core").InputSignal<boolean>;
  constructor();
  readonly megaoctet: import("@angular/core").Signal<number>;
  static ɵfac: i0.ɵɵFactoryDeclaration<MegaoctetComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<MegaoctetComponent, "ta-megaoctet", never, {
    "octet": {
      "alias": "octet";
      "required": true;
      "isSignal": true;
    };
    "icon": {
      "alias": "icon";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
export declare class NewComponent {
  visible: import("@angular/core").InputSignal<boolean>;
  isRelative: import("@angular/core").InputSignal<boolean>;
  size: import("@angular/core").InputSignal<TaSizes>;
  static ɵfac: i0.ɵɵFactoryDeclaration<NewComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<NewComponent, "ta-new", never, {
    "visible": {
      "alias": "visible";
      "required": false;
      "isSignal": true;
    };
    "isRelative": {
      "alias": "isRelative";
      "required": false;
      "isSignal": true;
    };
    "size": {
      "alias": "size";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
/** Teinte du surtitre ; `invert` et `highlight` pour les fonds sombres. */
export type OverlineTone = 'muted' | 'accent' | 'brand' | 'invert' | 'highlight';
export declare class OverlineComponent {
  tone: import("@angular/core").InputSignal<OverlineTone>;
  /** `sm` dans une carte, `md` en tête de section. */
  size: import("@angular/core").InputSignal<"sm" | "md">;
  getClasses(): string[];
  static ɵfac: i0.ɵɵFactoryDeclaration<OverlineComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<OverlineComponent, "ta-overline", never, {
    "tone": {
      "alias": "tone";
      "required": false;
      "isSignal": true;
    };
    "size": {
      "alias": "size";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, ["*"], true, never>;
}
export declare class NotificationBadgeContainerComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<NotificationBadgeContainerComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<NotificationBadgeContainerComponent, "ta-notification-badge-container", never, {}, {}, never, ["*", "ta-notification-badge"], true, never>;
}
export declare class NotificationBadgeComponent {
  number: import("@angular/core").InputSignal<number>;
  fontSize: import("@angular/core").InputSignal<TaSizes>;
  style: import("@angular/core").InputSignal<string | undefined>;
  relative: import("@angular/core").InputSignal<boolean>;
  getClass(): {
    [index: string]: boolean;
  };
  static ɵfac: i0.ɵɵFactoryDeclaration<NotificationBadgeComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<NotificationBadgeComponent, "ta-notification-badge", never, {
    "number": {
      "alias": "number";
      "required": true;
      "isSignal": true;
    };
    "fontSize": {
      "alias": "fontSize";
      "required": false;
      "isSignal": true;
    };
    "style": {
      "alias": "style";
      "required": false;
      "isSignal": true;
    };
    "relative": {
      "alias": "relative";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
export declare class PictureInfoMessageComponent {
  icon: import("@angular/core").InputSignal<string | TaIconType | undefined>;
  iconSize: import("@angular/core").InputSignal<TaSizes | undefined>;
  text: import("@angular/core").InputSignal<string | undefined>;
  type: import("@angular/core").InputSignal<MessageLevel | undefined>;
  readonly displayedText: import("@angular/core").Signal<string>;
  isFontIcon(icon: TaIconType | string): boolean;
  getFontIcon(icon: TaIconType | string): string;
  isLocalIcon(icon: TaIconType | string): boolean;
  constructor();
  static ɵfac: i0.ɵɵFactoryDeclaration<PictureInfoMessageComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PictureInfoMessageComponent, "ta-picture-info-message", never, {
    "icon": {
      "alias": "icon";
      "required": false;
      "isSignal": true;
    };
    "iconSize": {
      "alias": "iconSize";
      "required": false;
      "isSignal": true;
    };
    "text": {
      "alias": "text";
      "required": false;
      "isSignal": true;
    };
    "type": {
      "alias": "type";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
/** Couleur de la portion parcourue. */
export type ProgressBarTone = 'brand' | 'accent' | 'highlight' | 'success' | 'warning' | 'alert';
export declare class ProgressBarComponent {
  current: import("@angular/core").InputSignal<number>;
  max: import("@angular/core").InputSignal<number>;
  /** `sm` : filet de 2 px ; `md` : jauge de 7 px arrondie. */
  size: import("@angular/core").InputSignal<"sm" | "md" | "lg">;
  tone: import("@angular/core").InputSignal<ProgressBarTone>;
  getClasses(): string[];
  static ɵfac: i0.ɵɵFactoryDeclaration<ProgressBarComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ProgressBarComponent, "ta-progress-bar", never, {
    "current": {
      "alias": "current";
      "required": true;
      "isSignal": true;
    };
    "max": {
      "alias": "max";
      "required": true;
      "isSignal": true;
    };
    "size": {
      "alias": "size";
      "required": false;
      "isSignal": true;
    };
    "tone": {
      "alias": "tone";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
/** Couleur de l'arc parcouru. */
export type ProgressCircleTone = 'brand' | 'accent' | 'highlight' | 'success';
/** `default` : piste claire ; `invert` : piste translucide pour surface sombre. */
export type ProgressCircleTrack = 'default' | 'invert';
export declare class ProgressCircleComponent {
  /**
   * Progress in percentage
   */
  progress: import("@angular/core").InputSignal<number>;
  /**
   * Title located above
   */
  upTitle: import("@angular/core").InputSignal<string | undefined>;
  /**
   * Title located below
   */
  downTitle: import("@angular/core").InputSignal<string | undefined>;
  /** Diamètre en pixels ; `null` remplit le conteneur. */
  size: import("@angular/core").InputSignal<number | null>;
  /** Épaisseur de l'anneau, dans le repère du `viewBox` (100 unités). */
  thickness: import("@angular/core").InputSignal<number>;
  /** Masque le pourcentage, quand un contenu est projeté au centre. */
  hideValue: import("@angular/core").InputSignal<boolean>;
  linecap: import("@angular/core").InputSignal<"round" | "butt">;
  tone: import("@angular/core").InputSignal<ProgressCircleTone>;
  track: import("@angular/core").InputSignal<ProgressCircleTrack>;
  readonly circumference: import("@angular/core").Signal<number>;
  readonly canDisplayText: import("@angular/core").Signal<boolean>;
  /** Rayon ajusté à l'épaisseur pour rester dans le `viewBox`. */
  readonly radius: import("@angular/core").Signal<number>;
  constructor();
  static ɵfac: i0.ɵɵFactoryDeclaration<ProgressCircleComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ProgressCircleComponent, "ta-progress-circle", never, {
    "progress": {
      "alias": "progress";
      "required": false;
      "isSignal": true;
    };
    "upTitle": {
      "alias": "upTitle";
      "required": false;
      "isSignal": true;
    };
    "downTitle": {
      "alias": "downTitle";
      "required": false;
      "isSignal": true;
    };
    "size": {
      "alias": "size";
      "required": false;
      "isSignal": true;
    };
    "thickness": {
      "alias": "thickness";
      "required": false;
      "isSignal": true;
    };
    "hideValue": {
      "alias": "hideValue";
      "required": false;
      "isSignal": true;
    };
    "linecap": {
      "alias": "linecap";
      "required": false;
      "isSignal": true;
    };
    "tone": {
      "alias": "tone";
      "required": false;
      "isSignal": true;
    };
    "track": {
      "alias": "track";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, ["*"], true, never>;
}
export declare class ProgressBarDataComponent {
  current: import("@angular/core").InputSignal<number | undefined>;
  max: import("@angular/core").InputSignal<number | undefined>;
  title: import("@angular/core").InputSignal<string>;
  titleIcon: import("@angular/core").InputSignal<string | undefined>;
  /**
   * @deprecated
   */
  description: import("@angular/core").InputSignal<string | undefined>;
  rightText: import("@angular/core").InputSignal<{
    text: string;
    colorClass?: string;
  } | undefined>;
  readonly progressValue: import("@angular/core").Signal<string>;
  constructor();
  static ɵfac: i0.ɵɵFactoryDeclaration<ProgressBarDataComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ProgressBarDataComponent, "ta-progress-bar-data", never, {
    "current": {
      "alias": "current";
      "required": false;
      "isSignal": true;
    };
    "max": {
      "alias": "max";
      "required": false;
      "isSignal": true;
    };
    "title": {
      "alias": "title";
      "required": true;
      "isSignal": true;
    };
    "titleIcon": {
      "alias": "titleIcon";
      "required": false;
      "isSignal": true;
    };
    "description": {
      "alias": "description";
      "required": false;
      "isSignal": true;
    };
    "rightText": {
      "alias": "rightText";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
export declare class PwaComponent extends TaBaseComponent {
  askClose: import("@angular/core").OutputEmitterRef<void>;
  readonly isShowed: import("@angular/core").WritableSignal<boolean>;
  private _pwa;
  constructor();
  /** L'invitation reviendrait à chaque rechargement, donc à chaque connexion : elle se tait un mois. */
  onNoClick(): void;
  onYesClick(): void;
  dontAsk(): void;
  private _canAsk;
  static ɵfac: i0.ɵɵFactoryDeclaration<PwaComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<PwaComponent, "ta-pwa", never, {}, {
    "askClose": "askClose";
  }, never, never, true, never>;
}
export declare class RatingComponent {
  constructor();
  /**
   * Current rating value (supports decimals for partial stars)
   */
  value: import("@angular/core").InputSignal<number>;
  /** `compact` : une étoile et la note. */
  variant: import("@angular/core").InputSignal<"stars" | "compact">;
  /** Masque le rappel « note sur maximum » à côté des étoiles. */
  showValue: import("@angular/core").InputSignal<boolean>;
  /**
   * Maximum number of stars
   */
  max: import("@angular/core").InputSignal<number>;
  /**
   * Size of the stars in pixels
   */
  size: import("@angular/core").InputSignal<number>;
  /**
   * Color of filled stars. `null` (default) lets the design system's rating
   * token apply through the stylesheet.
   */
  color: import("@angular/core").InputSignal<string | null>;
  /**
   * Color of empty stars. `null` (default) lets the design system's rating
   * token apply through the stylesheet.
   */
  emptyColor: import("@angular/core").InputSignal<string | null>;
  /**
   * Read-only mode (no click interactions)
   */
  readonly: import("@angular/core").InputSignal<boolean>;
  /**
   * Show hover effect
   */
  showHover: import("@angular/core").InputSignal<boolean>;
  /**
   * Show hover effect
   */
  containerClass: import("@angular/core").InputSignal<string>;
  /**
   * Emits the new rating value when a star is clicked
   */
  ratingChange: import("@angular/core").OutputEmitterRef<number>;
  /**
   * Emits when hovering over a star
   */
  hoverChange: import("@angular/core").OutputEmitterRef<number>;
  readonly hoveredRating: import("@angular/core").WritableSignal<number | null>;
  readonly stars: import("@angular/core").Signal<number[]>;
  /**
   * Get fill percentage for a star (0-100)
   */
  getStarFillPercentage(star: number): number;
  /**
   * Handle star click
   */
  onStarClick(star: number): void;
  /**
   * Handle star hover
   */
  onStarHover(star: number): void;
  /**
   * Handle mouse leave
   */
  onMouseLeave(): void;
  /**
   * Get cursor style
   */
  getCursorStyle(): string;
  static ɵfac: i0.ɵɵFactoryDeclaration<RatingComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RatingComponent, "ta-rating", never, {
    "value": {
      "alias": "value";
      "required": false;
      "isSignal": true;
    };
    "variant": {
      "alias": "variant";
      "required": false;
      "isSignal": true;
    };
    "showValue": {
      "alias": "showValue";
      "required": false;
      "isSignal": true;
    };
    "max": {
      "alias": "max";
      "required": false;
      "isSignal": true;
    };
    "size": {
      "alias": "size";
      "required": false;
      "isSignal": true;
    };
    "color": {
      "alias": "color";
      "required": false;
      "isSignal": true;
    };
    "emptyColor": {
      "alias": "emptyColor";
      "required": false;
      "isSignal": true;
    };
    "readonly": {
      "alias": "readonly";
      "required": false;
      "isSignal": true;
    };
    "showHover": {
      "alias": "showHover";
      "required": false;
      "isSignal": true;
    };
    "containerClass": {
      "alias": "containerClass";
      "required": false;
      "isSignal": true;
    };
  }, {
    "ratingChange": "ratingChange";
    "hoverChange": "hoverChange";
  }, never, never, true, never>;
}
/** Un échelon de la répartition. */
export type RatingDistributionStep = {
  note: number;
  count: number;
};
/** Répartition des notes reçues, une barre par échelon. */
export declare class RatingDistributionComponent {
  /** Notes reçues, une entrée par évaluation. */
  values: import("@angular/core").InputSignal<number[]>;
  /** Nombre d'échelons. */
  max: import("@angular/core").InputSignal<number>;
  readonly total: import("@angular/core").Signal<number>;
  /** Échelons du plus haut au plus bas. */
  readonly steps: import("@angular/core").Signal<RatingDistributionStep[]>;
  static ɵfac: i0.ɵɵFactoryDeclaration<RatingDistributionComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<RatingDistributionComponent, "ta-rating-distribution", never, {
    "values": {
      "alias": "values";
      "required": true;
      "isSignal": true;
    };
    "max": {
      "alias": "max";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
/** @deprecate */
export interface SegmentedTabItem {
  label: string;
  disabled$?: Observable<boolean>;
  badge$?: Observable<number>;
  action: (data?: any) => void;
}
/** Teinte de la pastille d'icône. */
export type StatTileTone = 'brand' | 'accent' | 'success' | 'warning' | 'alert' | 'neutral';
/** `value-first` : chiffre en avant ; `label-first` : libellé en capitales au-dessus. */
export type StatTileLayout = 'value-first' | 'label-first';
export declare class StatTileComponent {
  icon: import("@angular/core").InputSignal<string | undefined>;
  label: import("@angular/core").InputSignal<string>;
  layout: import("@angular/core").InputSignal<StatTileLayout>;
  tone: import("@angular/core").InputSignal<StatTileTone>;
  value: import("@angular/core").InputSignal<string | number | null | undefined>;
  getClasses(): string[];
  static ɵfac: i0.ɵɵFactoryDeclaration<StatTileComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<StatTileComponent, "ta-stat-tile", never, {
    "icon": {
      "alias": "icon";
      "required": false;
      "isSignal": true;
    };
    "label": {
      "alias": "label";
      "required": false;
      "isSignal": true;
    };
    "layout": {
      "alias": "layout";
      "required": false;
      "isSignal": true;
    };
    "tone": {
      "alias": "tone";
      "required": false;
      "isSignal": true;
    };
    "value": {
      "alias": "value";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, ["*", "*"], true, never>;
}
export interface TabBarItem {
  /** Identifiant remonté par `(select)`. */
  key: string;
  /** Clé de traduction, ou texte déjà traduit. */
  label: string;
  icon?: string;
  /** Compteur en pastille ; `null` le masque. */
  count?: number | string | null;
  disabled?: boolean;
}
/** `underline` : onglets de section ; `pill` : filtres capsulés. */
export type TabBarVariant = 'underline' | 'pill';
export declare class TabBarComponent {
  active: import("@angular/core").InputSignal<string | null>;
  items: import("@angular/core").InputSignal<TabBarItem[]>;
  variant: import("@angular/core").InputSignal<TabBarVariant>;
  select: import("@angular/core").OutputEmitterRef<string>;
  hasCount(item: TabBarItem): boolean;
  isActive(item: TabBarItem): boolean;
  trigger(item: TabBarItem): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<TabBarComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TabBarComponent, "ta-tab-bar", never, {
    "active": {
      "alias": "active";
      "required": false;
      "isSignal": true;
    };
    "items": {
      "alias": "items";
      "required": true;
      "isSignal": true;
    };
    "variant": {
      "alias": "variant";
      "required": false;
      "isSignal": true;
    };
  }, {
    "select": "select";
  }, never, never, true, never>;
}
export declare class TextComponent {
  /**
   *
   * Add small class to text
   */
  size: import("@angular/core").InputSignal<TaSizes>;
  /**
   *
   * Add bold class to text
   */
  isBold: import("@angular/core").InputSignal<boolean>;
  /**
   *
   * Add bold class to text
   */
  color: import("@angular/core").InputSignal<ColorType>;
  getColorClass(): string;
  static ɵfac: i0.ɵɵFactoryDeclaration<TextComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TextComponent, "ta-text", never, {
    "size": {
      "alias": "size";
      "required": false;
      "isSignal": true;
    };
    "isBold": {
      "alias": "isBold";
      "required": false;
      "isSignal": true;
    };
    "color": {
      "alias": "color";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, ["*"], true, never>;
}
export declare class TimeAgoComponent {
  date: import("@angular/core").InputSignal<string>;
  withHours: import("@angular/core").InputSignal<boolean>;
  readonly absDays: import("@angular/core").Signal<number>;
  readonly days: import("@angular/core").Signal<number>;
  key(): string;
  private _getTranslationKey;
  constructor();
  static ɵfac: i0.ɵɵFactoryDeclaration<TimeAgoComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TimeAgoComponent, "ta-time-ago", never, {
    "date": {
      "alias": "date";
      "required": true;
      "isSignal": true;
    };
    "withHours": {
      "alias": "withHours";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
export declare class TitleComponent {
  /**
   * Title level
   * Higher value means lower title size
   */
  level: import("@angular/core").InputSignal<1 | 2 | 3 | 4 | 5 | 6>;
  /**
   * Title theme
   * If set to true, title will be themed with CSS
   */
  isTheme: import("@angular/core").InputSignal<boolean>;
  isBold: import("@angular/core").InputSignal<boolean>;
  icon: import("@angular/core").InputSignal<string | undefined>;
  constructor();
  static ɵfac: i0.ɵɵFactoryDeclaration<TitleComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TitleComponent, "ta-title", never, {
    "level": {
      "alias": "level";
      "required": false;
      "isSignal": true;
    };
    "isTheme": {
      "alias": "isTheme";
      "required": false;
      "isSignal": true;
    };
    "isBold": {
      "alias": "isBold";
      "required": false;
      "isSignal": true;
    };
    "icon": {
      "alias": "icon";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, ["*"], true, never>;
}
declare enum ENotificationCode {
  none = 0,
  error = 1,
  warning = 2,
  information = 3,
  success = 4
}
export declare class ToastComponent {
  code: import("@angular/core").InputSignal<ENotificationCode>;
  readonly getTypeClass: (code: ENotificationCode) => "danger" | "warning" | "info" | "success" | "";
  static ɵfac: i0.ɵɵFactoryDeclaration<ToastComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ToastComponent, "ta-toast", never, {
    "code": {
      "alias": "code";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, ["*"], true, never>;
}
export declare class ToggleCardComponent {
  title: import("@angular/core").InputSignal<string>;
  description: import("@angular/core").InputSignal<string | undefined>;
  icon: import("@angular/core").InputSignal<string | undefined>;
  isActive: import("@angular/core").InputSignal<boolean>;
  disabled: import("@angular/core").InputSignal<boolean>;
  toggle: import("@angular/core").OutputEmitterRef<boolean>;
  onToggle(): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<ToggleCardComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ToggleCardComponent, "ta-toggle-card", never, {
    "title": {
      "alias": "title";
      "required": false;
      "isSignal": true;
    };
    "description": {
      "alias": "description";
      "required": false;
      "isSignal": true;
    };
    "icon": {
      "alias": "icon";
      "required": false;
      "isSignal": true;
    };
    "isActive": {
      "alias": "isActive";
      "required": false;
      "isSignal": true;
    };
    "disabled": {
      "alias": "disabled";
      "required": false;
      "isSignal": true;
    };
  }, {
    "toggle": "toggle";
  }, never, never, true, never>;
}
/**
 * - `unsupported` : l'API manque et rien n'y changera → le composant ne rend rien ;
 * - `install` : iOS hors écran d'accueil → consigne d'installation ;
 * - `denied` : permission refusée → consigne pour la réactiver dans les réglages ;
 * - `active` : permission accordée et abonnement enregistré ;
 * - `ask` : bouton « Activer sur cet appareil ».
 */
export type WebPushCardState = 'unsupported' | 'install' | 'denied' | 'active' | 'ask';
export declare class WebPushCardComponent extends TaBaseComponent {
  /** Résultat de la demande de permission, après le clic. */
  enabled: import("@angular/core").OutputEmitterRef<WebPushPermission>;
  readonly push: TaWebPushService;
  readonly busy: import("@angular/core").WritableSignal<boolean>;
  readonly failed: import("@angular/core").WritableSignal<boolean>;
  readonly state: import("@angular/core").Signal<WebPushCardState>;
  constructor();
  onEnable(): Promise<void>;
  static ɵfac: i0.ɵɵFactoryDeclaration<WebPushCardComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<WebPushCardComponent, "ta-web-push-card", never, {}, {
    "enabled": "enabled";
  }, never, never, true, never>;
}
/** `brand` : marque pleine ; `highlight` : secondaire de marque ; `surface` : neutre ; `invert` : translucide sur fond sombre. */
export type TrigramTone = 'brand' | 'highlight' | 'surface' | 'invert';
export declare class TrigramComponent {
  /**
   * Text to display in trigram
   */
  value: import("@angular/core").InputSignal<string | null>;
  /**
   * Size of trigram
   */
  size: import("@angular/core").InputSignal<number>;
  /** `squircle` : carré arrondi. */
  shape: import("@angular/core").InputSignal<"circle" | "squircle">;
  tone: import("@angular/core").InputSignal<TrigramTone>;
  constructor();
  getClasses(): string[];
  getFontSize(): number;
  static ɵfac: i0.ɵɵFactoryDeclaration<TrigramComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TrigramComponent, "ta-trigram", never, {
    "value": {
      "alias": "value";
      "required": true;
      "isSignal": true;
    };
    "size": {
      "alias": "size";
      "required": false;
      "isSignal": true;
    };
    "shape": {
      "alias": "shape";
      "required": false;
      "isSignal": true;
    };
    "tone": {
      "alias": "tone";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
export declare class TypedMessageComponent {
  text: import("@angular/core").InputSignal<string>;
  type: import("@angular/core").InputSignal<MessageLevel>;
  readonly icon: import("@angular/core").Signal<"" | "error_outline" | "check_circle_outline" | "help_outline" | "warning_amber">;
  constructor();
  static ɵfac: i0.ɵɵFactoryDeclaration<TypedMessageComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TypedMessageComponent, "ta-typed-message", never, {
    "text": {
      "alias": "text";
      "required": true;
      "isSignal": true;
    };
    "type": {
      "alias": "type";
      "required": true;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
export interface UserLogoData {
  firstname: string;
  lastname: string;
  picture?: string;
}
export declare class UserLogoComponent {
  user: import("@angular/core").InputSignal<UserLogoData>;
  /**
   * Size of user logo desired
   */
  size: import("@angular/core").InputSignal<TaSizes>;
  forcedSize: import("@angular/core").InputSignal<number | undefined>;
  /** Repli sans photo : `initials` (prénom + nom) ou trigramme. */
  defaultType: import("@angular/core").InputSignal<"font" | "trigram" | "initials">;
  /** Forme et teinte du repli textuel. */
  shape: import("@angular/core").InputSignal<"circle" | "squircle">;
  tone: import("@angular/core").InputSignal<TrigramTone>;
  readonly sizeValue: import("@angular/core").Signal<number | undefined>;
  getTrigram(): string;
  getInitials(): string;
  private _trigram;
  static ɵfac: i0.ɵɵFactoryDeclaration<UserLogoComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<UserLogoComponent, "ta-user-logo", never, {
    "user": {
      "alias": "user";
      "required": true;
      "isSignal": true;
    };
    "size": {
      "alias": "size";
      "required": false;
      "isSignal": true;
    };
    "forcedSize": {
      "alias": "forcedSize";
      "required": false;
      "isSignal": true;
    };
    "defaultType": {
      "alias": "defaultType";
      "required": false;
      "isSignal": true;
    };
    "shape": {
      "alias": "shape";
      "required": false;
      "isSignal": true;
    };
    "tone": {
      "alias": "tone";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
export declare class UsersListComponent {
  users: import("@angular/core").InputSignal<Observable<UserLogoData[]>>;
  static ɵfac: i0.ɵɵFactoryDeclaration<UsersListComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<UsersListComponent, "ta-users-list", never, {
    "users": {
      "alias": "users";
      "required": true;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
export declare class BannerComponent extends TaBaseComponent {
  inline: import("@angular/core").InputSignal<boolean>;
  message: import("@angular/core").InputSignal<string>;
  type: import("@angular/core").InputSignal<ColorType>;
  constructor();
  getClasses(): Record<string, boolean>;
  static ɵfac: i0.ɵɵFactoryDeclaration<BannerComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BannerComponent, "ta-banner", never, {
    "inline": {
      "alias": "inline";
      "required": false;
      "isSignal": true;
    };
    "message": {
      "alias": "message";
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
interface IProfileData {
  title?: {
    main?: string;
    second?: string;
    sub?: string;
  };
  phoneNumber?: string;
  email?: string;
}
export declare class InlineProfileDataComponent {
  profile: import("@angular/core").InputSignal<IProfileData>;
  userLogo: import("@angular/core").InputSignal<{
    user: UserLogoData;
    size?: TaSizes;
  } | null | undefined>;
  static ɵfac: i0.ɵɵFactoryDeclaration<InlineProfileDataComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<InlineProfileDataComponent, "ta-inline-profile-data", never, {
    "profile": {
      "alias": "profile";
      "required": true;
      "isSignal": true;
    };
    "userLogo": {
      "alias": "userLogo";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
export type BenefitType = 'success' | 'warning' | 'error';
export interface BenefitConfig {
  icon: string;
  backgroundColor: string;
  borderColor: string;
  iconColor: string;
}
export declare class BenefitItemComponent {
  type: import("@angular/core").InputSignal<ColorType>;
  text: import("@angular/core").InputSignal<string>;
  protected config: BenefitConfig;
  protected isInitialized: boolean;
  cssClasses(): ColorType[];
  icon(): "warning" | "error" | "check";
  static ɵfac: i0.ɵɵFactoryDeclaration<BenefitItemComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<BenefitItemComponent, "ta-benefit-item", never, {
    "type": {
      "alias": "type";
      "required": false;
      "isSignal": true;
    };
    "text": {
      "alias": "text";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
export interface Address {
  id: string;
  street: string;
  number: string;
  city: string;
  zipCode: string;
  country?: string;
  floor: string;
}
export declare class AddressComponent {
  address: import("@angular/core").InputSignal<Address>;
  private readonly _locale;
  countryName: import("@angular/core").Signal<string>;
  static ɵfac: i0.ɵɵFactoryDeclaration<AddressComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<AddressComponent, "ta-address", never, {
    "address": {
      "alias": "address";
      "required": true;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
export interface SwiperData {
  visible$: Observable<boolean>;
  key: string;
}
export declare class SwiperComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<SwiperComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SwiperComponent, "ta-swiper", never, {}, {}, never, ["*"], true, never>;
}
export declare class LayoutContentComponent {
  autoHeight: import("@angular/core").InputSignal<boolean>;
  constructor();
  static ɵfac: i0.ɵɵFactoryDeclaration<LayoutContentComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LayoutContentComponent, "ta-layout-content", never, {
    "autoHeight": {
      "alias": "autoHeight";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, ["*"], true, never>;
}
export declare class LayoutTitleComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<LayoutTitleComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LayoutTitleComponent, "ta-layout-title", never, {}, {}, never, ["*"], true, never>;
}
type Panel = 'left' | 'right' | 'center';
export declare class LayoutFlexComponent extends TaBaseComponent {
  allowClose: import("@angular/core").InputSignal<boolean>;
  constructor();
  readonly view: import("@angular/core").WritableSignal<Panel[]>;
  state(panel: Panel): TaState;
  onlyOne(): boolean;
  has(panel: Panel): boolean;
  toggle(panel: Panel): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<LayoutFlexComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LayoutFlexComponent, "ta-layout-flex", never, {
    "allowClose": {
      "alias": "allowClose";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, ["[header-left]", "[header-center]", "[header-right]", "[left]", "[center]", "[right]"], true, never>;
}
export declare class LayoutHeaderComponent {
  constructor();
  static ɵfac: i0.ɵɵFactoryDeclaration<LayoutHeaderComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LayoutHeaderComponent, "ta-layout-header", never, {}, {}, never, ["*"], true, never>;
}
export declare class LayoutHeaderDefaultComponent extends TaBaseComponent {
  showBack: import("@angular/core").InputSignal<boolean>;
  menuTemplate: import("@angular/core").InputSignal<TemplateRef<any> | undefined>;
  title: import("@angular/core").InputSignal<string | undefined>;
  backEvent: import("@angular/core").OutputEmitterRef<void>;
  constructor();
  showBackAction(): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<LayoutHeaderDefaultComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LayoutHeaderDefaultComponent, "ta-layout-header-default", never, {
    "showBack": {
      "alias": "showBack";
      "required": false;
      "isSignal": true;
    };
    "menuTemplate": {
      "alias": "menuTemplate";
      "required": false;
      "isSignal": true;
    };
    "title": {
      "alias": "title";
      "required": false;
      "isSignal": true;
    };
  }, {
    "backEvent": "backEvent";
  }, never, never, true, never>;
}
interface UserLogoNaming {
  name: string;
  firstName: string | null;
  trigram: string;
}
export declare class LayoutHeaderLogoComponent extends TaBaseComponent {
  profile: import("@angular/core").InputSignal<{
    template: TemplateRef<any>;
    user: {
      profilePictureUrl?: string;
      naming: UserLogoNaming | null;
    };
  } | null>;
  notificationTemplate: import("@angular/core").InputSignal<TemplateRef<any> | null>;
  askClosing$: import("@angular/core").InputSignal<Observable<null> | undefined>;
  isProfileOpen: import("@angular/core").WritableSignal<boolean>;
  isNotifOpen: import("@angular/core").WritableSignal<boolean>;
  constructor();
  userInfo(): {
    profilePictureUrl?: string;
    naming: UserLogoNaming | null;
  };
  goToHome(): void;
  openProfile(): void;
  openNotification(): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<LayoutHeaderLogoComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LayoutHeaderLogoComponent, "ta-layout-header-logo", never, {
    "profile": {
      "alias": "profile";
      "required": false;
      "isSignal": true;
    };
    "notificationTemplate": {
      "alias": "notificationTemplate";
      "required": false;
      "isSignal": true;
    };
    "askClosing$": {
      "alias": "askClosing$";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
export declare class LayoutSideCtaComponent {
  background: import("@angular/core").InputSignal<boolean>;
  rounded: import("@angular/core").InputSignal<boolean>;
  constructor();
  static ɵfac: i0.ɵɵFactoryDeclaration<LayoutSideCtaComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LayoutSideCtaComponent, "ta-layout-side-cta", never, {
    "background": {
      "alias": "background";
      "required": false;
      "isSignal": true;
    };
    "rounded": {
      "alias": "rounded";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, ["*"], true, never>;
}
export declare class LayoutSideComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<LayoutSideComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LayoutSideComponent, "ta-layout-side", never, {}, {}, never, ["ta-layout-side-content", "ta-layout-side-cta"], true, never>;
}
export declare class LayoutSideContentComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<LayoutSideContentComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LayoutSideContentComponent, "ta-layout-side-content", never, {}, {}, never, ["*"], true, never>;
}
export declare class LayoutNavComponent {
  constructor();
  static ɵfac: i0.ɵɵFactoryDeclaration<LayoutNavComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LayoutNavComponent, "ta-layout-nav", never, {}, {}, never, ["*"], true, never>;
}
export declare class LayoutPanelComponent {
  constructor();
  static ɵfac: i0.ɵɵFactoryDeclaration<LayoutPanelComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LayoutPanelComponent, "ta-layout-panel", never, {}, {}, never, ["*"], true, never>;
}
export declare class LayoutFullPanelComponent extends TaBaseComponent {
  width: import("@angular/core").InputSignal<string>;
  title: import("@angular/core").InputSignal<string>;
  closeEvent: import("@angular/core").OutputEmitterRef<void>;
  constructor();
  askClose(): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<LayoutFullPanelComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LayoutFullPanelComponent, "ta-layout-full-panel", never, {
    "width": {
      "alias": "width";
      "required": false;
      "isSignal": true;
    };
    "title": {
      "alias": "title";
      "required": false;
      "isSignal": true;
    };
  }, {
    "closeEvent": "closeEvent";
  }, never, ["[panel-content]", "[panel-footer]"], true, never>;
}
export type ModalSize = 'fullscreen' | 'large' | 'medium' | 'small';
/** `surface` : en-tête clair avec filet ; `brand` : bandeau de marque plein, pour les modales bloquantes. */
export type ModalTone = 'surface' | 'brand';
export declare class TaModalComponent extends TaBaseComponent {
  open: import("@angular/core").InputSignal<boolean>;
  size: import("@angular/core").InputSignal<ModalSize | undefined>;
  title: import("@angular/core").InputSignal<string>;
  /** Surtitre en capitales, au-dessus du titre. */
  overline: import("@angular/core").InputSignal<string>;
  tone: import("@angular/core").InputSignal<ModalTone>;
  /** Masque la croix ; la modale projette alors sa propre action dans `[modal-header-action]`. */
  showClose: import("@angular/core").InputSignal<boolean>;
  closeOnBackdrop: import("@angular/core").InputSignal<boolean>;
  contentFit: import("@angular/core").InputSignal<boolean>;
  closeEvent: import("@angular/core").OutputEmitterRef<void>;
  constructor();
  containerClass(): string;
  close(): void;
  onBackdropClick(): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<TaModalComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TaModalComponent, "ta-modal", never, {
    "open": {
      "alias": "open";
      "required": true;
      "isSignal": true;
    };
    "size": {
      "alias": "size";
      "required": false;
      "isSignal": true;
    };
    "title": {
      "alias": "title";
      "required": false;
      "isSignal": true;
    };
    "overline": {
      "alias": "overline";
      "required": false;
      "isSignal": true;
    };
    "tone": {
      "alias": "tone";
      "required": false;
      "isSignal": true;
    };
    "showClose": {
      "alias": "showClose";
      "required": false;
      "isSignal": true;
    };
    "closeOnBackdrop": {
      "alias": "closeOnBackdrop";
      "required": false;
      "isSignal": true;
    };
    "contentFit": {
      "alias": "contentFit";
      "required": false;
      "isSignal": true;
    };
  }, {
    "closeEvent": "closeEvent";
  }, never, ["[modal-header-action]", "[modal-content]", "[modal-footer]"], true, never>;
}
export declare class LayoutWithBottomNavComponent extends TaBaseComponent implements AfterViewChecked {
  type: import("@angular/core").InputSignal<string>;
  private readonly _bottomNav;
  private readonly _layoutContent;
  private _sharedMenu;
  isMinimized$: import("rxjs").Observable<boolean>;
  constructor();
  ngAfterViewChecked(): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<LayoutWithBottomNavComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LayoutWithBottomNavComponent, "ta-layout-with-bottom-nav", never, {
    "type": {
      "alias": "type";
      "required": true;
      "isSignal": true;
    };
  }, {}, never, ["*", "ta-layout-nav"], true, never>;
}
export declare class LayoutWithPanelComponent implements OnChanges, AfterViewInit {
  open: import("@angular/core").InputSignal<boolean>;
  drawer: import("@angular/core").Signal<MatDrawer | undefined>;
  constructor();
  ngAfterViewInit(): void;
  ngOnChanges(changes: SimpleChanges): void;
  manageDrawer(): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<LayoutWithPanelComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LayoutWithPanelComponent, "ta-layout-with-panel", never, {
    "open": {
      "alias": "open";
      "required": true;
      "isSignal": true;
    };
  }, {}, never, ["ta-layout-panel", "ta-layout-content"], true, never>;
}
/** Racine d'une page : en-tête, titre, contenu, navigation basse. */
export declare class LayoutPageComponent {
  /** Étire la page sur la hauteur de la fenêtre, navigation basse en bas. */
  fullHeight: import("@angular/core").InputSignal<boolean>;
  /** Contenu pleine largeur, hors colonne du gabarit. */
  bleed: import("@angular/core").InputSignal<boolean>;
  static ɵfac: i0.ɵɵFactoryDeclaration<LayoutPageComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LayoutPageComponent, "ta-layout-page", never, {
    "fullHeight": {
      "alias": "fullHeight";
      "required": false;
      "isSignal": true;
    };
    "bleed": {
      "alias": "bleed";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, ["ta-layout-header", "ta-layout-title", "*", "ta-layout-nav"], true, never>;
}
export type ModalStyle = 'full' | 'big' | 'classic' | 'small';
export declare class LayoutModalComponent extends TaBaseComponent {
  style: import("@angular/core").InputSignal<ModalStyle>;
  title: import("@angular/core").InputSignal<string>;
  showClose: import("@angular/core").InputSignal<boolean>;
  closeEvent: import("@angular/core").OutputEmitterRef<void>;
  constructor();
  close(): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<LayoutModalComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LayoutModalComponent, "ta-layout-modal", never, {
    "style": {
      "alias": "style";
      "required": false;
      "isSignal": true;
    };
    "title": {
      "alias": "title";
      "required": false;
      "isSignal": true;
    };
    "showClose": {
      "alias": "showClose";
      "required": false;
      "isSignal": true;
    };
  }, {
    "closeEvent": "closeEvent";
  }, never, ["*"], true, never>;
}
export interface TemplateModalContainerData {
  template: TemplateRef<any>;
  askClosing$?: Observable<null>;
  style?: ModalStyle;
}
export declare class TemplateModalContainerComponent extends TaBaseComponent {
  open: import("@angular/core").InputSignal<boolean>;
  template: import("@angular/core").InputSignal<TemplateRef<any> | null>;
  style: import("@angular/core").InputSignal<ModalStyle>;
  askClosing$: import("@angular/core").InputSignal<Observable<null> | undefined>;
  closeEvent: import("@angular/core").OutputEmitterRef<void>;
  modalSize(): "small" | "medium" | "large" | "fullscreen";
  constructor();
  static ɵfac: i0.ɵɵFactoryDeclaration<TemplateModalContainerComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TemplateModalContainerComponent, "ta-template-modal-container", never, {
    "open": {
      "alias": "open";
      "required": true;
      "isSignal": true;
    };
    "template": {
      "alias": "template";
      "required": false;
      "isSignal": true;
    };
    "style": {
      "alias": "style";
      "required": false;
      "isSignal": true;
    };
    "askClosing$": {
      "alias": "askClosing$";
      "required": false;
      "isSignal": true;
    };
  }, {
    "closeEvent": "closeEvent";
  }, never, never, true, never>;
}
export declare class LayoutNotFoundComponent extends TaBaseComponent {
  constructor();
  goToHome(): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<LayoutNotFoundComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LayoutNotFoundComponent, "ta-layout-not-found", never, {}, {}, never, never, true, never>;
}
export declare class CardComponent {
  highlight: import("@angular/core").InputSignal<boolean>;
  /** Carte navy : surface inversée, chiffres et actions en jaune. */
  invert: import("@angular/core").InputSignal<boolean>;
  shadow: import("@angular/core").InputSignal<boolean>;
  /**
   * Carte en retrait : surface et texte atténués, image désaturée. Pour un élément qui reste
   * listé mais n'est plus actif — il se lit encore, il ne s'impose plus.
   */
  muted: import("@angular/core").InputSignal<boolean>;
  fullHeight: import("@angular/core").InputSignal<boolean>;
  noContent: import("@angular/core").InputSignal<boolean>;
  directionCard: import("@angular/core").InputSignal<"vertical" | "horizontal" | null>;
  isNew: import("@angular/core").InputSignal<boolean>;
  click: import("@angular/core").OutputEmitterRef<any>;
  readonly hasHandler: import("@angular/core").WritableSignal<boolean>;
  ngOnInit(): void;
  constructor();
  clickTrigger(): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<CardComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CardComponent, "ta-card", never, {
    "highlight": {
      "alias": "highlight";
      "required": false;
      "isSignal": true;
    };
    "invert": {
      "alias": "invert";
      "required": false;
      "isSignal": true;
    };
    "shadow": {
      "alias": "shadow";
      "required": false;
      "isSignal": true;
    };
    "muted": {
      "alias": "muted";
      "required": false;
      "isSignal": true;
    };
    "fullHeight": {
      "alias": "fullHeight";
      "required": false;
      "isSignal": true;
    };
    "noContent": {
      "alias": "noContent";
      "required": false;
      "isSignal": true;
    };
    "directionCard": {
      "alias": "directionCard";
      "required": false;
      "isSignal": true;
    };
    "isNew": {
      "alias": "isNew";
      "required": false;
      "isSignal": true;
    };
  }, {
    "click": "click";
  }, never, ["ta-card-image", "ta-card-header", "ta-card-content", "ta-card-cta"], true, never>;
}
export declare class DashboardCardComponent {
  icon: import("@angular/core").InputSignal<string>;
  static ɵfac: i0.ɵɵFactoryDeclaration<DashboardCardComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DashboardCardComponent, "ta-dashboard-card", never, {
    "icon": {
      "alias": "icon";
      "required": true;
      "isSignal": true;
    };
  }, {}, never, ["ta-card-title", "ta-card-subtitle", "*"], true, never>;
}
export declare class CardContentComponent {
  constructor();
  static ɵfac: i0.ɵɵFactoryDeclaration<CardContentComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CardContentComponent, "ta-card-content", never, {}, {}, never, ["*"], true, never>;
}
export declare class CardCtaComponent {
  constructor();
  static ɵfac: i0.ɵɵFactoryDeclaration<CardCtaComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CardCtaComponent, "ta-card-cta", never, {}, {}, never, ["*"], true, never>;
}
export declare class CardImageComponent {
  src: import("@angular/core").InputSignal<string>;
  constructor();
  static ɵfac: i0.ɵɵFactoryDeclaration<CardImageComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CardImageComponent, "ta-card-image", never, {
    "src": {
      "alias": "src";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, ["[imageOverlayStart]", "[imageOverlayEnd]"], true, never>;
}
export declare class CardHeaderComponent {
  constructor();
  static ɵfac: i0.ɵɵFactoryDeclaration<CardHeaderComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CardHeaderComponent, "ta-card-header", never, {}, {}, never, ["ta-card-tag", "ta-card-title", "ta-card-subtitle"], true, never>;
}
export declare class CardSubtitleComponent {
  constructor();
  static ɵfac: i0.ɵɵFactoryDeclaration<CardSubtitleComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CardSubtitleComponent, "ta-card-subtitle", never, {}, {}, never, ["*"], true, never>;
}
export declare class CardTagComponent {
  constructor();
  static ɵfac: i0.ɵɵFactoryDeclaration<CardTagComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CardTagComponent, "ta-card-tag", never, {}, {}, never, ["*"], true, never>;
}
export declare class CardTitleComponent {
  constructor();
  static ɵfac: i0.ɵɵFactoryDeclaration<CardTitleComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CardTitleComponent, "ta-card-title", never, {}, {}, never, ["*"], true, never>;
}
export type ModalParameter = {
  title?: string;
  subtitle?: string;
};
/** Demande confirmation avant l'action : `modal` interrompt, `inline` remplace le déclencheur par un encart. */
export declare class ContainerValidationComponent extends TaBaseComponent {
  disabled: import("@angular/core").InputSignal<boolean>;
  title: import("@angular/core").InputSignal<string>;
  subtitle: import("@angular/core").InputSignal<string>;
  variant: import("@angular/core").InputSignal<"modal" | "inline">;
  validated: import("@angular/core").OutputEmitterRef<void>;
  isModalOpen: import("@angular/core").WritableSignal<boolean>;
  readonly isInlineOpen: import("@angular/core").Signal<boolean>;
  constructor();
  openModal(): void;
  onNoClick(): void;
  onYesClick(): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<ContainerValidationComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ContainerValidationComponent, "ta-container-validation", never, {
    "disabled": {
      "alias": "disabled";
      "required": false;
      "isSignal": true;
    };
    "title": {
      "alias": "title";
      "required": false;
      "isSignal": true;
    };
    "subtitle": {
      "alias": "subtitle";
      "required": false;
      "isSignal": true;
    };
    "variant": {
      "alias": "variant";
      "required": false;
      "isSignal": true;
    };
  }, {
    "validated": "validated";
  }, never, ["*"], true, never>;
}
/** Confirmation Oui/Non : `confirm(true)` sur Oui, `dismiss()` sur Non ou fermeture. */
export declare class ValidationModal extends TaBaseModal<ModalParameter | undefined, boolean> {
  readonly title: import("@angular/core").Signal<string>;
  readonly subtitle: import("@angular/core").Signal<string>;
  constructor();
  onNoClick(): void;
  onYesClick(): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<ValidationModal, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ValidationModal, "ta-validation-modal", never, {}, {}, never, never, true, never>;
}
/** `filled` : encart plein ; `dashed` : contour pointillé sur fond de carte. */
export type EmptyVariant = 'filled' | 'dashed';
export declare class EmptyComponent extends TaBaseComponent {
  isEmpty: import("@angular/core").InputSignal<boolean>;
  variant: import("@angular/core").InputSignal<EmptyVariant>;
  isLight: import("@angular/core").InputSignal<boolean>;
  showMessage: import("@angular/core").InputSignal<boolean>;
  text: import("@angular/core").InputSignal<string>;
  subtitle: import("@angular/core").InputSignal<string>;
  emptyIcon: import("@angular/core").InputSignal<string>;
  iconSize: import("@angular/core").InputSignal<TaSizes>;
  constructor();
  static ɵfac: i0.ɵɵFactoryDeclaration<EmptyComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<EmptyComponent, "ta-empty", never, {
    "isEmpty": {
      "alias": "isEmpty";
      "required": false;
      "isSignal": true;
    };
    "variant": {
      "alias": "variant";
      "required": false;
      "isSignal": true;
    };
    "isLight": {
      "alias": "isLight";
      "required": false;
      "isSignal": true;
    };
    "showMessage": {
      "alias": "showMessage";
      "required": false;
      "isSignal": true;
    };
    "text": {
      "alias": "text";
      "required": false;
      "isSignal": true;
    };
    "subtitle": {
      "alias": "subtitle";
      "required": false;
      "isSignal": true;
    };
    "emptyIcon": {
      "alias": "emptyIcon";
      "required": false;
      "isSignal": true;
    };
    "iconSize": {
      "alias": "iconSize";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, ["[emptyAction]", "*"], true, never>;
}
export declare class ErrorComponent extends TaBaseComponent {
  message: import("@angular/core").InputSignal<string>;
  code: import("@angular/core").InputSignal<number>;
  showRetry: import("@angular/core").InputSignal<boolean>;
  retryLabel: import("@angular/core").InputSignal<string>;
  retry: import("@angular/core").OutputEmitterRef<void>;
  onRetry(): void;
  constructor();
  static ɵfac: i0.ɵɵFactoryDeclaration<ErrorComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ErrorComponent, "ta-error", never, {
    "message": {
      "alias": "message";
      "required": false;
      "isSignal": true;
    };
    "code": {
      "alias": "code";
      "required": false;
      "isSignal": true;
    };
    "showRetry": {
      "alias": "showRetry";
      "required": false;
      "isSignal": true;
    };
    "retryLabel": {
      "alias": "retryLabel";
      "required": false;
      "isSignal": true;
    };
  }, {
    "retry": "retry";
  }, never, ["*"], true, never>;
}
type Placeholder = {
  type: "container" | "row" | "col" | "item" | "picture" | "avatar";
  children?: Placeholder[];
  gridSize?: number;
  attributes?: ("big" | "empty" | "block" | "no-shadow")[];
  repeat: number;
};
type PlaceholderConfig = "default" | "cardList" | "detail" | "fileList";
export type LoaderSize = 'sm' | 'md' | 'lg';
export declare class LoaderComponent {
  isLoading: import("@angular/core").InputSignal<boolean>;
  skeleton: import("@angular/core").InputSignal<PlaceholderConfig | null>;
  size: import("@angular/core").InputSignal<TaSizes>;
  text: import("@angular/core").InputSignal<string>;
  constructor();
  getPlaceholder(): Placeholder;
  static ɵfac: i0.ɵɵFactoryDeclaration<LoaderComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<LoaderComponent, "ta-loader", never, {
    "isLoading": {
      "alias": "isLoading";
      "required": false;
      "isSignal": true;
    };
    "skeleton": {
      "alias": "skeleton";
      "required": false;
      "isSignal": true;
    };
    "size": {
      "alias": "size";
      "required": false;
      "isSignal": true;
    };
    "text": {
      "alias": "text";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, ["*"], true, never>;
}
export declare class SwiperLightComponent extends TaBaseComponent implements OnInit {
  items: import("@angular/core").InputSignal<any[]>;
  template: import("@angular/core").InputSignal<TemplateRef<any>>;
  swiperClasses: import("@angular/core").InputSignal<string>;
  containerClasses: import("@angular/core").InputSignal<string | undefined>;
  forced: import("@angular/core").InputSignal<boolean>;
  readonly classes: import("@angular/core").WritableSignal<string>;
  private _deviceInfoService;
  constructor();
  ngOnInit(): void;
  track: (_: any, item: any) => any;
  static ɵfac: i0.ɵɵFactoryDeclaration<SwiperLightComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SwiperLightComponent, "ta-swiper-light", never, {
    "items": {
      "alias": "items";
      "required": true;
      "isSignal": true;
    };
    "template": {
      "alias": "template";
      "required": true;
      "isSignal": true;
    };
    "swiperClasses": {
      "alias": "swiperClasses";
      "required": false;
      "isSignal": true;
    };
    "containerClasses": {
      "alias": "containerClasses";
      "required": false;
      "isSignal": true;
    };
    "forced": {
      "alias": "forced";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
/** `row` : libellé | valeur ; `stack` : libellé au-dessus ; `fact` : icône, valeur, libellé. */
export type DataGridOrientation = 'row' | 'stack' | 'fact';
/** Grille libellé / valeur ; les items lisent l'orientation via `:host-context()`. */
export declare class DataGridComponent {
  /** Colonnes en desktop (1 à 4). */
  columns: import("@angular/core").InputSignal<1 | 2 | 3 | 4>;
  orientation: import("@angular/core").InputSignal<DataGridOrientation>;
  getClass(): string;
  static ɵfac: i0.ɵɵFactoryDeclaration<DataGridComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DataGridComponent, "ta-data-grid", never, {
    "columns": {
      "alias": "columns";
      "required": false;
      "isSignal": true;
    };
    "orientation": {
      "alias": "orientation";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, ["*"], true, never>;
}
/** Cellule de `ta-data-grid` : un libellé, une valeur projetée. */
export declare class DataGridItemComponent {
  /** Icône affichée avant le libellé. */
  icon: import("@angular/core").InputSignal<string | undefined>;
  label: import("@angular/core").InputSignal<string>;
  static ɵfac: i0.ɵɵFactoryDeclaration<DataGridItemComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<DataGridItemComponent, "ta-data-grid-item", never, {
    "icon": {
      "alias": "icon";
      "required": false;
      "isSignal": true;
    };
    "label": {
      "alias": "label";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, ["*"], true, never>;
}
export declare class ListElementComponent {
  withSeparator: import("@angular/core").InputSignal<boolean>;
  /** Signale l'élément courant par un filet jaune sur le bord gauche. */
  highlight: import("@angular/core").InputSignal<boolean>;
  flexColumn: import("@angular/core").InputSignal<boolean>;
  action: import("@angular/core").OutputEmitterRef<void>;
  static ɵfac: i0.ɵɵFactoryDeclaration<ListElementComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ListElementComponent, "ta-list-element", never, {
    "withSeparator": {
      "alias": "withSeparator";
      "required": false;
      "isSignal": true;
    };
    "highlight": {
      "alias": "highlight";
      "required": false;
      "isSignal": true;
    };
    "flexColumn": {
      "alias": "flexColumn";
      "required": false;
      "isSignal": true;
    };
  }, {
    "action": "action";
  }, never, ["ta-list-title", "ta-list-sub-title", "ta-list-tag", "ta-list-extra-information"], true, never>;
}
export declare class ListContainerComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ListContainerComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ListContainerComponent, "ta-list-container", never, {}, {}, never, ["*"], true, never>;
}
export declare class ListSubTitleComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ListSubTitleComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ListSubTitleComponent, "ta-list-sub-title", never, {}, {}, never, ["*"], true, never>;
}
export declare class ListTagComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ListTagComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ListTagComponent, "ta-list-tag", never, {}, {}, never, ["*"], true, never>;
}
export declare class ListTitleComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ListTitleComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ListTitleComponent, "ta-list-title", never, {}, {}, never, ["*"], true, never>;
}
export declare class ListExtraInformationComponent {
  static ɵfac: i0.ɵɵFactoryDeclaration<ListExtraInformationComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<ListExtraInformationComponent, "ta-list-extra-information", never, {}, {}, never, ["*"], true, never>;
}
export declare class TaDefaultPanelComponent {
  templateRef: TemplateRef<any>;
  maxHeight: number;
  template: import("@angular/core").InputSignal<TemplateRef<any> | undefined>;
  constructor(templateRef: TemplateRef<any>, maxHeight: number);
  static ɵfac: i0.ɵɵFactoryDeclaration<TaDefaultPanelComponent, [{
    optional: true;
  }, {
    optional: true;
  }]>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TaDefaultPanelComponent, "ta-default-panel", never, {
    "template": {
      "alias": "template";
      "required": false;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
export declare const MENU_TEMPLATE: InjectionToken<TemplateRef<any>>;
export declare const MENU_MAX_HEIGHT: InjectionToken<number>;
export interface OverlayMenuConfig<T = any> {
  menuComponent?: Type<T>;
  triggerElement?: HTMLElement;
  template?: TemplateRef<any>;
  onClose?: () => void;
  matchTriggerWidth?: boolean;
  positions?: ConnectedPosition[];
  offsetX?: number;
  offsetY?: number;
  maxHeight?: number;
  manualTrigger?: boolean;
}
export declare class TaOverlayService extends TaBaseService {
  private _overlayRef?;
  private _onCloseCallback?;
  private readonly _onCloseSubject;
  readonly onClose$: import("rxjs").Observable<void>;
  private _overlay;
  private _injector;
  private readonly defaultPositions;
  constructor();
  openMenu<T>(config: OverlayMenuConfig<T>): void;
  closeMenu(): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<TaOverlayService, never>;
  static ɵprov: i0.ɵɵInjectableDeclaration<any>;
}
export declare class TaOverlayPanelComponent extends TaBaseComponent implements AfterViewInit {
  triggerTpl: import("@angular/core").Signal<TemplateRef<unknown> | undefined>;
  contentTpl: import("@angular/core").Signal<TemplateRef<unknown> | undefined>;
  triggerHostRef: import("@angular/core").Signal<ElementRef<HTMLElement>>;
  panelConfig: import("@angular/core").InputSignal<OverlayMenuConfig<any>>;
  position: import("@angular/core").InputSignal<"default" | "right">;
  closed: import("@angular/core").OutputEmitterRef<void>;
  private _configWithDefaults;
  private _overlayService;
  constructor();
  ngAfterViewInit(): void;
  open(manual?: boolean): void;
  close(): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<TaOverlayPanelComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TaOverlayPanelComponent, "ta-overlay-panel", never, {
    "panelConfig": {
      "alias": "panelConfig";
      "required": true;
      "isSignal": true;
    };
    "position": {
      "alias": "position";
      "required": false;
      "isSignal": true;
    };
  }, {
    "closed": "closed";
  }, ["triggerTpl", "contentTpl"], never, true, never>;
}
export declare class TaTranslationUI extends TaLazyTranslationService {
  constructor();
  static ɵfac: i0.ɵɵFactoryDeclaration<TaTranslationUI, never>;
  static ɵprov: i0.ɵɵInjectableDeclaration<any>;
}
export { TaOverlayService as OverlayService, TemplateModalContainerComponent as TemplateModalContainer };