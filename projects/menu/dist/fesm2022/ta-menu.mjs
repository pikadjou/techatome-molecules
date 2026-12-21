import { AsyncPipe, NgClass, NgStyle, NgTemplateOutlet } from "@angular/common";
import * as i0 from "@angular/core";
import { Component, ElementRef, Inject, Injectable, Injector, afterNextRender, computed, inject, input, signal, viewChild } from "@angular/core";
import { TaAbstractComponent, TaBaseComponent, TaSharedMenuService, TypedTemplateDirective, isNonNullable } from "@ta/utils";
import { toSignal } from "@angular/core/rxjs-interop";
import * as i2 from "@angular/material/menu";
import { MatMenuModule, MatMenuTrigger } from "@angular/material/menu";
import * as i1 from "@angular/router";
import { RouterModule } from "@angular/router";
import * as i3 from "@ngx-translate/core";
import { TranslateModule } from "@ngx-translate/core";
import { FontIconComponent, LocalIconComponent } from "@ta/icons";
import { ContainerValidationComponent, LogoComponent, NotificationBadgeComponent, SwiperLightComponent, TaModalComponent } from "@ta/ui";
import { TaLazyTranslationService } from "@ta/translation";
import { MatExpansionModule } from "@angular/material/expansion";
import { MAT_BOTTOM_SHEET_DATA } from "@angular/material/bottom-sheet";
import { BehaviorSubject, of } from "rxjs";
const hasFontIcon = (item) => {
	if (Object.prototype.hasOwnProperty.call(item, "icon")) return typeof item.icon === "string";
	return false;
};
const hasIconImage = (item) => {
	if (Object.prototype.hasOwnProperty.call(item, "icon")) return typeof item.icon === "number";
	return false;
};
const getIcon = (item) => {
	if (hasFontIcon(item) || hasIconImage(item)) return item.icon;
	return "";
};
const getFontIcon = (item) => {
	if (hasFontIcon(item)) return item.icon;
	return "";
};
var TaTranslationMenu = class TaTranslationMenu extends TaLazyTranslationService {
	constructor() {
		super("menu");
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaTranslationMenu,
			deps: [],
			target: i0.ɵɵFactoryTarget.Injectable
		});
	}
	static {
		this.ɵprov = i0.ɵɵngDeclareInjectable({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaTranslationMenu,
			providedIn: "root"
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: TaTranslationMenu,
	decorators: [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}],
	ctorParameters: () => []
});
var MenuItemComponent = class MenuItemComponent extends TaBaseComponent {
	constructor() {
		super();
		this.item = input.required(...ngDevMode ? [{ debugName: "item" }] : /* istanbul ignore next */ []);
		this.styleType = input("bloc", ...ngDevMode ? [{ debugName: "styleType" }] : /* istanbul ignore next */ []);
		this.triggerMenu = viewChild.required(MatMenuTrigger, ...ngDevMode ? [{ debugName: "triggerMenu" }] : /* istanbul ignore next */ []);
		this.isOpen = false;
		this.isMobileModalOpen = signal(false, ...ngDevMode ? [{ debugName: "isMobileModalOpen" }] : /* istanbul ignore next */ []);
		this.isMobileView = toSignal(this.breakpoints.isLessThanXS$, { initialValue: this.breakpoints.isLessThanXS });
		TaTranslationMenu.getInstance();
	}
	ngOnInit() {
		this.isOpen = this.item().defaultOpen;
	}
	getStyleType() {
		return this.styleType() + " " + this.item().style;
	}
	hasFontIcon() {
		return hasFontIcon(this.item());
	}
	hasIconImage() {
		return hasIconImage(this.item());
	}
	getIcon() {
		return getIcon(this.item());
	}
	getFontIcon() {
		return getFontIcon(this.item());
	}
	hasChild() {
		return this.item().children.length > 0;
	}
	toggle() {
		this.isOpen = !this.isOpen;
	}
	getTemplate() {
		if (this.item().isMenuPanel) return this.item().template;
		return null;
	}
	trackByFn(index, item) {
		return this.item() + "-" + item.key;
	}
	openPanelOnHover() {
		if (this.getTemplate() && !this.isMobileView()) this.triggerMenu().openMenu();
	}
	executeCallback() {
		if (!this.getTemplate()) this.item().callback?.();
		else if (this.isMobileView()) this.isMobileModalOpen.set(true);
		else this.openPanelOnHover();
	}
	getLink() {
		if (this.item().link && this.item().link !== "") return this.item().link;
		return "";
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: MenuItemComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: MenuItemComponent,
			isStandalone: true,
			selector: "ta-menu-item",
			inputs: {
				item: {
					classPropertyName: "item",
					publicName: "item",
					isSignal: true,
					isRequired: true,
					transformFunction: null
				},
				styleType: {
					classPropertyName: "styleType",
					publicName: "styleType",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			viewQueries: [{
				propertyName: "triggerMenu",
				first: true,
				predicate: MatMenuTrigger,
				descendants: true,
				isSignal: true
			}],
			usesInheritance: true,
			ngImport: i0,
			template: "@if (!this.hasChild()) {\n  <ng-container [style.cursor]=\"this.item().callback ? 'pointer' : 'default'\">\n    @if (this.getLink()) {\n      <a\n        class=\"link\"\n        [ngClass]=\"this.getStyleType()\"\n        routerLinkActive=\"active\"\n        [routerLinkActiveOptions]=\"{ exact: this.item().exact }\"\n        [routerLink]=\"[this.getLink()]\"\n        [replaceUrl]=\"this.item().replaceUrl\"\n      >\n        <ng-template [ngTemplateOutlet]=\"Item\"></ng-template>\n      </a>\n    } @else {\n      <a (click)=\"this.executeCallback()\" class=\"link\" [ngClass]=\"this.getStyleType()\">\n        <ng-template [ngTemplateOutlet]=\"Item\"></ng-template>\n      </a>\n    }\n  </ng-container>\n}\n\n@let template = this.getTemplate();\n@if (template) {\n  <ta-modal\n    [open]=\"this.isMobileModalOpen()\"\n    size=\"fullscreen\"\n    title=\"\"\n    (closeEvent)=\"this.isMobileModalOpen.set(false)\"\n  >\n    <div modal-content>\n      <ng-template [ngTemplateOutlet]=\"template\"></ng-template>\n    </div>\n  </ta-modal>\n}\n\n<ng-template #Item [typedTemplate]=\"this.typeToken\">\n  <div class=\"item pointer\" [class.disable]=\"this.item().disabled\" (mouseenter)=\"this.openPanelOnHover()\">\n    <div class=\"icon\">\n      @if (this.hasFontIcon()) {\n        <span class=\"icon-material\">\n          <ta-font-icon [name]=\"this.getFontIcon()\" size=\"xs\" [ngClass]=\"this.item().iconsColor\"></ta-font-icon>\n        </span>\n      }\n    </div>\n\n    <div class=\"title\">{{ this.item().label | translate }}</div>\n\n    <div class=\"badge-container d-flex\">\n      @if (this.item().options?.notificationBadge?.label) {\n        <ta-notification-badge\n          [number]=\"this.item().options?.notificationBadge?.label || 0\"\n          [style]=\"'brand-700'\"\n          fontSize=\"xs\"\n          [relative]=\"true\"\n        ></ta-notification-badge>\n      }\n      @let extraTemplate = $safeNavigationMigration(this.item().options?.extraTemplate);\n      @if (extraTemplate) {\n        <ng-template [ngTemplateOutlet]=\"extraTemplate\"></ng-template>\n      }\n    </div>\n    @if (this.item().endingIcon) {\n      <div class=\"ending-icon-container\">\n        <ta-font-icon [name]=\"this.item().endingIcon!\" [ngClass]=\"this.item().iconsColor\"></ta-font-icon>\n      </div>\n    }\n    @let panelTemplate = this.getTemplate();\n    @if (panelTemplate) {\n      <div class=\"trigger-container\">\n        <div class=\"trigger\" [matMenuTriggerFor]=\"menu\" #triggerPanel></div>\n        <mat-menu #menu=\"matMenu\" class=\"ta-menu-panel\">\n          <ng-container [ngTemplateOutlet]=\"panelTemplate\"></ng-container>\n        </mat-menu>\n      </div>\n    }\n  </div>\n</ng-template>\n",
			styles: [".link{display:flex;flex-direction:row;text-decoration:none;padding:var(--ta-space-xs);border-radius:var(--ta-radius-minimal);transition:color var(--ta-transition-fast),background-color var(--ta-transition-fast),border-color var(--ta-transition-fast)}.link .item{width:100%;text-align:center;align-items:center;display:flex;flex-wrap:wrap;justify-content:flex-start}.link .icon,.link .title{padding:0;margin:0;color:var(--ta-text-secondary);transition:color var(--ta-transition-fast)}.link .icon{margin-right:var(--ta-space-sm)}.link.active .icon,.link:hover .icon{color:var(--ta-icon-brand-primary)}.link.active .title,.link:hover .title{color:var(--ta-text-primary)}.link.dark .icon,.link.dark .ending-icon{color:var(--ta-icon-tertiary)}.link.dark .title{color:var(--ta-text-primary)}.link.dark:hover:not(.disabled):not(.active) .icon,.link.dark:hover:not(.disabled):not(.active) .ending-icon{color:var(--ta-icon-brand-primary)}.link.dark:hover:not(.disabled):not(.active) .title{color:var(--ta-text-brand-primary)}.link.dark:hover:not(.disabled):not(.active){background-color:var(--ta-surface-brand-tertiary);border-radius:var(--ta-radius-rounded)}.link.horizontal{justify-content:center}.link.horizontal .item{display:flex;flex:1 1 100%;position:relative}.link.horizontal .item .badge-container{position:absolute;top:-10px;right:0}.link.vertical .icon,.link.vertical .title{font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-default-weight);text-align:left;flex:0 0 auto;width:auto}.link.vertical .icon{margin-right:var(--ta-space-md)}@media screen and (max-width:575px){.link.responsive{justify-content:center}.link.responsive .item{display:flex;flex:1 1 100%;position:relative}.link.responsive .item .badge-container{position:absolute;top:-10px;right:0}.link.responsive .ending-icon-container{display:none}}@media screen and (min-width:576px){.link.responsive{justify-content:center}.link.responsive .item{display:flex;flex:1 1 100%;position:relative}.link.responsive .item .badge-container{position:absolute;top:-10px;right:0}.link.responsive .ending-icon-container{display:none}}@media screen and (min-width:992px){.link.responsive .icon,.link.responsive .title{font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-default-weight);text-align:left;flex:0 0 auto;width:auto}.link.responsive .icon{margin-right:var(--ta-space-md)}.link.responsive .ending-icon-container{display:flex}}.link.responsive.menu-minimized .icon{margin-left:auto!important;margin-right:auto!important}.link.responsive.menu-minimized .title{display:none}.link .disable{opacity:.5}.link .icon-image{margin-bottom:3px}.link .badge-container{position:relative;margin-left:auto}.link .ending-icon-container{display:flex;align-items:center;justify-content:flex-end;height:var(--ta-space-md)}:host-context(.tone-brand) .link{gap:var(--ta-space-sm);padding:var(--ta-space-sm) var(--ta-space-md);border-radius:var(--ta-radius-rounded)}:host-context(.tone-brand) .link .title{font-family:var(--ta-font-display-family);color:var(--ta-text-invert-secondary)}:host-context(.tone-brand) .link .icon{color:var(--ta-icon-invert-secondary)}:host-context(.tone-brand) .link .ending-icon-container{justify-content:center;width:var(--ta-space-md);margin-right:calc(var(--ta-space-md) * -1)}:host-context(.tone-brand) .link:hover:not(.active){background-color:var(--ta-surface-veil-xs)}:host-context(.tone-brand) .link:hover:not(.active) .title{color:var(--ta-text-invert-primary)}:host-context(.tone-brand) .link.active{background-color:var(--ta-surface-veil-sm)}:host-context(.tone-brand) .link.active .title{color:var(--ta-text-invert-primary)}:host-context(.tone-brand) .link.active .icon{color:var(--ta-surface-brand-secondary)}:host-context(.tone-footer) .link{padding:var(--ta-space-xs) 0;background:none}:host-context(.tone-footer) .link .icon{display:none}:host-context(.tone-footer) .link .title{font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight);color:var(--ta-text-invert-secondary)}:host-context(.tone-footer) .link:hover .title,:host-context(.tone-footer) .link.active .title{color:var(--ta-text-invert-primary)}:host-context(.tone-footer) .link:hover:not(.active),:host-context(.tone-footer) .link.active{background:none}.trigger-container{position:relative}.trigger-container .trigger{position:absolute;top:0;right:calc(var(--ta-space-xl) * -1)}.item{position:relative}@media screen and (min-width:992px){.responsive .trigger-container,.horizontal .trigger-container{position:static}.responsive .trigger-container .trigger,.horizontal .trigger-container .trigger{right:auto;bottom:0;left:0}}\n"],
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
					kind: "ngmodule",
					type: RouterModule
				},
				{
					kind: "directive",
					type: i1.RouterLink,
					selector: "[routerLink]",
					inputs: [
						"target",
						"queryParams",
						"fragment",
						"queryParamsHandling",
						"state",
						"info",
						"relativeTo",
						"preserveFragment",
						"skipLocationChange",
						"replaceUrl",
						"browserUrl",
						"routerLink"
					]
				},
				{
					kind: "directive",
					type: i1.RouterLinkActive,
					selector: "[routerLinkActive]",
					inputs: [
						"routerLinkActiveOptions",
						"ariaCurrentWhenActive",
						"routerLinkActive"
					],
					outputs: ["isActiveChange"],
					exportAs: ["routerLinkActive"]
				},
				{
					kind: "ngmodule",
					type: MatMenuModule
				},
				{
					kind: "component",
					type: i2.MatMenu,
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
					type: i2.MatMenuTrigger,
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
					type: NotificationBadgeComponent,
					selector: "ta-notification-badge",
					inputs: [
						"number",
						"fontSize",
						"style",
						"relative"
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
					kind: "directive",
					type: TypedTemplateDirective,
					selector: "ng-template[typedTemplate]",
					inputs: ["typedTemplate"]
				},
				{
					kind: "pipe",
					type: i3.TranslatePipe,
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
	type: MenuItemComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-menu-item",
			imports: [
				NgClass,
				NgTemplateOutlet,
				RouterModule,
				MatMenuModule,
				TranslateModule,
				FontIconComponent,
				NotificationBadgeComponent,
				TaModalComponent,
				TypedTemplateDirective
			],
			template: "@if (!this.hasChild()) {\n  <ng-container [style.cursor]=\"this.item().callback ? 'pointer' : 'default'\">\n    @if (this.getLink()) {\n      <a\n        class=\"link\"\n        [ngClass]=\"this.getStyleType()\"\n        routerLinkActive=\"active\"\n        [routerLinkActiveOptions]=\"{ exact: this.item().exact }\"\n        [routerLink]=\"[this.getLink()]\"\n        [replaceUrl]=\"this.item().replaceUrl\"\n      >\n        <ng-template [ngTemplateOutlet]=\"Item\"></ng-template>\n      </a>\n    } @else {\n      <a (click)=\"this.executeCallback()\" class=\"link\" [ngClass]=\"this.getStyleType()\">\n        <ng-template [ngTemplateOutlet]=\"Item\"></ng-template>\n      </a>\n    }\n  </ng-container>\n}\n\n@let template = this.getTemplate();\n@if (template) {\n  <ta-modal\n    [open]=\"this.isMobileModalOpen()\"\n    size=\"fullscreen\"\n    title=\"\"\n    (closeEvent)=\"this.isMobileModalOpen.set(false)\"\n  >\n    <div modal-content>\n      <ng-template [ngTemplateOutlet]=\"template\"></ng-template>\n    </div>\n  </ta-modal>\n}\n\n<ng-template #Item [typedTemplate]=\"this.typeToken\">\n  <div class=\"item pointer\" [class.disable]=\"this.item().disabled\" (mouseenter)=\"this.openPanelOnHover()\">\n    <div class=\"icon\">\n      @if (this.hasFontIcon()) {\n        <span class=\"icon-material\">\n          <ta-font-icon [name]=\"this.getFontIcon()\" size=\"xs\" [ngClass]=\"this.item().iconsColor\"></ta-font-icon>\n        </span>\n      }\n    </div>\n\n    <div class=\"title\">{{ this.item().label | translate }}</div>\n\n    <div class=\"badge-container d-flex\">\n      @if (this.item().options?.notificationBadge?.label) {\n        <ta-notification-badge\n          [number]=\"this.item().options?.notificationBadge?.label || 0\"\n          [style]=\"'brand-700'\"\n          fontSize=\"xs\"\n          [relative]=\"true\"\n        ></ta-notification-badge>\n      }\n      @let extraTemplate = $safeNavigationMigration(this.item().options?.extraTemplate);\n      @if (extraTemplate) {\n        <ng-template [ngTemplateOutlet]=\"extraTemplate\"></ng-template>\n      }\n    </div>\n    @if (this.item().endingIcon) {\n      <div class=\"ending-icon-container\">\n        <ta-font-icon [name]=\"this.item().endingIcon!\" [ngClass]=\"this.item().iconsColor\"></ta-font-icon>\n      </div>\n    }\n    @let panelTemplate = this.getTemplate();\n    @if (panelTemplate) {\n      <div class=\"trigger-container\">\n        <div class=\"trigger\" [matMenuTriggerFor]=\"menu\" #triggerPanel></div>\n        <mat-menu #menu=\"matMenu\" class=\"ta-menu-panel\">\n          <ng-container [ngTemplateOutlet]=\"panelTemplate\"></ng-container>\n        </mat-menu>\n      </div>\n    }\n  </div>\n</ng-template>\n",
			styles: [".link{display:flex;flex-direction:row;text-decoration:none;padding:var(--ta-space-xs);border-radius:var(--ta-radius-minimal);transition:color var(--ta-transition-fast),background-color var(--ta-transition-fast),border-color var(--ta-transition-fast)}.link .item{width:100%;text-align:center;align-items:center;display:flex;flex-wrap:wrap;justify-content:flex-start}.link .icon,.link .title{padding:0;margin:0;color:var(--ta-text-secondary);transition:color var(--ta-transition-fast)}.link .icon{margin-right:var(--ta-space-sm)}.link.active .icon,.link:hover .icon{color:var(--ta-icon-brand-primary)}.link.active .title,.link:hover .title{color:var(--ta-text-primary)}.link.dark .icon,.link.dark .ending-icon{color:var(--ta-icon-tertiary)}.link.dark .title{color:var(--ta-text-primary)}.link.dark:hover:not(.disabled):not(.active) .icon,.link.dark:hover:not(.disabled):not(.active) .ending-icon{color:var(--ta-icon-brand-primary)}.link.dark:hover:not(.disabled):not(.active) .title{color:var(--ta-text-brand-primary)}.link.dark:hover:not(.disabled):not(.active){background-color:var(--ta-surface-brand-tertiary);border-radius:var(--ta-radius-rounded)}.link.horizontal{justify-content:center}.link.horizontal .item{display:flex;flex:1 1 100%;position:relative}.link.horizontal .item .badge-container{position:absolute;top:-10px;right:0}.link.vertical .icon,.link.vertical .title{font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-default-weight);text-align:left;flex:0 0 auto;width:auto}.link.vertical .icon{margin-right:var(--ta-space-md)}@media screen and (max-width:575px){.link.responsive{justify-content:center}.link.responsive .item{display:flex;flex:1 1 100%;position:relative}.link.responsive .item .badge-container{position:absolute;top:-10px;right:0}.link.responsive .ending-icon-container{display:none}}@media screen and (min-width:576px){.link.responsive{justify-content:center}.link.responsive .item{display:flex;flex:1 1 100%;position:relative}.link.responsive .item .badge-container{position:absolute;top:-10px;right:0}.link.responsive .ending-icon-container{display:none}}@media screen and (min-width:992px){.link.responsive .icon,.link.responsive .title{font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-default-weight);text-align:left;flex:0 0 auto;width:auto}.link.responsive .icon{margin-right:var(--ta-space-md)}.link.responsive .ending-icon-container{display:flex}}.link.responsive.menu-minimized .icon{margin-left:auto!important;margin-right:auto!important}.link.responsive.menu-minimized .title{display:none}.link .disable{opacity:.5}.link .icon-image{margin-bottom:3px}.link .badge-container{position:relative;margin-left:auto}.link .ending-icon-container{display:flex;align-items:center;justify-content:flex-end;height:var(--ta-space-md)}:host-context(.tone-brand) .link{gap:var(--ta-space-sm);padding:var(--ta-space-sm) var(--ta-space-md);border-radius:var(--ta-radius-rounded)}:host-context(.tone-brand) .link .title{font-family:var(--ta-font-display-family);color:var(--ta-text-invert-secondary)}:host-context(.tone-brand) .link .icon{color:var(--ta-icon-invert-secondary)}:host-context(.tone-brand) .link .ending-icon-container{justify-content:center;width:var(--ta-space-md);margin-right:calc(var(--ta-space-md) * -1)}:host-context(.tone-brand) .link:hover:not(.active){background-color:var(--ta-surface-veil-xs)}:host-context(.tone-brand) .link:hover:not(.active) .title{color:var(--ta-text-invert-primary)}:host-context(.tone-brand) .link.active{background-color:var(--ta-surface-veil-sm)}:host-context(.tone-brand) .link.active .title{color:var(--ta-text-invert-primary)}:host-context(.tone-brand) .link.active .icon{color:var(--ta-surface-brand-secondary)}:host-context(.tone-footer) .link{padding:var(--ta-space-xs) 0;background:none}:host-context(.tone-footer) .link .icon{display:none}:host-context(.tone-footer) .link .title{font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight);color:var(--ta-text-invert-secondary)}:host-context(.tone-footer) .link:hover .title,:host-context(.tone-footer) .link.active .title{color:var(--ta-text-invert-primary)}:host-context(.tone-footer) .link:hover:not(.active),:host-context(.tone-footer) .link.active{background:none}.trigger-container{position:relative}.trigger-container .trigger{position:absolute;top:0;right:calc(var(--ta-space-xl) * -1)}.item{position:relative}@media screen and (min-width:992px){.responsive .trigger-container,.horizontal .trigger-container{position:static}.responsive .trigger-container .trigger,.horizontal .trigger-container .trigger{right:auto;bottom:0;left:0}}\n"]
		}]
	}],
	ctorParameters: () => [],
	propDecorators: {
		item: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "item",
				required: true
			}]
		}],
		styleType: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "styleType",
				required: false
			}]
		}],
		triggerMenu: [{
			type: i0.ViewChild,
			args: [i0.forwardRef(() => MatMenuTrigger), { isSignal: true }]
		}]
	}
});
var MenuComponent = class MenuComponent extends TaBaseComponent {
	constructor() {
		super();
		this.menu = input.required(...ngDevMode ? [{ debugName: "menu" }] : /* istanbul ignore next */ []);
		this.container = input.required(...ngDevMode ? [{ debugName: "container" }] : /* istanbul ignore next */ []);
		this.containerCss = computed(() => {
			switch (this.container()) {
				case "overflow": return "overflow vertical";
				case "second": return "second " + this.menu().direction;
				case "main": return "main-nav " + this.menu().direction;
				default: return "";
			}
		}, ...ngDevMode ? [{ debugName: "containerCss" }] : /* istanbul ignore next */ []);
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: MenuComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: MenuComponent,
			isStandalone: true,
			selector: "ta-menu",
			inputs: {
				menu: {
					classPropertyName: "menu",
					publicName: "menu",
					isSignal: true,
					isRequired: true,
					transformFunction: null
				},
				container: {
					classPropertyName: "container",
					publicName: "container",
					isSignal: true,
					isRequired: true,
					transformFunction: null
				}
			},
			usesInheritance: true,
			ngImport: i0,
			template: "<ul class=\"menu\" [ngClass]=\"this.containerCss()\">\n  @for (item of this.menu().elements; track item.key) {\n    @if ((item.visible$ | async) === true) {\n      <li>\n        <ta-menu-item [item]=\"item\" [class]=\"item.key\" [styleType]=\"this.menu().direction\"></ta-menu-item>\n      </li>\n    }\n  }\n</ul>\n",
			styles: [".menu{display:flex;flex-direction:row;list-style:none;padding:0;margin:0}.menu li{padding:0;margin:0}.menu.horizontal{gap:var(--ta-space-md);font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-bold-weight)}.menu.vertical{display:flex;flex-direction:column}.menu.vertical li{flex:0 0 100%;max-width:100%}@media screen and (max-width:576px){.menu.responsive{display:flex;flex-direction:column}.menu.responsive li{flex:0 0 100%;max-width:100%}}@media screen and (min-width:577px){.menu.responsive{gap:var(--ta-space-md);font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-bold-weight);width:100%}}ul.second{list-style:none;display:flex;flex-direction:row;padding:0;margin:0;background-color:var(--ta-neutral-50)}ul.second li{padding:0;margin:0;flex:1}\n"],
			dependencies: [
				{
					kind: "directive",
					type: NgClass,
					selector: "[ngClass]",
					inputs: ["class", "ngClass"]
				},
				{
					kind: "component",
					type: MenuItemComponent,
					selector: "ta-menu-item",
					inputs: ["item", "styleType"]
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
	type: MenuComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-menu",
			imports: [
				NgClass,
				AsyncPipe,
				MenuItemComponent
			],
			template: "<ul class=\"menu\" [ngClass]=\"this.containerCss()\">\n  @for (item of this.menu().elements; track item.key) {\n    @if ((item.visible$ | async) === true) {\n      <li>\n        <ta-menu-item [item]=\"item\" [class]=\"item.key\" [styleType]=\"this.menu().direction\"></ta-menu-item>\n      </li>\n    }\n  }\n</ul>\n",
			styles: [".menu{display:flex;flex-direction:row;list-style:none;padding:0;margin:0}.menu li{padding:0;margin:0}.menu.horizontal{gap:var(--ta-space-md);font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-bold-weight)}.menu.vertical{display:flex;flex-direction:column}.menu.vertical li{flex:0 0 100%;max-width:100%}@media screen and (max-width:576px){.menu.responsive{display:flex;flex-direction:column}.menu.responsive li{flex:0 0 100%;max-width:100%}}@media screen and (min-width:577px){.menu.responsive{gap:var(--ta-space-md);font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-bold-weight);width:100%}}ul.second{list-style:none;display:flex;flex-direction:row;padding:0;margin:0;background-color:var(--ta-neutral-50)}ul.second li{padding:0;margin:0;flex:1}\n"]
		}]
	}],
	ctorParameters: () => [],
	propDecorators: {
		menu: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "menu",
				required: true
			}]
		}],
		container: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "container",
				required: true
			}]
		}]
	}
});
var MainMenuComponent = class MainMenuComponent extends TaBaseComponent {
	constructor() {
		super(...arguments);
		this.menuMain = input.required(...ngDevMode ? [{ debugName: "menuMain" }] : /* istanbul ignore next */ []);
		this.tone = input("surface", ...ngDevMode ? [{ debugName: "tone" }] : /* istanbul ignore next */ []);
		this.logoTemplate = input(...ngDevMode ? [void 0, { debugName: "logoTemplate" }] : /* istanbul ignore next */ []);
		this.menuUser = input(...ngDevMode ? [void 0, { debugName: "menuUser" }] : /* istanbul ignore next */ []);
		this.userMenuTemplate = input(...ngDevMode ? [void 0, { debugName: "userMenuTemplate" }] : /* istanbul ignore next */ []);
		this.direction = input("vertical", ...ngDevMode ? [{ debugName: "direction" }] : /* istanbul ignore next */ []);
		this.collapsed = input(false, ...ngDevMode ? [{ debugName: "collapsed" }] : /* istanbul ignore next */ []);
		this._sharedMenu = inject(TaSharedMenuService);
		this.isMobileView = toSignal(this.breakpoints.isMobile$, { initialValue: this.breakpoints.isMobile });
		this.isPanelOpen = signal(false, ...ngDevMode ? [{ debugName: "isPanelOpen" }] : /* istanbul ignore next */ []);
	}
	navigateToHome() {
		this._router.navigate(["/"]);
	}
	toggleView() {
		this._sharedMenu.isMinimized$.next(!this._sharedMenu.isMinimized$.getValue());
	}
	toggleMobilePanel() {
		this.isPanelOpen.update((open) => !open);
	}
	closeMobilePanel() {
		this.isPanelOpen.set(false);
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: MainMenuComponent,
			deps: null,
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: MainMenuComponent,
			isStandalone: true,
			selector: "ta-main-menu",
			inputs: {
				menuMain: {
					classPropertyName: "menuMain",
					publicName: "menuMain",
					isSignal: true,
					isRequired: true,
					transformFunction: null
				},
				tone: {
					classPropertyName: "tone",
					publicName: "tone",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				logoTemplate: {
					classPropertyName: "logoTemplate",
					publicName: "logoTemplate",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				menuUser: {
					classPropertyName: "menuUser",
					publicName: "menuUser",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				userMenuTemplate: {
					classPropertyName: "userMenuTemplate",
					publicName: "userMenuTemplate",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				direction: {
					classPropertyName: "direction",
					publicName: "direction",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				collapsed: {
					classPropertyName: "collapsed",
					publicName: "collapsed",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			usesInheritance: true,
			ngImport: i0,
			template: "<ng-template #defaultLogo>\n  <ta-logo class=\"oneline\" [type]=\"'oneline'\"></ta-logo>\n</ng-template>\n\n@if (this.isMobileView() || this.collapsed()) {\n  <!-- Mobile layout with custom panel -->\n  @if (this.isPanelOpen()) {\n    <div class=\"mobile-backdrop\" (click)=\"this.closeMobilePanel()\"></div>\n  }\n  <div class=\"mobile-panel\" [ngClass]=\"{ open: this.isPanelOpen() }\">\n    <div class=\"mobile-panel-content\">\n      <div class=\"mobile-panel-header\">\n        <ta-logo class=\"oneline\" [type]=\"'oneline'\"></ta-logo>\n        <ta-font-icon name=\"close\" class=\"close-icon\" (click)=\"this.closeMobilePanel()\"></ta-font-icon>\n      </div>\n      <div class=\"mobile-menu-nav\">\n        <ta-menu class=\"menu\" [menu]=\"this.menuMain()\" [container]=\"'main'\"></ta-menu>\n      </div>\n      @if (this.menuUser(); as menuUser) {\n        <div class=\"mobile-user-nav\">\n          <div class=\"sep\"></div>\n          <ta-menu class=\"menu\" [menu]=\"menuUser\" [container]=\"'main'\"></ta-menu>\n        </div>\n      }\n    </div>\n  </div>\n\n  <div class=\"main-nav-container\" [class.tone-brand]=\"this.tone() === 'brand'\">\n    <div class=\"max-container\">\n      <div class=\"main-nav align-center mobile-nav\">\n        <ta-font-icon name=\"menu\" class=\"hamburger-icon\" (click)=\"this.toggleMobilePanel()\"></ta-font-icon>\n        <div class=\"logo\" (click)=\"this.navigateToHome()\">\n          <ng-template [ngTemplateOutlet]=\"this.logoTemplate() ?? defaultLogo\"></ng-template>\n        </div>\n        @if (this.userMenuTemplate()) {\n          <div class=\"user-template\">\n            <ng-template [ngTemplateOutlet]=\"this.userMenuTemplate() ?? null\"></ng-template>\n          </div>\n        }\n      </div>\n    </div>\n  </div>\n} @else {\n  <!-- Desktop layout -->\n  <div class=\"main-nav-container\" [class.tone-brand]=\"this.tone() === 'brand'\">\n    <div class=\"max-container\">\n      <div class=\"main-nav align-center\" [ngClass]=\"this.direction()\">\n        <div class=\"logo\" (click)=\"this.navigateToHome()\">\n          <ng-template [ngTemplateOutlet]=\"this.logoTemplate() ?? defaultLogo\"></ng-template>\n        </div>\n        <div class=\"menu-nav\">\n          <ta-menu class=\"menu\" [menu]=\"this.menuMain()\" [container]=\"'main'\"></ta-menu>\n        </div>\n        <div>\n          @if (this.menuUser(); as menuUser) {\n            <div class=\"user-nav\">\n              <div class=\"sep\"></div>\n              <ta-menu class=\"menu\" [menu]=\"menuUser\" [container]=\"'main'\"></ta-menu>\n            </div>\n          }\n          @if (this.userMenuTemplate()) {\n            <div class=\"user-template\">\n              <ng-template [ngTemplateOutlet]=\"this.userMenuTemplate() ?? null\"></ng-template>\n            </div>\n          }\n        </div>\n      </div>\n    </div>\n  </div>\n}\n",
			styles: [".main-nav-container{padding:var(--ta-space-sm);border-radius:var(--ta-radius-rounded) var(--ta-radius-rounded) 0 0;background-color:var(--ta-surface-primary);box-shadow:var(--ta-shadow-black-sm)}.main-nav-container.tone-brand{padding:var(--ta-components-header-padding-vertical) var(--ta-components-header-padding-horizontal);border-radius:0;background-color:var(--ta-components-header-background);color:var(--ta-components-header-color);box-shadow:none}.tone-brand .hamburger-icon{color:var(--ta-text-invert-primary)}.tone-brand .hamburger-icon:hover{color:var(--ta-surface-brand-secondary)}.tone-brand .user-nav .sep{border-bottom-color:var(--ta-surface-veil-md)}.main-nav{display:flex;flex-direction:row;justify-content:space-between}.main-nav.vertical{flex-direction:row}.main-nav .logo{width:60px}@media screen and (min-width:992px){.main-nav .logo{width:80px}}.main-nav.menu-minimized .logo{margin-left:auto!important;width:48px!important}.main-nav.menu-minimized .logo .small{display:block!important}.main-nav.menu-minimized .logo .oneline{display:none!important}.main-nav .user-nav .sep{border-bottom:1px solid var(--ta-border-tertiary);margin:var(--ta-space-sm)}.mobile-nav{display:flex;align-items:center;gap:var(--ta-space-sm)}.mobile-nav .logo{flex:1}.mobile-nav .logo .oneline{display:block;max-width:80px}.hamburger-icon{cursor:pointer;color:var(--ta-text-primary);font-size:var(--ta-font-body-lg-default-size);font-weight:var(--ta-font-body-lg-default-weight);transition:color var(--ta-transition-fast)}.hamburger-icon:hover{color:var(--ta-text-brand-primary)}.mobile-backdrop{position:fixed;top:0;left:0;width:100%;height:100%;background-color:#121e3880;z-index:999;animation:fadeIn var(--ta-transition-base) ease}.mobile-panel{position:fixed;top:0;left:0;width:280px;height:100%;background-color:var(--ta-surface-primary);z-index:1000;transform:translate(-100%);transition:transform var(--ta-transition-slow);box-shadow:var(--ta-shadow-brand-lg);overflow-y:auto}.mobile-panel.open{transform:translate(0)}.mobile-panel-content{display:flex;flex-direction:column;height:100%;padding:var(--ta-space-md)}.mobile-panel-header{flex-direction:row;justify-content:space-between;display:flex;align-items:center;padding-bottom:var(--ta-space-md);border-bottom:1px solid var(--ta-border-tertiary);margin-bottom:var(--ta-space-md)}.mobile-panel-header .oneline{max-width:80px}.mobile-panel-header .close-icon{cursor:pointer;color:var(--ta-text-secondary);transition:color var(--ta-transition-fast)}.mobile-panel-header .close-icon:hover{color:var(--ta-text-primary)}.mobile-menu-nav{flex:1}.mobile-user-nav .sep{border-bottom:1px solid var(--ta-border-tertiary);margin:var(--ta-space-sm) 0}@keyframes fadeIn{0%{opacity:0}to{opacity:1}}\n"],
			dependencies: [
				{
					kind: "directive",
					type: NgClass,
					selector: "[ngClass]",
					inputs: ["class", "ngClass"]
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
					type: MenuComponent,
					selector: "ta-menu",
					inputs: ["menu", "container"]
				},
				{
					kind: "ngmodule",
					type: MatExpansionModule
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
	type: MainMenuComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-main-menu",
			imports: [
				NgClass,
				LogoComponent,
				MenuComponent,
				MatExpansionModule,
				NgTemplateOutlet,
				FontIconComponent
			],
			template: "<ng-template #defaultLogo>\n  <ta-logo class=\"oneline\" [type]=\"'oneline'\"></ta-logo>\n</ng-template>\n\n@if (this.isMobileView() || this.collapsed()) {\n  <!-- Mobile layout with custom panel -->\n  @if (this.isPanelOpen()) {\n    <div class=\"mobile-backdrop\" (click)=\"this.closeMobilePanel()\"></div>\n  }\n  <div class=\"mobile-panel\" [ngClass]=\"{ open: this.isPanelOpen() }\">\n    <div class=\"mobile-panel-content\">\n      <div class=\"mobile-panel-header\">\n        <ta-logo class=\"oneline\" [type]=\"'oneline'\"></ta-logo>\n        <ta-font-icon name=\"close\" class=\"close-icon\" (click)=\"this.closeMobilePanel()\"></ta-font-icon>\n      </div>\n      <div class=\"mobile-menu-nav\">\n        <ta-menu class=\"menu\" [menu]=\"this.menuMain()\" [container]=\"'main'\"></ta-menu>\n      </div>\n      @if (this.menuUser(); as menuUser) {\n        <div class=\"mobile-user-nav\">\n          <div class=\"sep\"></div>\n          <ta-menu class=\"menu\" [menu]=\"menuUser\" [container]=\"'main'\"></ta-menu>\n        </div>\n      }\n    </div>\n  </div>\n\n  <div class=\"main-nav-container\" [class.tone-brand]=\"this.tone() === 'brand'\">\n    <div class=\"max-container\">\n      <div class=\"main-nav align-center mobile-nav\">\n        <ta-font-icon name=\"menu\" class=\"hamburger-icon\" (click)=\"this.toggleMobilePanel()\"></ta-font-icon>\n        <div class=\"logo\" (click)=\"this.navigateToHome()\">\n          <ng-template [ngTemplateOutlet]=\"this.logoTemplate() ?? defaultLogo\"></ng-template>\n        </div>\n        @if (this.userMenuTemplate()) {\n          <div class=\"user-template\">\n            <ng-template [ngTemplateOutlet]=\"this.userMenuTemplate() ?? null\"></ng-template>\n          </div>\n        }\n      </div>\n    </div>\n  </div>\n} @else {\n  <!-- Desktop layout -->\n  <div class=\"main-nav-container\" [class.tone-brand]=\"this.tone() === 'brand'\">\n    <div class=\"max-container\">\n      <div class=\"main-nav align-center\" [ngClass]=\"this.direction()\">\n        <div class=\"logo\" (click)=\"this.navigateToHome()\">\n          <ng-template [ngTemplateOutlet]=\"this.logoTemplate() ?? defaultLogo\"></ng-template>\n        </div>\n        <div class=\"menu-nav\">\n          <ta-menu class=\"menu\" [menu]=\"this.menuMain()\" [container]=\"'main'\"></ta-menu>\n        </div>\n        <div>\n          @if (this.menuUser(); as menuUser) {\n            <div class=\"user-nav\">\n              <div class=\"sep\"></div>\n              <ta-menu class=\"menu\" [menu]=\"menuUser\" [container]=\"'main'\"></ta-menu>\n            </div>\n          }\n          @if (this.userMenuTemplate()) {\n            <div class=\"user-template\">\n              <ng-template [ngTemplateOutlet]=\"this.userMenuTemplate() ?? null\"></ng-template>\n            </div>\n          }\n        </div>\n      </div>\n    </div>\n  </div>\n}\n",
			styles: [".main-nav-container{padding:var(--ta-space-sm);border-radius:var(--ta-radius-rounded) var(--ta-radius-rounded) 0 0;background-color:var(--ta-surface-primary);box-shadow:var(--ta-shadow-black-sm)}.main-nav-container.tone-brand{padding:var(--ta-components-header-padding-vertical) var(--ta-components-header-padding-horizontal);border-radius:0;background-color:var(--ta-components-header-background);color:var(--ta-components-header-color);box-shadow:none}.tone-brand .hamburger-icon{color:var(--ta-text-invert-primary)}.tone-brand .hamburger-icon:hover{color:var(--ta-surface-brand-secondary)}.tone-brand .user-nav .sep{border-bottom-color:var(--ta-surface-veil-md)}.main-nav{display:flex;flex-direction:row;justify-content:space-between}.main-nav.vertical{flex-direction:row}.main-nav .logo{width:60px}@media screen and (min-width:992px){.main-nav .logo{width:80px}}.main-nav.menu-minimized .logo{margin-left:auto!important;width:48px!important}.main-nav.menu-minimized .logo .small{display:block!important}.main-nav.menu-minimized .logo .oneline{display:none!important}.main-nav .user-nav .sep{border-bottom:1px solid var(--ta-border-tertiary);margin:var(--ta-space-sm)}.mobile-nav{display:flex;align-items:center;gap:var(--ta-space-sm)}.mobile-nav .logo{flex:1}.mobile-nav .logo .oneline{display:block;max-width:80px}.hamburger-icon{cursor:pointer;color:var(--ta-text-primary);font-size:var(--ta-font-body-lg-default-size);font-weight:var(--ta-font-body-lg-default-weight);transition:color var(--ta-transition-fast)}.hamburger-icon:hover{color:var(--ta-text-brand-primary)}.mobile-backdrop{position:fixed;top:0;left:0;width:100%;height:100%;background-color:#121e3880;z-index:999;animation:fadeIn var(--ta-transition-base) ease}.mobile-panel{position:fixed;top:0;left:0;width:280px;height:100%;background-color:var(--ta-surface-primary);z-index:1000;transform:translate(-100%);transition:transform var(--ta-transition-slow);box-shadow:var(--ta-shadow-brand-lg);overflow-y:auto}.mobile-panel.open{transform:translate(0)}.mobile-panel-content{display:flex;flex-direction:column;height:100%;padding:var(--ta-space-md)}.mobile-panel-header{flex-direction:row;justify-content:space-between;display:flex;align-items:center;padding-bottom:var(--ta-space-md);border-bottom:1px solid var(--ta-border-tertiary);margin-bottom:var(--ta-space-md)}.mobile-panel-header .oneline{max-width:80px}.mobile-panel-header .close-icon{cursor:pointer;color:var(--ta-text-secondary);transition:color var(--ta-transition-fast)}.mobile-panel-header .close-icon:hover{color:var(--ta-text-primary)}.mobile-menu-nav{flex:1}.mobile-user-nav .sep{border-bottom:1px solid var(--ta-border-tertiary);margin:var(--ta-space-sm) 0}@keyframes fadeIn{0%{opacity:0}to{opacity:1}}\n"]
		}]
	}],
	propDecorators: {
		menuMain: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "menuMain",
				required: true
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
		logoTemplate: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "logoTemplate",
				required: false
			}]
		}],
		menuUser: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "menuUser",
				required: false
			}]
		}],
		userMenuTemplate: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "userMenuTemplate",
				required: false
			}]
		}],
		direction: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "direction",
				required: false
			}]
		}],
		collapsed: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "collapsed",
				required: false
			}]
		}]
	}
});
var BottomSheetTemplateBasicComponent = class BottomSheetTemplateBasicComponent {
	constructor(data) {
		this.data = data;
		TaTranslationMenu.getInstance();
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: BottomSheetTemplateBasicComponent,
			deps: [{ token: MAT_BOTTOM_SHEET_DATA }],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: BottomSheetTemplateBasicComponent,
			isStandalone: true,
			selector: "ta-bottom-sheet-template-basic",
			ngImport: i0,
			template: "<div class=\"handler\">\n  <span></span>\n</div>\n\n<div class=\"row bottom-sheet-template-basic\">\n  @for (item of this.data.menu$ | async; track item.key || item.label || $index) {\n  <div\n    class=\"ta-c\"\n    [ngClass]=\"this.data.orientation === 'horizontal' ? 'col-12' : 'col'\"\n  >\n    @if (!item.secure) {\n    <div (click)=\"item.action()\">\n      <ng-template\n        [ngTemplateOutlet]=\"Item\"\n        [ngTemplateOutletContext]=\"{\n              item: item,\n            }\"\n      >\n      </ng-template>\n    </div>\n    } @else {\n    <ta-container-validation (validated)=\"item.action()\">\n      <ng-template\n        [ngTemplateOutlet]=\"Item\"\n        [ngTemplateOutletContext]=\"{\n              item: item,\n            }\"\n      >\n      </ng-template>\n    </ta-container-validation>\n    }\n  </div>\n  }\n</div>\n\n<ng-template #Item let-item=\"item\" [typedTemplate]=\"this.typeItem\">\n  <div class=\"item\" [ngClass]=\"this.data.orientation\">\n    @if (item.icon) {\n    <ta-font-icon [name]=\"item.icon\" class=\"icon\"></ta-font-icon>\n    }\n\n    <div class=\"title-container\">\n      <div class=\"label\">{{ item.label | translate }}</div>\n\n      @if (item.subtitle) {\n      <div>\n        {{ item.subtitle | translate }}\n      </div>\n      }\n    </div>\n  </div>\n</ng-template>\n",
			styles: [".bottom-sheet-template-basic{padding-bottom:env(safe-area-inset-bottom)}.handler{text-align:center;padding-top:var(--ta-space-xs);padding-bottom:var(--ta-space-sm)}.handler span{display:block;height:4px;width:40px;background-color:var(--ta-border-tertiary);border-radius:var(--ta-radius-full);margin:auto}.item{text-align:center;padding:var(--ta-space-sm) 0;transition:opacity var(--ta-transition-fast)}.item.horizontal{display:flex;justify-content:flex-start;align-items:center;gap:var(--ta-space-xs)}.item .title-container{margin:auto 0}.item .title-container .label{font-size:var(--ta-font-body-xs-default-size);font-weight:var(--ta-font-body-xs-default-weight)}\n"],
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
					type: ContainerValidationComponent,
					selector: "ta-container-validation",
					inputs: [
						"disabled",
						"title",
						"subtitle",
						"variant"
					],
					outputs: ["validated"]
				},
				{
					kind: "pipe",
					type: AsyncPipe,
					name: "async"
				},
				{
					kind: "pipe",
					type: i3.TranslatePipe,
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
	type: BottomSheetTemplateBasicComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-bottom-sheet-template-basic",
			imports: [
				NgClass,
				AsyncPipe,
				NgTemplateOutlet,
				TranslateModule,
				FontIconComponent,
				ContainerValidationComponent
			],
			template: "<div class=\"handler\">\n  <span></span>\n</div>\n\n<div class=\"row bottom-sheet-template-basic\">\n  @for (item of this.data.menu$ | async; track item.key || item.label || $index) {\n  <div\n    class=\"ta-c\"\n    [ngClass]=\"this.data.orientation === 'horizontal' ? 'col-12' : 'col'\"\n  >\n    @if (!item.secure) {\n    <div (click)=\"item.action()\">\n      <ng-template\n        [ngTemplateOutlet]=\"Item\"\n        [ngTemplateOutletContext]=\"{\n              item: item,\n            }\"\n      >\n      </ng-template>\n    </div>\n    } @else {\n    <ta-container-validation (validated)=\"item.action()\">\n      <ng-template\n        [ngTemplateOutlet]=\"Item\"\n        [ngTemplateOutletContext]=\"{\n              item: item,\n            }\"\n      >\n      </ng-template>\n    </ta-container-validation>\n    }\n  </div>\n  }\n</div>\n\n<ng-template #Item let-item=\"item\" [typedTemplate]=\"this.typeItem\">\n  <div class=\"item\" [ngClass]=\"this.data.orientation\">\n    @if (item.icon) {\n    <ta-font-icon [name]=\"item.icon\" class=\"icon\"></ta-font-icon>\n    }\n\n    <div class=\"title-container\">\n      <div class=\"label\">{{ item.label | translate }}</div>\n\n      @if (item.subtitle) {\n      <div>\n        {{ item.subtitle | translate }}\n      </div>\n      }\n    </div>\n  </div>\n</ng-template>\n",
			styles: [".bottom-sheet-template-basic{padding-bottom:env(safe-area-inset-bottom)}.handler{text-align:center;padding-top:var(--ta-space-xs);padding-bottom:var(--ta-space-sm)}.handler span{display:block;height:4px;width:40px;background-color:var(--ta-border-tertiary);border-radius:var(--ta-radius-full);margin:auto}.item{text-align:center;padding:var(--ta-space-sm) 0;transition:opacity var(--ta-transition-fast)}.item.horizontal{display:flex;justify-content:flex-start;align-items:center;gap:var(--ta-space-xs)}.item .title-container{margin:auto 0}.item .title-container .label{font-size:var(--ta-font-body-xs-default-size);font-weight:var(--ta-font-body-xs-default-weight)}\n"]
		}]
	}],
	ctorParameters: () => [{
		type: void 0,
		decorators: [{
			type: Inject,
			args: [MAT_BOTTOM_SHEET_DATA]
		}]
	}]
});
var BottomSheetTemplateGenericComponent = class BottomSheetTemplateGenericComponent {
	constructor(data) {
		this.data = data;
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: BottomSheetTemplateGenericComponent,
			deps: [{ token: MAT_BOTTOM_SHEET_DATA }],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "14.0.0",
			version: "22.2.6",
			type: BottomSheetTemplateGenericComponent,
			isStandalone: true,
			selector: "ta-bottom-sheet-template-generic",
			ngImport: i0,
			template: "<div class=\"handler\">\n  <span></span>\n</div>\n\n<div\n  class=\"bottom-sheet-template-generic\"\n  [ngStyle]=\"{ 'max-height': this.data.maxHeight ?? 'auto' }\"\n>\n  <ng-template\n    [ngTemplateOutlet]=\"this.data.template\"\n    [ngTemplateOutletContext]=\"this.data.context ?? {}\"\n  ></ng-template>\n</div>\n",
			styles: [".bottom-sheet-template-generic{padding:var(--ta-space-sm);padding-bottom:calc(var(--ta-space-sm) + env(safe-area-inset-bottom))}.handler{text-align:center;padding-top:var(--ta-space-xs);padding-bottom:var(--ta-space-sm)}.handler span{display:block;height:4px;width:40px;background-color:#0000004d;border-radius:10px;margin:auto}\n"],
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
	type: BottomSheetTemplateGenericComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-bottom-sheet-template-generic",
			imports: [NgTemplateOutlet, NgStyle],
			template: "<div class=\"handler\">\n  <span></span>\n</div>\n\n<div\n  class=\"bottom-sheet-template-generic\"\n  [ngStyle]=\"{ 'max-height': this.data.maxHeight ?? 'auto' }\"\n>\n  <ng-template\n    [ngTemplateOutlet]=\"this.data.template\"\n    [ngTemplateOutletContext]=\"this.data.context ?? {}\"\n  ></ng-template>\n</div>\n",
			styles: [".bottom-sheet-template-generic{padding:var(--ta-space-sm);padding-bottom:calc(var(--ta-space-sm) + env(safe-area-inset-bottom))}.handler{text-align:center;padding-top:var(--ta-space-xs);padding-bottom:var(--ta-space-sm)}.handler span{display:block;height:4px;width:40px;background-color:#0000004d;border-radius:10px;margin:auto}\n"]
		}]
	}],
	ctorParameters: () => [{
		type: void 0,
		decorators: [{
			type: Inject,
			args: [MAT_BOTTOM_SHEET_DATA]
		}]
	}]
});
var ContextMenuComponent = class ContextMenuComponent extends TaBaseComponent {
	constructor() {
		super();
		this.menu = input.required(...ngDevMode ? [{ debugName: "menu" }] : /* istanbul ignore next */ []);
		TaTranslationMenu.getInstance();
	}
	hasFontIcon(item) {
		return hasFontIcon(item);
	}
	hasIconImage(item) {
		return hasIconImage(item);
	}
	getIcon(item) {
		return getIcon(item);
	}
	getFontIcon(item) {
		return getFontIcon(item);
	}
	getLink(item) {
		if (item.link && item.link !== "") return item.link;
		return "";
	}
	getRoute(item) {
		return item.disabled ? [] : [this.getLink(item)];
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: ContextMenuComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: ContextMenuComponent,
			isStandalone: true,
			selector: "ta-context-menu",
			inputs: { menu: {
				classPropertyName: "menu",
				publicName: "menu",
				isSignal: true,
				isRequired: true,
				transformFunction: null
			} },
			usesInheritance: true,
			ngImport: i0,
			template: "<ul class=\"context-menu row\">\n  @for (item of this.menu().elements; track item.key) { @if ((item.visible$ |\n  async) === true) {\n  <li class=\"col-6 col-md-4 col-lg-2\">\n    <div\n      class=\"element\"\n      routerLinkActive=\"active\"\n      [routerLinkActiveOptions]=\"{ exact: item.exact }\"\n      [routerLink]=\"this.getRoute(item)\"\n      [queryParamsHandling]=\"item.queryParamsHandling\"\n      [class.disabled]=\"item.disabled\"\n    >\n      <div class=\"icon align-self-center\">\n        @if (this.hasFontIcon(item)) {\n        <span class=\"icon-material\">\n          <ta-font-icon\n            [name]=\"this.getFontIcon(item)\"\n            size=\"xs\"\n          ></ta-font-icon>\n        </span>\n        } @if (this.hasIconImage(item)) {\n        <span class=\"icon-image\">\n          <ta-local-icon [type]=\"this.getIcon(item)\" size=\"xs\"></ta-local-icon>\n        </span>\n        }\n      </div>\n      <div class=\"label align-self-center\">\n        {{ item.label | translate }}\n      </div>\n    </div>\n  </li>\n  } }\n</ul>\n",
			styles: [".context-menu{list-style:none;padding:0;margin:0}.context-menu .disabled{opacity:.5;pointer-events:none}.context-menu .element{text-align:center;border:1px solid var(--ta-border-tertiary);padding:var(--ta-space-md) 0;margin-bottom:var(--ta-space-sm);border-radius:var(--ta-radius-rounded);cursor:pointer;transition:border-color var(--ta-transition-fast),box-shadow var(--ta-transition-fast),background-color var(--ta-transition-fast)}.context-menu .element:hover:not(.disabled){border-color:var(--ta-border-brand-primary);box-shadow:var(--ta-shadow-black-sm);background-color:var(--ta-surface-secondary)}.context-menu .element .icon{color:var(--ta-icon-brand-primary)}.context-menu .element .label{font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-bold-weight);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;margin-top:var(--ta-space-xs)}\n"],
			dependencies: [
				{
					kind: "ngmodule",
					type: RouterModule
				},
				{
					kind: "directive",
					type: i1.RouterLink,
					selector: "[routerLink]",
					inputs: [
						"target",
						"queryParams",
						"fragment",
						"queryParamsHandling",
						"state",
						"info",
						"relativeTo",
						"preserveFragment",
						"skipLocationChange",
						"replaceUrl",
						"browserUrl",
						"routerLink"
					]
				},
				{
					kind: "directive",
					type: i1.RouterLinkActive,
					selector: "[routerLinkActive]",
					inputs: [
						"routerLinkActiveOptions",
						"ariaCurrentWhenActive",
						"routerLinkActive"
					],
					outputs: ["isActiveChange"],
					exportAs: ["routerLinkActive"]
				},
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
					type: LocalIconComponent,
					selector: "ta-local-icon",
					inputs: [
						"type",
						"size",
						"rotation"
					]
				},
				{
					kind: "pipe",
					type: AsyncPipe,
					name: "async"
				},
				{
					kind: "pipe",
					type: i3.TranslatePipe,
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
	type: ContextMenuComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-context-menu",
			imports: [
				AsyncPipe,
				RouterModule,
				TranslateModule,
				FontIconComponent,
				LocalIconComponent
			],
			template: "<ul class=\"context-menu row\">\n  @for (item of this.menu().elements; track item.key) { @if ((item.visible$ |\n  async) === true) {\n  <li class=\"col-6 col-md-4 col-lg-2\">\n    <div\n      class=\"element\"\n      routerLinkActive=\"active\"\n      [routerLinkActiveOptions]=\"{ exact: item.exact }\"\n      [routerLink]=\"this.getRoute(item)\"\n      [queryParamsHandling]=\"item.queryParamsHandling\"\n      [class.disabled]=\"item.disabled\"\n    >\n      <div class=\"icon align-self-center\">\n        @if (this.hasFontIcon(item)) {\n        <span class=\"icon-material\">\n          <ta-font-icon\n            [name]=\"this.getFontIcon(item)\"\n            size=\"xs\"\n          ></ta-font-icon>\n        </span>\n        } @if (this.hasIconImage(item)) {\n        <span class=\"icon-image\">\n          <ta-local-icon [type]=\"this.getIcon(item)\" size=\"xs\"></ta-local-icon>\n        </span>\n        }\n      </div>\n      <div class=\"label align-self-center\">\n        {{ item.label | translate }}\n      </div>\n    </div>\n  </li>\n  } }\n</ul>\n",
			styles: [".context-menu{list-style:none;padding:0;margin:0}.context-menu .disabled{opacity:.5;pointer-events:none}.context-menu .element{text-align:center;border:1px solid var(--ta-border-tertiary);padding:var(--ta-space-md) 0;margin-bottom:var(--ta-space-sm);border-radius:var(--ta-radius-rounded);cursor:pointer;transition:border-color var(--ta-transition-fast),box-shadow var(--ta-transition-fast),background-color var(--ta-transition-fast)}.context-menu .element:hover:not(.disabled){border-color:var(--ta-border-brand-primary);box-shadow:var(--ta-shadow-black-sm);background-color:var(--ta-surface-secondary)}.context-menu .element .icon{color:var(--ta-icon-brand-primary)}.context-menu .element .label{font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-bold-weight);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;margin-top:var(--ta-space-xs)}\n"]
		}]
	}],
	ctorParameters: () => [],
	propDecorators: { menu: [{
		type: i0.Input,
		args: [{
			isSignal: true,
			alias: "menu",
			required: true
		}]
	}] }
});
var NavigationComponent = class NavigationComponent extends TaAbstractComponent {
	constructor() {
		super();
		this.menu = input.required(...ngDevMode ? [{ debugName: "menu" }] : /* istanbul ignore next */ []);
		this.container = input.required(...ngDevMode ? [{ debugName: "container" }] : /* istanbul ignore next */ []);
		this.swiper = input(false, ...ngDevMode ? [{ debugName: "swiper" }] : /* istanbul ignore next */ []);
		this.options = input({}, ...ngDevMode ? [{ debugName: "options" }] : /* istanbul ignore next */ []);
		this.manuallyChanged$ = input(...ngDevMode ? [void 0, { debugName: "manuallyChanged$" }] : /* istanbul ignore next */ []);
		this.hasFontIcon = hasFontIcon;
		this.getFontIcon = getFontIcon;
		this.activeKey = signal("", ...ngDevMode ? [{ debugName: "activeKey" }] : /* istanbul ignore next */ []);
		this._host = inject(ElementRef);
		this._injector = inject(Injector);
		TaTranslationMenu.getInstance();
	}
	ngOnInit() {
		const defaultOpen = this.menu().elements.find((e) => e.defaultOpen);
		if (!defaultOpen || !defaultOpen.callback) return;
		this.callback(defaultOpen);
		const manuallyChanged = this.manuallyChanged$();
		if (manuallyChanged) this._registerSubscription(manuallyChanged.subscribe({ next: (key) => {
			const found = this.menu().elements.find((element) => element.key === key);
			if (found) this.callback(found);
		} }));
	}
	getSpaceClass() {
		if (this.options().spaceElement === null) return "";
		return `g-space-${this.options().spaceElement ?? "lg"}`;
	}
	getLink(item) {
		if (item.link && item.link !== "") return item.link;
		return "";
	}
	callback(item) {
		if (item.disabled) return;
		this.activeKey.set(item.key);
		if (item.callback) item.callback();
		this._revealActive();
	}
	reveal(event) {
		this._scrollIntoBar(event.currentTarget);
	}
	_revealActive() {
		afterNextRender(() => this._scrollIntoBar(this._host.nativeElement.querySelector(".item-container.active")), { injector: this._injector });
	}
	_scrollIntoBar(element) {
		element?.scrollIntoView?.({
			block: "nearest",
			inline: "nearest"
		});
	}
	isActive(item) {
		return item.key === this.activeKey();
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: NavigationComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: NavigationComponent,
			isStandalone: true,
			selector: "ta-menu-navigation",
			inputs: {
				menu: {
					classPropertyName: "menu",
					publicName: "menu",
					isSignal: true,
					isRequired: true,
					transformFunction: null
				},
				container: {
					classPropertyName: "container",
					publicName: "container",
					isSignal: true,
					isRequired: true,
					transformFunction: null
				},
				swiper: {
					classPropertyName: "swiper",
					publicName: "swiper",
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
				manuallyChanged$: {
					classPropertyName: "manuallyChanged$",
					publicName: "manuallyChanged$",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			usesInheritance: true,
			ngImport: i0,
			template: "<div class=\"navigation-container\" [class]=\"this.container()\">\n  <div class=\"list\">\n    @if (this.swiper()) {\n      <ta-swiper-light\n        [items]=\"this.menu().elements\"\n        [template]=\"template\"\n        [forced]=\"true\"\n        [swiperClasses]=\"this.getSpaceClass()\"\n      ></ta-swiper-light>\n    } @else {\n      <div class=\"element-list\" [ngClass]=\"this.menu().direction + ' ' + this.getSpaceClass()\">\n        @for (element of this.menu().elements; track element.key || element.label || $index) {\n          @let visible = element.visible$ | async;\n          @if (visible) {\n            <div class=\"element\">\n              <ng-template\n                [ngTemplateOutlet]=\"template\"\n                [ngTemplateOutletContext]=\"{\n                  element: element,\n                }\"\n              ></ng-template>\n            </div>\n          }\n        }\n      </div>\n    }\n  </div>\n</div>\n\n<ng-template #template let-element=\"element\">\n  <div class=\"c-pointer flex-full\">\n    @if (element.callback || element.disabled) {\n      <div\n        (click)=\"this.callback(element)\"\n        class=\"item-container flex-full\"\n        [ngClass]=\"{ active: this.isActive(element), disabled: element.disabled }\"\n      >\n        <ng-template\n          [ngTemplateOutlet]=\"Item\"\n          [ngTemplateOutletContext]=\"{\n            item: element,\n          }\"\n        ></ng-template>\n      </div>\n    } @else {\n      <div\n        class=\"item-container flex-full\"\n        routerLinkActive=\"active\"\n        [routerLinkActiveOptions]=\"{ exact: element.exact }\"\n        [routerLink]=\"[this.getLink(element)]\"\n        [queryParamsHandling]=\"element.queryParamsHandling\"\n        (click)=\"this.reveal($event)\"\n      >\n        <ng-template\n          [ngTemplateOutlet]=\"Item\"\n          [ngTemplateOutletContext]=\"{\n            item: element,\n          }\"\n        ></ng-template>\n      </div>\n    }\n  </div>\n</ng-template>\n\n<ng-template #Item let-item=\"item\" [typedTemplate]=\"this.typeItem\">\n  <div class=\"item flex-full flex-row g-space-sm\" [class.disabled]=\"item.disabled\">\n    @if (this.hasFontIcon(item)) {\n      <div class=\"icon\">\n        <ta-font-icon [name]=\"this.getFontIcon(item)\"></ta-font-icon>\n      </div>\n    }\n    @if (item.label) {\n      <div class=\"label\">\n        {{ item.label | translate }}\n      </div>\n    }\n    @if (item.options?.notificationBadge?.label) {\n      <span class=\"count\">{{ item.options?.notificationBadge?.label }}</span>\n    }\n    @if (item.translationData?.length) {\n      <div class=\"bullet\">({{ item.translationData?.length }})</div>\n    }\n  </div>\n</ng-template>\n",
			styles: [".element-list{gap:var(--ta-space-md);display:flex;flex-direction:row}.element-list .item-container{cursor:pointer}.element-list .item-container.disabled{cursor:not-allowed}.element-list.vertical{display:flex;flex-direction:column}@media screen and (max-width:767px){.element-list:not(.vertical){flex-wrap:nowrap;overflow-x:auto;-webkit-overflow-scrolling:touch;scrollbar-width:none;padding:var(--ta-space-xs) var(--ta-space-sm)}.element-list:not(.vertical) .element{flex:0 0 auto;width:max-content}.element-list:not(.vertical) .item .label{white-space:nowrap;display:flex}}@media screen and (max-width:991px){.item{position:relative}}.item .count{flex-wrap:nowrap;display:flex;align-items:center;align-self:stretch;padding:0 var(--ta-components-tab-bar-count-padding-horizontal);border-radius:var(--ta-radius-pill);background-color:var(--ta-surface-secondary);color:var(--ta-text-secondary);font-family:var(--ta-font-display-family);font-size:var(--ta-font-body-xs-default-size);font-weight:var(--ta-font-body-xs-default-weight);font-weight:var(--ta-font-body-sm-bold-weight);line-height:1}.tags .item-container .item{flex-direction:row;display:flex;align-items:center;gap:var(--ta-space-sm);padding:var(--ta-components-tab-bar-pill-padding-vertical) var(--ta-components-tab-bar-pill-padding-horizontal);border:1px solid var(--ta-border-disabled);border-radius:var(--ta-radius-pill);background-color:var(--ta-surface-primary);color:var(--ta-text-secondary);font-family:var(--ta-font-display-family);font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-bold-weight);transition:background-color var(--ta-transition-fast),border-color var(--ta-transition-fast),color var(--ta-transition-fast)}.tags .item-container.disabled .item{background-color:var(--ta-surface-primary);border-color:var(--ta-border-disabled);opacity:.5}.tags .item-container.active .item{color:var(--ta-text-invert-primary);background-color:var(--ta-surface-brand-primary);border-color:var(--ta-border-brand-primary)}.tags .item-container.active .item .count{background-color:var(--ta-surface-veil-lg);color:var(--ta-text-invert-primary)}.tags .item-container:not(.disabled):not(.active):hover .item{border-color:var(--ta-border-brand-primary);color:var(--ta-text-primary)}.tab .list{border-bottom:1px solid var(--ta-border-disabled)}.tab .item-container .item{flex-direction:row;display:flex;align-items:center;gap:var(--ta-space-sm);padding:var(--ta-components-tab-bar-underline-padding-vertical) var(--ta-components-tab-bar-underline-padding-horizontal);margin-bottom:-1px;border-bottom:2px solid transparent;font-family:var(--ta-font-display-family);color:var(--ta-text-muted);font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-bold-weight);transition:color var(--ta-transition-fast),border-bottom-color var(--ta-transition-fast)}.tab .item-container.disabled{opacity:.5}.tab .item-container.active .item{color:var(--ta-text-primary);border-bottom-color:var(--ta-border-brand-primary)}.tab .item-container.active .item .count{background-color:var(--ta-surface-brand-primary);color:var(--ta-text-invert-primary)}.tab .item-container:not(.disabled):not(.active):hover .item{color:var(--ta-text-primary)}.submenu{padding:var(--ta-space-xs);background-color:var(--ta-surface-secondary);border-radius:var(--ta-radius-rounded);box-shadow:var(--ta-shadow-black-sm)}.submenu .element-list{gap:var(--ta-space-xs);display:flex;flex-direction:row;justify-content:space-between}.submenu .element-list .element{display:flex;flex:1 1 auto}.submenu .item-container .item{flex-direction:row;align-items:center;display:flex;justify-content:center;margin:auto;padding:var(--ta-space-sm);border-radius:var(--ta-radius-minimal);color:var(--ta-text-secondary);font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-default-weight);transition:background-color var(--ta-transition-fast),color var(--ta-transition-fast)}.submenu .item-container.disabled{opacity:.5}.submenu .item-container.active .item{background-color:var(--ta-surface-primary);color:var(--ta-text-brand-primary);box-shadow:var(--ta-shadow-black-sm);font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-bold-weight)}.submenu .item-container.active .item .count{background-color:var(--ta-surface-brand-primary);color:var(--ta-text-invert-primary)}.submenu .item-container:not(.disabled):not(.active):hover .item{color:var(--ta-text-brand-primary);background-color:var(--ta-surface-primary)}\n"],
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
					kind: "ngmodule",
					type: RouterModule
				},
				{
					kind: "directive",
					type: i1.RouterLink,
					selector: "[routerLink]",
					inputs: [
						"target",
						"queryParams",
						"fragment",
						"queryParamsHandling",
						"state",
						"info",
						"relativeTo",
						"preserveFragment",
						"skipLocationChange",
						"replaceUrl",
						"browserUrl",
						"routerLink"
					]
				},
				{
					kind: "directive",
					type: i1.RouterLinkActive,
					selector: "[routerLinkActive]",
					inputs: [
						"routerLinkActiveOptions",
						"ariaCurrentWhenActive",
						"routerLinkActive"
					],
					outputs: ["isActiveChange"],
					exportAs: ["routerLinkActive"]
				},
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
					kind: "directive",
					type: TypedTemplateDirective,
					selector: "ng-template[typedTemplate]",
					inputs: ["typedTemplate"]
				},
				{
					kind: "component",
					type: SwiperLightComponent,
					selector: "ta-swiper-light",
					inputs: [
						"items",
						"template",
						"swiperClasses",
						"containerClasses",
						"forced"
					]
				},
				{
					kind: "pipe",
					type: i3.TranslatePipe,
					name: "translate"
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
	type: NavigationComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-menu-navigation",
			imports: [
				NgClass,
				NgTemplateOutlet,
				RouterModule,
				TranslateModule,
				FontIconComponent,
				TypedTemplateDirective,
				AsyncPipe,
				SwiperLightComponent
			],
			template: "<div class=\"navigation-container\" [class]=\"this.container()\">\n  <div class=\"list\">\n    @if (this.swiper()) {\n      <ta-swiper-light\n        [items]=\"this.menu().elements\"\n        [template]=\"template\"\n        [forced]=\"true\"\n        [swiperClasses]=\"this.getSpaceClass()\"\n      ></ta-swiper-light>\n    } @else {\n      <div class=\"element-list\" [ngClass]=\"this.menu().direction + ' ' + this.getSpaceClass()\">\n        @for (element of this.menu().elements; track element.key || element.label || $index) {\n          @let visible = element.visible$ | async;\n          @if (visible) {\n            <div class=\"element\">\n              <ng-template\n                [ngTemplateOutlet]=\"template\"\n                [ngTemplateOutletContext]=\"{\n                  element: element,\n                }\"\n              ></ng-template>\n            </div>\n          }\n        }\n      </div>\n    }\n  </div>\n</div>\n\n<ng-template #template let-element=\"element\">\n  <div class=\"c-pointer flex-full\">\n    @if (element.callback || element.disabled) {\n      <div\n        (click)=\"this.callback(element)\"\n        class=\"item-container flex-full\"\n        [ngClass]=\"{ active: this.isActive(element), disabled: element.disabled }\"\n      >\n        <ng-template\n          [ngTemplateOutlet]=\"Item\"\n          [ngTemplateOutletContext]=\"{\n            item: element,\n          }\"\n        ></ng-template>\n      </div>\n    } @else {\n      <div\n        class=\"item-container flex-full\"\n        routerLinkActive=\"active\"\n        [routerLinkActiveOptions]=\"{ exact: element.exact }\"\n        [routerLink]=\"[this.getLink(element)]\"\n        [queryParamsHandling]=\"element.queryParamsHandling\"\n        (click)=\"this.reveal($event)\"\n      >\n        <ng-template\n          [ngTemplateOutlet]=\"Item\"\n          [ngTemplateOutletContext]=\"{\n            item: element,\n          }\"\n        ></ng-template>\n      </div>\n    }\n  </div>\n</ng-template>\n\n<ng-template #Item let-item=\"item\" [typedTemplate]=\"this.typeItem\">\n  <div class=\"item flex-full flex-row g-space-sm\" [class.disabled]=\"item.disabled\">\n    @if (this.hasFontIcon(item)) {\n      <div class=\"icon\">\n        <ta-font-icon [name]=\"this.getFontIcon(item)\"></ta-font-icon>\n      </div>\n    }\n    @if (item.label) {\n      <div class=\"label\">\n        {{ item.label | translate }}\n      </div>\n    }\n    @if (item.options?.notificationBadge?.label) {\n      <span class=\"count\">{{ item.options?.notificationBadge?.label }}</span>\n    }\n    @if (item.translationData?.length) {\n      <div class=\"bullet\">({{ item.translationData?.length }})</div>\n    }\n  </div>\n</ng-template>\n",
			styles: [".element-list{gap:var(--ta-space-md);display:flex;flex-direction:row}.element-list .item-container{cursor:pointer}.element-list .item-container.disabled{cursor:not-allowed}.element-list.vertical{display:flex;flex-direction:column}@media screen and (max-width:767px){.element-list:not(.vertical){flex-wrap:nowrap;overflow-x:auto;-webkit-overflow-scrolling:touch;scrollbar-width:none;padding:var(--ta-space-xs) var(--ta-space-sm)}.element-list:not(.vertical) .element{flex:0 0 auto;width:max-content}.element-list:not(.vertical) .item .label{white-space:nowrap;display:flex}}@media screen and (max-width:991px){.item{position:relative}}.item .count{flex-wrap:nowrap;display:flex;align-items:center;align-self:stretch;padding:0 var(--ta-components-tab-bar-count-padding-horizontal);border-radius:var(--ta-radius-pill);background-color:var(--ta-surface-secondary);color:var(--ta-text-secondary);font-family:var(--ta-font-display-family);font-size:var(--ta-font-body-xs-default-size);font-weight:var(--ta-font-body-xs-default-weight);font-weight:var(--ta-font-body-sm-bold-weight);line-height:1}.tags .item-container .item{flex-direction:row;display:flex;align-items:center;gap:var(--ta-space-sm);padding:var(--ta-components-tab-bar-pill-padding-vertical) var(--ta-components-tab-bar-pill-padding-horizontal);border:1px solid var(--ta-border-disabled);border-radius:var(--ta-radius-pill);background-color:var(--ta-surface-primary);color:var(--ta-text-secondary);font-family:var(--ta-font-display-family);font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-bold-weight);transition:background-color var(--ta-transition-fast),border-color var(--ta-transition-fast),color var(--ta-transition-fast)}.tags .item-container.disabled .item{background-color:var(--ta-surface-primary);border-color:var(--ta-border-disabled);opacity:.5}.tags .item-container.active .item{color:var(--ta-text-invert-primary);background-color:var(--ta-surface-brand-primary);border-color:var(--ta-border-brand-primary)}.tags .item-container.active .item .count{background-color:var(--ta-surface-veil-lg);color:var(--ta-text-invert-primary)}.tags .item-container:not(.disabled):not(.active):hover .item{border-color:var(--ta-border-brand-primary);color:var(--ta-text-primary)}.tab .list{border-bottom:1px solid var(--ta-border-disabled)}.tab .item-container .item{flex-direction:row;display:flex;align-items:center;gap:var(--ta-space-sm);padding:var(--ta-components-tab-bar-underline-padding-vertical) var(--ta-components-tab-bar-underline-padding-horizontal);margin-bottom:-1px;border-bottom:2px solid transparent;font-family:var(--ta-font-display-family);color:var(--ta-text-muted);font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-bold-weight);transition:color var(--ta-transition-fast),border-bottom-color var(--ta-transition-fast)}.tab .item-container.disabled{opacity:.5}.tab .item-container.active .item{color:var(--ta-text-primary);border-bottom-color:var(--ta-border-brand-primary)}.tab .item-container.active .item .count{background-color:var(--ta-surface-brand-primary);color:var(--ta-text-invert-primary)}.tab .item-container:not(.disabled):not(.active):hover .item{color:var(--ta-text-primary)}.submenu{padding:var(--ta-space-xs);background-color:var(--ta-surface-secondary);border-radius:var(--ta-radius-rounded);box-shadow:var(--ta-shadow-black-sm)}.submenu .element-list{gap:var(--ta-space-xs);display:flex;flex-direction:row;justify-content:space-between}.submenu .element-list .element{display:flex;flex:1 1 auto}.submenu .item-container .item{flex-direction:row;align-items:center;display:flex;justify-content:center;margin:auto;padding:var(--ta-space-sm);border-radius:var(--ta-radius-minimal);color:var(--ta-text-secondary);font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-default-weight);transition:background-color var(--ta-transition-fast),color var(--ta-transition-fast)}.submenu .item-container.disabled{opacity:.5}.submenu .item-container.active .item{background-color:var(--ta-surface-primary);color:var(--ta-text-brand-primary);box-shadow:var(--ta-shadow-black-sm);font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-bold-weight)}.submenu .item-container.active .item .count{background-color:var(--ta-surface-brand-primary);color:var(--ta-text-invert-primary)}.submenu .item-container:not(.disabled):not(.active):hover .item{color:var(--ta-text-brand-primary);background-color:var(--ta-surface-primary)}\n"]
		}]
	}],
	ctorParameters: () => [],
	propDecorators: {
		menu: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "menu",
				required: true
			}]
		}],
		container: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "container",
				required: true
			}]
		}],
		swiper: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "swiper",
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
		manuallyChanged$: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "manuallyChanged$",
				required: false
			}]
		}]
	}
});
var Menu = class {
	constructor(options = {}) {
		this.direction = "responsive";
		this.direction = options.direction || "responsive";
		this.elements = options.elements || [];
	}
};
var MenuBase = class {
	constructor(options = {}) {
		this.key = options.key || "";
		this.label = options.label || "";
		this.order = options.order === void 0 ? 1 : options.order;
		this.link = options.link || "";
		this.callback = options.callback;
		this.style = options.style || "bloc";
		this.children = options.children || [];
		this.visible$ = options.visible$ || of(true);
		this.defaultOpen = options.defaultOpen === void 0 ? false : options.defaultOpen;
		this.exact = options.exact === void 0 ? false : options.exact;
		this.replaceUrl = isNonNullable(options.replaceUrl) ? options.replaceUrl : false;
		this.queryParamsHandling = options.queryParamsHandling ?? "";
		this.disabled = options.disabled === void 0 ? false : options.disabled;
		this.translationData = options.translationData;
		this.endingIcon = options.endingIcon;
		this.iconsColor = options.iconsColor;
		this.options = options.options;
	}
	get isMenuPanel() {
		return false;
	}
};
var MenuIcon = class extends MenuBase {
	constructor(options) {
		super(options);
		this.icon = options.icon || "";
	}
};
var MenuPanel = class extends MenuIcon {
	get isMenuPanel() {
		return true;
	}
	constructor(options) {
		super(options);
		this.template = options.template;
	}
};
var TaMainRoute;
(function(TaMainRoute) {
	TaMainRoute["HOME"] = "HOME";
	TaMainRoute["USERLOGIN"] = "USERLOGIN";
	TaMainRoute["SINGIN"] = "SINGIN";
	TaMainRoute["USERLOGOUT"] = "USERLOGOUT";
	TaMainRoute["NOTIFICATIONS"] = "NOTIFICATIONS";
	TaMainRoute["REDIRECT"] = "REDIRECT";
})(TaMainRoute || (TaMainRoute = {}));
var TaRoutesCore = class {
	constructor() {
		this.routes = [
			{
				key: TaMainRoute.HOME,
				url: ""
			},
			{
				key: TaMainRoute.USERLOGIN,
				url: "login"
			},
			{
				key: TaMainRoute.SINGIN,
				url: "signin"
			},
			{
				key: TaMainRoute.USERLOGOUT,
				url: "logout"
			},
			{
				key: TaMainRoute.NOTIFICATIONS,
				url: "notifications"
			},
			{
				key: TaMainRoute.REDIRECT,
				url: "redirect"
			}
		];
	}
	addRoute(route) {
		this.routes.push(route);
	}
	addRoutes(routes) {
		routes.forEach((route) => this.addRoute(route));
	}
	getHome() {
		return this.getAbsoluteUrl([TaMainRoute.HOME]);
	}
	getLogin() {
		return this.getAbsoluteUrl([TaMainRoute.USERLOGIN]);
	}
	getSign() {
		return this.getAbsoluteUrl([TaMainRoute.SINGIN]);
	}
	getLogout() {
		return this.getAbsoluteUrl([TaMainRoute.USERLOGOUT]);
	}
	getUrl(eNums, params = {}, strict = false) {
		const url = this._replaceParams(this._getUrl(eNums), params);
		return strict ? this._removeParams(url) : url;
	}
	getAbsoluteUrl(eNums, params = {}, strict = false) {
		const url = this._replaceParams(this._getUrl(eNums, true), params);
		return strict ? this._removeParams(url) : url;
	}
	addQueryParamsToUrl(route, params = {}) {
		const keys = Object.keys(params);
		for (let key of keys) route.params[key] = params[key];
		return route.toString();
	}
	getPermission(eNums) {
		const route = this._getRouteByENum(eNums);
		if (route === null) return true;
		else return route.canActivate === void 0 ? true : route.canActivate;
	}
	_replaceParams(url, params) {
		if (!params || Object.keys(params).length === 0) return url;
		const regex = new RegExp(":(" + Object.keys(params).join("|") + ")", "g");
		return url.replace(regex, (m, $1) => params[$1] || m);
	}
	_removeParams(url) {
		const regex = /* @__PURE__ */ new RegExp("/:([a-zA-Z0-9_]*)", "g");
		return url.replace(regex, "");
	}
	_getRouteByENum(eNums) {
		let route = null;
		for (const eNum of eNums) {
			route = this._getByENum(route === null ? this.routes : route.children, eNum);
			if (route === null) return null;
		}
		return route;
	}
	_getUrl(eNums, absolute = false) {
		let route = null;
		let url = "";
		for (const eNum of eNums) {
			route = this._getByENum(route === null ? this.routes : route.children, eNum);
			if (route === null) break;
			url += (url === "" ? "" : "/") + route.url;
		}
		return route === null ? "" : absolute === false ? route.url : "/" + url;
	}
	_getByENum(routes, eNum) {
		if (!routes) return null;
		for (const route of routes) if (route.key === eNum) return route;
		return null;
	}
};
const TaRoutes = new TaRoutesCore();
var FilterHelper = class {
	get filter() {
		return this._filter;
	}
	set filter(filter) {
		this._filter = filter;
		this.refresh$.next(this._filter);
	}
	constructor(items) {
		this.refresh$ = new BehaviorSubject("");
		this._filter = "";
		this._items = items;
	}
	getMenu() {
		return new Menu({
			elements: this._items.map((item) => {
				const key = item.key ?? this._getKey(item.label);
				return new MenuBase({
					key,
					label: item.label,
					callback: () => this.filter = key,
					defaultOpen: item.defaultOpen,
					order: item.order,
					visible$: item.visible$,
					translationData: item.translationData,
					options: item.options
				});
			}),
			direction: "responsive"
		});
	}
	updateMenuDatas(data) {
		for (const item of data) {
			const itemToModify = this._items.find((x) => this._getKey(x.label) === item.key);
			if (itemToModify) {
				itemToModify.translationData = item.translationData;
				itemToModify.options = item.options;
				if (item.visible$) itemToModify.visible$ = item.visible$;
			}
		}
	}
	_getKey(label) {
		const lastDot = label.lastIndexOf(".");
		if (lastDot !== -1) return label.substring(lastDot + 1);
		else return label;
	}
};
export { BottomSheetTemplateBasicComponent, BottomSheetTemplateGenericComponent, ContextMenuComponent, FilterHelper, MainMenuComponent, Menu, MenuBase, MenuComponent, MenuIcon, MenuItemComponent, MenuPanel, NavigationComponent, TaMainRoute, TaRoutes, TaRoutesCore };

//# sourceMappingURL=ta-menu.mjs.map