import * as i0 from "@angular/core";
import { CUSTOM_ELEMENTS_SCHEMA, Component, Inject, Injectable, InjectionToken, Injector, LOCALE_ID, Optional, ViewEncapsulation, computed, contentChild, inject, input, output, signal, viewChild } from "@angular/core";
import * as i1 from "@angular/common";
import { AsyncPipe, CommonModule, DOCUMENT, DatePipe, DecimalPipe, NgClass, NgStyle, NgTemplateOutlet } from "@angular/common";
import * as i1$3 from "@ngx-translate/core";
import { TranslateModule } from "@ngx-translate/core";
import { Civility, PluralTranslatePipe, StopPropagationDirective, TaAnalyticsService, TaBaseComponent, TaBaseModal, TaSharedMenuService, createRange, extractExtension, getCountryName, isNonNullable, octetsToMo, resolveCountryCode, roundToDecimal } from "@ta/utils";
import { TaLazyTranslationService, TranslatePipe } from "@ta/translation";
import { FontIconComponent, LocalIconComponent, MaterialIconComponent, TaIconType, getFontIcon, isFontIcon, isLocalIcon } from "@ta/icons";
import { differenceInCalendarDays, intervalToDuration } from "date-fns";
import { Logger, TaBaseService } from "@ta/server";
import * as i1$2 from "@angular/material/expansion";
import { MatExpansionModule } from "@angular/material/expansion";
import { LocalStorage } from "storage-manager-js";
import { TaDeviceInfoService, TaPwaService, TaWebPushService } from "@ta/capacitor";
import * as i1$1 from "@angular/material/menu";
import { MatMenuModule } from "@angular/material/menu";
import { Subject, combineLatest, map, startWith } from "rxjs";
import { MatDrawer, MatDrawerContainer } from "@angular/material/sidenav";
import { MatProgressSpinnerModule } from "@angular/material/progress-spinner";
import { Overlay, OverlayRef } from "@angular/cdk/overlay";
import { ComponentPortal } from "@angular/cdk/portal";
var TaTreeChildrenComponent = class TaTreeChildrenComponent {
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaTreeChildrenComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "14.0.0",
			version: "22.2.6",
			type: TaTreeChildrenComponent,
			isStandalone: true,
			selector: "ta-tree-children",
			ngImport: i0,
			template: "<div class=\"children\">\n  <ng-content></ng-content>\n</div>\n",
			styles: [".children{position:relative;margin-left:var(--ta-space-xl)}.children:before{content:\"\";background-color:var(--ta-surface-brand-primary);width:2px;position:absolute;top:0;left:calc(var(--ta-space-xl) * -.5);bottom:18px}\n"]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: TaTreeChildrenComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-tree-children",
			imports: [],
			template: "<div class=\"children\">\n  <ng-content></ng-content>\n</div>\n",
			styles: [".children{position:relative;margin-left:var(--ta-space-xl)}.children:before{content:\"\";background-color:var(--ta-surface-brand-primary);width:2px;position:absolute;top:0;left:calc(var(--ta-space-xl) * -.5);bottom:18px}\n"]
		}]
	}]
});
var TaTreeContainerComponent = class TaTreeContainerComponent {
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaTreeContainerComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "14.0.0",
			version: "22.2.6",
			type: TaTreeContainerComponent,
			isStandalone: true,
			selector: "ta-tree-container",
			ngImport: i0,
			template: "<div>\n  <ng-content></ng-content>\n</div>\n",
			styles: [""]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: TaTreeContainerComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-tree-container",
			imports: [],
			template: "<div>\n  <ng-content></ng-content>\n</div>\n"
		}]
	}]
});
var TaTreeItemComponent = class TaTreeItemComponent {
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaTreeItemComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "14.0.0",
			version: "22.2.6",
			type: TaTreeItemComponent,
			isStandalone: true,
			selector: "ta-tree-item",
			ngImport: i0,
			template: "<div class=\"item\">\n  <ng-content></ng-content>\n</div>\n",
			styles: [".item{position:relative}.item:before{content:\"\";position:absolute;top:20px;left:calc(var(--ta-space-xl) * -.5);border-bottom-left-radius:5px;height:5px;width:calc(var(--ta-space-xl) * .5 - 3px);border:2px solid var(--ta-surface-brand-primary);border-top:none;border-right:none}\n"]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: TaTreeItemComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-tree-item",
			imports: [],
			template: "<div class=\"item\">\n  <ng-content></ng-content>\n</div>\n",
			styles: [".item{position:relative}.item:before{content:\"\";position:absolute;top:20px;left:calc(var(--ta-space-xl) * -.5);border-bottom-left-radius:5px;height:5px;width:calc(var(--ta-space-xl) * .5 - 3px);border:2px solid var(--ta-surface-brand-primary);border-top:none;border-right:none}\n"]
		}]
	}]
});
var TaTranslationUI = class TaTranslationUI extends TaLazyTranslationService {
	constructor() {
		super("ui");
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaTranslationUI,
			deps: [],
			target: i0.ɵɵFactoryTarget.Injectable
		});
	}
	static {
		this.ɵprov = i0.ɵɵngDeclareInjectable({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaTranslationUI,
			providedIn: "root"
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: TaTranslationUI,
	decorators: [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}],
	ctorParameters: () => []
});
var ButtonComponent = class ButtonComponent {
	constructor() {
		this.state = input("classic", ...ngDevMode ? [{ debugName: "state" }] : /* istanbul ignore next */ []);
		this.type = input("primary", ...ngDevMode ? [{ debugName: "type" }] : /* istanbul ignore next */ []);
		this.size = input("medium", ...ngDevMode ? [{ debugName: "size" }] : /* istanbul ignore next */ []);
		this.icon = input(null, ...ngDevMode ? [{ debugName: "icon" }] : /* istanbul ignore next */ []);
		this.options = input(null, ...ngDevMode ? [{ debugName: "options" }] : /* istanbul ignore next */ []);
		this.stopPropagationActivation = input(true, ...ngDevMode ? [{ debugName: "stopPropagationActivation" }] : /* istanbul ignore next */ []);
		this.action = output();
	}
	handleClick() {
		if (this.state() === "classic") this.action.emit();
	}
	getClass() {
		const css = {};
		css[this.state()] = true;
		css[this.size()] = true;
		css[this.type()] = true;
		if (this.options()?.circular === true) css["circular"] = true;
		if (this.options()?.circular === "big") css["circular big"] = true;
		if (this.options()?.circular === "small") css["circular small"] = true;
		if (this.options()?.square === true) css["square"] = true;
		if (this.options()?.square === "big") css["square big"] = true;
		if (this.options()?.square === "small") css["square small"] = true;
		if (this.options()?.class) css[this.options().class] = true;
		if (this.options()?.border === false) css["no-border"] = true;
		return css;
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: ButtonComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: ButtonComponent,
			isStandalone: true,
			selector: "ta-button",
			inputs: {
				state: {
					classPropertyName: "state",
					publicName: "state",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				type: {
					classPropertyName: "type",
					publicName: "type",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				size: {
					classPropertyName: "size",
					publicName: "size",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				icon: {
					classPropertyName: "icon",
					publicName: "icon",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				options: {
					classPropertyName: "options",
					publicName: "options",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				stopPropagationActivation: {
					classPropertyName: "stopPropagationActivation",
					publicName: "stopPropagationActivation",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			outputs: { action: "action" },
			ngImport: i0,
			template: "<button\n  appStopPropagation\n  [stopPropagationActivation]=\"this.stopPropagationActivation()\"\n  type=\"button\"\n  class=\"button pointer\"\n  [ngClass]=\"this.getClass()\"\n  (click)=\"this.handleClick()\"\n>\n  <div class=\"flex-row g-space-sm align-center\">\n    @if (this.icon()) {\n    <ta-font-icon [name]=\"this.icon()!\"></ta-font-icon>\n    }\n    <ng-content></ng-content>\n  </div>\n</button>\n",
			styles: [".button{width:100%;border:var(--ta-components-button-border-width) solid transparent;border-radius:var(--ta-components-button-radius);padding:var(--ta-components-button-padding-vertical) var(--ta-components-button-padding-horizontal);font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-default-weight);font-weight:var(--ta-components-button-font-weight);letter-spacing:var(--ta-components-button-letter-spacing);align-items:center;display:flex;justify-content:center;margin:auto;gap:var(--ta-components-button-gap);cursor:pointer;transition:all var(--ta-transition-base)}.button:focus-visible{outline:none}.button ta-font-icon{height:1lh;align-items:center}.button.small{font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight);padding:var(--ta-components-button-small-padding-vertical) var(--ta-components-button-small-padding-horizontal)}.button.large{font-size:var(--ta-components-button-large-font-size);padding:var(--ta-components-button-large-padding-vertical) var(--ta-components-button-large-padding-horizontal)}.button.no-border{border-color:transparent}.button.disabled,.button.inactive{cursor:not-allowed}.button.primary{color:var(--ta-components-button-primary-color);background-color:var(--ta-components-button-primary-background);border-color:var(--ta-components-button-primary-border)}.button.primary:hover:not(.disabled):not(.inactive){color:var(--ta-components-button-primary-hover-color);background-color:var(--ta-components-button-primary-hover-background);border-color:var(--ta-components-button-primary-hover-border)}.button.primary:focus-visible{box-shadow:var(--ta-components-button-primary-focus-shadow)}.button.primary.disabled{color:var(--ta-components-button-primary-disabled-color);background-color:var(--ta-components-button-primary-disabled-background);border-color:var(--ta-components-button-primary-disabled-border);box-shadow:none}.button.primary ta-font-icon{color:var(--ta-components-button-primary-icon-color)}.button.secondary{color:var(--ta-components-button-secondary-color);background-color:var(--ta-components-button-secondary-background);border-color:var(--ta-components-button-secondary-border)}.button.secondary:hover:not(.disabled):not(.inactive){color:var(--ta-components-button-secondary-hover-color);background-color:var(--ta-components-button-secondary-hover-background);border-color:var(--ta-components-button-secondary-hover-border)}.button.secondary:focus-visible{box-shadow:var(--ta-components-button-secondary-focus-shadow)}.button.secondary.disabled{color:var(--ta-components-button-secondary-disabled-color);background-color:var(--ta-components-button-secondary-disabled-background);border-color:var(--ta-components-button-secondary-disabled-border);box-shadow:none}.button.secondary:hover:not(.disabled):not(.inactive){box-shadow:var(--ta-shadow-brand-md)}.button.secondary ta-font-icon{color:var(--ta-components-button-secondary-icon-color)}.button.tertiary{color:var(--ta-components-button-tertiary-color);background-color:var(--ta-components-button-tertiary-background);border-color:var(--ta-components-button-tertiary-border)}.button.tertiary:hover:not(.disabled):not(.inactive){color:var(--ta-components-button-tertiary-hover-color);background-color:var(--ta-components-button-tertiary-hover-background);border-color:var(--ta-components-button-tertiary-hover-border)}.button.tertiary:focus-visible{box-shadow:var(--ta-components-button-tertiary-focus-shadow)}.button.tertiary.disabled{color:var(--ta-components-button-tertiary-disabled-color);background-color:var(--ta-components-button-tertiary-disabled-background);border-color:var(--ta-components-button-tertiary-disabled-border);box-shadow:none}.button.tertiary.inactive{color:var(--ta-components-button-tertiary-inactive-color);background-color:var(--ta-components-button-tertiary-inactive-background)}.button.invert{color:var(--ta-components-button-invert-color);background-color:var(--ta-components-button-invert-background);border-color:var(--ta-components-button-invert-border)}.button.invert:hover:not(.disabled):not(.inactive){color:var(--ta-components-button-invert-hover-color);background-color:var(--ta-components-button-invert-hover-background);border-color:var(--ta-components-button-invert-hover-border)}.button.invert:focus-visible{box-shadow:var(--ta-components-button-invert-focus-shadow)}.button.invert.disabled{color:var(--ta-components-button-invert-disabled-color);background-color:var(--ta-components-button-invert-disabled-background);border-color:var(--ta-components-button-invert-disabled-border);box-shadow:none}.button.invert ta-font-icon{color:var(--ta-components-button-invert-icon-color)}.button.danger{color:var(--ta-components-button-danger-color);background-color:var(--ta-components-button-danger-background);border-color:var(--ta-components-button-danger-border)}.button.danger:hover:not(.disabled):not(.inactive){color:var(--ta-components-button-danger-hover-color);background-color:var(--ta-components-button-danger-hover-background);border-color:var(--ta-components-button-danger-hover-border)}.button.danger:focus-visible{box-shadow:var(--ta-components-button-danger-focus-shadow)}.button.danger.disabled{color:var(--ta-components-button-danger-disabled-color);background-color:var(--ta-components-button-danger-disabled-background);border-color:var(--ta-components-button-danger-disabled-border);box-shadow:none}.button.danger ta-font-icon{color:inherit}.button.danger.inactive{color:var(--ta-components-button-danger-inactive-color);background-color:var(--ta-components-button-danger-inactive-background)}.circular{height:var(--ta-components-button-circular-height);width:var(--ta-components-button-circular-width);border-radius:var(--ta-components-button-circular-radius);padding:var(--ta-components-button-circular-padding)}.circular.big{height:var(--ta-components-button-circular-big-height);width:var(--ta-components-button-circular-big-width)}.circular.small{height:var(--ta-components-button-circular-small-height);width:var(--ta-components-button-circular-small-width)}.square{height:var(--ta-components-button-square-height);width:var(--ta-components-button-square-width);border-radius:var(--ta-components-button-square-radius);padding:var(--ta-components-button-square-padding);flex:none}.square.big{height:var(--ta-components-button-square-big-height);width:var(--ta-components-button-square-big-width)}.square.small{height:var(--ta-components-button-square-small-height);width:var(--ta-components-button-square-small-width);padding:var(--ta-components-button-square-padding)}:host-context(.invert) .button.tertiary{color:var(--ta-components-button-invert-color);background-color:var(--ta-components-button-invert-background);border-color:var(--ta-components-button-invert-border)}:host-context(.invert) .button.tertiary:hover:not(.disabled):not(.inactive){color:var(--ta-components-button-invert-hover-color);background-color:var(--ta-components-button-invert-hover-background);border-color:var(--ta-components-button-invert-hover-border)}:host-context(.invert) .button.tertiary:focus-visible{box-shadow:var(--ta-components-button-invert-focus-shadow)}:host-context(.invert) .button.tertiary.disabled{color:var(--ta-components-button-invert-disabled-color);background-color:var(--ta-components-button-invert-disabled-background);border-color:var(--ta-components-button-invert-disabled-border);box-shadow:none}\n"],
			dependencies: [
				{
					kind: "directive",
					type: NgClass,
					selector: "[ngClass]",
					inputs: ["class", "ngClass"]
				},
				{
					kind: "component",
					type: FontIconComponent,
					selector: "ta-font-icon",
					inputs: ["name", "type"]
				},
				{
					kind: "directive",
					type: StopPropagationDirective,
					selector: "[appStopPropagation]",
					inputs: ["stopPropagationActivation"]
				}
			]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: ButtonComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-button",
			imports: [
				NgClass,
				FontIconComponent,
				StopPropagationDirective
			],
			template: "<button\n  appStopPropagation\n  [stopPropagationActivation]=\"this.stopPropagationActivation()\"\n  type=\"button\"\n  class=\"button pointer\"\n  [ngClass]=\"this.getClass()\"\n  (click)=\"this.handleClick()\"\n>\n  <div class=\"flex-row g-space-sm align-center\">\n    @if (this.icon()) {\n    <ta-font-icon [name]=\"this.icon()!\"></ta-font-icon>\n    }\n    <ng-content></ng-content>\n  </div>\n</button>\n",
			styles: [".button{width:100%;border:var(--ta-components-button-border-width) solid transparent;border-radius:var(--ta-components-button-radius);padding:var(--ta-components-button-padding-vertical) var(--ta-components-button-padding-horizontal);font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-default-weight);font-weight:var(--ta-components-button-font-weight);letter-spacing:var(--ta-components-button-letter-spacing);align-items:center;display:flex;justify-content:center;margin:auto;gap:var(--ta-components-button-gap);cursor:pointer;transition:all var(--ta-transition-base)}.button:focus-visible{outline:none}.button ta-font-icon{height:1lh;align-items:center}.button.small{font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight);padding:var(--ta-components-button-small-padding-vertical) var(--ta-components-button-small-padding-horizontal)}.button.large{font-size:var(--ta-components-button-large-font-size);padding:var(--ta-components-button-large-padding-vertical) var(--ta-components-button-large-padding-horizontal)}.button.no-border{border-color:transparent}.button.disabled,.button.inactive{cursor:not-allowed}.button.primary{color:var(--ta-components-button-primary-color);background-color:var(--ta-components-button-primary-background);border-color:var(--ta-components-button-primary-border)}.button.primary:hover:not(.disabled):not(.inactive){color:var(--ta-components-button-primary-hover-color);background-color:var(--ta-components-button-primary-hover-background);border-color:var(--ta-components-button-primary-hover-border)}.button.primary:focus-visible{box-shadow:var(--ta-components-button-primary-focus-shadow)}.button.primary.disabled{color:var(--ta-components-button-primary-disabled-color);background-color:var(--ta-components-button-primary-disabled-background);border-color:var(--ta-components-button-primary-disabled-border);box-shadow:none}.button.primary ta-font-icon{color:var(--ta-components-button-primary-icon-color)}.button.secondary{color:var(--ta-components-button-secondary-color);background-color:var(--ta-components-button-secondary-background);border-color:var(--ta-components-button-secondary-border)}.button.secondary:hover:not(.disabled):not(.inactive){color:var(--ta-components-button-secondary-hover-color);background-color:var(--ta-components-button-secondary-hover-background);border-color:var(--ta-components-button-secondary-hover-border)}.button.secondary:focus-visible{box-shadow:var(--ta-components-button-secondary-focus-shadow)}.button.secondary.disabled{color:var(--ta-components-button-secondary-disabled-color);background-color:var(--ta-components-button-secondary-disabled-background);border-color:var(--ta-components-button-secondary-disabled-border);box-shadow:none}.button.secondary:hover:not(.disabled):not(.inactive){box-shadow:var(--ta-shadow-brand-md)}.button.secondary ta-font-icon{color:var(--ta-components-button-secondary-icon-color)}.button.tertiary{color:var(--ta-components-button-tertiary-color);background-color:var(--ta-components-button-tertiary-background);border-color:var(--ta-components-button-tertiary-border)}.button.tertiary:hover:not(.disabled):not(.inactive){color:var(--ta-components-button-tertiary-hover-color);background-color:var(--ta-components-button-tertiary-hover-background);border-color:var(--ta-components-button-tertiary-hover-border)}.button.tertiary:focus-visible{box-shadow:var(--ta-components-button-tertiary-focus-shadow)}.button.tertiary.disabled{color:var(--ta-components-button-tertiary-disabled-color);background-color:var(--ta-components-button-tertiary-disabled-background);border-color:var(--ta-components-button-tertiary-disabled-border);box-shadow:none}.button.tertiary.inactive{color:var(--ta-components-button-tertiary-inactive-color);background-color:var(--ta-components-button-tertiary-inactive-background)}.button.invert{color:var(--ta-components-button-invert-color);background-color:var(--ta-components-button-invert-background);border-color:var(--ta-components-button-invert-border)}.button.invert:hover:not(.disabled):not(.inactive){color:var(--ta-components-button-invert-hover-color);background-color:var(--ta-components-button-invert-hover-background);border-color:var(--ta-components-button-invert-hover-border)}.button.invert:focus-visible{box-shadow:var(--ta-components-button-invert-focus-shadow)}.button.invert.disabled{color:var(--ta-components-button-invert-disabled-color);background-color:var(--ta-components-button-invert-disabled-background);border-color:var(--ta-components-button-invert-disabled-border);box-shadow:none}.button.invert ta-font-icon{color:var(--ta-components-button-invert-icon-color)}.button.danger{color:var(--ta-components-button-danger-color);background-color:var(--ta-components-button-danger-background);border-color:var(--ta-components-button-danger-border)}.button.danger:hover:not(.disabled):not(.inactive){color:var(--ta-components-button-danger-hover-color);background-color:var(--ta-components-button-danger-hover-background);border-color:var(--ta-components-button-danger-hover-border)}.button.danger:focus-visible{box-shadow:var(--ta-components-button-danger-focus-shadow)}.button.danger.disabled{color:var(--ta-components-button-danger-disabled-color);background-color:var(--ta-components-button-danger-disabled-background);border-color:var(--ta-components-button-danger-disabled-border);box-shadow:none}.button.danger ta-font-icon{color:inherit}.button.danger.inactive{color:var(--ta-components-button-danger-inactive-color);background-color:var(--ta-components-button-danger-inactive-background)}.circular{height:var(--ta-components-button-circular-height);width:var(--ta-components-button-circular-width);border-radius:var(--ta-components-button-circular-radius);padding:var(--ta-components-button-circular-padding)}.circular.big{height:var(--ta-components-button-circular-big-height);width:var(--ta-components-button-circular-big-width)}.circular.small{height:var(--ta-components-button-circular-small-height);width:var(--ta-components-button-circular-small-width)}.square{height:var(--ta-components-button-square-height);width:var(--ta-components-button-square-width);border-radius:var(--ta-components-button-square-radius);padding:var(--ta-components-button-square-padding);flex:none}.square.big{height:var(--ta-components-button-square-big-height);width:var(--ta-components-button-square-big-width)}.square.small{height:var(--ta-components-button-square-small-height);width:var(--ta-components-button-square-small-width);padding:var(--ta-components-button-square-padding)}:host-context(.invert) .button.tertiary{color:var(--ta-components-button-invert-color);background-color:var(--ta-components-button-invert-background);border-color:var(--ta-components-button-invert-border)}:host-context(.invert) .button.tertiary:hover:not(.disabled):not(.inactive){color:var(--ta-components-button-invert-hover-color);background-color:var(--ta-components-button-invert-hover-background);border-color:var(--ta-components-button-invert-hover-border)}:host-context(.invert) .button.tertiary:focus-visible{box-shadow:var(--ta-components-button-invert-focus-shadow)}:host-context(.invert) .button.tertiary.disabled{color:var(--ta-components-button-invert-disabled-color);background-color:var(--ta-components-button-invert-disabled-background);border-color:var(--ta-components-button-invert-disabled-border);box-shadow:none}\n"]
		}]
	}],
	ctorParameters: () => [],
	propDecorators: {
		state: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "state",
				required: false
			}]
		}],
		type: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "type",
				required: false
			}]
		}],
		size: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "size",
				required: false
			}]
		}],
		icon: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "icon",
				required: false
			}]
		}],
		options: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "options",
				required: false
			}]
		}],
		stopPropagationActivation: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "stopPropagationActivation",
				required: false
			}]
		}],
		action: [{
			type: i0.Output,
			args: ["action"]
		}]
	}
});
var LinkComponent = class LinkComponent {
	constructor() {
		this.state = input("classic", ...ngDevMode ? [{ debugName: "state" }] : /* istanbul ignore next */ []);
		this.underline = input(true, ...ngDevMode ? [{ debugName: "underline" }] : /* istanbul ignore next */ []);
		this.bold = input(false, ...ngDevMode ? [{ debugName: "bold" }] : /* istanbul ignore next */ []);
		this.size = input("md", ...ngDevMode ? [{ debugName: "size" }] : /* istanbul ignore next */ []);
		this.icon = input(null, ...ngDevMode ? [{ debugName: "icon" }] : /* istanbul ignore next */ []);
		this.action = output();
	}
	handleClick() {
		if (this.state() === "classic") this.action.emit();
	}
	getClass() {
		const css = {};
		css[this.state()] = true;
		css[this.size()] = true;
		return css;
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: LinkComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: LinkComponent,
			isStandalone: true,
			selector: "ta-link",
			inputs: {
				state: {
					classPropertyName: "state",
					publicName: "state",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				underline: {
					classPropertyName: "underline",
					publicName: "underline",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				bold: {
					classPropertyName: "bold",
					publicName: "bold",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				size: {
					classPropertyName: "size",
					publicName: "size",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				icon: {
					classPropertyName: "icon",
					publicName: "icon",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			outputs: { action: "action" },
			ngImport: i0,
			template: "<a\n  class=\"link pointer\"\n  [ngClass]=\"this.getClass()\"\n  (click)=\"this.handleClick()\"\n  [class.align-center]=\"this.icon()\"\n  [class.bold]=\"this.bold()\"\n>\n  <div class=\"flex-row g-space-sm\">\n    @if (this.icon(); as iconValue) {\n    <ta-font-icon [name]=\"iconValue\"></ta-font-icon>\n    }\n    <div class=\"content\" [class.underline]=\"this.underline()\">\n      <ng-content></ng-content>\n    </div>\n  </div>\n</a>\n",
			styles: [".link{justify-content:center;color:var(--ta-text-primary)}.link:hover{color:var(--ta-text-brand-primary)}.link.disabled,.link.inactive{cursor:not-allowed;color:var(--ta-neutral-400)}.link .content.underline{text-decoration:underline}.xs{font-size:var(--ta-font-body-xs-default-size);font-weight:var(--ta-font-body-xs-default-weight)}.sm{font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight)}.md{font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-default-weight)}.bold{font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-bold-weight)}:host-context(.invert) .link{color:var(--ta-text-invert-primary)}:host-context(.invert) .link:hover{color:var(--ta-surface-brand-secondary)}\n"],
			dependencies: [{
				kind: "directive",
				type: NgClass,
				selector: "[ngClass]",
				inputs: ["class", "ngClass"]
			}, {
				kind: "component",
				type: FontIconComponent,
				selector: "ta-font-icon",
				inputs: ["name", "type"]
			}]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: LinkComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-link",
			imports: [NgClass, FontIconComponent],
			template: "<a\n  class=\"link pointer\"\n  [ngClass]=\"this.getClass()\"\n  (click)=\"this.handleClick()\"\n  [class.align-center]=\"this.icon()\"\n  [class.bold]=\"this.bold()\"\n>\n  <div class=\"flex-row g-space-sm\">\n    @if (this.icon(); as iconValue) {\n    <ta-font-icon [name]=\"iconValue\"></ta-font-icon>\n    }\n    <div class=\"content\" [class.underline]=\"this.underline()\">\n      <ng-content></ng-content>\n    </div>\n  </div>\n</a>\n",
			styles: [".link{justify-content:center;color:var(--ta-text-primary)}.link:hover{color:var(--ta-text-brand-primary)}.link.disabled,.link.inactive{cursor:not-allowed;color:var(--ta-neutral-400)}.link .content.underline{text-decoration:underline}.xs{font-size:var(--ta-font-body-xs-default-size);font-weight:var(--ta-font-body-xs-default-weight)}.sm{font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight)}.md{font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-default-weight)}.bold{font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-bold-weight)}:host-context(.invert) .link{color:var(--ta-text-invert-primary)}:host-context(.invert) .link:hover{color:var(--ta-surface-brand-secondary)}\n"]
		}]
	}],
	ctorParameters: () => [],
	propDecorators: {
		state: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "state",
				required: false
			}]
		}],
		underline: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "underline",
				required: false
			}]
		}],
		bold: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "bold",
				required: false
			}]
		}],
		size: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "size",
				required: false
			}]
		}],
		icon: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "icon",
				required: false
			}]
		}],
		action: [{
			type: i0.Output,
			args: ["action"]
		}]
	}
});
var TitleComponent = class TitleComponent {
	constructor() {
		this.level = input(1, ...ngDevMode ? [{ debugName: "level" }] : /* istanbul ignore next */ []);
		this.isTheme = input(false, ...ngDevMode ? [{ debugName: "isTheme" }] : /* istanbul ignore next */ []);
		this.isBold = input(false, ...ngDevMode ? [{ debugName: "isBold" }] : /* istanbul ignore next */ []);
		this.icon = input(...ngDevMode ? [void 0, { debugName: "icon" }] : /* istanbul ignore next */ []);
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TitleComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: TitleComponent,
			isStandalone: true,
			selector: "ta-title",
			inputs: {
				level: {
					classPropertyName: "level",
					publicName: "level",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				isTheme: {
					classPropertyName: "isTheme",
					publicName: "isTheme",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				isBold: {
					classPropertyName: "isBold",
					publicName: "isBold",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				icon: {
					classPropertyName: "icon",
					publicName: "icon",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			ngImport: i0,
			template: "@switch (this.level()) {\n  @case (1) {\n    <h1 [ngClass]=\"{ 'theme-title': this.isTheme(), 'bold': this.isBold() }\">\n      <ng-container [ngTemplateOutlet]=\"contentTemplate\"></ng-container>\n    </h1>\n  }\n  @case (2) {\n    <h2 [ngClass]=\"{ 'theme-title': this.isTheme(), 'bold': this.isBold() }\">\n      <ng-container [ngTemplateOutlet]=\"contentTemplate\"></ng-container>\n    </h2>\n  }\n  @case (3) {\n    <h3 [ngClass]=\"{ 'theme-title': this.isTheme(), 'bold': this.isBold() }\">\n      <ng-container [ngTemplateOutlet]=\"contentTemplate\"></ng-container>\n    </h3>\n  }\n  @case (4) {\n    <h4 [ngClass]=\"{ 'theme-title': this.isTheme(), 'bold': this.isBold() }\">\n      <ng-container [ngTemplateOutlet]=\"contentTemplate\"></ng-container>\n    </h4>\n  }\n  @case (5) {\n    <h5 [ngClass]=\"{ 'theme-title': this.isTheme(), 'bold': this.isBold() }\">\n      <ng-container [ngTemplateOutlet]=\"contentTemplate\"></ng-container>\n    </h5>\n  }\n  @case (6) {\n    <h6 [ngClass]=\"{ 'theme-title': this.isTheme(), 'bold': this.isBold() }\">\n      <ng-container [ngTemplateOutlet]=\"contentTemplate\"></ng-container>\n    </h6>\n  }\n}\n\n<!-- Rangée flex seulement avec une icône, pour qu'un titre composé se replie ligne à ligne. -->\n<ng-template #contentTemplate>\n  <div class=\"title-content\" [class.with-icon]=\"!!this.icon()\">\n    @if (this.icon(); as i) {\n      <ta-font-icon [name]=\"i\" size=\"md\"></ta-font-icon>\n    }\n    <ng-content></ng-content>\n  </div>\n</ng-template>\n",
			styles: ["h1,h2,h3,h4,h5,h6{font-family:var(--ta-font-display-family);letter-spacing:var(--ta-font-display-tracking)}h1{font-size:var(--ta-font-h1-default-size);font-weight:var(--ta-font-h1-default-weight);margin:0}h2{font-size:var(--ta-font-h2-default-size);font-weight:var(--ta-font-h2-default-weight);margin:0}h2.bold{font-size:var(--ta-font-h2-default-size);font-weight:var(--ta-font-h2-bold-weight)}h3{font-size:var(--ta-font-h3-default-size);font-weight:var(--ta-font-h3-default-weight);margin:0}h3.bold{font-size:var(--ta-font-h3-default-size);font-weight:var(--ta-font-h3-bold-weight)}h4{font-size:var(--ta-font-h4-default-size);font-weight:var(--ta-font-h4-default-weight);margin:0}h4.bold{font-size:var(--ta-font-h4-default-size);font-weight:var(--ta-font-h4-bold-weight)}.title-content{display:block}.title-content.with-icon{display:flex;align-items:center;gap:var(--ta-space-sm)}.theme-title{color:var(--ta-surface-brand-primary)}\n"],
			dependencies: [
				{
					kind: "directive",
					type: NgClass,
					selector: "[ngClass]",
					inputs: ["class", "ngClass"]
				},
				{
					kind: "directive",
					type: NgTemplateOutlet,
					selector: "[ngTemplateOutlet]",
					inputs: [
						"ngTemplateOutletContext",
						"ngTemplateOutlet",
						"ngTemplateOutletInjector"
					]
				},
				{
					kind: "component",
					type: FontIconComponent,
					selector: "ta-font-icon",
					inputs: ["name", "type"]
				}
			]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: TitleComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-title",
			imports: [
				NgClass,
				NgTemplateOutlet,
				FontIconComponent
			],
			template: "@switch (this.level()) {\n  @case (1) {\n    <h1 [ngClass]=\"{ 'theme-title': this.isTheme(), 'bold': this.isBold() }\">\n      <ng-container [ngTemplateOutlet]=\"contentTemplate\"></ng-container>\n    </h1>\n  }\n  @case (2) {\n    <h2 [ngClass]=\"{ 'theme-title': this.isTheme(), 'bold': this.isBold() }\">\n      <ng-container [ngTemplateOutlet]=\"contentTemplate\"></ng-container>\n    </h2>\n  }\n  @case (3) {\n    <h3 [ngClass]=\"{ 'theme-title': this.isTheme(), 'bold': this.isBold() }\">\n      <ng-container [ngTemplateOutlet]=\"contentTemplate\"></ng-container>\n    </h3>\n  }\n  @case (4) {\n    <h4 [ngClass]=\"{ 'theme-title': this.isTheme(), 'bold': this.isBold() }\">\n      <ng-container [ngTemplateOutlet]=\"contentTemplate\"></ng-container>\n    </h4>\n  }\n  @case (5) {\n    <h5 [ngClass]=\"{ 'theme-title': this.isTheme(), 'bold': this.isBold() }\">\n      <ng-container [ngTemplateOutlet]=\"contentTemplate\"></ng-container>\n    </h5>\n  }\n  @case (6) {\n    <h6 [ngClass]=\"{ 'theme-title': this.isTheme(), 'bold': this.isBold() }\">\n      <ng-container [ngTemplateOutlet]=\"contentTemplate\"></ng-container>\n    </h6>\n  }\n}\n\n<!-- Rangée flex seulement avec une icône, pour qu'un titre composé se replie ligne à ligne. -->\n<ng-template #contentTemplate>\n  <div class=\"title-content\" [class.with-icon]=\"!!this.icon()\">\n    @if (this.icon(); as i) {\n      <ta-font-icon [name]=\"i\" size=\"md\"></ta-font-icon>\n    }\n    <ng-content></ng-content>\n  </div>\n</ng-template>\n",
			styles: ["h1,h2,h3,h4,h5,h6{font-family:var(--ta-font-display-family);letter-spacing:var(--ta-font-display-tracking)}h1{font-size:var(--ta-font-h1-default-size);font-weight:var(--ta-font-h1-default-weight);margin:0}h2{font-size:var(--ta-font-h2-default-size);font-weight:var(--ta-font-h2-default-weight);margin:0}h2.bold{font-size:var(--ta-font-h2-default-size);font-weight:var(--ta-font-h2-bold-weight)}h3{font-size:var(--ta-font-h3-default-size);font-weight:var(--ta-font-h3-default-weight);margin:0}h3.bold{font-size:var(--ta-font-h3-default-size);font-weight:var(--ta-font-h3-bold-weight)}h4{font-size:var(--ta-font-h4-default-size);font-weight:var(--ta-font-h4-default-weight);margin:0}h4.bold{font-size:var(--ta-font-h4-default-size);font-weight:var(--ta-font-h4-bold-weight)}.title-content{display:block}.title-content.with-icon{display:flex;align-items:center;gap:var(--ta-space-sm)}.theme-title{color:var(--ta-surface-brand-primary)}\n"]
		}]
	}],
	ctorParameters: () => [],
	propDecorators: {
		level: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "level",
				required: false
			}]
		}],
		isTheme: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "isTheme",
				required: false
			}]
		}],
		isBold: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "isBold",
				required: false
			}]
		}],
		icon: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "icon",
				required: false
			}]
		}]
	}
});
var ENotificationCode;
(function(ENotificationCode) {
	ENotificationCode[ENotificationCode["none"] = 0] = "none";
	ENotificationCode[ENotificationCode["error"] = 1] = "error";
	ENotificationCode[ENotificationCode["warning"] = 2] = "warning";
	ENotificationCode[ENotificationCode["information"] = 3] = "information";
	ENotificationCode[ENotificationCode["success"] = 4] = "success";
})(ENotificationCode || (ENotificationCode = {}));
const getTypeClass = (code) => {
	if (code === ENotificationCode.error) return "danger";
	else if (code === ENotificationCode.warning) return "warning";
	else if (code === ENotificationCode.information) return "info";
	else if (code === ENotificationCode.success) return "success";
	else return "";
};
var ToastComponent = class ToastComponent {
	constructor() {
		this.code = input(ENotificationCode.information, ...ngDevMode ? [{ debugName: "code" }] : /* istanbul ignore next */ []);
		this.getTypeClass = getTypeClass;
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: ToastComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.1.0",
			version: "22.2.6",
			type: ToastComponent,
			isStandalone: true,
			selector: "ta-toast",
			inputs: { code: {
				classPropertyName: "code",
				publicName: "code",
				isSignal: true,
				isRequired: false,
				transformFunction: null
			} },
			ngImport: i0,
			template: "<div class=\"card\" [ngClass]=\"this.getTypeClass(this.code())\">\n  <ng-content></ng-content>\n</div>\n",
			styles: [".card{box-shadow:var(--ta-components-feedback-shadow);border-radius:var(--ta-components-feedback-radius);overflow:hidden;padding:var(--ta-components-feedback-padding-vertical) var(--ta-components-feedback-padding-horizontal);background-color:var(--ta-components-feedback-background);color:var(--ta-components-feedback-color);font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-default-weight)}.card.success{border-left:var(--ta-components-feedback-accent-width) solid var(--ta-components-feedback-success)}.card.danger{border-left:var(--ta-components-feedback-accent-width) solid var(--ta-components-feedback-alert)}.card.warning{border-left:var(--ta-components-feedback-accent-width) solid var(--ta-components-feedback-warning)}.card.info{background-color:var(--ta-components-feedback-invert-background);color:var(--ta-components-feedback-invert-color);border-left:var(--ta-components-feedback-accent-width) solid var(--ta-components-feedback-invert-accent-color)}\n"],
			dependencies: [{
				kind: "directive",
				type: NgClass,
				selector: "[ngClass]",
				inputs: ["class", "ngClass"]
			}]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: ToastComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-toast",
			imports: [NgClass],
			template: "<div class=\"card\" [ngClass]=\"this.getTypeClass(this.code())\">\n  <ng-content></ng-content>\n</div>\n",
			styles: [".card{box-shadow:var(--ta-components-feedback-shadow);border-radius:var(--ta-components-feedback-radius);overflow:hidden;padding:var(--ta-components-feedback-padding-vertical) var(--ta-components-feedback-padding-horizontal);background-color:var(--ta-components-feedback-background);color:var(--ta-components-feedback-color);font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-default-weight)}.card.success{border-left:var(--ta-components-feedback-accent-width) solid var(--ta-components-feedback-success)}.card.danger{border-left:var(--ta-components-feedback-accent-width) solid var(--ta-components-feedback-alert)}.card.warning{border-left:var(--ta-components-feedback-accent-width) solid var(--ta-components-feedback-warning)}.card.info{background-color:var(--ta-components-feedback-invert-background);color:var(--ta-components-feedback-invert-color);border-left:var(--ta-components-feedback-accent-width) solid var(--ta-components-feedback-invert-accent-color)}\n"]
		}]
	}],
	propDecorators: { code: [{
		type: i0.Input,
		args: [{
			isSignal: true,
			alias: "code",
			required: false
		}]
	}] }
});
var AnalyticsConsentBannerComponent = class AnalyticsConsentBannerComponent extends TaBaseComponent {
	constructor() {
		super();
		this.message = input("ui.analytics.message", ...ngDevMode ? [{ debugName: "message" }] : /* istanbul ignore next */ []);
		this.privacyUrl = input(null, ...ngDevMode ? [{ debugName: "privacyUrl" }] : /* istanbul ignore next */ []);
		this.analytics = inject(TaAnalyticsService);
		this._document = inject(DOCUMENT);
		TaTranslationUI.getInstance();
	}
	choose(choice) {
		this.analytics.setConsent(choice);
	}
	openPrivacy() {
		const url = this.privacyUrl();
		if (url) this._document.defaultView?.open(url, "_blank", "noopener,noreferrer");
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: AnalyticsConsentBannerComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: AnalyticsConsentBannerComponent,
			isStandalone: true,
			selector: "ta-analytics-consent-banner",
			inputs: {
				message: {
					classPropertyName: "message",
					publicName: "message",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				privacyUrl: {
					classPropertyName: "privacyUrl",
					publicName: "privacyUrl",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			usesInheritance: true,
			ngImport: i0,
			template: "@if (this.analytics.consentPending()) {\n  <div class=\"consent-layout\" role=\"dialog\" aria-live=\"polite\" [attr.aria-label]=\"'ui.analytics.title' | translate\">\n    <ta-toast>\n      <div class=\"consent-container invert\">\n        <div class=\"consent-text\">\n          <ta-title [level]=\"4\">{{ 'ui.analytics.title' | translate }}</ta-title>\n          <div class=\"consent-description\">{{ this.message() | translate }}</div>\n          @if (this.privacyUrl()) {\n            <ta-link size=\"sm\" (action)=\"this.openPrivacy()\">\n              {{ 'ui.analytics.learn-more' | translate }}\n            </ta-link>\n          }\n        </div>\n        <div class=\"consent-actions\">\n          <ta-button type=\"tertiary\" (action)=\"this.choose('denied')\">\n            {{ 'ui.analytics.decline' | translate }}\n          </ta-button>\n          <ta-button type=\"secondary\" (action)=\"this.choose('granted')\">\n            {{ 'ui.analytics.accept' | translate }}\n          </ta-button>\n        </div>\n      </div>\n    </ta-toast>\n  </div>\n}\n",
			styles: [".consent-layout{position:fixed;z-index:5001;right:var(--ta-space-md);left:var(--ta-space-md);bottom:calc(var(--ta-space-md) + env(safe-area-inset-bottom))}@media screen and (min-width:768px){.consent-layout{left:auto;right:var(--ta-space-lg);bottom:calc(var(--ta-space-lg) + env(safe-area-inset-bottom));width:720px;max-width:calc(100% - 2 * var(--ta-space-lg))}}.consent-container{display:flex;flex-direction:column;gap:var(--ta-space-md)}@media screen and (min-width:768px){.consent-container{flex-direction:row;display:flex;align-items:center;gap:var(--ta-space-lg)}}.consent-text{flex-direction:column;display:flex;flex:1 1 auto;gap:var(--ta-space-xs);min-width:0}.consent-description{font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight)}.consent-actions{display:flex;flex-direction:row;gap:var(--ta-space-sm);flex-shrink:0}.consent-actions ta-button{flex:1 1 0}@media screen and (min-width:768px){.consent-actions ta-button{flex:0 0 auto}}\n"],
			dependencies: [
				{
					kind: "ngmodule",
					type: TranslateModule
				},
				{
					kind: "component",
					type: ButtonComponent,
					selector: "ta-button",
					inputs: [
						"state",
						"type",
						"size",
						"icon",
						"options",
						"stopPropagationActivation"
					],
					outputs: ["action"]
				},
				{
					kind: "component",
					type: LinkComponent,
					selector: "ta-link",
					inputs: [
						"state",
						"underline",
						"bold",
						"size",
						"icon"
					],
					outputs: ["action"]
				},
				{
					kind: "component",
					type: TitleComponent,
					selector: "ta-title",
					inputs: [
						"level",
						"isTheme",
						"isBold",
						"icon"
					]
				},
				{
					kind: "component",
					type: ToastComponent,
					selector: "ta-toast",
					inputs: ["code"]
				},
				{
					kind: "pipe",
					type: i1$3.TranslatePipe,
					name: "translate"
				}
			]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: AnalyticsConsentBannerComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-analytics-consent-banner",
			imports: [
				TranslateModule,
				ButtonComponent,
				LinkComponent,
				TitleComponent,
				ToastComponent
			],
			template: "@if (this.analytics.consentPending()) {\n  <div class=\"consent-layout\" role=\"dialog\" aria-live=\"polite\" [attr.aria-label]=\"'ui.analytics.title' | translate\">\n    <ta-toast>\n      <div class=\"consent-container invert\">\n        <div class=\"consent-text\">\n          <ta-title [level]=\"4\">{{ 'ui.analytics.title' | translate }}</ta-title>\n          <div class=\"consent-description\">{{ this.message() | translate }}</div>\n          @if (this.privacyUrl()) {\n            <ta-link size=\"sm\" (action)=\"this.openPrivacy()\">\n              {{ 'ui.analytics.learn-more' | translate }}\n            </ta-link>\n          }\n        </div>\n        <div class=\"consent-actions\">\n          <ta-button type=\"tertiary\" (action)=\"this.choose('denied')\">\n            {{ 'ui.analytics.decline' | translate }}\n          </ta-button>\n          <ta-button type=\"secondary\" (action)=\"this.choose('granted')\">\n            {{ 'ui.analytics.accept' | translate }}\n          </ta-button>\n        </div>\n      </div>\n    </ta-toast>\n  </div>\n}\n",
			styles: [".consent-layout{position:fixed;z-index:5001;right:var(--ta-space-md);left:var(--ta-space-md);bottom:calc(var(--ta-space-md) + env(safe-area-inset-bottom))}@media screen and (min-width:768px){.consent-layout{left:auto;right:var(--ta-space-lg);bottom:calc(var(--ta-space-lg) + env(safe-area-inset-bottom));width:720px;max-width:calc(100% - 2 * var(--ta-space-lg))}}.consent-container{display:flex;flex-direction:column;gap:var(--ta-space-md)}@media screen and (min-width:768px){.consent-container{flex-direction:row;display:flex;align-items:center;gap:var(--ta-space-lg)}}.consent-text{flex-direction:column;display:flex;flex:1 1 auto;gap:var(--ta-space-xs);min-width:0}.consent-description{font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight)}.consent-actions{display:flex;flex-direction:row;gap:var(--ta-space-sm);flex-shrink:0}.consent-actions ta-button{flex:1 1 0}@media screen and (min-width:768px){.consent-actions ta-button{flex:0 0 auto}}\n"]
		}]
	}],
	ctorParameters: () => [],
	propDecorators: {
		message: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "message",
				required: false
			}]
		}],
		privacyUrl: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "privacyUrl",
				required: false
			}]
		}]
	}
});
var ToggleCardComponent = class ToggleCardComponent {
	constructor() {
		this.title = input("", ...ngDevMode ? [{ debugName: "title" }] : /* istanbul ignore next */ []);
		this.description = input(void 0, ...ngDevMode ? [{ debugName: "description" }] : /* istanbul ignore next */ []);
		this.icon = input(void 0, ...ngDevMode ? [{ debugName: "icon" }] : /* istanbul ignore next */ []);
		this.isActive = input(false, ...ngDevMode ? [{ debugName: "isActive" }] : /* istanbul ignore next */ []);
		this.disabled = input(false, ...ngDevMode ? [{ debugName: "disabled" }] : /* istanbul ignore next */ []);
		this.toggle = output();
	}
	onToggle() {
		if (!this.disabled()) this.toggle.emit(!this.isActive());
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: ToggleCardComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: ToggleCardComponent,
			isStandalone: true,
			selector: "ta-toggle-card",
			inputs: {
				title: {
					classPropertyName: "title",
					publicName: "title",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				description: {
					classPropertyName: "description",
					publicName: "description",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				icon: {
					classPropertyName: "icon",
					publicName: "icon",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				isActive: {
					classPropertyName: "isActive",
					publicName: "isActive",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				disabled: {
					classPropertyName: "disabled",
					publicName: "disabled",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			outputs: { toggle: "toggle" },
			ngImport: i0,
			template: "<div\n  class=\"toggle-card\"\n  [ngClass]=\"{\n    'toggle-card--active': isActive(),\n    'toggle-card--disabled': disabled()\n  }\"\n  (click)=\"this.onToggle()\"\n>\n  <div class=\"toggle-card__content\">\n    @if (icon()) {\n    <div class=\"toggle-card__icon\">\n      <i [class]=\"'icon-' + icon()\"></i>\n    </div>\n    }\n    <div class=\"toggle-card__text\">\n      <div class=\"toggle-card__title\">{{ this.title() }}</div>\n      @if (description()) {\n      <div class=\"toggle-card__description\">{{ this.description() }}</div>\n      }\n    </div>\n  </div>\n  <div class=\"toggle-card__indicator\">\n    <div\n      class=\"toggle-card__check\"\n      [ngClass]=\"{ 'toggle-card__check--active': isActive() }\"\n    >\n      @if (isActive()) {\n      <span>✓</span>\n      }\n    </div>\n  </div>\n</div>\n",
			styles: [".toggle-card{display:flex;align-items:center;justify-content:space-between;padding:var(--ta-components-toggle-card-padding);cursor:pointer;transition:all var(--ta-transition-base);border:1.5px solid var(--ta-border-tertiary);border-radius:var(--ta-radius-rounded);background-color:var(--ta-surface-primary);box-shadow:var(--ta-shadow-black-sm)}.toggle-card:hover:not(.toggle-card--disabled){border-color:var(--ta-border-brand-primary);background-color:var(--ta-surface-secondary);box-shadow:var(--ta-shadow-black-md);transform:translateY(-1px)}.toggle-card--active{border-color:var(--ta-border-brand-primary);background-color:var(--ta-surface-secondary);box-shadow:var(--ta-shadow-brand-sm)}.toggle-card--active:hover{border-color:var(--ta-border-hover-primary);background-color:var(--ta-surface-tertiary);box-shadow:var(--ta-shadow-brand-md)}.toggle-card--disabled{background-color:var(--ta-surface-tertiary);border-color:var(--ta-border-tertiary);cursor:not-allowed;opacity:.6}.toggle-card--disabled .toggle-card__title,.toggle-card--disabled .toggle-card__description{color:var(--ta-text-secondary)}.toggle-card__content{display:flex;align-items:center;flex:1}.toggle-card__icon{margin-right:var(--ta-space-md);color:var(--ta-icon-secondary);transition:color var(--ta-transition-fast)}.toggle-card--active .toggle-card__icon{color:var(--ta-icon-brand-primary)}.toggle-card__text{flex:1}.toggle-card__title{font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-bold-weight);color:var(--ta-text-primary);margin:0 0 var(--ta-space-xs) 0}.toggle-card__description{font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight);color:var(--ta-text-secondary);margin:0}.toggle-card__indicator{margin-left:var(--ta-space-md)}.toggle-card__check{width:24px;height:24px;border-radius:50%;border:1.5px solid var(--ta-border-tertiary);background-color:var(--ta-surface-primary);display:flex;align-items:center;justify-content:center;transition:all var(--ta-transition-base)}.toggle-card__check--active{background-color:var(--ta-surface-brand-primary);border-color:var(--ta-border-brand-primary);color:var(--ta-text-invert-primary)}\n"],
			dependencies: [{
				kind: "directive",
				type: NgClass,
				selector: "[ngClass]",
				inputs: ["class", "ngClass"]
			}]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: ToggleCardComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-toggle-card",
			imports: [NgClass],
			template: "<div\n  class=\"toggle-card\"\n  [ngClass]=\"{\n    'toggle-card--active': isActive(),\n    'toggle-card--disabled': disabled()\n  }\"\n  (click)=\"this.onToggle()\"\n>\n  <div class=\"toggle-card__content\">\n    @if (icon()) {\n    <div class=\"toggle-card__icon\">\n      <i [class]=\"'icon-' + icon()\"></i>\n    </div>\n    }\n    <div class=\"toggle-card__text\">\n      <div class=\"toggle-card__title\">{{ this.title() }}</div>\n      @if (description()) {\n      <div class=\"toggle-card__description\">{{ this.description() }}</div>\n      }\n    </div>\n  </div>\n  <div class=\"toggle-card__indicator\">\n    <div\n      class=\"toggle-card__check\"\n      [ngClass]=\"{ 'toggle-card__check--active': isActive() }\"\n    >\n      @if (isActive()) {\n      <span>✓</span>\n      }\n    </div>\n  </div>\n</div>\n",
			styles: [".toggle-card{display:flex;align-items:center;justify-content:space-between;padding:var(--ta-components-toggle-card-padding);cursor:pointer;transition:all var(--ta-transition-base);border:1.5px solid var(--ta-border-tertiary);border-radius:var(--ta-radius-rounded);background-color:var(--ta-surface-primary);box-shadow:var(--ta-shadow-black-sm)}.toggle-card:hover:not(.toggle-card--disabled){border-color:var(--ta-border-brand-primary);background-color:var(--ta-surface-secondary);box-shadow:var(--ta-shadow-black-md);transform:translateY(-1px)}.toggle-card--active{border-color:var(--ta-border-brand-primary);background-color:var(--ta-surface-secondary);box-shadow:var(--ta-shadow-brand-sm)}.toggle-card--active:hover{border-color:var(--ta-border-hover-primary);background-color:var(--ta-surface-tertiary);box-shadow:var(--ta-shadow-brand-md)}.toggle-card--disabled{background-color:var(--ta-surface-tertiary);border-color:var(--ta-border-tertiary);cursor:not-allowed;opacity:.6}.toggle-card--disabled .toggle-card__title,.toggle-card--disabled .toggle-card__description{color:var(--ta-text-secondary)}.toggle-card__content{display:flex;align-items:center;flex:1}.toggle-card__icon{margin-right:var(--ta-space-md);color:var(--ta-icon-secondary);transition:color var(--ta-transition-fast)}.toggle-card--active .toggle-card__icon{color:var(--ta-icon-brand-primary)}.toggle-card__text{flex:1}.toggle-card__title{font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-bold-weight);color:var(--ta-text-primary);margin:0 0 var(--ta-space-xs) 0}.toggle-card__description{font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight);color:var(--ta-text-secondary);margin:0}.toggle-card__indicator{margin-left:var(--ta-space-md)}.toggle-card__check{width:24px;height:24px;border-radius:50%;border:1.5px solid var(--ta-border-tertiary);background-color:var(--ta-surface-primary);display:flex;align-items:center;justify-content:center;transition:all var(--ta-transition-base)}.toggle-card__check--active{background-color:var(--ta-surface-brand-primary);border-color:var(--ta-border-brand-primary);color:var(--ta-text-invert-primary)}\n"]
		}]
	}],
	propDecorators: {
		title: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "title",
				required: false
			}]
		}],
		description: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "description",
				required: false
			}]
		}],
		icon: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "icon",
				required: false
			}]
		}],
		isActive: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "isActive",
				required: false
			}]
		}],
		disabled: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "disabled",
				required: false
			}]
		}],
		toggle: [{
			type: i0.Output,
			args: ["toggle"]
		}]
	}
});
var AnalyticsConsentSettingComponent = class AnalyticsConsentSettingComponent extends TaBaseComponent {
	constructor() {
		super();
		this.privacyUrl = input(null, ...ngDevMode ? [{ debugName: "privacyUrl" }] : /* istanbul ignore next */ []);
		this.analytics = inject(TaAnalyticsService);
		this.granted = computed(() => this.analytics.consent() === "granted", ...ngDevMode ? [{ debugName: "granted" }] : /* istanbul ignore next */ []);
		this._document = inject(DOCUMENT);
		TaTranslationUI.getInstance();
	}
	onToggle(value) {
		this.analytics.setConsent(value ? "granted" : "denied");
	}
	openPrivacy() {
		const url = this.privacyUrl();
		if (url) this._document.defaultView?.open(url, "_blank", "noopener,noreferrer");
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: AnalyticsConsentSettingComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: AnalyticsConsentSettingComponent,
			isStandalone: true,
			selector: "ta-analytics-consent-setting",
			inputs: { privacyUrl: {
				classPropertyName: "privacyUrl",
				publicName: "privacyUrl",
				isSignal: true,
				isRequired: false,
				transformFunction: null
			} },
			usesInheritance: true,
			ngImport: i0,
			template: "@if (this.analytics.available()) {\n  <div class=\"flex-column g-space-sm\">\n    <ta-toggle-card\n      [title]=\"'ui.analytics.setting-label' | translate\"\n      [description]=\"'ui.analytics.setting-help' | translate\"\n      [isActive]=\"this.granted()\"\n      (toggle)=\"this.onToggle($event)\"\n    ></ta-toggle-card>\n    @if (this.privacyUrl()) {\n      <ta-link size=\"sm\" (action)=\"this.openPrivacy()\">\n        {{ 'ui.analytics.learn-more' | translate }}\n      </ta-link>\n    }\n  </div>\n}\n",
			dependencies: [
				{
					kind: "ngmodule",
					type: TranslateModule
				},
				{
					kind: "component",
					type: LinkComponent,
					selector: "ta-link",
					inputs: [
						"state",
						"underline",
						"bold",
						"size",
						"icon"
					],
					outputs: ["action"]
				},
				{
					kind: "component",
					type: ToggleCardComponent,
					selector: "ta-toggle-card",
					inputs: [
						"title",
						"description",
						"icon",
						"isActive",
						"disabled"
					],
					outputs: ["toggle"]
				},
				{
					kind: "pipe",
					type: i1$3.TranslatePipe,
					name: "translate"
				}
			]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: AnalyticsConsentSettingComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-analytics-consent-setting",
			imports: [
				TranslateModule,
				LinkComponent,
				ToggleCardComponent
			],
			template: "@if (this.analytics.available()) {\n  <div class=\"flex-column g-space-sm\">\n    <ta-toggle-card\n      [title]=\"'ui.analytics.setting-label' | translate\"\n      [description]=\"'ui.analytics.setting-help' | translate\"\n      [isActive]=\"this.granted()\"\n      (toggle)=\"this.onToggle($event)\"\n    ></ta-toggle-card>\n    @if (this.privacyUrl()) {\n      <ta-link size=\"sm\" (action)=\"this.openPrivacy()\">\n        {{ 'ui.analytics.learn-more' | translate }}\n      </ta-link>\n    }\n  </div>\n}\n"
		}]
	}],
	ctorParameters: () => [],
	propDecorators: { privacyUrl: [{
		type: i0.Input,
		args: [{
			isSignal: true,
			alias: "privacyUrl",
			required: false
		}]
	}] }
});
var BadgeComponent = class BadgeComponent {
	constructor() {
		this.value = input.required(...ngDevMode ? [{ debugName: "value" }] : /* istanbul ignore next */ []);
		this.type = input("primary", ...ngDevMode ? [{ debugName: "type" }] : /* istanbul ignore next */ []);
		this.showClickOption = input(false, ...ngDevMode ? [{ debugName: "showClickOption" }] : /* istanbul ignore next */ []);
		this.icon = input(void 0, ...ngDevMode ? [{ debugName: "icon" }] : /* istanbul ignore next */ []);
		this.clickAction = output();
		TaTranslationUI.getInstance();
	}
	getClass() {
		return `badge-${this.type()}`;
	}
	click() {
		this.clickAction.emit();
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: BadgeComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: BadgeComponent,
			isStandalone: true,
			selector: "ta-badge",
			inputs: {
				value: {
					classPropertyName: "value",
					publicName: "value",
					isSignal: true,
					isRequired: true,
					transformFunction: null
				},
				type: {
					classPropertyName: "type",
					publicName: "type",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				showClickOption: {
					classPropertyName: "showClickOption",
					publicName: "showClickOption",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				icon: {
					classPropertyName: "icon",
					publicName: "icon",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			outputs: { clickAction: "clickAction" },
			ngImport: i0,
			template: "<span\n  class=\"badge-container\"\n  [ngClass]=\"this.getClass()\"\n  (click)=\"this.click()\"\n>\n  <span class=\"value\">{{ this.value() | translate }}</span>\n  @if (this.icon()) {\n  <ta-font-icon class=\"ml-space-xs\" [name]=\"this.icon()!\" type=\"xs\"></ta-font-icon>\n  } @if (this.showClickOption()) {\n  <ta-font-icon name=\"arrow-small\" type=\"xs\"></ta-font-icon>\n  }\n</span>\n",
			styles: [".badge-container{display:flex;width:fit-content;align-items:center;gap:var(--ta-components-badge-gap);padding:var(--ta-components-badge-padding-vertical) var(--ta-components-badge-padding-horizontal);font-size:var(--ta-font-body-xs-default-size);font-weight:var(--ta-font-body-xs-bold-weight);border-radius:var(--ta-components-badge-radius);font-weight:var(--ta-components-badge-font-weight);letter-spacing:var(--ta-components-badge-letter-spacing)}.badge-container .value{white-space:nowrap}.badge-info{color:var(--ta-components-badge-info-color);background:var(--ta-components-badge-info-background)}.badge-danger{color:var(--ta-components-badge-danger-color);background:var(--ta-components-badge-danger-background)}.badge-warning{color:var(--ta-components-badge-warning-color);background:var(--ta-components-badge-warning-background)}.badge-success{color:var(--ta-components-badge-success-color);background:var(--ta-components-badge-success-background)}.badge-primary{color:var(--ta-components-badge-primary-color);background:var(--ta-components-badge-primary-background)}.badge-secondary{color:var(--ta-components-badge-secondary-color);background:var(--ta-components-badge-secondary-background)}.badge-purple{color:var(--ta-components-badge-purple-color);background:var(--ta-components-badge-purple-background)}.badge-orange{color:var(--ta-components-badge-orange-color);background:var(--ta-components-badge-orange-background)}\n"],
			dependencies: [
				{
					kind: "directive",
					type: NgClass,
					selector: "[ngClass]",
					inputs: ["class", "ngClass"]
				},
				{
					kind: "component",
					type: FontIconComponent,
					selector: "ta-font-icon",
					inputs: ["name", "type"]
				},
				{
					kind: "ngmodule",
					type: TranslateModule
				},
				{
					kind: "pipe",
					type: i1$3.TranslatePipe,
					name: "translate"
				}
			]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: BadgeComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-badge",
			imports: [
				NgClass,
				FontIconComponent,
				TranslateModule
			],
			template: "<span\n  class=\"badge-container\"\n  [ngClass]=\"this.getClass()\"\n  (click)=\"this.click()\"\n>\n  <span class=\"value\">{{ this.value() | translate }}</span>\n  @if (this.icon()) {\n  <ta-font-icon class=\"ml-space-xs\" [name]=\"this.icon()!\" type=\"xs\"></ta-font-icon>\n  } @if (this.showClickOption()) {\n  <ta-font-icon name=\"arrow-small\" type=\"xs\"></ta-font-icon>\n  }\n</span>\n",
			styles: [".badge-container{display:flex;width:fit-content;align-items:center;gap:var(--ta-components-badge-gap);padding:var(--ta-components-badge-padding-vertical) var(--ta-components-badge-padding-horizontal);font-size:var(--ta-font-body-xs-default-size);font-weight:var(--ta-font-body-xs-bold-weight);border-radius:var(--ta-components-badge-radius);font-weight:var(--ta-components-badge-font-weight);letter-spacing:var(--ta-components-badge-letter-spacing)}.badge-container .value{white-space:nowrap}.badge-info{color:var(--ta-components-badge-info-color);background:var(--ta-components-badge-info-background)}.badge-danger{color:var(--ta-components-badge-danger-color);background:var(--ta-components-badge-danger-background)}.badge-warning{color:var(--ta-components-badge-warning-color);background:var(--ta-components-badge-warning-background)}.badge-success{color:var(--ta-components-badge-success-color);background:var(--ta-components-badge-success-background)}.badge-primary{color:var(--ta-components-badge-primary-color);background:var(--ta-components-badge-primary-background)}.badge-secondary{color:var(--ta-components-badge-secondary-color);background:var(--ta-components-badge-secondary-background)}.badge-purple{color:var(--ta-components-badge-purple-color);background:var(--ta-components-badge-purple-background)}.badge-orange{color:var(--ta-components-badge-orange-color);background:var(--ta-components-badge-orange-background)}\n"]
		}]
	}],
	ctorParameters: () => [],
	propDecorators: {
		value: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "value",
				required: true
			}]
		}],
		type: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "type",
				required: false
			}]
		}],
		showClickOption: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "showClickOption",
				required: false
			}]
		}],
		icon: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "icon",
				required: false
			}]
		}],
		clickAction: [{
			type: i0.Output,
			args: ["clickAction"]
		}]
	}
});
var BooleanIconComponent = class BooleanIconComponent {
	constructor() {
		this.value = input(void 0, ...ngDevMode ? [{ debugName: "value" }] : /* istanbul ignore next */ []);
		this.size = input("md", ...ngDevMode ? [{ debugName: "size" }] : /* istanbul ignore next */ []);
		TaTranslationUI.getInstance();
	}
	getIconName() {
		return this.value() ? "task_alt" : "cancel";
	}
	getClass() {
		return `boolean-icon-${this.value() ? "success" : "error"} ${this.size()}`;
	}
	isNullValue() {
		return !isNonNullable(this.value());
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: BooleanIconComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: BooleanIconComponent,
			isStandalone: true,
			selector: "ta-boolean-icon",
			inputs: {
				value: {
					classPropertyName: "value",
					publicName: "value",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				size: {
					classPropertyName: "size",
					publicName: "size",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			ngImport: i0,
			template: "<div class=\"boolean-icon-container\" [ngClass]=\"this.getClass()\">\n  @if (this.isNullValue()) {\n  <span class=\"null-text\">{{\n    \"ui.boolean-icon.not-communicated\" | translate\n  }}</span>\n  } @else {\n  <ta-font-icon [name]=\"this.getIconName()\" [type]=\"this.size()\"> </ta-font-icon>\n  }\n</div>\n",
			styles: [".boolean-icon-container{display:inline-flex;align-items:center;gap:var(--ta-space-xs)}.boolean-icon-success{color:var(--ta-semantic-token-success)}.boolean-icon-error{color:var(--ta-semantic-token-alert)}.null-text{font-size:var(--ta-font-size-md)}\n"],
			dependencies: [
				{
					kind: "directive",
					type: NgClass,
					selector: "[ngClass]",
					inputs: ["class", "ngClass"]
				},
				{
					kind: "component",
					type: FontIconComponent,
					selector: "ta-font-icon",
					inputs: ["name", "type"]
				},
				{
					kind: "ngmodule",
					type: TranslateModule
				},
				{
					kind: "pipe",
					type: i1$3.TranslatePipe,
					name: "translate"
				}
			]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: BooleanIconComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-boolean-icon",
			imports: [
				NgClass,
				FontIconComponent,
				TranslateModule
			],
			template: "<div class=\"boolean-icon-container\" [ngClass]=\"this.getClass()\">\n  @if (this.isNullValue()) {\n  <span class=\"null-text\">{{\n    \"ui.boolean-icon.not-communicated\" | translate\n  }}</span>\n  } @else {\n  <ta-font-icon [name]=\"this.getIconName()\" [type]=\"this.size()\"> </ta-font-icon>\n  }\n</div>\n",
			styles: [".boolean-icon-container{display:inline-flex;align-items:center;gap:var(--ta-space-xs)}.boolean-icon-success{color:var(--ta-semantic-token-success)}.boolean-icon-error{color:var(--ta-semantic-token-alert)}.null-text{font-size:var(--ta-font-size-md)}\n"]
		}]
	}],
	ctorParameters: () => [],
	propDecorators: {
		value: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "value",
				required: false
			}]
		}],
		size: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "size",
				required: false
			}]
		}]
	}
});
var BulletComponent = class BulletComponent {
	constructor() {
		this.size = input("sm", ...ngDevMode ? [{ debugName: "size" }] : /* istanbul ignore next */ []);
		this.type = input("default", ...ngDevMode ? [{ debugName: "type" }] : /* istanbul ignore next */ []);
	}
	getClass() {
		return `bullet-${this.type()} ${this.size()}`;
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: BulletComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.1.0",
			version: "22.2.6",
			type: BulletComponent,
			isStandalone: true,
			selector: "ta-bullet",
			inputs: {
				size: {
					classPropertyName: "size",
					publicName: "size",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				type: {
					classPropertyName: "type",
					publicName: "type",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			ngImport: i0,
			template: "<span class=\"bullet-container\" [ngClass]=\"this.getClass()\">\n  <div>\n    <ng-content></ng-content>\n  </div>\n</span>\n",
			styles: [".bullet-container{display:inline-block;font-size:var(--ta-font-body-xs-default-size);font-weight:var(--ta-font-body-xs-default-weight);border-radius:var(--ta-radius-full);border:1px solid transparent;color:var(--ta-text-invert-primary);font-size:var(--ta-font-key-xxs-default-size);font-weight:var(--ta-font-key-xxs-bold-weight)}.bullet-container.xs{width:5px;height:5px}.bullet-container.sm{width:10px;height:10px}.bullet-container.md{width:14px;height:14px}.bullet-container.lg{width:20px;height:20px}.bullet-default{color:var(--ta-text-brand-primary);background:var(--ta-surface-default);border-color:var(--ta-border-brand)}.bullet-secondary{color:var(--ta-text-body);background:var(--ta-surface-secondary);border-color:var(--ta-neutral-600)}.bullet-success{color:var(--ta-text-success);background:var(--ta-surface-success);border-color:var(--ta-border-success)}.bullet-warning{color:var(--ta-text-warning);background:var(--ta-surface-warning);border-color:var(--ta-border-warning)}.bullet-alert{color:var(--ta-text-alert);background:var(--ta-surface-alert);border-color:var(--ta-border-alert)}.bullet-purple{color:var(--ta-semantic-purple-dark);background:var(--ta-semantic-purple-light);border-color:var(--ta-semantic-purple-dark)}.bullet-new{background:var(--ta-surface-brand-primary);border-color:var(--ta-surface-brand-primary)}.bullet-notif,.bullet-notif-highlight{height:16px;width:16px}.bullet-notif div,.bullet-notif-highlight div{align-items:center;display:flex;justify-content:center;margin:auto}.bullet-notif{background:var(--ta-surface-brand-primary);border-color:var(--ta-surface-brand-primary)}.bullet-notif-highlight{color:var(--ta-text-brand-primary);background:var(--ta-surface-brand-secondary);border-color:var(--ta-surface-brand-secondary)}\n"],
			dependencies: [{
				kind: "directive",
				type: NgClass,
				selector: "[ngClass]",
				inputs: ["class", "ngClass"]
			}]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: BulletComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-bullet",
			imports: [NgClass],
			template: "<span class=\"bullet-container\" [ngClass]=\"this.getClass()\">\n  <div>\n    <ng-content></ng-content>\n  </div>\n</span>\n",
			styles: [".bullet-container{display:inline-block;font-size:var(--ta-font-body-xs-default-size);font-weight:var(--ta-font-body-xs-default-weight);border-radius:var(--ta-radius-full);border:1px solid transparent;color:var(--ta-text-invert-primary);font-size:var(--ta-font-key-xxs-default-size);font-weight:var(--ta-font-key-xxs-bold-weight)}.bullet-container.xs{width:5px;height:5px}.bullet-container.sm{width:10px;height:10px}.bullet-container.md{width:14px;height:14px}.bullet-container.lg{width:20px;height:20px}.bullet-default{color:var(--ta-text-brand-primary);background:var(--ta-surface-default);border-color:var(--ta-border-brand)}.bullet-secondary{color:var(--ta-text-body);background:var(--ta-surface-secondary);border-color:var(--ta-neutral-600)}.bullet-success{color:var(--ta-text-success);background:var(--ta-surface-success);border-color:var(--ta-border-success)}.bullet-warning{color:var(--ta-text-warning);background:var(--ta-surface-warning);border-color:var(--ta-border-warning)}.bullet-alert{color:var(--ta-text-alert);background:var(--ta-surface-alert);border-color:var(--ta-border-alert)}.bullet-purple{color:var(--ta-semantic-purple-dark);background:var(--ta-semantic-purple-light);border-color:var(--ta-semantic-purple-dark)}.bullet-new{background:var(--ta-surface-brand-primary);border-color:var(--ta-surface-brand-primary)}.bullet-notif,.bullet-notif-highlight{height:16px;width:16px}.bullet-notif div,.bullet-notif-highlight div{align-items:center;display:flex;justify-content:center;margin:auto}.bullet-notif{background:var(--ta-surface-brand-primary);border-color:var(--ta-surface-brand-primary)}.bullet-notif-highlight{color:var(--ta-text-brand-primary);background:var(--ta-surface-brand-secondary);border-color:var(--ta-surface-brand-secondary)}\n"]
		}]
	}],
	propDecorators: {
		size: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "size",
				required: false
			}]
		}],
		type: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "type",
				required: false
			}]
		}]
	}
});
var ActionButtonComponent = class ActionButtonComponent {
	constructor() {
		this.actions = input.required(...ngDevMode ? [{ debugName: "actions" }] : /* istanbul ignore next */ []);
		this.isOpen = signal(false, ...ngDevMode ? [{ debugName: "isOpen" }] : /* istanbul ignore next */ []);
	}
	isFontIcon(action) {
		return isFontIcon(action.icon);
	}
	getFontIcon(action) {
		return getFontIcon(action.icon);
	}
	isLocalIcon(action) {
		return isLocalIcon(action.icon);
	}
	openBullet() {
		if (this.actions().length === 0) return;
		if (this.actions().length > 1) {
			this.isOpen.update((open) => !open);
			return;
		}
		this.actions()[0].callback();
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: ActionButtonComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: ActionButtonComponent,
			isStandalone: true,
			selector: "ta-action-button",
			inputs: { actions: {
				classPropertyName: "actions",
				publicName: "actions",
				isSignal: true,
				isRequired: true,
				transformFunction: null
			} },
			ngImport: i0,
			template: "<div class=\"container\">\n  <div\n    class=\"bullet\"\n    (click)=\"this.openBullet()\"\n    [ngClass]=\"{ open: this.isOpen() }\"\n  ></div>\n\n  <div class=\"items\">\n    @for (action of actions(); track action) {\n    <div\n      class=\"item\"\n      (click)=\"action.callback()\"\n      [ngClass]=\"{ show: this.isOpen() }\"\n    >\n      @if (this.isFontIcon(action)) {\n      <ta-font-icon [name]=\"this.getFontIcon(action)\"></ta-font-icon>\n      } @else if (this.isLocalIcon(action)) {\n      <ta-local-icon [type]=\"action.icon\"></ta-local-icon>\n      }\n    </div>\n    }\n  </div>\n</div>\n",
			styles: [".container{position:relative}.container .bullet{cursor:pointer;position:absolute;background-color:var(--ta-surface-invert);height:50px;width:50px;border-radius:50%;z-index:2;right:0}.container .bullet:before,.container .bullet:after{position:absolute;content:\"\";background-color:var(--ta-neutral-100);inset:0;margin:auto;border-radius:.5em;transition:all .25s}.container .bullet:before{height:25px;width:.25em}.container .bullet:after{width:25px;height:.25em}.container .bullet.open:before{transform:rotate(-45deg)}.container .bullet.open:after{transform:rotate(-45deg)}.container .item{cursor:pointer;position:absolute;right:0;width:50px;height:50px;line-height:62px;border-radius:50%;opacity:0;z-index:1;color:var(--ta-neutral-100);text-align:center;transform:rotate(90deg);transition-property:all;transition-duration:.35s;transition-timing-function:cubic-bezier(.175,.885,.32,1.275)}.container .item.show{opacity:1}.container .item:nth-of-type(1){background-color:purple;transform:translate(-5em);transition-delay:.2s}.container .item:nth-of-type(2){background-color:#6a5acd;transform:translate(-3.5em) translateY(-3.5em);transition-delay:.1s}.container .item:nth-of-type(3){background-color:#ba55d3;transform:translateY(-5em)}\n"],
			dependencies: [
				{
					kind: "directive",
					type: NgClass,
					selector: "[ngClass]",
					inputs: ["class", "ngClass"]
				},
				{
					kind: "component",
					type: FontIconComponent,
					selector: "ta-font-icon",
					inputs: ["name", "type"]
				},
				{
					kind: "component",
					type: LocalIconComponent,
					selector: "ta-local-icon",
					inputs: [
						"type",
						"size",
						"rotation"
					]
				}
			]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: ActionButtonComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-action-button",
			imports: [
				NgClass,
				FontIconComponent,
				LocalIconComponent
			],
			template: "<div class=\"container\">\n  <div\n    class=\"bullet\"\n    (click)=\"this.openBullet()\"\n    [ngClass]=\"{ open: this.isOpen() }\"\n  ></div>\n\n  <div class=\"items\">\n    @for (action of actions(); track action) {\n    <div\n      class=\"item\"\n      (click)=\"action.callback()\"\n      [ngClass]=\"{ show: this.isOpen() }\"\n    >\n      @if (this.isFontIcon(action)) {\n      <ta-font-icon [name]=\"this.getFontIcon(action)\"></ta-font-icon>\n      } @else if (this.isLocalIcon(action)) {\n      <ta-local-icon [type]=\"action.icon\"></ta-local-icon>\n      }\n    </div>\n    }\n  </div>\n</div>\n",
			styles: [".container{position:relative}.container .bullet{cursor:pointer;position:absolute;background-color:var(--ta-surface-invert);height:50px;width:50px;border-radius:50%;z-index:2;right:0}.container .bullet:before,.container .bullet:after{position:absolute;content:\"\";background-color:var(--ta-neutral-100);inset:0;margin:auto;border-radius:.5em;transition:all .25s}.container .bullet:before{height:25px;width:.25em}.container .bullet:after{width:25px;height:.25em}.container .bullet.open:before{transform:rotate(-45deg)}.container .bullet.open:after{transform:rotate(-45deg)}.container .item{cursor:pointer;position:absolute;right:0;width:50px;height:50px;line-height:62px;border-radius:50%;opacity:0;z-index:1;color:var(--ta-neutral-100);text-align:center;transform:rotate(90deg);transition-property:all;transition-duration:.35s;transition-timing-function:cubic-bezier(.175,.885,.32,1.275)}.container .item.show{opacity:1}.container .item:nth-of-type(1){background-color:purple;transform:translate(-5em);transition-delay:.2s}.container .item:nth-of-type(2){background-color:#6a5acd;transform:translate(-3.5em) translateY(-3.5em);transition-delay:.1s}.container .item:nth-of-type(3){background-color:#ba55d3;transform:translateY(-5em)}\n"]
		}]
	}],
	propDecorators: { actions: [{
		type: i0.Input,
		args: [{
			isSignal: true,
			alias: "actions",
			required: true
		}]
	}] }
});
var CopyLinkButtonComponent = class CopyLinkButtonComponent {
	constructor() {
		this.state = input("classic", ...ngDevMode ? [{ debugName: "state" }] : /* istanbul ignore next */ []);
		this.size = input("medium", ...ngDevMode ? [{ debugName: "size" }] : /* istanbul ignore next */ []);
		this.value = input(null, ...ngDevMode ? [{ debugName: "value" }] : /* istanbul ignore next */ []);
		this.stopPropagationActivation = input(true, ...ngDevMode ? [{ debugName: "stopPropagationActivation" }] : /* istanbul ignore next */ []);
		this.action = output();
		this._sizeMap = {
			small: "sm",
			medium: "md",
			large: "lg"
		};
	}
	async handleClick() {
		if (this.state() !== "classic") return;
		const text = this.value();
		if (text) await navigator.clipboard.writeText(text);
		this.action.emit();
	}
	getIconSize() {
		return this._sizeMap[this.size()] || "md";
	}
	getClass() {
		const css = {};
		css[this.state()] = true;
		css[this.size()] = true;
		return css;
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: CopyLinkButtonComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.1.0",
			version: "22.2.6",
			type: CopyLinkButtonComponent,
			isStandalone: true,
			selector: "ta-copy-link-button",
			inputs: {
				state: {
					classPropertyName: "state",
					publicName: "state",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				size: {
					classPropertyName: "size",
					publicName: "size",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				value: {
					classPropertyName: "value",
					publicName: "value",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				stopPropagationActivation: {
					classPropertyName: "stopPropagationActivation",
					publicName: "stopPropagationActivation",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			outputs: { action: "action" },
			ngImport: i0,
			template: "<button\n  appStopPropagation\n  [stopPropagationActivation]=\"this.stopPropagationActivation()\"\n  type=\"button\"\n  class=\"copy-link-button pointer\"\n  [ngClass]=\"this.getClass()\"\n  (click)=\"this.handleClick()\"\n>\n  <div class=\"flex-row g-space-sm align-center justify-center\">\n    <ta-font-icon name=\"content_copy\" [type]=\"this.getIconSize()\"></ta-font-icon>\n    <ng-content></ng-content>\n  </div>\n</button>\n",
			styles: [".copy-link-button{width:100%;border:1px solid var(--ta-border-primary);border-radius:var(--ta-radius-full);padding:var(--ta-space-sm) var(--ta-space-lg);background-color:transparent;color:var(--ta-text-primary);font-weight:var(--ta-font-weight-bold);transition:background-color .2s ease,transform .1s ease;font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-default-weight);align-items:center;display:flex;justify-content:center;margin:auto;gap:var(--ta-components-button-gap)}.copy-link-button:hover{background-color:var(--ta-surface-hover)}.copy-link-button:active{transform:scale(.98)}.copy-link-button.small{font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight);padding:var(--ta-space-xs) var(--ta-space-md)}.copy-link-button.large{padding:var(--ta-space-md) var(--ta-space-xl)}.copy-link-button.disabled{cursor:not-allowed;color:var(--ta-components-brand-button-disabled-color);border-color:var(--ta-components-brand-button-disabled-color)}.copy-link-button.disabled:hover{background-color:transparent}.copy-link-button.inactive{cursor:not-allowed;opacity:.5}.copy-link-button.inactive:hover{background-color:transparent}\n"],
			dependencies: [
				{
					kind: "directive",
					type: NgClass,
					selector: "[ngClass]",
					inputs: ["class", "ngClass"]
				},
				{
					kind: "component",
					type: FontIconComponent,
					selector: "ta-font-icon",
					inputs: ["name", "type"]
				},
				{
					kind: "directive",
					type: StopPropagationDirective,
					selector: "[appStopPropagation]",
					inputs: ["stopPropagationActivation"]
				}
			]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: CopyLinkButtonComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-copy-link-button",
			imports: [
				NgClass,
				FontIconComponent,
				StopPropagationDirective
			],
			template: "<button\n  appStopPropagation\n  [stopPropagationActivation]=\"this.stopPropagationActivation()\"\n  type=\"button\"\n  class=\"copy-link-button pointer\"\n  [ngClass]=\"this.getClass()\"\n  (click)=\"this.handleClick()\"\n>\n  <div class=\"flex-row g-space-sm align-center justify-center\">\n    <ta-font-icon name=\"content_copy\" [type]=\"this.getIconSize()\"></ta-font-icon>\n    <ng-content></ng-content>\n  </div>\n</button>\n",
			styles: [".copy-link-button{width:100%;border:1px solid var(--ta-border-primary);border-radius:var(--ta-radius-full);padding:var(--ta-space-sm) var(--ta-space-lg);background-color:transparent;color:var(--ta-text-primary);font-weight:var(--ta-font-weight-bold);transition:background-color .2s ease,transform .1s ease;font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-default-weight);align-items:center;display:flex;justify-content:center;margin:auto;gap:var(--ta-components-button-gap)}.copy-link-button:hover{background-color:var(--ta-surface-hover)}.copy-link-button:active{transform:scale(.98)}.copy-link-button.small{font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight);padding:var(--ta-space-xs) var(--ta-space-md)}.copy-link-button.large{padding:var(--ta-space-md) var(--ta-space-xl)}.copy-link-button.disabled{cursor:not-allowed;color:var(--ta-components-brand-button-disabled-color);border-color:var(--ta-components-brand-button-disabled-color)}.copy-link-button.disabled:hover{background-color:transparent}.copy-link-button.inactive{cursor:not-allowed;opacity:.5}.copy-link-button.inactive:hover{background-color:transparent}\n"]
		}]
	}],
	ctorParameters: () => [],
	propDecorators: {
		state: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "state",
				required: false
			}]
		}],
		size: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "size",
				required: false
			}]
		}],
		value: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "value",
				required: false
			}]
		}],
		stopPropagationActivation: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "stopPropagationActivation",
				required: false
			}]
		}],
		action: [{
			type: i0.Output,
			args: ["action"]
		}]
	}
});
var DualButtonComponent = class DualButtonComponent {
	constructor() {
		this.isFull = input(false, ...ngDevMode ? [{ debugName: "isFull" }] : /* istanbul ignore next */ []);
		this.first = input.required(...ngDevMode ? [{ debugName: "first" }] : /* istanbul ignore next */ []);
		this.second = input.required(...ngDevMode ? [{ debugName: "second" }] : /* istanbul ignore next */ []);
		this.type = input("primary", ...ngDevMode ? [{ debugName: "type" }] : /* istanbul ignore next */ []);
		TaTranslationUI.getInstance();
	}
	getClass() {
		const css = {};
		css[this.type()] = true;
		return css;
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: DualButtonComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.1.0",
			version: "22.2.6",
			type: DualButtonComponent,
			isStandalone: true,
			selector: "ta-dual-button",
			inputs: {
				isFull: {
					classPropertyName: "isFull",
					publicName: "isFull",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				first: {
					classPropertyName: "first",
					publicName: "first",
					isSignal: true,
					isRequired: true,
					transformFunction: null
				},
				second: {
					classPropertyName: "second",
					publicName: "second",
					isSignal: true,
					isRequired: true,
					transformFunction: null
				},
				type: {
					classPropertyName: "type",
					publicName: "type",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			ngImport: i0,
			template: "<div class=\"dual-button row\" [class.full]=\"this.isFull()\">\n  <div\n    class=\"col first\"\n    (click)=\"this.first().callback()\"\n    [ngClass]=\"this.getClass()\"\n  >\n    <div class=\"flex-start\">\n      <ta-font-icon class=\"icon\" [name]=\"this.first().icon\"></ta-font-icon>\n      <span class=\"label\">{{ this.first().label | translate }}</span>\n    </div>\n  </div>\n  <div\n    class=\"col second\"\n    (click)=\"this.second().callback()\"\n    [ngClass]=\"this.getClass()\"\n  >\n    <div class=\"flex-start\">\n      <span class=\"label\">{{ this.second().label | translate }}</span>\n      <ta-font-icon class=\"icon\" [name]=\"this.second().icon\"></ta-font-icon>\n    </div>\n  </div>\n</div>\n",
			styles: [".dual-button{display:flex;flex-direction:row;border:1px solid var(--ta-brand-50);border-radius:60px}.dual-button .first,.dual-button .second{flex:1;width:100%;font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-default-weight);padding:var(--ta-space-sm) 0}.dual-button .first.primary,.dual-button .second.primary{color:var(--ta-text-invert-primary)}.dual-button .first.secondary,.dual-button .second.secondary{color:var(--ta-text-primary);border:1px solid var(--ta-border-secondary)}.dual-button .first>div,.dual-button .second>div{justify-content:center;margin:auto}.dual-button .first .icon,.dual-button .second .icon{color:var(--ta-surface-brand-primary);margin:auto var(--ta-space-sm)}.dual-button .first{border-right:1px solid var(--ta-brand-700)}.dual-button .second{border-left:1px solid var(--ta-brand-700)}.dual-button.full{background-color:var(--ta-brand-700);border:1px solid var(--ta-text-invert-primary);color:var(--ta-text-invert-primary)}.dual-button.full .first .icon,.dual-button.full .second .icon{color:var(--ta-text-invert-primary)}.dual-button.full .first{border-right:1px solid var(--ta-text-invert-primary)}.dual-button.full .second{border-left:1px solid var(--ta-text-invert-primary)}\n"],
			dependencies: [
				{
					kind: "directive",
					type: NgClass,
					selector: "[ngClass]",
					inputs: ["class", "ngClass"]
				},
				{
					kind: "component",
					type: FontIconComponent,
					selector: "ta-font-icon",
					inputs: ["name", "type"]
				},
				{
					kind: "ngmodule",
					type: TranslateModule
				},
				{
					kind: "pipe",
					type: i1$3.TranslatePipe,
					name: "translate"
				}
			]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: DualButtonComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-dual-button",
			imports: [
				NgClass,
				FontIconComponent,
				TranslateModule
			],
			template: "<div class=\"dual-button row\" [class.full]=\"this.isFull()\">\n  <div\n    class=\"col first\"\n    (click)=\"this.first().callback()\"\n    [ngClass]=\"this.getClass()\"\n  >\n    <div class=\"flex-start\">\n      <ta-font-icon class=\"icon\" [name]=\"this.first().icon\"></ta-font-icon>\n      <span class=\"label\">{{ this.first().label | translate }}</span>\n    </div>\n  </div>\n  <div\n    class=\"col second\"\n    (click)=\"this.second().callback()\"\n    [ngClass]=\"this.getClass()\"\n  >\n    <div class=\"flex-start\">\n      <span class=\"label\">{{ this.second().label | translate }}</span>\n      <ta-font-icon class=\"icon\" [name]=\"this.second().icon\"></ta-font-icon>\n    </div>\n  </div>\n</div>\n",
			styles: [".dual-button{display:flex;flex-direction:row;border:1px solid var(--ta-brand-50);border-radius:60px}.dual-button .first,.dual-button .second{flex:1;width:100%;font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-default-weight);padding:var(--ta-space-sm) 0}.dual-button .first.primary,.dual-button .second.primary{color:var(--ta-text-invert-primary)}.dual-button .first.secondary,.dual-button .second.secondary{color:var(--ta-text-primary);border:1px solid var(--ta-border-secondary)}.dual-button .first>div,.dual-button .second>div{justify-content:center;margin:auto}.dual-button .first .icon,.dual-button .second .icon{color:var(--ta-surface-brand-primary);margin:auto var(--ta-space-sm)}.dual-button .first{border-right:1px solid var(--ta-brand-700)}.dual-button .second{border-left:1px solid var(--ta-brand-700)}.dual-button.full{background-color:var(--ta-brand-700);border:1px solid var(--ta-text-invert-primary);color:var(--ta-text-invert-primary)}.dual-button.full .first .icon,.dual-button.full .second .icon{color:var(--ta-text-invert-primary)}.dual-button.full .first{border-right:1px solid var(--ta-text-invert-primary)}.dual-button.full .second{border-left:1px solid var(--ta-text-invert-primary)}\n"]
		}]
	}],
	ctorParameters: () => [],
	propDecorators: {
		isFull: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "isFull",
				required: false
			}]
		}],
		first: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "first",
				required: true
			}]
		}],
		second: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "second",
				required: true
			}]
		}],
		type: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "type",
				required: false
			}]
		}]
	}
});
var ItsmeButtonComponent = class ItsmeButtonComponent {
	constructor() {
		this.state = input("classic", ...ngDevMode ? [{ debugName: "state" }] : /* istanbul ignore next */ []);
		this.size = input("medium", ...ngDevMode ? [{ debugName: "size" }] : /* istanbul ignore next */ []);
		this.mode = input("full", ...ngDevMode ? [{ debugName: "mode" }] : /* istanbul ignore next */ []);
		this.stopPropagationActivation = input(true, ...ngDevMode ? [{ debugName: "stopPropagationActivation" }] : /* istanbul ignore next */ []);
		this.action = output();
	}
	handleClick() {
		if (this.state() === "classic") this.action.emit();
	}
	getClass() {
		const css = {};
		css[this.state()] = true;
		css[this.size()] = true;
		css[this.mode()] = true;
		return css;
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: ItsmeButtonComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: ItsmeButtonComponent,
			isStandalone: true,
			selector: "ta-itsme-button",
			inputs: {
				state: {
					classPropertyName: "state",
					publicName: "state",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				size: {
					classPropertyName: "size",
					publicName: "size",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				mode: {
					classPropertyName: "mode",
					publicName: "mode",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				stopPropagationActivation: {
					classPropertyName: "stopPropagationActivation",
					publicName: "stopPropagationActivation",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			outputs: { action: "action" },
			ngImport: i0,
			template: "<button\n  appStopPropagation\n  [stopPropagationActivation]=\"this.stopPropagationActivation()\"\n  type=\"button\"\n  class=\"itsme-button pointer\"\n  [ngClass]=\"this.getClass()\"\n  (click)=\"this.handleClick()\"\n>\n  <div class=\"flex-row g-space-sm align-center justify-center\">\n    <svg\n      class=\"itsme-logo\"\n      xmlns=\"http://www.w3.org/2000/svg\"\n      viewBox=\"0 0 362.75 362.75\"\n    >\n      <path\n        class=\"itsme-logo-bg\"\n        d=\"M19.41,260C4.13,244.72-3.8,215.14,1.79,194.27L32.3,80.42C37.89,59.55,59.55,37.89,80.42,32.3L194.27,1.79C215.14-3.8,244.72,4.13,260,19.41l83.34,83.34C358.62,118,366.54,147.61,361,168.48L330.45,282.33c-5.59,20.87-27.25,42.53-48.12,48.12L168.48,361c-20.87,5.59-50.45-2.33-65.73-17.61Z\"\n      />\n      <path\n        class=\"itsme-logo-text\"\n        d=\"M222.61,130.62c-10.83-3.7-17.71-5.12-17.22-11.54.38-5,4.17-7.57,11.12-7,5.07.39,8.14,2.49,9.69,5.65a12,12,0,0,0,10.53,6.68c10.1.22,16.25-11.51,9.92-19.39-5.69-7.08-15.05-11.87-28.25-12.88-23.17-1.78-37.77,8.58-39.13,26.22-1.45,18.89,11.25,24,30.47,30.49,13.13,4.23,16.38,6.28,16,11.8-.41,5.35-5.1,8-12.23,7.49-5.94-.46-9.59-2.81-11.31-6.34-1.93-4-6.26-6.21-10.67-6.3h0a11.86,11.86,0,0,0-8.83,3.56l0,0s-5,5.59-14.75,5.59c-7.09-.19-13.37-4-13.37-13.93l.24-33.2a14.23,14.23,0,1,0,7.4-26.34,13.86,13.86,0,0,0-7.24,2.1L155,81.09a7.78,7.78,0,0,0-7.78-7.83H136.66A7.78,7.78,0,0,0,128.88,81l-.46,71.28c-.69,8.87-6.82,12.28-13.68,12.33-7.28,0-13.82-3.81-13.82-13.93l.49-45a5.14,5.14,0,0,0-5.14-5.18H80.46a5.14,5.14,0,0,0-5.14,5.1l-.5,51.36C74.64,178.37,91.51,188,114.74,188c9.72,0,16.39-3.92,21-9.37C141.64,185,150.85,188,162,188s19.49-1.46,27.77-6.16c5.76,3.39,13.1,5.51,22,6.19,24.06,1.85,38.7-9,40.14-27.76C253.17,143.54,240.6,136.83,222.61,130.62Z\"\n      />\n      <path\n        class=\"itsme-logo-text\"\n        d=\"M89,89.1A14.23,14.23,0,1,0,74.82,75,14.19,14.19,0,0,0,89,89.1Z\"\n      />\n      <path\n        class=\"itsme-logo-text\"\n        d=\"M256.05,193.92c-23.32,0-40.82,13.12-45.64,35.27C209.09,208.44,195.86,196,176.35,196c-13.61,0-22.51,6.11-27.74,14.31C142.67,201.1,132.73,196,120.34,196c-11.5,0-47.81-1.4-47.81,45.25,0,1,0,1.84,0,2.73l0,.06v31.17a12.74,12.74,0,1,0,25.47,0V237.91c0-10.82,6.11-18.14,16.23-18.14,9.25,0,14.65,6.45,14.65,18v37.51a12.74,12.74,0,0,0,25.48,0V234.77c1-9.07,6.63-15,15.7-15,9.77,0,15,6.45,15,18v37.51a12.74,12.74,0,1,0,25.47,0V255.34c5,21.74,22.5,34.76,46.22,34.76,11.15,0,21.73-3.41,29.42-9,.27-.19.52-.38.78-.57s.6-.42.88-.65c0,0,0-.08.06-.11.42-.34.87-.67,1.27-1,7.46-6.82,3.17-19.35-6.85-20.67a12,12,0,0,0-11.43,5l0,0c-2.91,3.8-7.94,5.94-14.82,5.94-11.8,0-18.77-7.33-19.31-18.77H291.9a8.31,8.31,0,0,0,8.31-8.31v-2.06C300.21,211.09,282.69,193.92,256.05,193.92Zm-19.31,39c.71-11.8,8-18.59,19.13-18.59,11.8,0,17.52,7.33,18.06,18.59Z\"\n      />\n    </svg>\n    @if (this.mode() === 'full') {\n    <ng-content></ng-content>\n    }\n  </div>\n</button>\n",
			styles: [".itsme-button{width:100%;border:none;border-radius:var(--ta-radius-full);padding:var(--ta-space-sm) var(--ta-space-lg);background-color:var(--ta-components-brand-button-itsme-background);color:var(--ta-components-brand-button-color);font-weight:var(--ta-font-weight-bold);transition:background-color .2s ease,opacity .2s ease,transform .1s ease;font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-default-weight);align-items:center;display:flex;justify-content:center;margin:auto;gap:var(--ta-components-button-gap)}.itsme-button:hover{background-color:var(--ta-components-brand-button-itsme-hover)}.itsme-button:active{transform:scale(.98);background-color:var(--ta-components-brand-button-itsme-active)}.itsme-button.small{font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight);padding:var(--ta-space-xs) var(--ta-space-md)}.itsme-button.small .itsme-logo{height:24px}.itsme-button.medium .itsme-logo{height:32px}.itsme-button.large{padding:var(--ta-space-md) var(--ta-space-xl)}.itsme-button.large .itsme-logo{height:40px}.itsme-button.logo{padding:var(--ta-space-sm);width:auto}.itsme-button.disabled{cursor:not-allowed;background:var(--ta-components-brand-button-disabled-background);color:var(--ta-components-brand-button-disabled-color)}.itsme-button.disabled:hover{opacity:1;background-color:var(--ta-components-brand-button-disabled-background)}.itsme-button.inactive{cursor:not-allowed;opacity:.5}.itsme-button.inactive:hover{opacity:.5;background-color:var(--ta-components-brand-button-itsme-background)}.itsme-logo{height:32px;width:auto;flex-shrink:0}.itsme-button .itsme-logo-bg{fill:var(--ta-components-brand-button-color)}.itsme-button .itsme-logo-text{fill:var(--ta-components-brand-button-itsme-background)}.itsme-button.disabled .itsme-logo-bg{fill:var(--ta-components-brand-button-disabled-logo)}.itsme-button.disabled .itsme-logo-text{fill:var(--ta-components-brand-button-disabled-color)}\n"],
			dependencies: [{
				kind: "directive",
				type: NgClass,
				selector: "[ngClass]",
				inputs: ["class", "ngClass"]
			}, {
				kind: "directive",
				type: StopPropagationDirective,
				selector: "[appStopPropagation]",
				inputs: ["stopPropagationActivation"]
			}]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: ItsmeButtonComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-itsme-button",
			imports: [NgClass, StopPropagationDirective],
			template: "<button\n  appStopPropagation\n  [stopPropagationActivation]=\"this.stopPropagationActivation()\"\n  type=\"button\"\n  class=\"itsme-button pointer\"\n  [ngClass]=\"this.getClass()\"\n  (click)=\"this.handleClick()\"\n>\n  <div class=\"flex-row g-space-sm align-center justify-center\">\n    <svg\n      class=\"itsme-logo\"\n      xmlns=\"http://www.w3.org/2000/svg\"\n      viewBox=\"0 0 362.75 362.75\"\n    >\n      <path\n        class=\"itsme-logo-bg\"\n        d=\"M19.41,260C4.13,244.72-3.8,215.14,1.79,194.27L32.3,80.42C37.89,59.55,59.55,37.89,80.42,32.3L194.27,1.79C215.14-3.8,244.72,4.13,260,19.41l83.34,83.34C358.62,118,366.54,147.61,361,168.48L330.45,282.33c-5.59,20.87-27.25,42.53-48.12,48.12L168.48,361c-20.87,5.59-50.45-2.33-65.73-17.61Z\"\n      />\n      <path\n        class=\"itsme-logo-text\"\n        d=\"M222.61,130.62c-10.83-3.7-17.71-5.12-17.22-11.54.38-5,4.17-7.57,11.12-7,5.07.39,8.14,2.49,9.69,5.65a12,12,0,0,0,10.53,6.68c10.1.22,16.25-11.51,9.92-19.39-5.69-7.08-15.05-11.87-28.25-12.88-23.17-1.78-37.77,8.58-39.13,26.22-1.45,18.89,11.25,24,30.47,30.49,13.13,4.23,16.38,6.28,16,11.8-.41,5.35-5.1,8-12.23,7.49-5.94-.46-9.59-2.81-11.31-6.34-1.93-4-6.26-6.21-10.67-6.3h0a11.86,11.86,0,0,0-8.83,3.56l0,0s-5,5.59-14.75,5.59c-7.09-.19-13.37-4-13.37-13.93l.24-33.2a14.23,14.23,0,1,0,7.4-26.34,13.86,13.86,0,0,0-7.24,2.1L155,81.09a7.78,7.78,0,0,0-7.78-7.83H136.66A7.78,7.78,0,0,0,128.88,81l-.46,71.28c-.69,8.87-6.82,12.28-13.68,12.33-7.28,0-13.82-3.81-13.82-13.93l.49-45a5.14,5.14,0,0,0-5.14-5.18H80.46a5.14,5.14,0,0,0-5.14,5.1l-.5,51.36C74.64,178.37,91.51,188,114.74,188c9.72,0,16.39-3.92,21-9.37C141.64,185,150.85,188,162,188s19.49-1.46,27.77-6.16c5.76,3.39,13.1,5.51,22,6.19,24.06,1.85,38.7-9,40.14-27.76C253.17,143.54,240.6,136.83,222.61,130.62Z\"\n      />\n      <path\n        class=\"itsme-logo-text\"\n        d=\"M89,89.1A14.23,14.23,0,1,0,74.82,75,14.19,14.19,0,0,0,89,89.1Z\"\n      />\n      <path\n        class=\"itsme-logo-text\"\n        d=\"M256.05,193.92c-23.32,0-40.82,13.12-45.64,35.27C209.09,208.44,195.86,196,176.35,196c-13.61,0-22.51,6.11-27.74,14.31C142.67,201.1,132.73,196,120.34,196c-11.5,0-47.81-1.4-47.81,45.25,0,1,0,1.84,0,2.73l0,.06v31.17a12.74,12.74,0,1,0,25.47,0V237.91c0-10.82,6.11-18.14,16.23-18.14,9.25,0,14.65,6.45,14.65,18v37.51a12.74,12.74,0,0,0,25.48,0V234.77c1-9.07,6.63-15,15.7-15,9.77,0,15,6.45,15,18v37.51a12.74,12.74,0,1,0,25.47,0V255.34c5,21.74,22.5,34.76,46.22,34.76,11.15,0,21.73-3.41,29.42-9,.27-.19.52-.38.78-.57s.6-.42.88-.65c0,0,0-.08.06-.11.42-.34.87-.67,1.27-1,7.46-6.82,3.17-19.35-6.85-20.67a12,12,0,0,0-11.43,5l0,0c-2.91,3.8-7.94,5.94-14.82,5.94-11.8,0-18.77-7.33-19.31-18.77H291.9a8.31,8.31,0,0,0,8.31-8.31v-2.06C300.21,211.09,282.69,193.92,256.05,193.92Zm-19.31,39c.71-11.8,8-18.59,19.13-18.59,11.8,0,17.52,7.33,18.06,18.59Z\"\n      />\n    </svg>\n    @if (this.mode() === 'full') {\n    <ng-content></ng-content>\n    }\n  </div>\n</button>\n",
			styles: [".itsme-button{width:100%;border:none;border-radius:var(--ta-radius-full);padding:var(--ta-space-sm) var(--ta-space-lg);background-color:var(--ta-components-brand-button-itsme-background);color:var(--ta-components-brand-button-color);font-weight:var(--ta-font-weight-bold);transition:background-color .2s ease,opacity .2s ease,transform .1s ease;font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-default-weight);align-items:center;display:flex;justify-content:center;margin:auto;gap:var(--ta-components-button-gap)}.itsme-button:hover{background-color:var(--ta-components-brand-button-itsme-hover)}.itsme-button:active{transform:scale(.98);background-color:var(--ta-components-brand-button-itsme-active)}.itsme-button.small{font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight);padding:var(--ta-space-xs) var(--ta-space-md)}.itsme-button.small .itsme-logo{height:24px}.itsme-button.medium .itsme-logo{height:32px}.itsme-button.large{padding:var(--ta-space-md) var(--ta-space-xl)}.itsme-button.large .itsme-logo{height:40px}.itsme-button.logo{padding:var(--ta-space-sm);width:auto}.itsme-button.disabled{cursor:not-allowed;background:var(--ta-components-brand-button-disabled-background);color:var(--ta-components-brand-button-disabled-color)}.itsme-button.disabled:hover{opacity:1;background-color:var(--ta-components-brand-button-disabled-background)}.itsme-button.inactive{cursor:not-allowed;opacity:.5}.itsme-button.inactive:hover{opacity:.5;background-color:var(--ta-components-brand-button-itsme-background)}.itsme-logo{height:32px;width:auto;flex-shrink:0}.itsme-button .itsme-logo-bg{fill:var(--ta-components-brand-button-color)}.itsme-button .itsme-logo-text{fill:var(--ta-components-brand-button-itsme-background)}.itsme-button.disabled .itsme-logo-bg{fill:var(--ta-components-brand-button-disabled-logo)}.itsme-button.disabled .itsme-logo-text{fill:var(--ta-components-brand-button-disabled-color)}\n"]
		}]
	}],
	ctorParameters: () => [],
	propDecorators: {
		state: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "state",
				required: false
			}]
		}],
		size: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "size",
				required: false
			}]
		}],
		mode: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "mode",
				required: false
			}]
		}],
		stopPropagationActivation: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "stopPropagationActivation",
				required: false
			}]
		}],
		action: [{
			type: i0.Output,
			args: ["action"]
		}]
	}
});
var VeriffButtonComponent = class VeriffButtonComponent {
	constructor() {
		this.state = input("classic", ...ngDevMode ? [{ debugName: "state" }] : /* istanbul ignore next */ []);
		this.size = input("medium", ...ngDevMode ? [{ debugName: "size" }] : /* istanbul ignore next */ []);
		this.mode = input("full", ...ngDevMode ? [{ debugName: "mode" }] : /* istanbul ignore next */ []);
		this.stopPropagationActivation = input(true, ...ngDevMode ? [{ debugName: "stopPropagationActivation" }] : /* istanbul ignore next */ []);
		this.action = output();
	}
	handleClick() {
		if (this.state() === "classic") this.action.emit();
	}
	getClass() {
		const css = {};
		css[this.state()] = true;
		css[this.size()] = true;
		css[this.mode()] = true;
		return css;
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: VeriffButtonComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: VeriffButtonComponent,
			isStandalone: true,
			selector: "ta-veriff-button",
			inputs: {
				state: {
					classPropertyName: "state",
					publicName: "state",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				size: {
					classPropertyName: "size",
					publicName: "size",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				mode: {
					classPropertyName: "mode",
					publicName: "mode",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				stopPropagationActivation: {
					classPropertyName: "stopPropagationActivation",
					publicName: "stopPropagationActivation",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			outputs: { action: "action" },
			ngImport: i0,
			template: "<button\n  appStopPropagation\n  [stopPropagationActivation]=\"this.stopPropagationActivation()\"\n  type=\"button\"\n  class=\"veriff-button pointer\"\n  [ngClass]=\"this.getClass()\"\n  (click)=\"this.handleClick()\"\n>\n  <div class=\"flex-row g-space-sm align-center justify-center\">\n    <svg\n      class=\"veriff-logo\"\n      xmlns=\"http://www.w3.org/2000/svg\"\n      viewBox=\"0 0 123 34\"\n    >\n      <path class=\"veriff-logo-text\" d=\"M10.4768 28.57C10.0341 26.3321 9.03808 23.2596 5.68107 13.7011H0L7.78378 33.5388H13.0958L20.4739 13.7009H14.9034C11.7309 23.0698 10.8457 26.0665 10.4768 28.5699V28.57Z\"/>\n      <path class=\"veriff-logo-text\" d=\"M30.5005 13.2837C24.672 13.2837 20.54 17.7216 20.54 23.6769C20.54 29.8215 24.8193 33.9181 30.7954 33.9181C34.5922 33.9181 37.8375 31.8934 39.38 29.0057L35.4804 26.8252C34.7056 28.3802 33.1195 29.4802 30.8324 29.4802C28.1396 29.4802 26.0367 27.7353 25.7786 25.3079H40.4236C40.6819 17.3423 36.3658 13.2837 30.5005 13.2837ZM25.7417 21.5525C25.9261 19.2389 27.8813 17.6079 30.5005 17.6079C33.1197 17.6079 35.0009 19.2389 35.1116 21.5525H25.7417Z\"/>\n      <path class=\"veriff-logo-text\" d=\"M61.4508 13.7012H56.2125V33.5391H61.4508V13.7012Z\"/>\n      <path class=\"veriff-logo-text\" d=\"M86.9081 9.30115C87.6089 9.30115 88.4207 9.41488 89.2321 9.64232V5.31831C88.3469 5.01499 87.1295 4.78711 85.9122 4.78711C82.4446 4.78711 78.9768 6.68373 78.9768 12.2975V13.701H71.3374V13.0561C71.0421 10.2112 72.1488 9.30115 74.0302 9.30115C74.7311 9.30115 75.5428 9.41488 76.3543 9.64232V5.31831C75.469 5.01499 74.2517 4.78711 73.0344 4.78711C69.5668 4.78711 66.099 6.68373 66.099 12.2975V13.701H63.8118V17.9097H66.099V33.5388H71.3374V17.9097H78.9768V33.5388H84.2152V17.9097H89.2321V13.701H84.2152V13.0561C83.9201 10.2112 85.0267 9.30115 86.9081 9.30115Z\"/>\n      <path class=\"veriff-logo-text\" d=\"M48.2629 19.7799V19.0053L47.6931 13.7012H43.1353V33.539H48.2629V25.5001C48.2629 21.3067 51.0787 18.7061 54.1685 18.7061V13.4736C50.5407 13.8448 48.263 15.9923 48.2629 19.78V19.7799Z\"/>\n      <path class=\"veriff-logo-text\" d=\"M61.493 6.5354H56.1703V10.8529H61.493V6.5354Z\"/>\n      <path class=\"veriff-logo-icon\" d=\"M112.359 13.5279V26.9183L112.403 26.9178C113.278 20.1537 117.169 15.7328 123 13.6283V-0.000488281C116.295 1.20202 112.359 5.56111 112.359 13.5279Z\"/>\n      <path class=\"veriff-logo-icon\" d=\"M99.8551 24.9807L110.496 33.9995V16.1118L99.8551 7.09302V24.9807Z\"/>\n    </svg>\n    @if (this.mode() === 'full') {\n    <ng-content></ng-content>\n    }\n  </div>\n</button>\n",
			styles: [".veriff-button{width:100%;border:none;border-radius:var(--ta-radius-full);padding:var(--ta-space-sm) var(--ta-space-lg);background-color:var(--ta-components-brand-button-veriff-background);color:var(--ta-components-brand-button-color);font-weight:var(--ta-font-weight-bold);transition:background-color .2s ease,opacity .2s ease,transform .1s ease;font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-default-weight);align-items:center;display:flex;justify-content:center;margin:auto;gap:var(--ta-components-button-gap)}.veriff-button:hover{background-color:var(--ta-components-brand-button-veriff-hover)}.veriff-button:active{transform:scale(.98);background-color:var(--ta-components-brand-button-veriff-active)}.veriff-button.small{font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight);padding:var(--ta-space-xs) var(--ta-space-md)}.veriff-button.small .veriff-logo{height:24px}.veriff-button.medium .veriff-logo{height:32px}.veriff-button.large{padding:var(--ta-space-md) var(--ta-space-xl)}.veriff-button.large .veriff-logo{height:40px}.veriff-button.logo{padding:var(--ta-space-sm);width:auto}.veriff-button.disabled{cursor:not-allowed;background:var(--ta-components-brand-button-disabled-background);color:var(--ta-components-brand-button-disabled-color)}.veriff-button.disabled:hover{opacity:1;background-color:var(--ta-components-brand-button-disabled-background)}.veriff-button.inactive{cursor:not-allowed;opacity:.5}.veriff-button.inactive:hover{opacity:.5;background-color:var(--ta-components-brand-button-veriff-background)}.veriff-logo{height:32px;width:auto;flex-shrink:0}.veriff-button .veriff-logo-text{fill:var(--ta-components-brand-button-color)}.veriff-button .veriff-logo-icon{fill:var(--ta-components-brand-button-veriff-icon)}.veriff-button.disabled .veriff-logo-text,.veriff-button.disabled .veriff-logo-icon{fill:var(--ta-components-brand-button-disabled-color)}\n"],
			dependencies: [{
				kind: "directive",
				type: NgClass,
				selector: "[ngClass]",
				inputs: ["class", "ngClass"]
			}, {
				kind: "directive",
				type: StopPropagationDirective,
				selector: "[appStopPropagation]",
				inputs: ["stopPropagationActivation"]
			}]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: VeriffButtonComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-veriff-button",
			imports: [NgClass, StopPropagationDirective],
			template: "<button\n  appStopPropagation\n  [stopPropagationActivation]=\"this.stopPropagationActivation()\"\n  type=\"button\"\n  class=\"veriff-button pointer\"\n  [ngClass]=\"this.getClass()\"\n  (click)=\"this.handleClick()\"\n>\n  <div class=\"flex-row g-space-sm align-center justify-center\">\n    <svg\n      class=\"veriff-logo\"\n      xmlns=\"http://www.w3.org/2000/svg\"\n      viewBox=\"0 0 123 34\"\n    >\n      <path class=\"veriff-logo-text\" d=\"M10.4768 28.57C10.0341 26.3321 9.03808 23.2596 5.68107 13.7011H0L7.78378 33.5388H13.0958L20.4739 13.7009H14.9034C11.7309 23.0698 10.8457 26.0665 10.4768 28.5699V28.57Z\"/>\n      <path class=\"veriff-logo-text\" d=\"M30.5005 13.2837C24.672 13.2837 20.54 17.7216 20.54 23.6769C20.54 29.8215 24.8193 33.9181 30.7954 33.9181C34.5922 33.9181 37.8375 31.8934 39.38 29.0057L35.4804 26.8252C34.7056 28.3802 33.1195 29.4802 30.8324 29.4802C28.1396 29.4802 26.0367 27.7353 25.7786 25.3079H40.4236C40.6819 17.3423 36.3658 13.2837 30.5005 13.2837ZM25.7417 21.5525C25.9261 19.2389 27.8813 17.6079 30.5005 17.6079C33.1197 17.6079 35.0009 19.2389 35.1116 21.5525H25.7417Z\"/>\n      <path class=\"veriff-logo-text\" d=\"M61.4508 13.7012H56.2125V33.5391H61.4508V13.7012Z\"/>\n      <path class=\"veriff-logo-text\" d=\"M86.9081 9.30115C87.6089 9.30115 88.4207 9.41488 89.2321 9.64232V5.31831C88.3469 5.01499 87.1295 4.78711 85.9122 4.78711C82.4446 4.78711 78.9768 6.68373 78.9768 12.2975V13.701H71.3374V13.0561C71.0421 10.2112 72.1488 9.30115 74.0302 9.30115C74.7311 9.30115 75.5428 9.41488 76.3543 9.64232V5.31831C75.469 5.01499 74.2517 4.78711 73.0344 4.78711C69.5668 4.78711 66.099 6.68373 66.099 12.2975V13.701H63.8118V17.9097H66.099V33.5388H71.3374V17.9097H78.9768V33.5388H84.2152V17.9097H89.2321V13.701H84.2152V13.0561C83.9201 10.2112 85.0267 9.30115 86.9081 9.30115Z\"/>\n      <path class=\"veriff-logo-text\" d=\"M48.2629 19.7799V19.0053L47.6931 13.7012H43.1353V33.539H48.2629V25.5001C48.2629 21.3067 51.0787 18.7061 54.1685 18.7061V13.4736C50.5407 13.8448 48.263 15.9923 48.2629 19.78V19.7799Z\"/>\n      <path class=\"veriff-logo-text\" d=\"M61.493 6.5354H56.1703V10.8529H61.493V6.5354Z\"/>\n      <path class=\"veriff-logo-icon\" d=\"M112.359 13.5279V26.9183L112.403 26.9178C113.278 20.1537 117.169 15.7328 123 13.6283V-0.000488281C116.295 1.20202 112.359 5.56111 112.359 13.5279Z\"/>\n      <path class=\"veriff-logo-icon\" d=\"M99.8551 24.9807L110.496 33.9995V16.1118L99.8551 7.09302V24.9807Z\"/>\n    </svg>\n    @if (this.mode() === 'full') {\n    <ng-content></ng-content>\n    }\n  </div>\n</button>\n",
			styles: [".veriff-button{width:100%;border:none;border-radius:var(--ta-radius-full);padding:var(--ta-space-sm) var(--ta-space-lg);background-color:var(--ta-components-brand-button-veriff-background);color:var(--ta-components-brand-button-color);font-weight:var(--ta-font-weight-bold);transition:background-color .2s ease,opacity .2s ease,transform .1s ease;font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-default-weight);align-items:center;display:flex;justify-content:center;margin:auto;gap:var(--ta-components-button-gap)}.veriff-button:hover{background-color:var(--ta-components-brand-button-veriff-hover)}.veriff-button:active{transform:scale(.98);background-color:var(--ta-components-brand-button-veriff-active)}.veriff-button.small{font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight);padding:var(--ta-space-xs) var(--ta-space-md)}.veriff-button.small .veriff-logo{height:24px}.veriff-button.medium .veriff-logo{height:32px}.veriff-button.large{padding:var(--ta-space-md) var(--ta-space-xl)}.veriff-button.large .veriff-logo{height:40px}.veriff-button.logo{padding:var(--ta-space-sm);width:auto}.veriff-button.disabled{cursor:not-allowed;background:var(--ta-components-brand-button-disabled-background);color:var(--ta-components-brand-button-disabled-color)}.veriff-button.disabled:hover{opacity:1;background-color:var(--ta-components-brand-button-disabled-background)}.veriff-button.inactive{cursor:not-allowed;opacity:.5}.veriff-button.inactive:hover{opacity:.5;background-color:var(--ta-components-brand-button-veriff-background)}.veriff-logo{height:32px;width:auto;flex-shrink:0}.veriff-button .veriff-logo-text{fill:var(--ta-components-brand-button-color)}.veriff-button .veriff-logo-icon{fill:var(--ta-components-brand-button-veriff-icon)}.veriff-button.disabled .veriff-logo-text,.veriff-button.disabled .veriff-logo-icon{fill:var(--ta-components-brand-button-disabled-color)}\n"]
		}]
	}],
	ctorParameters: () => [],
	propDecorators: {
		state: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "state",
				required: false
			}]
		}],
		size: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "size",
				required: false
			}]
		}],
		mode: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "mode",
				required: false
			}]
		}],
		stopPropagationActivation: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "stopPropagationActivation",
				required: false
			}]
		}],
		action: [{
			type: i0.Output,
			args: ["action"]
		}]
	}
});
var MessengerButtonComponent = class MessengerButtonComponent {
	constructor() {
		this.state = input("classic", ...ngDevMode ? [{ debugName: "state" }] : /* istanbul ignore next */ []);
		this.size = input("medium", ...ngDevMode ? [{ debugName: "size" }] : /* istanbul ignore next */ []);
		this.mode = input("full", ...ngDevMode ? [{ debugName: "mode" }] : /* istanbul ignore next */ []);
		this.url = input(null, ...ngDevMode ? [{ debugName: "url" }] : /* istanbul ignore next */ []);
		this.stopPropagationActivation = input(true, ...ngDevMode ? [{ debugName: "stopPropagationActivation" }] : /* istanbul ignore next */ []);
		this.action = output();
	}
	handleClick() {
		if (this.state() === "classic") {
			const link = this.url();
			if (link) window.open(`https://www.facebook.com/dialog/send?link=${encodeURIComponent(link)}&redirect_uri=${encodeURIComponent(window.location.href)}`, "_blank");
			this.action.emit();
		}
	}
	getClass() {
		const css = {};
		css[this.state()] = true;
		css[this.size()] = true;
		css[this.mode()] = true;
		return css;
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: MessengerButtonComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: MessengerButtonComponent,
			isStandalone: true,
			selector: "ta-messenger-button",
			inputs: {
				state: {
					classPropertyName: "state",
					publicName: "state",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				size: {
					classPropertyName: "size",
					publicName: "size",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				mode: {
					classPropertyName: "mode",
					publicName: "mode",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				url: {
					classPropertyName: "url",
					publicName: "url",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				stopPropagationActivation: {
					classPropertyName: "stopPropagationActivation",
					publicName: "stopPropagationActivation",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			outputs: { action: "action" },
			ngImport: i0,
			template: "<button\n  appStopPropagation\n  [stopPropagationActivation]=\"this.stopPropagationActivation()\"\n  type=\"button\"\n  class=\"messenger-button pointer\"\n  [ngClass]=\"this.getClass()\"\n  (click)=\"this.handleClick()\"\n>\n  <div class=\"flex-row g-space-sm align-center justify-center\">\n    <svg\n      class=\"messenger-logo\"\n      xmlns=\"http://www.w3.org/2000/svg\"\n      viewBox=\"0 0 800 800\"\n    >\n      <defs>\n        <linearGradient id=\"messenger-grad\" x1=\"400\" y1=\"800\" x2=\"400\" y2=\"0\" gradientUnits=\"userSpaceOnUse\">\n          <stop offset=\"0\" stop-color=\"#0099ff\"/>\n          <stop offset=\"1\" stop-color=\"#a033ff\"/>\n        </linearGradient>\n      </defs>\n      <path\n        class=\"messenger-logo-bg\"\n        d=\"M400,0C174.7,0,0,165.1,0,388.3c0,116.4,47.8,217.4,125.8,288.5a32.5,32.5,0,0,1,10.9,23.4l2.2,73.2a32.5,32.5,0,0,0,45.6,28.4l81.6-36a32.5,32.5,0,0,1,21.8-2.1A451.6,451.6,0,0,0,400,776.5c225.3,0,400-165.1,400-388.3S625.3,0,400,0Z\"\n      />\n      <path\n        class=\"messenger-logo-icon\"\n        d=\"M159.8,501.5,280.3,311.7a60,60,0,0,1,86.8-16l95.6,71.7a24,24,0,0,0,28.9-.1l129.1-98a19.1,19.1,0,0,1,27.7,25.3L527.8,484.3a60,60,0,0,1-86.8,16L345.4,428.6a24,24,0,0,0-28.9.1l-129.1,98A19.1,19.1,0,0,1,159.8,501.5Z\"\n      />\n    </svg>\n    @if (this.mode() === 'full') {\n    <ng-content></ng-content>\n    }\n  </div>\n</button>\n",
			styles: [".messenger-button{width:100%;border:none;border-radius:var(--ta-radius-full);padding:var(--ta-space-sm) var(--ta-space-lg);background-color:var(--ta-components-brand-button-messenger-background);color:var(--ta-components-brand-button-color);font-weight:var(--ta-font-weight-bold);transition:background-color .2s ease,opacity .2s ease,transform .1s ease;font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-default-weight);align-items:center;display:flex;justify-content:center;margin:auto;gap:var(--ta-components-button-gap)}.messenger-button:hover{opacity:.9}.messenger-button:active{transform:scale(.98);opacity:.85}.messenger-button.small{font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight);padding:var(--ta-space-xs) var(--ta-space-md)}.messenger-button.small .messenger-logo{height:24px}.messenger-button.medium .messenger-logo{height:32px}.messenger-button.large{padding:var(--ta-space-md) var(--ta-space-xl)}.messenger-button.large .messenger-logo{height:40px}.messenger-button.logo{padding:var(--ta-space-sm);width:auto}.messenger-button.disabled{cursor:not-allowed;background:var(--ta-components-brand-button-disabled-background);color:var(--ta-components-brand-button-disabled-color)}.messenger-button.disabled:hover{opacity:1;background-color:var(--ta-components-brand-button-disabled-background)}.messenger-button.inactive{cursor:not-allowed;opacity:.5}.messenger-button.inactive:hover{opacity:.5;background-color:var(--ta-components-brand-button-messenger-background)}.messenger-logo{height:32px;width:auto;flex-shrink:0}.messenger-button{background:linear-gradient(180deg,var(--ta-components-brand-button-messenger-gradient-start) 0%,var(--ta-components-brand-button-messenger-gradient-end) 100%)}.messenger-button .messenger-logo-bg{fill:url(#messenger-grad)}.messenger-button .messenger-logo-icon{fill:var(--ta-components-brand-button-color)}.messenger-button.disabled{background:var(--ta-components-brand-button-disabled-background)}.messenger-button.disabled .messenger-logo-bg{fill:var(--ta-components-brand-button-disabled-logo)}.messenger-button.disabled .messenger-logo-icon{fill:var(--ta-components-brand-button-disabled-color)}\n"],
			dependencies: [{
				kind: "directive",
				type: NgClass,
				selector: "[ngClass]",
				inputs: ["class", "ngClass"]
			}, {
				kind: "directive",
				type: StopPropagationDirective,
				selector: "[appStopPropagation]",
				inputs: ["stopPropagationActivation"]
			}]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: MessengerButtonComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-messenger-button",
			imports: [NgClass, StopPropagationDirective],
			template: "<button\n  appStopPropagation\n  [stopPropagationActivation]=\"this.stopPropagationActivation()\"\n  type=\"button\"\n  class=\"messenger-button pointer\"\n  [ngClass]=\"this.getClass()\"\n  (click)=\"this.handleClick()\"\n>\n  <div class=\"flex-row g-space-sm align-center justify-center\">\n    <svg\n      class=\"messenger-logo\"\n      xmlns=\"http://www.w3.org/2000/svg\"\n      viewBox=\"0 0 800 800\"\n    >\n      <defs>\n        <linearGradient id=\"messenger-grad\" x1=\"400\" y1=\"800\" x2=\"400\" y2=\"0\" gradientUnits=\"userSpaceOnUse\">\n          <stop offset=\"0\" stop-color=\"#0099ff\"/>\n          <stop offset=\"1\" stop-color=\"#a033ff\"/>\n        </linearGradient>\n      </defs>\n      <path\n        class=\"messenger-logo-bg\"\n        d=\"M400,0C174.7,0,0,165.1,0,388.3c0,116.4,47.8,217.4,125.8,288.5a32.5,32.5,0,0,1,10.9,23.4l2.2,73.2a32.5,32.5,0,0,0,45.6,28.4l81.6-36a32.5,32.5,0,0,1,21.8-2.1A451.6,451.6,0,0,0,400,776.5c225.3,0,400-165.1,400-388.3S625.3,0,400,0Z\"\n      />\n      <path\n        class=\"messenger-logo-icon\"\n        d=\"M159.8,501.5,280.3,311.7a60,60,0,0,1,86.8-16l95.6,71.7a24,24,0,0,0,28.9-.1l129.1-98a19.1,19.1,0,0,1,27.7,25.3L527.8,484.3a60,60,0,0,1-86.8,16L345.4,428.6a24,24,0,0,0-28.9.1l-129.1,98A19.1,19.1,0,0,1,159.8,501.5Z\"\n      />\n    </svg>\n    @if (this.mode() === 'full') {\n    <ng-content></ng-content>\n    }\n  </div>\n</button>\n",
			styles: [".messenger-button{width:100%;border:none;border-radius:var(--ta-radius-full);padding:var(--ta-space-sm) var(--ta-space-lg);background-color:var(--ta-components-brand-button-messenger-background);color:var(--ta-components-brand-button-color);font-weight:var(--ta-font-weight-bold);transition:background-color .2s ease,opacity .2s ease,transform .1s ease;font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-default-weight);align-items:center;display:flex;justify-content:center;margin:auto;gap:var(--ta-components-button-gap)}.messenger-button:hover{opacity:.9}.messenger-button:active{transform:scale(.98);opacity:.85}.messenger-button.small{font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight);padding:var(--ta-space-xs) var(--ta-space-md)}.messenger-button.small .messenger-logo{height:24px}.messenger-button.medium .messenger-logo{height:32px}.messenger-button.large{padding:var(--ta-space-md) var(--ta-space-xl)}.messenger-button.large .messenger-logo{height:40px}.messenger-button.logo{padding:var(--ta-space-sm);width:auto}.messenger-button.disabled{cursor:not-allowed;background:var(--ta-components-brand-button-disabled-background);color:var(--ta-components-brand-button-disabled-color)}.messenger-button.disabled:hover{opacity:1;background-color:var(--ta-components-brand-button-disabled-background)}.messenger-button.inactive{cursor:not-allowed;opacity:.5}.messenger-button.inactive:hover{opacity:.5;background-color:var(--ta-components-brand-button-messenger-background)}.messenger-logo{height:32px;width:auto;flex-shrink:0}.messenger-button{background:linear-gradient(180deg,var(--ta-components-brand-button-messenger-gradient-start) 0%,var(--ta-components-brand-button-messenger-gradient-end) 100%)}.messenger-button .messenger-logo-bg{fill:url(#messenger-grad)}.messenger-button .messenger-logo-icon{fill:var(--ta-components-brand-button-color)}.messenger-button.disabled{background:var(--ta-components-brand-button-disabled-background)}.messenger-button.disabled .messenger-logo-bg{fill:var(--ta-components-brand-button-disabled-logo)}.messenger-button.disabled .messenger-logo-icon{fill:var(--ta-components-brand-button-disabled-color)}\n"]
		}]
	}],
	ctorParameters: () => [],
	propDecorators: {
		state: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "state",
				required: false
			}]
		}],
		size: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "size",
				required: false
			}]
		}],
		mode: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "mode",
				required: false
			}]
		}],
		url: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "url",
				required: false
			}]
		}],
		stopPropagationActivation: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "stopPropagationActivation",
				required: false
			}]
		}],
		action: [{
			type: i0.Output,
			args: ["action"]
		}]
	}
});
var ShareButtonComponent = class ShareButtonComponent {
	constructor() {
		this.state = input("classic", ...ngDevMode ? [{ debugName: "state" }] : /* istanbul ignore next */ []);
		this.size = input("medium", ...ngDevMode ? [{ debugName: "size" }] : /* istanbul ignore next */ []);
		this.shareTitle = input("", ...ngDevMode ? [{ debugName: "shareTitle" }] : /* istanbul ignore next */ []);
		this.message = input(null, ...ngDevMode ? [{ debugName: "message" }] : /* istanbul ignore next */ []);
		this.url = input(null, ...ngDevMode ? [{ debugName: "url" }] : /* istanbul ignore next */ []);
		this.stopPropagationActivation = input(true, ...ngDevMode ? [{ debugName: "stopPropagationActivation" }] : /* istanbul ignore next */ []);
		this.action = output();
		this._sizeMap = {
			small: "sm",
			medium: "md",
			large: "lg"
		};
	}
	async handleClick() {
		if (this.state() !== "classic") return;
		const msg = this.message();
		const link = this.url();
		if (navigator.share && (msg || link)) try {
			await navigator.share({
				title: this.shareTitle(),
				text: msg ?? void 0,
				url: link ?? void 0
			});
		} catch {}
		this.action.emit();
	}
	getIconSize() {
		return this._sizeMap[this.size()] || "md";
	}
	getClass() {
		const css = {};
		css[this.state()] = true;
		css[this.size()] = true;
		return css;
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: ShareButtonComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.1.0",
			version: "22.2.6",
			type: ShareButtonComponent,
			isStandalone: true,
			selector: "ta-share-button",
			inputs: {
				state: {
					classPropertyName: "state",
					publicName: "state",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				size: {
					classPropertyName: "size",
					publicName: "size",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				shareTitle: {
					classPropertyName: "shareTitle",
					publicName: "shareTitle",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				message: {
					classPropertyName: "message",
					publicName: "message",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				url: {
					classPropertyName: "url",
					publicName: "url",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				stopPropagationActivation: {
					classPropertyName: "stopPropagationActivation",
					publicName: "stopPropagationActivation",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			outputs: { action: "action" },
			ngImport: i0,
			template: "<button\n  appStopPropagation\n  [stopPropagationActivation]=\"this.stopPropagationActivation()\"\n  type=\"button\"\n  class=\"share-button pointer\"\n  [ngClass]=\"this.getClass()\"\n  (click)=\"this.handleClick()\"\n>\n  <div class=\"flex-row g-space-sm align-center justify-center\">\n    <ta-font-icon name=\"share\" [type]=\"this.getIconSize()\"></ta-font-icon>\n    <ng-content></ng-content>\n  </div>\n</button>\n",
			styles: [".share-button{width:100%;border:none;border-radius:var(--ta-radius-full);padding:var(--ta-space-sm) var(--ta-space-lg);background-color:var(--ta-components-brand-button-share-background);color:var(--ta-components-brand-button-color);font-weight:var(--ta-font-weight-bold);transition:background-color .2s ease,opacity .2s ease,transform .1s ease;font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-default-weight);align-items:center;display:flex;justify-content:center;margin:auto;gap:var(--ta-components-button-gap)}.share-button:hover{background-color:var(--ta-components-brand-button-share-hover)}.share-button:active{transform:scale(.98);background-color:var(--ta-components-brand-button-share-active)}.share-button.small{font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight);padding:var(--ta-space-xs) var(--ta-space-md)}.share-button.small .share-logo{height:24px}.share-button.medium .share-logo{height:32px}.share-button.large{padding:var(--ta-space-md) var(--ta-space-xl)}.share-button.large .share-logo{height:40px}.share-button.logo{padding:var(--ta-space-sm);width:auto}.share-button.disabled{cursor:not-allowed;background:var(--ta-components-brand-button-disabled-background);color:var(--ta-components-brand-button-disabled-color)}.share-button.disabled:hover{opacity:1;background-color:var(--ta-components-brand-button-disabled-background)}.share-button.inactive{cursor:not-allowed;opacity:.5}.share-button.inactive:hover{opacity:.5;background-color:var(--ta-components-brand-button-share-background)}.share-logo{height:32px;width:auto;flex-shrink:0}\n"],
			dependencies: [
				{
					kind: "directive",
					type: NgClass,
					selector: "[ngClass]",
					inputs: ["class", "ngClass"]
				},
				{
					kind: "component",
					type: FontIconComponent,
					selector: "ta-font-icon",
					inputs: ["name", "type"]
				},
				{
					kind: "directive",
					type: StopPropagationDirective,
					selector: "[appStopPropagation]",
					inputs: ["stopPropagationActivation"]
				}
			]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: ShareButtonComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-share-button",
			imports: [
				NgClass,
				FontIconComponent,
				StopPropagationDirective
			],
			template: "<button\n  appStopPropagation\n  [stopPropagationActivation]=\"this.stopPropagationActivation()\"\n  type=\"button\"\n  class=\"share-button pointer\"\n  [ngClass]=\"this.getClass()\"\n  (click)=\"this.handleClick()\"\n>\n  <div class=\"flex-row g-space-sm align-center justify-center\">\n    <ta-font-icon name=\"share\" [type]=\"this.getIconSize()\"></ta-font-icon>\n    <ng-content></ng-content>\n  </div>\n</button>\n",
			styles: [".share-button{width:100%;border:none;border-radius:var(--ta-radius-full);padding:var(--ta-space-sm) var(--ta-space-lg);background-color:var(--ta-components-brand-button-share-background);color:var(--ta-components-brand-button-color);font-weight:var(--ta-font-weight-bold);transition:background-color .2s ease,opacity .2s ease,transform .1s ease;font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-default-weight);align-items:center;display:flex;justify-content:center;margin:auto;gap:var(--ta-components-button-gap)}.share-button:hover{background-color:var(--ta-components-brand-button-share-hover)}.share-button:active{transform:scale(.98);background-color:var(--ta-components-brand-button-share-active)}.share-button.small{font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight);padding:var(--ta-space-xs) var(--ta-space-md)}.share-button.small .share-logo{height:24px}.share-button.medium .share-logo{height:32px}.share-button.large{padding:var(--ta-space-md) var(--ta-space-xl)}.share-button.large .share-logo{height:40px}.share-button.logo{padding:var(--ta-space-sm);width:auto}.share-button.disabled{cursor:not-allowed;background:var(--ta-components-brand-button-disabled-background);color:var(--ta-components-brand-button-disabled-color)}.share-button.disabled:hover{opacity:1;background-color:var(--ta-components-brand-button-disabled-background)}.share-button.inactive{cursor:not-allowed;opacity:.5}.share-button.inactive:hover{opacity:.5;background-color:var(--ta-components-brand-button-share-background)}.share-logo{height:32px;width:auto;flex-shrink:0}\n"]
		}]
	}],
	ctorParameters: () => [],
	propDecorators: {
		state: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "state",
				required: false
			}]
		}],
		size: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "size",
				required: false
			}]
		}],
		shareTitle: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "shareTitle",
				required: false
			}]
		}],
		message: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "message",
				required: false
			}]
		}],
		url: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "url",
				required: false
			}]
		}],
		stopPropagationActivation: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "stopPropagationActivation",
				required: false
			}]
		}],
		action: [{
			type: i0.Output,
			args: ["action"]
		}]
	}
});
var ButtonToolComponent = class ButtonToolComponent {
	constructor() {
		this.state = input("classic", ...ngDevMode ? [{ debugName: "state" }] : /* istanbul ignore next */ []);
		this.type = input("primary", ...ngDevMode ? [{ debugName: "type" }] : /* istanbul ignore next */ []);
		this.size = input("md", ...ngDevMode ? [{ debugName: "size" }] : /* istanbul ignore next */ []);
		this.icon = input(null, ...ngDevMode ? [{ debugName: "icon" }] : /* istanbul ignore next */ []);
		this.stopPropagationActivation = input(true, ...ngDevMode ? [{ debugName: "stopPropagationActivation" }] : /* istanbul ignore next */ []);
		this.readonly = input(false, ...ngDevMode ? [{ debugName: "readonly" }] : /* istanbul ignore next */ []);
		this.action = output();
	}
	handleClick() {
		if (this.state() === "classic") this.action.emit();
	}
	getClass() {
		const css = {};
		css[this.state()] = true;
		css[this.size()] = true;
		css[this.type()] = true;
		return css;
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: ButtonToolComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: ButtonToolComponent,
			isStandalone: true,
			selector: "ta-button-tool",
			inputs: {
				state: {
					classPropertyName: "state",
					publicName: "state",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				type: {
					classPropertyName: "type",
					publicName: "type",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				size: {
					classPropertyName: "size",
					publicName: "size",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				icon: {
					classPropertyName: "icon",
					publicName: "icon",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				stopPropagationActivation: {
					classPropertyName: "stopPropagationActivation",
					publicName: "stopPropagationActivation",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				readonly: {
					classPropertyName: "readonly",
					publicName: "readonly",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			outputs: { action: "action" },
			ngImport: i0,
			template: "<button\n  [disabled]=\"this.readonly()\"\n  appStopPropagation\n  [stopPropagationActivation]=\"this.stopPropagationActivation()\"\n  type=\"button\"\n  class=\"button pointer\"\n  [ngClass]=\"this.getClass()\"\n  (click)=\"this.handleClick()\"\n>\n  <div class=\"flex-row g-space-sm align-c enter\">\n    @if (this.icon()) {\n    <ta-font-icon [name]=\"this.icon()!\" [type]=\"this.size()\"></ta-font-icon>\n    }\n  </div>\n</button>\n",
			styles: [".button{background-color:var(--ta-surface-primary);border:1px solid var(--ta-border-secondary);border-radius:var(--ta-radius-rounded);padding:var(--ta-space-sm);align-items:center;display:flex;justify-content:center;margin:auto}.button.disabled,.button.inactive{cursor:not-allowed}.button.primary{color:var(--ta-icon-primary)}.button.primary:hover,.button.primary.selected{color:var(--ta-text-brand-primary)}.button.primary.disabled,.button.primary.inactive{color:var(--ta-neutral-200);border-color:var(--ta-surface-hover-secondary)}.button.primary.unselected{color:var(--ta-text-primary);background-color:var(--ta-surface-tertiary)}\n"],
			dependencies: [
				{
					kind: "directive",
					type: NgClass,
					selector: "[ngClass]",
					inputs: ["class", "ngClass"]
				},
				{
					kind: "component",
					type: FontIconComponent,
					selector: "ta-font-icon",
					inputs: ["name", "type"]
				},
				{
					kind: "directive",
					type: StopPropagationDirective,
					selector: "[appStopPropagation]",
					inputs: ["stopPropagationActivation"]
				}
			]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: ButtonToolComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-button-tool",
			imports: [
				NgClass,
				FontIconComponent,
				StopPropagationDirective
			],
			template: "<button\n  [disabled]=\"this.readonly()\"\n  appStopPropagation\n  [stopPropagationActivation]=\"this.stopPropagationActivation()\"\n  type=\"button\"\n  class=\"button pointer\"\n  [ngClass]=\"this.getClass()\"\n  (click)=\"this.handleClick()\"\n>\n  <div class=\"flex-row g-space-sm align-c enter\">\n    @if (this.icon()) {\n    <ta-font-icon [name]=\"this.icon()!\" [type]=\"this.size()\"></ta-font-icon>\n    }\n  </div>\n</button>\n",
			styles: [".button{background-color:var(--ta-surface-primary);border:1px solid var(--ta-border-secondary);border-radius:var(--ta-radius-rounded);padding:var(--ta-space-sm);align-items:center;display:flex;justify-content:center;margin:auto}.button.disabled,.button.inactive{cursor:not-allowed}.button.primary{color:var(--ta-icon-primary)}.button.primary:hover,.button.primary.selected{color:var(--ta-text-brand-primary)}.button.primary.disabled,.button.primary.inactive{color:var(--ta-neutral-200);border-color:var(--ta-surface-hover-secondary)}.button.primary.unselected{color:var(--ta-text-primary);background-color:var(--ta-surface-tertiary)}\n"]
		}]
	}],
	ctorParameters: () => [],
	propDecorators: {
		state: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "state",
				required: false
			}]
		}],
		type: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "type",
				required: false
			}]
		}],
		size: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "size",
				required: false
			}]
		}],
		icon: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "icon",
				required: false
			}]
		}],
		stopPropagationActivation: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "stopPropagationActivation",
				required: false
			}]
		}],
		readonly: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "readonly",
				required: false
			}]
		}],
		action: [{
			type: i0.Output,
			args: ["action"]
		}]
	}
});
var WhatsappButtonComponent = class WhatsappButtonComponent {
	constructor() {
		this.state = input("classic", ...ngDevMode ? [{ debugName: "state" }] : /* istanbul ignore next */ []);
		this.size = input("medium", ...ngDevMode ? [{ debugName: "size" }] : /* istanbul ignore next */ []);
		this.mode = input("full", ...ngDevMode ? [{ debugName: "mode" }] : /* istanbul ignore next */ []);
		this.message = input(null, ...ngDevMode ? [{ debugName: "message" }] : /* istanbul ignore next */ []);
		this.stopPropagationActivation = input(true, ...ngDevMode ? [{ debugName: "stopPropagationActivation" }] : /* istanbul ignore next */ []);
		this.action = output();
	}
	handleClick() {
		if (this.state() === "classic") {
			const msg = this.message();
			if (msg) window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(msg)}`, "_blank");
			this.action.emit();
		}
	}
	getClass() {
		const css = {};
		css[this.state()] = true;
		css[this.size()] = true;
		css[this.mode()] = true;
		return css;
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: WhatsappButtonComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: WhatsappButtonComponent,
			isStandalone: true,
			selector: "ta-whatsapp-button",
			inputs: {
				state: {
					classPropertyName: "state",
					publicName: "state",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				size: {
					classPropertyName: "size",
					publicName: "size",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				mode: {
					classPropertyName: "mode",
					publicName: "mode",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				message: {
					classPropertyName: "message",
					publicName: "message",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				stopPropagationActivation: {
					classPropertyName: "stopPropagationActivation",
					publicName: "stopPropagationActivation",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			outputs: { action: "action" },
			ngImport: i0,
			template: "<button\n  appStopPropagation\n  [stopPropagationActivation]=\"this.stopPropagationActivation()\"\n  type=\"button\"\n  class=\"whatsapp-button pointer\"\n  [ngClass]=\"this.getClass()\"\n  (click)=\"this.handleClick()\"\n>\n  <div class=\"flex-row g-space-sm align-center justify-center\">\n    <svg\n      class=\"whatsapp-logo\"\n      xmlns=\"http://www.w3.org/2000/svg\"\n      viewBox=\"0 0 175.216 175.552\"\n    >\n      <defs>\n        <linearGradient id=\"whatsapp-grad\" x1=\"85.915\" y1=\"175.016\" x2=\"85.915\" y2=\"0.536\" gradientUnits=\"userSpaceOnUse\">\n          <stop offset=\"0\" stop-color=\"#20b038\"/>\n          <stop offset=\"1\" stop-color=\"#60d66a\"/>\n        </linearGradient>\n      </defs>\n      <path\n        class=\"whatsapp-logo-bg\"\n        d=\"M87.184,0C39.04,0,0,39.04,0,87.184a86.743,86.743,0,0,0,11.712,43.648L0,175.552l46.272-11.456A86.86,86.86,0,0,0,87.184,175.552h.064C135.392,175.552,175.216,136.512,175.216,87.184S135.392,0,87.184,0Z\"\n      />\n      <path\n        class=\"whatsapp-logo-icon\"\n        d=\"M87.184,14.848A72.468,72.468,0,0,0,14.848,87.184a72.12,72.12,0,0,0,11.2,38.592l-7.36,26.88,27.52-7.2A72.2,72.2,0,0,0,87.248,157.7h.064a72.468,72.468,0,0,0,72.336-72.336A72.468,72.468,0,0,0,87.184,14.848ZM130.4,120.96c-1.856,5.216-10.784,9.984-14.848,10.56s-3.904,4.288-25.536-5.312S64.48,103.52,62.624,101.088s-15.168-20.16-15.168-38.464,9.6-27.264,13.024-30.976A13.718,13.718,0,0,1,70.4,27.36c1.28,0,2.56.064,3.68.128,3.456.128,5.184.32,7.456,5.76s7.84,19.136,8.512,20.544a5.127,5.127,0,0,1,.256,4.8,18.549,18.549,0,0,1-2.816,4.544c-1.408,1.6-2.944,3.584-4.224,4.8-1.408,1.408-2.88,2.944-1.216,5.76s7.36,12.16,15.808,19.712c10.88,9.728,20.032,12.736,22.88,14.144s4.48,1.216,6.144-.704,7.04-8.192,8.96-11.008,3.776-2.368,6.336-1.408,16.448,7.776,19.264,9.184,4.736,2.112,5.44,3.264S132.256,115.744,130.4,120.96Z\"\n      />\n    </svg>\n    @if (this.mode() === 'full') {\n    <ng-content></ng-content>\n    }\n  </div>\n</button>\n",
			styles: [".whatsapp-button{width:100%;border:none;border-radius:var(--ta-radius-full);padding:var(--ta-space-sm) var(--ta-space-lg);background-color:var(--ta-components-brand-button-whatsapp-background);color:var(--ta-components-brand-button-color);font-weight:var(--ta-font-weight-bold);transition:background-color .2s ease,opacity .2s ease,transform .1s ease;font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-default-weight);align-items:center;display:flex;justify-content:center;margin:auto;gap:var(--ta-components-button-gap)}.whatsapp-button:hover{background-color:var(--ta-components-brand-button-whatsapp-hover)}.whatsapp-button:active{transform:scale(.98);background-color:var(--ta-components-brand-button-whatsapp-active)}.whatsapp-button.small{font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight);padding:var(--ta-space-xs) var(--ta-space-md)}.whatsapp-button.small .whatsapp-logo{height:24px}.whatsapp-button.medium .whatsapp-logo{height:32px}.whatsapp-button.large{padding:var(--ta-space-md) var(--ta-space-xl)}.whatsapp-button.large .whatsapp-logo{height:40px}.whatsapp-button.logo{padding:var(--ta-space-sm);width:auto}.whatsapp-button.disabled{cursor:not-allowed;background:var(--ta-components-brand-button-disabled-background);color:var(--ta-components-brand-button-disabled-color)}.whatsapp-button.disabled:hover{opacity:1;background-color:var(--ta-components-brand-button-disabled-background)}.whatsapp-button.inactive{cursor:not-allowed;opacity:.5}.whatsapp-button.inactive:hover{opacity:.5;background-color:var(--ta-components-brand-button-whatsapp-background)}.whatsapp-logo{height:32px;width:auto;flex-shrink:0}.whatsapp-button .whatsapp-logo-bg{fill:var(--ta-components-brand-button-whatsapp-background)}.whatsapp-button .whatsapp-logo-icon{fill:var(--ta-components-brand-button-color)}.whatsapp-button.disabled .whatsapp-logo-bg{fill:var(--ta-components-brand-button-disabled-logo)}.whatsapp-button.disabled .whatsapp-logo-icon{fill:var(--ta-components-brand-button-disabled-color)}\n"],
			dependencies: [{
				kind: "directive",
				type: NgClass,
				selector: "[ngClass]",
				inputs: ["class", "ngClass"]
			}, {
				kind: "directive",
				type: StopPropagationDirective,
				selector: "[appStopPropagation]",
				inputs: ["stopPropagationActivation"]
			}]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: WhatsappButtonComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-whatsapp-button",
			imports: [NgClass, StopPropagationDirective],
			template: "<button\n  appStopPropagation\n  [stopPropagationActivation]=\"this.stopPropagationActivation()\"\n  type=\"button\"\n  class=\"whatsapp-button pointer\"\n  [ngClass]=\"this.getClass()\"\n  (click)=\"this.handleClick()\"\n>\n  <div class=\"flex-row g-space-sm align-center justify-center\">\n    <svg\n      class=\"whatsapp-logo\"\n      xmlns=\"http://www.w3.org/2000/svg\"\n      viewBox=\"0 0 175.216 175.552\"\n    >\n      <defs>\n        <linearGradient id=\"whatsapp-grad\" x1=\"85.915\" y1=\"175.016\" x2=\"85.915\" y2=\"0.536\" gradientUnits=\"userSpaceOnUse\">\n          <stop offset=\"0\" stop-color=\"#20b038\"/>\n          <stop offset=\"1\" stop-color=\"#60d66a\"/>\n        </linearGradient>\n      </defs>\n      <path\n        class=\"whatsapp-logo-bg\"\n        d=\"M87.184,0C39.04,0,0,39.04,0,87.184a86.743,86.743,0,0,0,11.712,43.648L0,175.552l46.272-11.456A86.86,86.86,0,0,0,87.184,175.552h.064C135.392,175.552,175.216,136.512,175.216,87.184S135.392,0,87.184,0Z\"\n      />\n      <path\n        class=\"whatsapp-logo-icon\"\n        d=\"M87.184,14.848A72.468,72.468,0,0,0,14.848,87.184a72.12,72.12,0,0,0,11.2,38.592l-7.36,26.88,27.52-7.2A72.2,72.2,0,0,0,87.248,157.7h.064a72.468,72.468,0,0,0,72.336-72.336A72.468,72.468,0,0,0,87.184,14.848ZM130.4,120.96c-1.856,5.216-10.784,9.984-14.848,10.56s-3.904,4.288-25.536-5.312S64.48,103.52,62.624,101.088s-15.168-20.16-15.168-38.464,9.6-27.264,13.024-30.976A13.718,13.718,0,0,1,70.4,27.36c1.28,0,2.56.064,3.68.128,3.456.128,5.184.32,7.456,5.76s7.84,19.136,8.512,20.544a5.127,5.127,0,0,1,.256,4.8,18.549,18.549,0,0,1-2.816,4.544c-1.408,1.6-2.944,3.584-4.224,4.8-1.408,1.408-2.88,2.944-1.216,5.76s7.36,12.16,15.808,19.712c10.88,9.728,20.032,12.736,22.88,14.144s4.48,1.216,6.144-.704,7.04-8.192,8.96-11.008,3.776-2.368,6.336-1.408,16.448,7.776,19.264,9.184,4.736,2.112,5.44,3.264S132.256,115.744,130.4,120.96Z\"\n      />\n    </svg>\n    @if (this.mode() === 'full') {\n    <ng-content></ng-content>\n    }\n  </div>\n</button>\n",
			styles: [".whatsapp-button{width:100%;border:none;border-radius:var(--ta-radius-full);padding:var(--ta-space-sm) var(--ta-space-lg);background-color:var(--ta-components-brand-button-whatsapp-background);color:var(--ta-components-brand-button-color);font-weight:var(--ta-font-weight-bold);transition:background-color .2s ease,opacity .2s ease,transform .1s ease;font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-default-weight);align-items:center;display:flex;justify-content:center;margin:auto;gap:var(--ta-components-button-gap)}.whatsapp-button:hover{background-color:var(--ta-components-brand-button-whatsapp-hover)}.whatsapp-button:active{transform:scale(.98);background-color:var(--ta-components-brand-button-whatsapp-active)}.whatsapp-button.small{font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight);padding:var(--ta-space-xs) var(--ta-space-md)}.whatsapp-button.small .whatsapp-logo{height:24px}.whatsapp-button.medium .whatsapp-logo{height:32px}.whatsapp-button.large{padding:var(--ta-space-md) var(--ta-space-xl)}.whatsapp-button.large .whatsapp-logo{height:40px}.whatsapp-button.logo{padding:var(--ta-space-sm);width:auto}.whatsapp-button.disabled{cursor:not-allowed;background:var(--ta-components-brand-button-disabled-background);color:var(--ta-components-brand-button-disabled-color)}.whatsapp-button.disabled:hover{opacity:1;background-color:var(--ta-components-brand-button-disabled-background)}.whatsapp-button.inactive{cursor:not-allowed;opacity:.5}.whatsapp-button.inactive:hover{opacity:.5;background-color:var(--ta-components-brand-button-whatsapp-background)}.whatsapp-logo{height:32px;width:auto;flex-shrink:0}.whatsapp-button .whatsapp-logo-bg{fill:var(--ta-components-brand-button-whatsapp-background)}.whatsapp-button .whatsapp-logo-icon{fill:var(--ta-components-brand-button-color)}.whatsapp-button.disabled .whatsapp-logo-bg{fill:var(--ta-components-brand-button-disabled-logo)}.whatsapp-button.disabled .whatsapp-logo-icon{fill:var(--ta-components-brand-button-disabled-color)}\n"]
		}]
	}],
	ctorParameters: () => [],
	propDecorators: {
		state: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "state",
				required: false
			}]
		}],
		size: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "size",
				required: false
			}]
		}],
		mode: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "mode",
				required: false
			}]
		}],
		message: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "message",
				required: false
			}]
		}],
		stopPropagationActivation: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "stopPropagationActivation",
				required: false
			}]
		}],
		action: [{
			type: i0.Output,
			args: ["action"]
		}]
	}
});
var CheckboxComponent = class CheckboxComponent {
	constructor() {
		this.checked = input(false, ...ngDevMode ? [{ debugName: "checked" }] : /* istanbul ignore next */ []);
		this.disabled = input(false, ...ngDevMode ? [{ debugName: "disabled" }] : /* istanbul ignore next */ []);
		this.checkedChange = output();
	}
	toggle() {
		if (this.disabled()) return;
		this.checkedChange.emit(!this.checked());
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: CheckboxComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: CheckboxComponent,
			isStandalone: true,
			selector: "ta-checkbox",
			inputs: {
				checked: {
					classPropertyName: "checked",
					publicName: "checked",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				disabled: {
					classPropertyName: "disabled",
					publicName: "disabled",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			outputs: { checkedChange: "checkedChange" },
			ngImport: i0,
			template: "<button\n  type=\"button\"\n  class=\"checkbox\"\n  role=\"checkbox\"\n  [attr.aria-checked]=\"this.checked()\"\n  [disabled]=\"this.disabled()\"\n  (click)=\"this.toggle()\"\n>\n  <span class=\"checkbox-box\" [class.checked]=\"this.checked()\">\n    @if (this.checked()) {\n      <ta-font-icon name=\"check\" type=\"sm\"></ta-font-icon>\n    }\n  </span>\n  <span class=\"checkbox-label\">\n    <ng-content></ng-content>\n  </span>\n</button>\n",
			styles: [":host{display:block}.checkbox{display:flex;align-items:center;gap:var(--ta-space-sm);width:100%;padding:var(--ta-space-sm) 0;border:none;background:transparent;text-align:left;cursor:pointer}.checkbox:disabled{cursor:not-allowed;opacity:.6}.checkbox-box{display:flex;align-items:center;justify-content:center;flex-shrink:0;width:22px;height:22px;border:var(--ta-components-control-border-width) solid var(--ta-components-control-border-color);border-radius:var(--ta-components-control-checkbox-radius);background:var(--ta-components-control-background);transition:all var(--ta-transition-fast)}.checkbox-box.checked{border-color:var(--ta-components-control-checked-border-color);background:var(--ta-components-control-checked-background);color:var(--ta-components-control-checked-color)}.checkbox-label{font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-default-weight);line-height:1.5;color:var(--ta-text-body)}\n"],
			dependencies: [{
				kind: "component",
				type: FontIconComponent,
				selector: "ta-font-icon",
				inputs: ["name", "type"]
			}]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: CheckboxComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-checkbox",
			imports: [FontIconComponent],
			template: "<button\n  type=\"button\"\n  class=\"checkbox\"\n  role=\"checkbox\"\n  [attr.aria-checked]=\"this.checked()\"\n  [disabled]=\"this.disabled()\"\n  (click)=\"this.toggle()\"\n>\n  <span class=\"checkbox-box\" [class.checked]=\"this.checked()\">\n    @if (this.checked()) {\n      <ta-font-icon name=\"check\" type=\"sm\"></ta-font-icon>\n    }\n  </span>\n  <span class=\"checkbox-label\">\n    <ng-content></ng-content>\n  </span>\n</button>\n",
			styles: [":host{display:block}.checkbox{display:flex;align-items:center;gap:var(--ta-space-sm);width:100%;padding:var(--ta-space-sm) 0;border:none;background:transparent;text-align:left;cursor:pointer}.checkbox:disabled{cursor:not-allowed;opacity:.6}.checkbox-box{display:flex;align-items:center;justify-content:center;flex-shrink:0;width:22px;height:22px;border:var(--ta-components-control-border-width) solid var(--ta-components-control-border-color);border-radius:var(--ta-components-control-checkbox-radius);background:var(--ta-components-control-background);transition:all var(--ta-transition-fast)}.checkbox-box.checked{border-color:var(--ta-components-control-checked-border-color);background:var(--ta-components-control-checked-background);color:var(--ta-components-control-checked-color)}.checkbox-label{font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-default-weight);line-height:1.5;color:var(--ta-text-body)}\n"]
		}]
	}],
	propDecorators: {
		checked: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "checked",
				required: false
			}]
		}],
		disabled: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "disabled",
				required: false
			}]
		}],
		checkedChange: [{
			type: i0.Output,
			args: ["checkedChange"]
		}]
	}
});
var CivilityComponent = class CivilityComponent {
	constructor() {
		this.civility = input.required(...ngDevMode ? [{ debugName: "civility" }] : /* istanbul ignore next */ []);
	}
	getIcon() {
		switch (this.civility()) {
			case Civility.Unknown: return "";
			case Civility.Dear: return "wc";
			case Civility.Madame: return "woman";
			case Civility.Sir: return "man";
			default: return "";
		}
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: CivilityComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: CivilityComponent,
			isStandalone: true,
			selector: "ta-civility",
			inputs: { civility: {
				classPropertyName: "civility",
				publicName: "civility",
				isSignal: true,
				isRequired: true,
				transformFunction: null
			} },
			ngImport: i0,
			template: "@if (this.civility()) {\n<ta-material-icon>\n  {{ this.getIcon() }}\n</ta-material-icon>\n}\n",
			styles: [""],
			dependencies: [{
				kind: "component",
				type: MaterialIconComponent,
				selector: "ta-material-icon",
				inputs: [
					"outline",
					"sharp",
					"round",
					"dualTone",
					"type"
				]
			}]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: CivilityComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-civility",
			imports: [MaterialIconComponent],
			template: "@if (this.civility()) {\n<ta-material-icon>\n  {{ this.getIcon() }}\n</ta-material-icon>\n}\n"
		}]
	}],
	ctorParameters: () => [],
	propDecorators: { civility: [{
		type: i0.Input,
		args: [{
			isSignal: true,
			alias: "civility",
			required: true
		}]
	}] }
});
var ContactInformationComponent = class ContactInformationComponent {
	constructor() {
		this.value = input.required(...ngDevMode ? [{ debugName: "value" }] : /* istanbul ignore next */ []);
		this.icon = input(...ngDevMode ? [void 0, { debugName: "icon" }] : /* istanbul ignore next */ []);
		this.localIcon = input(...ngDevMode ? [void 0, { debugName: "localIcon" }] : /* istanbul ignore next */ []);
		TaTranslationUI.getInstance();
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: ContactInformationComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: ContactInformationComponent,
			isStandalone: true,
			selector: "ta-contact-information",
			inputs: {
				value: {
					classPropertyName: "value",
					publicName: "value",
					isSignal: true,
					isRequired: true,
					transformFunction: null
				},
				icon: {
					classPropertyName: "icon",
					publicName: "icon",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				localIcon: {
					classPropertyName: "localIcon",
					publicName: "localIcon",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			ngImport: i0,
			template: "@if (this.value()) {\n<div class=\"header\">\n  <div class=\"icon\">\n    @if (this.localIcon()) {\n    <ta-local-icon class=\"local-icon\" [type]=\"this.localIcon()!\"></ta-local-icon>\n    } @else if (this.icon()) {\n    <ta-font-icon [name]=\"this.icon()!\" type=\"sm\"></ta-font-icon>\n    }\n  </div>\n\n  <div class=\"value\">\n    <div class=\"text\">{{ this.value()! | translate }}</div>\n  </div>\n</div>\n}\n<div class=\"content\">\n  <ng-content></ng-content>\n</div>\n",
			styles: [".header{gap:var(--ta-space-md);flex-direction:row;display:flex;align-items:center}.icon{color:var(--ta-surface-brand-primary);margin-right:var(--ta-space-xs)}.local-icon{max-width:20px}.text{font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-bold-weight)}.value{font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-bold-weight);text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.content{margin-top:var(--ta-space-md);color:var(--ta-neutral-500)}\n"],
			dependencies: [
				{
					kind: "component",
					type: FontIconComponent,
					selector: "ta-font-icon",
					inputs: ["name", "type"]
				},
				{
					kind: "component",
					type: LocalIconComponent,
					selector: "ta-local-icon",
					inputs: [
						"type",
						"size",
						"rotation"
					]
				},
				{
					kind: "ngmodule",
					type: TranslateModule
				},
				{
					kind: "pipe",
					type: i1$3.TranslatePipe,
					name: "translate"
				}
			]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: ContactInformationComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-contact-information",
			imports: [
				FontIconComponent,
				LocalIconComponent,
				TranslateModule
			],
			template: "@if (this.value()) {\n<div class=\"header\">\n  <div class=\"icon\">\n    @if (this.localIcon()) {\n    <ta-local-icon class=\"local-icon\" [type]=\"this.localIcon()!\"></ta-local-icon>\n    } @else if (this.icon()) {\n    <ta-font-icon [name]=\"this.icon()!\" type=\"sm\"></ta-font-icon>\n    }\n  </div>\n\n  <div class=\"value\">\n    <div class=\"text\">{{ this.value()! | translate }}</div>\n  </div>\n</div>\n}\n<div class=\"content\">\n  <ng-content></ng-content>\n</div>\n",
			styles: [".header{gap:var(--ta-space-md);flex-direction:row;display:flex;align-items:center}.icon{color:var(--ta-surface-brand-primary);margin-right:var(--ta-space-xs)}.local-icon{max-width:20px}.text{font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-bold-weight)}.value{font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-bold-weight);text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.content{margin-top:var(--ta-space-md);color:var(--ta-neutral-500)}\n"]
		}]
	}],
	ctorParameters: () => [],
	propDecorators: {
		value: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "value",
				required: true
			}]
		}],
		icon: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "icon",
				required: false
			}]
		}],
		localIcon: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "localIcon",
				required: false
			}]
		}]
	}
});
var CriticityStatus;
(function(CriticityStatus) {
	CriticityStatus[CriticityStatus["Unknown"] = 0] = "Unknown";
	CriticityStatus[CriticityStatus["P1"] = 1] = "P1";
	CriticityStatus[CriticityStatus["P2"] = 2] = "P2";
	CriticityStatus[CriticityStatus["P3"] = 3] = "P3";
})(CriticityStatus || (CriticityStatus = {}));
const criticityLabel = (criticity) => `ui.criticity.${criticity}`;
var CriticityComponent = class CriticityComponent {
	constructor() {
		this.criticity = input.required(...ngDevMode ? [{ debugName: "criticity" }] : /* istanbul ignore next */ []);
		TaTranslationUI.getInstance();
	}
	label() {
		return criticityLabel(this.criticity());
	}
	type() {
		switch (this.criticity()) {
			case CriticityStatus.P1: return "danger";
			case CriticityStatus.P2: return "warning";
			case CriticityStatus.P3: return "success";
			default: return "primary";
		}
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: CriticityComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.1.0",
			version: "22.2.6",
			type: CriticityComponent,
			isStandalone: true,
			selector: "ta-criticity",
			inputs: { criticity: {
				classPropertyName: "criticity",
				publicName: "criticity",
				isSignal: true,
				isRequired: true,
				transformFunction: null
			} },
			ngImport: i0,
			template: "<ta-badge [value]=\"this.label() | translate\" [type]=\"this.type()\"></ta-badge>\n",
			styles: [""],
			dependencies: [
				{
					kind: "ngmodule",
					type: TranslateModule
				},
				{
					kind: "component",
					type: BadgeComponent,
					selector: "ta-badge",
					inputs: [
						"value",
						"type",
						"showClickOption",
						"icon"
					],
					outputs: ["clickAction"]
				},
				{
					kind: "pipe",
					type: i1$3.TranslatePipe,
					name: "translate"
				}
			]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: CriticityComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-criticity",
			imports: [TranslateModule, BadgeComponent],
			template: "<ta-badge [value]=\"this.label() | translate\" [type]=\"this.type()\"></ta-badge>\n"
		}]
	}],
	ctorParameters: () => [],
	propDecorators: { criticity: [{
		type: i0.Input,
		args: [{
			isSignal: true,
			alias: "criticity",
			required: true
		}]
	}] }
});
var CultureComponent = class CultureComponent {
	constructor() {
		this.cultures = input.required(...ngDevMode ? [{ debugName: "cultures" }] : /* istanbul ignore next */ []);
		TaTranslationUI.getInstance();
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: CultureComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: CultureComponent,
			isStandalone: true,
			selector: "ta-culture",
			inputs: { cultures: {
				classPropertyName: "cultures",
				publicName: "cultures",
				isSignal: true,
				isRequired: true,
				transformFunction: null
			} },
			ngImport: i0,
			template: "<div class=\"flex-start g-space-xs\">\n  @for (culture of this.cultures(); track culture; let isLast = $last) {\n  <div>\n    {{ \"ui.culture.short.\" + culture | translate }}{{ !isLast ? \",\" : \"\" }}\n  </div>\n  }\n</div>\n",
			styles: [""],
			dependencies: [{
				kind: "ngmodule",
				type: TranslateModule
			}, {
				kind: "pipe",
				type: i1$3.TranslatePipe,
				name: "translate"
			}]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: CultureComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-culture",
			imports: [TranslateModule],
			template: "<div class=\"flex-start g-space-xs\">\n  @for (culture of this.cultures(); track culture; let isLast = $last) {\n  <div>\n    {{ \"ui.culture.short.\" + culture | translate }}{{ !isLast ? \",\" : \"\" }}\n  </div>\n  }\n</div>\n"
		}]
	}],
	ctorParameters: () => [],
	propDecorators: { cultures: [{
		type: i0.Input,
		args: [{
			isSignal: true,
			alias: "cultures",
			required: true
		}]
	}] }
});
var DepartmentIconListComponent = class DepartmentIconListComponent {
	constructor() {
		this.departments = input.required(...ngDevMode ? [{ debugName: "departments" }] : /* istanbul ignore next */ []);
		this.withName = input(false, ...ngDevMode ? [{ debugName: "withName" }] : /* istanbul ignore next */ []);
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: DepartmentIconListComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: DepartmentIconListComponent,
			isStandalone: true,
			selector: "ta-department-icon-list",
			inputs: {
				departments: {
					classPropertyName: "departments",
					publicName: "departments",
					isSignal: true,
					isRequired: true,
					transformFunction: null
				},
				withName: {
					classPropertyName: "withName",
					publicName: "withName",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			ngImport: i0,
			template: "@if (this.withName()) {\n<div class=\"departements-container text-truncate\">\n  @for (department of this.departments(); track department; let last = $last) {\n  <div class=\"department\">\n    <div class=\"img-container align-center\">\n      @if (department.iconPath) {\n      <img [src]=\"department.iconPath\" [alt]=\"department.name\" />\n      }\n    </div>\n    <p>{{ department.name }}{{ !last ? \",\" : \"\" }}</p>\n  </div>\n  }\n</div>\n} @else {\n<div class=\"departements-container\">\n  @for (department of this.departments(); track department) {\n  <div class=\"department\">\n    <div class=\"img-container align-center\">\n      @if (department.iconPath) {\n      <img [src]=\"department.iconPath\" [alt]=\"department.name\" />\n      }\n    </div>\n  </div>\n  }\n</div>\n}\n",
			styles: ["@charset \"UTF-8\";.departements-container{display:flex;align-items:center}.department{display:flex;align-items:center;margin-right:var(--ta-space-space)}.img-container{margin-right:var(--ta-space-xs);width:20px}.img-container img{width:100%}.department:last-child span{display:none}\n"]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: DepartmentIconListComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-department-icon-list",
			imports: [],
			template: "@if (this.withName()) {\n<div class=\"departements-container text-truncate\">\n  @for (department of this.departments(); track department; let last = $last) {\n  <div class=\"department\">\n    <div class=\"img-container align-center\">\n      @if (department.iconPath) {\n      <img [src]=\"department.iconPath\" [alt]=\"department.name\" />\n      }\n    </div>\n    <p>{{ department.name }}{{ !last ? \",\" : \"\" }}</p>\n  </div>\n  }\n</div>\n} @else {\n<div class=\"departements-container\">\n  @for (department of this.departments(); track department) {\n  <div class=\"department\">\n    <div class=\"img-container align-center\">\n      @if (department.iconPath) {\n      <img [src]=\"department.iconPath\" [alt]=\"department.name\" />\n      }\n    </div>\n  </div>\n  }\n</div>\n}\n",
			styles: ["@charset \"UTF-8\";.departements-container{display:flex;align-items:center}.department{display:flex;align-items:center;margin-right:var(--ta-space-space)}.img-container{margin-right:var(--ta-space-xs);width:20px}.img-container img{width:100%}.department:last-child span{display:none}\n"]
		}]
	}],
	propDecorators: {
		departments: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "departments",
				required: true
			}]
		}],
		withName: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "withName",
				required: false
			}]
		}]
	}
});
var DepartmentProfessionsComponent = class DepartmentProfessionsComponent {
	constructor() {
		this.professions = input.required(...ngDevMode ? [{ debugName: "professions" }] : /* istanbul ignore next */ []);
		this.fontSize = input("xs", ...ngDevMode ? [{ debugName: "fontSize" }] : /* istanbul ignore next */ []);
		this.maxVisible = input(void 0, ...ngDevMode ? [{ debugName: "maxVisible" }] : /* istanbul ignore next */ []);
		this.visibleProfessions = computed(() => {
			if (this.maxVisible()) return this.professions().slice(0, this.maxVisible());
			return this.professions();
		}, ...ngDevMode ? [{ debugName: "visibleProfessions" }] : /* istanbul ignore next */ []);
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: DepartmentProfessionsComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: DepartmentProfessionsComponent,
			isStandalone: true,
			selector: "ta-department-professions",
			inputs: {
				professions: {
					classPropertyName: "professions",
					publicName: "professions",
					isSignal: true,
					isRequired: true,
					transformFunction: null
				},
				fontSize: {
					classPropertyName: "fontSize",
					publicName: "fontSize",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				maxVisible: {
					classPropertyName: "maxVisible",
					publicName: "maxVisible",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			ngImport: i0,
			template: "<div class=\"align-center professions-container g-space-xs\">\n  @for (profession of this.visibleProfessions(); track profession) {\n  <span>\n    <ta-badge [value]=\"profession\"></ta-badge>\n  </span>\n  } @if (this.maxVisible() && this.professions().length > this.maxVisible()!) {\n  <span class=\"more-label\"> +{{ this.professions().length - this.maxVisible()! }} </span>\n  }\n</div>\n",
			styles: [".professions-container{display:flex;flex-wrap:wrap}.professions-container .more-label{color:var(--ta-brand-500)}\n"],
			dependencies: [{
				kind: "component",
				type: BadgeComponent,
				selector: "ta-badge",
				inputs: [
					"value",
					"type",
					"showClickOption",
					"icon"
				],
				outputs: ["clickAction"]
			}]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: DepartmentProfessionsComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-department-professions",
			imports: [BadgeComponent],
			template: "<div class=\"align-center professions-container g-space-xs\">\n  @for (profession of this.visibleProfessions(); track profession) {\n  <span>\n    <ta-badge [value]=\"profession\"></ta-badge>\n  </span>\n  } @if (this.maxVisible() && this.professions().length > this.maxVisible()!) {\n  <span class=\"more-label\"> +{{ this.professions().length - this.maxVisible()! }} </span>\n  }\n</div>\n",
			styles: [".professions-container{display:flex;flex-wrap:wrap}.professions-container .more-label{color:var(--ta-brand-500)}\n"]
		}]
	}],
	ctorParameters: () => [],
	propDecorators: {
		professions: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "professions",
				required: true
			}]
		}],
		fontSize: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "fontSize",
				required: false
			}]
		}],
		maxVisible: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "maxVisible",
				required: false
			}]
		}]
	}
});
var DepartmentsComponent = class DepartmentsComponent {
	constructor() {
		this.departments = input.required(...ngDevMode ? [{ debugName: "departments" }] : /* istanbul ignore next */ []);
		this.professions = input.required(...ngDevMode ? [{ debugName: "professions" }] : /* istanbul ignore next */ []);
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: DepartmentsComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.1.0",
			version: "22.2.6",
			type: DepartmentsComponent,
			isStandalone: true,
			selector: "ta-departments",
			inputs: {
				departments: {
					classPropertyName: "departments",
					publicName: "departments",
					isSignal: true,
					isRequired: true,
					transformFunction: null
				},
				professions: {
					classPropertyName: "professions",
					publicName: "professions",
					isSignal: true,
					isRequired: true,
					transformFunction: null
				}
			},
			ngImport: i0,
			template: "<div>\n  <ta-department-icon-list\n    [departments]=\"this.departments()\"\n  ></ta-department-icon-list>\n</div>\n<div>\n  <ta-department-professions\n    [professions]=\"this.professions()\"\n  ></ta-department-professions>\n</div>\n",
			styles: [""],
			dependencies: [{
				kind: "component",
				type: DepartmentIconListComponent,
				selector: "ta-department-icon-list",
				inputs: ["departments", "withName"]
			}, {
				kind: "component",
				type: DepartmentProfessionsComponent,
				selector: "ta-department-professions",
				inputs: [
					"professions",
					"fontSize",
					"maxVisible"
				]
			}]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: DepartmentsComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-departments",
			imports: [DepartmentIconListComponent, DepartmentProfessionsComponent],
			template: "<div>\n  <ta-department-icon-list\n    [departments]=\"this.departments()\"\n  ></ta-department-icon-list>\n</div>\n<div>\n  <ta-department-professions\n    [professions]=\"this.professions()\"\n  ></ta-department-professions>\n</div>\n"
		}]
	}],
	propDecorators: {
		departments: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "departments",
				required: true
			}]
		}],
		professions: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "professions",
				required: true
			}]
		}]
	}
});
var DurationComponent = class DurationComponent {
	constructor() {
		this.startDate = input(Date.now(), ...ngDevMode ? [{ debugName: "startDate" }] : /* istanbul ignore next */ []);
		this.endDate = input(Date.now(), ...ngDevMode ? [{ debugName: "endDate" }] : /* istanbul ignore next */ []);
		this.interval = computed(() => {
			if (!this.startDate() || !this.endDate()) {
				Logger.LogError("startDate or endDate is missing");
				return null;
			}
			try {
				return intervalToDuration({
					start: new Date(this.startDate()),
					end: new Date(this.endDate())
				});
			} catch (error) {
				Logger.LogError("Invalid date format:", error);
				return null;
			}
		}, ...ngDevMode ? [{ debugName: "interval" }] : /* istanbul ignore next */ []);
		TaTranslationUI.getInstance();
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: DurationComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: DurationComponent,
			isStandalone: true,
			selector: "ta-duration",
			inputs: {
				startDate: {
					classPropertyName: "startDate",
					publicName: "startDate",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				endDate: {
					classPropertyName: "endDate",
					publicName: "endDate",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			ngImport: i0,
			template: "@if (this.interval()) { @if ( !this.interval().years && !this.interval().months &&\n!this.interval().days && !this.interval().hours ) {\n{{ \"ui.duration.less-than-one\" | translate }}\n} @if (this.interval().years) {\n{{\n  \"ui.duration.years\"\n    | pluralTranslate : this.interval().years\n    | translate : { years: this.interval().years }\n}}\n} @if (this.interval().months) {\n{{\n  \"ui.duration.months\"\n    | pluralTranslate : this.interval().months\n    | translate : { months: this.interval().months }\n}}\n} @if (this.interval().days) {\n{{\n  \"ui.duration.days\"\n    | pluralTranslate : this.interval().days\n    | translate : { days: this.interval().days }\n}}\n} @if (this.interval().hours) {\n{{\n  \"ui.duration.hours\"\n    | pluralTranslate : this.interval().hours\n    | translate : { hours: this.interval().hours }\n}}\n} }\n",
			styles: [""],
			dependencies: [
				{
					kind: "ngmodule",
					type: TranslateModule
				},
				{
					kind: "pipe",
					type: i1$3.TranslatePipe,
					name: "translate"
				},
				{
					kind: "pipe",
					type: PluralTranslatePipe,
					name: "pluralTranslate"
				}
			]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: DurationComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-duration",
			imports: [TranslateModule, PluralTranslatePipe],
			template: "@if (this.interval()) { @if ( !this.interval().years && !this.interval().months &&\n!this.interval().days && !this.interval().hours ) {\n{{ \"ui.duration.less-than-one\" | translate }}\n} @if (this.interval().years) {\n{{\n  \"ui.duration.years\"\n    | pluralTranslate : this.interval().years\n    | translate : { years: this.interval().years }\n}}\n} @if (this.interval().months) {\n{{\n  \"ui.duration.months\"\n    | pluralTranslate : this.interval().months\n    | translate : { months: this.interval().months }\n}}\n} @if (this.interval().days) {\n{{\n  \"ui.duration.days\"\n    | pluralTranslate : this.interval().days\n    | translate : { days: this.interval().days }\n}}\n} @if (this.interval().hours) {\n{{\n  \"ui.duration.hours\"\n    | pluralTranslate : this.interval().hours\n    | translate : { hours: this.interval().hours }\n}}\n} }\n"
		}]
	}],
	ctorParameters: () => [],
	propDecorators: {
		startDate: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "startDate",
				required: false
			}]
		}],
		endDate: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "endDate",
				required: false
			}]
		}]
	}
});
var ExpandableTextComponent = class ExpandableTextComponent {
	constructor() {
		this.height = input(100, ...ngDevMode ? [{ debugName: "height" }] : /* istanbul ignore next */ []);
		this.showFullText = signal(false, ...ngDevMode ? [{ debugName: "showFullText" }] : /* istanbul ignore next */ []);
		this.showButton = true;
		this._myText = viewChild("myText", ...ngDevMode ? [{ debugName: "_myText" }] : /* istanbul ignore next */ []);
		TaTranslationUI.getInstance();
	}
	get textHeight() {
		const text = this._myText();
		if (text && text.nativeElement.offsetHeight < this.height()) return "auto";
		if (this.showFullText()) return "auto";
		return `${this.height()}px`;
	}
	get hasFixedHeight() {
		return this.textHeight != "auto";
	}
	get hasTooBigText() {
		const text = this._myText();
		return text ? text.nativeElement.offsetHeight > this.height() : true;
	}
	toggleText() {
		this.showFullText.update((shown) => !shown);
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: ExpandableTextComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: ExpandableTextComponent,
			isStandalone: true,
			selector: "ta-expandable-text",
			inputs: { height: {
				classPropertyName: "height",
				publicName: "height",
				isSignal: true,
				isRequired: false,
				transformFunction: null
			} },
			viewQueries: [{
				propertyName: "_myText",
				first: true,
				predicate: ["myText"],
				descendants: true,
				isSignal: true
			}],
			ngImport: i0,
			template: "<div class=\"text-container\">\n  <div\n    class=\"text\"\n    [class.with-shadow]=\"this.hasFixedHeight\"\n    [style.height]=\"this.textHeight\"\n  >\n    <div #myText>\n      <ng-content></ng-content>\n    </div>\n  </div>\n  @if (this.hasTooBigText) {\n  <button (click)=\"this.toggleText()\">\n    {{\n      (this.showFullText()\n        ? \"ui.expandabletext.seeless\"\n        : \"ui.expandabletext.seemore\"\n      ) | translate\n    }}\n  </button>\n  }\n</div>\n",
			styles: [".text-container .text{overflow:hidden;position:relative}.text-container .with-shadow:after{content:\" \";position:absolute;left:0;right:0;bottom:0;height:50px;background:url(data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiA/Pgo8c3ZnIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgdmlld0JveD0iMCAwIDEgMSIgcHJlc2VydmVBc3BlY3RSYXRpbz0ibm9uZSI+CiAgPGxpbmVhckdyYWRpZW50IGlkPSJncmFkLXVjZ2ctZ2VuZXJhdGVkIiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSIgeDE9IjAlIiB5MT0iMCUiIHgyPSIwJSIgeTI9IjEwMCUiPgogICAgPHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iI2ZmZmZmZiIgc3RvcC1vcGFjaXR5PSIwIi8+CiAgICA8c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiNmZmZmZmYiIHN0b3Atb3BhY2l0eT0iMSIvPgogIDwvbGluZWFyR3JhZGllbnQ+CiAgPHJlY3QgeD0iMCIgeT0iMCIgd2lkdGg9IjEiIGhlaWdodD0iMSIgZmlsbD0idXJsKCNncmFkLXVjZ2ctZ2VuZXJhdGVkKSIgLz4KPC9zdmc+);background:-moz-linear-gradient(top,rgba(255,255,255,0) 0%,rgb(255,255,255) 100%);background:-webkit-gradient(linear,left top,left bottom,color-stop(0%,rgba(255,255,255,0)),color-stop(100%,rgb(255,255,255)));background:-webkit-linear-gradient(top,rgba(255,255,255,0) 0%,rgb(255,255,255) 100%);background:-o-linear-gradient(top,rgba(255,255,255,0) 0%,rgb(255,255,255) 100%);background:-ms-linear-gradient(top,rgba(255,255,255,0) 0%,rgb(255,255,255) 100%);background:linear-gradient(to bottom,#fff0,#fff);filter:progid:DXImageTransform.Microsoft.gradient(startColorstr=\"#00ffffff\",endColorstr=\"#ffffff\",GradientType=0)}.text-container button{margin-top:var(--ta-space-xs);background-color:transparent;border:none;color:var(--ta-neutral-500);cursor:pointer;padding:0;font-size:inherit}\n"],
			dependencies: [{
				kind: "ngmodule",
				type: TranslateModule
			}, {
				kind: "pipe",
				type: i1$3.TranslatePipe,
				name: "translate"
			}]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: ExpandableTextComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-expandable-text",
			imports: [TranslateModule],
			template: "<div class=\"text-container\">\n  <div\n    class=\"text\"\n    [class.with-shadow]=\"this.hasFixedHeight\"\n    [style.height]=\"this.textHeight\"\n  >\n    <div #myText>\n      <ng-content></ng-content>\n    </div>\n  </div>\n  @if (this.hasTooBigText) {\n  <button (click)=\"this.toggleText()\">\n    {{\n      (this.showFullText()\n        ? \"ui.expandabletext.seeless\"\n        : \"ui.expandabletext.seemore\"\n      ) | translate\n    }}\n  </button>\n  }\n</div>\n",
			styles: [".text-container .text{overflow:hidden;position:relative}.text-container .with-shadow:after{content:\" \";position:absolute;left:0;right:0;bottom:0;height:50px;background:url(data:image/svg+xml;base64,PD94bWwgdmVyc2lvbj0iMS4wIiA/Pgo8c3ZnIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgdmlld0JveD0iMCAwIDEgMSIgcHJlc2VydmVBc3BlY3RSYXRpbz0ibm9uZSI+CiAgPGxpbmVhckdyYWRpZW50IGlkPSJncmFkLXVjZ2ctZ2VuZXJhdGVkIiBncmFkaWVudFVuaXRzPSJ1c2VyU3BhY2VPblVzZSIgeDE9IjAlIiB5MT0iMCUiIHgyPSIwJSIgeTI9IjEwMCUiPgogICAgPHN0b3Agb2Zmc2V0PSIwJSIgc3RvcC1jb2xvcj0iI2ZmZmZmZiIgc3RvcC1vcGFjaXR5PSIwIi8+CiAgICA8c3RvcCBvZmZzZXQ9IjEwMCUiIHN0b3AtY29sb3I9IiNmZmZmZmYiIHN0b3Atb3BhY2l0eT0iMSIvPgogIDwvbGluZWFyR3JhZGllbnQ+CiAgPHJlY3QgeD0iMCIgeT0iMCIgd2lkdGg9IjEiIGhlaWdodD0iMSIgZmlsbD0idXJsKCNncmFkLXVjZ2ctZ2VuZXJhdGVkKSIgLz4KPC9zdmc+);background:-moz-linear-gradient(top,rgba(255,255,255,0) 0%,rgb(255,255,255) 100%);background:-webkit-gradient(linear,left top,left bottom,color-stop(0%,rgba(255,255,255,0)),color-stop(100%,rgb(255,255,255)));background:-webkit-linear-gradient(top,rgba(255,255,255,0) 0%,rgb(255,255,255) 100%);background:-o-linear-gradient(top,rgba(255,255,255,0) 0%,rgb(255,255,255) 100%);background:-ms-linear-gradient(top,rgba(255,255,255,0) 0%,rgb(255,255,255) 100%);background:linear-gradient(to bottom,#fff0,#fff);filter:progid:DXImageTransform.Microsoft.gradient(startColorstr=\"#00ffffff\",endColorstr=\"#ffffff\",GradientType=0)}.text-container button{margin-top:var(--ta-space-xs);background-color:transparent;border:none;color:var(--ta-neutral-500);cursor:pointer;padding:0;font-size:inherit}\n"]
		}]
	}],
	ctorParameters: () => [],
	propDecorators: {
		height: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "height",
				required: false
			}]
		}],
		_myText: [{
			type: i0.ViewChild,
			args: ["myText", { isSignal: true }]
		}]
	}
});
var TaExpansionPanelComponent = class TaExpansionPanelComponent extends TaBaseComponent {
	constructor() {
		super();
		this.templates = input([], ...ngDevMode ? [{ debugName: "templates" }] : /* istanbul ignore next */ []);
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaExpansionPanelComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: TaExpansionPanelComponent,
			isStandalone: true,
			selector: "ta-expansion-panel",
			inputs: { templates: {
				classPropertyName: "templates",
				publicName: "templates",
				isSignal: true,
				isRequired: false,
				transformFunction: null
			} },
			usesInheritance: true,
			ngImport: i0,
			template: "<mat-accordion>\n  @for (template of this.templates(); track template) {\n  <mat-expansion-panel>\n    <mat-expansion-panel-header>\n      <mat-panel-title>\n        <ng-template\n          [ngTemplateOutlet]=\"template.title\"\n          [ngTemplateOutletContext]=\"template.context ?? {}\"\n        ></ng-template>\n      </mat-panel-title>\n    </mat-expansion-panel-header>\n    <ng-template\n      [ngTemplateOutlet]=\"template.content\"\n      [ngTemplateOutletContext]=\"template.context ?? {}\"\n    ></ng-template>\n  </mat-expansion-panel>\n  }\n</mat-accordion>\n",
			styles: [""],
			dependencies: [
				{
					kind: "ngmodule",
					type: MatExpansionModule
				},
				{
					kind: "directive",
					type: i1$2.MatAccordion,
					selector: "mat-accordion",
					inputs: [
						"hideToggle",
						"displayMode",
						"togglePosition"
					],
					exportAs: ["matAccordion"]
				},
				{
					kind: "component",
					type: i1$2.MatExpansionPanel,
					selector: "mat-expansion-panel",
					inputs: ["hideToggle", "togglePosition"],
					outputs: ["afterExpand", "afterCollapse"],
					exportAs: ["matExpansionPanel"]
				},
				{
					kind: "component",
					type: i1$2.MatExpansionPanelHeader,
					selector: "mat-expansion-panel-header",
					inputs: [
						"expandedHeight",
						"collapsedHeight",
						"tabIndex"
					]
				},
				{
					kind: "directive",
					type: i1$2.MatExpansionPanelTitle,
					selector: "mat-panel-title"
				},
				{
					kind: "directive",
					type: NgTemplateOutlet,
					selector: "[ngTemplateOutlet]",
					inputs: [
						"ngTemplateOutletContext",
						"ngTemplateOutlet",
						"ngTemplateOutletInjector"
					]
				}
			]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: TaExpansionPanelComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-expansion-panel",
			imports: [MatExpansionModule, NgTemplateOutlet],
			template: "<mat-accordion>\n  @for (template of this.templates(); track template) {\n  <mat-expansion-panel>\n    <mat-expansion-panel-header>\n      <mat-panel-title>\n        <ng-template\n          [ngTemplateOutlet]=\"template.title\"\n          [ngTemplateOutletContext]=\"template.context ?? {}\"\n        ></ng-template>\n      </mat-panel-title>\n    </mat-expansion-panel-header>\n    <ng-template\n      [ngTemplateOutlet]=\"template.content\"\n      [ngTemplateOutletContext]=\"template.context ?? {}\"\n    ></ng-template>\n  </mat-expansion-panel>\n  }\n</mat-accordion>\n"
		}]
	}],
	ctorParameters: () => [],
	propDecorators: { templates: [{
		type: i0.Input,
		args: [{
			isSignal: true,
			alias: "templates",
			required: false
		}]
	}] }
});
var FileImageComponent = class FileImageComponent {
	constructor() {
		this.fileName = input.required(...ngDevMode ? [{ debugName: "fileName" }] : /* istanbul ignore next */ []);
		this.size = input("sm", ...ngDevMode ? [{ debugName: "size" }] : /* istanbul ignore next */ []);
		this.extIcon = computed(() => {
			switch (extractExtension(this.fileName())) {
				case "docx": return TaIconType.Doc;
				case "pdf": return TaIconType.Pdf;
				case "xlsx": return TaIconType.Xls;
				default: return TaIconType.FileEmpty;
			}
		}, ...ngDevMode ? [{ debugName: "extIcon" }] : /* istanbul ignore next */ []);
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: FileImageComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.1.0",
			version: "22.2.6",
			type: FileImageComponent,
			isStandalone: true,
			selector: "ta-file-image",
			inputs: {
				fileName: {
					classPropertyName: "fileName",
					publicName: "fileName",
					isSignal: true,
					isRequired: true,
					transformFunction: null
				},
				size: {
					classPropertyName: "size",
					publicName: "size",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			ngImport: i0,
			template: "<ta-local-icon [type]=\"this.extIcon()\" [size]=\"this.size()\"></ta-local-icon>\n",
			styles: [""],
			dependencies: [{
				kind: "component",
				type: LocalIconComponent,
				selector: "ta-local-icon",
				inputs: [
					"type",
					"size",
					"rotation"
				]
			}]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: FileImageComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-file-image",
			imports: [LocalIconComponent],
			template: "<ta-local-icon [type]=\"this.extIcon()\" [size]=\"this.size()\"></ta-local-icon>\n"
		}]
	}],
	propDecorators: {
		fileName: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "fileName",
				required: true
			}]
		}],
		size: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "size",
				required: false
			}]
		}]
	}
});
var HourDateLineComponent = class HourDateLineComponent {
	constructor() {
		this.startDate = input.required(...ngDevMode ? [{ debugName: "startDate" }] : /* istanbul ignore next */ []);
		this.endDate = input.required(...ngDevMode ? [{ debugName: "endDate" }] : /* istanbul ignore next */ []);
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: HourDateLineComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: HourDateLineComponent,
			isStandalone: true,
			selector: "ta-hour-date-line",
			inputs: {
				startDate: {
					classPropertyName: "startDate",
					publicName: "startDate",
					isSignal: true,
					isRequired: true,
					transformFunction: null
				},
				endDate: {
					classPropertyName: "endDate",
					publicName: "endDate",
					isSignal: true,
					isRequired: true,
					transformFunction: null
				}
			},
			ngImport: i0,
			template: "<div class=\"hour-date-line-container\">\n  @if (this.startDate()) {\n  <span class=\"label date mr-space-xs\">\n    {{ this.startDate() | date : \"shortDate\" }}\n  </span>\n  }\n\n  <span class=\"label hour\">\n    @if (this.startDate()) {\n    <span>{{ this.startDate() | date : \"HH:mm\" }}</span>\n    } - @if (this.endDate()) {\n    <span>{{ this.endDate() | date : \"HH:mm\" }}</span>\n    }\n  </span>\n</div>\n",
			styles: [".hour-date-line-container{display:flex;flex-direction:row;justify-content:space-between;align-items:flex-start}.hour-date-line-container .label{font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-default-weight);color:var(--ta-neutral-900)}\n"],
			dependencies: [{
				kind: "pipe",
				type: DatePipe,
				name: "date"
			}]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: HourDateLineComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-hour-date-line",
			imports: [DatePipe],
			template: "<div class=\"hour-date-line-container\">\n  @if (this.startDate()) {\n  <span class=\"label date mr-space-xs\">\n    {{ this.startDate() | date : \"shortDate\" }}\n  </span>\n  }\n\n  <span class=\"label hour\">\n    @if (this.startDate()) {\n    <span>{{ this.startDate() | date : \"HH:mm\" }}</span>\n    } - @if (this.endDate()) {\n    <span>{{ this.endDate() | date : \"HH:mm\" }}</span>\n    }\n  </span>\n</div>\n",
			styles: [".hour-date-line-container{display:flex;flex-direction:row;justify-content:space-between;align-items:flex-start}.hour-date-line-container .label{font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-default-weight);color:var(--ta-neutral-900)}\n"]
		}]
	}],
	propDecorators: {
		startDate: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "startDate",
				required: true
			}]
		}],
		endDate: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "endDate",
				required: true
			}]
		}]
	}
});
var LabelComponent = class LabelComponent {
	constructor() {
		this.size = input("md", ...ngDevMode ? [{ debugName: "size" }] : /* istanbul ignore next */ []);
		this.type = input("default", ...ngDevMode ? [{ debugName: "type" }] : /* istanbul ignore next */ []);
		this.icon = input(void 0, ...ngDevMode ? [{ debugName: "icon" }] : /* istanbul ignore next */ []);
		this.shape = input("theme", ...ngDevMode ? [{ debugName: "shape" }] : /* istanbul ignore next */ []);
	}
	getClass() {
		return `label-${this.type()} ${this.size()} ${this.shape()}`;
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: LabelComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: LabelComponent,
			isStandalone: true,
			selector: "ta-label",
			inputs: {
				size: {
					classPropertyName: "size",
					publicName: "size",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				type: {
					classPropertyName: "type",
					publicName: "type",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				icon: {
					classPropertyName: "icon",
					publicName: "icon",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				shape: {
					classPropertyName: "shape",
					publicName: "shape",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			ngImport: i0,
			template: "<span class=\"label-container align-center\" [ngClass]=\"this.getClass()\">\n  @if (this.icon(); as icon) {\n    <ta-font-icon [name]=\"icon\" type=\"sm\"></ta-font-icon>\n  }\n  <ng-content></ng-content>\n</span>\n",
			styles: [":host{display:flex}.label-container{padding:var(--ta-components-label-padding-vertical) var(--ta-components-label-padding-horizontal);font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight);font-weight:var(--ta-components-label-font-weight);letter-spacing:var(--ta-components-label-letter-spacing);border-radius:var(--ta-components-label-radius);border:1px solid transparent;gap:var(--ta-space-xs)}.label-container ta-font-icon{flex-shrink:0;color:inherit}.label-container.pill{border-radius:var(--ta-radius-pill)}.label-container.xs{padding:var(--ta-components-label-xs-padding-vertical) var(--ta-components-label-xs-padding-horizontal);font-size:var(--ta-font-body-xs-default-size);font-weight:var(--ta-font-body-xs-default-weight)}.label-container.sm{padding:var(--ta-components-label-sm-padding-vertical) var(--ta-components-label-sm-padding-horizontal);font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight)}.label-container.lg{padding:var(--ta-components-label-lg-padding-vertical) var(--ta-components-label-lg-padding-horizontal);font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-default-weight)}.label-default{color:var(--ta-components-label-default-color);background:var(--ta-components-label-default-background);border-color:var(--ta-components-label-default-border)}.label-secondary{color:var(--ta-components-label-secondary-color);background:var(--ta-components-label-secondary-background);border-color:var(--ta-components-label-secondary-border)}.label-success{color:var(--ta-components-label-success-color);background:var(--ta-components-label-success-background);border-color:var(--ta-components-label-success-border)}.label-warning{color:var(--ta-components-label-warning-color);background:var(--ta-components-label-warning-background);border-color:var(--ta-components-label-warning-border)}.label-alert{color:var(--ta-components-label-alert-color);background:var(--ta-components-label-alert-background);border-color:var(--ta-components-label-alert-border)}.label-purple{color:var(--ta-components-label-purple-color);background:var(--ta-components-label-purple-background);border-color:var(--ta-components-label-purple-border)}.label-neutral{color:var(--ta-components-label-neutral-color);background:var(--ta-components-label-neutral-background);border-color:var(--ta-components-label-neutral-border)}\n"],
			dependencies: [{
				kind: "component",
				type: FontIconComponent,
				selector: "ta-font-icon",
				inputs: ["name", "type"]
			}, {
				kind: "directive",
				type: NgClass,
				selector: "[ngClass]",
				inputs: ["class", "ngClass"]
			}]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: LabelComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-label",
			imports: [FontIconComponent, NgClass],
			template: "<span class=\"label-container align-center\" [ngClass]=\"this.getClass()\">\n  @if (this.icon(); as icon) {\n    <ta-font-icon [name]=\"icon\" type=\"sm\"></ta-font-icon>\n  }\n  <ng-content></ng-content>\n</span>\n",
			styles: [":host{display:flex}.label-container{padding:var(--ta-components-label-padding-vertical) var(--ta-components-label-padding-horizontal);font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight);font-weight:var(--ta-components-label-font-weight);letter-spacing:var(--ta-components-label-letter-spacing);border-radius:var(--ta-components-label-radius);border:1px solid transparent;gap:var(--ta-space-xs)}.label-container ta-font-icon{flex-shrink:0;color:inherit}.label-container.pill{border-radius:var(--ta-radius-pill)}.label-container.xs{padding:var(--ta-components-label-xs-padding-vertical) var(--ta-components-label-xs-padding-horizontal);font-size:var(--ta-font-body-xs-default-size);font-weight:var(--ta-font-body-xs-default-weight)}.label-container.sm{padding:var(--ta-components-label-sm-padding-vertical) var(--ta-components-label-sm-padding-horizontal);font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight)}.label-container.lg{padding:var(--ta-components-label-lg-padding-vertical) var(--ta-components-label-lg-padding-horizontal);font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-default-weight)}.label-default{color:var(--ta-components-label-default-color);background:var(--ta-components-label-default-background);border-color:var(--ta-components-label-default-border)}.label-secondary{color:var(--ta-components-label-secondary-color);background:var(--ta-components-label-secondary-background);border-color:var(--ta-components-label-secondary-border)}.label-success{color:var(--ta-components-label-success-color);background:var(--ta-components-label-success-background);border-color:var(--ta-components-label-success-border)}.label-warning{color:var(--ta-components-label-warning-color);background:var(--ta-components-label-warning-background);border-color:var(--ta-components-label-warning-border)}.label-alert{color:var(--ta-components-label-alert-color);background:var(--ta-components-label-alert-background);border-color:var(--ta-components-label-alert-border)}.label-purple{color:var(--ta-components-label-purple-color);background:var(--ta-components-label-purple-background);border-color:var(--ta-components-label-purple-border)}.label-neutral{color:var(--ta-components-label-neutral-color);background:var(--ta-components-label-neutral-background);border-color:var(--ta-components-label-neutral-border)}\n"]
		}]
	}],
	propDecorators: {
		size: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "size",
				required: false
			}]
		}],
		type: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "type",
				required: false
			}]
		}],
		icon: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "icon",
				required: false
			}]
		}],
		shape: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "shape",
				required: false
			}]
		}]
	}
});
var WrappedIconComponent = class WrappedIconComponent {
	constructor() {
		this.size = input("md", ...ngDevMode ? [{ debugName: "size" }] : /* istanbul ignore next */ []);
		this.type = input("default", ...ngDevMode ? [{ debugName: "type" }] : /* istanbul ignore next */ []);
		this.icon = input.required(...ngDevMode ? [{ debugName: "icon" }] : /* istanbul ignore next */ []);
	}
	getClass() {
		return `wrapped-icon-${this.type()} ${this.size()}`;
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: WrappedIconComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.1.0",
			version: "22.2.6",
			type: WrappedIconComponent,
			isStandalone: true,
			selector: "ta-wrapped-icon",
			inputs: {
				size: {
					classPropertyName: "size",
					publicName: "size",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				type: {
					classPropertyName: "type",
					publicName: "type",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				icon: {
					classPropertyName: "icon",
					publicName: "icon",
					isSignal: true,
					isRequired: true,
					transformFunction: null
				}
			},
			ngImport: i0,
			template: "<div class=\"wrapped-icon-container\" [ngClass]=\"this.getClass()\">\n  <ta-font-icon [name]=\"this.icon()\" [type]=\"this.size()\"></ta-font-icon>\n</div>\n",
			styles: [":host{display:flex}.wrapped-icon-container{padding:var(--ta-space-md) var(--ta-space-md);border-radius:var(--ta-radius-label)}.wrapped-icon-container.xs{padding:var(--ta-space-xs) var(--ta-space-xs);border-radius:var(--ta-radius-minimal)}.wrapped-icon-container.xs ta-font-icon{scale:.6}.wrapped-icon-container.sm{padding:var(--ta-space-sm) var(--ta-space-sm);border-radius:var(--ta-radius-rounded)}.wrapped-icon-container.sm ta-font-icon{scale:.8}.wrapped-icon-container.lg{padding:var(--ta-space-lg) var(--ta-space-lg)}.wrapped-icon-container.lg ta-font-icon{scale:1.25}.wrapped-icon-default{color:var(--ta-text-brand-primary);background:var(--ta-surface-default)}.wrapped-icon-secondary{color:var(--ta-text-body);background:var(--ta-surface-tertiary)}.wrapped-icon-success{color:var(--ta-neutral-white);background:var(--ta-semantic-green-light)}.wrapped-icon-warning{color:var(--ta-neutral-white);background:var(--ta-semantic-orange-light)}.wrapped-icon-alert{color:var(--ta-neutral-white);background:var(--ta-semantic-red-light)}.wrapped-icon-purple{color:var(--ta-semantic-purple-dark);background:var(--ta-semantic-purple-light)}\n"],
			dependencies: [{
				kind: "directive",
				type: NgClass,
				selector: "[ngClass]",
				inputs: ["class", "ngClass"]
			}, {
				kind: "component",
				type: FontIconComponent,
				selector: "ta-font-icon",
				inputs: ["name", "type"]
			}]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: WrappedIconComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-wrapped-icon",
			imports: [NgClass, FontIconComponent],
			template: "<div class=\"wrapped-icon-container\" [ngClass]=\"this.getClass()\">\n  <ta-font-icon [name]=\"this.icon()\" [type]=\"this.size()\"></ta-font-icon>\n</div>\n",
			styles: [":host{display:flex}.wrapped-icon-container{padding:var(--ta-space-md) var(--ta-space-md);border-radius:var(--ta-radius-label)}.wrapped-icon-container.xs{padding:var(--ta-space-xs) var(--ta-space-xs);border-radius:var(--ta-radius-minimal)}.wrapped-icon-container.xs ta-font-icon{scale:.6}.wrapped-icon-container.sm{padding:var(--ta-space-sm) var(--ta-space-sm);border-radius:var(--ta-radius-rounded)}.wrapped-icon-container.sm ta-font-icon{scale:.8}.wrapped-icon-container.lg{padding:var(--ta-space-lg) var(--ta-space-lg)}.wrapped-icon-container.lg ta-font-icon{scale:1.25}.wrapped-icon-default{color:var(--ta-text-brand-primary);background:var(--ta-surface-default)}.wrapped-icon-secondary{color:var(--ta-text-body);background:var(--ta-surface-tertiary)}.wrapped-icon-success{color:var(--ta-neutral-white);background:var(--ta-semantic-green-light)}.wrapped-icon-warning{color:var(--ta-neutral-white);background:var(--ta-semantic-orange-light)}.wrapped-icon-alert{color:var(--ta-neutral-white);background:var(--ta-semantic-red-light)}.wrapped-icon-purple{color:var(--ta-semantic-purple-dark);background:var(--ta-semantic-purple-light)}\n"]
		}]
	}],
	propDecorators: {
		size: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "size",
				required: false
			}]
		}],
		type: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "type",
				required: false
			}]
		}],
		icon: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "icon",
				required: true
			}]
		}]
	}
});
var ProgressComponent = class ProgressComponent {
	constructor() {
		this.size = input("md", ...ngDevMode ? [{ debugName: "size" }] : /* istanbul ignore next */ []);
		this.type = input("default", ...ngDevMode ? [{ debugName: "type" }] : /* istanbul ignore next */ []);
		this.value = input(0, ...ngDevMode ? [{ debugName: "value" }] : /* istanbul ignore next */ []);
	}
	getClass() {
		return `progress-${this.type()} ${this.size()}`;
	}
	getProgressStyle() {
		return { width: `${Math.max(0, Math.min(100, this.value()))}%` };
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: ProgressComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.1.0",
			version: "22.2.6",
			type: ProgressComponent,
			isStandalone: true,
			selector: "ta-progress",
			inputs: {
				size: {
					classPropertyName: "size",
					publicName: "size",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				type: {
					classPropertyName: "type",
					publicName: "type",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				value: {
					classPropertyName: "value",
					publicName: "value",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			ngImport: i0,
			template: "<div class=\"progress-container\" [ngClass]=\"this.getClass()\">\n  <div class=\"progress-bar\" [style]=\"this.getProgressStyle()\"></div>\n  <span class=\"progress-label\">\n    <ng-content></ng-content>\n  </span>\n</div>\n",
			styles: [":host{display:flex;flex:1 1 100%}.progress-container{position:relative;width:100%;height:24px;border-radius:var(--ta-radius-label);background:var(--ta-surface-secondary);overflow:hidden;display:flex;align-items:center}.progress-container.xs{height:16px;font-size:var(--ta-font-body-xs-default-size);font-weight:var(--ta-font-body-xs-default-weight)}.progress-container.sm{height:20px;font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight)}.progress-container.lg{height:32px;font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-default-weight)}.progress-bar{position:absolute;left:0;top:0;height:100%;transition:width .3s ease;border-radius:var(--ta-radius-label)}.progress-label{position:relative;z-index:1;padding:0 var(--ta-space-md);font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-bold-weight);color:var(--ta-text-brand-primary);width:100%;text-align:center}.progress-default .progress-bar{background:var(--ta-surface-brand-primary)}.progress-secondary .progress-bar{background:var(--ta-neutral-600)}.progress-secondary .progress-label{color:var(--ta-neutral-white)}.progress-success .progress-bar{background:var(--ta-surface-success)}.progress-success .progress-label{color:var(--ta-neutral-white)}.progress-warning .progress-bar{background:var(--ta-surface-warning)}.progress-warning .progress-label{color:var(--ta-neutral-black)}.progress-alert .progress-bar{background:var(--ta-surface-alert)}.progress-alert .progress-label{color:var(--ta-neutral-black)}.progress-purple .progress-bar{background:var(--ta-semantic-purple-light)}.progress-purple .progress-label{color:var(--ta-semantic-purple-dark)}\n"],
			dependencies: [{
				kind: "directive",
				type: NgClass,
				selector: "[ngClass]",
				inputs: ["class", "ngClass"]
			}]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: ProgressComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-progress",
			imports: [NgClass],
			template: "<div class=\"progress-container\" [ngClass]=\"this.getClass()\">\n  <div class=\"progress-bar\" [style]=\"this.getProgressStyle()\"></div>\n  <span class=\"progress-label\">\n    <ng-content></ng-content>\n  </span>\n</div>\n",
			styles: [":host{display:flex;flex:1 1 100%}.progress-container{position:relative;width:100%;height:24px;border-radius:var(--ta-radius-label);background:var(--ta-surface-secondary);overflow:hidden;display:flex;align-items:center}.progress-container.xs{height:16px;font-size:var(--ta-font-body-xs-default-size);font-weight:var(--ta-font-body-xs-default-weight)}.progress-container.sm{height:20px;font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight)}.progress-container.lg{height:32px;font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-default-weight)}.progress-bar{position:absolute;left:0;top:0;height:100%;transition:width .3s ease;border-radius:var(--ta-radius-label)}.progress-label{position:relative;z-index:1;padding:0 var(--ta-space-md);font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-bold-weight);color:var(--ta-text-brand-primary);width:100%;text-align:center}.progress-default .progress-bar{background:var(--ta-surface-brand-primary)}.progress-secondary .progress-bar{background:var(--ta-neutral-600)}.progress-secondary .progress-label{color:var(--ta-neutral-white)}.progress-success .progress-bar{background:var(--ta-surface-success)}.progress-success .progress-label{color:var(--ta-neutral-white)}.progress-warning .progress-bar{background:var(--ta-surface-warning)}.progress-warning .progress-label{color:var(--ta-neutral-black)}.progress-alert .progress-bar{background:var(--ta-surface-alert)}.progress-alert .progress-label{color:var(--ta-neutral-black)}.progress-purple .progress-bar{background:var(--ta-semantic-purple-light)}.progress-purple .progress-label{color:var(--ta-semantic-purple-dark)}\n"]
		}]
	}],
	propDecorators: {
		size: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "size",
				required: false
			}]
		}],
		type: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "type",
				required: false
			}]
		}],
		value: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "value",
				required: false
			}]
		}]
	}
});
var LogoComponent = class LogoComponent {
	constructor() {
		this.color = input(void 0, ...ngDevMode ? [{ debugName: "color" }] : /* istanbul ignore next */ []);
		this.type = input(void 0, ...ngDevMode ? [{ debugName: "type" }] : /* istanbul ignore next */ []);
		this.widthPercentage = input(100, ...ngDevMode ? [{ debugName: "widthPercentage" }] : /* istanbul ignore next */ []);
		this.imageWidth = computed(() => this.widthPercentage() + "%", ...ngDevMode ? [{ debugName: "imageWidth" }] : /* istanbul ignore next */ []);
	}
	getImagePath() {
		return `assets/partners/logo/logo${this.type() ? `-${this.type()}` : ""}${this.color() ? `-${this.color()}` : ""}.png`;
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: LogoComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.1.0",
			version: "22.2.6",
			type: LogoComponent,
			isStandalone: true,
			selector: "ta-logo",
			inputs: {
				color: {
					classPropertyName: "color",
					publicName: "color",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				type: {
					classPropertyName: "type",
					publicName: "type",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				widthPercentage: {
					classPropertyName: "widthPercentage",
					publicName: "widthPercentage",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			ngImport: i0,
			template: "<img [src]=\"this.getImagePath()\" [attr.width]=\"this.imageWidth()\" />\n",
			styles: ["img{margin:auto}\n"]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: LogoComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-logo",
			standalone: true,
			template: "<img [src]=\"this.getImagePath()\" [attr.width]=\"this.imageWidth()\" />\n",
			styles: ["img{margin:auto}\n"]
		}]
	}],
	ctorParameters: () => [],
	propDecorators: {
		color: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "color",
				required: false
			}]
		}],
		type: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "type",
				required: false
			}]
		}],
		widthPercentage: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "widthPercentage",
				required: false
			}]
		}]
	}
});
var MegaoctetComponent = class MegaoctetComponent {
	constructor() {
		this.octet = input.required(...ngDevMode ? [{ debugName: "octet" }] : /* istanbul ignore next */ []);
		this.icon = input(false, ...ngDevMode ? [{ debugName: "icon" }] : /* istanbul ignore next */ []);
		this.megaoctet = computed(() => roundToDecimal(octetsToMo(this.octet()), 2), ...ngDevMode ? [{ debugName: "megaoctet" }] : /* istanbul ignore next */ []);
		TaTranslationUI.getInstance();
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: MegaoctetComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: MegaoctetComponent,
			isStandalone: true,
			selector: "ta-megaoctet",
			inputs: {
				octet: {
					classPropertyName: "octet",
					publicName: "octet",
					isSignal: true,
					isRequired: true,
					transformFunction: null
				},
				icon: {
					classPropertyName: "icon",
					publicName: "icon",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			ngImport: i0,
			template: "<div class=\"flex-row align-items-center\">\n  @if (this.icon()) {\n  <ta-font-icon name=\"database\" size=\"xs\"></ta-font-icon>\n  }\n  <span>{{ \"ui.megaoctet\" | translate : { size: this.megaoctet() } }}</span>\n</div>\n",
			styles: ["ta-font-icon{color:var(--ta-icon-brand-primary)}\n"],
			dependencies: [
				{
					kind: "component",
					type: FontIconComponent,
					selector: "ta-font-icon",
					inputs: ["name", "type"]
				},
				{
					kind: "ngmodule",
					type: TranslateModule
				},
				{
					kind: "pipe",
					type: i1$3.TranslatePipe,
					name: "translate"
				}
			]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: MegaoctetComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-megaoctet",
			imports: [FontIconComponent, TranslateModule],
			template: "<div class=\"flex-row align-items-center\">\n  @if (this.icon()) {\n  <ta-font-icon name=\"database\" size=\"xs\"></ta-font-icon>\n  }\n  <span>{{ \"ui.megaoctet\" | translate : { size: this.megaoctet() } }}</span>\n</div>\n",
			styles: ["ta-font-icon{color:var(--ta-icon-brand-primary)}\n"]
		}]
	}],
	ctorParameters: () => [],
	propDecorators: {
		octet: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "octet",
				required: true
			}]
		}],
		icon: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "icon",
				required: false
			}]
		}]
	}
});
var NewComponent = class NewComponent {
	constructor() {
		this.visible = input(false, ...ngDevMode ? [{ debugName: "visible" }] : /* istanbul ignore next */ []);
		this.isRelative = input(false, ...ngDevMode ? [{ debugName: "isRelative" }] : /* istanbul ignore next */ []);
		this.size = input("md", ...ngDevMode ? [{ debugName: "size" }] : /* istanbul ignore next */ []);
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: NewComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: NewComponent,
			isStandalone: true,
			selector: "ta-new",
			inputs: {
				visible: {
					classPropertyName: "visible",
					publicName: "visible",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				isRelative: {
					classPropertyName: "isRelative",
					publicName: "isRelative",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				size: {
					classPropertyName: "size",
					publicName: "size",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			ngImport: i0,
			template: "@if (this.visible()) {\n<div\n  class=\"bullet\"\n  [class.is-relative]=\"this.isRelative()\"\n  [class.is-absolute]=\"!this.isRelative()\"\n  [class]=\"this.size()\"\n>\n  <ta-bullet type=\"new\" [size]=\"this.size()\"></ta-bullet>\n</div>\n}\n",
			styles: [".bullet.is-relative{position:relative}.bullet.is-absolute{position:absolute}.bullet.xs.is-absolute{top:0;right:0}.bullet.sm.is-absolute{top:-2px;right:-2px}.bullet.md.is-absolute{top:-5px;right:-5px}.bullet.lg.is-absolute{top:-8px;right:-8px}\n"],
			dependencies: [{
				kind: "component",
				type: BulletComponent,
				selector: "ta-bullet",
				inputs: ["size", "type"]
			}]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: NewComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-new",
			imports: [BulletComponent],
			template: "@if (this.visible()) {\n<div\n  class=\"bullet\"\n  [class.is-relative]=\"this.isRelative()\"\n  [class.is-absolute]=\"!this.isRelative()\"\n  [class]=\"this.size()\"\n>\n  <ta-bullet type=\"new\" [size]=\"this.size()\"></ta-bullet>\n</div>\n}\n",
			styles: [".bullet.is-relative{position:relative}.bullet.is-absolute{position:absolute}.bullet.xs.is-absolute{top:0;right:0}.bullet.sm.is-absolute{top:-2px;right:-2px}.bullet.md.is-absolute{top:-5px;right:-5px}.bullet.lg.is-absolute{top:-8px;right:-8px}\n"]
		}]
	}],
	propDecorators: {
		visible: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "visible",
				required: false
			}]
		}],
		isRelative: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "isRelative",
				required: false
			}]
		}],
		size: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "size",
				required: false
			}]
		}]
	}
});
var OverlineComponent = class OverlineComponent {
	constructor() {
		this.tone = input("muted", ...ngDevMode ? [{ debugName: "tone" }] : /* istanbul ignore next */ []);
		this.size = input("md", ...ngDevMode ? [{ debugName: "size" }] : /* istanbul ignore next */ []);
	}
	getClasses() {
		return [this.tone(), this.size()];
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: OverlineComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.1.0",
			version: "22.2.6",
			type: OverlineComponent,
			isStandalone: true,
			selector: "ta-overline",
			inputs: {
				tone: {
					classPropertyName: "tone",
					publicName: "tone",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				size: {
					classPropertyName: "size",
					publicName: "size",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			ngImport: i0,
			template: "<span class=\"overline\" [ngClass]=\"this.getClasses()\"><ng-content></ng-content></span>\n",
			styles: [".overline{display:block;font-family:var(--ta-font-display-family);font-weight:var(--ta-font-body-sm-bold-weight);line-height:1;text-transform:uppercase}.overline.md{font-size:var(--ta-font-body-xs-desktop-size);letter-spacing:.16em}.overline.sm{font-size:var(--ta-font-body-xs-default-size);letter-spacing:.12em}.overline.muted{color:var(--ta-text-muted)}.overline.accent{color:var(--ta-text-accent)}.overline.brand{color:var(--ta-text-brand-primary)}.overline.invert{color:var(--ta-text-invert-secondary)}.overline.highlight{color:var(--ta-surface-brand-secondary)}\n"],
			dependencies: [{
				kind: "directive",
				type: NgClass,
				selector: "[ngClass]",
				inputs: ["class", "ngClass"]
			}]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: OverlineComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-overline",
			imports: [NgClass],
			template: "<span class=\"overline\" [ngClass]=\"this.getClasses()\"><ng-content></ng-content></span>\n",
			styles: [".overline{display:block;font-family:var(--ta-font-display-family);font-weight:var(--ta-font-body-sm-bold-weight);line-height:1;text-transform:uppercase}.overline.md{font-size:var(--ta-font-body-xs-desktop-size);letter-spacing:.16em}.overline.sm{font-size:var(--ta-font-body-xs-default-size);letter-spacing:.12em}.overline.muted{color:var(--ta-text-muted)}.overline.accent{color:var(--ta-text-accent)}.overline.brand{color:var(--ta-text-brand-primary)}.overline.invert{color:var(--ta-text-invert-secondary)}.overline.highlight{color:var(--ta-surface-brand-secondary)}\n"]
		}]
	}],
	propDecorators: {
		tone: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "tone",
				required: false
			}]
		}],
		size: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "size",
				required: false
			}]
		}]
	}
});
var NotificationBadgeContainerComponent = class NotificationBadgeContainerComponent {
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: NotificationBadgeContainerComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "14.0.0",
			version: "22.2.6",
			type: NotificationBadgeContainerComponent,
			isStandalone: true,
			selector: "ta-notification-badge-container",
			ngImport: i0,
			template: "<div class=\"notification-badge-container flex-full\">\n  <ng-content></ng-content>\n  <ng-content select=\"ta-notification-badge\"></ng-content>\n</div>\n",
			styles: [".notification-badge-container{position:relative}\n"]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: NotificationBadgeContainerComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-notification-badge-container",
			standalone: true,
			template: "<div class=\"notification-badge-container flex-full\">\n  <ng-content></ng-content>\n  <ng-content select=\"ta-notification-badge\"></ng-content>\n</div>\n",
			styles: [".notification-badge-container{position:relative}\n"]
		}]
	}]
});
var NotificationBadgeComponent = class NotificationBadgeComponent {
	constructor() {
		this.number = input.required(...ngDevMode ? [{ debugName: "number" }] : /* istanbul ignore next */ []);
		this.fontSize = input("xs", ...ngDevMode ? [{ debugName: "fontSize" }] : /* istanbul ignore next */ []);
		this.style = input(void 0, ...ngDevMode ? [{ debugName: "style" }] : /* istanbul ignore next */ []);
		this.relative = input(false, ...ngDevMode ? [{ debugName: "relative" }] : /* istanbul ignore next */ []);
	}
	getClass() {
		const css = {};
		css[`bgc-${this.style() ?? "semantic-token-info"}`] = true;
		if (this.relative()) css["relative"] = true;
		return css;
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: NotificationBadgeComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.1.0",
			version: "22.2.6",
			type: NotificationBadgeComponent,
			isStandalone: true,
			selector: "ta-notification-badge",
			inputs: {
				number: {
					classPropertyName: "number",
					publicName: "number",
					isSignal: true,
					isRequired: true,
					transformFunction: null
				},
				fontSize: {
					classPropertyName: "fontSize",
					publicName: "fontSize",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				style: {
					classPropertyName: "style",
					publicName: "style",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				relative: {
					classPropertyName: "relative",
					publicName: "relative",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			ngImport: i0,
			template: "<div\n  class=\"badge-container notif-{{ this.fontSize() }}\"\n  [ngClass]=\"this.getClass()\"\n>\n  <div class=\"pt-space-xs\">{{ this.number() }}</div>\n</div>\n",
			styles: [".badge-container{color:var(--ta-neutral-50)!important;background-color:var(--ta-brand-400);height:15px;position:absolute;top:-8px;right:-8px;display:flex;align-items:center;justify-content:center;border-radius:50px;box-shadow:0 4px 8px #0000001a;padding-bottom:5px;padding-left:3px;padding-right:3px}.badge-container.relative{position:relative;top:0;right:0}\n"],
			dependencies: [{
				kind: "directive",
				type: NgClass,
				selector: "[ngClass]",
				inputs: ["class", "ngClass"]
			}]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: NotificationBadgeComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-notification-badge",
			imports: [NgClass],
			template: "<div\n  class=\"badge-container notif-{{ this.fontSize() }}\"\n  [ngClass]=\"this.getClass()\"\n>\n  <div class=\"pt-space-xs\">{{ this.number() }}</div>\n</div>\n",
			styles: [".badge-container{color:var(--ta-neutral-50)!important;background-color:var(--ta-brand-400);height:15px;position:absolute;top:-8px;right:-8px;display:flex;align-items:center;justify-content:center;border-radius:50px;box-shadow:0 4px 8px #0000001a;padding-bottom:5px;padding-left:3px;padding-right:3px}.badge-container.relative{position:relative;top:0;right:0}\n"]
		}]
	}],
	propDecorators: {
		number: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "number",
				required: true
			}]
		}],
		fontSize: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "fontSize",
				required: false
			}]
		}],
		style: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "style",
				required: false
			}]
		}],
		relative: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "relative",
				required: false
			}]
		}]
	}
});
var TypedMessageComponent = class TypedMessageComponent {
	constructor() {
		this.text = input.required(...ngDevMode ? [{ debugName: "text" }] : /* istanbul ignore next */ []);
		this.type = input.required(...ngDevMode ? [{ debugName: "type" }] : /* istanbul ignore next */ []);
		this.icon = computed(() => {
			switch (this.type()) {
				case "danger": return "error_outline";
				case "success": return "check_circle_outline";
				case "info": return "help_outline";
				case "warning": return "warning_amber";
				default: return "";
			}
		}, ...ngDevMode ? [{ debugName: "icon" }] : /* istanbul ignore next */ []);
		TaTranslationUI.getInstance();
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TypedMessageComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.1.0",
			version: "22.2.6",
			type: TypedMessageComponent,
			isStandalone: true,
			selector: "ta-typed-message",
			inputs: {
				text: {
					classPropertyName: "text",
					publicName: "text",
					isSignal: true,
					isRequired: true,
					transformFunction: null
				},
				type: {
					classPropertyName: "type",
					publicName: "type",
					isSignal: true,
					isRequired: true,
					transformFunction: null
				}
			},
			ngImport: i0,
			template: "<div class=\"alert alert-{{ this.type() }}\" role=\"alert\">\n  <ta-font-icon [type]=\"'md'\" [name]=\"this.icon()\"></ta-font-icon>\n  <span class=\"text\">{{ this.text() | translate }}</span>\n</div>\n",
			styles: [".alert{border-radius:8px;display:inline-flex;gap:var(--ta-space-xs);border:none;padding:var(--ta-space-xs)}.text{margin:auto}\n"],
			dependencies: [
				{
					kind: "component",
					type: FontIconComponent,
					selector: "ta-font-icon",
					inputs: ["name", "type"]
				},
				{
					kind: "ngmodule",
					type: TranslateModule
				},
				{
					kind: "pipe",
					type: i1$3.TranslatePipe,
					name: "translate"
				}
			]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: TypedMessageComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-typed-message",
			imports: [FontIconComponent, TranslateModule],
			template: "<div class=\"alert alert-{{ this.type() }}\" role=\"alert\">\n  <ta-font-icon [type]=\"'md'\" [name]=\"this.icon()\"></ta-font-icon>\n  <span class=\"text\">{{ this.text() | translate }}</span>\n</div>\n",
			styles: [".alert{border-radius:8px;display:inline-flex;gap:var(--ta-space-xs);border:none;padding:var(--ta-space-xs)}.text{margin:auto}\n"]
		}]
	}],
	ctorParameters: () => [],
	propDecorators: {
		text: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "text",
				required: true
			}]
		}],
		type: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "type",
				required: true
			}]
		}]
	}
});
var PictureInfoMessageComponent = class PictureInfoMessageComponent {
	isFontIcon(icon) {
		return isFontIcon(icon);
	}
	getFontIcon(icon) {
		return getFontIcon(icon);
	}
	isLocalIcon(icon) {
		return isLocalIcon(icon);
	}
	constructor() {
		this.icon = input(void 0, ...ngDevMode ? [{ debugName: "icon" }] : /* istanbul ignore next */ []);
		this.iconSize = input(void 0, ...ngDevMode ? [{ debugName: "iconSize" }] : /* istanbul ignore next */ []);
		this.text = input(void 0, ...ngDevMode ? [{ debugName: "text" }] : /* istanbul ignore next */ []);
		this.type = input("info", ...ngDevMode ? [{ debugName: "type" }] : /* istanbul ignore next */ []);
		this.displayedText = computed(() => this.text() ?? "", ...ngDevMode ? [{ debugName: "displayedText" }] : /* istanbul ignore next */ []);
		TaTranslationUI.getInstance();
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: PictureInfoMessageComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: PictureInfoMessageComponent,
			isStandalone: true,
			selector: "ta-picture-info-message",
			inputs: {
				icon: {
					classPropertyName: "icon",
					publicName: "icon",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				iconSize: {
					classPropertyName: "iconSize",
					publicName: "iconSize",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				text: {
					classPropertyName: "text",
					publicName: "text",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				type: {
					classPropertyName: "type",
					publicName: "type",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			ngImport: i0,
			template: "@if (this.icon(); as iconValue) {\n<div class=\"card\">\n  @if (this.isLocalIcon(iconValue)) {\n  <ta-local-icon\n    [type]=\"iconValue\"\n    [size]=\"this.iconSize() ?? 'md'\"\n  ></ta-local-icon>\n  } @else if (this.isFontIcon(iconValue)) {\n  <ta-font-icon\n    class=\"font-icon\"\n    [name]=\"this.getFontIcon(iconValue)\"\n    [type]=\"this.iconSize() ?? 'md'\"\n  ></ta-font-icon>\n  }\n\n  <div class=\"pt-space-xs\">{{ this.displayedText() | translate }}</div>\n</div>\n} @else {\n<ta-typed-message\n  [text]=\"this.displayedText()\"\n  [type]=\"this.type() ?? 'info'\"\n></ta-typed-message>\n}\n",
			styles: [".card{padding:var(--ta-space-sm);text-align:center}p{padding-top:var(--ta-space-sm)}ta-font-icon{color:var(--ta-brand-400)}\n"],
			dependencies: [
				{
					kind: "component",
					type: FontIconComponent,
					selector: "ta-font-icon",
					inputs: ["name", "type"]
				},
				{
					kind: "component",
					type: LocalIconComponent,
					selector: "ta-local-icon",
					inputs: [
						"type",
						"size",
						"rotation"
					]
				},
				{
					kind: "ngmodule",
					type: TranslateModule
				},
				{
					kind: "component",
					type: TypedMessageComponent,
					selector: "ta-typed-message",
					inputs: ["text", "type"]
				},
				{
					kind: "pipe",
					type: i1$3.TranslatePipe,
					name: "translate"
				}
			]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: PictureInfoMessageComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-picture-info-message",
			imports: [
				FontIconComponent,
				LocalIconComponent,
				TranslateModule,
				TypedMessageComponent
			],
			template: "@if (this.icon(); as iconValue) {\n<div class=\"card\">\n  @if (this.isLocalIcon(iconValue)) {\n  <ta-local-icon\n    [type]=\"iconValue\"\n    [size]=\"this.iconSize() ?? 'md'\"\n  ></ta-local-icon>\n  } @else if (this.isFontIcon(iconValue)) {\n  <ta-font-icon\n    class=\"font-icon\"\n    [name]=\"this.getFontIcon(iconValue)\"\n    [type]=\"this.iconSize() ?? 'md'\"\n  ></ta-font-icon>\n  }\n\n  <div class=\"pt-space-xs\">{{ this.displayedText() | translate }}</div>\n</div>\n} @else {\n<ta-typed-message\n  [text]=\"this.displayedText()\"\n  [type]=\"this.type() ?? 'info'\"\n></ta-typed-message>\n}\n",
			styles: [".card{padding:var(--ta-space-sm);text-align:center}p{padding-top:var(--ta-space-sm)}ta-font-icon{color:var(--ta-brand-400)}\n"]
		}]
	}],
	ctorParameters: () => [],
	propDecorators: {
		icon: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "icon",
				required: false
			}]
		}],
		iconSize: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "iconSize",
				required: false
			}]
		}],
		text: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "text",
				required: false
			}]
		}],
		type: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "type",
				required: false
			}]
		}]
	}
});
var ProgressBarComponent = class ProgressBarComponent {
	constructor() {
		this.current = input.required(...ngDevMode ? [{ debugName: "current" }] : /* istanbul ignore next */ []);
		this.max = input.required(...ngDevMode ? [{ debugName: "max" }] : /* istanbul ignore next */ []);
		this.size = input("sm", ...ngDevMode ? [{ debugName: "size" }] : /* istanbul ignore next */ []);
		this.tone = input("brand", ...ngDevMode ? [{ debugName: "tone" }] : /* istanbul ignore next */ []);
	}
	getClasses() {
		return [this.size(), this.tone()];
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: ProgressBarComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.1.0",
			version: "22.2.6",
			type: ProgressBarComponent,
			isStandalone: true,
			selector: "ta-progress-bar",
			inputs: {
				current: {
					classPropertyName: "current",
					publicName: "current",
					isSignal: true,
					isRequired: true,
					transformFunction: null
				},
				max: {
					classPropertyName: "max",
					publicName: "max",
					isSignal: true,
					isRequired: true,
					transformFunction: null
				},
				size: {
					classPropertyName: "size",
					publicName: "size",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				tone: {
					classPropertyName: "tone",
					publicName: "tone",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			ngImport: i0,
			template: "<progress\n  class=\"progress-bar\"\n  [ngClass]=\"this.getClasses()\"\n  max=\"{{ this.max() }}\"\n  value=\"{{ this.current() }}\"\n></progress>\n",
			styles: [".progress-bar{appearance:none;display:block;width:100%;height:2px;border:none}.progress-bar.md{height:7px;border-radius:var(--ta-radius-pill)}.progress-bar.lg{height:10px;border-radius:var(--ta-radius-pill)}progress.progress-bar::-webkit-progress-bar{background-color:var(--ta-neutral-300);border-radius:inherit}progress.progress-bar::-webkit-progress-value{background-color:var(--ta-surface-brand-primary);border-radius:inherit}progress.progress-bar::-moz-progress-bar{background-color:var(--ta-surface-brand-primary);border-radius:inherit}progress.progress-bar.accent::-webkit-progress-value{background-color:var(--ta-surface-accent)}progress.progress-bar.accent::-moz-progress-bar{background-color:var(--ta-surface-accent)}progress.progress-bar.highlight::-webkit-progress-value{background-color:var(--ta-surface-brand-secondary)}progress.progress-bar.highlight::-moz-progress-bar{background-color:var(--ta-surface-brand-secondary)}progress.progress-bar.success::-webkit-progress-value{background-color:var(--ta-surface-success)}progress.progress-bar.success::-moz-progress-bar{background-color:var(--ta-surface-success)}progress.progress-bar.warning::-webkit-progress-value{background-color:var(--ta-surface-warning)}progress.progress-bar.warning::-moz-progress-bar{background-color:var(--ta-surface-warning)}progress.progress-bar.alert::-webkit-progress-value{background-color:var(--ta-surface-alert)}progress.progress-bar.alert::-moz-progress-bar{background-color:var(--ta-surface-alert)}\n"],
			dependencies: [{
				kind: "directive",
				type: NgClass,
				selector: "[ngClass]",
				inputs: ["class", "ngClass"]
			}]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: ProgressBarComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-progress-bar",
			imports: [NgClass],
			template: "<progress\n  class=\"progress-bar\"\n  [ngClass]=\"this.getClasses()\"\n  max=\"{{ this.max() }}\"\n  value=\"{{ this.current() }}\"\n></progress>\n",
			styles: [".progress-bar{appearance:none;display:block;width:100%;height:2px;border:none}.progress-bar.md{height:7px;border-radius:var(--ta-radius-pill)}.progress-bar.lg{height:10px;border-radius:var(--ta-radius-pill)}progress.progress-bar::-webkit-progress-bar{background-color:var(--ta-neutral-300);border-radius:inherit}progress.progress-bar::-webkit-progress-value{background-color:var(--ta-surface-brand-primary);border-radius:inherit}progress.progress-bar::-moz-progress-bar{background-color:var(--ta-surface-brand-primary);border-radius:inherit}progress.progress-bar.accent::-webkit-progress-value{background-color:var(--ta-surface-accent)}progress.progress-bar.accent::-moz-progress-bar{background-color:var(--ta-surface-accent)}progress.progress-bar.highlight::-webkit-progress-value{background-color:var(--ta-surface-brand-secondary)}progress.progress-bar.highlight::-moz-progress-bar{background-color:var(--ta-surface-brand-secondary)}progress.progress-bar.success::-webkit-progress-value{background-color:var(--ta-surface-success)}progress.progress-bar.success::-moz-progress-bar{background-color:var(--ta-surface-success)}progress.progress-bar.warning::-webkit-progress-value{background-color:var(--ta-surface-warning)}progress.progress-bar.warning::-moz-progress-bar{background-color:var(--ta-surface-warning)}progress.progress-bar.alert::-webkit-progress-value{background-color:var(--ta-surface-alert)}progress.progress-bar.alert::-moz-progress-bar{background-color:var(--ta-surface-alert)}\n"]
		}]
	}],
	propDecorators: {
		current: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "current",
				required: true
			}]
		}],
		max: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "max",
				required: true
			}]
		}],
		size: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "size",
				required: false
			}]
		}],
		tone: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "tone",
				required: false
			}]
		}]
	}
});
var ProgressCircleComponent = class ProgressCircleComponent {
	constructor() {
		this.progress = input(50, ...ngDevMode ? [{ debugName: "progress" }] : /* istanbul ignore next */ []);
		this.upTitle = input(void 0, ...ngDevMode ? [{ debugName: "upTitle" }] : /* istanbul ignore next */ []);
		this.downTitle = input(void 0, ...ngDevMode ? [{ debugName: "downTitle" }] : /* istanbul ignore next */ []);
		this.size = input(null, ...ngDevMode ? [{ debugName: "size" }] : /* istanbul ignore next */ []);
		this.thickness = input(10, ...ngDevMode ? [{ debugName: "thickness" }] : /* istanbul ignore next */ []);
		this.hideValue = input(false, ...ngDevMode ? [{ debugName: "hideValue" }] : /* istanbul ignore next */ []);
		this.linecap = input("round", ...ngDevMode ? [{ debugName: "linecap" }] : /* istanbul ignore next */ []);
		this.tone = input("brand", ...ngDevMode ? [{ debugName: "tone" }] : /* istanbul ignore next */ []);
		this.track = input("default", ...ngDevMode ? [{ debugName: "track" }] : /* istanbul ignore next */ []);
		this.circumference = computed(() => 2 * Math.PI * this.radius(), ...ngDevMode ? [{ debugName: "circumference" }] : /* istanbul ignore next */ []);
		this.canDisplayText = computed(() => !this.hideValue() && !Number.isNaN(this.progress()), ...ngDevMode ? [{ debugName: "canDisplayText" }] : /* istanbul ignore next */ []);
		this.radius = computed(() => 50 - this.thickness() / 2, ...ngDevMode ? [{ debugName: "radius" }] : /* istanbul ignore next */ []);
		TaTranslationUI.getInstance();
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: ProgressCircleComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: ProgressCircleComponent,
			isStandalone: true,
			selector: "ta-progress-circle",
			inputs: {
				progress: {
					classPropertyName: "progress",
					publicName: "progress",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				upTitle: {
					classPropertyName: "upTitle",
					publicName: "upTitle",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				downTitle: {
					classPropertyName: "downTitle",
					publicName: "downTitle",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				size: {
					classPropertyName: "size",
					publicName: "size",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				thickness: {
					classPropertyName: "thickness",
					publicName: "thickness",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				hideValue: {
					classPropertyName: "hideValue",
					publicName: "hideValue",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				linecap: {
					classPropertyName: "linecap",
					publicName: "linecap",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				tone: {
					classPropertyName: "tone",
					publicName: "tone",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				track: {
					classPropertyName: "track",
					publicName: "track",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			host: { properties: { "class.invert": "this.track() === 'invert'" } },
			ngImport: i0,
			template: "<div\n  class=\"circle-progress-bar\"\n  [class.accent]=\"this.tone() === 'accent'\"\n  [class.highlight]=\"this.tone() === 'highlight'\"\n  [class.success]=\"this.tone() === 'success'\"\n>\n  @if (this.upTitle()) {\n    <div class=\"title\">\n      {{ this.upTitle() ?? '' | translate }}\n    </div>\n  }\n\n  <div class=\"circle-progress-bar-frame\" [style.width.px]=\"this.size()\" [style.height.px]=\"this.size()\">\n    <svg viewBox=\"0 0 100 100\">\n      <circle\n        class=\"circle-progress-bar-bg\"\n        cx=\"50\"\n        cy=\"50\"\n        [attr.r]=\"this.radius()\"\n        [attr.stroke-width]=\"this.thickness()\"\n      ></circle>\n\n      <circle\n        class=\"circle-progress-bar-progress\"\n        cx=\"50\"\n        cy=\"50\"\n        [attr.r]=\"this.radius()\"\n        [attr.stroke-width]=\"this.thickness()\"\n        [attr.stroke-linecap]=\"this.linecap()\"\n        [attr.stroke-dasharray]=\"this.circumference()\"\n        [attr.stroke-dashoffset]=\"this.circumference() * (1 - this.progress() / 100)\"\n      ></circle>\n\n      @if (this.canDisplayText()) {\n        <text class=\"circle-progress-bar-text\" x=\"50\" y=\"50\" dominant-baseline=\"middle\" text-anchor=\"middle\">\n          {{ this.progress() | number: '1.0-0' }}%\n        </text>\n      }\n    </svg>\n\n    <div class=\"circle-progress-bar-content\">\n      <ng-content></ng-content>\n    </div>\n  </div>\n\n  @if (this.downTitle()) {\n    <div class=\"title\">\n      {{ this.downTitle() ?? '' | translate }}\n    </div>\n  }\n</div>\n",
			styles: [".circle-progress-bar-frame{position:relative;display:block}.circle-progress-bar-frame svg{display:block;width:100%;height:100%}.circle-progress-bar-content{display:flex;flex-direction:column;position:absolute;inset:0;align-items:center;justify-content:center;text-align:center;pointer-events:none}.circle-progress-bar .circle-progress-bar-bg{fill:none;stroke:var(--ta-neutral-300)}.circle-progress-bar .circle-progress-bar-progress{fill:none;stroke:var(--ta-surface-brand-primary);transform:rotate(-90deg);transform-origin:50% 50%;transition:stroke-dashoffset .5s ease-out}.circle-progress-bar.accent .circle-progress-bar-progress{stroke:var(--ta-surface-accent)}.circle-progress-bar.highlight .circle-progress-bar-progress{stroke:var(--ta-surface-brand-secondary)}.circle-progress-bar.success .circle-progress-bar-progress{stroke:var(--ta-surface-success)}:host(.invert) .circle-progress-bar .circle-progress-bar-bg{stroke:var(--ta-surface-veil-md)}.circle-progress-bar .circle-progress-bar-text{font-size:var(--ta-font-h2-default-size);font-weight:var(--ta-font-h2-default-weight)}.title{font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-bold-weight);text-align:center;padding:5px}\n"],
			dependencies: [
				{
					kind: "ngmodule",
					type: TranslateModule
				},
				{
					kind: "pipe",
					type: i1$3.TranslatePipe,
					name: "translate"
				},
				{
					kind: "pipe",
					type: DecimalPipe,
					name: "number"
				}
			]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: ProgressCircleComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-progress-circle",
			imports: [TranslateModule, DecimalPipe],
			host: { "[class.invert]": "this.track() === 'invert'" },
			template: "<div\n  class=\"circle-progress-bar\"\n  [class.accent]=\"this.tone() === 'accent'\"\n  [class.highlight]=\"this.tone() === 'highlight'\"\n  [class.success]=\"this.tone() === 'success'\"\n>\n  @if (this.upTitle()) {\n    <div class=\"title\">\n      {{ this.upTitle() ?? '' | translate }}\n    </div>\n  }\n\n  <div class=\"circle-progress-bar-frame\" [style.width.px]=\"this.size()\" [style.height.px]=\"this.size()\">\n    <svg viewBox=\"0 0 100 100\">\n      <circle\n        class=\"circle-progress-bar-bg\"\n        cx=\"50\"\n        cy=\"50\"\n        [attr.r]=\"this.radius()\"\n        [attr.stroke-width]=\"this.thickness()\"\n      ></circle>\n\n      <circle\n        class=\"circle-progress-bar-progress\"\n        cx=\"50\"\n        cy=\"50\"\n        [attr.r]=\"this.radius()\"\n        [attr.stroke-width]=\"this.thickness()\"\n        [attr.stroke-linecap]=\"this.linecap()\"\n        [attr.stroke-dasharray]=\"this.circumference()\"\n        [attr.stroke-dashoffset]=\"this.circumference() * (1 - this.progress() / 100)\"\n      ></circle>\n\n      @if (this.canDisplayText()) {\n        <text class=\"circle-progress-bar-text\" x=\"50\" y=\"50\" dominant-baseline=\"middle\" text-anchor=\"middle\">\n          {{ this.progress() | number: '1.0-0' }}%\n        </text>\n      }\n    </svg>\n\n    <div class=\"circle-progress-bar-content\">\n      <ng-content></ng-content>\n    </div>\n  </div>\n\n  @if (this.downTitle()) {\n    <div class=\"title\">\n      {{ this.downTitle() ?? '' | translate }}\n    </div>\n  }\n</div>\n",
			styles: [".circle-progress-bar-frame{position:relative;display:block}.circle-progress-bar-frame svg{display:block;width:100%;height:100%}.circle-progress-bar-content{display:flex;flex-direction:column;position:absolute;inset:0;align-items:center;justify-content:center;text-align:center;pointer-events:none}.circle-progress-bar .circle-progress-bar-bg{fill:none;stroke:var(--ta-neutral-300)}.circle-progress-bar .circle-progress-bar-progress{fill:none;stroke:var(--ta-surface-brand-primary);transform:rotate(-90deg);transform-origin:50% 50%;transition:stroke-dashoffset .5s ease-out}.circle-progress-bar.accent .circle-progress-bar-progress{stroke:var(--ta-surface-accent)}.circle-progress-bar.highlight .circle-progress-bar-progress{stroke:var(--ta-surface-brand-secondary)}.circle-progress-bar.success .circle-progress-bar-progress{stroke:var(--ta-surface-success)}:host(.invert) .circle-progress-bar .circle-progress-bar-bg{stroke:var(--ta-surface-veil-md)}.circle-progress-bar .circle-progress-bar-text{font-size:var(--ta-font-h2-default-size);font-weight:var(--ta-font-h2-default-weight)}.title{font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-bold-weight);text-align:center;padding:5px}\n"]
		}]
	}],
	ctorParameters: () => [],
	propDecorators: {
		progress: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "progress",
				required: false
			}]
		}],
		upTitle: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "upTitle",
				required: false
			}]
		}],
		downTitle: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "downTitle",
				required: false
			}]
		}],
		size: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "size",
				required: false
			}]
		}],
		thickness: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "thickness",
				required: false
			}]
		}],
		hideValue: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "hideValue",
				required: false
			}]
		}],
		linecap: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "linecap",
				required: false
			}]
		}],
		tone: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "tone",
				required: false
			}]
		}],
		track: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "track",
				required: false
			}]
		}]
	}
});
var ProgressBarDataComponent = class ProgressBarDataComponent {
	constructor() {
		this.current = input(void 0, ...ngDevMode ? [{ debugName: "current" }] : /* istanbul ignore next */ []);
		this.max = input(void 0, ...ngDevMode ? [{ debugName: "max" }] : /* istanbul ignore next */ []);
		this.title = input.required(...ngDevMode ? [{ debugName: "title" }] : /* istanbul ignore next */ []);
		this.titleIcon = input(void 0, ...ngDevMode ? [{ debugName: "titleIcon" }] : /* istanbul ignore next */ []);
		this.description = input(void 0, ...ngDevMode ? [{ debugName: "description" }] : /* istanbul ignore next */ []);
		this.rightText = input(void 0, ...ngDevMode ? [{ debugName: "rightText" }] : /* istanbul ignore next */ []);
		this.progressValue = computed(() => {
			const currentVal = this.current();
			const maxVal = this.max();
			if ((currentVal || currentVal === 0) && (maxVal || maxVal === 0)) return `${currentVal}/${maxVal}`;
			return (currentVal ?? maxVal)?.toString() ?? "";
		}, ...ngDevMode ? [{ debugName: "progressValue" }] : /* istanbul ignore next */ []);
		TaTranslationUI.getInstance();
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: ProgressBarDataComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: ProgressBarDataComponent,
			isStandalone: true,
			selector: "ta-progress-bar-data",
			inputs: {
				current: {
					classPropertyName: "current",
					publicName: "current",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				max: {
					classPropertyName: "max",
					publicName: "max",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				title: {
					classPropertyName: "title",
					publicName: "title",
					isSignal: true,
					isRequired: true,
					transformFunction: null
				},
				titleIcon: {
					classPropertyName: "titleIcon",
					publicName: "titleIcon",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				description: {
					classPropertyName: "description",
					publicName: "description",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				rightText: {
					classPropertyName: "rightText",
					publicName: "rightText",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			ngImport: i0,
			template: "<div class=\"progress-container\">\n  <div class=\"title\">\n    <ta-title [level]=\"3\">{{ this.title() | translate }}</ta-title>\n    @if (this.titleIcon()) {\n    <ta-material-icon [type]=\"'sm'\">{{ this.titleIcon() }}</ta-material-icon>\n    }\n  </div>\n\n  <div class=\"right-side\">\n    <span class=\"progress-value\">{{ this.progressValue() }}</span>\n    @if (this.description()) {\n    <span class=\"description color-grey-600\">{{\n      this.description() ?? '' | translate\n    }}</span>\n    } @if (this.rightText()?.text) {\n    <span class=\"description\" [ngClass]=\"this.rightText()?.colorClass ?? ''\">{{\n      this.rightText()?.text ?? \"\" | translate\n    }}</span>\n    }\n  </div>\n</div>\n\n<ta-progress-bar\n  [current]=\"this.current() ?? 0\"\n  [max]=\"this.max() ?? 0\"\n></ta-progress-bar>\n",
			styles: [".progress-container{display:flex;flex-direction:row;justify-content:space-between}.progress-container .title{display:flex;flex-wrap:wrap;justify-content:flex-start;gap:var(--ta-space-xs);color:var(--ta-neutral-900)}.progress-container .right-side{display:flex;gap:var(--ta-space-xs)}.progress-container .right-side .progress-value{font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-bold-weight);line-height:calc(var(--ta-font-sm-default-size) * 2);letter-spacing:.05em;text-align:left;color:var(--ta-neutral-900);text-transform:uppercase}.progress-container .right-side .description{font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-bold-weight);line-height:calc(var(--ta-font-sm-default-size) * 2);letter-spacing:.05em;text-align:left;text-transform:uppercase}\n"],
			dependencies: [
				{
					kind: "directive",
					type: NgClass,
					selector: "[ngClass]",
					inputs: ["class", "ngClass"]
				},
				{
					kind: "component",
					type: MaterialIconComponent,
					selector: "ta-material-icon",
					inputs: [
						"outline",
						"sharp",
						"round",
						"dualTone",
						"type"
					]
				},
				{
					kind: "ngmodule",
					type: TranslateModule
				},
				{
					kind: "component",
					type: TitleComponent,
					selector: "ta-title",
					inputs: [
						"level",
						"isTheme",
						"isBold",
						"icon"
					]
				},
				{
					kind: "component",
					type: ProgressBarComponent,
					selector: "ta-progress-bar",
					inputs: [
						"current",
						"max",
						"size",
						"tone"
					]
				},
				{
					kind: "pipe",
					type: i1$3.TranslatePipe,
					name: "translate"
				}
			]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: ProgressBarDataComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-progress-bar-data",
			imports: [
				NgClass,
				MaterialIconComponent,
				TranslateModule,
				TitleComponent,
				ProgressBarComponent
			],
			template: "<div class=\"progress-container\">\n  <div class=\"title\">\n    <ta-title [level]=\"3\">{{ this.title() | translate }}</ta-title>\n    @if (this.titleIcon()) {\n    <ta-material-icon [type]=\"'sm'\">{{ this.titleIcon() }}</ta-material-icon>\n    }\n  </div>\n\n  <div class=\"right-side\">\n    <span class=\"progress-value\">{{ this.progressValue() }}</span>\n    @if (this.description()) {\n    <span class=\"description color-grey-600\">{{\n      this.description() ?? '' | translate\n    }}</span>\n    } @if (this.rightText()?.text) {\n    <span class=\"description\" [ngClass]=\"this.rightText()?.colorClass ?? ''\">{{\n      this.rightText()?.text ?? \"\" | translate\n    }}</span>\n    }\n  </div>\n</div>\n\n<ta-progress-bar\n  [current]=\"this.current() ?? 0\"\n  [max]=\"this.max() ?? 0\"\n></ta-progress-bar>\n",
			styles: [".progress-container{display:flex;flex-direction:row;justify-content:space-between}.progress-container .title{display:flex;flex-wrap:wrap;justify-content:flex-start;gap:var(--ta-space-xs);color:var(--ta-neutral-900)}.progress-container .right-side{display:flex;gap:var(--ta-space-xs)}.progress-container .right-side .progress-value{font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-bold-weight);line-height:calc(var(--ta-font-sm-default-size) * 2);letter-spacing:.05em;text-align:left;color:var(--ta-neutral-900);text-transform:uppercase}.progress-container .right-side .description{font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-bold-weight);line-height:calc(var(--ta-font-sm-default-size) * 2);letter-spacing:.05em;text-align:left;text-transform:uppercase}\n"]
		}]
	}],
	ctorParameters: () => [],
	propDecorators: {
		current: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "current",
				required: false
			}]
		}],
		max: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "max",
				required: false
			}]
		}],
		title: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "title",
				required: true
			}]
		}],
		titleIcon: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "titleIcon",
				required: false
			}]
		}],
		description: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "description",
				required: false
			}]
		}],
		rightText: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "rightText",
				required: false
			}]
		}]
	}
});
const NEVER_ASK_KEY = "askForPwaAbility";
const SNOOZED_UNTIL_KEY = "askForPwaAbilityAfter";
const SNOOZE_MS = 2592e6;
var PwaComponent = class PwaComponent extends TaBaseComponent {
	constructor() {
		super();
		this.askClose = output();
		this.isShowed = signal(false, ...ngDevMode ? [{ debugName: "isShowed" }] : /* istanbul ignore next */ []);
		this._pwa = inject(TaPwaService);
		TaTranslationUI.getInstance();
		this._registerSubscription(this._pwa.isPWaCapability$.subscribe((capability) => this.isShowed.set(capability && this._canAsk())));
	}
	onNoClick() {
		LocalStorage.set(SNOOZED_UNTIL_KEY, String(Date.now() + SNOOZE_MS));
		this.isShowed.set(false);
	}
	onYesClick() {
		this._pwa.launchInstall();
		this.isShowed.set(false);
	}
	dontAsk() {
		LocalStorage.set(NEVER_ASK_KEY, "false");
		this.isShowed.set(false);
	}
	_canAsk() {
		if (LocalStorage.get(NEVER_ASK_KEY)) return false;
		const snoozedUntil = Number(LocalStorage.get(SNOOZED_UNTIL_KEY));
		return !(Number.isFinite(snoozedUntil) && snoozedUntil > Date.now());
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: PwaComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: PwaComponent,
			isStandalone: true,
			selector: "ta-pwa",
			outputs: { askClose: "askClose" },
			usesInheritance: true,
			ngImport: i0,
			template: "@if (this.isShowed()) {\n  <div class=\"pwa-layout\">\n    <ta-toast>\n      <div class=\"pwa-container invert\">\n        <div class=\"pwa-header\">\n          <div class=\"pwa-mark\">\n            <ta-logo></ta-logo>\n          </div>\n          <div class=\"pwa-text\">\n            <ta-title [level]=\"4\">{{ 'ui.pwa.title' | translate }}</ta-title>\n            <div class=\"pwa-description\">{{ 'ui.pwa.description' | translate }}</div>\n            <ta-link size=\"sm\" (action)=\"this.dontAsk()\">\n              {{ 'ui.pwa.no-more' | translate }}\n            </ta-link>\n          </div>\n        </div>\n        <div class=\"pwa-actions\">\n          <ta-button type=\"tertiary\" (action)=\"this.onNoClick()\">\n            {{ 'ui.pwa.cancel' | translate }}\n          </ta-button>\n          <ta-button type=\"secondary\" icon=\"download\" (action)=\"this.onYesClick()\">\n            {{ 'ui.pwa.install' | translate }}\n          </ta-button>\n        </div>\n      </div>\n    </ta-toast>\n  </div>\n}\n",
			styles: [".pwa-layout{position:fixed;z-index:5000;right:var(--ta-space-md);left:var(--ta-space-md);bottom:calc(var(--ta-space-md) + env(safe-area-inset-bottom))}@media screen and (min-width:768px){.pwa-layout{left:auto;right:var(--ta-space-lg);bottom:calc(var(--ta-space-lg) + env(safe-area-inset-bottom));width:720px;max-width:calc(100% - 2 * var(--ta-space-lg))}}.pwa-container{display:flex;flex-direction:column;gap:var(--ta-space-md)}@media screen and (min-width:768px){.pwa-container{flex-direction:row;display:flex;align-items:center;gap:var(--ta-space-lg)}}.pwa-header{flex-direction:row;align-items:center;display:flex;flex:1 1 auto;gap:var(--ta-space-md);min-width:0}.pwa-mark{flex-wrap:nowrap;align-items:center;display:flex;justify-content:center;margin:auto;flex-shrink:0;width:var(--ta-space-xxl);height:var(--ta-space-xxl);padding:var(--ta-space-sm);box-sizing:border-box;border-radius:var(--ta-radius-rounded);background:var(--ta-neutral-white)}.pwa-text{display:flex;flex-direction:column;gap:var(--ta-space-xs);min-width:0}.pwa-description{font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight)}.pwa-actions{display:flex;flex-direction:row;gap:var(--ta-space-sm);flex-shrink:0}.pwa-actions ta-button{flex:1 1 0}@media screen and (min-width:768px){.pwa-actions ta-button{flex:0 0 auto}}\n"],
			dependencies: [
				{
					kind: "ngmodule",
					type: TranslateModule
				},
				{
					kind: "component",
					type: LinkComponent,
					selector: "ta-link",
					inputs: [
						"state",
						"underline",
						"bold",
						"size",
						"icon"
					],
					outputs: ["action"]
				},
				{
					kind: "component",
					type: TitleComponent,
					selector: "ta-title",
					inputs: [
						"level",
						"isTheme",
						"isBold",
						"icon"
					]
				},
				{
					kind: "component",
					type: ButtonComponent,
					selector: "ta-button",
					inputs: [
						"state",
						"type",
						"size",
						"icon",
						"options",
						"stopPropagationActivation"
					],
					outputs: ["action"]
				},
				{
					kind: "component",
					type: LogoComponent,
					selector: "ta-logo",
					inputs: [
						"color",
						"type",
						"widthPercentage"
					]
				},
				{
					kind: "component",
					type: ToastComponent,
					selector: "ta-toast",
					inputs: ["code"]
				},
				{
					kind: "pipe",
					type: i1$3.TranslatePipe,
					name: "translate"
				}
			]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: PwaComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-pwa",
			imports: [
				TranslateModule,
				LinkComponent,
				TitleComponent,
				ButtonComponent,
				LogoComponent,
				ToastComponent
			],
			template: "@if (this.isShowed()) {\n  <div class=\"pwa-layout\">\n    <ta-toast>\n      <div class=\"pwa-container invert\">\n        <div class=\"pwa-header\">\n          <div class=\"pwa-mark\">\n            <ta-logo></ta-logo>\n          </div>\n          <div class=\"pwa-text\">\n            <ta-title [level]=\"4\">{{ 'ui.pwa.title' | translate }}</ta-title>\n            <div class=\"pwa-description\">{{ 'ui.pwa.description' | translate }}</div>\n            <ta-link size=\"sm\" (action)=\"this.dontAsk()\">\n              {{ 'ui.pwa.no-more' | translate }}\n            </ta-link>\n          </div>\n        </div>\n        <div class=\"pwa-actions\">\n          <ta-button type=\"tertiary\" (action)=\"this.onNoClick()\">\n            {{ 'ui.pwa.cancel' | translate }}\n          </ta-button>\n          <ta-button type=\"secondary\" icon=\"download\" (action)=\"this.onYesClick()\">\n            {{ 'ui.pwa.install' | translate }}\n          </ta-button>\n        </div>\n      </div>\n    </ta-toast>\n  </div>\n}\n",
			styles: [".pwa-layout{position:fixed;z-index:5000;right:var(--ta-space-md);left:var(--ta-space-md);bottom:calc(var(--ta-space-md) + env(safe-area-inset-bottom))}@media screen and (min-width:768px){.pwa-layout{left:auto;right:var(--ta-space-lg);bottom:calc(var(--ta-space-lg) + env(safe-area-inset-bottom));width:720px;max-width:calc(100% - 2 * var(--ta-space-lg))}}.pwa-container{display:flex;flex-direction:column;gap:var(--ta-space-md)}@media screen and (min-width:768px){.pwa-container{flex-direction:row;display:flex;align-items:center;gap:var(--ta-space-lg)}}.pwa-header{flex-direction:row;align-items:center;display:flex;flex:1 1 auto;gap:var(--ta-space-md);min-width:0}.pwa-mark{flex-wrap:nowrap;align-items:center;display:flex;justify-content:center;margin:auto;flex-shrink:0;width:var(--ta-space-xxl);height:var(--ta-space-xxl);padding:var(--ta-space-sm);box-sizing:border-box;border-radius:var(--ta-radius-rounded);background:var(--ta-neutral-white)}.pwa-text{display:flex;flex-direction:column;gap:var(--ta-space-xs);min-width:0}.pwa-description{font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight)}.pwa-actions{display:flex;flex-direction:row;gap:var(--ta-space-sm);flex-shrink:0}.pwa-actions ta-button{flex:1 1 0}@media screen and (min-width:768px){.pwa-actions ta-button{flex:0 0 auto}}\n"]
		}]
	}],
	ctorParameters: () => [],
	propDecorators: { askClose: [{
		type: i0.Output,
		args: ["askClose"]
	}] }
});
var TextComponent = class TextComponent {
	constructor() {
		this.size = input("md", ...ngDevMode ? [{ debugName: "size" }] : /* istanbul ignore next */ []);
		this.isBold = input(false, ...ngDevMode ? [{ debugName: "isBold" }] : /* istanbul ignore next */ []);
		this.color = input("default", ...ngDevMode ? [{ debugName: "color" }] : /* istanbul ignore next */ []);
	}
	getColorClass() {
		return `text-color-text-${this.color()}`;
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TextComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.1.0",
			version: "22.2.6",
			type: TextComponent,
			isStandalone: true,
			selector: "ta-text",
			inputs: {
				size: {
					classPropertyName: "size",
					publicName: "size",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				isBold: {
					classPropertyName: "isBold",
					publicName: "isBold",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				color: {
					classPropertyName: "color",
					publicName: "color",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			ngImport: i0,
			template: "<div class=\"text\" [class.bold]=\"this.isBold()\" [ngClass]=\"this.size() + ' ' + this.getColorClass()\">\n  <ng-content></ng-content>\n</div>\n",
			styles: [".text{font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-default-weight)}.sm{font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight)}.xs{font-size:var(--ta-font-body-xs-default-size);font-weight:var(--ta-font-body-xs-default-weight)}.lg{font-size:var(--ta-font-key-lg-default-size);font-weight:var(--ta-font-key-lg-default-weight)}.bold{font-weight:var(--ta-font-body-md-bold-weight)}\n"],
			dependencies: [{
				kind: "directive",
				type: NgClass,
				selector: "[ngClass]",
				inputs: ["class", "ngClass"]
			}]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: TextComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-text",
			imports: [NgClass],
			template: "<div class=\"text\" [class.bold]=\"this.isBold()\" [ngClass]=\"this.size() + ' ' + this.getColorClass()\">\n  <ng-content></ng-content>\n</div>\n",
			styles: [".text{font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-default-weight)}.sm{font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight)}.xs{font-size:var(--ta-font-body-xs-default-size);font-weight:var(--ta-font-body-xs-default-weight)}.lg{font-size:var(--ta-font-key-lg-default-size);font-weight:var(--ta-font-key-lg-default-weight)}.bold{font-weight:var(--ta-font-body-md-bold-weight)}\n"]
		}]
	}],
	propDecorators: {
		size: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "size",
				required: false
			}]
		}],
		isBold: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "isBold",
				required: false
			}]
		}],
		color: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "color",
				required: false
			}]
		}]
	}
});
var RatingComponent = class RatingComponent {
	constructor() {
		this.value = input(0, ...ngDevMode ? [{ debugName: "value" }] : /* istanbul ignore next */ []);
		this.variant = input("stars", ...ngDevMode ? [{ debugName: "variant" }] : /* istanbul ignore next */ []);
		this.showValue = input(true, ...ngDevMode ? [{ debugName: "showValue" }] : /* istanbul ignore next */ []);
		this.max = input(5, ...ngDevMode ? [{ debugName: "max" }] : /* istanbul ignore next */ []);
		this.size = input(24, ...ngDevMode ? [{ debugName: "size" }] : /* istanbul ignore next */ []);
		this.color = input(null, ...ngDevMode ? [{ debugName: "color" }] : /* istanbul ignore next */ []);
		this.emptyColor = input(null, ...ngDevMode ? [{ debugName: "emptyColor" }] : /* istanbul ignore next */ []);
		this.readonly = input(false, ...ngDevMode ? [{ debugName: "readonly" }] : /* istanbul ignore next */ []);
		this.showHover = input(true, ...ngDevMode ? [{ debugName: "showHover" }] : /* istanbul ignore next */ []);
		this.containerClass = input("flex-row", ...ngDevMode ? [{ debugName: "containerClass" }] : /* istanbul ignore next */ []);
		this.ratingChange = output();
		this.hoverChange = output();
		this.hoveredRating = signal(null, ...ngDevMode ? [{ debugName: "hoveredRating" }] : /* istanbul ignore next */ []);
		this.stars = computed(() => Array.from({ length: this.max() }, (_, i) => i + 1), ...ngDevMode ? [{ debugName: "stars" }] : /* istanbul ignore next */ []);
		TaTranslationUI.getInstance();
	}
	getStarFillPercentage(star) {
		const effectiveValue = this.hoveredRating() ?? this.value();
		if (effectiveValue >= star) return 100;
		else if (effectiveValue > star - 1) return (effectiveValue - (star - 1)) * 100;
		return 0;
	}
	onStarClick(star) {
		if (!this.readonly()) this.ratingChange.emit(star);
	}
	onStarHover(star) {
		if (!this.readonly() && this.showHover()) {
			this.hoveredRating.set(star);
			this.hoverChange.emit(star);
		}
	}
	onMouseLeave() {
		this.hoveredRating.set(null);
		if (!this.readonly() && this.showHover()) this.hoverChange.emit(this.value());
	}
	getCursorStyle() {
		return this.readonly() ? "default" : "pointer";
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: RatingComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: RatingComponent,
			isStandalone: true,
			selector: "ta-rating",
			inputs: {
				value: {
					classPropertyName: "value",
					publicName: "value",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				variant: {
					classPropertyName: "variant",
					publicName: "variant",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				showValue: {
					classPropertyName: "showValue",
					publicName: "showValue",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				max: {
					classPropertyName: "max",
					publicName: "max",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				size: {
					classPropertyName: "size",
					publicName: "size",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				color: {
					classPropertyName: "color",
					publicName: "color",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				emptyColor: {
					classPropertyName: "emptyColor",
					publicName: "emptyColor",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				readonly: {
					classPropertyName: "readonly",
					publicName: "readonly",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				showHover: {
					classPropertyName: "showHover",
					publicName: "showHover",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				containerClass: {
					classPropertyName: "containerClass",
					publicName: "containerClass",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			outputs: {
				ratingChange: "ratingChange",
				hoverChange: "hoverChange"
			},
			ngImport: i0,
			template: "@if (this.variant() === 'compact') {\n  <span class=\"ta-rating-compact\">\n    <svg\n      class=\"ta-rating-compact-star\"\n      viewBox=\"0 0 24 24\"\n      [attr.width]=\"this.size()\"\n      [attr.height]=\"this.size()\"\n      xmlns=\"http://www.w3.org/2000/svg\"\n    >\n      <path\n        [attr.fill]=\"this.color()\"\n        d=\"M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z\"\n      />\n    </svg>\n    <span class=\"ta-rating-compact-value\">\n      @if (this.value()) {\n        {{ this.value() | number: '1.1-1' }}\n      } @else {\n        &mdash;\n      }\n    </span>\n  </span>\n} @else if (this.value() || !this.readonly()) {\n  <div class=\"align-center g-space-sm\" [class]=\"this.containerClass()\">\n    <div class=\"ta-rating-container\" (mouseleave)=\"this.onMouseLeave()\" [ngStyle]=\"{ cursor: this.getCursorStyle() }\">\n      @for (star of this.stars(); track star) {\n        <div\n          class=\"ta-rating-star\"\n          [ngClass]=\"{ 'ta-rating-star--readonly': this.readonly() }\"\n          [ngStyle]=\"{ width: this.size() + 'px', height: this.size() + 'px' }\"\n          (click)=\"this.onStarClick(star)\"\n          (mouseenter)=\"this.onStarHover(star)\"\n        >\n          <!-- Background star (empty) -->\n          <svg\n            class=\"ta-rating-star-bg\"\n            viewBox=\"0 0 24 24\"\n            [attr.width]=\"this.size()\"\n            [attr.height]=\"this.size()\"\n            xmlns=\"http://www.w3.org/2000/svg\"\n          >\n            <path\n              [attr.fill]=\"this.emptyColor()\"\n              d=\"M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z\"\n            />\n          </svg>\n\n          <!-- Foreground star (filled) with clip-path for partial fill -->\n          <svg\n            class=\"ta-rating-star-fg\"\n            viewBox=\"0 0 24 24\"\n            [attr.width]=\"this.size()\"\n            [attr.height]=\"this.size()\"\n            [ngStyle]=\"{\n              'clip-path': 'inset(0 ' + (100 - this.getStarFillPercentage(star)) + '% 0 0)',\n            }\"\n            xmlns=\"http://www.w3.org/2000/svg\"\n          >\n            <path\n              [attr.fill]=\"this.color()\"\n              d=\"M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z\"\n            />\n          </svg>\n        </div>\n      }\n    </div>\n    @if (this.showValue()) {\n      <ta-text>{{ this.value() | number: '1.0-1' }} / {{ this.max() }}</ta-text>\n    }\n  </div>\n} @else {\n  <ta-text class=\"no-rating\">{{ 'ui.rating.no-evaluation' | translate }}</ta-text>\n}\n",
			styles: [".ta-rating-container{display:inline-flex;align-items:center;gap:4px;-webkit-user-select:none;user-select:none}.ta-rating-star{position:relative;display:inline-block;transition:transform .2s ease}.ta-rating-star:not(.ta-rating-star--readonly):hover{transform:scale(1.1)}.ta-rating-star:not(.ta-rating-star--readonly):active{transform:scale(.95)}.ta-rating-star-bg,.ta-rating-star-fg{position:absolute;top:0;left:0;pointer-events:none}.ta-rating-star-fg{transition:clip-path .2s ease}.ta-rating-star-fg path:not([fill]){fill:var(--ta-components-control-rating-color)}.ta-rating-star-bg path:not([fill]){fill:var(--ta-components-control-rating-empty)}.ta-rating-compact{display:inline-flex;align-items:center;gap:var(--ta-space-xs)}.ta-rating-compact-star path:not([fill]){fill:var(--ta-components-control-rating-color)}.ta-rating-compact-value{font-family:var(--ta-font-display-family);font-weight:var(--ta-font-body-sm-bold-weight);color:var(--ta-text-primary)}.no-rating{font-style:italic;opacity:.7}\n"],
			dependencies: [
				{
					kind: "directive",
					type: NgClass,
					selector: "[ngClass]",
					inputs: ["class", "ngClass"]
				},
				{
					kind: "directive",
					type: NgStyle,
					selector: "[ngStyle]",
					inputs: ["ngStyle"]
				},
				{
					kind: "component",
					type: TextComponent,
					selector: "ta-text",
					inputs: [
						"size",
						"isBold",
						"color"
					]
				},
				{
					kind: "ngmodule",
					type: TranslateModule
				},
				{
					kind: "pipe",
					type: DecimalPipe,
					name: "number"
				},
				{
					kind: "pipe",
					type: i1$3.TranslatePipe,
					name: "translate"
				}
			]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: RatingComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-rating",
			imports: [
				DecimalPipe,
				NgClass,
				NgStyle,
				TextComponent,
				TranslateModule
			],
			template: "@if (this.variant() === 'compact') {\n  <span class=\"ta-rating-compact\">\n    <svg\n      class=\"ta-rating-compact-star\"\n      viewBox=\"0 0 24 24\"\n      [attr.width]=\"this.size()\"\n      [attr.height]=\"this.size()\"\n      xmlns=\"http://www.w3.org/2000/svg\"\n    >\n      <path\n        [attr.fill]=\"this.color()\"\n        d=\"M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z\"\n      />\n    </svg>\n    <span class=\"ta-rating-compact-value\">\n      @if (this.value()) {\n        {{ this.value() | number: '1.1-1' }}\n      } @else {\n        &mdash;\n      }\n    </span>\n  </span>\n} @else if (this.value() || !this.readonly()) {\n  <div class=\"align-center g-space-sm\" [class]=\"this.containerClass()\">\n    <div class=\"ta-rating-container\" (mouseleave)=\"this.onMouseLeave()\" [ngStyle]=\"{ cursor: this.getCursorStyle() }\">\n      @for (star of this.stars(); track star) {\n        <div\n          class=\"ta-rating-star\"\n          [ngClass]=\"{ 'ta-rating-star--readonly': this.readonly() }\"\n          [ngStyle]=\"{ width: this.size() + 'px', height: this.size() + 'px' }\"\n          (click)=\"this.onStarClick(star)\"\n          (mouseenter)=\"this.onStarHover(star)\"\n        >\n          <!-- Background star (empty) -->\n          <svg\n            class=\"ta-rating-star-bg\"\n            viewBox=\"0 0 24 24\"\n            [attr.width]=\"this.size()\"\n            [attr.height]=\"this.size()\"\n            xmlns=\"http://www.w3.org/2000/svg\"\n          >\n            <path\n              [attr.fill]=\"this.emptyColor()\"\n              d=\"M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z\"\n            />\n          </svg>\n\n          <!-- Foreground star (filled) with clip-path for partial fill -->\n          <svg\n            class=\"ta-rating-star-fg\"\n            viewBox=\"0 0 24 24\"\n            [attr.width]=\"this.size()\"\n            [attr.height]=\"this.size()\"\n            [ngStyle]=\"{\n              'clip-path': 'inset(0 ' + (100 - this.getStarFillPercentage(star)) + '% 0 0)',\n            }\"\n            xmlns=\"http://www.w3.org/2000/svg\"\n          >\n            <path\n              [attr.fill]=\"this.color()\"\n              d=\"M12 2L15.09 8.26L22 9.27L17 14.14L18.18 21.02L12 17.77L5.82 21.02L7 14.14L2 9.27L8.91 8.26L12 2Z\"\n            />\n          </svg>\n        </div>\n      }\n    </div>\n    @if (this.showValue()) {\n      <ta-text>{{ this.value() | number: '1.0-1' }} / {{ this.max() }}</ta-text>\n    }\n  </div>\n} @else {\n  <ta-text class=\"no-rating\">{{ 'ui.rating.no-evaluation' | translate }}</ta-text>\n}\n",
			styles: [".ta-rating-container{display:inline-flex;align-items:center;gap:4px;-webkit-user-select:none;user-select:none}.ta-rating-star{position:relative;display:inline-block;transition:transform .2s ease}.ta-rating-star:not(.ta-rating-star--readonly):hover{transform:scale(1.1)}.ta-rating-star:not(.ta-rating-star--readonly):active{transform:scale(.95)}.ta-rating-star-bg,.ta-rating-star-fg{position:absolute;top:0;left:0;pointer-events:none}.ta-rating-star-fg{transition:clip-path .2s ease}.ta-rating-star-fg path:not([fill]){fill:var(--ta-components-control-rating-color)}.ta-rating-star-bg path:not([fill]){fill:var(--ta-components-control-rating-empty)}.ta-rating-compact{display:inline-flex;align-items:center;gap:var(--ta-space-xs)}.ta-rating-compact-star path:not([fill]){fill:var(--ta-components-control-rating-color)}.ta-rating-compact-value{font-family:var(--ta-font-display-family);font-weight:var(--ta-font-body-sm-bold-weight);color:var(--ta-text-primary)}.no-rating{font-style:italic;opacity:.7}\n"]
		}]
	}],
	ctorParameters: () => [],
	propDecorators: {
		value: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "value",
				required: false
			}]
		}],
		variant: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "variant",
				required: false
			}]
		}],
		showValue: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "showValue",
				required: false
			}]
		}],
		max: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "max",
				required: false
			}]
		}],
		size: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "size",
				required: false
			}]
		}],
		color: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "color",
				required: false
			}]
		}],
		emptyColor: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "emptyColor",
				required: false
			}]
		}],
		readonly: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "readonly",
				required: false
			}]
		}],
		showHover: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "showHover",
				required: false
			}]
		}],
		containerClass: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "containerClass",
				required: false
			}]
		}],
		ratingChange: [{
			type: i0.Output,
			args: ["ratingChange"]
		}],
		hoverChange: [{
			type: i0.Output,
			args: ["hoverChange"]
		}]
	}
});
var RatingDistributionComponent = class RatingDistributionComponent {
	constructor() {
		this.values = input.required(...ngDevMode ? [{ debugName: "values" }] : /* istanbul ignore next */ []);
		this.max = input(5, ...ngDevMode ? [{ debugName: "max" }] : /* istanbul ignore next */ []);
		this.total = computed(() => this.values().length, ...ngDevMode ? [{ debugName: "total" }] : /* istanbul ignore next */ []);
		this.steps = computed(() => {
			const counts = /* @__PURE__ */ new Map();
			for (const value of this.values()) {
				const note = Math.round(value);
				if (note < 1 || note > this.max()) continue;
				counts.set(note, (counts.get(note) ?? 0) + 1);
			}
			return Array.from({ length: this.max() }, (_, index) => {
				const note = this.max() - index;
				return {
					count: counts.get(note) ?? 0,
					note
				};
			});
		}, ...ngDevMode ? [{ debugName: "steps" }] : /* istanbul ignore next */ []);
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: RatingDistributionComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: RatingDistributionComponent,
			isStandalone: true,
			selector: "ta-rating-distribution",
			inputs: {
				values: {
					classPropertyName: "values",
					publicName: "values",
					isSignal: true,
					isRequired: true,
					transformFunction: null
				},
				max: {
					classPropertyName: "max",
					publicName: "max",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			ngImport: i0,
			template: "<div class=\"rating-distribution\">\n  @for (step of this.steps(); track step.note) {\n    <div class=\"rating-distribution-row\">\n      <span class=\"rating-distribution-note\">{{ step.note }}</span>\n      <ta-font-icon name=\"star\" type=\"sm\"></ta-font-icon>\n      <ta-progress-bar\n        class=\"rating-distribution-bar\"\n        size=\"md\"\n        [current]=\"step.count\"\n        [max]=\"this.total()\"\n      ></ta-progress-bar>\n      <span class=\"rating-distribution-count\">{{ step.count }}</span>\n    </div>\n  }\n</div>\n",
			styles: [":host{display:block}.rating-distribution{display:flex;flex-direction:column;gap:var(--ta-space-sm)}.rating-distribution-row{flex-wrap:nowrap;display:flex;align-items:center;gap:var(--ta-space-sm)}.rating-distribution-row ta-font-icon{color:var(--ta-surface-brand-secondary)}.rating-distribution-note{width:12px;flex-shrink:0;font-family:var(--ta-font-display-family);font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight);font-weight:var(--ta-font-weight-bold);color:var(--ta-text-secondary)}.rating-distribution-bar{display:flex;flex:1 1 100%;min-width:0}.rating-distribution-count{width:22px;flex-shrink:0;text-align:right;font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight);color:var(--ta-text-muted)}\n"],
			dependencies: [{
				kind: "component",
				type: FontIconComponent,
				selector: "ta-font-icon",
				inputs: ["name", "type"]
			}, {
				kind: "component",
				type: ProgressBarComponent,
				selector: "ta-progress-bar",
				inputs: [
					"current",
					"max",
					"size",
					"tone"
				]
			}]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: RatingDistributionComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-rating-distribution",
			imports: [FontIconComponent, ProgressBarComponent],
			template: "<div class=\"rating-distribution\">\n  @for (step of this.steps(); track step.note) {\n    <div class=\"rating-distribution-row\">\n      <span class=\"rating-distribution-note\">{{ step.note }}</span>\n      <ta-font-icon name=\"star\" type=\"sm\"></ta-font-icon>\n      <ta-progress-bar\n        class=\"rating-distribution-bar\"\n        size=\"md\"\n        [current]=\"step.count\"\n        [max]=\"this.total()\"\n      ></ta-progress-bar>\n      <span class=\"rating-distribution-count\">{{ step.count }}</span>\n    </div>\n  }\n</div>\n",
			styles: [":host{display:block}.rating-distribution{display:flex;flex-direction:column;gap:var(--ta-space-sm)}.rating-distribution-row{flex-wrap:nowrap;display:flex;align-items:center;gap:var(--ta-space-sm)}.rating-distribution-row ta-font-icon{color:var(--ta-surface-brand-secondary)}.rating-distribution-note{width:12px;flex-shrink:0;font-family:var(--ta-font-display-family);font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight);font-weight:var(--ta-font-weight-bold);color:var(--ta-text-secondary)}.rating-distribution-bar{display:flex;flex:1 1 100%;min-width:0}.rating-distribution-count{width:22px;flex-shrink:0;text-align:right;font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight);color:var(--ta-text-muted)}\n"]
		}]
	}],
	propDecorators: {
		values: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "values",
				required: true
			}]
		}],
		max: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "max",
				required: false
			}]
		}]
	}
});
var StatTileComponent = class StatTileComponent {
	constructor() {
		this.icon = input(void 0, ...ngDevMode ? [{ debugName: "icon" }] : /* istanbul ignore next */ []);
		this.label = input("", ...ngDevMode ? [{ debugName: "label" }] : /* istanbul ignore next */ []);
		this.layout = input("value-first", ...ngDevMode ? [{ debugName: "layout" }] : /* istanbul ignore next */ []);
		this.tone = input("brand", ...ngDevMode ? [{ debugName: "tone" }] : /* istanbul ignore next */ []);
		this.value = input(void 0, ...ngDevMode ? [{ debugName: "value" }] : /* istanbul ignore next */ []);
	}
	getClasses() {
		return [this.tone(), this.layout()];
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: StatTileComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: StatTileComponent,
			isStandalone: true,
			selector: "ta-stat-tile",
			inputs: {
				icon: {
					classPropertyName: "icon",
					publicName: "icon",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				label: {
					classPropertyName: "label",
					publicName: "label",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				layout: {
					classPropertyName: "layout",
					publicName: "layout",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				tone: {
					classPropertyName: "tone",
					publicName: "tone",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				value: {
					classPropertyName: "value",
					publicName: "value",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			ngImport: i0,
			template: "<div class=\"stat-tile\" [ngClass]=\"this.getClasses()\">\n  @if (this.icon(); as icon) {\n    <span class=\"stat-tile-icon\">\n      <ta-font-icon [name]=\"icon\" type=\"sm\"></ta-font-icon>\n    </span>\n  }\n\n  <div class=\"stat-tile-body\">\n    @if (this.layout() === 'label-first') {\n      <ta-overline size=\"sm\">{{ this.label() }}</ta-overline>\n      <span class=\"stat-tile-value\">\n        {{ this.value() }}\n        <ng-content></ng-content>\n      </span>\n    } @else {\n      <span class=\"stat-tile-value\">\n        {{ this.value() }}\n        <ng-content></ng-content>\n      </span>\n      <span class=\"stat-tile-label\">{{ this.label() }}</span>\n    }\n  </div>\n</div>\n",
			styles: [":host{display:block}.stat-tile{display:flex;flex-wrap:nowrap;gap:var(--ta-space-md);min-width:0;height:100%;padding:var(--ta-space-md) var(--ta-space-md);box-sizing:border-box;background:var(--ta-surface-primary);border:1px solid var(--ta-border-tertiary);border-radius:var(--ta-radius-card)}.stat-tile.label-first{align-items:flex-start}.stat-tile.value-first{align-items:center}.stat-tile-icon{flex-wrap:nowrap;display:flex;align-items:center;justify-content:center;flex-shrink:0;width:40px;height:40px;border-radius:var(--ta-radius-rounded);background:var(--ta-surface-secondary)}.stat-tile-body{display:flex;flex-direction:column;gap:var(--ta-space-xs);min-width:0}.stat-tile-value{font-family:var(--ta-font-display-family);letter-spacing:var(--ta-font-display-tracking);color:var(--ta-text-primary);overflow-wrap:anywhere}.value-first .stat-tile-value{font-size:var(--ta-font-key-lg-default-size);font-weight:var(--ta-font-key-lg-bold-weight);line-height:1}.label-first .stat-tile-value{font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-bold-weight);line-height:1.35}.stat-tile-label{font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight);color:var(--ta-text-muted)}.brand .stat-tile-icon{color:var(--ta-icon-brand-primary)}.accent .stat-tile-icon{color:var(--ta-icon-accent)}.success .stat-tile-icon{color:var(--ta-text-success)}.warning .stat-tile-icon{color:var(--ta-text-warning)}.alert .stat-tile-icon{color:var(--ta-text-alert)}.neutral .stat-tile-icon{color:var(--ta-icon-secondary)}\n"],
			dependencies: [
				{
					kind: "component",
					type: FontIconComponent,
					selector: "ta-font-icon",
					inputs: ["name", "type"]
				},
				{
					kind: "directive",
					type: NgClass,
					selector: "[ngClass]",
					inputs: ["class", "ngClass"]
				},
				{
					kind: "component",
					type: OverlineComponent,
					selector: "ta-overline",
					inputs: ["tone", "size"]
				}
			]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: StatTileComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-stat-tile",
			imports: [
				FontIconComponent,
				NgClass,
				OverlineComponent
			],
			template: "<div class=\"stat-tile\" [ngClass]=\"this.getClasses()\">\n  @if (this.icon(); as icon) {\n    <span class=\"stat-tile-icon\">\n      <ta-font-icon [name]=\"icon\" type=\"sm\"></ta-font-icon>\n    </span>\n  }\n\n  <div class=\"stat-tile-body\">\n    @if (this.layout() === 'label-first') {\n      <ta-overline size=\"sm\">{{ this.label() }}</ta-overline>\n      <span class=\"stat-tile-value\">\n        {{ this.value() }}\n        <ng-content></ng-content>\n      </span>\n    } @else {\n      <span class=\"stat-tile-value\">\n        {{ this.value() }}\n        <ng-content></ng-content>\n      </span>\n      <span class=\"stat-tile-label\">{{ this.label() }}</span>\n    }\n  </div>\n</div>\n",
			styles: [":host{display:block}.stat-tile{display:flex;flex-wrap:nowrap;gap:var(--ta-space-md);min-width:0;height:100%;padding:var(--ta-space-md) var(--ta-space-md);box-sizing:border-box;background:var(--ta-surface-primary);border:1px solid var(--ta-border-tertiary);border-radius:var(--ta-radius-card)}.stat-tile.label-first{align-items:flex-start}.stat-tile.value-first{align-items:center}.stat-tile-icon{flex-wrap:nowrap;display:flex;align-items:center;justify-content:center;flex-shrink:0;width:40px;height:40px;border-radius:var(--ta-radius-rounded);background:var(--ta-surface-secondary)}.stat-tile-body{display:flex;flex-direction:column;gap:var(--ta-space-xs);min-width:0}.stat-tile-value{font-family:var(--ta-font-display-family);letter-spacing:var(--ta-font-display-tracking);color:var(--ta-text-primary);overflow-wrap:anywhere}.value-first .stat-tile-value{font-size:var(--ta-font-key-lg-default-size);font-weight:var(--ta-font-key-lg-bold-weight);line-height:1}.label-first .stat-tile-value{font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-bold-weight);line-height:1.35}.stat-tile-label{font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight);color:var(--ta-text-muted)}.brand .stat-tile-icon{color:var(--ta-icon-brand-primary)}.accent .stat-tile-icon{color:var(--ta-icon-accent)}.success .stat-tile-icon{color:var(--ta-text-success)}.warning .stat-tile-icon{color:var(--ta-text-warning)}.alert .stat-tile-icon{color:var(--ta-text-alert)}.neutral .stat-tile-icon{color:var(--ta-icon-secondary)}\n"]
		}]
	}],
	propDecorators: {
		icon: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "icon",
				required: false
			}]
		}],
		label: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "label",
				required: false
			}]
		}],
		layout: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "layout",
				required: false
			}]
		}],
		tone: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "tone",
				required: false
			}]
		}],
		value: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "value",
				required: false
			}]
		}]
	}
});
var TabBarComponent = class TabBarComponent {
	constructor() {
		this.active = input(null, ...ngDevMode ? [{ debugName: "active" }] : /* istanbul ignore next */ []);
		this.items = input.required(...ngDevMode ? [{ debugName: "items" }] : /* istanbul ignore next */ []);
		this.variant = input("underline", ...ngDevMode ? [{ debugName: "variant" }] : /* istanbul ignore next */ []);
		this.select = output();
	}
	hasCount(item) {
		return item.count !== void 0 && item.count !== null;
	}
	isActive(item) {
		return item.key === this.active();
	}
	trigger(item) {
		if (item.disabled) return;
		this.select.emit(item.key);
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TabBarComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: TabBarComponent,
			isStandalone: true,
			selector: "ta-tab-bar",
			inputs: {
				active: {
					classPropertyName: "active",
					publicName: "active",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				items: {
					classPropertyName: "items",
					publicName: "items",
					isSignal: true,
					isRequired: true,
					transformFunction: null
				},
				variant: {
					classPropertyName: "variant",
					publicName: "variant",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			outputs: { select: "select" },
			ngImport: i0,
			template: "<div class=\"tab-bar\" [ngClass]=\"this.variant()\" role=\"tablist\">\n  @for (item of this.items(); track item.key) {\n    <button\n      type=\"button\"\n      role=\"tab\"\n      class=\"tab-bar-item\"\n      [class.active]=\"this.isActive(item)\"\n      [disabled]=\"!!item.disabled\"\n      [attr.aria-selected]=\"this.isActive(item)\"\n      (click)=\"this.trigger(item)\"\n    >\n      @if (item.icon) {\n        <ta-font-icon [name]=\"item.icon\" type=\"sm\"></ta-font-icon>\n      }\n      <span class=\"tab-bar-label\">{{ item.label | translate }}</span>\n      @if (this.hasCount(item)) {\n        <span class=\"tab-bar-count\">{{ item.count }}</span>\n      }\n    </button>\n  }\n</div>\n",
			styles: [":host{display:block}.tab-bar{flex-wrap:nowrap;display:flex;align-items:center;flex-wrap:wrap;min-width:0}.tab-bar-item{flex-wrap:nowrap;display:flex;align-items:center;gap:var(--ta-space-sm);font-family:var(--ta-font-display-family);font-weight:var(--ta-font-body-sm-bold-weight);cursor:pointer;white-space:nowrap;transition:all var(--ta-transition-base)}.tab-bar-item:disabled{cursor:default;color:var(--ta-text-tertiary)}.tab-bar-count{font-family:var(--ta-font-display-family);font-size:var(--ta-font-body-xs-desktop-size);font-weight:var(--ta-font-body-sm-bold-weight);line-height:1;padding:var(--ta-components-tab-bar-count-padding-vertical) var(--ta-components-tab-bar-count-padding-horizontal);border-radius:var(--ta-radius-pill)}.underline{gap:var(--ta-space-xs);box-shadow:inset 0 -1px 0 var(--ta-border-disabled);flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none}.underline .tab-bar-item{font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-bold-weight);padding:var(--ta-components-tab-bar-underline-padding-vertical) var(--ta-components-tab-bar-underline-padding-horizontal);border:none;border-bottom:2px solid transparent;background:transparent;color:var(--ta-text-muted)}.underline .tab-bar-item:hover:not(:disabled):not(.active){color:var(--ta-text-primary)}.underline .tab-bar-item.active{color:var(--ta-text-primary);border-bottom-color:var(--ta-border-brand-primary)}.underline .tab-bar-count{background:var(--ta-surface-secondary);color:var(--ta-text-secondary)}.underline .active .tab-bar-count{background:var(--ta-surface-brand-primary);color:var(--ta-text-invert-primary)}.pill{gap:var(--ta-space-sm)}.pill .tab-bar-item{font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-bold-weight);padding:var(--ta-components-tab-bar-pill-padding-vertical) var(--ta-components-tab-bar-pill-padding-horizontal);border:1px solid var(--ta-border-disabled);border-radius:var(--ta-radius-pill);background:var(--ta-surface-primary);color:var(--ta-text-secondary)}.pill .tab-bar-item:hover:not(:disabled):not(.active){border-color:var(--ta-border-brand-primary);color:var(--ta-text-primary)}.pill .tab-bar-item.active{border-color:var(--ta-border-brand-primary);background:var(--ta-surface-brand-primary);color:var(--ta-text-invert-primary)}.pill .tab-bar-count{background:var(--ta-surface-secondary);color:var(--ta-text-secondary)}.pill .active .tab-bar-count{background:var(--ta-surface-veil-lg);color:var(--ta-text-invert-primary)}\n"],
			dependencies: [
				{
					kind: "component",
					type: FontIconComponent,
					selector: "ta-font-icon",
					inputs: ["name", "type"]
				},
				{
					kind: "directive",
					type: NgClass,
					selector: "[ngClass]",
					inputs: ["class", "ngClass"]
				},
				{
					kind: "ngmodule",
					type: TranslateModule
				},
				{
					kind: "pipe",
					type: i1$3.TranslatePipe,
					name: "translate"
				}
			]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: TabBarComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-tab-bar",
			imports: [
				FontIconComponent,
				NgClass,
				TranslateModule
			],
			template: "<div class=\"tab-bar\" [ngClass]=\"this.variant()\" role=\"tablist\">\n  @for (item of this.items(); track item.key) {\n    <button\n      type=\"button\"\n      role=\"tab\"\n      class=\"tab-bar-item\"\n      [class.active]=\"this.isActive(item)\"\n      [disabled]=\"!!item.disabled\"\n      [attr.aria-selected]=\"this.isActive(item)\"\n      (click)=\"this.trigger(item)\"\n    >\n      @if (item.icon) {\n        <ta-font-icon [name]=\"item.icon\" type=\"sm\"></ta-font-icon>\n      }\n      <span class=\"tab-bar-label\">{{ item.label | translate }}</span>\n      @if (this.hasCount(item)) {\n        <span class=\"tab-bar-count\">{{ item.count }}</span>\n      }\n    </button>\n  }\n</div>\n",
			styles: [":host{display:block}.tab-bar{flex-wrap:nowrap;display:flex;align-items:center;flex-wrap:wrap;min-width:0}.tab-bar-item{flex-wrap:nowrap;display:flex;align-items:center;gap:var(--ta-space-sm);font-family:var(--ta-font-display-family);font-weight:var(--ta-font-body-sm-bold-weight);cursor:pointer;white-space:nowrap;transition:all var(--ta-transition-base)}.tab-bar-item:disabled{cursor:default;color:var(--ta-text-tertiary)}.tab-bar-count{font-family:var(--ta-font-display-family);font-size:var(--ta-font-body-xs-desktop-size);font-weight:var(--ta-font-body-sm-bold-weight);line-height:1;padding:var(--ta-components-tab-bar-count-padding-vertical) var(--ta-components-tab-bar-count-padding-horizontal);border-radius:var(--ta-radius-pill)}.underline{gap:var(--ta-space-xs);box-shadow:inset 0 -1px 0 var(--ta-border-disabled);flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none}.underline .tab-bar-item{font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-bold-weight);padding:var(--ta-components-tab-bar-underline-padding-vertical) var(--ta-components-tab-bar-underline-padding-horizontal);border:none;border-bottom:2px solid transparent;background:transparent;color:var(--ta-text-muted)}.underline .tab-bar-item:hover:not(:disabled):not(.active){color:var(--ta-text-primary)}.underline .tab-bar-item.active{color:var(--ta-text-primary);border-bottom-color:var(--ta-border-brand-primary)}.underline .tab-bar-count{background:var(--ta-surface-secondary);color:var(--ta-text-secondary)}.underline .active .tab-bar-count{background:var(--ta-surface-brand-primary);color:var(--ta-text-invert-primary)}.pill{gap:var(--ta-space-sm)}.pill .tab-bar-item{font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-bold-weight);padding:var(--ta-components-tab-bar-pill-padding-vertical) var(--ta-components-tab-bar-pill-padding-horizontal);border:1px solid var(--ta-border-disabled);border-radius:var(--ta-radius-pill);background:var(--ta-surface-primary);color:var(--ta-text-secondary)}.pill .tab-bar-item:hover:not(:disabled):not(.active){border-color:var(--ta-border-brand-primary);color:var(--ta-text-primary)}.pill .tab-bar-item.active{border-color:var(--ta-border-brand-primary);background:var(--ta-surface-brand-primary);color:var(--ta-text-invert-primary)}.pill .tab-bar-count{background:var(--ta-surface-secondary);color:var(--ta-text-secondary)}.pill .active .tab-bar-count{background:var(--ta-surface-veil-lg);color:var(--ta-text-invert-primary)}\n"]
		}]
	}],
	propDecorators: {
		active: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "active",
				required: false
			}]
		}],
		items: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "items",
				required: true
			}]
		}],
		variant: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "variant",
				required: false
			}]
		}],
		select: [{
			type: i0.Output,
			args: ["select"]
		}]
	}
});
var TimeAgoComponent = class TimeAgoComponent {
	key() {
		const diffDays = this.days();
		return this._getTranslationKey(diffDays);
	}
	_getTranslationKey(diffDays) {
		if (diffDays === 0) return "ui.common.today";
		if (diffDays === -1) return "ui.common.yesterday";
		if (diffDays === 1) return "ui.common.tomorrow";
		if (diffDays < -1 && diffDays >= -3) return "ui.common.above";
		if (diffDays > 1 && diffDays <= 3) return "ui.common.ahead";
		if (this.withHours()) return "ui.common.to-date-with-hours";
		return "ui.common.to-date";
	}
	constructor() {
		this.date = input.required(...ngDevMode ? [{ debugName: "date" }] : /* istanbul ignore next */ []);
		this.withHours = input(false, ...ngDevMode ? [{ debugName: "withHours" }] : /* istanbul ignore next */ []);
		this.absDays = computed(() => Math.abs(this.days()), ...ngDevMode ? [{ debugName: "absDays" }] : /* istanbul ignore next */ []);
		this.days = computed(() => differenceInCalendarDays(new Date(this.date()), /* @__PURE__ */ new Date()), ...ngDevMode ? [{ debugName: "days" }] : /* istanbul ignore next */ []);
		TaTranslationUI.getInstance();
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TimeAgoComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.1.0",
			version: "22.2.6",
			type: TimeAgoComponent,
			isStandalone: true,
			selector: "ta-time-ago",
			inputs: {
				date: {
					classPropertyName: "date",
					publicName: "date",
					isSignal: true,
					isRequired: true,
					transformFunction: null
				},
				withHours: {
					classPropertyName: "withHours",
					publicName: "withHours",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			ngImport: i0,
			template: "<div class=\"flex-start g-space-sm\">\n  {{\n    this.key()\n      | translate: { date: this.date() | date: 'shortDate', days: this.absDays(), hours: this.date() | date: 'shortTime' }\n  }}\n</div>\n",
			styles: [""],
			dependencies: [
				{
					kind: "ngmodule",
					type: TranslateModule
				},
				{
					kind: "pipe",
					type: i1$3.TranslatePipe,
					name: "translate"
				},
				{
					kind: "pipe",
					type: DatePipe,
					name: "date"
				}
			]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: TimeAgoComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-time-ago",
			imports: [TranslateModule, DatePipe],
			template: "<div class=\"flex-start g-space-sm\">\n  {{\n    this.key()\n      | translate: { date: this.date() | date: 'shortDate', days: this.absDays(), hours: this.date() | date: 'shortTime' }\n  }}\n</div>\n"
		}]
	}],
	ctorParameters: () => [],
	propDecorators: {
		date: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "date",
				required: true
			}]
		}],
		withHours: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "withHours",
				required: false
			}]
		}]
	}
});
var BannerComponent = class BannerComponent extends TaBaseComponent {
	constructor() {
		super();
		this.inline = input(false, ...ngDevMode ? [{ debugName: "inline" }] : /* istanbul ignore next */ []);
		this.message = input.required(...ngDevMode ? [{ debugName: "message" }] : /* istanbul ignore next */ []);
		this.type = input("warning", ...ngDevMode ? [{ debugName: "type" }] : /* istanbul ignore next */ []);
		TaTranslationUI.getInstance();
	}
	getClasses() {
		return {
			"banner--inline": this.inline(),
			[`banner--${this.type()}`]: true
		};
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: BannerComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.1.0",
			version: "22.2.6",
			type: BannerComponent,
			isStandalone: true,
			selector: "ta-banner",
			inputs: {
				inline: {
					classPropertyName: "inline",
					publicName: "inline",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				message: {
					classPropertyName: "message",
					publicName: "message",
					isSignal: true,
					isRequired: true,
					transformFunction: null
				},
				type: {
					classPropertyName: "type",
					publicName: "type",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			usesInheritance: true,
			ngImport: i0,
			template: "<div class=\"banner\" [ngClass]=\"this.getClasses()\">\n  {{ this.message() | translate }}\n</div>\n",
			styles: [".banner{position:fixed;top:0;left:0;right:0;background-color:var(--ta-components-feedback-banner-background);color:var(--ta-components-feedback-banner-color);padding:var(--ta-components-feedback-banner-padding-vertical) var(--ta-components-feedback-banner-padding-horizontal);text-align:center;font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-bold-weight);box-shadow:var(--ta-shadow-black-sm)}.banner--inline{position:relative;top:unset;left:unset;right:unset;border-radius:var(--ta-radius-rounded)}.banner--warning{background-color:var(--ta-surface-warning);color:var(--ta-text-brand-primary)}.banner--success{background-color:var(--ta-surface-success);color:var(--ta-neutral-white)}.banner--alert{background-color:var(--ta-surface-alert);color:var(--ta-neutral-white)}.banner--default{background-color:var(--ta-components-feedback-banner-background);color:var(--ta-components-feedback-banner-color)}\n"],
			dependencies: [
				{
					kind: "directive",
					type: NgClass,
					selector: "[ngClass]",
					inputs: ["class", "ngClass"]
				},
				{
					kind: "ngmodule",
					type: TranslateModule
				},
				{
					kind: "pipe",
					type: TranslatePipe,
					name: "translate"
				}
			]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: BannerComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-banner",
			imports: [
				NgClass,
				TranslatePipe,
				TranslateModule
			],
			template: "<div class=\"banner\" [ngClass]=\"this.getClasses()\">\n  {{ this.message() | translate }}\n</div>\n",
			styles: [".banner{position:fixed;top:0;left:0;right:0;background-color:var(--ta-components-feedback-banner-background);color:var(--ta-components-feedback-banner-color);padding:var(--ta-components-feedback-banner-padding-vertical) var(--ta-components-feedback-banner-padding-horizontal);text-align:center;font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-bold-weight);box-shadow:var(--ta-shadow-black-sm)}.banner--inline{position:relative;top:unset;left:unset;right:unset;border-radius:var(--ta-radius-rounded)}.banner--warning{background-color:var(--ta-surface-warning);color:var(--ta-text-brand-primary)}.banner--success{background-color:var(--ta-surface-success);color:var(--ta-neutral-white)}.banner--alert{background-color:var(--ta-surface-alert);color:var(--ta-neutral-white)}.banner--default{background-color:var(--ta-components-feedback-banner-background);color:var(--ta-components-feedback-banner-color)}\n"]
		}]
	}],
	ctorParameters: () => [],
	propDecorators: {
		inline: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "inline",
				required: false
			}]
		}],
		message: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "message",
				required: true
			}]
		}],
		type: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "type",
				required: false
			}]
		}]
	}
});
var WebPushCardComponent = class WebPushCardComponent extends TaBaseComponent {
	constructor() {
		super();
		this.enabled = output();
		this.push = inject(TaWebPushService);
		this.busy = signal(false, ...ngDevMode ? [{ debugName: "busy" }] : /* istanbul ignore next */ []);
		this.failed = signal(false, ...ngDevMode ? [{ debugName: "failed" }] : /* istanbul ignore next */ []);
		this.state = computed(() => {
			if (!this.push.isConfigured()) return "unsupported";
			const permission = this.push.permission();
			if (permission === "unsupported") return this.push.isIos && !this.push.isStandalone ? "install" : "unsupported";
			if (permission === "denied") return "denied";
			if (permission === "granted" && this.push.isSubscribed()) return "active";
			return "ask";
		}, ...ngDevMode ? [{ debugName: "state" }] : /* istanbul ignore next */ []);
		TaTranslationUI.getInstance();
	}
	async onEnable() {
		this.busy.set(true);
		this.failed.set(false);
		try {
			const permission = await this.push.enable();
			this.failed.set(permission === "granted" && !this.push.isSubscribed());
			this.enabled.emit(permission);
		} catch {
			this.failed.set(true);
		} finally {
			this.busy.set(false);
		}
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: WebPushCardComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: WebPushCardComponent,
			isStandalone: true,
			selector: "ta-web-push-card",
			outputs: { enabled: "enabled" },
			usesInheritance: true,
			ngImport: i0,
			template: "@if (this.state() !== 'unsupported') {\n  <div class=\"web-push-card\">\n    <div class=\"web-push-card__text\">\n      <ta-title [level]=\"4\">{{ 'ui.push.title' | translate }}</ta-title>\n      @switch (this.state()) {\n        @case ('install') {\n          <ta-text size=\"sm\">{{ 'ui.push.install' | translate }}</ta-text>\n        }\n        @case ('denied') {\n          <ta-text size=\"sm\">{{ 'ui.push.denied' | translate }}</ta-text>\n        }\n        @case ('active') {\n          <ta-text size=\"sm\" color=\"success\">{{ 'ui.push.active' | translate }}</ta-text>\n        }\n        @default {\n          <ta-text size=\"sm\">{{ 'ui.push.description' | translate }}</ta-text>\n        }\n      }\n      @if (this.failed()) {\n        <ta-banner type=\"alert\" [inline]=\"true\" message=\"ui.push.error\"></ta-banner>\n      }\n    </div>\n    @if (this.state() === 'ask') {\n      <ta-button\n        class=\"web-push-card__action\"\n        type=\"secondary\"\n        size=\"small\"\n        icon=\"notifications_active\"\n        [state]=\"this.busy() ? 'disabled' : 'classic'\"\n        (action)=\"this.onEnable()\"\n      >\n        {{ 'ui.push.enable' | translate }}\n      </ta-button>\n    }\n  </div>\n}\n",
			styles: [".web-push-card{display:flex;flex-direction:column;gap:var(--ta-space-md)}@media screen and (min-width:768px){.web-push-card{align-items:center;display:flex;flex-direction:row;justify-content:space-between;gap:var(--ta-space-lg)}}.web-push-card__text{flex-direction:column;display:flex;flex:1 1 auto;gap:var(--ta-space-xs);min-width:0}.web-push-card__action{flex-shrink:0}\n"],
			dependencies: [
				{
					kind: "ngmodule",
					type: TranslateModule
				},
				{
					kind: "component",
					type: BannerComponent,
					selector: "ta-banner",
					inputs: [
						"inline",
						"message",
						"type"
					]
				},
				{
					kind: "component",
					type: ButtonComponent,
					selector: "ta-button",
					inputs: [
						"state",
						"type",
						"size",
						"icon",
						"options",
						"stopPropagationActivation"
					],
					outputs: ["action"]
				},
				{
					kind: "component",
					type: TextComponent,
					selector: "ta-text",
					inputs: [
						"size",
						"isBold",
						"color"
					]
				},
				{
					kind: "component",
					type: TitleComponent,
					selector: "ta-title",
					inputs: [
						"level",
						"isTheme",
						"isBold",
						"icon"
					]
				},
				{
					kind: "pipe",
					type: i1$3.TranslatePipe,
					name: "translate"
				}
			]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: WebPushCardComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-web-push-card",
			imports: [
				TranslateModule,
				BannerComponent,
				ButtonComponent,
				TextComponent,
				TitleComponent
			],
			template: "@if (this.state() !== 'unsupported') {\n  <div class=\"web-push-card\">\n    <div class=\"web-push-card__text\">\n      <ta-title [level]=\"4\">{{ 'ui.push.title' | translate }}</ta-title>\n      @switch (this.state()) {\n        @case ('install') {\n          <ta-text size=\"sm\">{{ 'ui.push.install' | translate }}</ta-text>\n        }\n        @case ('denied') {\n          <ta-text size=\"sm\">{{ 'ui.push.denied' | translate }}</ta-text>\n        }\n        @case ('active') {\n          <ta-text size=\"sm\" color=\"success\">{{ 'ui.push.active' | translate }}</ta-text>\n        }\n        @default {\n          <ta-text size=\"sm\">{{ 'ui.push.description' | translate }}</ta-text>\n        }\n      }\n      @if (this.failed()) {\n        <ta-banner type=\"alert\" [inline]=\"true\" message=\"ui.push.error\"></ta-banner>\n      }\n    </div>\n    @if (this.state() === 'ask') {\n      <ta-button\n        class=\"web-push-card__action\"\n        type=\"secondary\"\n        size=\"small\"\n        icon=\"notifications_active\"\n        [state]=\"this.busy() ? 'disabled' : 'classic'\"\n        (action)=\"this.onEnable()\"\n      >\n        {{ 'ui.push.enable' | translate }}\n      </ta-button>\n    }\n  </div>\n}\n",
			styles: [".web-push-card{display:flex;flex-direction:column;gap:var(--ta-space-md)}@media screen and (min-width:768px){.web-push-card{align-items:center;display:flex;flex-direction:row;justify-content:space-between;gap:var(--ta-space-lg)}}.web-push-card__text{flex-direction:column;display:flex;flex:1 1 auto;gap:var(--ta-space-xs);min-width:0}.web-push-card__action{flex-shrink:0}\n"]
		}]
	}],
	ctorParameters: () => [],
	propDecorators: { enabled: [{
		type: i0.Output,
		args: ["enabled"]
	}] }
});
var TrigramComponent = class TrigramComponent {
	constructor() {
		this.value = input.required(...ngDevMode ? [{ debugName: "value" }] : /* istanbul ignore next */ []);
		this.size = input(35, ...ngDevMode ? [{ debugName: "size" }] : /* istanbul ignore next */ []);
		this.shape = input("circle", ...ngDevMode ? [{ debugName: "shape" }] : /* istanbul ignore next */ []);
		this.tone = input("brand", ...ngDevMode ? [{ debugName: "tone" }] : /* istanbul ignore next */ []);
	}
	getClasses() {
		return [this.tone(), this.shape()];
	}
	getFontSize() {
		return Math.round(this.size() / 3);
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TrigramComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: TrigramComponent,
			isStandalone: true,
			selector: "ta-trigram",
			inputs: {
				value: {
					classPropertyName: "value",
					publicName: "value",
					isSignal: true,
					isRequired: true,
					transformFunction: null
				},
				size: {
					classPropertyName: "size",
					publicName: "size",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				shape: {
					classPropertyName: "shape",
					publicName: "shape",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				tone: {
					classPropertyName: "tone",
					publicName: "tone",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			ngImport: i0,
			template: "@if (this.value()) {\n  <div\n    class=\"trigram\"\n    [ngClass]=\"this.getClasses()\"\n    [ngStyle]=\"{\n      'width.px': this.size(),\n      'height.px': this.size(),\n      'line-height.px': this.size(),\n      'font-size.px': this.getFontSize(),\n    }\"\n  >\n    {{ this.value() }}\n  </div>\n}\n",
			styles: [".trigram{font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-default-weight);font-family:var(--ta-font-display-family);font-weight:var(--ta-font-body-sm-bold-weight);width:36px;height:36px;line-height:36px;text-align:center;vertical-align:middle;margin:auto}.trigram.circle{border-radius:100%}.trigram.squircle{border-radius:var(--ta-radius-minimal)}.trigram.brand{background-color:var(--ta-surface-brand-primary);color:var(--ta-neutral-100)}.trigram.highlight{background-color:var(--ta-surface-brand-secondary);color:var(--ta-text-brand-primary)}.trigram.surface{background-color:var(--ta-surface-secondary);color:var(--ta-text-brand-primary)}.trigram.invert{background-color:var(--ta-surface-veil-sm);color:var(--ta-surface-brand-secondary)}\n"],
			dependencies: [{
				kind: "directive",
				type: NgClass,
				selector: "[ngClass]",
				inputs: ["class", "ngClass"]
			}, {
				kind: "directive",
				type: NgStyle,
				selector: "[ngStyle]",
				inputs: ["ngStyle"]
			}]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: TrigramComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-trigram",
			imports: [NgClass, NgStyle],
			template: "@if (this.value()) {\n  <div\n    class=\"trigram\"\n    [ngClass]=\"this.getClasses()\"\n    [ngStyle]=\"{\n      'width.px': this.size(),\n      'height.px': this.size(),\n      'line-height.px': this.size(),\n      'font-size.px': this.getFontSize(),\n    }\"\n  >\n    {{ this.value() }}\n  </div>\n}\n",
			styles: [".trigram{font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-default-weight);font-family:var(--ta-font-display-family);font-weight:var(--ta-font-body-sm-bold-weight);width:36px;height:36px;line-height:36px;text-align:center;vertical-align:middle;margin:auto}.trigram.circle{border-radius:100%}.trigram.squircle{border-radius:var(--ta-radius-minimal)}.trigram.brand{background-color:var(--ta-surface-brand-primary);color:var(--ta-neutral-100)}.trigram.highlight{background-color:var(--ta-surface-brand-secondary);color:var(--ta-text-brand-primary)}.trigram.surface{background-color:var(--ta-surface-secondary);color:var(--ta-text-brand-primary)}.trigram.invert{background-color:var(--ta-surface-veil-sm);color:var(--ta-surface-brand-secondary)}\n"]
		}]
	}],
	ctorParameters: () => [],
	propDecorators: {
		value: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "value",
				required: true
			}]
		}],
		size: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "size",
				required: false
			}]
		}],
		shape: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "shape",
				required: false
			}]
		}],
		tone: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "tone",
				required: false
			}]
		}]
	}
});
var UserLogoComponent = class UserLogoComponent {
	constructor() {
		this.user = input.required(...ngDevMode ? [{ debugName: "user" }] : /* istanbul ignore next */ []);
		this.size = input("lg", ...ngDevMode ? [{ debugName: "size" }] : /* istanbul ignore next */ []);
		this.forcedSize = input(void 0, ...ngDevMode ? [{ debugName: "forcedSize" }] : /* istanbul ignore next */ []);
		this.defaultType = input("font", ...ngDevMode ? [{ debugName: "defaultType" }] : /* istanbul ignore next */ []);
		this.shape = input("circle", ...ngDevMode ? [{ debugName: "shape" }] : /* istanbul ignore next */ []);
		this.tone = input("brand", ...ngDevMode ? [{ debugName: "tone" }] : /* istanbul ignore next */ []);
		this.sizeValue = computed(() => {
			if (this.forcedSize()) return this.forcedSize();
			switch (this.size()) {
				case "sm": return 16;
				case "md": return 24;
				case "lg": return 48;
				case "xl": return 70;
				default: return 48;
			}
		}, ...ngDevMode ? [{ debugName: "sizeValue" }] : /* istanbul ignore next */ []);
		this._trigram = (name) => {
			if (!name) return "";
			if (name.length < 4) return name;
			return (name[0] + name[2] + name[3]).toUpperCase();
		};
	}
	getTrigram() {
		return this._trigram(this.user().firstname);
	}
	getInitials() {
		const { firstname, lastname } = this.user();
		return `${firstname?.[0] ?? ""}${lastname?.[0] ?? ""}`.toUpperCase() || this.getTrigram();
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: UserLogoComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: UserLogoComponent,
			isStandalone: true,
			selector: "ta-user-logo",
			inputs: {
				user: {
					classPropertyName: "user",
					publicName: "user",
					isSignal: true,
					isRequired: true,
					transformFunction: null
				},
				size: {
					classPropertyName: "size",
					publicName: "size",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				forcedSize: {
					classPropertyName: "forcedSize",
					publicName: "forcedSize",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				defaultType: {
					classPropertyName: "defaultType",
					publicName: "defaultType",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				shape: {
					classPropertyName: "shape",
					publicName: "shape",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				tone: {
					classPropertyName: "tone",
					publicName: "tone",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			ngImport: i0,
			template: "@if (this.user().picture) {\n  <div class=\"img-container\">\n    <img\n      [src]=\"this.user().picture\"\n      [ngStyle]=\"{\n        'width.px': this.sizeValue() ?? 48,\n        'height.px': this.sizeValue() ?? 48,\n      }\"\n      class=\"user-image\"\n      [class.squircle]=\"this.shape() === 'squircle'\"\n    />\n  </div>\n} @else if (this.defaultType() === 'trigram') {\n  <ta-trigram\n    [value]=\"this.getTrigram()\"\n    [size]=\"this.sizeValue() ?? 48\"\n    [shape]=\"this.shape()\"\n    [tone]=\"this.tone()\"\n  ></ta-trigram>\n} @else if (this.defaultType() === 'initials') {\n  <ta-trigram\n    [value]=\"this.getInitials()\"\n    [size]=\"this.sizeValue() ?? 48\"\n    [shape]=\"this.shape()\"\n    [tone]=\"this.tone()\"\n  ></ta-trigram>\n} @else if (this.defaultType() === 'font') {\n  <div\n    class=\"profile-icon\"\n    [ngStyle]=\"{\n      'width.px': this.sizeValue() ?? 48,\n      'height.px': this.sizeValue() ?? 48,\n    }\"\n  >\n    <ta-font-icon name=\"account_circle\" [type]=\"this.size()\"></ta-font-icon>\n  </div>\n}\n",
			styles: [".user-image{border-radius:100%;border:1px solid var(--ta-border-tertiary);object-fit:cover}.user-image.squircle{border-radius:var(--ta-radius-minimal)}.img-container{display:flex;justify-content:center;align-items:center}.profile-icon{display:flex;justify-content:center;align-items:center;border-radius:50%;background-color:var(--ta-brand-200);overflow:hidden}.profile-icon ta-font-icon{color:var(--ta-brand-700)}\n"],
			dependencies: [
				{
					kind: "directive",
					type: NgStyle,
					selector: "[ngStyle]",
					inputs: ["ngStyle"]
				},
				{
					kind: "component",
					type: FontIconComponent,
					selector: "ta-font-icon",
					inputs: ["name", "type"]
				},
				{
					kind: "component",
					type: TrigramComponent,
					selector: "ta-trigram",
					inputs: [
						"value",
						"size",
						"shape",
						"tone"
					]
				}
			]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: UserLogoComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-user-logo",
			imports: [
				NgStyle,
				FontIconComponent,
				TrigramComponent
			],
			template: "@if (this.user().picture) {\n  <div class=\"img-container\">\n    <img\n      [src]=\"this.user().picture\"\n      [ngStyle]=\"{\n        'width.px': this.sizeValue() ?? 48,\n        'height.px': this.sizeValue() ?? 48,\n      }\"\n      class=\"user-image\"\n      [class.squircle]=\"this.shape() === 'squircle'\"\n    />\n  </div>\n} @else if (this.defaultType() === 'trigram') {\n  <ta-trigram\n    [value]=\"this.getTrigram()\"\n    [size]=\"this.sizeValue() ?? 48\"\n    [shape]=\"this.shape()\"\n    [tone]=\"this.tone()\"\n  ></ta-trigram>\n} @else if (this.defaultType() === 'initials') {\n  <ta-trigram\n    [value]=\"this.getInitials()\"\n    [size]=\"this.sizeValue() ?? 48\"\n    [shape]=\"this.shape()\"\n    [tone]=\"this.tone()\"\n  ></ta-trigram>\n} @else if (this.defaultType() === 'font') {\n  <div\n    class=\"profile-icon\"\n    [ngStyle]=\"{\n      'width.px': this.sizeValue() ?? 48,\n      'height.px': this.sizeValue() ?? 48,\n    }\"\n  >\n    <ta-font-icon name=\"account_circle\" [type]=\"this.size()\"></ta-font-icon>\n  </div>\n}\n",
			styles: [".user-image{border-radius:100%;border:1px solid var(--ta-border-tertiary);object-fit:cover}.user-image.squircle{border-radius:var(--ta-radius-minimal)}.img-container{display:flex;justify-content:center;align-items:center}.profile-icon{display:flex;justify-content:center;align-items:center;border-radius:50%;background-color:var(--ta-brand-200);overflow:hidden}.profile-icon ta-font-icon{color:var(--ta-brand-700)}\n"]
		}]
	}],
	propDecorators: {
		user: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "user",
				required: true
			}]
		}],
		size: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "size",
				required: false
			}]
		}],
		forcedSize: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "forcedSize",
				required: false
			}]
		}],
		defaultType: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "defaultType",
				required: false
			}]
		}],
		shape: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "shape",
				required: false
			}]
		}],
		tone: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "tone",
				required: false
			}]
		}]
	}
});
var UsersListComponent = class UsersListComponent {
	constructor() {
		this.users = input.required(...ngDevMode ? [{ debugName: "users" }] : /* istanbul ignore next */ []);
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: UsersListComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: UsersListComponent,
			isStandalone: true,
			selector: "ta-users-list",
			inputs: { users: {
				classPropertyName: "users",
				publicName: "users",
				isSignal: true,
				isRequired: true,
				transformFunction: null
			} },
			ngImport: i0,
			template: "<div class=\"flex-row g-space-xs\">\n  @for (user of this.users() | async; track user.firstname + ' ' + user.lastname)\n  {\n  <ta-user-logo\n    [user]=\"user\"\n    size=\"md\"\n    defaultType=\"trigram\"\n    [attr.title]=\"user.firstname + ' ' + user.lastname\"\n  ></ta-user-logo>\n  }\n</div>\n",
			styles: [""],
			dependencies: [{
				kind: "component",
				type: UserLogoComponent,
				selector: "ta-user-logo",
				inputs: [
					"user",
					"size",
					"forcedSize",
					"defaultType",
					"shape",
					"tone"
				]
			}, {
				kind: "pipe",
				type: AsyncPipe,
				name: "async"
			}]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: UsersListComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-users-list",
			imports: [AsyncPipe, UserLogoComponent],
			template: "<div class=\"flex-row g-space-xs\">\n  @for (user of this.users() | async; track user.firstname + ' ' + user.lastname)\n  {\n  <ta-user-logo\n    [user]=\"user\"\n    size=\"md\"\n    defaultType=\"trigram\"\n    [attr.title]=\"user.firstname + ' ' + user.lastname\"\n  ></ta-user-logo>\n  }\n</div>\n"
		}]
	}],
	propDecorators: { users: [{
		type: i0.Input,
		args: [{
			isSignal: true,
			alias: "users",
			required: true
		}]
	}] }
});
var InlineProfileDataComponent = class InlineProfileDataComponent {
	constructor() {
		this.profile = input.required(...ngDevMode ? [{ debugName: "profile" }] : /* istanbul ignore next */ []);
		this.userLogo = input(void 0, ...ngDevMode ? [{ debugName: "userLogo" }] : /* istanbul ignore next */ []);
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: InlineProfileDataComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: InlineProfileDataComponent,
			isStandalone: true,
			selector: "ta-inline-profile-data",
			inputs: {
				profile: {
					classPropertyName: "profile",
					publicName: "profile",
					isSignal: true,
					isRequired: true,
					transformFunction: null
				},
				userLogo: {
					classPropertyName: "userLogo",
					publicName: "userLogo",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			ngImport: i0,
			template: "<div class=\"align-center\">\n  @if (this.userLogo(); as userLogoData) {\n  <div class=\"mr-space-xs\">\n    <ta-user-logo\n      [user]=\"userLogoData.user\"\n      [size]=\"userLogoData.size || 'md'\"\n    ></ta-user-logo>\n  </div>\n  }\n\n  <div class=\"text\">\n    @if (this.profile().title?.second) {\n    <div class=\"text\">\n      {{ this.profile().title?.second }}\n    </div>\n    } @if (this.profile().email) {\n    <div class=\"mail\">\n      {{ this.profile().email }}\n    </div>\n    }\n  </div>\n</div>\n",
			styles: [".mail{color:var(--ta-neutral-500);font-size:var(--ta-font-body-xs-default-size);font-weight:var(--ta-font-body-xs-default-weight);text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.text{font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight);text-overflow:ellipsis;white-space:nowrap;overflow:hidden}\n"],
			dependencies: [{
				kind: "component",
				type: UserLogoComponent,
				selector: "ta-user-logo",
				inputs: [
					"user",
					"size",
					"forcedSize",
					"defaultType",
					"shape",
					"tone"
				]
			}]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: InlineProfileDataComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-inline-profile-data",
			imports: [UserLogoComponent],
			template: "<div class=\"align-center\">\n  @if (this.userLogo(); as userLogoData) {\n  <div class=\"mr-space-xs\">\n    <ta-user-logo\n      [user]=\"userLogoData.user\"\n      [size]=\"userLogoData.size || 'md'\"\n    ></ta-user-logo>\n  </div>\n  }\n\n  <div class=\"text\">\n    @if (this.profile().title?.second) {\n    <div class=\"text\">\n      {{ this.profile().title?.second }}\n    </div>\n    } @if (this.profile().email) {\n    <div class=\"mail\">\n      {{ this.profile().email }}\n    </div>\n    }\n  </div>\n</div>\n",
			styles: [".mail{color:var(--ta-neutral-500);font-size:var(--ta-font-body-xs-default-size);font-weight:var(--ta-font-body-xs-default-weight);text-overflow:ellipsis;white-space:nowrap;overflow:hidden}.text{font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight);text-overflow:ellipsis;white-space:nowrap;overflow:hidden}\n"]
		}]
	}],
	propDecorators: {
		profile: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "profile",
				required: true
			}]
		}],
		userLogo: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "userLogo",
				required: false
			}]
		}]
	}
});
var BenefitItemComponent = class BenefitItemComponent {
	constructor() {
		this.type = input("success", ...ngDevMode ? [{ debugName: "type" }] : /* istanbul ignore next */ []);
		this.text = input("", ...ngDevMode ? [{ debugName: "text" }] : /* istanbul ignore next */ []);
		this.isInitialized = false;
	}
	cssClasses() {
		return [this.type()];
	}
	icon() {
		switch (this.type()) {
			case "success": return "check";
			case "warning": return "warning";
			case "alert": return "error";
			default: return "check";
		}
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: BenefitItemComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.1.0",
			version: "22.2.6",
			type: BenefitItemComponent,
			isStandalone: true,
			selector: "ta-benefit-item",
			inputs: {
				type: {
					classPropertyName: "type",
					publicName: "type",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				text: {
					classPropertyName: "text",
					publicName: "text",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			ngImport: i0,
			template: "<div class=\"benefit-item\" [ngClass]=\"this.cssClasses()\">\n  <ta-font-icon [name]=\"this.icon()\" class=\"benefit-icon\"></ta-font-icon>\n  <ta-text class=\"benefit-text\">\n    {{ this.text() }}\n  </ta-text>\n</div>\n",
			styles: [".benefit-item{display:flex;align-items:center;gap:var(--ta-space-sm);margin-bottom:var(--ta-space-sm);padding:var(--ta-space-xs) var(--ta-space-md);background-color:var(--ta-neutral-100);border-radius:var(--ta-radius-rounded);transition:all var(--ta-transition-fast)}.benefit-item.success{border-left:4px solid var(--ta-semantic-green)}.benefit-item.success .benefit-icon{color:var(--ta-semantic-green)}.benefit-item.success:hover{background-color:var(--ta-neutral-200)}.benefit-item.warning{border-left:4px solid var(--ta-semantic-orange)}.benefit-item.warning .benefit-icon{color:var(--ta-semantic-orange)}.benefit-item.warning:hover{background-color:var(--ta-neutral-200)}.benefit-item.error{border-left:4px solid var(--ta-semantic-red)}.benefit-item.error .benefit-icon{color:var(--ta-semantic-red)}.benefit-item.error:hover{background-color:var(--ta-neutral-200)}.benefit-item .benefit-icon{flex-shrink:0}.benefit-item .benefit-text{color:var(--ta-text-primary);font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight);flex:1}\n"],
			dependencies: [
				{
					kind: "directive",
					type: NgClass,
					selector: "[ngClass]",
					inputs: ["class", "ngClass"]
				},
				{
					kind: "component",
					type: FontIconComponent,
					selector: "ta-font-icon",
					inputs: ["name", "type"]
				},
				{
					kind: "component",
					type: TextComponent,
					selector: "ta-text",
					inputs: [
						"size",
						"isBold",
						"color"
					]
				}
			]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: BenefitItemComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-benefit-item",
			imports: [
				NgClass,
				FontIconComponent,
				TextComponent
			],
			template: "<div class=\"benefit-item\" [ngClass]=\"this.cssClasses()\">\n  <ta-font-icon [name]=\"this.icon()\" class=\"benefit-icon\"></ta-font-icon>\n  <ta-text class=\"benefit-text\">\n    {{ this.text() }}\n  </ta-text>\n</div>\n",
			styles: [".benefit-item{display:flex;align-items:center;gap:var(--ta-space-sm);margin-bottom:var(--ta-space-sm);padding:var(--ta-space-xs) var(--ta-space-md);background-color:var(--ta-neutral-100);border-radius:var(--ta-radius-rounded);transition:all var(--ta-transition-fast)}.benefit-item.success{border-left:4px solid var(--ta-semantic-green)}.benefit-item.success .benefit-icon{color:var(--ta-semantic-green)}.benefit-item.success:hover{background-color:var(--ta-neutral-200)}.benefit-item.warning{border-left:4px solid var(--ta-semantic-orange)}.benefit-item.warning .benefit-icon{color:var(--ta-semantic-orange)}.benefit-item.warning:hover{background-color:var(--ta-neutral-200)}.benefit-item.error{border-left:4px solid var(--ta-semantic-red)}.benefit-item.error .benefit-icon{color:var(--ta-semantic-red)}.benefit-item.error:hover{background-color:var(--ta-neutral-200)}.benefit-item .benefit-icon{flex-shrink:0}.benefit-item .benefit-text{color:var(--ta-text-primary);font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight);flex:1}\n"]
		}]
	}],
	propDecorators: {
		type: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "type",
				required: false
			}]
		}],
		text: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "text",
				required: false
			}]
		}]
	}
});
var AddressComponent = class AddressComponent {
	constructor() {
		this.address = input.required(...ngDevMode ? [{ debugName: "address" }] : /* istanbul ignore next */ []);
		this._locale = inject(LOCALE_ID);
		this.countryName = computed(() => {
			const country = this.address().country;
			return getCountryName(resolveCountryCode(country) ?? country, this._locale);
		}, ...ngDevMode ? [{ debugName: "countryName" }] : /* istanbul ignore next */ []);
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: AddressComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.1.0",
			version: "22.2.6",
			type: AddressComponent,
			isStandalone: true,
			selector: "ta-address",
			inputs: { address: {
				classPropertyName: "address",
				publicName: "address",
				isSignal: true,
				isRequired: true,
				transformFunction: null
			} },
			ngImport: i0,
			template: "<div>\n  {{ this.address().street }} {{ this.address().number }},\n  {{ this.address().zipCode }} {{ this.address().city }},\n  {{ this.countryName() }}\n</div>\n",
			styles: [".text{font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-default-weight)}.sm{font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight)}.xs{font-size:var(--ta-font-body-xs-default-size);font-weight:var(--ta-font-body-xs-default-weight)}.bold{font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-bold-weight)}\n"]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: AddressComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-address",
			standalone: true,
			template: "<div>\n  {{ this.address().street }} {{ this.address().number }},\n  {{ this.address().zipCode }} {{ this.address().city }},\n  {{ this.countryName() }}\n</div>\n",
			styles: [".text{font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-default-weight)}.sm{font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight)}.xs{font-size:var(--ta-font-body-xs-default-size);font-weight:var(--ta-font-body-xs-default-weight)}.bold{font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-bold-weight)}\n"]
		}]
	}],
	propDecorators: { address: [{
		type: i0.Input,
		args: [{
			isSignal: true,
			alias: "address",
			required: true
		}]
	}] }
});
var SwiperComponent = class SwiperComponent {
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: SwiperComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "14.0.0",
			version: "22.2.6",
			type: SwiperComponent,
			isStandalone: true,
			selector: "ta-swiper",
			ngImport: i0,
			template: "<div class=\"swiper-container\">\n  <ng-content></ng-content>\n</div>\n",
			styles: [".swiper-container{overflow-x:auto;white-space:nowrap;scroll-behavior:smooth}@media screen and (max-width:768px){.swiper-container{width:100%}}\n"],
			encapsulation: i0.ViewEncapsulation.None
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: SwiperComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-swiper",
			schemas: [CUSTOM_ELEMENTS_SCHEMA],
			encapsulation: ViewEncapsulation.None,
			imports: [],
			template: "<div class=\"swiper-container\">\n  <ng-content></ng-content>\n</div>\n",
			styles: [".swiper-container{overflow-x:auto;white-space:nowrap;scroll-behavior:smooth}@media screen and (max-width:768px){.swiper-container{width:100%}}\n"]
		}]
	}]
});
var LayoutContentComponent = class LayoutContentComponent {
	constructor() {
		this.autoHeight = input(false, ...ngDevMode ? [{ debugName: "autoHeight" }] : /* istanbul ignore next */ []);
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: LayoutContentComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.1.0",
			version: "22.2.6",
			type: LayoutContentComponent,
			isStandalone: true,
			selector: "ta-layout-content",
			inputs: { autoHeight: {
				classPropertyName: "autoHeight",
				publicName: "autoHeight",
				isSignal: true,
				isRequired: false,
				transformFunction: null
			} },
			ngImport: i0,
			template: "<div class=\"layout-content\" [class.auto]=\"this.autoHeight()\">\n  <ng-content></ng-content>\n</div>\n",
			styles: [".layout-content{position:relative;margin:var(--ta-space-sm);min-height:calc(100vh - 80px)}.layout-content.auto{min-height:auto;margin:0}\n"]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: LayoutContentComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-layout-content",
			standalone: true,
			template: "<div class=\"layout-content\" [class.auto]=\"this.autoHeight()\">\n  <ng-content></ng-content>\n</div>\n",
			styles: [".layout-content{position:relative;margin:var(--ta-space-sm);min-height:calc(100vh - 80px)}.layout-content.auto{min-height:auto;margin:0}\n"]
		}]
	}],
	ctorParameters: () => [],
	propDecorators: { autoHeight: [{
		type: i0.Input,
		args: [{
			isSignal: true,
			alias: "autoHeight",
			required: false
		}]
	}] }
});
var LayoutTitleComponent = class LayoutTitleComponent {
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: LayoutTitleComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "14.0.0",
			version: "22.2.6",
			type: LayoutTitleComponent,
			isStandalone: true,
			selector: "ta-layout-title",
			ngImport: i0,
			template: "<div class=\"title\">\n  <ng-content></ng-content>\n</div>\n",
			styles: [".title{padding:0 var(--ta-space-sm)}\n"]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: LayoutTitleComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-layout-title",
			standalone: true,
			template: "<div class=\"title\">\n  <ng-content></ng-content>\n</div>\n",
			styles: [".title{padding:0 var(--ta-space-sm)}\n"]
		}]
	}]
});
var LayoutFullPanelComponent = class LayoutFullPanelComponent extends TaBaseComponent {
	constructor() {
		super();
		this.width = input("400px", ...ngDevMode ? [{ debugName: "width" }] : /* istanbul ignore next */ []);
		this.title = input("", ...ngDevMode ? [{ debugName: "title" }] : /* istanbul ignore next */ []);
		this.closeEvent = output();
		TaTranslationUI.getInstance();
	}
	askClose() {
		this.closeEvent.emit();
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: LayoutFullPanelComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.1.0",
			version: "22.2.6",
			type: LayoutFullPanelComponent,
			isStandalone: true,
			selector: "ta-layout-full-panel",
			inputs: {
				width: {
					classPropertyName: "width",
					publicName: "width",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				title: {
					classPropertyName: "title",
					publicName: "title",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			outputs: { closeEvent: "closeEvent" },
			usesInheritance: true,
			ngImport: i0,
			template: "<div class=\"side-panel-background\" (click)=\"this.askClose()\"></div>\n<div class=\"side-panel\" [style.width]=\"this.width()\">\n\n  <div class=\"side-panel-header\">\n    <ta-title [level]=\"3\" [isBold]=\"true\">{{ this.title() | translate }}</ta-title>\n    <div class=\"side-panel-close\" (click)=\"this.askClose()\">\n      <ta-font-icon name=\"close\"></ta-font-icon>\n    </div>\n  </div>\n\n  <div class=\"side-panel-content\">\n    <ng-content select=\"[panel-content]\"></ng-content>\n  </div>\n\n  <div class=\"side-panel-footer\">\n    <ng-content select=\"[panel-footer]\"></ng-content>\n  </div>\n\n</div>\n",
			styles: [".side-panel-background{position:fixed;inset:0;z-index:999;opacity:.5;background-color:var(--ta-surface-invert)}.side-panel{position:fixed;top:0;right:0;max-width:100%;height:100vh;background-color:var(--ta-surface-primary);box-shadow:var(--ta-shadow-black-md);z-index:1000;overflow:hidden;display:flex;flex-direction:column}.side-panel-header{display:flex;flex-direction:row;justify-content:space-between;align-items:center;flex-shrink:0;padding:var(--ta-space-md);border-bottom:1px solid var(--ta-border-secondary)}.side-panel-header .side-panel-close{cursor:pointer;color:var(--ta-icon-primary)}.side-panel-content{flex:1;overflow-y:auto;padding:var(--ta-space-md)}.side-panel-footer{flex-shrink:0;padding:var(--ta-space-md);border-top:1px solid var(--ta-border-secondary);display:flex;flex-direction:row;justify-content:flex-end;gap:var(--ta-space-sm)}.side-panel-footer:empty{display:none}\n"],
			dependencies: [
				{
					kind: "component",
					type: FontIconComponent,
					selector: "ta-font-icon",
					inputs: ["name", "type"]
				},
				{
					kind: "ngmodule",
					type: TranslateModule
				},
				{
					kind: "component",
					type: TitleComponent,
					selector: "ta-title",
					inputs: [
						"level",
						"isTheme",
						"isBold",
						"icon"
					]
				},
				{
					kind: "pipe",
					type: i1$3.TranslatePipe,
					name: "translate"
				}
			]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: LayoutFullPanelComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-layout-full-panel",
			imports: [
				FontIconComponent,
				TranslateModule,
				TitleComponent
			],
			template: "<div class=\"side-panel-background\" (click)=\"this.askClose()\"></div>\n<div class=\"side-panel\" [style.width]=\"this.width()\">\n\n  <div class=\"side-panel-header\">\n    <ta-title [level]=\"3\" [isBold]=\"true\">{{ this.title() | translate }}</ta-title>\n    <div class=\"side-panel-close\" (click)=\"this.askClose()\">\n      <ta-font-icon name=\"close\"></ta-font-icon>\n    </div>\n  </div>\n\n  <div class=\"side-panel-content\">\n    <ng-content select=\"[panel-content]\"></ng-content>\n  </div>\n\n  <div class=\"side-panel-footer\">\n    <ng-content select=\"[panel-footer]\"></ng-content>\n  </div>\n\n</div>\n",
			styles: [".side-panel-background{position:fixed;inset:0;z-index:999;opacity:.5;background-color:var(--ta-surface-invert)}.side-panel{position:fixed;top:0;right:0;max-width:100%;height:100vh;background-color:var(--ta-surface-primary);box-shadow:var(--ta-shadow-black-md);z-index:1000;overflow:hidden;display:flex;flex-direction:column}.side-panel-header{display:flex;flex-direction:row;justify-content:space-between;align-items:center;flex-shrink:0;padding:var(--ta-space-md);border-bottom:1px solid var(--ta-border-secondary)}.side-panel-header .side-panel-close{cursor:pointer;color:var(--ta-icon-primary)}.side-panel-content{flex:1;overflow-y:auto;padding:var(--ta-space-md)}.side-panel-footer{flex-shrink:0;padding:var(--ta-space-md);border-top:1px solid var(--ta-border-secondary);display:flex;flex-direction:row;justify-content:flex-end;gap:var(--ta-space-sm)}.side-panel-footer:empty{display:none}\n"]
		}]
	}],
	ctorParameters: () => [],
	propDecorators: {
		width: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "width",
				required: false
			}]
		}],
		title: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "title",
				required: false
			}]
		}],
		closeEvent: [{
			type: i0.Output,
			args: ["closeEvent"]
		}]
	}
});
var LayoutFlexComponent = class LayoutFlexComponent extends TaBaseComponent {
	constructor() {
		super();
		this.allowClose = input(false, ...ngDevMode ? [{ debugName: "allowClose" }] : /* istanbul ignore next */ []);
		this.view = signal([
			"left",
			"right",
			"center"
		], ...ngDevMode ? [{ debugName: "view" }] : /* istanbul ignore next */ []);
		this._registerSubscription(this.breakpoints.isLessThanLG$.subscribe((value) => {
			if (value) this.view.set(["left"]);
			else this.view.set([
				"left",
				"right",
				"center"
			]);
		}));
	}
	state(panel) {
		if (!this.onlyOne()) return "classic";
		return this.has(panel) ? "disabled" : "classic";
	}
	onlyOne() {
		return this.view().length === 1;
	}
	has(panel) {
		return this.view().includes(panel);
	}
	toggle(panel) {
		this.view.update((view) => view.includes(panel) ? view.filter((v) => v !== panel) : [...view, panel]);
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: LayoutFlexComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: LayoutFlexComponent,
			isStandalone: true,
			selector: "ta-layout-flex",
			inputs: { allowClose: {
				classPropertyName: "allowClose",
				publicName: "allowClose",
				isSignal: true,
				isRequired: false,
				transformFunction: null
			} },
			usesInheritance: true,
			ngImport: i0,
			template: "@if (this.breakpoints.isTablette$ | async) {\n  <div class=\"mobile-control full-width\">\n    <div class=\"space-between\">\n      <ta-button (action)=\"this.toggle('center')\" type=\"secondary\" [options]=\"{ circular: 'small' }\">\n        <ta-font-icon name=\"mail\" size=\"sm\"></ta-font-icon>\n      </ta-button>\n      <ta-button (action)=\"this.toggle('right')\" type=\"secondary\" [options]=\"{ circular: 'small' }\">\n        <ta-font-icon name=\"task-todo\" size=\"sm\"></ta-font-icon>\n      </ta-button>\n    </div>\n  </div>\n}\n<div class=\"flex-container\">\n  <div class=\"main\">\n    <div class=\"left\">\n      @if (this.allowClose()) {\n        <div class=\"control\">\n          @if (this.has('left')) {\n            <ng-content select=\"[header-left]\"></ng-content>\n          }\n          <ta-button\n            (action)=\"this.toggle('left')\"\n            [style]=\"'secondary'\"\n            [options]=\"{ circular: 'small' }\"\n            [state]=\"this.state('left')\"\n          >\n            @if (this.has('left')) {\n              <ta-font-icon name=\"expand-horizontal\" size=\"sm\"></ta-font-icon>\n            } @else {\n              <ta-font-icon name=\"collapse-horizontal\" size=\"sm\"></ta-font-icon>\n            }\n          </ta-button>\n        </div>\n      }\n      @if (this.has('left')) {\n        <div class=\"content\">\n          <ng-template [ngTemplateOutlet]=\"leftTemplate\"></ng-template>\n        </div>\n      }\n    </div>\n\n    <div class=\"center\">\n      @if (this.allowClose()) {\n        <div class=\"control\">\n          @if (this.has('center')) {\n            <ng-content select=\"[header-center]\"></ng-content>\n          }\n          <ta-button\n            (action)=\"this.toggle('center')\"\n            [style]=\"'secondary'\"\n            [options]=\"{ circular: 'small' }\"\n            [state]=\"this.state('center')\"\n          >\n            @if (this.has('center')) {\n              <ta-font-icon name=\"expand-horizontal\" size=\"sm\"></ta-font-icon>\n            } @else {\n              <ta-font-icon name=\"collapse-horizontal\" size=\"sm\"></ta-font-icon>\n            }\n          </ta-button>\n        </div>\n      }\n      @if (this.has('center') && (this.breakpoints.isTablette$ | async) !== true) {\n        <div class=\"content\">\n          <ng-template [ngTemplateOutlet]=\"centerTemplate\"></ng-template>\n        </div>\n      }\n    </div>\n  </div>\n\n  @if ((this.breakpoints.isTablette$ | async) !== true) {\n    <div class=\"second\">\n      <div class=\"right\">\n        @if (this.allowClose()) {\n          <div class=\"control\">\n            @if (this.has('right')) {\n              <ng-content select=\"[header-right]\"></ng-content>\n            }\n            <ta-button\n              (action)=\"this.toggle('right')\"\n              [style]=\"'secondary'\"\n              [options]=\"{ circular: 'small' }\"\n              [state]=\"this.state('right')\"\n            >\n              @if (this.has('right')) {\n                <ta-font-icon name=\"expand-horizontal\" size=\"sm\"></ta-font-icon>\n              } @else {\n                <ta-font-icon name=\"collapse-horizontal\" size=\"sm\"></ta-font-icon>\n              }\n            </ta-button>\n          </div>\n        }\n        @if (this.has('right')) {\n          <div class=\"content\">\n            <ng-template [ngTemplateOutlet]=\"rightTemplate\"></ng-template>\n          </div>\n        }\n      </div>\n    </div>\n  }\n</div>\n\n@if (this.breakpoints.isTablette$ | async) {\n  @if (this.has('center')) {\n    <ta-layout-full-panel (closeEvent)=\"this.toggle('center')\" width=\"100%\">\n      <ng-template [ngTemplateOutlet]=\"centerTemplate\"></ng-template>\n    </ta-layout-full-panel>\n  }\n  @if (this.has('right')) {\n    <ta-layout-full-panel (closeEvent)=\"this.toggle('right')\">\n      <div class=\"full-width\">\n        <ng-template [ngTemplateOutlet]=\"rightTemplate\"></ng-template>\n      </div>\n    </ta-layout-full-panel>\n  }\n}\n\n<ng-template #leftTemplate>\n  <ng-content select=\"[left]\"></ng-content>\n</ng-template>\n\n<ng-template #centerTemplate>\n  <ng-content select=\"[center]\"></ng-content>\n</ng-template>\n\n<ng-template #rightTemplate>\n  <ng-content select=\"[right]\"></ng-content>\n</ng-template>\n",
			styles: [".flex-container{display:flex;flex-direction:row}.main{display:flex;flex-direction:column;width:100%}.main .left,.main .center{width:100%}.main .center{border-top:1px solid var(--ta-border-primary);padding-top:var(--ta-space-md)}@media screen and (min-width:1400px){.main{display:flex;flex-direction:row}.main .left,.main .center{width:50%}.main .center{border-top:none;padding-top:none;border-left:1px solid var(--ta-border-primary)}}.second{display:flex;border-left:1px solid var(--ta-border-primary)}.second .right{max-width:300px}\n"],
			dependencies: [
				{
					kind: "directive",
					type: NgTemplateOutlet,
					selector: "[ngTemplateOutlet]",
					inputs: [
						"ngTemplateOutletContext",
						"ngTemplateOutlet",
						"ngTemplateOutletInjector"
					]
				},
				{
					kind: "component",
					type: FontIconComponent,
					selector: "ta-font-icon",
					inputs: ["name", "type"]
				},
				{
					kind: "component",
					type: ButtonComponent,
					selector: "ta-button",
					inputs: [
						"state",
						"type",
						"size",
						"icon",
						"options",
						"stopPropagationActivation"
					],
					outputs: ["action"]
				},
				{
					kind: "component",
					type: LayoutFullPanelComponent,
					selector: "ta-layout-full-panel",
					inputs: ["width", "title"],
					outputs: ["closeEvent"]
				},
				{
					kind: "pipe",
					type: AsyncPipe,
					name: "async"
				}
			]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: LayoutFlexComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-layout-flex",
			imports: [
				NgTemplateOutlet,
				AsyncPipe,
				FontIconComponent,
				ButtonComponent,
				LayoutFullPanelComponent
			],
			template: "@if (this.breakpoints.isTablette$ | async) {\n  <div class=\"mobile-control full-width\">\n    <div class=\"space-between\">\n      <ta-button (action)=\"this.toggle('center')\" type=\"secondary\" [options]=\"{ circular: 'small' }\">\n        <ta-font-icon name=\"mail\" size=\"sm\"></ta-font-icon>\n      </ta-button>\n      <ta-button (action)=\"this.toggle('right')\" type=\"secondary\" [options]=\"{ circular: 'small' }\">\n        <ta-font-icon name=\"task-todo\" size=\"sm\"></ta-font-icon>\n      </ta-button>\n    </div>\n  </div>\n}\n<div class=\"flex-container\">\n  <div class=\"main\">\n    <div class=\"left\">\n      @if (this.allowClose()) {\n        <div class=\"control\">\n          @if (this.has('left')) {\n            <ng-content select=\"[header-left]\"></ng-content>\n          }\n          <ta-button\n            (action)=\"this.toggle('left')\"\n            [style]=\"'secondary'\"\n            [options]=\"{ circular: 'small' }\"\n            [state]=\"this.state('left')\"\n          >\n            @if (this.has('left')) {\n              <ta-font-icon name=\"expand-horizontal\" size=\"sm\"></ta-font-icon>\n            } @else {\n              <ta-font-icon name=\"collapse-horizontal\" size=\"sm\"></ta-font-icon>\n            }\n          </ta-button>\n        </div>\n      }\n      @if (this.has('left')) {\n        <div class=\"content\">\n          <ng-template [ngTemplateOutlet]=\"leftTemplate\"></ng-template>\n        </div>\n      }\n    </div>\n\n    <div class=\"center\">\n      @if (this.allowClose()) {\n        <div class=\"control\">\n          @if (this.has('center')) {\n            <ng-content select=\"[header-center]\"></ng-content>\n          }\n          <ta-button\n            (action)=\"this.toggle('center')\"\n            [style]=\"'secondary'\"\n            [options]=\"{ circular: 'small' }\"\n            [state]=\"this.state('center')\"\n          >\n            @if (this.has('center')) {\n              <ta-font-icon name=\"expand-horizontal\" size=\"sm\"></ta-font-icon>\n            } @else {\n              <ta-font-icon name=\"collapse-horizontal\" size=\"sm\"></ta-font-icon>\n            }\n          </ta-button>\n        </div>\n      }\n      @if (this.has('center') && (this.breakpoints.isTablette$ | async) !== true) {\n        <div class=\"content\">\n          <ng-template [ngTemplateOutlet]=\"centerTemplate\"></ng-template>\n        </div>\n      }\n    </div>\n  </div>\n\n  @if ((this.breakpoints.isTablette$ | async) !== true) {\n    <div class=\"second\">\n      <div class=\"right\">\n        @if (this.allowClose()) {\n          <div class=\"control\">\n            @if (this.has('right')) {\n              <ng-content select=\"[header-right]\"></ng-content>\n            }\n            <ta-button\n              (action)=\"this.toggle('right')\"\n              [style]=\"'secondary'\"\n              [options]=\"{ circular: 'small' }\"\n              [state]=\"this.state('right')\"\n            >\n              @if (this.has('right')) {\n                <ta-font-icon name=\"expand-horizontal\" size=\"sm\"></ta-font-icon>\n              } @else {\n                <ta-font-icon name=\"collapse-horizontal\" size=\"sm\"></ta-font-icon>\n              }\n            </ta-button>\n          </div>\n        }\n        @if (this.has('right')) {\n          <div class=\"content\">\n            <ng-template [ngTemplateOutlet]=\"rightTemplate\"></ng-template>\n          </div>\n        }\n      </div>\n    </div>\n  }\n</div>\n\n@if (this.breakpoints.isTablette$ | async) {\n  @if (this.has('center')) {\n    <ta-layout-full-panel (closeEvent)=\"this.toggle('center')\" width=\"100%\">\n      <ng-template [ngTemplateOutlet]=\"centerTemplate\"></ng-template>\n    </ta-layout-full-panel>\n  }\n  @if (this.has('right')) {\n    <ta-layout-full-panel (closeEvent)=\"this.toggle('right')\">\n      <div class=\"full-width\">\n        <ng-template [ngTemplateOutlet]=\"rightTemplate\"></ng-template>\n      </div>\n    </ta-layout-full-panel>\n  }\n}\n\n<ng-template #leftTemplate>\n  <ng-content select=\"[left]\"></ng-content>\n</ng-template>\n\n<ng-template #centerTemplate>\n  <ng-content select=\"[center]\"></ng-content>\n</ng-template>\n\n<ng-template #rightTemplate>\n  <ng-content select=\"[right]\"></ng-content>\n</ng-template>\n",
			styles: [".flex-container{display:flex;flex-direction:row}.main{display:flex;flex-direction:column;width:100%}.main .left,.main .center{width:100%}.main .center{border-top:1px solid var(--ta-border-primary);padding-top:var(--ta-space-md)}@media screen and (min-width:1400px){.main{display:flex;flex-direction:row}.main .left,.main .center{width:50%}.main .center{border-top:none;padding-top:none;border-left:1px solid var(--ta-border-primary)}}.second{display:flex;border-left:1px solid var(--ta-border-primary)}.second .right{max-width:300px}\n"]
		}]
	}],
	ctorParameters: () => [],
	propDecorators: { allowClose: [{
		type: i0.Input,
		args: [{
			isSignal: true,
			alias: "allowClose",
			required: false
		}]
	}] }
});
var LayoutHeaderComponent = class LayoutHeaderComponent {
	constructor() {}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: LayoutHeaderComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "14.0.0",
			version: "22.2.6",
			type: LayoutHeaderComponent,
			isStandalone: true,
			selector: "ta-layout-header",
			ngImport: i0,
			template: "<div class=\"header\">\n  <ng-content></ng-content>\n</div>\n",
			styles: ["@media screen and (max-width:767px){.header{color:var(--ta-text-primary);padding:var(--ta-space-sm)}}\n"]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: LayoutHeaderComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-layout-header",
			standalone: true,
			template: "<div class=\"header\">\n  <ng-content></ng-content>\n</div>\n",
			styles: ["@media screen and (max-width:767px){.header{color:var(--ta-text-primary);padding:var(--ta-space-sm)}}\n"]
		}]
	}],
	ctorParameters: () => []
});
var LayoutHeaderDefaultComponent = class LayoutHeaderDefaultComponent extends TaBaseComponent {
	constructor() {
		super();
		this.showBack = input(true, ...ngDevMode ? [{ debugName: "showBack" }] : /* istanbul ignore next */ []);
		this.menuTemplate = input(void 0, ...ngDevMode ? [{ debugName: "menuTemplate" }] : /* istanbul ignore next */ []);
		this.title = input(void 0, ...ngDevMode ? [{ debugName: "title" }] : /* istanbul ignore next */ []);
		this.backEvent = output();
		TaTranslationUI.getInstance();
	}
	showBackAction() {
		this._location.back();
		this.backEvent.emit();
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: LayoutHeaderDefaultComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: LayoutHeaderDefaultComponent,
			isStandalone: true,
			selector: "ta-layout-header-default",
			inputs: {
				showBack: {
					classPropertyName: "showBack",
					publicName: "showBack",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				menuTemplate: {
					classPropertyName: "menuTemplate",
					publicName: "menuTemplate",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				title: {
					classPropertyName: "title",
					publicName: "title",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			outputs: { backEvent: "backEvent" },
			usesInheritance: true,
			ngImport: i0,
			template: "<div class=\"icons space-between\">\n  <div class=\"back\">\n    @if (this.showBack()) {\n      <ta-font-icon class=\"close\" (click)=\"this.showBackAction()\" name=\"arrow-big-left\" type=\"md\"> </ta-font-icon>\n    }\n  </div>\n\n  <div class=\"title\">\n    @if (this.title()) {\n      {{ this.title() ?? '' | translate }}\n    }\n  </div>\n\n  <div class=\"more\" [matMenuTriggerFor]=\"menu\">\n    @if (this.menuTemplate()) {\n      <ta-font-icon class=\"more\" name=\"more\" type=\"md\"></ta-font-icon>\n    }\n  </div>\n</div>\n\n<mat-menu #menu=\"matMenu\">\n  @if (this.menuTemplate()) {\n    <ng-container [ngTemplateOutlet]=\"this.menuTemplate() ?? null\" [ngTemplateOutletContext]=\"{ element: menu }\"></ng-container>\n  }\n</mat-menu>\n",
			styles: [".more,.back{width:32px}.icons{-webkit-user-select:none;user-select:none}.icons .back{text-align:left}.icons .title{margin:auto;font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-bold-weight);text-align:center}.icons .more{text-align:right}ta-font-icon{padding:var(--ta-space-xs);cursor:pointer;display:block}\n"],
			dependencies: [
				{
					kind: "directive",
					type: NgTemplateOutlet,
					selector: "[ngTemplateOutlet]",
					inputs: [
						"ngTemplateOutletContext",
						"ngTemplateOutlet",
						"ngTemplateOutletInjector"
					]
				},
				{
					kind: "component",
					type: FontIconComponent,
					selector: "ta-font-icon",
					inputs: ["name", "type"]
				},
				{
					kind: "ngmodule",
					type: TranslateModule
				},
				{
					kind: "ngmodule",
					type: MatMenuModule
				},
				{
					kind: "component",
					type: i1$1.MatMenu,
					selector: "mat-menu",
					inputs: [
						"backdropClass",
						"aria-label",
						"aria-labelledby",
						"aria-describedby",
						"xPosition",
						"yPosition",
						"overlapTrigger",
						"hasBackdrop",
						"class",
						"classList"
					],
					outputs: ["closed", "close"],
					exportAs: ["matMenu"]
				},
				{
					kind: "directive",
					type: i1$1.MatMenuTrigger,
					selector: "[mat-menu-trigger-for], [matMenuTriggerFor]",
					inputs: [
						"mat-menu-trigger-for",
						"matMenuTriggerFor",
						"matMenuTriggerData",
						"matMenuTriggerRestoreFocus"
					],
					outputs: [
						"menuOpened",
						"onMenuOpen",
						"menuClosed",
						"onMenuClose"
					],
					exportAs: ["matMenuTrigger"]
				},
				{
					kind: "pipe",
					type: i1$3.TranslatePipe,
					name: "translate"
				}
			]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: LayoutHeaderDefaultComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-layout-header-default",
			imports: [
				NgTemplateOutlet,
				FontIconComponent,
				TranslateModule,
				MatMenuModule
			],
			template: "<div class=\"icons space-between\">\n  <div class=\"back\">\n    @if (this.showBack()) {\n      <ta-font-icon class=\"close\" (click)=\"this.showBackAction()\" name=\"arrow-big-left\" type=\"md\"> </ta-font-icon>\n    }\n  </div>\n\n  <div class=\"title\">\n    @if (this.title()) {\n      {{ this.title() ?? '' | translate }}\n    }\n  </div>\n\n  <div class=\"more\" [matMenuTriggerFor]=\"menu\">\n    @if (this.menuTemplate()) {\n      <ta-font-icon class=\"more\" name=\"more\" type=\"md\"></ta-font-icon>\n    }\n  </div>\n</div>\n\n<mat-menu #menu=\"matMenu\">\n  @if (this.menuTemplate()) {\n    <ng-container [ngTemplateOutlet]=\"this.menuTemplate() ?? null\" [ngTemplateOutletContext]=\"{ element: menu }\"></ng-container>\n  }\n</mat-menu>\n",
			styles: [".more,.back{width:32px}.icons{-webkit-user-select:none;user-select:none}.icons .back{text-align:left}.icons .title{margin:auto;font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-bold-weight);text-align:center}.icons .more{text-align:right}ta-font-icon{padding:var(--ta-space-xs);cursor:pointer;display:block}\n"]
		}]
	}],
	ctorParameters: () => [],
	propDecorators: {
		showBack: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "showBack",
				required: false
			}]
		}],
		menuTemplate: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "menuTemplate",
				required: false
			}]
		}],
		title: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "title",
				required: false
			}]
		}],
		backEvent: [{
			type: i0.Output,
			args: ["backEvent"]
		}]
	}
});
var TaModalComponent = class TaModalComponent extends TaBaseComponent {
	constructor() {
		super();
		this.open = input.required(...ngDevMode ? [{ debugName: "open" }] : /* istanbul ignore next */ []);
		this.size = input(void 0, ...ngDevMode ? [{ debugName: "size" }] : /* istanbul ignore next */ []);
		this.title = input("", ...ngDevMode ? [{ debugName: "title" }] : /* istanbul ignore next */ []);
		this.overline = input("", ...ngDevMode ? [{ debugName: "overline" }] : /* istanbul ignore next */ []);
		this.tone = input("surface", ...ngDevMode ? [{ debugName: "tone" }] : /* istanbul ignore next */ []);
		this.showClose = input(true, ...ngDevMode ? [{ debugName: "showClose" }] : /* istanbul ignore next */ []);
		this.closeOnBackdrop = input(true, ...ngDevMode ? [{ debugName: "closeOnBackdrop" }] : /* istanbul ignore next */ []);
		this.contentFit = input(false, ...ngDevMode ? [{ debugName: "contentFit" }] : /* istanbul ignore next */ []);
		this.closeEvent = output();
		TaTranslationUI.getInstance();
	}
	containerClass() {
		const classes = [];
		const s = this.size();
		if (s) classes.push(`ta-modal--${s}`);
		if (this.contentFit()) classes.push("ta-modal--fit");
		classes.push(`ta-modal--tone-${this.tone()}`);
		return classes.join(" ");
	}
	close() {
		this.closeEvent.emit();
	}
	onBackdropClick() {
		if (this.closeOnBackdrop()) this.close();
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaModalComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: TaModalComponent,
			isStandalone: true,
			selector: "ta-modal",
			inputs: {
				open: {
					classPropertyName: "open",
					publicName: "open",
					isSignal: true,
					isRequired: true,
					transformFunction: null
				},
				size: {
					classPropertyName: "size",
					publicName: "size",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				title: {
					classPropertyName: "title",
					publicName: "title",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				overline: {
					classPropertyName: "overline",
					publicName: "overline",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				tone: {
					classPropertyName: "tone",
					publicName: "tone",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				showClose: {
					classPropertyName: "showClose",
					publicName: "showClose",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				closeOnBackdrop: {
					classPropertyName: "closeOnBackdrop",
					publicName: "closeOnBackdrop",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				contentFit: {
					classPropertyName: "contentFit",
					publicName: "contentFit",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			outputs: { closeEvent: "closeEvent" },
			usesInheritance: true,
			ngImport: i0,
			template: "@if (this.open()) {\n  <div class=\"ta-modal-backdrop\" (click)=\"this.onBackdropClick()\"></div>\n  <div class=\"ta-modal-container\" [class]=\"this.containerClass()\">\n    <div class=\"ta-modal-header\">\n      <div class=\"ta-modal-heading\">\n        @if (this.overline()) {\n          <ta-overline size=\"sm\" [tone]=\"this.tone() === 'brand' ? 'highlight' : 'muted'\">\n            {{ this.overline() }}\n          </ta-overline>\n        }\n        <ta-title [level]=\"3\">{{ this.title() }}</ta-title>\n      </div>\n\n      <ng-content select=\"[modal-header-action]\"></ng-content>\n      @if (this.showClose()) {\n        <div class=\"ta-modal-close\" (click)=\"this.close()\">\n          <ta-font-icon name=\"close\"></ta-font-icon>\n        </div>\n      }\n    </div>\n\n    <div class=\"ta-modal-content\" [class.ta-modal-content--fit]=\"this.contentFit()\">\n      <ng-content select=\"[modal-content]\"></ng-content>\n    </div>\n\n    <div class=\"ta-modal-footer\">\n      <ng-content select=\"[modal-footer]\"></ng-content>\n    </div>\n  </div>\n}\n",
			styles: [".ta-modal-backdrop{position:fixed;inset:0;z-index:999;opacity:.5;background-color:var(--ta-surface-invert)}.ta-modal-container{position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);z-index:1000;background-color:var(--ta-surface-primary);border-radius:var(--ta-radius-panel);box-shadow:var(--ta-shadow-black-lg);display:flex;flex-direction:column;max-width:90vw;max-height:85vh;overflow:hidden}.ta-modal-container.ta-modal--fullscreen{width:100vw;height:100dvh;max-width:100vw;max-height:100dvh;border-radius:0;top:0;left:0;transform:none}.ta-modal-container.ta-modal--large{width:900px;--ta-modal-height: 85vh;max-height:85vh}.ta-modal-container.ta-modal--medium{width:600px;--ta-modal-height: 80vh;max-height:80vh}.ta-modal-container.ta-modal--small{width:400px;--ta-modal-height: 70vh;max-height:70vh}.ta-modal-container.ta-modal--fit{height:var(--ta-modal-height, 85vh)}.ta-modal-header{display:flex;flex-direction:row;justify-content:space-between;align-items:flex-start;flex-shrink:0;gap:var(--ta-space-md);padding:var(--ta-space-md);border-bottom:1px solid var(--ta-border-secondary)}.ta-modal-header .ta-modal-close{cursor:pointer;color:var(--ta-icon-primary)}.ta-modal-heading{display:flex;flex-direction:column;gap:var(--ta-space-sm);min-width:0}.ta-modal--tone-brand{background-color:var(--ta-surface-ground)}.ta-modal--tone-brand .ta-modal-header{padding:var(--ta-components-header-padding-vertical) var(--ta-components-header-padding-horizontal);border-bottom:none;background-color:var(--ta-components-header-background);color:var(--ta-components-header-color)}.ta-modal--tone-brand .ta-modal-close{color:var(--ta-text-invert-primary)}.ta-modal-content{flex:1;overflow-y:auto;padding:var(--ta-space-md)}.ta-modal-content--fit{overflow:hidden;display:flex;flex-direction:column;padding:0;min-height:0}.ta-modal-footer{flex-shrink:0;padding:var(--ta-space-md);border-top:1px solid var(--ta-border-secondary);display:flex;flex-direction:row;justify-content:flex-end;gap:var(--ta-space-sm)}.ta-modal-footer>[modal-footer]{display:flex;flex-direction:row;flex-wrap:wrap;justify-content:flex-end;gap:var(--ta-space-sm)}.ta-modal-footer:empty{display:none}\n"],
			dependencies: [
				{
					kind: "component",
					type: FontIconComponent,
					selector: "ta-font-icon",
					inputs: ["name", "type"]
				},
				{
					kind: "component",
					type: OverlineComponent,
					selector: "ta-overline",
					inputs: ["tone", "size"]
				},
				{
					kind: "component",
					type: TitleComponent,
					selector: "ta-title",
					inputs: [
						"level",
						"isTheme",
						"isBold",
						"icon"
					]
				}
			],
			encapsulation: i0.ViewEncapsulation.None
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: TaModalComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-modal",
			encapsulation: ViewEncapsulation.None,
			imports: [
				FontIconComponent,
				OverlineComponent,
				TitleComponent
			],
			template: "@if (this.open()) {\n  <div class=\"ta-modal-backdrop\" (click)=\"this.onBackdropClick()\"></div>\n  <div class=\"ta-modal-container\" [class]=\"this.containerClass()\">\n    <div class=\"ta-modal-header\">\n      <div class=\"ta-modal-heading\">\n        @if (this.overline()) {\n          <ta-overline size=\"sm\" [tone]=\"this.tone() === 'brand' ? 'highlight' : 'muted'\">\n            {{ this.overline() }}\n          </ta-overline>\n        }\n        <ta-title [level]=\"3\">{{ this.title() }}</ta-title>\n      </div>\n\n      <ng-content select=\"[modal-header-action]\"></ng-content>\n      @if (this.showClose()) {\n        <div class=\"ta-modal-close\" (click)=\"this.close()\">\n          <ta-font-icon name=\"close\"></ta-font-icon>\n        </div>\n      }\n    </div>\n\n    <div class=\"ta-modal-content\" [class.ta-modal-content--fit]=\"this.contentFit()\">\n      <ng-content select=\"[modal-content]\"></ng-content>\n    </div>\n\n    <div class=\"ta-modal-footer\">\n      <ng-content select=\"[modal-footer]\"></ng-content>\n    </div>\n  </div>\n}\n",
			styles: [".ta-modal-backdrop{position:fixed;inset:0;z-index:999;opacity:.5;background-color:var(--ta-surface-invert)}.ta-modal-container{position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);z-index:1000;background-color:var(--ta-surface-primary);border-radius:var(--ta-radius-panel);box-shadow:var(--ta-shadow-black-lg);display:flex;flex-direction:column;max-width:90vw;max-height:85vh;overflow:hidden}.ta-modal-container.ta-modal--fullscreen{width:100vw;height:100dvh;max-width:100vw;max-height:100dvh;border-radius:0;top:0;left:0;transform:none}.ta-modal-container.ta-modal--large{width:900px;--ta-modal-height: 85vh;max-height:85vh}.ta-modal-container.ta-modal--medium{width:600px;--ta-modal-height: 80vh;max-height:80vh}.ta-modal-container.ta-modal--small{width:400px;--ta-modal-height: 70vh;max-height:70vh}.ta-modal-container.ta-modal--fit{height:var(--ta-modal-height, 85vh)}.ta-modal-header{display:flex;flex-direction:row;justify-content:space-between;align-items:flex-start;flex-shrink:0;gap:var(--ta-space-md);padding:var(--ta-space-md);border-bottom:1px solid var(--ta-border-secondary)}.ta-modal-header .ta-modal-close{cursor:pointer;color:var(--ta-icon-primary)}.ta-modal-heading{display:flex;flex-direction:column;gap:var(--ta-space-sm);min-width:0}.ta-modal--tone-brand{background-color:var(--ta-surface-ground)}.ta-modal--tone-brand .ta-modal-header{padding:var(--ta-components-header-padding-vertical) var(--ta-components-header-padding-horizontal);border-bottom:none;background-color:var(--ta-components-header-background);color:var(--ta-components-header-color)}.ta-modal--tone-brand .ta-modal-close{color:var(--ta-text-invert-primary)}.ta-modal-content{flex:1;overflow-y:auto;padding:var(--ta-space-md)}.ta-modal-content--fit{overflow:hidden;display:flex;flex-direction:column;padding:0;min-height:0}.ta-modal-footer{flex-shrink:0;padding:var(--ta-space-md);border-top:1px solid var(--ta-border-secondary);display:flex;flex-direction:row;justify-content:flex-end;gap:var(--ta-space-sm)}.ta-modal-footer>[modal-footer]{display:flex;flex-direction:row;flex-wrap:wrap;justify-content:flex-end;gap:var(--ta-space-sm)}.ta-modal-footer:empty{display:none}\n"]
		}]
	}],
	ctorParameters: () => [],
	propDecorators: {
		open: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "open",
				required: true
			}]
		}],
		size: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "size",
				required: false
			}]
		}],
		title: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "title",
				required: false
			}]
		}],
		overline: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "overline",
				required: false
			}]
		}],
		tone: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "tone",
				required: false
			}]
		}],
		showClose: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "showClose",
				required: false
			}]
		}],
		closeOnBackdrop: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "closeOnBackdrop",
				required: false
			}]
		}],
		contentFit: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "contentFit",
				required: false
			}]
		}],
		closeEvent: [{
			type: i0.Output,
			args: ["closeEvent"]
		}]
	}
});
var LayoutHeaderLogoComponent = class LayoutHeaderLogoComponent extends TaBaseComponent {
	constructor() {
		super();
		this.profile = input(null, ...ngDevMode ? [{ debugName: "profile" }] : /* istanbul ignore next */ []);
		this.notificationTemplate = input(null, ...ngDevMode ? [{ debugName: "notificationTemplate" }] : /* istanbul ignore next */ []);
		this.askClosing$ = input(void 0, ...ngDevMode ? [{ debugName: "askClosing$" }] : /* istanbul ignore next */ []);
		this.isProfileOpen = signal(false, ...ngDevMode ? [{ debugName: "isProfileOpen" }] : /* istanbul ignore next */ []);
		this.isNotifOpen = signal(false, ...ngDevMode ? [{ debugName: "isNotifOpen" }] : /* istanbul ignore next */ []);
	}
	userInfo() {
		if (!this.profile()) return {
			naming: null,
			profilePictureUrl: ""
		};
		return {
			naming: this.profile().user.naming,
			profilePictureUrl: this.profile().user.profilePictureUrl
		};
	}
	goToHome() {
		this._router.navigateByUrl("/");
	}
	openProfile() {
		if (!this.profile()?.template) return;
		this.isProfileOpen.set(true);
	}
	openNotification() {
		if (!this.notificationTemplate()) return;
		this.isNotifOpen.set(true);
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: LayoutHeaderLogoComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: LayoutHeaderLogoComponent,
			isStandalone: true,
			selector: "ta-layout-header-logo",
			inputs: {
				profile: {
					classPropertyName: "profile",
					publicName: "profile",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				notificationTemplate: {
					classPropertyName: "notificationTemplate",
					publicName: "notificationTemplate",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				askClosing$: {
					classPropertyName: "askClosing$",
					publicName: "askClosing$",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			usesInheritance: true,
			ngImport: i0,
			template: "<div class=\"icons row align-items-center\">\n  <div class=\"image col-2\">\n    <ta-user-logo [userInfo]=\"this.userInfo()\" size=\"lg\" (click)=\"this.openProfile()\"></ta-user-logo>\n  </div>\n\n  <div class=\"title col-8\">\n    <ta-logo (click)=\"this.goToHome()\" color=\"black\"></ta-logo>\n  </div>\n\n  <div class=\"notif col-2\">\n    <ta-font-icon\n      name=\"notifications\"\n      type=\"lg\"\n      [class.disabled]=\"!this.notificationTemplate()\"\n      (click)=\"this.openNotification()\"\n    ></ta-font-icon>\n  </div>\n</div>\n\n@if (this.profile()?.template; as tpl) {\n  <ta-modal\n    [open]=\"this.isProfileOpen()\"\n    size=\"fullscreen\"\n    title=\"\"\n    (closeEvent)=\"this.isProfileOpen.set(false)\"\n  >\n    <div modal-content>\n      <ng-template [ngTemplateOutlet]=\"tpl\"></ng-template>\n    </div>\n  </ta-modal>\n}\n\n@if (this.notificationTemplate(); as tpl) {\n  <ta-modal\n    [open]=\"this.isNotifOpen()\"\n    size=\"fullscreen\"\n    title=\"\"\n    (closeEvent)=\"this.isNotifOpen.set(false)\"\n  >\n    <div modal-content>\n      <ng-template [ngTemplateOutlet]=\"tpl\"></ng-template>\n    </div>\n  </ta-modal>\n}\n",
			styles: [".icons{-webkit-user-select:none;user-select:none}.icons .image{text-align:left}.icons .image img{width:28px;height:auto;border-radius:100px}.icons .title{text-align:center}.icons .title ta-logo{display:block;width:60px;height:auto;border-radius:5px;margin:auto}.icons .notif{text-align:right}.icons .notif.disabled{color:var(--ta-icon-disabled)}ta-font-icon{padding:var(--ta-space-xs);cursor:pointer;display:block}\n"],
			dependencies: [
				{
					kind: "directive",
					type: NgTemplateOutlet,
					selector: "[ngTemplateOutlet]",
					inputs: [
						"ngTemplateOutletContext",
						"ngTemplateOutlet",
						"ngTemplateOutletInjector"
					]
				},
				{
					kind: "component",
					type: FontIconComponent,
					selector: "ta-font-icon",
					inputs: ["name", "type"]
				},
				{
					kind: "component",
					type: TaModalComponent,
					selector: "ta-modal",
					inputs: [
						"open",
						"size",
						"title",
						"overline",
						"tone",
						"showClose",
						"closeOnBackdrop",
						"contentFit"
					],
					outputs: ["closeEvent"]
				}
			]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: LayoutHeaderLogoComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-layout-header-logo",
			imports: [
				NgTemplateOutlet,
				FontIconComponent,
				TaModalComponent
			],
			schemas: [CUSTOM_ELEMENTS_SCHEMA],
			template: "<div class=\"icons row align-items-center\">\n  <div class=\"image col-2\">\n    <ta-user-logo [userInfo]=\"this.userInfo()\" size=\"lg\" (click)=\"this.openProfile()\"></ta-user-logo>\n  </div>\n\n  <div class=\"title col-8\">\n    <ta-logo (click)=\"this.goToHome()\" color=\"black\"></ta-logo>\n  </div>\n\n  <div class=\"notif col-2\">\n    <ta-font-icon\n      name=\"notifications\"\n      type=\"lg\"\n      [class.disabled]=\"!this.notificationTemplate()\"\n      (click)=\"this.openNotification()\"\n    ></ta-font-icon>\n  </div>\n</div>\n\n@if (this.profile()?.template; as tpl) {\n  <ta-modal\n    [open]=\"this.isProfileOpen()\"\n    size=\"fullscreen\"\n    title=\"\"\n    (closeEvent)=\"this.isProfileOpen.set(false)\"\n  >\n    <div modal-content>\n      <ng-template [ngTemplateOutlet]=\"tpl\"></ng-template>\n    </div>\n  </ta-modal>\n}\n\n@if (this.notificationTemplate(); as tpl) {\n  <ta-modal\n    [open]=\"this.isNotifOpen()\"\n    size=\"fullscreen\"\n    title=\"\"\n    (closeEvent)=\"this.isNotifOpen.set(false)\"\n  >\n    <div modal-content>\n      <ng-template [ngTemplateOutlet]=\"tpl\"></ng-template>\n    </div>\n  </ta-modal>\n}\n",
			styles: [".icons{-webkit-user-select:none;user-select:none}.icons .image{text-align:left}.icons .image img{width:28px;height:auto;border-radius:100px}.icons .title{text-align:center}.icons .title ta-logo{display:block;width:60px;height:auto;border-radius:5px;margin:auto}.icons .notif{text-align:right}.icons .notif.disabled{color:var(--ta-icon-disabled)}ta-font-icon{padding:var(--ta-space-xs);cursor:pointer;display:block}\n"]
		}]
	}],
	ctorParameters: () => [],
	propDecorators: {
		profile: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "profile",
				required: false
			}]
		}],
		notificationTemplate: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "notificationTemplate",
				required: false
			}]
		}],
		askClosing$: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "askClosing$",
				required: false
			}]
		}]
	}
});
var LayoutSideCtaComponent = class LayoutSideCtaComponent {
	constructor() {
		this.background = input(true, ...ngDevMode ? [{ debugName: "background" }] : /* istanbul ignore next */ []);
		this.rounded = input(false, ...ngDevMode ? [{ debugName: "rounded" }] : /* istanbul ignore next */ []);
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: LayoutSideCtaComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.1.0",
			version: "22.2.6",
			type: LayoutSideCtaComponent,
			isStandalone: true,
			selector: "ta-layout-side-cta",
			inputs: {
				background: {
					classPropertyName: "background",
					publicName: "background",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				rounded: {
					classPropertyName: "rounded",
					publicName: "rounded",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			ngImport: i0,
			template: "<div class=\"side-cta-container\" [class.background]=\"this.background()\" [class.rounded]=\"this.rounded()\">\n  <ng-content></ng-content>\n</div>\n",
			styles: [".side-cta-container{padding:var(--ta-space-md);padding-bottom:calc(var(--ta-space-md) + env(safe-area-inset-bottom))}.side-cta-container.background{background-color:var(--ta-surface-brand-tertiary)}.side-cta-container.rounded{border-radius:0 0 var(--ta-radius-rounded) var(--ta-radius-rounded)}\n"]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: LayoutSideCtaComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-layout-side-cta",
			standalone: true,
			template: "<div class=\"side-cta-container\" [class.background]=\"this.background()\" [class.rounded]=\"this.rounded()\">\n  <ng-content></ng-content>\n</div>\n",
			styles: [".side-cta-container{padding:var(--ta-space-md);padding-bottom:calc(var(--ta-space-md) + env(safe-area-inset-bottom))}.side-cta-container.background{background-color:var(--ta-surface-brand-tertiary)}.side-cta-container.rounded{border-radius:0 0 var(--ta-radius-rounded) var(--ta-radius-rounded)}\n"]
		}]
	}],
	ctorParameters: () => [],
	propDecorators: {
		background: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "background",
				required: false
			}]
		}],
		rounded: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "rounded",
				required: false
			}]
		}]
	}
});
var LayoutSideComponent = class LayoutSideComponent {
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: LayoutSideComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "14.0.0",
			version: "22.2.6",
			type: LayoutSideComponent,
			isStandalone: true,
			selector: "ta-layout-side",
			ngImport: i0,
			template: "<div class=\"side-container\">\n  <div class=\"side-content\">\n    <ng-content select=\"ta-layout-side-content\"></ng-content>\n  </div>\n  <div class=\"side-cta\">\n    <ng-content select=\"ta-layout-side-cta\"></ng-content>\n  </div>\n</div>\n",
			styles: [".side-container{display:flex;flex-flow:column;flex:1}.side-container .side-content{flex:1;overflow-y:auto}\n"]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: LayoutSideComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-layout-side",
			standalone: true,
			template: "<div class=\"side-container\">\n  <div class=\"side-content\">\n    <ng-content select=\"ta-layout-side-content\"></ng-content>\n  </div>\n  <div class=\"side-cta\">\n    <ng-content select=\"ta-layout-side-cta\"></ng-content>\n  </div>\n</div>\n",
			styles: [".side-container{display:flex;flex-flow:column;flex:1}.side-container .side-content{flex:1;overflow-y:auto}\n"]
		}]
	}]
});
var LayoutSideContentComponent = class LayoutSideContentComponent {
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: LayoutSideContentComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "14.0.0",
			version: "22.2.6",
			type: LayoutSideContentComponent,
			isStandalone: true,
			selector: "ta-layout-side-content",
			ngImport: i0,
			template: "<div class=\"form-container\">\n  <ng-content></ng-content>\n</div>\n",
			styles: [""]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: LayoutSideContentComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-layout-side-content",
			standalone: true,
			template: "<div class=\"form-container\">\n  <ng-content></ng-content>\n</div>\n"
		}]
	}]
});
var LayoutNavComponent = class LayoutNavComponent {
	constructor() {}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: LayoutNavComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "14.0.0",
			version: "22.2.6",
			type: LayoutNavComponent,
			isStandalone: true,
			selector: "ta-layout-nav",
			ngImport: i0,
			template: "<ng-content></ng-content>\n",
			styles: [""]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: LayoutNavComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-layout-nav",
			standalone: true,
			template: "<ng-content></ng-content>\n"
		}]
	}],
	ctorParameters: () => []
});
var LayoutPanelComponent = class LayoutPanelComponent {
	constructor() {}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: LayoutPanelComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "14.0.0",
			version: "22.2.6",
			type: LayoutPanelComponent,
			isStandalone: true,
			selector: "ta-layout-panel",
			ngImport: i0,
			template: "<ng-content></ng-content>\n",
			styles: [""]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: LayoutPanelComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-layout-panel",
			standalone: true,
			template: "<ng-content></ng-content>\n"
		}]
	}],
	ctorParameters: () => []
});
var LayoutWithBottomNavComponent = class LayoutWithBottomNavComponent extends TaBaseComponent {
	constructor() {
		super();
		this.type = input.required(...ngDevMode ? [{ debugName: "type" }] : /* istanbul ignore next */ []);
		this._bottomNav = viewChild.required("bottomNavContainer", ...ngDevMode ? [{ debugName: "_bottomNav" }] : /* istanbul ignore next */ []);
		this._layoutContent = viewChild.required("bottomLayoutContainer", ...ngDevMode ? [{ debugName: "_layoutContent" }] : /* istanbul ignore next */ []);
		this._sharedMenu = inject(TaSharedMenuService);
		this.isMinimized$ = combineLatest([this._sharedMenu.isMinimized$.pipe(startWith(false)), this.breakpoints.isDesktop$]).pipe(map((data) => ({
			isMinimized: data[0],
			isDesktop: data[1]
		})), map(({ isMinimized, isDesktop }) => isMinimized && isDesktop));
	}
	ngAfterViewChecked() {
		const clientHeight = this._bottomNav().nativeElement.clientHeight;
		const clientWidth = this._bottomNav().nativeElement.clientWidth;
		this._layoutContent().nativeElement.setAttribute("style", `padding-bottom: ${clientHeight + 10}px`);
		this._layoutContent().nativeElement.setAttribute("style", `width: ${window.screen.width - clientWidth}px`);
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: LayoutWithBottomNavComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.2.0",
			version: "22.2.6",
			type: LayoutWithBottomNavComponent,
			isStandalone: true,
			selector: "ta-layout-with-bottom-nav",
			inputs: { type: {
				classPropertyName: "type",
				publicName: "type",
				isSignal: true,
				isRequired: true,
				transformFunction: null
			} },
			viewQueries: [{
				propertyName: "_bottomNav",
				first: true,
				predicate: ["bottomNavContainer"],
				descendants: true,
				isSignal: true
			}, {
				propertyName: "_layoutContent",
				first: true,
				predicate: ["bottomLayoutContainer"],
				descendants: true,
				isSignal: true
			}],
			usesInheritance: true,
			ngImport: i0,
			template: "<div\n  class=\"layout-container\"\n  [class.is-menu-minimized]=\"this.isMinimized$ | async\"\n>\n  <div class=\"layout-content-container\" #bottomLayoutContainer>\n    <div class=\"container\">\n      <ng-content></ng-content>\n    </div>\n  </div>\n  <div class=\"bottom-nav-container\" #bottomNavContainer>\n    <ng-content select=\"ta-layout-nav\"></ng-content>\n  </div>\n</div>\n",
			styles: [".layout-container{display:flex;flex-direction:column;margin:0}.layout-container .layout-content-container{width:100%;overflow:hidden}@media screen and (min-width:576px){.layout-container .layout-content-container{order:2}}.layout-container .layout-content-container .container{width:auto}@media screen and (min-width:576px){.layout-container .layout-content-container .container{padding:var(--ta-components-header-top) var(--ta-space-md) 0 var(--ta-space-md);padding-bottom:var(--ta-space-sm)!important}}.layout-container .bottom-nav-container{width:100%}@media screen and (max-width:575px){.layout-container .bottom-nav-container{position:fixed;bottom:0;left:0;right:0;z-index:2}}@media screen and (min-width:576px){.layout-container .bottom-nav-container{position:sticky;width:100px;order:1}}@media screen and (min-width:992px){.layout-container .bottom-nav-container{width:220px}}.layout-container.is-menu-minimized .bottom-nav-container{width:100px!important}\n"],
			dependencies: [{
				kind: "pipe",
				type: AsyncPipe,
				name: "async"
			}]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: LayoutWithBottomNavComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-layout-with-bottom-nav",
			imports: [AsyncPipe],
			template: "<div\n  class=\"layout-container\"\n  [class.is-menu-minimized]=\"this.isMinimized$ | async\"\n>\n  <div class=\"layout-content-container\" #bottomLayoutContainer>\n    <div class=\"container\">\n      <ng-content></ng-content>\n    </div>\n  </div>\n  <div class=\"bottom-nav-container\" #bottomNavContainer>\n    <ng-content select=\"ta-layout-nav\"></ng-content>\n  </div>\n</div>\n",
			styles: [".layout-container{display:flex;flex-direction:column;margin:0}.layout-container .layout-content-container{width:100%;overflow:hidden}@media screen and (min-width:576px){.layout-container .layout-content-container{order:2}}.layout-container .layout-content-container .container{width:auto}@media screen and (min-width:576px){.layout-container .layout-content-container .container{padding:var(--ta-components-header-top) var(--ta-space-md) 0 var(--ta-space-md);padding-bottom:var(--ta-space-sm)!important}}.layout-container .bottom-nav-container{width:100%}@media screen and (max-width:575px){.layout-container .bottom-nav-container{position:fixed;bottom:0;left:0;right:0;z-index:2}}@media screen and (min-width:576px){.layout-container .bottom-nav-container{position:sticky;width:100px;order:1}}@media screen and (min-width:992px){.layout-container .bottom-nav-container{width:220px}}.layout-container.is-menu-minimized .bottom-nav-container{width:100px!important}\n"]
		}]
	}],
	ctorParameters: () => [],
	propDecorators: {
		type: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "type",
				required: true
			}]
		}],
		_bottomNav: [{
			type: i0.ViewChild,
			args: ["bottomNavContainer", { isSignal: true }]
		}],
		_layoutContent: [{
			type: i0.ViewChild,
			args: ["bottomLayoutContainer", { isSignal: true }]
		}]
	}
});
var LayoutWithPanelComponent = class LayoutWithPanelComponent {
	constructor() {
		this.open = input.required(...ngDevMode ? [{ debugName: "open" }] : /* istanbul ignore next */ []);
		this.drawer = viewChild("drawer", ...ngDevMode ? [{ debugName: "drawer" }] : /* istanbul ignore next */ []);
	}
	ngAfterViewInit() {
		this.manageDrawer();
	}
	ngOnChanges(changes) {
		this.manageDrawer();
	}
	manageDrawer() {
		if (this.open() === true) this.drawer()?.open();
		else this.drawer()?.close();
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: LayoutWithPanelComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.2.0",
			version: "22.2.6",
			type: LayoutWithPanelComponent,
			isStandalone: true,
			selector: "ta-layout-with-panel",
			inputs: { open: {
				classPropertyName: "open",
				publicName: "open",
				isSignal: true,
				isRequired: true,
				transformFunction: null
			} },
			viewQueries: [{
				propertyName: "drawer",
				first: true,
				predicate: ["drawer"],
				descendants: true,
				isSignal: true
			}],
			usesOnChanges: true,
			ngImport: i0,
			template: "<mat-drawer-container hasBackdrop [ngClass]=\"{ isOpen: this.open }\">\n  <mat-drawer #drawer [position]=\"'end'\" class=\"drawer\">\n    <ng-content select=\"ta-layout-panel\"></ng-content>\n  </mat-drawer>\n\n  <div class=\"ta-layout-content-container\">\n    <ng-content select=\"ta-layout-content\"></ng-content>\n  </div>\n</mat-drawer-container>\n",
			styles: [".drawer{width:100%}mat-drawer-container{background:transparent}.isOpen .app-layout-content-container{height:calc(100vh - 80px)}\n"],
			dependencies: [
				{
					kind: "directive",
					type: NgClass,
					selector: "[ngClass]",
					inputs: ["class", "ngClass"]
				},
				{
					kind: "component",
					type: MatDrawer,
					selector: "mat-drawer",
					inputs: [
						"position",
						"mode",
						"disableClose",
						"autoFocus",
						"opened"
					],
					outputs: [
						"openedChange",
						"opened",
						"openedStart",
						"closed",
						"closedStart",
						"positionChanged"
					],
					exportAs: ["matDrawer"]
				},
				{
					kind: "component",
					type: MatDrawerContainer,
					selector: "mat-drawer-container",
					inputs: ["autosize", "hasBackdrop"],
					outputs: ["backdropClick"],
					exportAs: ["matDrawerContainer"]
				}
			]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: LayoutWithPanelComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-layout-with-panel",
			imports: [
				NgClass,
				MatDrawer,
				MatDrawerContainer
			],
			template: "<mat-drawer-container hasBackdrop [ngClass]=\"{ isOpen: this.open }\">\n  <mat-drawer #drawer [position]=\"'end'\" class=\"drawer\">\n    <ng-content select=\"ta-layout-panel\"></ng-content>\n  </mat-drawer>\n\n  <div class=\"ta-layout-content-container\">\n    <ng-content select=\"ta-layout-content\"></ng-content>\n  </div>\n</mat-drawer-container>\n",
			styles: [".drawer{width:100%}mat-drawer-container{background:transparent}.isOpen .app-layout-content-container{height:calc(100vh - 80px)}\n"]
		}]
	}],
	ctorParameters: () => [],
	propDecorators: {
		open: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "open",
				required: true
			}]
		}],
		drawer: [{
			type: i0.ViewChild,
			args: ["drawer", { isSignal: true }]
		}]
	}
});
var LayoutPageComponent = class LayoutPageComponent {
	constructor() {
		this.fullHeight = input(false, ...ngDevMode ? [{ debugName: "fullHeight" }] : /* istanbul ignore next */ []);
		this.bleed = input(false, ...ngDevMode ? [{ debugName: "bleed" }] : /* istanbul ignore next */ []);
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: LayoutPageComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.1.0",
			version: "22.2.6",
			type: LayoutPageComponent,
			isStandalone: true,
			selector: "ta-layout-page",
			inputs: {
				fullHeight: {
					classPropertyName: "fullHeight",
					publicName: "fullHeight",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				bleed: {
					classPropertyName: "bleed",
					publicName: "bleed",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			host: { properties: { "class.full-height": "this.fullHeight()" } },
			ngImport: i0,
			template: "<div class=\"layout-page-header\">\n  <ng-content select=\"ta-layout-header\"></ng-content>\n</div>\n<div class=\"layout-page-title\" [class.max-container]=\"!this.bleed()\">\n  <ng-content select=\"ta-layout-title\"></ng-content>\n</div>\n<div class=\"layout-page-content\" [class.max-container]=\"!this.bleed()\">\n  <ng-content></ng-content>\n</div>\n<ta-layout-nav>\n  <ng-content select=\"ta-layout-nav\"></ng-content>\n</ta-layout-nav>\n",
			styles: [":host(.full-height){display:flex;flex-direction:column;min-height:100vh}:host(.full-height) .layout-page-content{flex:1 1 auto;width:100%}.layout-page-content{padding:var(--ta-space-sm);box-sizing:border-box}\n"],
			dependencies: [{
				kind: "component",
				type: LayoutNavComponent,
				selector: "ta-layout-nav"
			}]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: LayoutPageComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-layout-page",
			imports: [LayoutNavComponent],
			host: { "[class.full-height]": "this.fullHeight()" },
			template: "<div class=\"layout-page-header\">\n  <ng-content select=\"ta-layout-header\"></ng-content>\n</div>\n<div class=\"layout-page-title\" [class.max-container]=\"!this.bleed()\">\n  <ng-content select=\"ta-layout-title\"></ng-content>\n</div>\n<div class=\"layout-page-content\" [class.max-container]=\"!this.bleed()\">\n  <ng-content></ng-content>\n</div>\n<ta-layout-nav>\n  <ng-content select=\"ta-layout-nav\"></ng-content>\n</ta-layout-nav>\n",
			styles: [":host(.full-height){display:flex;flex-direction:column;min-height:100vh}:host(.full-height) .layout-page-content{flex:1 1 auto;width:100%}.layout-page-content{padding:var(--ta-space-sm);box-sizing:border-box}\n"]
		}]
	}],
	propDecorators: {
		fullHeight: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "fullHeight",
				required: false
			}]
		}],
		bleed: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "bleed",
				required: false
			}]
		}]
	}
});
var LayoutModalComponent = class LayoutModalComponent extends TaBaseComponent {
	constructor() {
		super();
		this.style = input("classic", ...ngDevMode ? [{ debugName: "style" }] : /* istanbul ignore next */ []);
		this.title = input("", ...ngDevMode ? [{ debugName: "title" }] : /* istanbul ignore next */ []);
		this.showClose = input(true, ...ngDevMode ? [{ debugName: "showClose" }] : /* istanbul ignore next */ []);
		this.closeEvent = output();
		TaTranslationUI.getInstance();
	}
	close() {
		this.closeEvent.emit();
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: LayoutModalComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: LayoutModalComponent,
			isStandalone: true,
			selector: "ta-layout-modal",
			inputs: {
				style: {
					classPropertyName: "style",
					publicName: "style",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				title: {
					classPropertyName: "title",
					publicName: "title",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				showClose: {
					classPropertyName: "showClose",
					publicName: "showClose",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			outputs: { closeEvent: "closeEvent" },
			usesInheritance: true,
			ngImport: i0,
			template: "<div class=\"modal-container\">\n  <ta-layout-header>\n    <div class=\"header flex-row justify-content-between\">\n      <ta-title [level]=\"3\" [isBold]=\"true\">{{\n        this.title() | translate\n      }}</ta-title>\n      @if (this.showClose()) {\n        <div (click)=\"this.close()\">\n          <ta-font-icon name=\"close\" type=\"md\"></ta-font-icon>\n        </div>\n      }\n    </div>\n  </ta-layout-header>\n  <ta-layout-content [autoHeight]=\"true\">\n    <ng-content></ng-content>\n  </ta-layout-content>\n</div>\n",
			styles: [".modal-container{padding:var(--ta-space-md);background-color:var(--ta-surface-primary)}.modal-container .header{padding-bottom:var(--ta-space-sm)}.modal-container ta-font-icon{cursor:pointer}\n"],
			dependencies: [
				{
					kind: "component",
					type: FontIconComponent,
					selector: "ta-font-icon",
					inputs: ["name", "type"]
				},
				{
					kind: "ngmodule",
					type: TranslateModule
				},
				{
					kind: "component",
					type: LayoutHeaderComponent,
					selector: "ta-layout-header"
				},
				{
					kind: "component",
					type: TitleComponent,
					selector: "ta-title",
					inputs: [
						"level",
						"isTheme",
						"isBold",
						"icon"
					]
				},
				{
					kind: "component",
					type: LayoutContentComponent,
					selector: "ta-layout-content",
					inputs: ["autoHeight"]
				},
				{
					kind: "pipe",
					type: i1$3.TranslatePipe,
					name: "translate"
				}
			]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: LayoutModalComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-layout-modal",
			imports: [
				FontIconComponent,
				TranslateModule,
				LayoutHeaderComponent,
				TitleComponent,
				LayoutContentComponent
			],
			template: "<div class=\"modal-container\">\n  <ta-layout-header>\n    <div class=\"header flex-row justify-content-between\">\n      <ta-title [level]=\"3\" [isBold]=\"true\">{{\n        this.title() | translate\n      }}</ta-title>\n      @if (this.showClose()) {\n        <div (click)=\"this.close()\">\n          <ta-font-icon name=\"close\" type=\"md\"></ta-font-icon>\n        </div>\n      }\n    </div>\n  </ta-layout-header>\n  <ta-layout-content [autoHeight]=\"true\">\n    <ng-content></ng-content>\n  </ta-layout-content>\n</div>\n",
			styles: [".modal-container{padding:var(--ta-space-md);background-color:var(--ta-surface-primary)}.modal-container .header{padding-bottom:var(--ta-space-sm)}.modal-container ta-font-icon{cursor:pointer}\n"]
		}]
	}],
	ctorParameters: () => [],
	propDecorators: {
		style: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "style",
				required: false
			}]
		}],
		title: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "title",
				required: false
			}]
		}],
		showClose: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "showClose",
				required: false
			}]
		}],
		closeEvent: [{
			type: i0.Output,
			args: ["closeEvent"]
		}]
	}
});
var TemplateModalContainerComponent = class TemplateModalContainerComponent extends TaBaseComponent {
	modalSize() {
		const s = this.style();
		if (s === "full") return "fullscreen";
		if (s === "big") return "large";
		if (s === "small") return "small";
		return "medium";
	}
	constructor() {
		super();
		this.open = input.required(...ngDevMode ? [{ debugName: "open" }] : /* istanbul ignore next */ []);
		this.template = input(null, ...ngDevMode ? [{ debugName: "template" }] : /* istanbul ignore next */ []);
		this.style = input("full", ...ngDevMode ? [{ debugName: "style" }] : /* istanbul ignore next */ []);
		this.askClosing$ = input(void 0, ...ngDevMode ? [{ debugName: "askClosing$" }] : /* istanbul ignore next */ []);
		this.closeEvent = output();
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TemplateModalContainerComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: TemplateModalContainerComponent,
			isStandalone: true,
			selector: "ta-template-modal-container",
			inputs: {
				open: {
					classPropertyName: "open",
					publicName: "open",
					isSignal: true,
					isRequired: true,
					transformFunction: null
				},
				template: {
					classPropertyName: "template",
					publicName: "template",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				style: {
					classPropertyName: "style",
					publicName: "style",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				askClosing$: {
					classPropertyName: "askClosing$",
					publicName: "askClosing$",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			outputs: { closeEvent: "closeEvent" },
			usesInheritance: true,
			ngImport: i0,
			template: `
    <ta-modal [open]="this.open()" [size]="this.modalSize()" title="" (closeEvent)="this.closeEvent.emit()">
      <div modal-content>
        @if (this.template()) {
          <ng-template [ngTemplateOutlet]="this.template()!"></ng-template>
        }
      </div>
    </ta-modal>
  `,
			isInline: true,
			dependencies: [{
				kind: "component",
				type: TaModalComponent,
				selector: "ta-modal",
				inputs: [
					"open",
					"size",
					"title",
					"overline",
					"tone",
					"showClose",
					"closeOnBackdrop",
					"contentFit"
				],
				outputs: ["closeEvent"]
			}, {
				kind: "directive",
				type: NgTemplateOutlet,
				selector: "[ngTemplateOutlet]",
				inputs: [
					"ngTemplateOutletContext",
					"ngTemplateOutlet",
					"ngTemplateOutletInjector"
				]
			}]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: TemplateModalContainerComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-template-modal-container",
			template: `
    <ta-modal [open]="this.open()" [size]="this.modalSize()" title="" (closeEvent)="this.closeEvent.emit()">
      <div modal-content>
        @if (this.template()) {
          <ng-template [ngTemplateOutlet]="this.template()!"></ng-template>
        }
      </div>
    </ta-modal>
  `,
			imports: [TaModalComponent, NgTemplateOutlet]
		}]
	}],
	ctorParameters: () => [],
	propDecorators: {
		open: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "open",
				required: true
			}]
		}],
		template: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "template",
				required: false
			}]
		}],
		style: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "style",
				required: false
			}]
		}],
		askClosing$: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "askClosing$",
				required: false
			}]
		}],
		closeEvent: [{
			type: i0.Output,
			args: ["closeEvent"]
		}]
	}
});
var LayoutNotFoundComponent = class LayoutNotFoundComponent extends TaBaseComponent {
	constructor() {
		super();
		TaTranslationUI.getInstance();
	}
	goToHome() {
		this._router.navigateByUrl("/");
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: LayoutNotFoundComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "14.0.0",
			version: "22.2.6",
			type: LayoutNotFoundComponent,
			isStandalone: true,
			selector: "ta-layout-not-found",
			usesInheritance: true,
			ngImport: i0,
			template: "<div class=\"not-found-container\">\n  <div class=\"icon\">\n    <ta-font-icon name=\"close-tool\" size=\"lg\"></ta-font-icon>\n  </div>\n  <div class=\"title\">\n    {{ \"ui.layout.notfound.title\" | translate }}\n  </div>\n  <div class=\"content\">\n    {{ \"ui.layout.notfound.content\" | translate }}\n  </div>\n  <div class=\"button\">\n    <ta-button (action)=\"this.goToHome()\">{{\n      \"ui.layout.notfound.cta\" | translate\n    }}</ta-button>\n  </div>\n</div>\n",
			styles: [".not-found-container{text-align:center}.not-found-container ta-font-icon{color:var(--ta-brand-400)}.not-found-container .title{font-size:var(--ta-font-key-key-default-size);font-weight:var(--ta-font-key-key-default-weight);margin:var(--ta-space-md) 0}.not-found-container .content{font-size:var(--ta-font-key-key-default-size);font-weight:var(--ta-font-key-key-default-weight);margin-bottom:var(--ta-space-md)}\n"],
			dependencies: [
				{
					kind: "component",
					type: FontIconComponent,
					selector: "ta-font-icon",
					inputs: ["name", "type"]
				},
				{
					kind: "ngmodule",
					type: TranslateModule
				},
				{
					kind: "component",
					type: ButtonComponent,
					selector: "ta-button",
					inputs: [
						"state",
						"type",
						"size",
						"icon",
						"options",
						"stopPropagationActivation"
					],
					outputs: ["action"]
				},
				{
					kind: "pipe",
					type: i1$3.TranslatePipe,
					name: "translate"
				}
			]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: LayoutNotFoundComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-layout-not-found",
			imports: [
				FontIconComponent,
				TranslateModule,
				ButtonComponent
			],
			template: "<div class=\"not-found-container\">\n  <div class=\"icon\">\n    <ta-font-icon name=\"close-tool\" size=\"lg\"></ta-font-icon>\n  </div>\n  <div class=\"title\">\n    {{ \"ui.layout.notfound.title\" | translate }}\n  </div>\n  <div class=\"content\">\n    {{ \"ui.layout.notfound.content\" | translate }}\n  </div>\n  <div class=\"button\">\n    <ta-button (action)=\"this.goToHome()\">{{\n      \"ui.layout.notfound.cta\" | translate\n    }}</ta-button>\n  </div>\n</div>\n",
			styles: [".not-found-container{text-align:center}.not-found-container ta-font-icon{color:var(--ta-brand-400)}.not-found-container .title{font-size:var(--ta-font-key-key-default-size);font-weight:var(--ta-font-key-key-default-weight);margin:var(--ta-space-md) 0}.not-found-container .content{font-size:var(--ta-font-key-key-default-size);font-weight:var(--ta-font-key-key-default-weight);margin-bottom:var(--ta-space-md)}\n"]
		}]
	}],
	ctorParameters: () => []
});
var CardComponent = class CardComponent {
	ngOnInit() {
		this.hasHandler.set(this.click["listeners"]?.length > 0 || false);
	}
	constructor() {
		this.highlight = input(false, ...ngDevMode ? [{ debugName: "highlight" }] : /* istanbul ignore next */ []);
		this.invert = input(false, ...ngDevMode ? [{ debugName: "invert" }] : /* istanbul ignore next */ []);
		this.shadow = input(true, ...ngDevMode ? [{ debugName: "shadow" }] : /* istanbul ignore next */ []);
		this.muted = input(false, ...ngDevMode ? [{ debugName: "muted" }] : /* istanbul ignore next */ []);
		this.fullHeight = input(false, ...ngDevMode ? [{ debugName: "fullHeight" }] : /* istanbul ignore next */ []);
		this.noContent = input(false, ...ngDevMode ? [{ debugName: "noContent" }] : /* istanbul ignore next */ []);
		this.directionCard = input(null, ...ngDevMode ? [{ debugName: "directionCard" }] : /* istanbul ignore next */ []);
		this.isNew = input(false, ...ngDevMode ? [{ debugName: "isNew" }] : /* istanbul ignore next */ []);
		this.click = output();
		this.hasHandler = signal(false, ...ngDevMode ? [{ debugName: "hasHandler" }] : /* istanbul ignore next */ []);
	}
	clickTrigger() {
		this.click.emit(null);
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: CardComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.1.0",
			version: "22.2.6",
			type: CardComponent,
			isStandalone: true,
			selector: "ta-card",
			inputs: {
				highlight: {
					classPropertyName: "highlight",
					publicName: "highlight",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				invert: {
					classPropertyName: "invert",
					publicName: "invert",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				shadow: {
					classPropertyName: "shadow",
					publicName: "shadow",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				muted: {
					classPropertyName: "muted",
					publicName: "muted",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				fullHeight: {
					classPropertyName: "fullHeight",
					publicName: "fullHeight",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				noContent: {
					classPropertyName: "noContent",
					publicName: "noContent",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				directionCard: {
					classPropertyName: "directionCard",
					publicName: "directionCard",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				isNew: {
					classPropertyName: "isNew",
					publicName: "isNew",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			outputs: { click: "click" },
			host: { properties: { "class.full-height": "this.fullHeight()" } },
			ngImport: i0,
			template: "<div\n  class=\"card flex-column\"\n  [ngClass]=\"{\n    'card-shadow': this.shadow(),\n    'highlight': this.highlight(),\n    'invert': this.invert(),\n    'muted': this.muted(),\n    'no-card-border': this.noContent(),\n  }\"\n  [class.hover]=\"this.hasHandler()\"\n>\n  <ta-new [visible]=\"this.isNew()\"></ta-new>\n  <div\n    class=\"responsive-content\"\n    [ngClass]=\"{\n      'horizontal-card': this.directionCard() === 'horizontal',\n      'vertical-card': this.directionCard() === 'vertical',\n    }\"\n  >\n    <div class=\"img-container\">\n      <div class=\"card-img-container\">\n        <ng-content select=\"ta-card-image\"></ng-content>\n      </div>\n    </div>\n    <div class=\"content-container flex-column flex-full\">\n      <div class=\"card-header-container\">\n        <ng-content select=\"ta-card-header\"></ng-content>\n      </div>\n      <div class=\"card-content-container flex-full\">\n        <ng-content select=\"ta-card-content\" class=\"flex-full\"></ng-content>\n      </div>\n      <div class=\"card-cta-container\">\n        <ng-content select=\"ta-card-cta\"></ng-content>\n      </div>\n    </div>\n  </div>\n</div>\n",
			styles: [":host{display:flex;flex:1 1 100%}:host.full-height{height:100%}.card.hover{cursor:pointer}.card.hover:hover{background-color:var(--ta-components-card-hover-background)}.card{border-radius:var(--ta-components-card-border-radius);position:relative;padding:var(--ta-components-card-padding);background-color:var(--ta-components-card-background);color:var(--ta-components-card-color);border:1px solid var(--ta-components-card-border);width:100%;font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-default-weight)}.card.highlight{color:var(--ta-components-card-highlight-color);border:1px solid var(--ta-components-card-highlight-border)}.card.card-shadow{box-shadow:var(--ta-components-card-card-shadow-box-shadow)}.card.invert{background-color:var(--ta-components-card-invert-background);color:var(--ta-components-card-invert-color);border-color:var(--ta-components-card-invert-border)}.card.invert.card-shadow{box-shadow:var(--ta-components-card-invert-shadow)}.card.invert.hover:hover{background-color:var(--ta-brand-800)}.card.muted{background-color:var(--ta-components-card-muted-background);color:var(--ta-components-card-muted-color);border-color:var(--ta-components-card-muted-border);opacity:var(--ta-components-card-muted-opacity)}.card.muted.card-shadow{box-shadow:none}.card.muted .card-img-container{filter:grayscale(1)}.card .responsive-content{flex-direction:column;display:flex;flex:1 1 100%}.card .responsive-content.horizontal-card{display:grid;grid-template-columns:repeat(12,1fr);width:100%;gap:var(--ta-space-sm)}.card .responsive-content.horizontal-card .img-container{grid-column:span 4;order:0}.card .responsive-content.horizontal-card .content-container{grid-column:span 8;order:1}@media screen and (max-width:768px){.card .responsive-content.horizontal-card .img-container,.card .responsive-content.horizontal-card .content-container{grid-column:span 12}}\n"],
			dependencies: [{
				kind: "directive",
				type: NgClass,
				selector: "[ngClass]",
				inputs: ["class", "ngClass"]
			}, {
				kind: "component",
				type: NewComponent,
				selector: "ta-new",
				inputs: [
					"visible",
					"isRelative",
					"size"
				]
			}]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: CardComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-card",
			imports: [NgClass, NewComponent],
			host: { "[class.full-height]": "this.fullHeight()" },
			template: "<div\n  class=\"card flex-column\"\n  [ngClass]=\"{\n    'card-shadow': this.shadow(),\n    'highlight': this.highlight(),\n    'invert': this.invert(),\n    'muted': this.muted(),\n    'no-card-border': this.noContent(),\n  }\"\n  [class.hover]=\"this.hasHandler()\"\n>\n  <ta-new [visible]=\"this.isNew()\"></ta-new>\n  <div\n    class=\"responsive-content\"\n    [ngClass]=\"{\n      'horizontal-card': this.directionCard() === 'horizontal',\n      'vertical-card': this.directionCard() === 'vertical',\n    }\"\n  >\n    <div class=\"img-container\">\n      <div class=\"card-img-container\">\n        <ng-content select=\"ta-card-image\"></ng-content>\n      </div>\n    </div>\n    <div class=\"content-container flex-column flex-full\">\n      <div class=\"card-header-container\">\n        <ng-content select=\"ta-card-header\"></ng-content>\n      </div>\n      <div class=\"card-content-container flex-full\">\n        <ng-content select=\"ta-card-content\" class=\"flex-full\"></ng-content>\n      </div>\n      <div class=\"card-cta-container\">\n        <ng-content select=\"ta-card-cta\"></ng-content>\n      </div>\n    </div>\n  </div>\n</div>\n",
			styles: [":host{display:flex;flex:1 1 100%}:host.full-height{height:100%}.card.hover{cursor:pointer}.card.hover:hover{background-color:var(--ta-components-card-hover-background)}.card{border-radius:var(--ta-components-card-border-radius);position:relative;padding:var(--ta-components-card-padding);background-color:var(--ta-components-card-background);color:var(--ta-components-card-color);border:1px solid var(--ta-components-card-border);width:100%;font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-default-weight)}.card.highlight{color:var(--ta-components-card-highlight-color);border:1px solid var(--ta-components-card-highlight-border)}.card.card-shadow{box-shadow:var(--ta-components-card-card-shadow-box-shadow)}.card.invert{background-color:var(--ta-components-card-invert-background);color:var(--ta-components-card-invert-color);border-color:var(--ta-components-card-invert-border)}.card.invert.card-shadow{box-shadow:var(--ta-components-card-invert-shadow)}.card.invert.hover:hover{background-color:var(--ta-brand-800)}.card.muted{background-color:var(--ta-components-card-muted-background);color:var(--ta-components-card-muted-color);border-color:var(--ta-components-card-muted-border);opacity:var(--ta-components-card-muted-opacity)}.card.muted.card-shadow{box-shadow:none}.card.muted .card-img-container{filter:grayscale(1)}.card .responsive-content{flex-direction:column;display:flex;flex:1 1 100%}.card .responsive-content.horizontal-card{display:grid;grid-template-columns:repeat(12,1fr);width:100%;gap:var(--ta-space-sm)}.card .responsive-content.horizontal-card .img-container{grid-column:span 4;order:0}.card .responsive-content.horizontal-card .content-container{grid-column:span 8;order:1}@media screen and (max-width:768px){.card .responsive-content.horizontal-card .img-container,.card .responsive-content.horizontal-card .content-container{grid-column:span 12}}\n"]
		}]
	}],
	ctorParameters: () => [],
	propDecorators: {
		highlight: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "highlight",
				required: false
			}]
		}],
		invert: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "invert",
				required: false
			}]
		}],
		shadow: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "shadow",
				required: false
			}]
		}],
		muted: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "muted",
				required: false
			}]
		}],
		fullHeight: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "fullHeight",
				required: false
			}]
		}],
		noContent: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "noContent",
				required: false
			}]
		}],
		directionCard: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "directionCard",
				required: false
			}]
		}],
		isNew: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "isNew",
				required: false
			}]
		}],
		click: [{
			type: i0.Output,
			args: ["click"]
		}]
	}
});
var CardContentComponent = class CardContentComponent {
	constructor() {}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: CardContentComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "14.0.0",
			version: "22.2.6",
			type: CardContentComponent,
			isStandalone: true,
			selector: "ta-card-content",
			ngImport: i0,
			template: "<div class=\"card-content flex-full\">\n  <ng-content></ng-content>\n</div>\n",
			styles: [":host{display:flex;flex:1 1 100%;min-width:0}.card-content{display:flex;flex-direction:column;flex:1 1 auto;min-width:0;width:100%;padding:var(--ta-space-xs) 0}\n"]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: CardContentComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-card-content",
			standalone: true,
			template: "<div class=\"card-content flex-full\">\n  <ng-content></ng-content>\n</div>\n",
			styles: [":host{display:flex;flex:1 1 100%;min-width:0}.card-content{display:flex;flex-direction:column;flex:1 1 auto;min-width:0;width:100%;padding:var(--ta-space-xs) 0}\n"]
		}]
	}],
	ctorParameters: () => []
});
var DashboardCardComponent = class DashboardCardComponent {
	constructor() {
		this.icon = input.required(...ngDevMode ? [{ debugName: "icon" }] : /* istanbul ignore next */ []);
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: DashboardCardComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.1.0",
			version: "22.2.6",
			type: DashboardCardComponent,
			isStandalone: true,
			selector: "ta-dashboard-card",
			inputs: { icon: {
				classPropertyName: "icon",
				publicName: "icon",
				isSignal: true,
				isRequired: true,
				transformFunction: null
			} },
			ngImport: i0,
			template: "<ta-card [fullHeight]=\"true\">\n  <ta-card-content class=\"flex-full\">\n    <div class=\"background\">\n      <ta-font-icon [name]=\"this.icon()\" type=\"big\"></ta-font-icon>\n    </div>\n    <div class=\"dashboard-content flex-full\">\n      <div class=\"icon-container\">\n        <ta-font-icon class=\"icon-color-icon-brand-primary\" [name]=\"this.icon()\" type=\"lg\"></ta-font-icon>\n      </div>\n      <div class=\"flex-column g-space-md flex-full\">\n        <div class=\"title\">\n          <ta-title [level]=\"2\" [isBold]=\"true\">\n            <ng-content select=\"ta-card-title\"></ng-content>\n          </ta-title>\n        </div>\n        <div class=\"subtitle\">\n          <ta-text size=\"sm\">\n            <ng-content select=\"ta-card-subtitle\"></ng-content>\n          </ta-text>\n        </div>\n        <div class=\"flex-full flex-column\">\n          <ng-content></ng-content>\n        </div>\n      </div>\n    </div>\n  </ta-card-content>\n</ta-card>\n",
			styles: [".dashboard-content{position:relative;z-index:1;gap:var(--ta-space-md);display:flex;flex-direction:column}@media screen and (min-width:768px){.dashboard-content{display:flex;flex-direction:row}}.dashboard-content .icon-container{margin-top:-7px}@media screen and (min-width:1200px){.dashboard-content .title,.dashboard-content .subtitle{width:calc(100% - 170px)}}.dashboard-content .subtitle{display:none}@media screen and (min-width:768px){.dashboard-content .subtitle{display:block}}.background{position:absolute;z-index:0;overflow:hidden;top:0;right:0;height:200px;width:170px;color:var(--ta-brand-100)}.background ta-font-icon{position:absolute;bottom:0}\n"],
			dependencies: [
				{
					kind: "component",
					type: FontIconComponent,
					selector: "ta-font-icon",
					inputs: ["name", "type"]
				},
				{
					kind: "component",
					type: TextComponent,
					selector: "ta-text",
					inputs: [
						"size",
						"isBold",
						"color"
					]
				},
				{
					kind: "component",
					type: TitleComponent,
					selector: "ta-title",
					inputs: [
						"level",
						"isTheme",
						"isBold",
						"icon"
					]
				},
				{
					kind: "component",
					type: CardComponent,
					selector: "ta-card",
					inputs: [
						"highlight",
						"invert",
						"shadow",
						"muted",
						"fullHeight",
						"noContent",
						"directionCard",
						"isNew"
					],
					outputs: ["click"]
				},
				{
					kind: "component",
					type: CardContentComponent,
					selector: "ta-card-content"
				}
			]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: DashboardCardComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-dashboard-card",
			imports: [
				FontIconComponent,
				TextComponent,
				TitleComponent,
				CardComponent,
				CardContentComponent
			],
			template: "<ta-card [fullHeight]=\"true\">\n  <ta-card-content class=\"flex-full\">\n    <div class=\"background\">\n      <ta-font-icon [name]=\"this.icon()\" type=\"big\"></ta-font-icon>\n    </div>\n    <div class=\"dashboard-content flex-full\">\n      <div class=\"icon-container\">\n        <ta-font-icon class=\"icon-color-icon-brand-primary\" [name]=\"this.icon()\" type=\"lg\"></ta-font-icon>\n      </div>\n      <div class=\"flex-column g-space-md flex-full\">\n        <div class=\"title\">\n          <ta-title [level]=\"2\" [isBold]=\"true\">\n            <ng-content select=\"ta-card-title\"></ng-content>\n          </ta-title>\n        </div>\n        <div class=\"subtitle\">\n          <ta-text size=\"sm\">\n            <ng-content select=\"ta-card-subtitle\"></ng-content>\n          </ta-text>\n        </div>\n        <div class=\"flex-full flex-column\">\n          <ng-content></ng-content>\n        </div>\n      </div>\n    </div>\n  </ta-card-content>\n</ta-card>\n",
			styles: [".dashboard-content{position:relative;z-index:1;gap:var(--ta-space-md);display:flex;flex-direction:column}@media screen and (min-width:768px){.dashboard-content{display:flex;flex-direction:row}}.dashboard-content .icon-container{margin-top:-7px}@media screen and (min-width:1200px){.dashboard-content .title,.dashboard-content .subtitle{width:calc(100% - 170px)}}.dashboard-content .subtitle{display:none}@media screen and (min-width:768px){.dashboard-content .subtitle{display:block}}.background{position:absolute;z-index:0;overflow:hidden;top:0;right:0;height:200px;width:170px;color:var(--ta-brand-100)}.background ta-font-icon{position:absolute;bottom:0}\n"]
		}]
	}],
	propDecorators: { icon: [{
		type: i0.Input,
		args: [{
			isSignal: true,
			alias: "icon",
			required: true
		}]
	}] }
});
var CardCtaComponent = class CardCtaComponent {
	constructor() {}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: CardCtaComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "14.0.0",
			version: "22.2.6",
			type: CardCtaComponent,
			isStandalone: true,
			selector: "ta-card-cta",
			ngImport: i0,
			template: "<div class=\"cta\">\n  <ng-content></ng-content>\n</div>\n",
			styles: [".cta{border-top:1px solid var(--ta-neutral-main);padding-top:var(--ta-space-md)}.no-card-border .cta{border-width:0px}\n"]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: CardCtaComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-card-cta",
			standalone: true,
			template: "<div class=\"cta\">\n  <ng-content></ng-content>\n</div>\n",
			styles: [".cta{border-top:1px solid var(--ta-neutral-main);padding-top:var(--ta-space-md)}.no-card-border .cta{border-width:0px}\n"]
		}]
	}],
	ctorParameters: () => []
});
var CardImageComponent = class CardImageComponent {
	constructor() {
		this.src = input("", ...ngDevMode ? [{ debugName: "src" }] : /* istanbul ignore next */ []);
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: CardImageComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.1.0",
			version: "22.2.6",
			type: CardImageComponent,
			isStandalone: true,
			selector: "ta-card-image",
			inputs: { src: {
				classPropertyName: "src",
				publicName: "src",
				isSignal: true,
				isRequired: false,
				transformFunction: null
			} },
			ngImport: i0,
			template: "<div class=\"img-container\">\n  <img [src]=\"this.src()\" class=\"img\" />\n  <div class=\"img-overlays\">\n    <div class=\"img-overlay img-overlay-start\">\n      <ng-content select=\"[imageOverlayStart]\"></ng-content>\n    </div>\n    <div class=\"img-overlay img-overlay-end\">\n      <ng-content select=\"[imageOverlayEnd]\"></ng-content>\n    </div>\n  </div>\n</div>\n",
			styles: [".img-container{position:relative;aspect-ratio:var(--ta-components-card-image-aspect-ratio);overflow:hidden;border-radius:var(--ta-components-card-image-border-radius)}.img-container .img{display:block;width:100%;height:100%;object-fit:cover}.img-overlays{position:absolute;top:var(--ta-space-sm);left:var(--ta-space-sm);right:var(--ta-space-sm);display:flex;align-items:flex-start;justify-content:space-between;gap:var(--ta-space-xs);pointer-events:none}.img-overlay{display:flex;flex-wrap:wrap;align-items:center;gap:var(--ta-space-xs);pointer-events:auto}.img-overlay:empty{display:none}.img-overlay-start{flex:1 1 auto;min-width:0}.img-overlay-end{flex:0 1 auto;min-width:0;margin-left:auto;justify-content:flex-end}\n"]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: CardImageComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-card-image",
			standalone: true,
			template: "<div class=\"img-container\">\n  <img [src]=\"this.src()\" class=\"img\" />\n  <div class=\"img-overlays\">\n    <div class=\"img-overlay img-overlay-start\">\n      <ng-content select=\"[imageOverlayStart]\"></ng-content>\n    </div>\n    <div class=\"img-overlay img-overlay-end\">\n      <ng-content select=\"[imageOverlayEnd]\"></ng-content>\n    </div>\n  </div>\n</div>\n",
			styles: [".img-container{position:relative;aspect-ratio:var(--ta-components-card-image-aspect-ratio);overflow:hidden;border-radius:var(--ta-components-card-image-border-radius)}.img-container .img{display:block;width:100%;height:100%;object-fit:cover}.img-overlays{position:absolute;top:var(--ta-space-sm);left:var(--ta-space-sm);right:var(--ta-space-sm);display:flex;align-items:flex-start;justify-content:space-between;gap:var(--ta-space-xs);pointer-events:none}.img-overlay{display:flex;flex-wrap:wrap;align-items:center;gap:var(--ta-space-xs);pointer-events:auto}.img-overlay:empty{display:none}.img-overlay-start{flex:1 1 auto;min-width:0}.img-overlay-end{flex:0 1 auto;min-width:0;margin-left:auto;justify-content:flex-end}\n"]
		}]
	}],
	ctorParameters: () => [],
	propDecorators: { src: [{
		type: i0.Input,
		args: [{
			isSignal: true,
			alias: "src",
			required: false
		}]
	}] }
});
var CardHeaderComponent = class CardHeaderComponent {
	constructor() {}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: CardHeaderComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "14.0.0",
			version: "22.2.6",
			type: CardHeaderComponent,
			isStandalone: true,
			selector: "ta-card-header",
			ngImport: i0,
			template: "<div class=\"header\">\n  <div class=\"header-tag\">\n    <ng-content select=\"ta-card-tag\"></ng-content>\n  </div>\n  <div class=\"header-title\">\n    <div class=\"title\">\n      <ng-content select=\"ta-card-title\"></ng-content>\n    </div>\n    <div class=\"subtitle\">\n      <ng-content select=\"ta-card-subtitle\"></ng-content>\n    </div>\n  </div>\n</div>\n",
			styles: [".header-tag{margin-bottom:var(--ta-space-md)}.header-title{border-bottom:1px solid var(--ta-neutral-main)}.header-title{padding-bottom:var(--ta-space-xs)}.header-title .title{font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-bold-weight)}.header-title .subtitle{font-size:var(--ta-font-body-xs-default-size);font-weight:var(--ta-font-body-xs-default-weight)}:host-context(.invert) .header-title{border-bottom-color:var(--ta-components-card-invert-separator)}:host-context(.invert) .subtitle{color:var(--ta-components-card-invert-secondary)}.no-card-border .header-title{border-width:0px}\n"]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: CardHeaderComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-card-header",
			standalone: true,
			template: "<div class=\"header\">\n  <div class=\"header-tag\">\n    <ng-content select=\"ta-card-tag\"></ng-content>\n  </div>\n  <div class=\"header-title\">\n    <div class=\"title\">\n      <ng-content select=\"ta-card-title\"></ng-content>\n    </div>\n    <div class=\"subtitle\">\n      <ng-content select=\"ta-card-subtitle\"></ng-content>\n    </div>\n  </div>\n</div>\n",
			styles: [".header-tag{margin-bottom:var(--ta-space-md)}.header-title{border-bottom:1px solid var(--ta-neutral-main)}.header-title{padding-bottom:var(--ta-space-xs)}.header-title .title{font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-bold-weight)}.header-title .subtitle{font-size:var(--ta-font-body-xs-default-size);font-weight:var(--ta-font-body-xs-default-weight)}:host-context(.invert) .header-title{border-bottom-color:var(--ta-components-card-invert-separator)}:host-context(.invert) .subtitle{color:var(--ta-components-card-invert-secondary)}.no-card-border .header-title{border-width:0px}\n"]
		}]
	}],
	ctorParameters: () => []
});
var CardSubtitleComponent = class CardSubtitleComponent {
	constructor() {}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: CardSubtitleComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "14.0.0",
			version: "22.2.6",
			type: CardSubtitleComponent,
			isStandalone: true,
			selector: "ta-card-subtitle",
			ngImport: i0,
			template: "<ng-content></ng-content>\n",
			styles: [""]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: CardSubtitleComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-card-subtitle",
			standalone: true,
			template: "<ng-content></ng-content>\n"
		}]
	}],
	ctorParameters: () => []
});
var CardTagComponent = class CardTagComponent {
	constructor() {}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: CardTagComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "14.0.0",
			version: "22.2.6",
			type: CardTagComponent,
			isStandalone: true,
			selector: "ta-card-tag",
			ngImport: i0,
			template: "<ng-content></ng-content>\n",
			styles: [""]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: CardTagComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-card-tag",
			standalone: true,
			template: "<ng-content></ng-content>\n"
		}]
	}],
	ctorParameters: () => []
});
var CardTitleComponent = class CardTitleComponent {
	constructor() {}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: CardTitleComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "14.0.0",
			version: "22.2.6",
			type: CardTitleComponent,
			isStandalone: true,
			selector: "ta-card-title",
			ngImport: i0,
			template: "<ng-content></ng-content>\n",
			styles: [""]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: CardTitleComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-card-title",
			standalone: true,
			template: "<ng-content></ng-content>\n"
		}]
	}],
	ctorParameters: () => []
});
var ContainerValidationComponent = class ContainerValidationComponent extends TaBaseComponent {
	constructor() {
		super();
		this.disabled = input(false, ...ngDevMode ? [{ debugName: "disabled" }] : /* istanbul ignore next */ []);
		this.title = input("validation.modal.title", ...ngDevMode ? [{ debugName: "title" }] : /* istanbul ignore next */ []);
		this.subtitle = input("validation.modal.content", ...ngDevMode ? [{ debugName: "subtitle" }] : /* istanbul ignore next */ []);
		this.variant = input("modal", ...ngDevMode ? [{ debugName: "variant" }] : /* istanbul ignore next */ []);
		this.validated = output();
		this.isModalOpen = signal(false, ...ngDevMode ? [{ debugName: "isModalOpen" }] : /* istanbul ignore next */ []);
		this.isInlineOpen = computed(() => this.variant() === "inline" && this.isModalOpen(), ...ngDevMode ? [{ debugName: "isInlineOpen" }] : /* istanbul ignore next */ []);
		TaTranslationUI.getInstance();
	}
	openModal() {
		if (this.disabled()) return;
		this.isModalOpen.set(true);
	}
	onNoClick() {
		this.isModalOpen.set(false);
	}
	onYesClick() {
		this.isModalOpen.set(false);
		this.validated.emit();
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: ContainerValidationComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: ContainerValidationComponent,
			isStandalone: true,
			selector: "ta-container-validation",
			inputs: {
				disabled: {
					classPropertyName: "disabled",
					publicName: "disabled",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				title: {
					classPropertyName: "title",
					publicName: "title",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				subtitle: {
					classPropertyName: "subtitle",
					publicName: "subtitle",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				variant: {
					classPropertyName: "variant",
					publicName: "variant",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			outputs: { validated: "validated" },
			usesInheritance: true,
			ngImport: i0,
			template: "@if (!this.isInlineOpen()) {\n  <div stopPropagationActivation (click)=\"this.openModal()\">\n    <ng-content></ng-content>\n  </div>\n}\n\n@if (this.isInlineOpen()) {\n  <div class=\"validation-inline\">\n    <span class=\"validation-inline__title\">{{ this.title() | translate }}</span>\n    <ta-text class=\"validation-inline__body\">{{ this.subtitle() | translate }}</ta-text>\n    <div class=\"validation-inline__actions\">\n      <ta-button type=\"tertiary\" size=\"small\" (action)=\"this.onNoClick()\">\n        {{ 'ui.container.validation.modal.cta.cancel' | translate }}\n      </ta-button>\n      <ta-button type=\"danger\" size=\"small\" (action)=\"this.onYesClick()\">\n        {{ 'ui.container.validation.modal.cta.ok' | translate }}\n      </ta-button>\n    </div>\n  </div>\n}\n\n@if (this.variant() === 'modal') {\n  <ta-modal\n    [open]=\"this.isModalOpen()\"\n    size=\"small\"\n    [title]=\"this.title() | translate\"\n    [closeOnBackdrop]=\"false\"\n    (closeEvent)=\"this.onNoClick()\"\n  >\n    <div modal-content>\n      <ta-text>{{ this.subtitle() | translate }}</ta-text>\n    </div>\n    <div modal-footer>\n      <ta-button type=\"danger\" (action)=\"this.onNoClick()\">\n        {{ 'ui.container.validation.modal.cta.cancel' | translate }}\n      </ta-button>\n      <ta-button type=\"primary\" (action)=\"this.onYesClick()\">\n        {{ 'ui.container.validation.modal.cta.ok' | translate }}\n      </ta-button>\n    </div>\n  </ta-modal>\n}\n",
			styles: [".validation-inline{display:flex;flex-direction:column;gap:var(--ta-space-sm);padding:var(--ta-space-md);border:1px solid var(--ta-border-alert);border-radius:var(--ta-radius-rounded);background:var(--ta-semantic-red-subtle)}.validation-inline__title{font-family:var(--ta-font-display-family);font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-bold-weight);line-height:1.3;letter-spacing:-.015em;color:var(--ta-text-alert)}.validation-inline__body{font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight);line-height:1.55;color:var(--ta-text-secondary);text-wrap:pretty}.validation-inline__actions{flex-wrap:nowrap;display:flex;align-items:center;justify-content:flex-end;gap:var(--ta-space-sm);flex-wrap:wrap}\n"],
			dependencies: [
				{
					kind: "component",
					type: ButtonComponent,
					selector: "ta-button",
					inputs: [
						"state",
						"type",
						"size",
						"icon",
						"options",
						"stopPropagationActivation"
					],
					outputs: ["action"]
				},
				{
					kind: "component",
					type: TextComponent,
					selector: "ta-text",
					inputs: [
						"size",
						"isBold",
						"color"
					]
				},
				{
					kind: "component",
					type: TaModalComponent,
					selector: "ta-modal",
					inputs: [
						"open",
						"size",
						"title",
						"overline",
						"tone",
						"showClose",
						"closeOnBackdrop",
						"contentFit"
					],
					outputs: ["closeEvent"]
				},
				{
					kind: "ngmodule",
					type: TranslateModule
				},
				{
					kind: "pipe",
					type: i1$3.TranslatePipe,
					name: "translate"
				}
			]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: ContainerValidationComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-container-validation",
			imports: [
				ButtonComponent,
				TextComponent,
				TaModalComponent,
				TranslateModule
			],
			template: "@if (!this.isInlineOpen()) {\n  <div stopPropagationActivation (click)=\"this.openModal()\">\n    <ng-content></ng-content>\n  </div>\n}\n\n@if (this.isInlineOpen()) {\n  <div class=\"validation-inline\">\n    <span class=\"validation-inline__title\">{{ this.title() | translate }}</span>\n    <ta-text class=\"validation-inline__body\">{{ this.subtitle() | translate }}</ta-text>\n    <div class=\"validation-inline__actions\">\n      <ta-button type=\"tertiary\" size=\"small\" (action)=\"this.onNoClick()\">\n        {{ 'ui.container.validation.modal.cta.cancel' | translate }}\n      </ta-button>\n      <ta-button type=\"danger\" size=\"small\" (action)=\"this.onYesClick()\">\n        {{ 'ui.container.validation.modal.cta.ok' | translate }}\n      </ta-button>\n    </div>\n  </div>\n}\n\n@if (this.variant() === 'modal') {\n  <ta-modal\n    [open]=\"this.isModalOpen()\"\n    size=\"small\"\n    [title]=\"this.title() | translate\"\n    [closeOnBackdrop]=\"false\"\n    (closeEvent)=\"this.onNoClick()\"\n  >\n    <div modal-content>\n      <ta-text>{{ this.subtitle() | translate }}</ta-text>\n    </div>\n    <div modal-footer>\n      <ta-button type=\"danger\" (action)=\"this.onNoClick()\">\n        {{ 'ui.container.validation.modal.cta.cancel' | translate }}\n      </ta-button>\n      <ta-button type=\"primary\" (action)=\"this.onYesClick()\">\n        {{ 'ui.container.validation.modal.cta.ok' | translate }}\n      </ta-button>\n    </div>\n  </ta-modal>\n}\n",
			styles: [".validation-inline{display:flex;flex-direction:column;gap:var(--ta-space-sm);padding:var(--ta-space-md);border:1px solid var(--ta-border-alert);border-radius:var(--ta-radius-rounded);background:var(--ta-semantic-red-subtle)}.validation-inline__title{font-family:var(--ta-font-display-family);font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-bold-weight);line-height:1.3;letter-spacing:-.015em;color:var(--ta-text-alert)}.validation-inline__body{font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight);line-height:1.55;color:var(--ta-text-secondary);text-wrap:pretty}.validation-inline__actions{flex-wrap:nowrap;display:flex;align-items:center;justify-content:flex-end;gap:var(--ta-space-sm);flex-wrap:wrap}\n"]
		}]
	}],
	ctorParameters: () => [],
	propDecorators: {
		disabled: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "disabled",
				required: false
			}]
		}],
		title: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "title",
				required: false
			}]
		}],
		subtitle: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "subtitle",
				required: false
			}]
		}],
		variant: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "variant",
				required: false
			}]
		}],
		validated: [{
			type: i0.Output,
			args: ["validated"]
		}]
	}
});
var ValidationModal = class ValidationModal extends TaBaseModal {
	constructor() {
		super();
		this.title = computed(() => this.modalState()?.input()?.title ?? "validation.modal.title", ...ngDevMode ? [{ debugName: "title" }] : /* istanbul ignore next */ []);
		this.subtitle = computed(() => this.modalState()?.input()?.subtitle ?? "validation.modal.content", ...ngDevMode ? [{ debugName: "subtitle" }] : /* istanbul ignore next */ []);
		TaTranslationUI.getInstance();
	}
	onNoClick() {
		this.dismiss();
	}
	onYesClick() {
		this.confirm(true);
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: ValidationModal,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "14.0.0",
			version: "22.2.6",
			type: ValidationModal,
			isStandalone: true,
			selector: "ta-validation-modal",
			usesInheritance: true,
			ngImport: i0,
			template: "<ta-modal\n  [open]=\"this.isOpen()\"\n  size=\"small\"\n  [title]=\"this.title() | translate\"\n  [closeOnBackdrop]=\"false\"\n  (closeEvent)=\"this.onNoClick()\"\n>\n  <div modal-content>\n    <ta-text>{{ this.subtitle() | translate }}</ta-text>\n  </div>\n  <div modal-footer>\n    <ta-button type=\"danger\" (action)=\"this.onNoClick()\">\n      {{ 'ui.container.validation.modal.cta.cancel' | translate }}\n    </ta-button>\n    <ta-button type=\"primary\" (action)=\"this.onYesClick()\">\n      {{ 'ui.container.validation.modal.cta.ok' | translate }}\n    </ta-button>\n  </div>\n</ta-modal>\n",
			styles: [".container{padding-top:10px;padding-bottom:10px}.container .subtitle{padding-top:.7em;padding-bottom:1.3em}\n"],
			dependencies: [
				{
					kind: "ngmodule",
					type: TranslateModule
				},
				{
					kind: "component",
					type: ButtonComponent,
					selector: "ta-button",
					inputs: [
						"state",
						"type",
						"size",
						"icon",
						"options",
						"stopPropagationActivation"
					],
					outputs: ["action"]
				},
				{
					kind: "component",
					type: TextComponent,
					selector: "ta-text",
					inputs: [
						"size",
						"isBold",
						"color"
					]
				},
				{
					kind: "component",
					type: TaModalComponent,
					selector: "ta-modal",
					inputs: [
						"open",
						"size",
						"title",
						"overline",
						"tone",
						"showClose",
						"closeOnBackdrop",
						"contentFit"
					],
					outputs: ["closeEvent"]
				},
				{
					kind: "pipe",
					type: i1$3.TranslatePipe,
					name: "translate"
				}
			]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: ValidationModal,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-validation-modal",
			imports: [
				TranslateModule,
				ButtonComponent,
				TextComponent,
				TaModalComponent
			],
			template: "<ta-modal\n  [open]=\"this.isOpen()\"\n  size=\"small\"\n  [title]=\"this.title() | translate\"\n  [closeOnBackdrop]=\"false\"\n  (closeEvent)=\"this.onNoClick()\"\n>\n  <div modal-content>\n    <ta-text>{{ this.subtitle() | translate }}</ta-text>\n  </div>\n  <div modal-footer>\n    <ta-button type=\"danger\" (action)=\"this.onNoClick()\">\n      {{ 'ui.container.validation.modal.cta.cancel' | translate }}\n    </ta-button>\n    <ta-button type=\"primary\" (action)=\"this.onYesClick()\">\n      {{ 'ui.container.validation.modal.cta.ok' | translate }}\n    </ta-button>\n  </div>\n</ta-modal>\n",
			styles: [".container{padding-top:10px;padding-bottom:10px}.container .subtitle{padding-top:.7em;padding-bottom:1.3em}\n"]
		}]
	}],
	ctorParameters: () => []
});
var EmptyComponent = class EmptyComponent extends TaBaseComponent {
	constructor() {
		super();
		this.isEmpty = input(true, ...ngDevMode ? [{ debugName: "isEmpty" }] : /* istanbul ignore next */ []);
		this.variant = input("filled", ...ngDevMode ? [{ debugName: "variant" }] : /* istanbul ignore next */ []);
		this.isLight = input(false, ...ngDevMode ? [{ debugName: "isLight" }] : /* istanbul ignore next */ []);
		this.showMessage = input(true, ...ngDevMode ? [{ debugName: "showMessage" }] : /* istanbul ignore next */ []);
		this.text = input("ui.container.empty.title", ...ngDevMode ? [{ debugName: "text" }] : /* istanbul ignore next */ []);
		this.subtitle = input("", ...ngDevMode ? [{ debugName: "subtitle" }] : /* istanbul ignore next */ []);
		this.emptyIcon = input("sentiment_dissatisfied", ...ngDevMode ? [{ debugName: "emptyIcon" }] : /* istanbul ignore next */ []);
		this.iconSize = input("xl", ...ngDevMode ? [{ debugName: "iconSize" }] : /* istanbul ignore next */ []);
		TaTranslationUI.getInstance();
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: EmptyComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: EmptyComponent,
			isStandalone: true,
			selector: "ta-empty",
			inputs: {
				isEmpty: {
					classPropertyName: "isEmpty",
					publicName: "isEmpty",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				variant: {
					classPropertyName: "variant",
					publicName: "variant",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				isLight: {
					classPropertyName: "isLight",
					publicName: "isLight",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				showMessage: {
					classPropertyName: "showMessage",
					publicName: "showMessage",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				text: {
					classPropertyName: "text",
					publicName: "text",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				subtitle: {
					classPropertyName: "subtitle",
					publicName: "subtitle",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				emptyIcon: {
					classPropertyName: "emptyIcon",
					publicName: "emptyIcon",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				iconSize: {
					classPropertyName: "iconSize",
					publicName: "iconSize",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			usesInheritance: true,
			ngImport: i0,
			template: "@if (this.isEmpty()) {\n  <div\n    class=\"empty-container\"\n    [class.empty-container--light]=\"this.isLight()\"\n    [class.empty-container--dashed]=\"this.variant() === 'dashed'\"\n  >\n    @if (this.showMessage()) {\n      @if (!this.isLight() && this.emptyIcon()) {\n        <div class=\"empty-icon\">\n          <ta-font-icon [name]=\"this.emptyIcon()\" [type]=\"this.iconSize()\"></ta-font-icon>\n        </div>\n      }\n\n      <span class=\"empty-title\">{{ this.text() | translate }}</span>\n\n      @if (!this.isLight() && this.subtitle()) {\n        <span class=\"empty-subtitle\">{{ this.subtitle() | translate }}</span>\n      }\n\n      <ng-content select=\"[emptyAction]\"></ng-content>\n    }\n  </div>\n} @else {\n  <ng-content></ng-content>\n}\n",
			styles: [":host{display:block}.empty-container{flex-direction:column;align-items:center;display:flex;justify-content:center;margin:auto;gap:var(--ta-space-sm);padding:var(--ta-space-xl);margin:var(--ta-space-sm) auto;background:var(--ta-surface-secondary);border-radius:var(--ta-radius-rounded);text-align:center}.empty-container--light{background:var(--ta-surface-primary);padding:var(--ta-space-md)}.empty-container--dashed{background:var(--ta-surface-primary);border:1px dashed var(--ta-border-disabled);border-radius:var(--ta-radius-card);padding:var(--ta-space-xxl) var(--ta-space-lg)}.empty-icon{color:var(--ta-brand-400);margin-bottom:var(--ta-space-xs)}.empty-title{font-size:var(--ta-font-body-lg-default-size);font-weight:var(--ta-font-body-lg-default-weight);color:var(--ta-text-primary)}.empty-container--dashed .empty-title{font-family:var(--ta-font-display-family);letter-spacing:var(--ta-font-display-tracking);font-weight:var(--ta-font-h4-default-weight)}.empty-subtitle{font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight);color:var(--ta-text-secondary)}\n"],
			dependencies: [
				{
					kind: "ngmodule",
					type: TranslateModule
				},
				{
					kind: "component",
					type: FontIconComponent,
					selector: "ta-font-icon",
					inputs: ["name", "type"]
				},
				{
					kind: "pipe",
					type: i1$3.TranslatePipe,
					name: "translate"
				}
			]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: EmptyComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-empty",
			imports: [TranslateModule, FontIconComponent],
			template: "@if (this.isEmpty()) {\n  <div\n    class=\"empty-container\"\n    [class.empty-container--light]=\"this.isLight()\"\n    [class.empty-container--dashed]=\"this.variant() === 'dashed'\"\n  >\n    @if (this.showMessage()) {\n      @if (!this.isLight() && this.emptyIcon()) {\n        <div class=\"empty-icon\">\n          <ta-font-icon [name]=\"this.emptyIcon()\" [type]=\"this.iconSize()\"></ta-font-icon>\n        </div>\n      }\n\n      <span class=\"empty-title\">{{ this.text() | translate }}</span>\n\n      @if (!this.isLight() && this.subtitle()) {\n        <span class=\"empty-subtitle\">{{ this.subtitle() | translate }}</span>\n      }\n\n      <ng-content select=\"[emptyAction]\"></ng-content>\n    }\n  </div>\n} @else {\n  <ng-content></ng-content>\n}\n",
			styles: [":host{display:block}.empty-container{flex-direction:column;align-items:center;display:flex;justify-content:center;margin:auto;gap:var(--ta-space-sm);padding:var(--ta-space-xl);margin:var(--ta-space-sm) auto;background:var(--ta-surface-secondary);border-radius:var(--ta-radius-rounded);text-align:center}.empty-container--light{background:var(--ta-surface-primary);padding:var(--ta-space-md)}.empty-container--dashed{background:var(--ta-surface-primary);border:1px dashed var(--ta-border-disabled);border-radius:var(--ta-radius-card);padding:var(--ta-space-xxl) var(--ta-space-lg)}.empty-icon{color:var(--ta-brand-400);margin-bottom:var(--ta-space-xs)}.empty-title{font-size:var(--ta-font-body-lg-default-size);font-weight:var(--ta-font-body-lg-default-weight);color:var(--ta-text-primary)}.empty-container--dashed .empty-title{font-family:var(--ta-font-display-family);letter-spacing:var(--ta-font-display-tracking);font-weight:var(--ta-font-h4-default-weight)}.empty-subtitle{font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight);color:var(--ta-text-secondary)}\n"]
		}]
	}],
	ctorParameters: () => [],
	propDecorators: {
		isEmpty: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "isEmpty",
				required: false
			}]
		}],
		variant: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "variant",
				required: false
			}]
		}],
		isLight: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "isLight",
				required: false
			}]
		}],
		showMessage: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "showMessage",
				required: false
			}]
		}],
		text: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "text",
				required: false
			}]
		}],
		subtitle: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "subtitle",
				required: false
			}]
		}],
		emptyIcon: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "emptyIcon",
				required: false
			}]
		}],
		iconSize: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "iconSize",
				required: false
			}]
		}]
	}
});
var ErrorComponent = class ErrorComponent extends TaBaseComponent {
	onRetry() {
		this.retry.emit();
	}
	constructor() {
		super();
		this.message = input("", ...ngDevMode ? [{ debugName: "message" }] : /* istanbul ignore next */ []);
		this.code = input(200, ...ngDevMode ? [{ debugName: "code" }] : /* istanbul ignore next */ []);
		this.showRetry = input(true, ...ngDevMode ? [{ debugName: "showRetry" }] : /* istanbul ignore next */ []);
		this.retryLabel = input("ui.container.error.retry", ...ngDevMode ? [{ debugName: "retryLabel" }] : /* istanbul ignore next */ []);
		this.retry = output();
		TaTranslationUI.getInstance();
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: ErrorComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: ErrorComponent,
			isStandalone: true,
			selector: "ta-error",
			inputs: {
				message: {
					classPropertyName: "message",
					publicName: "message",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				code: {
					classPropertyName: "code",
					publicName: "code",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				showRetry: {
					classPropertyName: "showRetry",
					publicName: "showRetry",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				retryLabel: {
					classPropertyName: "retryLabel",
					publicName: "retryLabel",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			outputs: { retry: "retry" },
			usesInheritance: true,
			ngImport: i0,
			template: "@if (this.message() === '') {\n  <ng-content></ng-content>\n} @else {\n  <div class=\"error-container\">\n    <div class=\"error-icon\">\n      <ta-font-icon name=\"sentiment_very_dissatisfied\" type=\"xl\"></ta-font-icon>\n    </div>\n\n    <span class=\"error-title\">{{ 'ui.container.error.title' | translate }}</span>\n    <span class=\"error-message\">{{ this.message() | translate }}</span>\n\n    @if (this.showRetry()) {\n      <div class=\"error-cta\">\n        <ta-button type=\"secondary\" (action)=\"this.onRetry()\">\n          {{ this.retryLabel() | translate }}\n        </ta-button>\n      </div>\n    }\n  </div>\n}\n",
			styles: [":host{display:block}.error-container{flex-direction:column;align-items:center;display:flex;justify-content:center;margin:auto;gap:var(--ta-space-sm);padding:var(--ta-space-xl);margin:var(--ta-space-sm) auto;background:var(--ta-surface-secondary);border-radius:var(--ta-radius-rounded);text-align:center}.error-icon{color:var(--ta-semantic-red);margin-bottom:var(--ta-space-xs)}.error-title{font-size:var(--ta-font-body-lg-default-size);font-weight:var(--ta-font-body-lg-default-weight);color:var(--ta-text-primary)}.error-message{font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight);color:var(--ta-text-secondary)}.error-cta{margin-top:var(--ta-space-sm)}\n"],
			dependencies: [
				{
					kind: "ngmodule",
					type: TranslateModule
				},
				{
					kind: "component",
					type: FontIconComponent,
					selector: "ta-font-icon",
					inputs: ["name", "type"]
				},
				{
					kind: "component",
					type: ButtonComponent,
					selector: "ta-button",
					inputs: [
						"state",
						"type",
						"size",
						"icon",
						"options",
						"stopPropagationActivation"
					],
					outputs: ["action"]
				},
				{
					kind: "pipe",
					type: i1$3.TranslatePipe,
					name: "translate"
				}
			]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: ErrorComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-error",
			imports: [
				TranslateModule,
				FontIconComponent,
				ButtonComponent
			],
			template: "@if (this.message() === '') {\n  <ng-content></ng-content>\n} @else {\n  <div class=\"error-container\">\n    <div class=\"error-icon\">\n      <ta-font-icon name=\"sentiment_very_dissatisfied\" type=\"xl\"></ta-font-icon>\n    </div>\n\n    <span class=\"error-title\">{{ 'ui.container.error.title' | translate }}</span>\n    <span class=\"error-message\">{{ this.message() | translate }}</span>\n\n    @if (this.showRetry()) {\n      <div class=\"error-cta\">\n        <ta-button type=\"secondary\" (action)=\"this.onRetry()\">\n          {{ this.retryLabel() | translate }}\n        </ta-button>\n      </div>\n    }\n  </div>\n}\n",
			styles: [":host{display:block}.error-container{flex-direction:column;align-items:center;display:flex;justify-content:center;margin:auto;gap:var(--ta-space-sm);padding:var(--ta-space-xl);margin:var(--ta-space-sm) auto;background:var(--ta-surface-secondary);border-radius:var(--ta-radius-rounded);text-align:center}.error-icon{color:var(--ta-semantic-red);margin-bottom:var(--ta-space-xs)}.error-title{font-size:var(--ta-font-body-lg-default-size);font-weight:var(--ta-font-body-lg-default-weight);color:var(--ta-text-primary)}.error-message{font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight);color:var(--ta-text-secondary)}.error-cta{margin-top:var(--ta-space-sm)}\n"]
		}]
	}],
	ctorParameters: () => [],
	propDecorators: {
		message: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "message",
				required: false
			}]
		}],
		code: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "code",
				required: false
			}]
		}],
		showRetry: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "showRetry",
				required: false
			}]
		}],
		retryLabel: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "retryLabel",
				required: false
			}]
		}],
		retry: [{
			type: i0.Output,
			args: ["retry"]
		}]
	}
});
const cardPlaceholder = {
	type: "item",
	children: [
		{
			type: "col",
			children: [{
				type: "row",
				children: [
					{
						type: "col",
						gridSize: 8,
						attributes: ["big"],
						repeat: 1
					},
					{
						type: "col",
						gridSize: 4,
						attributes: ["empty", "big"],
						repeat: 1
					},
					{
						type: "col",
						gridSize: 4,
						repeat: 1
					}
				],
				repeat: 1
			}],
			repeat: 1
		},
		{
			type: "col",
			gridSize: 2,
			children: [{
				type: "avatar",
				repeat: 1
			}],
			repeat: 1
		},
		{
			type: "col",
			gridSize: 12,
			children: [{
				type: "row",
				children: [{
					type: "col",
					gridSize: 8,
					repeat: 1
				}, {
					type: "col",
					gridSize: 4,
					attributes: ["empty"],
					repeat: 1
				}],
				repeat: 2
			}],
			repeat: 1
		},
		{
			type: "row",
			children: [{
				type: "col",
				gridSize: 12,
				repeat: 6
			}],
			repeat: 1
		}
	],
	repeat: 1
};
const morePlaceholder = {
	type: "row",
	children: [
		{
			type: "col",
			gridSize: 4,
			attributes: ["big", "empty"],
			repeat: 1
		},
		{
			type: "col",
			gridSize: 4,
			attributes: ["big"],
			repeat: 1
		},
		{
			type: "col",
			gridSize: 4,
			attributes: ["big", "empty"],
			repeat: 1
		},
		{
			type: "col",
			gridSize: 12,
			attributes: ["empty"],
			repeat: 1
		}
	],
	repeat: 3
};
const fileListPlaceholder = {
	type: "container",
	attributes: ["block"],
	children: [{
		type: "item",
		attributes: ["no-shadow"],
		gridSize: 3,
		repeat: 1,
		children: [{
			type: "col",
			gridSize: 4,
			repeat: 9,
			children: [{
				type: "picture",
				repeat: 1
			}]
		}]
	}],
	repeat: 1
};
const cardListPlaceholder = {
	type: "container",
	children: [{
		type: "container",
		children: [cardPlaceholder],
		repeat: 3
	}, {
		type: "container",
		children: [morePlaceholder],
		repeat: 3
	}],
	repeat: 1
};
const detailPlaceholder = {
	type: "container",
	children: [{
		type: "container",
		children: [cardPlaceholder],
		repeat: 2
	}],
	repeat: 1
};
const getPlaceholderConfig = (placeHolder) => {
	switch (placeHolder) {
		case "cardList": return cardListPlaceholder;
		case "detail": return detailPlaceholder;
		case "fileList": return fileListPlaceholder;
		default: return cardPlaceholder;
	}
};
var PlaceholderComponent = class PlaceholderComponent {
	constructor() {
		this.placeholder = input.required(...ngDevMode ? [{ debugName: "placeholder" }] : /* istanbul ignore next */ []);
	}
	getFakeArray(num) {
		return createRange(num);
	}
	getColClass(gridSize) {
		return gridSize ? `ph-col-${gridSize}` : "";
	}
	getAttributesClass(attributes) {
		return attributes ? attributes.join(" ") : "";
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: PlaceholderComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: PlaceholderComponent,
			isStandalone: true,
			selector: "ta-placeholder",
			inputs: { placeholder: {
				classPropertyName: "placeholder",
				publicName: "placeholder",
				isSignal: true,
				isRequired: true,
				transformFunction: null
			} },
			ngImport: i0,
			template: "<div class=\"placeholder-container\">\n  <ng-template\n    [ngTemplateOutlet]=\"Item\"\n    [ngTemplateOutletContext]=\"{ placeholder: this.placeholder }\"\n  ></ng-template>\n</div>\n\n<ng-template #Item let-placeholderItem=\"placeholder\">\n  @for (index of this.getFakeArray(placeholderItem.repeat); track index) {\n  @switch (placeholderItem.type) { @case ('container') {\n  <ng-template\n    [ngTemplateOutlet]=\"Children\"\n    [ngTemplateOutletContext]=\"{\n      children: placeholderItem.children\n    }\"\n  ></ng-template>\n  } @case ('row') {\n  <div\n    class=\"ph-row\"\n    [ngClass]=\"this.getAttributesClass(placeholderItem.attributes)\"\n  >\n    <ng-template\n      [ngTemplateOutlet]=\"Children\"\n      [ngTemplateOutletContext]=\"{\n        children: placeholderItem.children\n      }\"\n    ></ng-template>\n  </div>\n  } @case ('item') {\n  <div\n    class=\"ph-item\"\n    [ngClass]=\"this.getAttributesClass(placeholderItem.attributes)\"\n  >\n    <ng-template\n      [ngTemplateOutlet]=\"Children\"\n      [ngTemplateOutletContext]=\"{\n        children: placeholderItem.children\n      }\"\n    ></ng-template>\n  </div>\n  } @case ('col') {\n  <div\n    [ngClass]=\"\n      this.getColClass(placeholderItem.gridSize) +\n      ' ' +\n      this.getAttributesClass(placeholderItem.attributes)\n    \"\n  >\n    <ng-template\n      [ngTemplateOutlet]=\"Children\"\n      [ngTemplateOutletContext]=\"{\n        children: placeholderItem.children\n      }\"\n    ></ng-template>\n  </div>\n  } @case ('picture') {\n  <div\n    class=\"ph-picture\"\n    [ngClass]=\"this.getColClass(placeholderItem.gridSize)\"\n  ></div>\n  } @case ('avatar') {\n  <div\n    class=\"ph-avatar\"\n    [ngClass]=\"this.getColClass(placeholderItem.gridSize)\"\n  ></div>\n  } @default {\n  <ng-template\n    [ngTemplateOutlet]=\"Children\"\n    [ngTemplateOutletContext]=\"{\n      children: placeholderItem.children\n    }\"\n  ></ng-template>\n  } } }\n</ng-template>\n\n<ng-template #Children let-children=\"children\">\n  @for (child of children; track child) {\n  <ng-template\n    [ngTemplateOutlet]=\"Item\"\n    [ngTemplateOutletContext]=\"{ placeholder: child }\"\n  ></ng-template>\n  }\n</ng-template>\n",
			styles: [""],
			dependencies: [{
				kind: "directive",
				type: NgTemplateOutlet,
				selector: "[ngTemplateOutlet]",
				inputs: [
					"ngTemplateOutletContext",
					"ngTemplateOutlet",
					"ngTemplateOutletInjector"
				]
			}, {
				kind: "directive",
				type: NgClass,
				selector: "[ngClass]",
				inputs: ["class", "ngClass"]
			}]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: PlaceholderComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-placeholder",
			imports: [NgTemplateOutlet, NgClass],
			template: "<div class=\"placeholder-container\">\n  <ng-template\n    [ngTemplateOutlet]=\"Item\"\n    [ngTemplateOutletContext]=\"{ placeholder: this.placeholder }\"\n  ></ng-template>\n</div>\n\n<ng-template #Item let-placeholderItem=\"placeholder\">\n  @for (index of this.getFakeArray(placeholderItem.repeat); track index) {\n  @switch (placeholderItem.type) { @case ('container') {\n  <ng-template\n    [ngTemplateOutlet]=\"Children\"\n    [ngTemplateOutletContext]=\"{\n      children: placeholderItem.children\n    }\"\n  ></ng-template>\n  } @case ('row') {\n  <div\n    class=\"ph-row\"\n    [ngClass]=\"this.getAttributesClass(placeholderItem.attributes)\"\n  >\n    <ng-template\n      [ngTemplateOutlet]=\"Children\"\n      [ngTemplateOutletContext]=\"{\n        children: placeholderItem.children\n      }\"\n    ></ng-template>\n  </div>\n  } @case ('item') {\n  <div\n    class=\"ph-item\"\n    [ngClass]=\"this.getAttributesClass(placeholderItem.attributes)\"\n  >\n    <ng-template\n      [ngTemplateOutlet]=\"Children\"\n      [ngTemplateOutletContext]=\"{\n        children: placeholderItem.children\n      }\"\n    ></ng-template>\n  </div>\n  } @case ('col') {\n  <div\n    [ngClass]=\"\n      this.getColClass(placeholderItem.gridSize) +\n      ' ' +\n      this.getAttributesClass(placeholderItem.attributes)\n    \"\n  >\n    <ng-template\n      [ngTemplateOutlet]=\"Children\"\n      [ngTemplateOutletContext]=\"{\n        children: placeholderItem.children\n      }\"\n    ></ng-template>\n  </div>\n  } @case ('picture') {\n  <div\n    class=\"ph-picture\"\n    [ngClass]=\"this.getColClass(placeholderItem.gridSize)\"\n  ></div>\n  } @case ('avatar') {\n  <div\n    class=\"ph-avatar\"\n    [ngClass]=\"this.getColClass(placeholderItem.gridSize)\"\n  ></div>\n  } @default {\n  <ng-template\n    [ngTemplateOutlet]=\"Children\"\n    [ngTemplateOutletContext]=\"{\n      children: placeholderItem.children\n    }\"\n  ></ng-template>\n  } } }\n</ng-template>\n\n<ng-template #Children let-children=\"children\">\n  @for (child of children; track child) {\n  <ng-template\n    [ngTemplateOutlet]=\"Item\"\n    [ngTemplateOutletContext]=\"{ placeholder: child }\"\n  ></ng-template>\n  }\n</ng-template>\n"
		}]
	}],
	ctorParameters: () => [],
	propDecorators: { placeholder: [{
		type: i0.Input,
		args: [{
			isSignal: true,
			alias: "placeholder",
			required: true
		}]
	}] }
});
var LoaderComponent = class LoaderComponent {
	constructor() {
		this.isLoading = input(true, ...ngDevMode ? [{ debugName: "isLoading" }] : /* istanbul ignore next */ []);
		this.skeleton = input(null, ...ngDevMode ? [{ debugName: "skeleton" }] : /* istanbul ignore next */ []);
		this.size = input("lg", ...ngDevMode ? [{ debugName: "size" }] : /* istanbul ignore next */ []);
		this.text = input("ui.container.loading.light-message", ...ngDevMode ? [{ debugName: "text" }] : /* istanbul ignore next */ []);
		TaTranslationUI.getInstance();
	}
	getPlaceholder() {
		return getPlaceholderConfig(this.skeleton() || "default");
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: LoaderComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: LoaderComponent,
			isStandalone: true,
			selector: "ta-loader",
			inputs: {
				isLoading: {
					classPropertyName: "isLoading",
					publicName: "isLoading",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				skeleton: {
					classPropertyName: "skeleton",
					publicName: "skeleton",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				size: {
					classPropertyName: "size",
					publicName: "size",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				text: {
					classPropertyName: "text",
					publicName: "text",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			ngImport: i0,
			template: "@if (this.isLoading()) {\n  @if (!this.skeleton()) {\n    <div class=\"loader\">\n      <div class=\"content\">\n        <div [ngClass]=\"'spinner ' + this.size()\">\n          <svg class=\"svg\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 80\" fill=\"none\">\n            <!-- Plan d'appartement vu du dessus -->\n\n            <!-- Murs extérieurs -->\n            <g class=\"walls-outer\">\n              <path class=\"wall wall-1\" d=\"M10 10 H90\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" />\n              <path class=\"wall wall-2\" d=\"M90 10 V70\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" />\n              <path class=\"wall wall-3\" d=\"M90 70 H10\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" />\n              <path class=\"wall wall-4\" d=\"M10 70 V10\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" />\n            </g>\n\n            <!-- Murs intérieurs -->\n            <g class=\"walls-inner\">\n              <!-- Séparation salon/cuisine -->\n              <path class=\"wall wall-5\" d=\"M55 10 V35\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" />\n              <!-- Séparation chambre -->\n              <path class=\"wall wall-6\" d=\"M55 45 V70\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" />\n              <!-- Couloir horizontal -->\n              <path class=\"wall wall-7\" d=\"M10 45 H40\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" />\n              <!-- Salle de bain -->\n              <path class=\"wall wall-8\" d=\"M40 45 V70\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" />\n            </g>\n\n            <!-- Portes (ouvertures) -->\n            <g class=\"doors\">\n              <path\n                class=\"door door-1\"\n                d=\"M40 35 Q48 35 48 43\"\n                stroke=\"currentColor\"\n                stroke-width=\"1\"\n                fill=\"none\"\n                opacity=\"0.5\"\n              />\n              <path\n                class=\"door door-2\"\n                d=\"M55 55 Q47 55 47 63\"\n                stroke=\"currentColor\"\n                stroke-width=\"1\"\n                fill=\"none\"\n                opacity=\"0.5\"\n              />\n            </g>\n\n            <!-- Meubles Salon -->\n            <g class=\"furniture salon\">\n              <!-- Canapé -->\n              <rect\n                class=\"furniture-item item-1\"\n                x=\"15\"\n                y=\"15\"\n                width=\"18\"\n                height=\"8\"\n                rx=\"1\"\n                fill=\"currentColor\"\n                opacity=\"0.3\"\n              />\n              <!-- Table basse -->\n              <rect\n                class=\"furniture-item item-2\"\n                x=\"20\"\n                y=\"26\"\n                width=\"8\"\n                height=\"5\"\n                rx=\"0.5\"\n                fill=\"currentColor\"\n                opacity=\"0.25\"\n              />\n              <!-- TV -->\n              <rect\n                class=\"furniture-item item-3\"\n                x=\"15\"\n                y=\"38\"\n                width=\"12\"\n                height=\"2\"\n                fill=\"currentColor\"\n                opacity=\"0.4\"\n              />\n            </g>\n\n            <!-- Meubles Cuisine -->\n            <g class=\"furniture kitchen\">\n              <!-- Plan de travail en L -->\n              <path class=\"furniture-item item-4\" d=\"M60 12 H88 V18 H66 V30 H60 Z\" fill=\"currentColor\" opacity=\"0.25\" />\n              <!-- Îlot central -->\n              <rect\n                class=\"furniture-item item-5\"\n                x=\"70\"\n                y=\"24\"\n                width=\"10\"\n                height=\"6\"\n                rx=\"0.5\"\n                fill=\"currentColor\"\n                opacity=\"0.2\"\n              />\n              <!-- Évier (cercle) -->\n              <circle class=\"furniture-item item-6\" cx=\"75\" cy=\"15\" r=\"2\" fill=\"currentColor\" opacity=\"0.35\" />\n            </g>\n\n            <!-- Meubles Chambre -->\n            <g class=\"furniture bedroom\">\n              <!-- Lit -->\n              <rect\n                class=\"furniture-item item-7\"\n                x=\"62\"\n                y=\"50\"\n                width=\"14\"\n                height=\"18\"\n                rx=\"1\"\n                fill=\"currentColor\"\n                opacity=\"0.3\"\n              />\n              <!-- Oreillers -->\n              <rect\n                class=\"furniture-item item-8\"\n                x=\"64\"\n                y=\"51\"\n                width=\"4\"\n                height=\"3\"\n                rx=\"0.5\"\n                fill=\"currentColor\"\n                opacity=\"0.4\"\n              />\n              <rect\n                class=\"furniture-item item-8\"\n                x=\"70\"\n                y=\"51\"\n                width=\"4\"\n                height=\"3\"\n                rx=\"0.5\"\n                fill=\"currentColor\"\n                opacity=\"0.4\"\n              />\n              <!-- Table de nuit -->\n              <rect\n                class=\"furniture-item item-9\"\n                x=\"80\"\n                y=\"55\"\n                width=\"6\"\n                height=\"6\"\n                rx=\"0.5\"\n                fill=\"currentColor\"\n                opacity=\"0.2\"\n              />\n            </g>\n\n            <!-- Salle de bain -->\n            <g class=\"furniture bathroom\">\n              <!-- Baignoire -->\n              <rect\n                class=\"furniture-item item-10\"\n                x=\"12\"\n                y=\"50\"\n                width=\"8\"\n                height=\"16\"\n                rx=\"2\"\n                stroke=\"currentColor\"\n                stroke-width=\"1\"\n                fill=\"currentColor\"\n                opacity=\"0.15\"\n              />\n              <!-- Lavabo -->\n              <circle class=\"furniture-item item-11\" cx=\"32\" cy=\"55\" r=\"3\" fill=\"currentColor\" opacity=\"0.25\" />\n              <!-- WC -->\n              <ellipse\n                class=\"furniture-item item-12\"\n                cx=\"32\"\n                cy=\"65\"\n                rx=\"2.5\"\n                ry=\"3\"\n                fill=\"currentColor\"\n                opacity=\"0.25\"\n              />\n            </g>\n\n            <!-- Fenêtres (traits sur murs extérieurs) -->\n            <g class=\"windows\">\n              <line\n                class=\"window\"\n                x1=\"25\"\n                y1=\"10\"\n                x2=\"40\"\n                y2=\"10\"\n                stroke=\"currentColor\"\n                stroke-width=\"1\"\n                opacity=\"0.6\"\n              />\n              <line\n                class=\"window\"\n                x1=\"65\"\n                y1=\"10\"\n                x2=\"80\"\n                y2=\"10\"\n                stroke=\"currentColor\"\n                stroke-width=\"1\"\n                opacity=\"0.6\"\n              />\n              <line\n                class=\"window\"\n                x1=\"90\"\n                y1=\"55\"\n                x2=\"90\"\n                y2=\"65\"\n                stroke=\"currentColor\"\n                stroke-width=\"1\"\n                opacity=\"0.6\"\n              />\n            </g>\n          </svg>\n        </div>\n        @if (this.text()) {\n          <p class=\"text\">{{ this.text() | translate }}</p>\n        }\n      </div>\n    </div>\n  } @else {\n    <ta-placeholder [placeholder]=\"this.getPlaceholder()\"></ta-placeholder>\n  }\n} @else {\n  <ng-content></ng-content>\n}\n",
			styles: [":host{display:block;width:100%}.loader{flex-direction:column;display:flex;align-items:center;gap:var(--ta-space-sm)}.loader .content{flex-direction:column;display:flex;align-items:center;gap:var(--ta-space-md)}.loader .spinner{color:var(--ta-brand-600)}.loader .spinner.sm{height:48px;width:60px}.loader .spinner.md{height:72px;width:90px}.loader .spinner.lg{height:96px;width:120px}.loader .spinner .svg{height:100%;width:100%;overflow:visible}.loader .spinner .svg .walls-outer .wall{stroke-dasharray:100;stroke-dashoffset:100;animation:draw-wall 4s ease-in-out infinite}.loader .spinner .svg .wall-1{animation-delay:0s!important}.loader .spinner .svg .wall-2{animation-delay:.15s!important}.loader .spinner .svg .wall-3{animation-delay:.3s!important}.loader .spinner .svg .wall-4{animation-delay:.45s!important}.loader .spinner .svg .walls-inner .wall{stroke-dasharray:50;stroke-dashoffset:50;animation:draw-wall-inner 4s ease-in-out infinite}.loader .spinner .svg .wall-5{animation-delay:.6s!important}.loader .spinner .svg .wall-6{animation-delay:.7s!important}.loader .spinner .svg .wall-7{animation-delay:.8s!important}.loader .spinner .svg .wall-8{animation-delay:.9s!important}.loader .spinner .svg .doors .door{stroke-dasharray:30;stroke-dashoffset:30;animation:draw-door 4s ease-out infinite;animation-delay:1s}.loader .spinner .svg .furniture .furniture-item{opacity:0;animation:fade-in-furniture 4s ease-out infinite}.loader .spinner .svg .item-1{animation-delay:1.2s!important}.loader .spinner .svg .item-2{animation-delay:1.35s!important}.loader .spinner .svg .item-3{animation-delay:1.5s!important}.loader .spinner .svg .item-4{animation-delay:1.65s!important}.loader .spinner .svg .item-5{animation-delay:1.8s!important}.loader .spinner .svg .item-6{animation-delay:1.95s!important}.loader .spinner .svg .item-7{animation-delay:2.1s!important}.loader .spinner .svg .item-8{animation-delay:2.25s!important}.loader .spinner .svg .item-9{animation-delay:2.4s!important}.loader .spinner .svg .item-10{animation-delay:2.55s!important}.loader .spinner .svg .item-11{animation-delay:2.7s!important}.loader .spinner .svg .item-12{animation-delay:2.85s!important}.loader .spinner .svg .windows .window{stroke-dasharray:20;stroke-dashoffset:20;animation:draw-window 4s ease-out infinite;animation-delay:1.1s}.loader .text{font-size:var(--ta-font-body-md-default-size);color:var(--ta-text-secondary);animation:pulse 2s ease-in-out infinite;margin:0;text-align:center}@keyframes draw-wall{0%,5%{stroke-dashoffset:100}20%{stroke-dashoffset:0}85%{stroke-dashoffset:0}to{stroke-dashoffset:100}}@keyframes draw-wall-inner{0%,15%{stroke-dashoffset:50}35%{stroke-dashoffset:0}85%{stroke-dashoffset:0}to{stroke-dashoffset:50}}@keyframes draw-door{0%,25%{stroke-dashoffset:30}45%{stroke-dashoffset:0}85%{stroke-dashoffset:0}to{stroke-dashoffset:30}}@keyframes draw-window{0%,25%{stroke-dashoffset:20}45%{stroke-dashoffset:0}85%{stroke-dashoffset:0}to{stroke-dashoffset:20}}@keyframes fade-in-furniture{0%,30%{opacity:0;transform:scale(.8)}50%{opacity:var(--target-opacity, .3);transform:scale(1)}85%{opacity:var(--target-opacity, .3);transform:scale(1)}to{opacity:0;transform:scale(.8)}}@keyframes pulse{0%,to{opacity:1}50%{opacity:.6}}\n"],
			dependencies: [
				{
					kind: "directive",
					type: NgClass,
					selector: "[ngClass]",
					inputs: ["class", "ngClass"]
				},
				{
					kind: "ngmodule",
					type: MatProgressSpinnerModule
				},
				{
					kind: "component",
					type: PlaceholderComponent,
					selector: "ta-placeholder",
					inputs: ["placeholder"]
				},
				{
					kind: "pipe",
					type: TranslatePipe,
					name: "translate"
				}
			]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: LoaderComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-loader",
			imports: [
				NgClass,
				MatProgressSpinnerModule,
				PlaceholderComponent,
				TranslatePipe
			],
			template: "@if (this.isLoading()) {\n  @if (!this.skeleton()) {\n    <div class=\"loader\">\n      <div class=\"content\">\n        <div [ngClass]=\"'spinner ' + this.size()\">\n          <svg class=\"svg\" xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 100 80\" fill=\"none\">\n            <!-- Plan d'appartement vu du dessus -->\n\n            <!-- Murs extérieurs -->\n            <g class=\"walls-outer\">\n              <path class=\"wall wall-1\" d=\"M10 10 H90\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" />\n              <path class=\"wall wall-2\" d=\"M90 10 V70\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" />\n              <path class=\"wall wall-3\" d=\"M90 70 H10\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" />\n              <path class=\"wall wall-4\" d=\"M10 70 V10\" stroke=\"currentColor\" stroke-width=\"3\" stroke-linecap=\"round\" />\n            </g>\n\n            <!-- Murs intérieurs -->\n            <g class=\"walls-inner\">\n              <!-- Séparation salon/cuisine -->\n              <path class=\"wall wall-5\" d=\"M55 10 V35\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" />\n              <!-- Séparation chambre -->\n              <path class=\"wall wall-6\" d=\"M55 45 V70\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" />\n              <!-- Couloir horizontal -->\n              <path class=\"wall wall-7\" d=\"M10 45 H40\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" />\n              <!-- Salle de bain -->\n              <path class=\"wall wall-8\" d=\"M40 45 V70\" stroke=\"currentColor\" stroke-width=\"2\" stroke-linecap=\"round\" />\n            </g>\n\n            <!-- Portes (ouvertures) -->\n            <g class=\"doors\">\n              <path\n                class=\"door door-1\"\n                d=\"M40 35 Q48 35 48 43\"\n                stroke=\"currentColor\"\n                stroke-width=\"1\"\n                fill=\"none\"\n                opacity=\"0.5\"\n              />\n              <path\n                class=\"door door-2\"\n                d=\"M55 55 Q47 55 47 63\"\n                stroke=\"currentColor\"\n                stroke-width=\"1\"\n                fill=\"none\"\n                opacity=\"0.5\"\n              />\n            </g>\n\n            <!-- Meubles Salon -->\n            <g class=\"furniture salon\">\n              <!-- Canapé -->\n              <rect\n                class=\"furniture-item item-1\"\n                x=\"15\"\n                y=\"15\"\n                width=\"18\"\n                height=\"8\"\n                rx=\"1\"\n                fill=\"currentColor\"\n                opacity=\"0.3\"\n              />\n              <!-- Table basse -->\n              <rect\n                class=\"furniture-item item-2\"\n                x=\"20\"\n                y=\"26\"\n                width=\"8\"\n                height=\"5\"\n                rx=\"0.5\"\n                fill=\"currentColor\"\n                opacity=\"0.25\"\n              />\n              <!-- TV -->\n              <rect\n                class=\"furniture-item item-3\"\n                x=\"15\"\n                y=\"38\"\n                width=\"12\"\n                height=\"2\"\n                fill=\"currentColor\"\n                opacity=\"0.4\"\n              />\n            </g>\n\n            <!-- Meubles Cuisine -->\n            <g class=\"furniture kitchen\">\n              <!-- Plan de travail en L -->\n              <path class=\"furniture-item item-4\" d=\"M60 12 H88 V18 H66 V30 H60 Z\" fill=\"currentColor\" opacity=\"0.25\" />\n              <!-- Îlot central -->\n              <rect\n                class=\"furniture-item item-5\"\n                x=\"70\"\n                y=\"24\"\n                width=\"10\"\n                height=\"6\"\n                rx=\"0.5\"\n                fill=\"currentColor\"\n                opacity=\"0.2\"\n              />\n              <!-- Évier (cercle) -->\n              <circle class=\"furniture-item item-6\" cx=\"75\" cy=\"15\" r=\"2\" fill=\"currentColor\" opacity=\"0.35\" />\n            </g>\n\n            <!-- Meubles Chambre -->\n            <g class=\"furniture bedroom\">\n              <!-- Lit -->\n              <rect\n                class=\"furniture-item item-7\"\n                x=\"62\"\n                y=\"50\"\n                width=\"14\"\n                height=\"18\"\n                rx=\"1\"\n                fill=\"currentColor\"\n                opacity=\"0.3\"\n              />\n              <!-- Oreillers -->\n              <rect\n                class=\"furniture-item item-8\"\n                x=\"64\"\n                y=\"51\"\n                width=\"4\"\n                height=\"3\"\n                rx=\"0.5\"\n                fill=\"currentColor\"\n                opacity=\"0.4\"\n              />\n              <rect\n                class=\"furniture-item item-8\"\n                x=\"70\"\n                y=\"51\"\n                width=\"4\"\n                height=\"3\"\n                rx=\"0.5\"\n                fill=\"currentColor\"\n                opacity=\"0.4\"\n              />\n              <!-- Table de nuit -->\n              <rect\n                class=\"furniture-item item-9\"\n                x=\"80\"\n                y=\"55\"\n                width=\"6\"\n                height=\"6\"\n                rx=\"0.5\"\n                fill=\"currentColor\"\n                opacity=\"0.2\"\n              />\n            </g>\n\n            <!-- Salle de bain -->\n            <g class=\"furniture bathroom\">\n              <!-- Baignoire -->\n              <rect\n                class=\"furniture-item item-10\"\n                x=\"12\"\n                y=\"50\"\n                width=\"8\"\n                height=\"16\"\n                rx=\"2\"\n                stroke=\"currentColor\"\n                stroke-width=\"1\"\n                fill=\"currentColor\"\n                opacity=\"0.15\"\n              />\n              <!-- Lavabo -->\n              <circle class=\"furniture-item item-11\" cx=\"32\" cy=\"55\" r=\"3\" fill=\"currentColor\" opacity=\"0.25\" />\n              <!-- WC -->\n              <ellipse\n                class=\"furniture-item item-12\"\n                cx=\"32\"\n                cy=\"65\"\n                rx=\"2.5\"\n                ry=\"3\"\n                fill=\"currentColor\"\n                opacity=\"0.25\"\n              />\n            </g>\n\n            <!-- Fenêtres (traits sur murs extérieurs) -->\n            <g class=\"windows\">\n              <line\n                class=\"window\"\n                x1=\"25\"\n                y1=\"10\"\n                x2=\"40\"\n                y2=\"10\"\n                stroke=\"currentColor\"\n                stroke-width=\"1\"\n                opacity=\"0.6\"\n              />\n              <line\n                class=\"window\"\n                x1=\"65\"\n                y1=\"10\"\n                x2=\"80\"\n                y2=\"10\"\n                stroke=\"currentColor\"\n                stroke-width=\"1\"\n                opacity=\"0.6\"\n              />\n              <line\n                class=\"window\"\n                x1=\"90\"\n                y1=\"55\"\n                x2=\"90\"\n                y2=\"65\"\n                stroke=\"currentColor\"\n                stroke-width=\"1\"\n                opacity=\"0.6\"\n              />\n            </g>\n          </svg>\n        </div>\n        @if (this.text()) {\n          <p class=\"text\">{{ this.text() | translate }}</p>\n        }\n      </div>\n    </div>\n  } @else {\n    <ta-placeholder [placeholder]=\"this.getPlaceholder()\"></ta-placeholder>\n  }\n} @else {\n  <ng-content></ng-content>\n}\n",
			styles: [":host{display:block;width:100%}.loader{flex-direction:column;display:flex;align-items:center;gap:var(--ta-space-sm)}.loader .content{flex-direction:column;display:flex;align-items:center;gap:var(--ta-space-md)}.loader .spinner{color:var(--ta-brand-600)}.loader .spinner.sm{height:48px;width:60px}.loader .spinner.md{height:72px;width:90px}.loader .spinner.lg{height:96px;width:120px}.loader .spinner .svg{height:100%;width:100%;overflow:visible}.loader .spinner .svg .walls-outer .wall{stroke-dasharray:100;stroke-dashoffset:100;animation:draw-wall 4s ease-in-out infinite}.loader .spinner .svg .wall-1{animation-delay:0s!important}.loader .spinner .svg .wall-2{animation-delay:.15s!important}.loader .spinner .svg .wall-3{animation-delay:.3s!important}.loader .spinner .svg .wall-4{animation-delay:.45s!important}.loader .spinner .svg .walls-inner .wall{stroke-dasharray:50;stroke-dashoffset:50;animation:draw-wall-inner 4s ease-in-out infinite}.loader .spinner .svg .wall-5{animation-delay:.6s!important}.loader .spinner .svg .wall-6{animation-delay:.7s!important}.loader .spinner .svg .wall-7{animation-delay:.8s!important}.loader .spinner .svg .wall-8{animation-delay:.9s!important}.loader .spinner .svg .doors .door{stroke-dasharray:30;stroke-dashoffset:30;animation:draw-door 4s ease-out infinite;animation-delay:1s}.loader .spinner .svg .furniture .furniture-item{opacity:0;animation:fade-in-furniture 4s ease-out infinite}.loader .spinner .svg .item-1{animation-delay:1.2s!important}.loader .spinner .svg .item-2{animation-delay:1.35s!important}.loader .spinner .svg .item-3{animation-delay:1.5s!important}.loader .spinner .svg .item-4{animation-delay:1.65s!important}.loader .spinner .svg .item-5{animation-delay:1.8s!important}.loader .spinner .svg .item-6{animation-delay:1.95s!important}.loader .spinner .svg .item-7{animation-delay:2.1s!important}.loader .spinner .svg .item-8{animation-delay:2.25s!important}.loader .spinner .svg .item-9{animation-delay:2.4s!important}.loader .spinner .svg .item-10{animation-delay:2.55s!important}.loader .spinner .svg .item-11{animation-delay:2.7s!important}.loader .spinner .svg .item-12{animation-delay:2.85s!important}.loader .spinner .svg .windows .window{stroke-dasharray:20;stroke-dashoffset:20;animation:draw-window 4s ease-out infinite;animation-delay:1.1s}.loader .text{font-size:var(--ta-font-body-md-default-size);color:var(--ta-text-secondary);animation:pulse 2s ease-in-out infinite;margin:0;text-align:center}@keyframes draw-wall{0%,5%{stroke-dashoffset:100}20%{stroke-dashoffset:0}85%{stroke-dashoffset:0}to{stroke-dashoffset:100}}@keyframes draw-wall-inner{0%,15%{stroke-dashoffset:50}35%{stroke-dashoffset:0}85%{stroke-dashoffset:0}to{stroke-dashoffset:50}}@keyframes draw-door{0%,25%{stroke-dashoffset:30}45%{stroke-dashoffset:0}85%{stroke-dashoffset:0}to{stroke-dashoffset:30}}@keyframes draw-window{0%,25%{stroke-dashoffset:20}45%{stroke-dashoffset:0}85%{stroke-dashoffset:0}to{stroke-dashoffset:20}}@keyframes fade-in-furniture{0%,30%{opacity:0;transform:scale(.8)}50%{opacity:var(--target-opacity, .3);transform:scale(1)}85%{opacity:var(--target-opacity, .3);transform:scale(1)}to{opacity:0;transform:scale(.8)}}@keyframes pulse{0%,to{opacity:1}50%{opacity:.6}}\n"]
		}]
	}],
	ctorParameters: () => [],
	propDecorators: {
		isLoading: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "isLoading",
				required: false
			}]
		}],
		skeleton: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "skeleton",
				required: false
			}]
		}],
		size: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "size",
				required: false
			}]
		}],
		text: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "text",
				required: false
			}]
		}]
	}
});
var SwiperLightComponent = class SwiperLightComponent extends TaBaseComponent {
	constructor() {
		super();
		this.items = input.required(...ngDevMode ? [{ debugName: "items" }] : /* istanbul ignore next */ []);
		this.template = input.required(...ngDevMode ? [{ debugName: "template" }] : /* istanbul ignore next */ []);
		this.swiperClasses = input("g-space-sm", ...ngDevMode ? [{ debugName: "swiperClasses" }] : /* istanbul ignore next */ []);
		this.containerClasses = input(void 0, ...ngDevMode ? [{ debugName: "containerClasses" }] : /* istanbul ignore next */ []);
		this.forced = input(false, ...ngDevMode ? [{ debugName: "forced" }] : /* istanbul ignore next */ []);
		this.classes = signal("", ...ngDevMode ? [{ debugName: "classes" }] : /* istanbul ignore next */ []);
		this._deviceInfoService = inject(TaDeviceInfoService);
		this.track = (_, item) => {
			if (Object.prototype.hasOwnProperty.call(item, "id")) return this.trackById(_, item);
			if (Object.prototype.hasOwnProperty.call(item, "key")) return this.trackByKey(_, item);
			return item;
		};
	}
	ngOnInit() {
		if (this.forced()) this.classes.set(`items ${this.swiperClasses() ?? ""}`);
		else this._registerSubscription(this._deviceInfoService.os$.subscribe((os) => {
			this.classes.set(this._deviceInfoService.isMobileOs(os) ? `items ${this.swiperClasses() ?? ""}` : this.containerClasses() ?? "");
		}));
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: SwiperLightComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: SwiperLightComponent,
			isStandalone: true,
			selector: "ta-swiper-light",
			inputs: {
				items: {
					classPropertyName: "items",
					publicName: "items",
					isSignal: true,
					isRequired: true,
					transformFunction: null
				},
				template: {
					classPropertyName: "template",
					publicName: "template",
					isSignal: true,
					isRequired: true,
					transformFunction: null
				},
				swiperClasses: {
					classPropertyName: "swiperClasses",
					publicName: "swiperClasses",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				containerClasses: {
					classPropertyName: "containerClasses",
					publicName: "containerClasses",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				forced: {
					classPropertyName: "forced",
					publicName: "forced",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			usesInheritance: true,
			ngImport: i0,
			template: "<div class=\"swiper-container\" [ngClass]=\"this.classes()\">\n  @for (item of this.items(); track this.track($index, item)) { @if\n  ((item.visible$ | async) !== false) {\n  <ng-container\n    [ngTemplateOutlet]=\"this.template()\" [ngTemplateOutletContext]=\"{ element: item }\"\n  ></ng-container>\n  } }\n</div>\n",
			styles: [".items{display:flex;justify-content:flex-start;align-items:flex-start;position:relative;width:100%;-webkit-user-select:none;user-select:none;cursor:pointer;overflow-x:auto;overflow-y:hidden;flex-wrap:nowrap}@media screen and (max-width:767px){.items::-webkit-scrollbar{display:none}}@media screen and (min-width:768px){.items::-webkit-scrollbar{height:var(--ta-space-xs)}}\n"],
			dependencies: [
				{
					kind: "directive",
					type: NgClass,
					selector: "[ngClass]",
					inputs: ["class", "ngClass"]
				},
				{
					kind: "directive",
					type: NgTemplateOutlet,
					selector: "[ngTemplateOutlet]",
					inputs: [
						"ngTemplateOutletContext",
						"ngTemplateOutlet",
						"ngTemplateOutletInjector"
					]
				},
				{
					kind: "pipe",
					type: AsyncPipe,
					name: "async"
				}
			]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: SwiperLightComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-swiper-light",
			imports: [
				NgClass,
				NgTemplateOutlet,
				AsyncPipe
			],
			template: "<div class=\"swiper-container\" [ngClass]=\"this.classes()\">\n  @for (item of this.items(); track this.track($index, item)) { @if\n  ((item.visible$ | async) !== false) {\n  <ng-container\n    [ngTemplateOutlet]=\"this.template()\" [ngTemplateOutletContext]=\"{ element: item }\"\n  ></ng-container>\n  } }\n</div>\n",
			styles: [".items{display:flex;justify-content:flex-start;align-items:flex-start;position:relative;width:100%;-webkit-user-select:none;user-select:none;cursor:pointer;overflow-x:auto;overflow-y:hidden;flex-wrap:nowrap}@media screen and (max-width:767px){.items::-webkit-scrollbar{display:none}}@media screen and (min-width:768px){.items::-webkit-scrollbar{height:var(--ta-space-xs)}}\n"]
		}]
	}],
	ctorParameters: () => [],
	propDecorators: {
		items: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "items",
				required: true
			}]
		}],
		template: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "template",
				required: true
			}]
		}],
		swiperClasses: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "swiperClasses",
				required: false
			}]
		}],
		containerClasses: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "containerClasses",
				required: false
			}]
		}],
		forced: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "forced",
				required: false
			}]
		}]
	}
});
var DataGridComponent = class DataGridComponent {
	constructor() {
		this.columns = input(2, ...ngDevMode ? [{ debugName: "columns" }] : /* istanbul ignore next */ []);
		this.orientation = input("row", ...ngDevMode ? [{ debugName: "orientation" }] : /* istanbul ignore next */ []);
	}
	getClass() {
		return `data-grid-${this.orientation()} columns-${this.columns()}`;
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: DataGridComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.1.0",
			version: "22.2.6",
			type: DataGridComponent,
			isStandalone: true,
			selector: "ta-data-grid",
			inputs: {
				columns: {
					classPropertyName: "columns",
					publicName: "columns",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				orientation: {
					classPropertyName: "orientation",
					publicName: "orientation",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			ngImport: i0,
			template: "<div class=\"data-grid\" [ngClass]=\"this.getClass()\">\n  <ng-content></ng-content>\n</div>\n",
			styles: [":host{display:block}.data-grid{display:grid;grid-template-columns:1fr;gap:1px;background:var(--ta-surface-default);border:1px solid var(--ta-surface-default);border-radius:var(--ta-radius-label);overflow:hidden}.data-grid.data-grid-fact.columns-3,.data-grid.data-grid-fact.columns-4{grid-template-columns:repeat(2,minmax(0,1fr))}@media screen and (min-width:577px){.data-grid.columns-2{grid-template-columns:repeat(2,minmax(0,1fr))}.data-grid.columns-3{grid-template-columns:repeat(3,minmax(0,1fr))}.data-grid.columns-4{grid-template-columns:repeat(4,minmax(0,1fr))}.data-grid.data-grid-fact.columns-3{grid-template-columns:repeat(3,minmax(0,1fr))}.data-grid.data-grid-fact.columns-4{grid-template-columns:repeat(4,minmax(0,1fr))}}\n"],
			dependencies: [{
				kind: "directive",
				type: NgClass,
				selector: "[ngClass]",
				inputs: ["class", "ngClass"]
			}]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: DataGridComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-data-grid",
			imports: [NgClass],
			template: "<div class=\"data-grid\" [ngClass]=\"this.getClass()\">\n  <ng-content></ng-content>\n</div>\n",
			styles: [":host{display:block}.data-grid{display:grid;grid-template-columns:1fr;gap:1px;background:var(--ta-surface-default);border:1px solid var(--ta-surface-default);border-radius:var(--ta-radius-label);overflow:hidden}.data-grid.data-grid-fact.columns-3,.data-grid.data-grid-fact.columns-4{grid-template-columns:repeat(2,minmax(0,1fr))}@media screen and (min-width:577px){.data-grid.columns-2{grid-template-columns:repeat(2,minmax(0,1fr))}.data-grid.columns-3{grid-template-columns:repeat(3,minmax(0,1fr))}.data-grid.columns-4{grid-template-columns:repeat(4,minmax(0,1fr))}.data-grid.data-grid-fact.columns-3{grid-template-columns:repeat(3,minmax(0,1fr))}.data-grid.data-grid-fact.columns-4{grid-template-columns:repeat(4,minmax(0,1fr))}}\n"]
		}]
	}],
	propDecorators: {
		columns: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "columns",
				required: false
			}]
		}],
		orientation: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "orientation",
				required: false
			}]
		}]
	}
});
var DataGridItemComponent = class DataGridItemComponent {
	constructor() {
		this.icon = input(void 0, ...ngDevMode ? [{ debugName: "icon" }] : /* istanbul ignore next */ []);
		this.label = input("", ...ngDevMode ? [{ debugName: "label" }] : /* istanbul ignore next */ []);
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: DataGridItemComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: DataGridItemComponent,
			isStandalone: true,
			selector: "ta-data-grid-item",
			inputs: {
				icon: {
					classPropertyName: "icon",
					publicName: "icon",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				label: {
					classPropertyName: "label",
					publicName: "label",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			ngImport: i0,
			template: "<div class=\"data-grid-item\">\n  <span class=\"data-grid-item-label\">\n    @if (this.icon(); as icon) {\n      <ta-font-icon [name]=\"icon\" type=\"sm\"></ta-font-icon>\n    }\n    <span class=\"data-grid-item-label-text\">{{ this.label() }}</span>\n  </span>\n  <span class=\"data-grid-item-value\">\n    <ng-content></ng-content>\n  </span>\n</div>\n",
			styles: [":host{display:block;min-width:0}.data-grid-item{height:100%;box-sizing:border-box;padding:var(--ta-space-md);background:var(--ta-surface-primary)}.data-grid-item-label{flex-wrap:nowrap;display:flex;align-items:center;gap:var(--ta-space-sm);min-width:0;color:var(--ta-icon-secondary)}.data-grid-item-value{display:block;color:var(--ta-text-primary);overflow-wrap:break-word}:host-context(.data-grid-row) .data-grid-item{flex-wrap:nowrap;align-items:center;display:flex;flex-direction:row;justify-content:space-between;gap:var(--ta-space-md)}:host-context(.data-grid-row) .data-grid-item-label-text{font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight);color:var(--ta-text-tertiary)}:host-context(.data-grid-row) .data-grid-item-value{font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-bold-weight);font-family:var(--ta-font-display-family);text-align:right}:host-context(.data-grid-stack) .data-grid-item{display:flex;flex-direction:column;gap:var(--ta-space-xs)}:host-context(.data-grid-stack) .data-grid-item-label-text{font-family:var(--ta-font-display-family);font-size:var(--ta-font-body-xs-default-size);font-weight:var(--ta-font-body-sm-bold-weight);line-height:1;letter-spacing:.12em;text-transform:uppercase;color:var(--ta-text-tertiary)}:host-context(.data-grid-stack) .data-grid-item-value{font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-default-weight);font-weight:var(--ta-font-weight-medium);line-height:1.4}:host-context(.data-grid-fact) .data-grid-item{display:flex;flex-direction:column;gap:var(--ta-space-xs)}:host-context(.data-grid-fact) .data-grid-item-label{display:contents}:host-context(.data-grid-fact) ta-font-icon{order:0;color:var(--ta-icon-accent)}:host-context(.data-grid-fact) .data-grid-item-value{order:1;font-family:var(--ta-font-display-family);font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-bold-weight);line-height:1;letter-spacing:-.02em}:host-context(.data-grid-fact) .data-grid-item-label-text{order:2;font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight);line-height:1;color:var(--ta-text-muted)}\n"],
			dependencies: [{
				kind: "component",
				type: FontIconComponent,
				selector: "ta-font-icon",
				inputs: ["name", "type"]
			}]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: DataGridItemComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-data-grid-item",
			imports: [FontIconComponent],
			template: "<div class=\"data-grid-item\">\n  <span class=\"data-grid-item-label\">\n    @if (this.icon(); as icon) {\n      <ta-font-icon [name]=\"icon\" type=\"sm\"></ta-font-icon>\n    }\n    <span class=\"data-grid-item-label-text\">{{ this.label() }}</span>\n  </span>\n  <span class=\"data-grid-item-value\">\n    <ng-content></ng-content>\n  </span>\n</div>\n",
			styles: [":host{display:block;min-width:0}.data-grid-item{height:100%;box-sizing:border-box;padding:var(--ta-space-md);background:var(--ta-surface-primary)}.data-grid-item-label{flex-wrap:nowrap;display:flex;align-items:center;gap:var(--ta-space-sm);min-width:0;color:var(--ta-icon-secondary)}.data-grid-item-value{display:block;color:var(--ta-text-primary);overflow-wrap:break-word}:host-context(.data-grid-row) .data-grid-item{flex-wrap:nowrap;align-items:center;display:flex;flex-direction:row;justify-content:space-between;gap:var(--ta-space-md)}:host-context(.data-grid-row) .data-grid-item-label-text{font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight);color:var(--ta-text-tertiary)}:host-context(.data-grid-row) .data-grid-item-value{font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-bold-weight);font-family:var(--ta-font-display-family);text-align:right}:host-context(.data-grid-stack) .data-grid-item{display:flex;flex-direction:column;gap:var(--ta-space-xs)}:host-context(.data-grid-stack) .data-grid-item-label-text{font-family:var(--ta-font-display-family);font-size:var(--ta-font-body-xs-default-size);font-weight:var(--ta-font-body-sm-bold-weight);line-height:1;letter-spacing:.12em;text-transform:uppercase;color:var(--ta-text-tertiary)}:host-context(.data-grid-stack) .data-grid-item-value{font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-default-weight);font-weight:var(--ta-font-weight-medium);line-height:1.4}:host-context(.data-grid-fact) .data-grid-item{display:flex;flex-direction:column;gap:var(--ta-space-xs)}:host-context(.data-grid-fact) .data-grid-item-label{display:contents}:host-context(.data-grid-fact) ta-font-icon{order:0;color:var(--ta-icon-accent)}:host-context(.data-grid-fact) .data-grid-item-value{order:1;font-family:var(--ta-font-display-family);font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-bold-weight);line-height:1;letter-spacing:-.02em}:host-context(.data-grid-fact) .data-grid-item-label-text{order:2;font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight);line-height:1;color:var(--ta-text-muted)}\n"]
		}]
	}],
	propDecorators: {
		icon: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "icon",
				required: false
			}]
		}],
		label: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "label",
				required: false
			}]
		}]
	}
});
var ListElementComponent = class ListElementComponent {
	constructor() {
		this.withSeparator = input(true, ...ngDevMode ? [{ debugName: "withSeparator" }] : /* istanbul ignore next */ []);
		this.highlight = input(false, ...ngDevMode ? [{ debugName: "highlight" }] : /* istanbul ignore next */ []);
		this.flexColumn = input(false, ...ngDevMode ? [{ debugName: "flexColumn" }] : /* istanbul ignore next */ []);
		this.action = output();
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: ListElementComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.1.0",
			version: "22.2.6",
			type: ListElementComponent,
			isStandalone: true,
			selector: "ta-list-element",
			inputs: {
				withSeparator: {
					classPropertyName: "withSeparator",
					publicName: "withSeparator",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				highlight: {
					classPropertyName: "highlight",
					publicName: "highlight",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				flexColumn: {
					classPropertyName: "flexColumn",
					publicName: "flexColumn",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			outputs: { action: "action" },
			ngImport: i0,
			template: "<div\n  class=\"list-element\"\n  [class.list-border]=\"this.withSeparator()\"\n  [class.highlight]=\"this.highlight()\"\n  [class.responsive-container]=\"this.flexColumn()\"\n>\n  <div class=\"titles-container\" (click)=\"this.action.emit()\">\n    <div class=\"list-title-container\">\n      <ng-content select=\"ta-list-title\"></ng-content>\n    </div>\n    <div class=\"list-sub-title-container\">\n      <ng-content select=\"ta-list-sub-title\"></ng-content>\n    </div>\n  </div>\n  <div class=\"tag-container align-center\">\n    <div class=\"list-tag-container\">\n      <ng-content select=\"ta-list-tag\"></ng-content>\n    </div>\n  </div>\n  <div class=\"list-extra-information\" (click)=\"this.action.emit()\">\n    <ng-content select=\"ta-list-extra-information\"></ng-content>\n  </div>\n</div>\n",
			styles: [":host{display:block}.list-border{border-bottom:1px solid var(--ta-components-list-separator)}:host:last-child .list-border{border-bottom:none}.list-element{display:flex;flex-direction:row;justify-content:space-between;padding:var(--ta-components-list-item-padding-vertical) var(--ta-components-list-item-padding-horizontal);border-left:var(--ta-components-list-item-accent-width) solid transparent;transition:color var(--ta-transition-fast),background-color var(--ta-transition-fast),border-color var(--ta-transition-fast)}.list-element .titles-container{margin:auto 0}.list-element .tag-container{margin-left:auto}.list-element .tag-container .list-tag-container{text-align:right;margin-left:auto}.list-element:hover{background-color:var(--ta-components-list-item-hover-background);cursor:pointer}.list-element.highlight{border-left-color:var(--ta-components-list-item-accent-color)}.responsive-container{display:flex;flex-direction:column}@media screen and (min-width:768px){.responsive-container{display:flex;flex-direction:row}}\n"]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: ListElementComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-list-element",
			standalone: true,
			template: "<div\n  class=\"list-element\"\n  [class.list-border]=\"this.withSeparator()\"\n  [class.highlight]=\"this.highlight()\"\n  [class.responsive-container]=\"this.flexColumn()\"\n>\n  <div class=\"titles-container\" (click)=\"this.action.emit()\">\n    <div class=\"list-title-container\">\n      <ng-content select=\"ta-list-title\"></ng-content>\n    </div>\n    <div class=\"list-sub-title-container\">\n      <ng-content select=\"ta-list-sub-title\"></ng-content>\n    </div>\n  </div>\n  <div class=\"tag-container align-center\">\n    <div class=\"list-tag-container\">\n      <ng-content select=\"ta-list-tag\"></ng-content>\n    </div>\n  </div>\n  <div class=\"list-extra-information\" (click)=\"this.action.emit()\">\n    <ng-content select=\"ta-list-extra-information\"></ng-content>\n  </div>\n</div>\n",
			styles: [":host{display:block}.list-border{border-bottom:1px solid var(--ta-components-list-separator)}:host:last-child .list-border{border-bottom:none}.list-element{display:flex;flex-direction:row;justify-content:space-between;padding:var(--ta-components-list-item-padding-vertical) var(--ta-components-list-item-padding-horizontal);border-left:var(--ta-components-list-item-accent-width) solid transparent;transition:color var(--ta-transition-fast),background-color var(--ta-transition-fast),border-color var(--ta-transition-fast)}.list-element .titles-container{margin:auto 0}.list-element .tag-container{margin-left:auto}.list-element .tag-container .list-tag-container{text-align:right;margin-left:auto}.list-element:hover{background-color:var(--ta-components-list-item-hover-background);cursor:pointer}.list-element.highlight{border-left-color:var(--ta-components-list-item-accent-color)}.responsive-container{display:flex;flex-direction:column}@media screen and (min-width:768px){.responsive-container{display:flex;flex-direction:row}}\n"]
		}]
	}],
	propDecorators: {
		withSeparator: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "withSeparator",
				required: false
			}]
		}],
		highlight: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "highlight",
				required: false
			}]
		}],
		flexColumn: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "flexColumn",
				required: false
			}]
		}],
		action: [{
			type: i0.Output,
			args: ["action"]
		}]
	}
});
var ListContainerComponent = class ListContainerComponent {
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: ListContainerComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "14.0.0",
			version: "22.2.6",
			type: ListContainerComponent,
			isStandalone: true,
			selector: "ta-list-container",
			ngImport: i0,
			template: "<div class=\"list-container\">\n  <ng-content></ng-content>\n</div>\n",
			styles: [".list-container{border-radius:var(--ta-components-list-radius);background-color:var(--ta-components-list-background);box-shadow:var(--ta-components-list-shadow);overflow:hidden}\n"]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: ListContainerComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-list-container",
			standalone: true,
			template: "<div class=\"list-container\">\n  <ng-content></ng-content>\n</div>\n",
			styles: [".list-container{border-radius:var(--ta-components-list-radius);background-color:var(--ta-components-list-background);box-shadow:var(--ta-components-list-shadow);overflow:hidden}\n"]
		}]
	}]
});
var ListSubTitleComponent = class ListSubTitleComponent {
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: ListSubTitleComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "14.0.0",
			version: "22.2.6",
			type: ListSubTitleComponent,
			isStandalone: true,
			selector: "ta-list-sub-title",
			ngImport: i0,
			template: "<ng-content></ng-content>\n",
			styles: [""]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: ListSubTitleComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-list-sub-title",
			standalone: true,
			template: "<ng-content></ng-content>\n"
		}]
	}]
});
var ListTagComponent = class ListTagComponent {
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: ListTagComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "14.0.0",
			version: "22.2.6",
			type: ListTagComponent,
			isStandalone: true,
			selector: "ta-list-tag",
			ngImport: i0,
			template: "<ng-content></ng-content>\n",
			styles: [""]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: ListTagComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-list-tag",
			standalone: true,
			template: "<ng-content></ng-content>\n"
		}]
	}]
});
var ListTitleComponent = class ListTitleComponent {
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: ListTitleComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "14.0.0",
			version: "22.2.6",
			type: ListTitleComponent,
			isStandalone: true,
			selector: "ta-list-title",
			ngImport: i0,
			template: "<ng-content></ng-content>\n",
			styles: [""]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: ListTitleComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-list-title",
			standalone: true,
			template: "<ng-content></ng-content>\n"
		}]
	}]
});
var ListExtraInformationComponent = class ListExtraInformationComponent {
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: ListExtraInformationComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "14.0.0",
			version: "22.2.6",
			type: ListExtraInformationComponent,
			isStandalone: true,
			selector: "ta-list-extra-information",
			ngImport: i0,
			template: "<ng-content></ng-content>\n",
			styles: [""]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: ListExtraInformationComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-list-extra-information",
			standalone: true,
			template: "<ng-content></ng-content>\n"
		}]
	}]
});
const MENU_TEMPLATE = new InjectionToken("MENU_TEMPLATE");
const MENU_MAX_HEIGHT = new InjectionToken("MENU_MAX_HEIGHT");
var TaOverlayService = class TaOverlayService extends TaBaseService {
	constructor() {
		super();
		this._onCloseSubject = new Subject();
		this.onClose$ = this._onCloseSubject.asObservable();
		this._overlay = inject(Overlay);
		this._injector = inject(Injector);
		this.defaultPositions = [
			{
				originX: "start",
				originY: "bottom",
				overlayX: "start",
				overlayY: "top"
			},
			{
				originX: "start",
				originY: "top",
				overlayX: "start",
				overlayY: "bottom"
			},
			{
				originX: "end",
				originY: "bottom",
				overlayX: "end",
				overlayY: "top"
			},
			{
				originX: "end",
				originY: "top",
				overlayX: "end",
				overlayY: "bottom"
			}
		];
	}
	openMenu(config) {
		const { menuComponent, triggerElement, template, onClose, matchTriggerWidth = true, positions = this.defaultPositions, offsetX = 2, offsetY = 2, maxHeight } = config;
		if (!triggerElement) {
			Logger.LogWarning("TaOverlayService: triggerElement is required.");
			return;
		}
		if (!menuComponent) {
			Logger.LogWarning("TaOverlayService: menuComponent is required.");
			return;
		}
		this._overlayRef?.dispose();
		this._onCloseCallback = onClose;
		const positionStrategy = this._overlay.position().flexibleConnectedTo(triggerElement).withFlexibleDimensions(true).withPush(true).withDefaultOffsetX(offsetX).withDefaultOffsetY(offsetY).withPositions(positions);
		this._overlayRef = this._overlay.create({
			positionStrategy,
			hasBackdrop: true,
			backdropClass: "cdk-overlay-transparent-backdrop",
			scrollStrategy: this._overlay.scrollStrategies.close(),
			width: matchTriggerWidth ? triggerElement.clientWidth : void 0
		});
		this._registerSubscription(this._overlayRef.backdropClick().subscribe(() => this.closeMenu()));
		const portalInjector = Injector.create({
			providers: [
				{
					provide: OverlayRef,
					useValue: this._overlayRef
				},
				{
					provide: MENU_TEMPLATE,
					useValue: template
				},
				{
					provide: MENU_MAX_HEIGHT,
					useValue: maxHeight
				}
			],
			parent: this._injector
		});
		const portal = new ComponentPortal(menuComponent, null, portalInjector);
		this._overlayRef.attach(portal);
	}
	closeMenu() {
		if (this._overlayRef) {
			this._overlayRef.dispose();
			this._overlayRef = void 0;
		}
		this._onCloseSubject.next();
		if (this._onCloseCallback) {
			this._onCloseCallback();
			this._onCloseCallback = void 0;
		}
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaOverlayService,
			deps: [],
			target: i0.ɵɵFactoryTarget.Injectable
		});
	}
	static {
		this.ɵprov = i0.ɵɵngDeclareInjectable({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaOverlayService,
			providedIn: "root"
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: TaOverlayService,
	decorators: [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}],
	ctorParameters: () => []
});
var TaDefaultPanelComponent = class TaDefaultPanelComponent {
	constructor(templateRef, maxHeight) {
		this.templateRef = templateRef;
		this.maxHeight = maxHeight;
		this.template = input(void 0, ...ngDevMode ? [{ debugName: "template" }] : /* istanbul ignore next */ []);
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaDefaultPanelComponent,
			deps: [{
				token: MENU_TEMPLATE,
				optional: true
			}, {
				token: MENU_MAX_HEIGHT,
				optional: true
			}],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: TaDefaultPanelComponent,
			isStandalone: true,
			selector: "ta-default-panel",
			inputs: { template: {
				classPropertyName: "template",
				publicName: "template",
				isSignal: true,
				isRequired: false,
				transformFunction: null
			} },
			host: { styleAttribute: "display: block; width: 100%;" },
			ngImport: i0,
			template: "<div class=\"menu-panel\" [style.max-height.px]=\"this.maxHeight\">\n  @if (this.templateRef) {\n  <ng-container [ngTemplateOutlet]=\"this.templateRef\"></ng-container>\n  } @else {\n  <ng-template>\n    Ceci est le template par defaut. Il faut renseigner un template.\n  </ng-template>\n  }\n</div>\n",
			styles: [".menu-panel{width:100%;box-sizing:border-box;background:var(--ta-components-popover-background, var(--ta-neutral-white));color:var(--ta-components-popover-color, inherit);border-radius:var(--ta-radius-rounded);box-shadow:var(--ta-shadow-black-md);overflow-y:auto}.custom-panel-header{flex:0 0 auto;padding:var(--ta-space-md);border-bottom:1px solid var(--ta-neutral-200)}.custom-panel-content{flex:1 1 auto;overflow-y:auto;padding:var(--ta-space-md)}.custom-panel-cta{flex:0 0 auto;padding:var(--ta-space-md);border-top:1px solid var(--ta-neutral-200);background:var(--ta-neutral-white)}\n"],
			dependencies: [{
				kind: "ngmodule",
				type: CommonModule
			}, {
				kind: "directive",
				type: i1.NgTemplateOutlet,
				selector: "[ngTemplateOutlet]",
				inputs: [
					"ngTemplateOutletContext",
					"ngTemplateOutlet",
					"ngTemplateOutletInjector"
				]
			}]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: TaDefaultPanelComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-default-panel",
			host: { style: "display: block; width: 100%;" },
			imports: [CommonModule],
			template: "<div class=\"menu-panel\" [style.max-height.px]=\"this.maxHeight\">\n  @if (this.templateRef) {\n  <ng-container [ngTemplateOutlet]=\"this.templateRef\"></ng-container>\n  } @else {\n  <ng-template>\n    Ceci est le template par defaut. Il faut renseigner un template.\n  </ng-template>\n  }\n</div>\n",
			styles: [".menu-panel{width:100%;box-sizing:border-box;background:var(--ta-components-popover-background, var(--ta-neutral-white));color:var(--ta-components-popover-color, inherit);border-radius:var(--ta-radius-rounded);box-shadow:var(--ta-shadow-black-md);overflow-y:auto}.custom-panel-header{flex:0 0 auto;padding:var(--ta-space-md);border-bottom:1px solid var(--ta-neutral-200)}.custom-panel-content{flex:1 1 auto;overflow-y:auto;padding:var(--ta-space-md)}.custom-panel-cta{flex:0 0 auto;padding:var(--ta-space-md);border-top:1px solid var(--ta-neutral-200);background:var(--ta-neutral-white)}\n"]
		}]
	}],
	ctorParameters: () => [{
		type: i0.TemplateRef,
		decorators: [{ type: Optional }, {
			type: Inject,
			args: [MENU_TEMPLATE]
		}]
	}, {
		type: void 0,
		decorators: [{ type: Optional }, {
			type: Inject,
			args: [MENU_MAX_HEIGHT]
		}]
	}],
	propDecorators: { template: [{
		type: i0.Input,
		args: [{
			isSignal: true,
			alias: "template",
			required: false
		}]
	}] }
});
var TaOverlayPanelComponent = class TaOverlayPanelComponent extends TaBaseComponent {
	constructor() {
		super();
		this.triggerTpl = contentChild("panelTrigger", ...ngDevMode ? [{ debugName: "triggerTpl" }] : /* istanbul ignore next */ []);
		this.contentTpl = contentChild("panelContent", ...ngDevMode ? [{ debugName: "contentTpl" }] : /* istanbul ignore next */ []);
		this.triggerHostRef = viewChild.required("triggerHost", ...ngDevMode ? [{ debugName: "triggerHostRef" }] : /* istanbul ignore next */ []);
		this.panelConfig = input.required(...ngDevMode ? [{ debugName: "panelConfig" }] : /* istanbul ignore next */ []);
		this.position = input("default", ...ngDevMode ? [{ debugName: "position" }] : /* istanbul ignore next */ []);
		this.closed = output();
		this._configWithDefaults = null;
		this._overlayService = inject(TaOverlayService);
	}
	ngAfterViewInit() {
		const config = this.panelConfig();
		if (!config) {
			Logger.LogWarning("Missing panelConfig");
			return;
		}
		if (!this.contentTpl()) {
			Logger.LogWarning("Missing panelContent");
			return;
		}
		if (!this.triggerTpl()) {
			Logger.LogWarning("Missing panelTrigger");
			return;
		}
		if (this.position() === "right") config.positions = [{
			originX: "end",
			originY: "center",
			overlayX: "start",
			overlayY: "center"
		}, {
			originX: "start",
			originY: "center",
			overlayX: "end",
			overlayY: "center"
		}];
		this._configWithDefaults = {
			...config,
			menuComponent: config.menuComponent ?? TaDefaultPanelComponent,
			triggerElement: this.triggerHostRef().nativeElement,
			template: this.contentTpl()
		};
		this._registerSubscription(this._overlayService.onClose$.subscribe(() => {
			this.closed.emit();
		}));
	}
	open(manual = false) {
		if (!manual && this._configWithDefaults && this._configWithDefaults.manualTrigger === true) return;
		if (!this._configWithDefaults?.triggerElement) {
			Logger.LogWarning("OverlayPanel: no trigger element resolved");
			return;
		}
		this._overlayService.openMenu(this._configWithDefaults);
	}
	close() {
		this._overlayService.closeMenu();
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaOverlayPanelComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.2.0",
			version: "22.2.6",
			type: TaOverlayPanelComponent,
			isStandalone: true,
			selector: "ta-overlay-panel",
			inputs: {
				panelConfig: {
					classPropertyName: "panelConfig",
					publicName: "panelConfig",
					isSignal: true,
					isRequired: true,
					transformFunction: null
				},
				position: {
					classPropertyName: "position",
					publicName: "position",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			outputs: { closed: "closed" },
			queries: [{
				propertyName: "triggerTpl",
				first: true,
				predicate: ["panelTrigger"],
				descendants: true,
				isSignal: true
			}, {
				propertyName: "contentTpl",
				first: true,
				predicate: ["panelContent"],
				descendants: true,
				isSignal: true
			}],
			viewQueries: [{
				propertyName: "triggerHostRef",
				first: true,
				predicate: ["triggerHost"],
				descendants: true,
				isSignal: true
			}],
			usesInheritance: true,
			ngImport: i0,
			template: "<div #triggerHost (click)=\"this.open()\">\n  <ng-container [ngTemplateOutlet]=\"this.triggerTpl()\"></ng-container>\n</div>\n",
			styles: [""],
			dependencies: [{
				kind: "ngmodule",
				type: CommonModule
			}, {
				kind: "directive",
				type: i1.NgTemplateOutlet,
				selector: "[ngTemplateOutlet]",
				inputs: [
					"ngTemplateOutletContext",
					"ngTemplateOutlet",
					"ngTemplateOutletInjector"
				]
			}],
			encapsulation: i0.ViewEncapsulation.None
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: TaOverlayPanelComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-overlay-panel",
			imports: [CommonModule],
			encapsulation: ViewEncapsulation.None,
			template: "<div #triggerHost (click)=\"this.open()\">\n  <ng-container [ngTemplateOutlet]=\"this.triggerTpl()\"></ng-container>\n</div>\n"
		}]
	}],
	ctorParameters: () => [],
	propDecorators: {
		triggerTpl: [{
			type: i0.ContentChild,
			args: ["panelTrigger", { isSignal: true }]
		}],
		contentTpl: [{
			type: i0.ContentChild,
			args: ["panelContent", { isSignal: true }]
		}],
		triggerHostRef: [{
			type: i0.ViewChild,
			args: ["triggerHost", { isSignal: true }]
		}],
		panelConfig: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "panelConfig",
				required: true
			}]
		}],
		position: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "position",
				required: false
			}]
		}],
		closed: [{
			type: i0.Output,
			args: ["closed"]
		}]
	}
});
export { ActionButtonComponent, AddressComponent, AnalyticsConsentBannerComponent, AnalyticsConsentSettingComponent, BadgeComponent, BannerComponent, BenefitItemComponent, BooleanIconComponent, BulletComponent, ButtonComponent, ButtonToolComponent, CardComponent, CardContentComponent, CardCtaComponent, CardHeaderComponent, CardImageComponent, CardSubtitleComponent, CardTagComponent, CardTitleComponent, CheckboxComponent, CivilityComponent, ContactInformationComponent, ContainerValidationComponent, CopyLinkButtonComponent, CriticityComponent, CriticityStatus, CultureComponent, DashboardCardComponent, DataGridComponent, DataGridItemComponent, DepartmentIconListComponent, DepartmentProfessionsComponent, DepartmentsComponent, DualButtonComponent, DurationComponent, EmptyComponent, ErrorComponent, ExpandableTextComponent, FileImageComponent, HourDateLineComponent, InlineProfileDataComponent, ItsmeButtonComponent, LabelComponent, LayoutContentComponent, LayoutFlexComponent, LayoutFullPanelComponent, LayoutHeaderComponent, LayoutHeaderDefaultComponent, LayoutHeaderLogoComponent, LayoutModalComponent, LayoutNavComponent, LayoutNotFoundComponent, LayoutPageComponent, LayoutPanelComponent, LayoutSideComponent, LayoutSideContentComponent, LayoutSideCtaComponent, LayoutTitleComponent, LayoutWithBottomNavComponent, LayoutWithPanelComponent, LinkComponent, ListContainerComponent, ListElementComponent, ListExtraInformationComponent, ListSubTitleComponent, ListTagComponent, ListTitleComponent, LoaderComponent, LogoComponent, MENU_MAX_HEIGHT, MENU_TEMPLATE, MegaoctetComponent, MessengerButtonComponent, NewComponent, NotificationBadgeComponent, NotificationBadgeContainerComponent, TaOverlayService as OverlayService, TaOverlayService, OverlineComponent, PictureInfoMessageComponent, ProgressBarComponent, ProgressBarDataComponent, ProgressCircleComponent, ProgressComponent, PwaComponent, RatingComponent, RatingDistributionComponent, ShareButtonComponent, StatTileComponent, SwiperComponent, SwiperLightComponent, TaDefaultPanelComponent, TaExpansionPanelComponent, TaModalComponent, TaOverlayPanelComponent, TaTranslationUI, TaTreeChildrenComponent, TaTreeContainerComponent, TaTreeItemComponent, TabBarComponent, TemplateModalContainerComponent as TemplateModalContainer, TemplateModalContainerComponent, TextComponent, TimeAgoComponent, TitleComponent, ToastComponent, ToggleCardComponent, TrigramComponent, TypedMessageComponent, UserLogoComponent, UsersListComponent, ValidationModal, VeriffButtonComponent, WebPushCardComponent, WhatsappButtonComponent, WrappedIconComponent, criticityLabel };

//# sourceMappingURL=ta-ui.mjs.map