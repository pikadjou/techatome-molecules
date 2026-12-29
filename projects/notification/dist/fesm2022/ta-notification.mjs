import * as i0 from "@angular/core";
import { Component, Injectable, InjectionToken, computed, inject, input, output, signal } from "@angular/core";
import { tap } from "rxjs/operators";
import { ModalState, TaBaseComponent, TaBaseModal, copyTextToClipboard, getUniqueArray, isNonNullable, newGuid } from "@ta/utils";
import { Subject, map, of, switchMap, tap as tap$1 } from "rxjs";
import { AsyncPipe, NgClass } from "@angular/common";
import * as i1 from "@ngx-translate/core";
import { TranslateModule } from "@ngx-translate/core";
import { FontIconComponent } from "@ta/icons";
import { BulletComponent as BulletComponent$1, ButtonComponent, LinkComponent, TaModalComponent, TextComponent } from "@ta/ui";
import { TaLazyTranslationService } from "@ta/translation";
import { Apollo_gql, GraphSchema, HandleComplexRequest, TaBaseService, TaServerErrorService, graphQlPaginationFields, graphQlTake, keyValueProps } from "@ta/server";
import { HttpErrorResponse, HttpResponse } from "@angular/common/http";
var ENotificationCode;
(function(ENotificationCode) {
	ENotificationCode[ENotificationCode["none"] = 0] = "none";
	ENotificationCode[ENotificationCode["error"] = 1] = "error";
	ENotificationCode[ENotificationCode["warning"] = 2] = "warning";
	ENotificationCode[ENotificationCode["information"] = 3] = "information";
	ENotificationCode[ENotificationCode["success"] = 4] = "success";
})(ENotificationCode || (ENotificationCode = {}));
const ERROR_REFERENCE_TTL_MS = 1e4;
const LAZY_SERVICE_TOKEN = new InjectionToken("TaNotificationService");
var TaNotificationService = class TaNotificationService {
	constructor() {
		this.id = Math.random();
		this.newNotification$ = new Subject();
		this.removeNotification$ = new Subject();
		this._errorReference = null;
	}
	setErrorReference(reference) {
		this._errorReference = {
			at: Date.now(),
			value: reference
		};
	}
	addNotification(message, code, persistent) {
		const isPersistent = persistent !== void 0 ? persistent : code === ENotificationCode.error;
		const reference = code === ENotificationCode.error ? this._takeErrorReference() : void 0;
		this.newNotification$.next({
			id: newGuid(),
			message,
			code,
			persistent: isPersistent,
			...reference ? { reference } : {}
		});
	}
	removeNotification(id) {
		this.removeNotification$.next(id);
	}
	_takeErrorReference() {
		const pending = this._errorReference;
		this._errorReference = null;
		if (!pending || Date.now() - pending.at > ERROR_REFERENCE_TTL_MS) return;
		return pending.value;
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaNotificationService,
			deps: [],
			target: i0.ɵɵFactoryTarget.Injectable
		});
	}
	static {
		this.ɵprov = i0.ɵɵngDeclareInjectable({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaNotificationService,
			providedIn: "root"
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: TaNotificationService,
	decorators: [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}],
	ctorParameters: () => []
});
var TaTranslationNotification = class TaTranslationNotification extends TaLazyTranslationService {
	constructor() {
		super("notification");
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaTranslationNotification,
			deps: [],
			target: i0.ɵɵFactoryTarget.Injectable
		});
	}
	static {
		this.ɵprov = i0.ɵɵngDeclareInjectable({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaTranslationNotification,
			providedIn: "root"
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: TaTranslationNotification,
	decorators: [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}],
	ctorParameters: () => []
});
var ErrorBoxModal = class ErrorBoxModal extends TaBaseModal {
	constructor() {
		super(...arguments);
		this._notificationService = inject(LAZY_SERVICE_TOKEN);
		this._errorService = inject(TaServerErrorService);
		this.errorList = this._errorService.notifications;
		this.copyContent = async (entity) => {
			const successNotification = (message) => {
				this._notificationService.addNotification(message, ENotificationCode.success);
			};
			const errorNotification = (message) => {
				this._notificationService.addNotification(message, ENotificationCode.error);
			};
			await copyTextToClipboard(this._formatEntityForClipboard(entity), successNotification, errorNotification);
		};
	}
	messages(entity) {
		const serverMessages = (entity.errorsMessage ?? []).map((m) => m.message).filter((message) => !!message);
		const fallback = entity.error?.message;
		if (serverMessages.length > 0) return serverMessages;
		return fallback ? [fallback] : [];
	}
	_formatEntityForClipboard(entity) {
		const errorMessages = entity.errorsMessage?.map((m) => `- ${m.message}`).join("\n") ?? "No error messages";
		return `
      🔴 Error Name:
      ${entity.error?.name ?? "N/A"}

      💬 Message:
      ${entity.error?.message ?? "N/A"}

      📜 Stack:
      ${entity.error?.stack ?? "N/A"}

      📄 Query:
      ${entity.query ?? "N/A"}

      📦 Variables:
      ${JSON.stringify(entity.variables, null, 2)}

      🧾 Error Messages:
      ${errorMessages}
      `.trim();
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: ErrorBoxModal,
			deps: null,
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: ErrorBoxModal,
			isStandalone: true,
			selector: "ta-error-box",
			usesInheritance: true,
			ngImport: i0,
			template: "<ta-modal [open]=\"this.isOpen()\" size=\"medium\" title=\"Server Errors\" (closeEvent)=\"this.dismiss()\">\n  <div modal-content class=\"flex-column\">\n    @for (entity of this.errorList(); track entity) {\n      <!-- Requête, variables et pile restent hors de l'écran : seul « copy » les transmet au support. -->\n      @for (message of this.messages(entity); track $index) {\n        <ta-text>{{ message }}</ta-text>\n      }\n      <ta-button class=\"ml-a\" (action)=\"this.copyContent(entity)\">copy</ta-button>\n      <div class=\"sep\"></div>\n    }\n  </div>\n</ta-modal>\n",
			styles: [".sep{height:1px;border-bottom:1px solid var(--ta-border-secondary);margin:var(--ta-space-xl) 0}\n"],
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
	type: ErrorBoxModal,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-error-box",
			imports: [
				ButtonComponent,
				TaModalComponent,
				TextComponent
			],
			template: "<ta-modal [open]=\"this.isOpen()\" size=\"medium\" title=\"Server Errors\" (closeEvent)=\"this.dismiss()\">\n  <div modal-content class=\"flex-column\">\n    @for (entity of this.errorList(); track entity) {\n      <!-- Requête, variables et pile restent hors de l'écran : seul « copy » les transmet au support. -->\n      @for (message of this.messages(entity); track $index) {\n        <ta-text>{{ message }}</ta-text>\n      }\n      <ta-button class=\"ml-a\" (action)=\"this.copyContent(entity)\">copy</ta-button>\n      <div class=\"sep\"></div>\n    }\n  </div>\n</ta-modal>\n",
			styles: [".sep{height:1px;border-bottom:1px solid var(--ta-border-secondary);margin:var(--ta-space-xl) 0}\n"]
		}]
	}]
});
const REFERENCE_DISPLAY_LENGTH = 8;
var NotificationInlineComponent = class NotificationInlineComponent extends TaBaseComponent {
	constructor() {
		super();
		this.messageInput = input("", {
			...ngDevMode ? { debugName: "messageInput" } : /* istanbul ignore next */ {},
			alias: "message"
		});
		this.code = input(ENotificationCode.information, ...ngDevMode ? [{ debugName: "code" }] : /* istanbul ignore next */ []);
		this.showClose = input(true, ...ngDevMode ? [{ debugName: "showClose" }] : /* istanbul ignore next */ []);
		this.reference = input("", ...ngDevMode ? [{ debugName: "reference" }] : /* istanbul ignore next */ []);
		this.askClose = output();
		this.referenceCopied = signal(false, ...ngDevMode ? [{ debugName: "referenceCopied" }] : /* istanbul ignore next */ []);
		this.shortReference = computed(() => {
			const reference = this.reference();
			return reference.length > REFERENCE_DISPLAY_LENGTH ? `${reference.slice(0, REFERENCE_DISPLAY_LENGTH)}…` : reference;
		}, ...ngDevMode ? [{ debugName: "shortReference" }] : /* istanbul ignore next */ []);
		this.showMessage = computed(() => !!this.messageInput(), ...ngDevMode ? [{ debugName: "showMessage" }] : /* istanbul ignore next */ []);
		this.errorModal = new ModalState();
		this.message = computed(() => this.messageInput(), ...ngDevMode ? [{ debugName: "message" }] : /* istanbul ignore next */ []);
		this.isError = computed(() => this.code() === ENotificationCode.error, ...ngDevMode ? [{ debugName: "isError" }] : /* istanbul ignore next */ []);
		this.isWarning = computed(() => this.code() === ENotificationCode.warning, ...ngDevMode ? [{ debugName: "isWarning" }] : /* istanbul ignore next */ []);
		this.isInformation = computed(() => this.code() === ENotificationCode.information, ...ngDevMode ? [{ debugName: "isInformation" }] : /* istanbul ignore next */ []);
		this.isSuccess = computed(() => this.code() === ENotificationCode.success, ...ngDevMode ? [{ debugName: "isSuccess" }] : /* istanbul ignore next */ []);
		this.close = () => {
			this.askClose.emit();
		};
		TaTranslationNotification.getInstance();
	}
	getIcon() {
		if (this.isError()) return "close-tool";
		if (this.isWarning()) return "warning";
		if (this.isSuccess()) return "checked";
		return "help";
	}
	getTypeClass() {
		if (this.isError()) return "danger";
		else if (this.isWarning()) return "warning";
		else if (this.isInformation()) return "info";
		else if (this.isSuccess()) return "success";
		else return "";
	}
	getTypeKey() {
		if (this.isError()) return "error";
		if (this.isWarning()) return "warning";
		if (this.isInformation()) return "info";
		if (this.isSuccess()) return "success";
		return "";
	}
	getTypeLabel() {
		return "notification.type." + this.getTypeKey();
	}
	getDefaultMessageKey() {
		return "notification.inline.label." + this.getTypeKey();
	}
	copyReference() {
		return copyTextToClipboard(this.reference(), () => this.referenceCopied.set(true), () => this.referenceCopied.set(false));
	}
	openErrorBox() {
		this.errorModal.asked(null);
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: NotificationInlineComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: NotificationInlineComponent,
			isStandalone: true,
			selector: "ta-notification-inline",
			inputs: {
				messageInput: {
					classPropertyName: "messageInput",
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
				showClose: {
					classPropertyName: "showClose",
					publicName: "showClose",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				reference: {
					classPropertyName: "reference",
					publicName: "reference",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			outputs: { askClose: "askClose" },
			usesInheritance: true,
			ngImport: i0,
			template: "@if (this.showMessage()) {\n  <div class=\"notification\" [ngClass]=\"this.getTypeClass()\">\n    <div class=\"notification_sidebar\"></div>\n    <div class=\"notification_content\">\n      <div class=\"notification_header\">\n        <div class=\"notification_type\">\n          <ta-font-icon [name]=\"this.getIcon()\" type=\"md\"></ta-font-icon>\n          <span class=\"notification_title\">{{ this.getTypeLabel() | translate }}</span>\n        </div>\n        @if (this.showClose()) {\n          <button class=\"notification_close\" (click)=\"this.close()\">\n            <ta-font-icon name=\"close\" type=\"sm\"></ta-font-icon>\n          </button>\n        }\n      </div>\n      <div class=\"notification_body\">\n        @if (this.message()) {\n          <span class=\"notification_message\">{{ this.message() | translate }}</span>\n        } @else {\n          <span class=\"notification_message\">{{ this.getDefaultMessageKey() | translate }}</span>\n        }\n        @if (this.isError() && this.reference()) {\n          <div class=\"notification_reference\">\n            <span class=\"notification_reference-label\">\n              {{ 'notification.reference.label' | translate }}\n              <span class=\"notification_reference-code\" [title]=\"this.reference()\">{{ this.shortReference() }}</span>\n            </span>\n            <ta-link size=\"sm\" (action)=\"this.copyReference()\">\n              {{\n                (this.referenceCopied() ? 'notification.reference.copied' : 'notification.reference.copy') | translate\n              }}\n            </ta-link>\n          </div>\n        }\n      </div>\n      @if (this.isError()) {\n        <div class=\"notification_footer\">\n          <ta-link size=\"sm\" (action)=\"this.openErrorBox()\">\n            {{ 'notification.action.viewDetails' | translate }}\n          </ta-link>\n        </div>\n      }\n    </div>\n  </div>\n} @else {\n  <ng-content></ng-content>\n}\n\n<ta-error-box [modalState]=\"this.errorModal\"></ta-error-box>\n",
			styles: [".notification{display:flex;overflow:hidden;border-radius:var(--ta-radius-rounded);background-color:var(--ta-surface-primary);box-shadow:0 4px 12px #0000001f}.notification_sidebar{width:4px;flex-shrink:0}.notification_content{display:flex;flex-direction:column;gap:var(--ta-space-xs);padding:var(--ta-space-sm) var(--ta-space-md);flex:1;min-width:0}.notification_header{display:flex;align-items:center;justify-content:space-between;gap:var(--ta-space-sm)}.notification_type{display:flex;align-items:center;gap:var(--ta-space-xs)}.notification_title{font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-default-weight);font-weight:var(--ta-font-weight-bold)}.notification_close{display:flex;align-items:center;justify-content:center;width:24px;height:24px;border:none;background:none;cursor:pointer;border-radius:var(--ta-radius-minimal);color:var(--ta-text-secondary);flex-shrink:0;padding:0;transition:background-color .15s ease}.notification_close:hover{background-color:var(--ta-surface-hover)}.notification_body{padding-left:calc(16px + var(--ta-space-xs))}.notification_message{font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight);color:var(--ta-text-secondary);word-break:break-word}.notification_reference{display:flex;flex-wrap:wrap;align-items:center;gap:var(--ta-space-xs);padding-top:var(--ta-space-xs)}.notification_reference-label{font-size:var(--ta-font-body-xs-default-size);font-weight:var(--ta-font-body-xs-default-weight);color:var(--ta-text-secondary)}.notification_reference-code{font-weight:var(--ta-font-weight-bold);-webkit-user-select:all;user-select:all}.notification_footer{padding-left:calc(16px + var(--ta-space-xs));padding-top:var(--ta-space-xs)}.notification.success .notification_sidebar{background-color:var(--ta-semantic-token-success)}.notification.success .notification_type{color:var(--ta-semantic-token-success)}.notification.danger .notification_sidebar{background-color:var(--ta-semantic-token-alert)}.notification.danger .notification_type{color:var(--ta-semantic-token-alert)}.notification.warning .notification_sidebar{background-color:var(--ta-semantic-token-warning)}.notification.warning .notification_type{color:var(--ta-semantic-token-warning)}.notification.info .notification_sidebar{background-color:var(--ta-semantic-token-link)}.notification.info .notification_type{color:var(--ta-semantic-token-link)}\n"],
			dependencies: [
				{
					kind: "component",
					type: ErrorBoxModal,
					selector: "ta-error-box"
				},
				{
					kind: "component",
					type: FontIconComponent,
					selector: "ta-font-icon",
					inputs: ["name", "type"]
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
					type: i1.TranslatePipe,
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
	type: NotificationInlineComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-notification-inline",
			imports: [
				ErrorBoxModal,
				FontIconComponent,
				LinkComponent,
				NgClass,
				TranslateModule
			],
			template: "@if (this.showMessage()) {\n  <div class=\"notification\" [ngClass]=\"this.getTypeClass()\">\n    <div class=\"notification_sidebar\"></div>\n    <div class=\"notification_content\">\n      <div class=\"notification_header\">\n        <div class=\"notification_type\">\n          <ta-font-icon [name]=\"this.getIcon()\" type=\"md\"></ta-font-icon>\n          <span class=\"notification_title\">{{ this.getTypeLabel() | translate }}</span>\n        </div>\n        @if (this.showClose()) {\n          <button class=\"notification_close\" (click)=\"this.close()\">\n            <ta-font-icon name=\"close\" type=\"sm\"></ta-font-icon>\n          </button>\n        }\n      </div>\n      <div class=\"notification_body\">\n        @if (this.message()) {\n          <span class=\"notification_message\">{{ this.message() | translate }}</span>\n        } @else {\n          <span class=\"notification_message\">{{ this.getDefaultMessageKey() | translate }}</span>\n        }\n        @if (this.isError() && this.reference()) {\n          <div class=\"notification_reference\">\n            <span class=\"notification_reference-label\">\n              {{ 'notification.reference.label' | translate }}\n              <span class=\"notification_reference-code\" [title]=\"this.reference()\">{{ this.shortReference() }}</span>\n            </span>\n            <ta-link size=\"sm\" (action)=\"this.copyReference()\">\n              {{\n                (this.referenceCopied() ? 'notification.reference.copied' : 'notification.reference.copy') | translate\n              }}\n            </ta-link>\n          </div>\n        }\n      </div>\n      @if (this.isError()) {\n        <div class=\"notification_footer\">\n          <ta-link size=\"sm\" (action)=\"this.openErrorBox()\">\n            {{ 'notification.action.viewDetails' | translate }}\n          </ta-link>\n        </div>\n      }\n    </div>\n  </div>\n} @else {\n  <ng-content></ng-content>\n}\n\n<ta-error-box [modalState]=\"this.errorModal\"></ta-error-box>\n",
			styles: [".notification{display:flex;overflow:hidden;border-radius:var(--ta-radius-rounded);background-color:var(--ta-surface-primary);box-shadow:0 4px 12px #0000001f}.notification_sidebar{width:4px;flex-shrink:0}.notification_content{display:flex;flex-direction:column;gap:var(--ta-space-xs);padding:var(--ta-space-sm) var(--ta-space-md);flex:1;min-width:0}.notification_header{display:flex;align-items:center;justify-content:space-between;gap:var(--ta-space-sm)}.notification_type{display:flex;align-items:center;gap:var(--ta-space-xs)}.notification_title{font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-default-weight);font-weight:var(--ta-font-weight-bold)}.notification_close{display:flex;align-items:center;justify-content:center;width:24px;height:24px;border:none;background:none;cursor:pointer;border-radius:var(--ta-radius-minimal);color:var(--ta-text-secondary);flex-shrink:0;padding:0;transition:background-color .15s ease}.notification_close:hover{background-color:var(--ta-surface-hover)}.notification_body{padding-left:calc(16px + var(--ta-space-xs))}.notification_message{font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight);color:var(--ta-text-secondary);word-break:break-word}.notification_reference{display:flex;flex-wrap:wrap;align-items:center;gap:var(--ta-space-xs);padding-top:var(--ta-space-xs)}.notification_reference-label{font-size:var(--ta-font-body-xs-default-size);font-weight:var(--ta-font-body-xs-default-weight);color:var(--ta-text-secondary)}.notification_reference-code{font-weight:var(--ta-font-weight-bold);-webkit-user-select:all;user-select:all}.notification_footer{padding-left:calc(16px + var(--ta-space-xs));padding-top:var(--ta-space-xs)}.notification.success .notification_sidebar{background-color:var(--ta-semantic-token-success)}.notification.success .notification_type{color:var(--ta-semantic-token-success)}.notification.danger .notification_sidebar{background-color:var(--ta-semantic-token-alert)}.notification.danger .notification_type{color:var(--ta-semantic-token-alert)}.notification.warning .notification_sidebar{background-color:var(--ta-semantic-token-warning)}.notification.warning .notification_type{color:var(--ta-semantic-token-warning)}.notification.info .notification_sidebar{background-color:var(--ta-semantic-token-link)}.notification.info .notification_type{color:var(--ta-semantic-token-link)}\n"]
		}]
	}],
	ctorParameters: () => [],
	propDecorators: {
		messageInput: [{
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
		showClose: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "showClose",
				required: false
			}]
		}],
		reference: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "reference",
				required: false
			}]
		}],
		askClose: [{
			type: i0.Output,
			args: ["askClose"]
		}]
	}
});
const AUTO_DISMISS_DELAY = 3e3;
var NotificationBoxComponent = class NotificationBoxComponent extends TaBaseComponent {
	constructor() {
		super();
		this.list = signal([], ...ngDevMode ? [{ debugName: "list" }] : /* istanbul ignore next */ []);
		this._notificationService = inject(TaNotificationService);
		this._registerSubscription(this._notificationService.newNotification$.pipe(tap((notification) => {
			this.list.update((list) => [...list, notification]);
			if (!notification.persistent) setTimeout(() => {
				this._remove(notification.id);
			}, AUTO_DISMISS_DELAY);
		})).subscribe());
		this._registerSubscription(this._notificationService.removeNotification$.pipe(tap((id) => this._remove(id))).subscribe());
	}
	dismiss(id) {
		this._remove(id);
	}
	_remove(id) {
		this.list.update((list) => list.filter((item) => item.id !== id));
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: NotificationBoxComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: NotificationBoxComponent,
			isStandalone: true,
			selector: "ta-notification-box",
			usesInheritance: true,
			ngImport: i0,
			template: "<div class=\"notification-box_container flex-column g-space-sm\">\n  @for (item of this.list(); track item.id) {\n  <ta-notification-inline\n    [message]=\"item.message\"\n    [code]=\"item.code\"\n    [showClose]=\"item.persistent\"\n    [reference]=\"item.reference ?? ''\"\n    (askClose)=\"this.dismiss(item.id)\"\n  ></ta-notification-inline>\n  }\n</div>\n",
			styles: [".notification-box_container{position:fixed;bottom:calc(24px + env(safe-area-inset-bottom));right:var(--ta-space-md);z-index:5000;width:calc(100% - var(--ta-space-lg));max-width:420px}@media(max-width:575px){.notification-box_container{right:var(--ta-space-sm);width:calc(100% - var(--ta-space-md))}}\n"],
			dependencies: [{
				kind: "component",
				type: NotificationInlineComponent,
				selector: "ta-notification-inline",
				inputs: [
					"message",
					"code",
					"showClose",
					"reference"
				],
				outputs: ["askClose"]
			}]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: NotificationBoxComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-notification-box",
			imports: [NotificationInlineComponent],
			template: "<div class=\"notification-box_container flex-column g-space-sm\">\n  @for (item of this.list(); track item.id) {\n  <ta-notification-inline\n    [message]=\"item.message\"\n    [code]=\"item.code\"\n    [showClose]=\"item.persistent\"\n    [reference]=\"item.reference ?? ''\"\n    (askClose)=\"this.dismiss(item.id)\"\n  ></ta-notification-inline>\n  }\n</div>\n",
			styles: [".notification-box_container{position:fixed;bottom:calc(24px + env(safe-area-inset-bottom));right:var(--ta-space-md);z-index:5000;width:calc(100% - var(--ta-space-lg));max-width:420px}@media(max-width:575px){.notification-box_container{right:var(--ta-space-sm);width:calc(100% - var(--ta-space-md))}}\n"]
		}]
	}],
	ctorParameters: () => []
});
const notificationProps = new GraphSchema([
	"id",
	"date",
	"level",
	"isNew",
	"userId",
	"tenantId",
	"tenantName",
	"type",
	"context",
	"redirectContext"
]);
function GET_NOTIFICATIONS(filters) {
	const where = computeFilters(filters);
	return {
		query: Apollo_gql`
    query Notifications {
        notifications(${where}, order: { isNew: DESC, date: DESC }, ${graphQlTake(filters?.take)}) {
            items {
              ${notificationProps.get("id")}
              ${notificationProps.get("date")}
              ${notificationProps.get("level")}
              ${notificationProps.get("isNew")}
              ${notificationProps.get("userId")}
              ${notificationProps.get("tenantId")}
              ${notificationProps.get("tenantName")}
              ${notificationProps.get("type")}
              ${notificationProps.get("context")} {
                ${keyValueProps.get("key")}
                ${keyValueProps.get("value")}
              }
              ${notificationProps.get("redirectContext")} {
                ${keyValueProps.get("key")}
                ${keyValueProps.get("value")}
              }
            }
        }
    }
      `,
		variables: {}
	};
}
function GET_NOTIFICATIONS_COUNT(filters) {
	const where = computeFilters(filters);
	return {
		query: Apollo_gql`
      query Notifications {
          notifications(${where}, order: { isNew: DESC, date: DESC }, ${graphQlTake(filters?.take)}) {
              ${graphQlPaginationFields()}
          }
      }
    `,
		variables: {}
	};
}
function READ_NOTIFICATION(id) {
	return {
		mutation: Apollo_gql`
      mutation NotificationRead($id: UUID!) {
        notificationRead(notificationId: $id) {
            ${notificationProps.get("id")}
            ${notificationProps.get("isNew")}
        }
      }
    `,
		variables: { id }
	};
}
function computeFilters(filters) {
	const clause = [];
	if (filters) {
		if (filters.projectId) clause.push(`projectId: { eq: ${filters.projectId} }`);
		if (isNonNullable(filters.isNew)) clause.push(`isNew: { eq: ${filters.isNew} }`);
	}
	return `where: { ${clause.join(",")} }`;
}
var TaNotificationSharedService = class TaNotificationSharedService {
	constructor() {
		this.paymentStatusTemplate = null;
		this.projectStatusTemplate = null;
		this.getProjects$ = null;
		this.routing = null;
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaNotificationSharedService,
			deps: [],
			target: i0.ɵɵFactoryTarget.Injectable
		});
	}
	static {
		this.ɵprov = i0.ɵɵngDeclareInjectable({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaNotificationSharedService,
			providedIn: "root"
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: TaNotificationSharedService,
	decorators: [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}],
	ctorParameters: () => []
});
const graphEndpoint = {
	clientName: "notificationService",
	endpoint: "notification"
};
var TaNotificationDataService = class TaNotificationDataService extends TaBaseService {
	constructor() {
		super();
		this.list = new HandleComplexRequest();
		this.count = new HandleComplexRequest();
		this._sharedService = inject(TaNotificationSharedService);
		this._graphService.registerGraphEndpoint(graphEndpoint);
	}
	fetchNotifications$(filters) {
		return this.list.fetch(this.computeKey(filters), this._graphService.fetchPagedQueryList(GET_NOTIFICATIONS(filters), "notifications", graphEndpoint.clientName).pipe(map((data) => data.items ?? []), switchMap((entities) => {
			if (!this._sharedService.getProjects$) return of(entities);
			return this._sharedService.getProjects$(getUniqueArray(entities.map((entity) => entity.projectId))).pipe(map((projects) => entities.map((entity) => ({
				...entity,
				project: projects.find((project) => project.id === entity.projectId)
			}))));
		})));
	}
	fetchNumberOfNotifications$(filters) {
		return this.count.fetch(this.computeKey(filters), this._graphService.fetchPagedQueryList(GET_NOTIFICATIONS_COUNT(filters), "notifications", graphEndpoint.clientName).pipe(map((data) => data.totalCount)));
	}
	isRead$(id) {
		return this._graphService.mutate(READ_NOTIFICATION(id), "notificationRead", graphEndpoint.clientName);
	}
	computeKey(filters) {
		if (!filters) return "all";
		return `${filters.projectId}-${filters.isNew}-${filters.take}`;
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaNotificationDataService,
			deps: [],
			target: i0.ɵɵFactoryTarget.Injectable
		});
	}
	static {
		this.ɵprov = i0.ɵɵngDeclareInjectable({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaNotificationDataService,
			providedIn: "root"
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: TaNotificationDataService,
	decorators: [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}],
	ctorParameters: () => []
});
var BulletComponent = class BulletComponent extends TaBaseComponent {
	constructor() {
		super();
		this.filters = input(null, ...ngDevMode ? [{ debugName: "filters" }] : /* istanbul ignore next */ []);
		this._notificationDataService = inject(TaNotificationDataService);
		this.number$ = computed(() => this._notificationDataService.count.get$(this._notificationDataService.computeKey(this.filters())), ...ngDevMode ? [{ debugName: "number$" }] : /* istanbul ignore next */ []);
	}
	ngOnInit() {
		this.requestState.asked();
		this._registerSubscription(this._notificationDataService.fetchNumberOfNotifications$(this.filters()).subscribe({
			complete: () => this.requestState.completed(),
			error: (error) => {
				this.requestState.onError(error.status, error.statusText);
			}
		}));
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
			selector: "ta-notification-bullet",
			inputs: { filters: {
				classPropertyName: "filters",
				publicName: "filters",
				isSignal: true,
				isRequired: false,
				transformFunction: null
			} },
			usesInheritance: true,
			ngImport: i0,
			template: "<ta-bullet type=\"notif\" size=\"md\">\n  {{ this.number$() | async }}\n</ta-bullet>\n",
			styles: [""],
			dependencies: [{
				kind: "component",
				type: BulletComponent$1,
				selector: "ta-bullet",
				inputs: ["size", "type"]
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
	type: BulletComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-notification-bullet",
			imports: [AsyncPipe, BulletComponent$1],
			template: "<ta-bullet type=\"notif\" size=\"md\">\n  {{ this.number$() | async }}\n</ta-bullet>\n"
		}]
	}],
	ctorParameters: () => [],
	propDecorators: { filters: [{
		type: i0.Input,
		args: [{
			isSignal: true,
			alias: "filters",
			required: false
		}]
	}] }
});
const TA_ERROR_REFERENCE_HEADER = "X-Trace-Id";
const TA_ERROR_REFERENCE_EXTENSION = "traceId";
function errorReferenceOfBody(body) {
	const errors = body?.errors;
	if (!Array.isArray(errors)) return null;
	for (const error of errors) {
		const reference = error?.extensions?.[TA_ERROR_REFERENCE_EXTENSION];
		if (typeof reference === "string" && reference) return reference;
	}
	return null;
}
const taErrorReferenceInterceptor = (request, next) => {
	const notifications = inject(TaNotificationService);
	return next(request).pipe(tap$1({
		error: (error) => {
			if (!(error instanceof HttpErrorResponse)) return;
			const reference = errorReferenceOfBody(error.error) ?? error.headers?.get("X-Trace-Id");
			if (reference) notifications.setErrorReference(reference);
		},
		next: (event) => {
			if (!(event instanceof HttpResponse)) return;
			const reference = errorReferenceOfBody(event.body);
			if (reference) notifications.setErrorReference(reference);
		}
	}));
};
export { BulletComponent, ENotificationCode, LAZY_SERVICE_TOKEN, NotificationBoxComponent, NotificationInlineComponent, TA_ERROR_REFERENCE_EXTENSION, TA_ERROR_REFERENCE_HEADER, TaNotificationService, errorReferenceOfBody, taErrorReferenceInterceptor };

//# sourceMappingURL=ta-notification.mjs.map