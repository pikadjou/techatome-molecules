import { TranslateDirective, TranslateLoader, TranslatePipe, TranslateService, provideTranslateService } from "@ngx-translate/core";
import * as i0 from "@angular/core";
import { APP_INITIALIZER, Injectable, InjectionToken, LOCALE_ID, inject } from "@angular/core";
import { BehaviorSubject, Subject, catchError, debounceTime, forkJoin, map, mergeMap, of } from "rxjs";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { LocalStorage } from "storage-manager-js";
import { HttpClient } from "@angular/common/http";
import { Apollo_gql, GraphSchema, TaBaseStrapiService, baseStrapiProps } from "@ta/server";
var TaTranslationRegistryService = class TaTranslationRegistryService {
	constructor() {
		this.registered = [];
		this.newRegistrationSubscription$ = new Subject();
	}
	register(register) {
		this.registered.push(register);
		this.newRegistrationSubscription$.next(null);
	}
	getTranslations(lang) {
		return this.registered.map((r) => r.getTranslation(lang));
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaTranslationRegistryService,
			deps: [],
			target: i0.ɵɵFactoryTarget.Injectable
		});
	}
	static {
		this.ɵprov = i0.ɵɵngDeclareInjectable({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaTranslationRegistryService,
			providedIn: "root"
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: TaTranslationRegistryService,
	decorators: [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}],
	ctorParameters: () => []
});
var TaAbstractTranslationModule = class {
	constructor(id, lang) {
		this._registry = inject(TaTranslationRegistryService);
		this.translation = new BehaviorSubject({});
		this.id = id;
		this._lang = lang;
		this._registry.register(this);
	}
	getTranslation(lang) {
		this._addTranslation(this._lang[lang]);
		return this.translation;
	}
	_addTranslation(obj) {
		const translation = {};
		if (!translation[this.id]) translation[this.id] = {};
		translation[this.id] = obj;
		this.translation.next(translation);
	}
};
const TRANSLATION_CONFIG = new InjectionToken("config_translation");
var TaTranslationService = class TaTranslationService {
	constructor() {
		this.translateService = inject(TranslateService);
		this._registry = inject(TaTranslationRegistryService);
		this.onLangChange$ = this.translateService.onLangChange.pipe(map(({ lang }) => lang));
		this.onTranslationChange$ = this.translateService.onTranslationChange.pipe(map(({ lang }) => lang));
		this._config = inject(TRANSLATION_CONFIG, { optional: true }) ?? {
			default: "fr",
			supportedLanguages: ["fr"]
		};
		this.translateService.setDefaultLang(this._config.default);
		let lang = LocalStorage.get("lang") ?? this.translateService.getBrowserLang() ?? this._config.default;
		if (!lang || !this._config.supportedLanguages.find((langId) => langId === lang)) lang = this._config.default;
		const startupLang = lang;
		this.translateService.use(lang);
		this._registry.newRegistrationSubscription$.pipe(debounceTime(100), mergeMap(() => this.translateService.reloadLang(this.translateService.currentLang)), takeUntilDestroyed()).subscribe({ next: (translations) => this.translateService.onTranslationChange.emit({
			lang: this.translateService.currentLang,
			translations
		}) });
		this.translateService.onLangChange.pipe(takeUntilDestroyed()).subscribe(({ lang }) => {
			if (!LocalStorage.has("lang")) {
				LocalStorage.set("lang", lang);
				if (lang !== startupLang) location.reload();
				return;
			}
			if (lang === LocalStorage.get("lang")) return;
			LocalStorage.set("lang", lang);
			location.reload();
		});
	}
	init() {}
	getLanguage() {
		return this.translateService.currentLang;
	}
	get(key, interpolateParams) {
		return this.translateService.get(key, interpolateParams);
	}
	instant(key, interpolateParams) {
		return this.translateService.instant(key, interpolateParams);
	}
	stream(key, interpolateParams) {
		return this.translateService.stream(key, interpolateParams);
	}
	use(lang) {
		return this.translateService.use(lang);
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaTranslationService,
			deps: [],
			target: i0.ɵɵFactoryTarget.Injectable
		});
	}
	static {
		this.ɵprov = i0.ɵɵngDeclareInjectable({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaTranslationService,
			providedIn: "root"
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: TaTranslationService,
	decorators: [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}],
	ctorParameters: () => []
});
const featureProps = new GraphSchema(["key"].concat(baseStrapiProps));
const translationProps = new GraphSchema([
	"key",
	"feature",
	"value"
].concat(baseStrapiProps));
function GET_TRANSLATIONS(locale, feature) {
	const filters = { feature: { key: { eq: feature } } };
	return {
		query: Apollo_gql`
      query Translations($locale: I18NLocaleCode!, $filters: TranslationFiltersInput!) {
        translations(locale: $locale, filters: $filters, pagination: { pageSize: 50000 }) {
          ${translationProps.get("key")}
          ${translationProps.get("value")}
          ${translationProps.get("feature")} {
            ${featureProps.get("key")}
          }
        }
      }
    `,
		variables: {
			locale,
			filters
		}
	};
}
var TranslationSourceType;
(function(TranslationSourceType) {
	TranslationSourceType["GRAPHQL"] = "graphql";
	TranslationSourceType["FILE"] = "file";
})(TranslationSourceType || (TranslationSourceType = {}));
const TRANSLATION_SOURCE_CONFIG = new InjectionToken("TRANSLATION_SOURCE_CONFIG", {
	providedIn: "root",
	factory: () => ({ type: TranslationSourceType.GRAPHQL })
});
var TaLazyTranslationService = class extends TaBaseStrapiService {
	get id() {
		return this._id;
	}
	constructor(id, isApp = false) {
		super();
		this._registry = inject(TaTranslationRegistryService);
		this._sourceConfig = inject(TRANSLATION_SOURCE_CONFIG);
		this._http = inject(HttpClient);
		this._id = "";
		this._isApp = false;
		this._id = id;
		this._isApp = isApp;
		this._registry.register(this);
	}
	static getInstance() {
		return inject(this);
	}
	getTranslation(lang) {
		return (this._sourceConfig.type === TranslationSourceType.FILE ? this._getTranslationsFromFile(lang) : this._getTranslationsFromGraphQL(lang)).pipe(map((translations) => translations.reduce((acc, translation) => {
			acc[(this._isApp ? "" : this._id + ".") + translation.key.trim()] = translation.value;
			return acc;
		}, {})), map((translations) => Object.entries(translations).reduce((acc, [key, value]) => {
			const keys = key.split(".");
			keys.reduce((current, k, index) => {
				if (index === keys.length - 1) current[k] = value;
				else current[k] = current[k] || {};
				return current[k];
			}, acc);
			return acc;
		}, {})));
	}
	_getTranslationsFromFile(lang) {
		return this._http.get(`${this._sourceConfig.filePath}${this._id}/${lang}.json`).pipe(map((jsonData) => Object.entries(jsonData).map(([key, value]) => ({
			key,
			value
		}))));
	}
	_getTranslationsFromGraphQL(lang) {
		return this._strapiService.fetchQueryList$(GET_TRANSLATIONS(lang, this._id), "translations");
	}
};
var TaTranslationLoader = class {
	constructor() {
		this._registry = inject(TaTranslationRegistryService);
	}
	getTranslation(lang) {
		const sources = this._registry.getTranslations(lang);
		if (sources.length === 0) return of({});
		return forkJoin(sources.map((source$) => source$.pipe(catchError(() => of(null))))).pipe(map((translations) => translations.reduce((acc, translation) => {
			if (!translation) return acc;
			return this._merge(acc, translation);
		}, {})));
	}
	_merge(current, additionalTranslation) {
		return this._mergeDeep(current, additionalTranslation);
	}
	_isObject(item) {
		return !!(item && typeof item === "object" && !Array.isArray(item));
	}
	_mergeDeep(target, ...sources) {
		if (!sources.length) return target;
		const source = sources.shift();
		if (this._isObject(target) && this._isObject(source)) for (const key in source) if (this._isObject(source[key])) {
			if (!target[key]) Object.assign(target, { [key]: {} });
			this._mergeDeep(target[key], source[key]);
		} else Object.assign(target, { [key]: source[key] });
		return this._mergeDeep(target, ...sources);
	}
};
function HttpLoaderFactory() {
	return new TaTranslationLoader();
}
function initTranslation(service) {
	const fn = () => service.init();
	return fn;
}
const provideTranslation = (data) => [
	provideTranslateService({ loader: {
		provide: TranslateLoader,
		useClass: TaTranslationLoader
	} }),
	{
		provide: LOCALE_ID,
		deps: [TaTranslationService],
		useFactory: (TranslationService) => TranslationService.getLanguage()
	},
	{
		provide: APP_INITIALIZER,
		useFactory: initTranslation,
		deps: [TaTranslationService],
		multi: true
	},
	{
		provide: TRANSLATION_CONFIG,
		useValue: {
			default: data.default,
			supportedLanguages: data.supportedLanguages
		}
	},
	{
		provide: TRANSLATION_SOURCE_CONFIG,
		useValue: data.source ?? { type: TranslationSourceType.GRAPHQL }
	}
];
export { HttpLoaderFactory, TRANSLATION_CONFIG, TRANSLATION_SOURCE_CONFIG, TaAbstractTranslationModule, TaLazyTranslationService, TaTranslationRegistryService, TaTranslationService, TranslateDirective, TranslatePipe, TranslationSourceType, initTranslation, provideTranslation };

//# sourceMappingURL=ta-translation.mjs.map