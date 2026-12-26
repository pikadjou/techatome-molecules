import * as i0 from "@angular/core";
import { Inject, Injectable, InjectionToken, importProvidersFrom, inject, signal } from "@angular/core";
import { filter, map } from "rxjs/operators";
import { Device } from "@capacitor/device";
import { BehaviorSubject, Subject, filter as filter$1, firstValueFrom, map as map$1 } from "rxjs";
import { Network } from "@capacitor/network";
import { Logger, TaBaseService, createMutation, createQuery } from "@ta/server";
import { Geolocation } from "@capacitor/geolocation";
import { TA_BEFORE_LOGOUT, isNonNullable } from "@ta/utils";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { TaTranslationService } from "@ta/translation";
import { ApolloModule } from "apollo-angular";
var TaDeviceInfoService = class TaDeviceInfoService {
	constructor() {
		this._getInfo$ = new BehaviorSubject(null);
		Device.getInfo().then((deviceInformation) => this._getInfo$.next(deviceInformation));
		this.os$ = this._getInfo$.pipe(filter((deviceInfo) => !!deviceInfo), map((deviceInfo) => deviceInfo?.operatingSystem ?? "unknown"));
		this.deviceClasses$ = this.os$.pipe(map((os) => {
			return [os, this._getMobileClass(os)];
		}));
	}
	isMobileOs$() {
		return this.os$.pipe(map((value) => this.isMobileOs(value)));
	}
	isWeb$() {
		return this.os$.pipe(map((value) => !this.isMobileOs(value)));
	}
	isMobileOs(os) {
		return os === "android" || os === "ios";
	}
	_getMobileClass(os) {
		return this.isMobileOs(os) ? "mobile-device" : "desktop-device";
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaDeviceInfoService,
			deps: [],
			target: i0.ɵɵFactoryTarget.Injectable
		});
	}
	static {
		this.ɵprov = i0.ɵɵngDeclareInjectable({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaDeviceInfoService,
			providedIn: "root"
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: TaDeviceInfoService,
	decorators: [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}],
	ctorParameters: () => []
});
var TaDeviceNetworkService = class TaDeviceNetworkService {
	constructor() {
		this.isConnected$ = new BehaviorSubject(false);
		this._delayToDisplayNewNotification = 1e4;
		this._state = true;
		this._timeoutActive = null;
	}
	async observeNetworkStateChanges() {
		this._state = await this._getCurrentNetworkState();
		Network.addListener("networkStatusChange", async (currentState) => {
			if (this._state === currentState.connected) return;
			this._logNetworkStateChanged(currentState.connected);
			this._state = currentState.connected;
			if (this._timeoutActive) {
				clearTimeout(this._timeoutActive);
				this._timeoutActive = null;
				return;
			}
			this._timeoutActive = setTimeout(async () => {
				this.isConnected$.next(currentState.connected);
				this._logNetworkStateChanged(currentState.connected, true);
				this._timeoutActive = null;
			}, this._delayToDisplayNewNotification);
		});
	}
	async _getCurrentNetworkState() {
		return (await Network.getStatus()).connected;
	}
	_logNetworkStateChanged(isConnected, canDisplayNotification = false) {
		if (isConnected) Logger.LogWarning(`[Network] connection restored ${canDisplayNotification ? "[notification] send" : ""}`);
		else Logger.LogWarning(`[Network] connection lost ${canDisplayNotification ? "[notification] send" : ""}`);
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaDeviceNetworkService,
			deps: [],
			target: i0.ɵɵFactoryTarget.Injectable
		});
	}
	static {
		this.ɵprov = i0.ɵɵngDeclareInjectable({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaDeviceNetworkService,
			providedIn: "root"
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: TaDeviceNetworkService,
	decorators: [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}],
	ctorParameters: () => []
});
var TaDevicePositionService = class TaDevicePositionService {
	get currentPosition() {
		return this._currentPosition$.getValue();
	}
	get canAccessPosition() {
		return this._canAccessPosition$.getValue();
	}
	constructor() {
		this._currentPosition$ = new BehaviorSubject(null);
		this._canAccessPosition$ = new BehaviorSubject(false);
	}
	fetchCanAccessPosition() {
		Geolocation.checkPermissions().then((permissionStatus) => this._canAccessPosition$.next(permissionStatus.location !== "denied"));
	}
	fetchCurrentPosition() {
		Geolocation.getCurrentPosition().then((position) => {
			this._currentPosition$.next(position);
		});
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaDevicePositionService,
			deps: [],
			target: i0.ɵɵFactoryTarget.Injectable
		});
	}
	static {
		this.ɵprov = i0.ɵɵngDeclareInjectable({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaDevicePositionService,
			providedIn: "root"
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: TaDevicePositionService,
	decorators: [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}],
	ctorParameters: () => []
});
const PWA_CONFIG_KEY = "config_pwa";
var TaPwaService = class TaPwaService {
	constructor(_config) {
		this._config = _config;
		this.isPWaCapability$ = new BehaviorSubject(false);
		if (this._config.active) window.addEventListener("beforeinstallprompt", (event) => {
			this._promptEvent = event;
			this.isPWaCapability$.next(true);
		});
	}
	isPWaCapability() {
		return !!this._promptEvent;
	}
	launchInstall() {
		if (this._promptEvent) this._promptEvent.prompt();
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaPwaService,
			deps: [{ token: PWA_CONFIG_KEY }],
			target: i0.ɵɵFactoryTarget.Injectable
		});
	}
	static {
		this.ɵprov = i0.ɵɵngDeclareInjectable({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaPwaService,
			providedIn: "root"
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: TaPwaService,
	decorators: [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}],
	ctorParameters: () => [{
		type: void 0,
		decorators: [{
			type: Inject,
			args: [PWA_CONFIG_KEY]
		}]
	}]
});
const WEB_PUSH_NOT_CONFIGURED = "WEB_PUSH_NOT_CONFIGURED";
const TA_WEB_PUSH_API = new InjectionToken("ta_web_push_api");
const WEB_PUSH_CLIENT_NAME = new InjectionToken("ta_web_push_client_name");
const TA_PUSH_MESSAGE = {
	navigate: "ta-push:navigate",
	received: "ta-push:received"
};
function webPushPublicKey() {
	return createQuery("webPushPublicKey");
}
function registerPushSubscription(input) {
	return createMutation("registerPushSubscription", {
		argument: "input",
		props: "id lastSeenAt",
		type: "RegisterPushSubscriptionInput!",
		value: input
	});
}
function unregisterPushSubscription(endpoint) {
	return createMutation("unregisterPushSubscription", {
		argument: "endpoint",
		props: "",
		type: "String!",
		value: endpoint
	});
}
var TaWebPushGraphApi = class TaWebPushGraphApi extends TaBaseService {
	constructor() {
		super();
		this._clientName = inject(WEB_PUSH_CLIENT_NAME, { optional: true }) ?? "webPushService";
		super.registerRoutes({ graphEndpoint: {
			clientName: this._clientName,
			endpoint: ""
		} });
	}
	fetchPublicKey$() {
		return this._graphService.fetchQueryBuilder(webPushPublicKey(), this._clientName, { fresh: true }).pipe(filter$1(isNonNullable));
	}
	register$(input) {
		return this._graphService.mutateBuilder(registerPushSubscription(input), this._clientName).pipe(filter$1(isNonNullable));
	}
	unregister$(endpoint) {
		return this._graphService.mutateBuilder(unregisterPushSubscription(endpoint), this._clientName).pipe(map$1((result) => result === true));
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaWebPushGraphApi,
			deps: [],
			target: i0.ɵɵFactoryTarget.Injectable
		});
	}
	static {
		this.ɵprov = i0.ɵɵngDeclareInjectable({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaWebPushGraphApi,
			providedIn: "root"
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: TaWebPushGraphApi,
	decorators: [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}],
	ctorParameters: () => []
});
const WEB_PUSH_DB = "ta-web-push";
const WEB_PUSH_STORE = "settings";
const WEB_PUSH_LANGUAGE_KEY = "lang";
function writePushLanguage(lang) {
	if (!lang || typeof indexedDB === "undefined") return Promise.resolve();
	return new Promise((resolve) => {
		try {
			const request = indexedDB.open(WEB_PUSH_DB, 1);
			request.onupgradeneeded = () => {
				if (!request.result.objectStoreNames.contains("settings")) request.result.createObjectStore(WEB_PUSH_STORE);
			};
			request.onerror = () => resolve();
			request.onblocked = () => resolve();
			request.onsuccess = () => {
				try {
					const db = request.result;
					const transaction = db.transaction(WEB_PUSH_STORE, "readwrite");
					transaction.objectStore(WEB_PUSH_STORE).put(lang, WEB_PUSH_LANGUAGE_KEY);
					transaction.oncomplete = () => {
						db.close();
						resolve();
					};
					transaction.onerror = () => {
						db.close();
						resolve();
					};
					transaction.onabort = () => {
						db.close();
						resolve();
					};
				} catch {
					resolve();
				}
			};
		} catch {
			resolve();
		}
	});
}
function isWebPushSupported() {
	return typeof window !== "undefined" && "serviceWorker" in navigator && "PushManager" in window && "Notification" in window;
}
function isStandaloneDisplay() {
	if (typeof window === "undefined") return false;
	return navigator.standalone === true || window.matchMedia?.("(display-mode: standalone)").matches === true;
}
function isIosDevice(userAgent = typeof navigator === "undefined" ? "" : navigator.userAgent) {
	return /iPhone|iPad|iPod/i.test(userAgent);
}
function urlBase64ToUint8Array(base64Url) {
	const base64 = (base64Url + "=".repeat((4 - base64Url.length % 4) % 4)).replace(/-/g, "+").replace(/_/g, "/");
	const raw = atob(base64);
	const output = new Uint8Array(new ArrayBuffer(raw.length));
	for (let i = 0; i < raw.length; i++) output[i] = raw.charCodeAt(i);
	return output;
}
function sameApplicationServerKey(current, vapidPublicKey) {
	if (!current) return true;
	const expected = urlBase64ToUint8Array(vapidPublicKey);
	const actual = new Uint8Array(current);
	return actual.length === expected.length && actual.every((byte, i) => byte === expected[i]);
}
function withTimeout(promise, ms, message) {
	return new Promise((resolve, reject) => {
		const timer = setTimeout(() => reject(new Error(message)), ms);
		promise.then((value) => {
			clearTimeout(timer);
			resolve(value);
		}, (error) => {
			clearTimeout(timer);
			reject(error);
		});
	});
}
const WEB_PUSH_REGISTRATION_TIMEOUT_MS = 1e4;
var TaWebPushService = class TaWebPushService {
	constructor() {
		this._api = inject(TA_WEB_PUSH_API);
		this._translation = inject(TaTranslationService);
		this.isSupported = isWebPushSupported();
		this.isIos = isIosDevice();
		this.isStandalone = isStandaloneDisplay();
		this.permission = signal(this.isSupported ? Notification.permission : "unsupported", ...ngDevMode ? [{ debugName: "permission" }] : /* istanbul ignore next */ []);
		this.isSubscribed = signal(false, ...ngDevMode ? [{ debugName: "isSubscribed" }] : /* istanbul ignore next */ []);
		this.isConfigured = signal(true, ...ngDevMode ? [{ debugName: "isConfigured" }] : /* istanbul ignore next */ []);
		this._messages$ = new Subject();
		this.received$ = this._messages$.pipe(filter$1((message) => message.type === TA_PUSH_MESSAGE.received), map$1((message) => ({ notificationId: message.notificationId ?? null })));
		this.navigate$ = this._messages$.pipe(filter$1((message) => message.type === TA_PUSH_MESSAGE.navigate && !!message.url), map$1((message) => message.url));
		this._publicKey$ = null;
		this._pending = Promise.resolve();
		writePushLanguage(this._translation.getLanguage());
		this._translation.onLangChange$.pipe(takeUntilDestroyed()).subscribe((lang) => void writePushLanguage(lang));
		if (this.isSupported) {
			navigator.serviceWorker.addEventListener("message", (event) => this._messages$.next(event.data ?? {}));
			this._syncSubscriptionState();
		}
	}
	async enable() {
		if (!this.isSupported) return "unsupported";
		const permission = await Notification.requestPermission();
		this.permission.set(permission);
		if (permission !== "granted") return permission;
		await this._queue(() => this._subscribeAndRegister("enable"));
		return permission;
	}
	async refresh() {
		if (!this.isSupported) return;
		await this._queue(async () => {
			const key = await this._ensurePublicKey();
			this.permission.set(Notification.permission);
			if (!key || Notification.permission !== "granted") return;
			await this._subscribeAndRegister("refresh");
		});
	}
	async unregisterCurrentDevice() {
		if (!this.isSupported) return;
		try {
			const subscription = await (await this._getExistingRegistration())?.pushManager.getSubscription();
			if (!subscription) return;
			await firstValueFrom(this._api.unregister$(subscription.endpoint));
			this.isSubscribed.set(false);
		} catch (error) {
			Logger.LogError("[WebPush] unregister failed", error);
		}
	}
	_getRegistration() {
		return withTimeout(navigator.serviceWorker.ready, WEB_PUSH_REGISTRATION_TIMEOUT_MS, "[WebPush] no active service worker");
	}
	_getExistingRegistration() {
		return navigator.serviceWorker.getRegistration();
	}
	_queue(operation) {
		const next = this._pending.then(operation, operation);
		this._pending = next.catch(() => void 0);
		return next;
	}
	async _subscribeAndRegister(origin) {
		const key = await this._ensurePublicKey();
		if (!key) return;
		try {
			const registration = await this._getRegistration();
			const subscription = await this._ensureSubscription(registration, key);
			await this._register(subscription);
			this.isSubscribed.set(true);
		} catch (error) {
			Logger.LogError(`[WebPush] ${origin} failed`, error);
			this.isSubscribed.set(false);
		}
	}
	async _ensureSubscription(registration, key) {
		let subscription = await registration.pushManager.getSubscription();
		if (subscription && !sameApplicationServerKey(subscription.options.applicationServerKey, key)) {
			await subscription.unsubscribe();
			subscription = null;
		}
		return subscription ?? registration.pushManager.subscribe({
			applicationServerKey: urlBase64ToUint8Array(key),
			userVisibleOnly: true
		});
	}
	async _syncSubscriptionState() {
		try {
			const subscription = await (await this._getExistingRegistration())?.pushManager.getSubscription();
			this.isSubscribed.set(!!subscription && Notification.permission === "granted");
		} catch {
			this.isSubscribed.set(false);
		}
	}
	_ensurePublicKey() {
		this._publicKey$ ??= firstValueFrom(this._api.fetchPublicKey$()).then((key) => {
			this.isConfigured.set(true);
			return key;
		}, (error) => {
			if (this._isNotConfigured(error)) this.isConfigured.set(false);
			else {
				Logger.LogError("[WebPush] public key unavailable", error);
				this._publicKey$ = null;
			}
			return null;
		});
		return this._publicKey$;
	}
	_isNotConfigured(error) {
		if ((error?.graphQLErrors)?.some((e) => e.extensions?.code === "WEB_PUSH_NOT_CONFIGURED")) return true;
		return (error?.message ?? "").includes(WEB_PUSH_NOT_CONFIGURED);
	}
	async _register(subscription) {
		const { endpoint, keys } = subscription.toJSON();
		const p256dh = keys?.["p256dh"];
		const auth = keys?.["auth"];
		if (!endpoint || !p256dh || !auth) throw new Error("[WebPush] subscription without endpoint or keys");
		await firstValueFrom(this._api.register$({
			auth,
			endpoint,
			p256dh,
			userAgent: navigator.userAgent
		}));
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaWebPushService,
			deps: [],
			target: i0.ɵɵFactoryTarget.Injectable
		});
	}
	static {
		this.ɵprov = i0.ɵɵngDeclareInjectable({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaWebPushService,
			providedIn: "root"
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: TaWebPushService,
	decorators: [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}],
	ctorParameters: () => []
});
const provideWebPush = (config) => [
	{
		provide: WEB_PUSH_CLIENT_NAME,
		useValue: config.clientName
	},
	{
		provide: TA_WEB_PUSH_API,
		useClass: TaWebPushGraphApi
	},
	{
		provide: TA_BEFORE_LOGOUT,
		multi: true,
		useFactory: () => {
			const webPush = inject(TaWebPushService);
			return () => webPush.unregisterCurrentDevice();
		}
	}
];
const providePwa = (data) => [importProvidersFrom(ApolloModule), {
	provide: PWA_CONFIG_KEY,
	useValue: data
}];
export { PWA_CONFIG_KEY, TA_PUSH_MESSAGE, TA_WEB_PUSH_API, TaDeviceInfoService, TaDeviceNetworkService, TaDevicePositionService, TaPwaService, TaWebPushGraphApi, TaWebPushService, WEB_PUSH_CLIENT_NAME, WEB_PUSH_DB, WEB_PUSH_LANGUAGE_KEY, WEB_PUSH_NOT_CONFIGURED, WEB_PUSH_REGISTRATION_TIMEOUT_MS, WEB_PUSH_STORE, isIosDevice, isStandaloneDisplay, isWebPushSupported, providePwa, provideWebPush, registerPushSubscription, sameApplicationServerKey, unregisterPushSubscription, urlBase64ToUint8Array, webPushPublicKey, withTimeout, writePushLanguage };

//# sourceMappingURL=ta-capacitor.mjs.map