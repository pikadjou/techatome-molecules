import * as i0 from "@angular/core";
import { Component, DestroyRef, Injectable, InjectionToken, computed, inject, input, makeEnvironmentProviders, output, provideEnvironmentInitializer, signal } from "@angular/core";
import { Router } from "@angular/router";
import { map } from "rxjs/operators";
import { Menu, MenuComponent, MenuIcon, TaMainRoute, TaRoutes } from "@ta/menu";
import { BehaviorSubject, Subject, distinct, distinctUntilChanged, filter, map as map$1, switchMap, take, tap } from "rxjs";
import { StopPropagationDirective, TA_BEFORE_LOGOUT, TaAbstractComponent, TaAnalyticsService, TaBaseComponent, isNonNullable, runBeforeLogoutHooks } from "@ta/utils";
import { Apollo_gql, GraphSchema, HandleSimpleRequest, Logger, TaBaseService } from "@ta/server";
import { TaLazyTranslationService, TaTranslationService, TranslatePipe } from "@ta/translation";
import { ButtonComponent, CardComponent, CardContentComponent, EmptyComponent, ErrorComponent, InlineProfileDataComponent, ListContainerComponent, ListElementComponent, ListTagComponent, ListTitleComponent, LoaderComponent, TaOverlayPanelComponent } from "@ta/ui";
import { AsyncPipe, NgClass } from "@angular/common";
import { FlagIconComponent, FontIconComponent, TaIconType } from "@ta/icons";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { HTTP_INTERCEPTORS, HttpClient } from "@angular/common/http";
import { AuthClientConfig, AuthHttpInterceptor, AuthService, provideAuth0 as provideAuth0$1 } from "@auth0/auth0-angular";
var TaPermissionsService = class TaPermissionsService {
	get received() {
		return this._updated$.value !== null;
	}
	constructor() {
		this._updated$ = new BehaviorSubject(null);
		this._isFill = {
			permissions: false,
			isAuthenticated: false
		};
		this.features = [];
		this.guards = [];
		this.roles = [];
		this.isAuthenticated = false;
		this.updated$ = this._updated$.pipe(filter(isNonNullable));
	}
	set(info, isAuthenticated) {
		this.setGuard(info);
		this.setSilentAuthenticated(isAuthenticated);
		this._canYouUpdate();
	}
	setGuard(info) {
		if (info) {
			this.features = info.features ?? [];
			this.roles = info.roles ?? [];
			this.guards = info.guards ?? [];
			this._isFill.permissions = true;
			this._canYouUpdate();
		}
	}
	setSilentAuthenticated(isAuthenticated) {
		this.isAuthenticated = isAuthenticated;
		this._isFill.isAuthenticated = true;
		this._canYouUpdate();
	}
	setAuthenticated(isAuthenticated) {
		this.isAuthenticated = isAuthenticated;
		this._updated$.next(Date.now());
	}
	hasRole$(role) {
		return this._updated$.pipe(map$1(() => this.hasRole(role)));
	}
	hasRole(role) {
		return !!this.roles.find((x) => x === role);
	}
	canDirectAccess(feature, level) {
		if (level === "authenticated") return this.isAuthenticated;
		if (level === "unauthenticated") return !this.isAuthenticated;
		if (level === "authorize") return this.features.includes(feature);
		if (!feature) return true;
		return false;
	}
	canAccess$(feature, level) {
		return this._updated$.pipe(map$1(() => this.canDirectAccess(feature, level)));
	}
	_canYouUpdate() {
		if (!this._isFill.isAuthenticated || !this._isFill.permissions) return;
		this._updated$.next(Date.now());
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaPermissionsService,
			deps: [],
			target: i0.ɵɵFactoryTarget.Injectable
		});
	}
	static {
		this.ɵprov = i0.ɵɵngDeclareInjectable({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaPermissionsService,
			providedIn: "root"
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: TaPermissionsService,
	decorators: [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}],
	ctorParameters: () => []
});
var AuthGuard = class AuthGuard {
	constructor() {
		this._permissionsService = inject(TaPermissionsService);
		this._router = inject(Router);
	}
	canActivate(next, state) {
		if (!this._permissionsService.received) return this._permissionsService.updated$.pipe(map(() => {
			if (this._permissionsService.isAuthenticated) return true;
			else {
				this.setRedirect();
				return false;
			}
		}));
		if (this._permissionsService.isAuthenticated === false) {
			this.setRedirect();
			return false;
		}
		return this._permissionsService.isAuthenticated;
	}
	setRedirect() {
		this._router.navigateByUrl(TaRoutes.getLogin());
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: AuthGuard,
			deps: [],
			target: i0.ɵɵFactoryTarget.Injectable
		});
	}
	static {
		this.ɵprov = i0.ɵɵngDeclareInjectable({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: AuthGuard,
			providedIn: "root"
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: AuthGuard,
	decorators: [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}]
});
var FeatureGuard = class FeatureGuard {
	constructor() {
		this._permissionsService = inject(TaPermissionsService);
		this._router = inject(Router);
	}
	canActivate(route) {
		const level = route.data["level"];
		const feature = route.data["feature"];
		if (this._permissionsService.received === true) return this._isValidPermission(feature, level);
		return this._permissionsService.updated$.pipe(map(() => {
			return this._isValidPermission(feature, level);
		}));
	}
	setRedirect() {
		this._router.navigateByUrl(TaRoutes.getHome());
	}
	_isValidPermission(feature, level) {
		if (this._permissionsService.canDirectAccess(feature, level)) return true;
		this.setRedirect();
		return false;
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: FeatureGuard,
			deps: [],
			target: i0.ɵɵFactoryTarget.Injectable
		});
	}
	static {
		this.ɵprov = i0.ɵɵngDeclareInjectable({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: FeatureGuard,
			providedIn: "root"
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: FeatureGuard,
	decorators: [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}]
});
var RoleGuard = class RoleGuard {
	constructor() {
		this._permissionsService = inject(TaPermissionsService);
		this._router = inject(Router);
	}
	canActivate(route) {
		const role = route.data["role"];
		if (this._permissionsService.received === true) return this._isValidPermission(role);
		return this._permissionsService.updated$.pipe(map(() => {
			return this._isValidPermission(role);
		}));
	}
	setRedirect() {
		this._router.navigateByUrl(TaRoutes.getHome());
	}
	_isValidPermission(role) {
		if (this._permissionsService.hasRole(role)) return true;
		this.setRedirect();
		return false;
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: RoleGuard,
			deps: [],
			target: i0.ɵɵFactoryTarget.Injectable
		});
	}
	static {
		this.ɵprov = i0.ɵɵngDeclareInjectable({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: RoleGuard,
			providedIn: "root"
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: RoleGuard,
	decorators: [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}]
});
const userProfileBrutProps = [
	"id",
	"firstname",
	"lastname",
	"email",
	"picture",
	"dateOfBirth"
];
const userProfileProps = new GraphSchema(userProfileBrutProps);
function userInfo({ props }) {
	return {
		query: Apollo_gql`
        query UserInfo {
          userInfo {
            ${props}
          }
        }
      `,
		variables: {}
	};
}
const TA_USER_SERVICE = new InjectionToken("TaUserService_injection-token");
const graphEndpoint = {
	clientName: "userService",
	endpoint: ""
};
var TaUserService = class TaUserService extends TaBaseService {
	constructor() {
		super();
		this.userProfile = new HandleSimpleRequest();
		super.registerRoutes({ graphEndpoint });
	}
	fetchUserProfile$(props = "") {
		return this.userProfile.fetch(this._graphService.fetchQuery(userInfo({ props: `
              ${userProfileProps.get("id")}
              ${userProfileProps.get("firstname")}
              ${userProfileProps.get("lastname")}
              ${userProfileProps.get("email")}
              ${userProfileProps.get("picture")}
              ${userProfileProps.get("dateOfBirth")}
              ${props}
            ` }), "userInfo", graphEndpoint.clientName).pipe(filter(isNonNullable)));
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaUserService,
			deps: [],
			target: i0.ɵɵFactoryTarget.Injectable
		});
	}
	static {
		this.ɵprov = i0.ɵɵngDeclareInjectable({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaUserService,
			providedIn: "root"
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: TaUserService,
	decorators: [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}],
	ctorParameters: () => []
});
const TA_AUTH_TOKEN = new InjectionToken("TaAuthService");
var TaAuthService = class TaAuthService extends TaBaseService {
	constructor(apiRoutes) {
		super(apiRoutes);
		this._permissionsService = inject(TaPermissionsService);
		this.isAuthenticated$ = this._permissionsService.canAccess$("", "authenticated");
		this.user$ = new BehaviorSubject(null);
		this.isLoading$ = new Subject();
		this.isLoading$.next(true);
		this._registerSubscription(this.user$.pipe(filter((user) => !!user), switchMap(() => this.fetchUserProfile$())).subscribe());
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaAuthService,
			deps: "invalid",
			target: i0.ɵɵFactoryTarget.Injectable
		});
	}
	static {
		this.ɵprov = i0.ɵɵngDeclareInjectable({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaAuthService,
			providedIn: "root"
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: TaAuthService,
	decorators: [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}],
	ctorParameters: () => [{ type: void 0 }]
});
var LoginCardComponent = class LoginCardComponent {
	constructor() {
		this._authService = inject(TA_AUTH_TOKEN);
	}
	login() {
		this._authService.login();
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: LoginCardComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "14.0.0",
			version: "22.2.6",
			type: LoginCardComponent,
			isStandalone: true,
			selector: "ta-login-card",
			ngImport: i0,
			template: "<ta-card (click)=\"this.login()\">\n  <ta-card-content>\n    <ta-button (action)=\"this.login()\">{{\n      \"user.login\" | translate\n    }}</ta-button>\n  </ta-card-content>\n</ta-card>\n",
			styles: [""],
			dependencies: [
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
	type: LoginCardComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-login-card",
			imports: [
				CardComponent,
				CardContentComponent,
				ButtonComponent,
				TranslatePipe
			],
			template: "<ta-card (click)=\"this.login()\">\n  <ta-card-content>\n    <ta-button (action)=\"this.login()\">{{\n      \"user.login\" | translate\n    }}</ta-button>\n  </ta-card-content>\n</ta-card>\n"
		}]
	}],
	ctorParameters: () => []
});
var LoginRedirectComponent = class LoginRedirectComponent {
	constructor() {
		this._authService = inject(TA_AUTH_TOKEN);
		this._authService.login();
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: LoginRedirectComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "14.0.0",
			version: "22.2.6",
			type: LoginRedirectComponent,
			isStandalone: true,
			selector: "ta-login-redirect",
			ngImport: i0,
			template: "",
			isInline: true
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: LoginRedirectComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-login-redirect",
			template: "",
			standalone: true
		}]
	}],
	ctorParameters: () => []
});
var SignRedirectComponent = class SignRedirectComponent {
	constructor() {
		this._authService = inject(TA_AUTH_TOKEN);
		this._authService.signin();
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: SignRedirectComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "14.0.0",
			version: "22.2.6",
			type: SignRedirectComponent,
			isStandalone: true,
			selector: "ta-signin-redirect",
			ngImport: i0,
			template: "",
			isInline: true
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: SignRedirectComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-signin-redirect",
			template: "",
			standalone: true
		}]
	}],
	ctorParameters: () => []
});
var TaTranslationUser = class TaTranslationUser extends TaLazyTranslationService {
	constructor() {
		super("user");
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaTranslationUser,
			deps: [],
			target: i0.ɵɵFactoryTarget.Injectable
		});
	}
	static {
		this.ɵprov = i0.ɵɵngDeclareInjectable({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaTranslationUser,
			providedIn: "root"
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: TaTranslationUser,
	decorators: [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}],
	ctorParameters: () => []
});
var MyAccountComponent = class MyAccountComponent extends TaBaseComponent {
	constructor() {
		super();
		this.profileMenu = input(null, ...ngDevMode ? [{ debugName: "profileMenu" }] : /* istanbul ignore next */ []);
		this.appVersion = input(null, ...ngDevMode ? [{ debugName: "appVersion" }] : /* istanbul ignore next */ []);
		this.isEditable = input(false, ...ngDevMode ? [{ debugName: "isEditable" }] : /* istanbul ignore next */ []);
		this.navigateEvent = output();
		this.navigateEditEvent = output();
		this._userService = inject(TA_USER_SERVICE);
		this._authService = inject(TA_AUTH_TOKEN);
		this.disconnectionMenu = signal(null, ...ngDevMode ? [{ debugName: "disconnectionMenu" }] : /* istanbul ignore next */ []);
		this.userLogo$ = signal(this._userService.userProfile.get$().pipe(map$1((up) => {
			if (!up) return null;
			return {
				user: {
					picture: up.picture,
					lastname: up.lastname ?? "",
					firstname: up.firstname ?? ""
				},
				size: "lg"
			};
		})), ...ngDevMode ? [{ debugName: "userLogo$" }] : /* istanbul ignore next */ []);
		this.profile$ = computed(() => {
			return this._userService.userProfile.get$().pipe(map$1((data) => {
				return {
					title: { second: data?.firstname || data?.lastname },
					email: data?.email || ""
				};
			}));
		}, ...ngDevMode ? [{ debugName: "profile$" }] : /* istanbul ignore next */ []);
		TaTranslationUser.getInstance();
	}
	ngOnInit() {
		this.disconnectionMenu.set(this.getDisconnectionMenu());
	}
	navigateToProfile() {
		this.navigateEvent.emit();
	}
	disconnect() {
		this._authService.logout().then(() => location.reload());
	}
	getDisconnectionMenu() {
		const menu = [new MenuIcon({
			key: "logout",
			label: "user.logout",
			order: 4,
			style: "dark",
			icon: "logout",
			iconsColor: "icon-color-icon-tertiary",
			callback: () => this.disconnect()
		})];
		return new Menu({
			elements: menu.sort((a, b) => a.order - b.order),
			direction: "vertical"
		});
	}
	navigateToEditProfile() {
		this.navigateEditEvent.emit();
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: MyAccountComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: MyAccountComponent,
			isStandalone: true,
			selector: "ta-my-account",
			inputs: {
				profileMenu: {
					classPropertyName: "profileMenu",
					publicName: "profileMenu",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				appVersion: {
					classPropertyName: "appVersion",
					publicName: "appVersion",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				isEditable: {
					classPropertyName: "isEditable",
					publicName: "isEditable",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			outputs: {
				navigateEvent: "navigateEvent",
				navigateEditEvent: "navigateEditEvent"
			},
			usesInheritance: true,
			ngImport: i0,
			template: "@let profile = this.profile$() | async;\n<div class=\"mx-space-sm\" appStopPropagation>\n  <ta-loader [isLoading]=\"this.requestState.isLoading()\">\n    <ta-error [message]=\"this.requestState.getErrorMessage()\" [code]=\"this.requestState.getErrorStatus()\">\n      <ta-empty [isEmpty]=\"!profile\">\n        <div class=\"p-space-sm bdp-b color-border-primary\">\n          <ta-inline-profile-data\n            [profile]=\"profile ?? {}\"\n            [userLogo]=\"this.userLogo$() | async\"\n            (click)=\"this.navigateToProfile()\"\n          ></ta-inline-profile-data>\n          @if (this.isEditable()) {\n            <div class=\"my-space-md\">\n              <ta-button (action)=\"this.navigateToEditProfile()\" [style]=\"'secondary'\">\n                <div class=\"align-center button-content\">\n                  <ta-font-icon name=\"modify\" class=\"mr-space-xs modify-icon\"></ta-font-icon>\n                  <div class=\"text\">\n                    {{ 'user.modify' | translate }}\n                  </div>\n                </div>\n              </ta-button>\n            </div>\n          }\n          <!-- Encart de mise en avant (score, quota, formule…). -->\n          <ng-content select=\"[accountHighlight]\"></ng-content>\n        </div>\n      </ta-empty>\n    </ta-error>\n  </ta-loader>\n  @if (this.profileMenu(); as profileMenu) {\n    <div class=\"bdp-b color-border-primary pt-space-xs\">\n      <ta-menu [menu]=\"profileMenu\" [style]=\"'dark'\" [container]=\"'overflow'\"></ta-menu>\n    </div>\n  }\n  @let disconnectionMenu = this.disconnectionMenu();\n  @if (disconnectionMenu) {\n    <div class=\"bdp-b pt-space-xs\">\n      <ta-menu [menu]=\"disconnectionMenu\" [style]=\"'dark'\" [container]=\"'overflow'\"></ta-menu>\n    </div>\n  }\n  <div class=\"ta-c\">\n    <small>{{ this.appVersion() }}</small>\n  </div>\n</div>\n",
			styles: [".modify-icon{color:var(--ta-brand-700)}.language-panel{min-width:240px}.text{font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-default-weight)}.button-content{justify-content:center}\n"],
			dependencies: [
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
				},
				{
					kind: "component",
					type: LoaderComponent,
					selector: "ta-loader",
					inputs: [
						"isLoading",
						"skeleton",
						"size",
						"text"
					]
				},
				{
					kind: "component",
					type: ErrorComponent,
					selector: "ta-error",
					inputs: [
						"message",
						"code",
						"showRetry",
						"retryLabel"
					],
					outputs: ["retry"]
				},
				{
					kind: "component",
					type: EmptyComponent,
					selector: "ta-empty",
					inputs: [
						"isEmpty",
						"variant",
						"isLight",
						"showMessage",
						"text",
						"subtitle",
						"emptyIcon",
						"iconSize"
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
					type: MenuComponent,
					selector: "ta-menu",
					inputs: ["menu", "container"]
				},
				{
					kind: "component",
					type: InlineProfileDataComponent,
					selector: "ta-inline-profile-data",
					inputs: ["profile", "userLogo"]
				},
				{
					kind: "pipe",
					type: AsyncPipe,
					name: "async"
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
	type: MyAccountComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-my-account",
			imports: [
				AsyncPipe,
				FontIconComponent,
				StopPropagationDirective,
				LoaderComponent,
				ErrorComponent,
				EmptyComponent,
				ButtonComponent,
				MenuComponent,
				TranslatePipe,
				InlineProfileDataComponent,
				StopPropagationDirective
			],
			template: "@let profile = this.profile$() | async;\n<div class=\"mx-space-sm\" appStopPropagation>\n  <ta-loader [isLoading]=\"this.requestState.isLoading()\">\n    <ta-error [message]=\"this.requestState.getErrorMessage()\" [code]=\"this.requestState.getErrorStatus()\">\n      <ta-empty [isEmpty]=\"!profile\">\n        <div class=\"p-space-sm bdp-b color-border-primary\">\n          <ta-inline-profile-data\n            [profile]=\"profile ?? {}\"\n            [userLogo]=\"this.userLogo$() | async\"\n            (click)=\"this.navigateToProfile()\"\n          ></ta-inline-profile-data>\n          @if (this.isEditable()) {\n            <div class=\"my-space-md\">\n              <ta-button (action)=\"this.navigateToEditProfile()\" [style]=\"'secondary'\">\n                <div class=\"align-center button-content\">\n                  <ta-font-icon name=\"modify\" class=\"mr-space-xs modify-icon\"></ta-font-icon>\n                  <div class=\"text\">\n                    {{ 'user.modify' | translate }}\n                  </div>\n                </div>\n              </ta-button>\n            </div>\n          }\n          <!-- Encart de mise en avant (score, quota, formule…). -->\n          <ng-content select=\"[accountHighlight]\"></ng-content>\n        </div>\n      </ta-empty>\n    </ta-error>\n  </ta-loader>\n  @if (this.profileMenu(); as profileMenu) {\n    <div class=\"bdp-b color-border-primary pt-space-xs\">\n      <ta-menu [menu]=\"profileMenu\" [style]=\"'dark'\" [container]=\"'overflow'\"></ta-menu>\n    </div>\n  }\n  @let disconnectionMenu = this.disconnectionMenu();\n  @if (disconnectionMenu) {\n    <div class=\"bdp-b pt-space-xs\">\n      <ta-menu [menu]=\"disconnectionMenu\" [style]=\"'dark'\" [container]=\"'overflow'\"></ta-menu>\n    </div>\n  }\n  <div class=\"ta-c\">\n    <small>{{ this.appVersion() }}</small>\n  </div>\n</div>\n",
			styles: [".modify-icon{color:var(--ta-brand-700)}.language-panel{min-width:240px}.text{font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-default-weight)}.button-content{justify-content:center}\n"]
		}]
	}],
	ctorParameters: () => [],
	propDecorators: {
		profileMenu: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "profileMenu",
				required: false
			}]
		}],
		appVersion: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "appVersion",
				required: false
			}]
		}],
		isEditable: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "isEditable",
				required: false
			}]
		}],
		navigateEvent: [{
			type: i0.Output,
			args: ["navigateEvent"]
		}],
		navigateEditEvent: [{
			type: i0.Output,
			args: ["navigateEditEvent"]
		}]
	}
});
var GuardComponent = class GuardComponent extends TaAbstractComponent {
	get noAccessIcon() {
		return TaIconType.NoAccess;
	}
	constructor() {
		super();
		this.level = input(...ngDevMode ? [void 0, { debugName: "level" }] : /* istanbul ignore next */ []);
		this.feature = input(...ngDevMode ? [void 0, { debugName: "feature" }] : /* istanbul ignore next */ []);
		this.role = input(...ngDevMode ? [void 0, { debugName: "role" }] : /* istanbul ignore next */ []);
		this.canDisplayErrorMessage = input(true, ...ngDevMode ? [{ debugName: "canDisplayErrorMessage" }] : /* istanbul ignore next */ []);
		this.preview = input(false, ...ngDevMode ? [{ debugName: "preview" }] : /* istanbul ignore next */ []);
		this._permissionsService = inject(TaPermissionsService);
		TaTranslationUser.getInstance();
	}
	isGuardValid$() {
		if (this.role()) return this._permissionsService.hasRole$(this.role());
		return this._permissionsService.canAccess$(this.feature() ?? "", this.level() ?? "authorize");
	}
	goToLogin() {
		this._router.navigateByUrl(TaRoutes.getUrl([TaMainRoute.USERLOGIN]));
	}
	goToRegister() {
		this._router.navigateByUrl(TaRoutes.getUrl([TaMainRoute.SINGIN]));
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: GuardComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: GuardComponent,
			isStandalone: true,
			selector: "ta-guard",
			inputs: {
				level: {
					classPropertyName: "level",
					publicName: "level",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				feature: {
					classPropertyName: "feature",
					publicName: "feature",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				role: {
					classPropertyName: "role",
					publicName: "role",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				canDisplayErrorMessage: {
					classPropertyName: "canDisplayErrorMessage",
					publicName: "canDisplayErrorMessage",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				preview: {
					classPropertyName: "preview",
					publicName: "preview",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			usesInheritance: true,
			ngImport: i0,
			template: "@let isValid = this.isGuardValid$() | async;\n\n<div class=\"guard\">\n  @if (isValid || this.preview()) {\n  <div class=\"guard-content\" [class.guard-content--preview]=\"!isValid && this.preview()\">\n    <div class=\"guard-projected\">\n      <ng-content></ng-content>\n    </div>\n\n    @if (!isValid && this.preview()) {\n    <div class=\"guard-overlay\">\n      <div class=\"guard-overlay-cta\">\n        <p class=\"guard-overlay-title\">{{ \"user.guard.preview.title\" | translate }}</p>\n        <p class=\"guard-overlay-subtitle\">{{ \"user.guard.preview.subtitle\" | translate }}</p>\n        <div class=\"flex-row g-space-sm\">\n          <ta-button [type]=\"'secondary'\" (action)=\"this.goToRegister()\">\n            {{ \"user.register\" | translate }}\n          </ta-button>\n          <ta-button (action)=\"this.goToLogin()\">\n            {{ \"user.login\" | translate }}\n          </ta-button>\n        </div>\n      </div>\n    </div>\n    }\n  </div>\n  } @if (!isValid && !this.preview() && this.canDisplayErrorMessage()) {\n  <div class=\"guard-no-valid ta-c\">\n    <ta-font-icon name=\"close-tool\" size=\"md\"></ta-font-icon>\n    {{ \"user.guard.content\" | translate }}\n\n    @if (this.level() === 'authenticated') {\n    <ta-button (action)=\"this.goToLogin()\">{{ \"user.login\" | translate }}</ta-button>\n    }\n  </div>\n  }\n</div>\n",
			styles: [":host{display:block}.guard-content--preview{position:relative;overflow:hidden;min-height:200px}.guard-content--preview .guard-projected{opacity:.25;pointer-events:none;-webkit-user-select:none;user-select:none}.guard-overlay{position:absolute;inset:0;background:linear-gradient(to bottom,transparent 0%,var(--ta-surface-secondary) 80%);display:flex;flex-direction:column;align-items:center;justify-content:flex-start;padding:var(--ta-space-xl)}.guard-overlay-cta{display:flex;flex-direction:column;align-items:center;gap:var(--ta-space-md);text-align:center;max-width:440px}.guard-overlay-title{font-size:var(--ta-font-h3-default-size);font-weight:var(--ta-font-h3-default-weight);color:var(--ta-text-primary);margin:0}.guard-overlay-subtitle{font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-default-weight);color:var(--ta-text-secondary);margin:0}.guard-no-valid{display:flex;flex-direction:column;align-items:center;gap:var(--ta-space-md);padding:var(--ta-space-xl);color:var(--ta-text-secondary)}\n"],
			dependencies: [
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
					type: AsyncPipe,
					name: "async"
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
	type: GuardComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-guard",
			imports: [
				AsyncPipe,
				FontIconComponent,
				ButtonComponent,
				TranslatePipe
			],
			template: "@let isValid = this.isGuardValid$() | async;\n\n<div class=\"guard\">\n  @if (isValid || this.preview()) {\n  <div class=\"guard-content\" [class.guard-content--preview]=\"!isValid && this.preview()\">\n    <div class=\"guard-projected\">\n      <ng-content></ng-content>\n    </div>\n\n    @if (!isValid && this.preview()) {\n    <div class=\"guard-overlay\">\n      <div class=\"guard-overlay-cta\">\n        <p class=\"guard-overlay-title\">{{ \"user.guard.preview.title\" | translate }}</p>\n        <p class=\"guard-overlay-subtitle\">{{ \"user.guard.preview.subtitle\" | translate }}</p>\n        <div class=\"flex-row g-space-sm\">\n          <ta-button [type]=\"'secondary'\" (action)=\"this.goToRegister()\">\n            {{ \"user.register\" | translate }}\n          </ta-button>\n          <ta-button (action)=\"this.goToLogin()\">\n            {{ \"user.login\" | translate }}\n          </ta-button>\n        </div>\n      </div>\n    </div>\n    }\n  </div>\n  } @if (!isValid && !this.preview() && this.canDisplayErrorMessage()) {\n  <div class=\"guard-no-valid ta-c\">\n    <ta-font-icon name=\"close-tool\" size=\"md\"></ta-font-icon>\n    {{ \"user.guard.content\" | translate }}\n\n    @if (this.level() === 'authenticated') {\n    <ta-button (action)=\"this.goToLogin()\">{{ \"user.login\" | translate }}</ta-button>\n    }\n  </div>\n  }\n</div>\n",
			styles: [":host{display:block}.guard-content--preview{position:relative;overflow:hidden;min-height:200px}.guard-content--preview .guard-projected{opacity:.25;pointer-events:none;-webkit-user-select:none;user-select:none}.guard-overlay{position:absolute;inset:0;background:linear-gradient(to bottom,transparent 0%,var(--ta-surface-secondary) 80%);display:flex;flex-direction:column;align-items:center;justify-content:flex-start;padding:var(--ta-space-xl)}.guard-overlay-cta{display:flex;flex-direction:column;align-items:center;gap:var(--ta-space-md);text-align:center;max-width:440px}.guard-overlay-title{font-size:var(--ta-font-h3-default-size);font-weight:var(--ta-font-h3-default-weight);color:var(--ta-text-primary);margin:0}.guard-overlay-subtitle{font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-default-weight);color:var(--ta-text-secondary);margin:0}.guard-no-valid{display:flex;flex-direction:column;align-items:center;gap:var(--ta-space-md);padding:var(--ta-space-xl);color:var(--ta-text-secondary)}\n"]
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
		feature: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "feature",
				required: false
			}]
		}],
		role: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "role",
				required: false
			}]
		}],
		canDisplayErrorMessage: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "canDisplayErrorMessage",
				required: false
			}]
		}],
		preview: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "preview",
				required: false
			}]
		}]
	}
});
const TA_LANGUAGES = new InjectionToken("TaLanguages", { factory: () => [{
	id: "fr",
	name: "Français"
}, {
	id: "en",
	name: "English"
}] });
var SwitchLanguageComponent = class SwitchLanguageComponent {
	constructor() {
		this.mode = input("inline", ...ngDevMode ? [{ debugName: "mode" }] : /* istanbul ignore next */ []);
		this._translateService = inject(TaTranslationService);
		this.languages = inject(TA_LANGUAGES);
		this.activeLanguage = signal(this._translateService.getLanguage(), ...ngDevMode ? [{ debugName: "activeLanguage" }] : /* istanbul ignore next */ []);
		this.dropdownOpen = signal(false, ...ngDevMode ? [{ debugName: "dropdownOpen" }] : /* istanbul ignore next */ []);
		this.panelConfig = { matchTriggerWidth: false };
	}
	toggleDropdown() {
		this.dropdownOpen.update((open) => !open);
	}
	changeLanguage(language) {
		if (this.activeLanguage() !== language) {
			this.activeLanguage.set(language);
			this.dropdownOpen.set(false);
			this._translateService.use(language);
		}
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: SwitchLanguageComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: SwitchLanguageComponent,
			isStandalone: true,
			selector: "ta-switch-language",
			inputs: { mode: {
				classPropertyName: "mode",
				publicName: "mode",
				isSignal: true,
				isRequired: false,
				transformFunction: null
			} },
			ngImport: i0,
			template: "@if (this.mode() === 'compact') {\n  <div class=\"language-compact\">\n    @for (language of this.languages; track language.id) {\n      <button\n        class=\"language-compact-item\"\n        [ngClass]=\"{ active: language.id === this.activeLanguage() }\"\n        (click)=\"this.changeLanguage(language.id)\"\n      >\n        {{ language.id.toUpperCase() }}\n      </button>\n    }\n  </div>\n}\n@if (this.mode() === 'inline') {\n  <div class=\"language-inline\">\n    @for (language of this.languages; track language.id) {\n      <button\n        class=\"language-chip\"\n        [ngClass]=\"{ active: language.id === this.activeLanguage() }\"\n        (click)=\"this.changeLanguage(language.id)\"\n      >\n        <ta-flag-icon [code]=\"language.id\" size=\"sm\"></ta-flag-icon>\n        <span class=\"language-code\">{{ language.id.toUpperCase() }}</span>\n      </button>\n    }\n  </div>\n}\n@if (this.mode() === 'dropdown') {\n  <div class=\"language-dropdown\">\n    <button class=\"dropdown-trigger\" (click)=\"this.toggleDropdown()\">\n      <ta-flag-icon [code]=\"this.activeLanguage()\" size=\"xs\"></ta-flag-icon>\n      <span class=\"trigger-code\">{{ this.activeLanguage().toUpperCase() }}</span>\n      <ta-font-icon\n        name=\"arrow-big-bottom\"\n        [ngClass]=\"{ 'chevron-open': this.dropdownOpen() }\"\n        class=\"chevron\"\n      ></ta-font-icon>\n    </button>\n\n    @if (this.dropdownOpen()) {\n      <div class=\"dropdown-panel\">\n        <ta-list-container>\n          @for (language of this.languages; track language.id) {\n            <ta-list-element [withSeparator]=\"false\" (click)=\"this.changeLanguage(language.id)\">\n              <ta-list-title class=\"d-flex p-space-xs g-space-sm align-center\">\n                <ta-flag-icon [code]=\"language.id\" size=\"xs\"></ta-flag-icon>\n                {{ language.name | translate }}\n              </ta-list-title>\n              @if (language.id === this.activeLanguage()) {\n                <ta-list-tag>\n                  <ta-font-icon name=\"check-line\" class=\"color-semantic-token-success\"></ta-font-icon>\n                </ta-list-tag>\n              }\n            </ta-list-element>\n          }\n        </ta-list-container>\n      </div>\n    }\n  </div>\n}\n@if (this.mode() === 'modal') {\n  <ta-overlay-panel [panelConfig]=\"this.panelConfig\">\n    <ng-template #panelTrigger>\n      <button class=\"dropdown-trigger\">\n        <ta-flag-icon [code]=\"this.activeLanguage()\" size=\"xs\"></ta-flag-icon>\n        <span class=\"trigger-code\">{{ this.activeLanguage().toUpperCase() }}</span>\n        <ta-font-icon name=\"arrow-big-bottom\" class=\"chevron\"></ta-font-icon>\n      </button>\n    </ng-template>\n\n    <ng-template #panelContent>\n      <ta-list-container>\n        @for (language of this.languages; track language.id) {\n          <ta-list-element [withSeparator]=\"false\" (click)=\"this.changeLanguage(language.id)\">\n            <ta-list-title class=\"d-flex p-space-xs g-space-sm align-center\">\n              <ta-flag-icon [code]=\"language.id\" size=\"xs\"></ta-flag-icon>\n              {{ language.name | translate }}\n            </ta-list-title>\n            @if (language.id === this.activeLanguage()) {\n              <ta-list-tag>\n                <ta-font-icon name=\"check-line\" class=\"color-semantic-token-success\"></ta-font-icon>\n              </ta-list-tag>\n            }\n          </ta-list-element>\n        }\n      </ta-list-container>\n    </ng-template>\n  </ta-overlay-panel>\n}\n",
			styles: [".language-compact{flex-direction:row;display:flex;align-items:center;gap:var(--ta-space-md)}.language-compact-item{padding:0;border:none;background:none;cursor:pointer;font-family:var(--ta-font-display-family);font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-bold-weight);line-height:1;color:inherit;opacity:.65;transition:opacity var(--ta-transition-fast)}.language-compact-item:hover,.language-compact-item.active{opacity:1}.language-inline{flex-direction:row;display:flex;align-items:center;gap:var(--ta-space-sm)}.language-chip{flex-direction:column;display:flex;align-items:center;gap:var(--ta-space-xs);padding:var(--ta-space-sm);border-radius:var(--ta-radius-rounded);border:2px solid transparent;background:var(--ta-surface-secondary);cursor:pointer;transition:all .2s ease;min-width:56px}.language-chip:hover{background:var(--ta-surface-hover);border-color:var(--ta-border-secondary)}.language-chip.active{background:var(--ta-surface-primary);border-color:var(--ta-brand-500)}.language-chip .language-code{font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight);color:var(--ta-text-secondary);font-weight:var(--ta-font-weight-bold);text-transform:uppercase}.language-chip.active .language-code{color:var(--ta-text-brand)}.language-chip ta-local-icon{width:28px;height:20px;border-radius:2px;overflow:hidden;opacity:.7;transition:opacity .2s ease}.language-chip:hover ta-local-icon,.language-chip.active ta-local-icon{opacity:1}.language-dropdown{position:relative}.dropdown-trigger{flex-direction:row;display:flex;align-items:center;gap:var(--ta-space-sm);padding:var(--ta-space-xs) var(--ta-space-sm);border-radius:var(--ta-radius-rounded);border:1px solid var(--ta-border-secondary);background:var(--ta-surface-primary);cursor:pointer;transition:all .2s ease}.dropdown-trigger:hover{border-color:var(--ta-brand-500);background:var(--ta-surface-hover)}.dropdown-trigger ta-local-icon{width:24px;height:18px;border-radius:2px;overflow:hidden}.dropdown-trigger .trigger-code{font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight);font-weight:var(--ta-font-weight-bold);color:var(--ta-text-primary)}.dropdown-trigger .chevron{transition:transform .2s ease;color:var(--ta-icon-primary)}.dropdown-trigger .chevron-open{transform:rotate(180deg)}.dropdown-panel{position:absolute;top:calc(100% + var(--ta-space-xs));left:0;min-width:200px;background:var(--ta-surface-primary);border:1px solid var(--ta-border-secondary);border-radius:var(--ta-radius-rounded);box-shadow:0 4px 12px #0000001a;z-index:100;overflow:hidden}.dropdown-panel ta-local-icon{width:24px;height:18px;border-radius:2px;overflow:hidden}\n"],
			dependencies: [
				{
					kind: "component",
					type: FlagIconComponent,
					selector: "ta-flag-icon",
					inputs: ["code", "size"]
				},
				{
					kind: "component",
					type: FontIconComponent,
					selector: "ta-font-icon",
					inputs: ["name", "type"]
				},
				{
					kind: "component",
					type: ListContainerComponent,
					selector: "ta-list-container"
				},
				{
					kind: "component",
					type: ListElementComponent,
					selector: "ta-list-element",
					inputs: [
						"withSeparator",
						"highlight",
						"flexColumn"
					],
					outputs: ["action"]
				},
				{
					kind: "component",
					type: ListTagComponent,
					selector: "ta-list-tag"
				},
				{
					kind: "component",
					type: ListTitleComponent,
					selector: "ta-list-title"
				},
				{
					kind: "directive",
					type: NgClass,
					selector: "[ngClass]",
					inputs: ["class", "ngClass"]
				},
				{
					kind: "component",
					type: TaOverlayPanelComponent,
					selector: "ta-overlay-panel",
					inputs: ["panelConfig", "position"],
					outputs: ["closed"]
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
	type: SwitchLanguageComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-switch-language",
			imports: [
				FlagIconComponent,
				FontIconComponent,
				ListContainerComponent,
				ListElementComponent,
				ListTagComponent,
				ListTitleComponent,
				NgClass,
				TaOverlayPanelComponent,
				TranslatePipe
			],
			template: "@if (this.mode() === 'compact') {\n  <div class=\"language-compact\">\n    @for (language of this.languages; track language.id) {\n      <button\n        class=\"language-compact-item\"\n        [ngClass]=\"{ active: language.id === this.activeLanguage() }\"\n        (click)=\"this.changeLanguage(language.id)\"\n      >\n        {{ language.id.toUpperCase() }}\n      </button>\n    }\n  </div>\n}\n@if (this.mode() === 'inline') {\n  <div class=\"language-inline\">\n    @for (language of this.languages; track language.id) {\n      <button\n        class=\"language-chip\"\n        [ngClass]=\"{ active: language.id === this.activeLanguage() }\"\n        (click)=\"this.changeLanguage(language.id)\"\n      >\n        <ta-flag-icon [code]=\"language.id\" size=\"sm\"></ta-flag-icon>\n        <span class=\"language-code\">{{ language.id.toUpperCase() }}</span>\n      </button>\n    }\n  </div>\n}\n@if (this.mode() === 'dropdown') {\n  <div class=\"language-dropdown\">\n    <button class=\"dropdown-trigger\" (click)=\"this.toggleDropdown()\">\n      <ta-flag-icon [code]=\"this.activeLanguage()\" size=\"xs\"></ta-flag-icon>\n      <span class=\"trigger-code\">{{ this.activeLanguage().toUpperCase() }}</span>\n      <ta-font-icon\n        name=\"arrow-big-bottom\"\n        [ngClass]=\"{ 'chevron-open': this.dropdownOpen() }\"\n        class=\"chevron\"\n      ></ta-font-icon>\n    </button>\n\n    @if (this.dropdownOpen()) {\n      <div class=\"dropdown-panel\">\n        <ta-list-container>\n          @for (language of this.languages; track language.id) {\n            <ta-list-element [withSeparator]=\"false\" (click)=\"this.changeLanguage(language.id)\">\n              <ta-list-title class=\"d-flex p-space-xs g-space-sm align-center\">\n                <ta-flag-icon [code]=\"language.id\" size=\"xs\"></ta-flag-icon>\n                {{ language.name | translate }}\n              </ta-list-title>\n              @if (language.id === this.activeLanguage()) {\n                <ta-list-tag>\n                  <ta-font-icon name=\"check-line\" class=\"color-semantic-token-success\"></ta-font-icon>\n                </ta-list-tag>\n              }\n            </ta-list-element>\n          }\n        </ta-list-container>\n      </div>\n    }\n  </div>\n}\n@if (this.mode() === 'modal') {\n  <ta-overlay-panel [panelConfig]=\"this.panelConfig\">\n    <ng-template #panelTrigger>\n      <button class=\"dropdown-trigger\">\n        <ta-flag-icon [code]=\"this.activeLanguage()\" size=\"xs\"></ta-flag-icon>\n        <span class=\"trigger-code\">{{ this.activeLanguage().toUpperCase() }}</span>\n        <ta-font-icon name=\"arrow-big-bottom\" class=\"chevron\"></ta-font-icon>\n      </button>\n    </ng-template>\n\n    <ng-template #panelContent>\n      <ta-list-container>\n        @for (language of this.languages; track language.id) {\n          <ta-list-element [withSeparator]=\"false\" (click)=\"this.changeLanguage(language.id)\">\n            <ta-list-title class=\"d-flex p-space-xs g-space-sm align-center\">\n              <ta-flag-icon [code]=\"language.id\" size=\"xs\"></ta-flag-icon>\n              {{ language.name | translate }}\n            </ta-list-title>\n            @if (language.id === this.activeLanguage()) {\n              <ta-list-tag>\n                <ta-font-icon name=\"check-line\" class=\"color-semantic-token-success\"></ta-font-icon>\n              </ta-list-tag>\n            }\n          </ta-list-element>\n        }\n      </ta-list-container>\n    </ng-template>\n  </ta-overlay-panel>\n}\n",
			styles: [".language-compact{flex-direction:row;display:flex;align-items:center;gap:var(--ta-space-md)}.language-compact-item{padding:0;border:none;background:none;cursor:pointer;font-family:var(--ta-font-display-family);font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-bold-weight);line-height:1;color:inherit;opacity:.65;transition:opacity var(--ta-transition-fast)}.language-compact-item:hover,.language-compact-item.active{opacity:1}.language-inline{flex-direction:row;display:flex;align-items:center;gap:var(--ta-space-sm)}.language-chip{flex-direction:column;display:flex;align-items:center;gap:var(--ta-space-xs);padding:var(--ta-space-sm);border-radius:var(--ta-radius-rounded);border:2px solid transparent;background:var(--ta-surface-secondary);cursor:pointer;transition:all .2s ease;min-width:56px}.language-chip:hover{background:var(--ta-surface-hover);border-color:var(--ta-border-secondary)}.language-chip.active{background:var(--ta-surface-primary);border-color:var(--ta-brand-500)}.language-chip .language-code{font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight);color:var(--ta-text-secondary);font-weight:var(--ta-font-weight-bold);text-transform:uppercase}.language-chip.active .language-code{color:var(--ta-text-brand)}.language-chip ta-local-icon{width:28px;height:20px;border-radius:2px;overflow:hidden;opacity:.7;transition:opacity .2s ease}.language-chip:hover ta-local-icon,.language-chip.active ta-local-icon{opacity:1}.language-dropdown{position:relative}.dropdown-trigger{flex-direction:row;display:flex;align-items:center;gap:var(--ta-space-sm);padding:var(--ta-space-xs) var(--ta-space-sm);border-radius:var(--ta-radius-rounded);border:1px solid var(--ta-border-secondary);background:var(--ta-surface-primary);cursor:pointer;transition:all .2s ease}.dropdown-trigger:hover{border-color:var(--ta-brand-500);background:var(--ta-surface-hover)}.dropdown-trigger ta-local-icon{width:24px;height:18px;border-radius:2px;overflow:hidden}.dropdown-trigger .trigger-code{font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight);font-weight:var(--ta-font-weight-bold);color:var(--ta-text-primary)}.dropdown-trigger .chevron{transition:transform .2s ease;color:var(--ta-icon-primary)}.dropdown-trigger .chevron-open{transform:rotate(180deg)}.dropdown-panel{position:absolute;top:calc(100% + var(--ta-space-xs));left:0;min-width:200px;background:var(--ta-surface-primary);border:1px solid var(--ta-border-secondary);border-radius:var(--ta-radius-rounded);box-shadow:0 4px 12px #0000001a;z-index:100;overflow:hidden}.dropdown-panel ta-local-icon{width:24px;height:18px;border-radius:2px;overflow:hidden}\n"]
		}]
	}],
	propDecorators: { mode: [{
		type: i0.Input,
		args: [{
			isSignal: true,
			alias: "mode",
			required: false
		}]
	}] }
});
var SwitchLanguageCtaComponent = class SwitchLanguageCtaComponent {
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: SwitchLanguageCtaComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "14.0.0",
			version: "22.2.6",
			type: SwitchLanguageCtaComponent,
			isStandalone: true,
			selector: "ta-switch-language-cta",
			ngImport: i0,
			template: `<ta-switch-language mode="modal"></ta-switch-language>`,
			isInline: true,
			dependencies: [{
				kind: "component",
				type: SwitchLanguageComponent,
				selector: "ta-switch-language",
				inputs: ["mode"]
			}]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: SwitchLanguageCtaComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-switch-language-cta",
			template: `<ta-switch-language mode="modal"></ta-switch-language>`,
			imports: [SwitchLanguageComponent]
		}]
	}]
});
const provideUser = (data) => [{
	provide: TA_USER_SERVICE,
	useClass: data.service
}];
function provideAnalyticsIdentity(config = {}) {
	return makeEnvironmentProviders([provideEnvironmentInitializer(() => {
		const analytics = inject(TaAnalyticsService);
		if (!analytics.available()) return;
		inject(TA_USER_SERVICE).userProfile.get$().pipe(filter(isNonNullable), distinctUntilChanged((previous, current) => previous.id === current.id), takeUntilDestroyed(inject(DestroyRef))).subscribe((profile) => {
			const user = profile;
			analytics.excludeInternalAccount(user.email).then((internal) => {
				if (internal) return;
				const contact = config.contact === false ? {} : {
					email: user.email ?? null,
					name: [user.firstname, user.lastname].filter(Boolean).join(" ") || null
				};
				analytics.identify(config.distinctId?.(user) ?? `user:${user.id}`, {
					...contact,
					...config.properties?.(user)
				});
			});
		});
	}), {
		provide: TA_BEFORE_LOGOUT,
		multi: true,
		useFactory: () => {
			const analytics = inject(TaAnalyticsService);
			return () => analytics.reset();
		}
	}]);
}
var TaAuth0Service = class TaAuth0Service extends TaAuthService {
	get userProfile$() {
		return this._userService.userProfile.get$();
	}
	constructor() {
		super();
		this._auth = inject(AuthService);
		this._userService = inject(TA_USER_SERVICE);
		this._translation = inject(TaTranslationService);
		this._http = inject(HttpClient);
		this._authClientConfig = inject(AuthClientConfig);
		this._beforeLogout = inject(TA_BEFORE_LOGOUT, { optional: true }) ?? [];
		this._registerSubscription(this._auth.user$.pipe(filter(isNonNullable), distinct((user) => user?.sub), tap((user) => this.user$.next(user || null)), tap((user) => {
			Logger.LogInfo("user info", user);
			if (user) this._permissionsService.set(null, true);
		})).subscribe());
		this._registerSubscription(this._auth.error$.pipe(tap((errors) => {
			this.isLoading$.next(false);
			Logger.LogError("[USERSERVICE] error on authentication", errors);
		})).subscribe());
		this._registerSubscription(this._auth.appState$.pipe(tap((state) => {
			Logger.LogInfo("[USERSERVICE] state", state);
		})).subscribe());
		this._registerSubscription(this._auth.isAuthenticated$.pipe(tap((isAuthenticated) => {
			this._serverService.isAuthenticated = isAuthenticated;
			if (isAuthenticated) this._permissionsService.setSilentAuthenticated(isAuthenticated);
			else {
				this._permissionsService.setAuthenticated(isAuthenticated);
				this.isLoading$.next(false);
			}
		})).subscribe());
	}
	fetchUserProfile$() {
		return this._userService.fetchUserProfile$().pipe(tap(() => this.isLoading$.next(false)));
	}
	changePassword$() {
		const config = this._authClientConfig.get();
		return this._auth.user$.pipe(filter(isNonNullable), take(1), switchMap((user) => this._http.post(`https://${config.domain}/dbconnections/change_password`, {
			client_id: config.clientId,
			connection: "Username-Password-Authentication",
			email: user.email
		}, { responseType: "text" })));
	}
	load() {}
	login() {
		this._auth.loginWithRedirect({ authorizationParams: { ui_locales: this._translation.getLanguage() } });
	}
	signin() {
		this._auth.loginWithRedirect({ authorizationParams: {
			screen_hint: "signup",
			ui_locales: this._translation.getLanguage()
		} });
	}
	logout() {
		return runBeforeLogoutHooks(this._beforeLogout).then(() => new Promise(() => {
			this._auth.logout();
		}));
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaAuth0Service,
			deps: [],
			target: i0.ɵɵFactoryTarget.Injectable
		});
	}
	static {
		this.ɵprov = i0.ɵɵngDeclareInjectable({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaAuth0Service,
			providedIn: "root"
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: TaAuth0Service,
	decorators: [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}],
	ctorParameters: () => []
});
const provideAuth0 = (data) => [
	provideAuth0$1(data.config),
	{
		provide: TA_AUTH_TOKEN,
		useClass: TaAuth0Service
	},
	{
		provide: HTTP_INTERCEPTORS,
		useClass: AuthHttpInterceptor,
		multi: true
	}
];
export { AuthGuard, FeatureGuard, GuardComponent, LoginCardComponent, LoginRedirectComponent, MyAccountComponent, RoleGuard, SignRedirectComponent, SwitchLanguageComponent, SwitchLanguageCtaComponent, TA_AUTH_TOKEN, TA_LANGUAGES, TA_USER_SERVICE, TaAuthService, TaPermissionsService, TaUserService, provideAnalyticsIdentity, provideAuth0, provideUser, userInfo, userProfileBrutProps, userProfileProps };

//# sourceMappingURL=ta-user.mjs.map