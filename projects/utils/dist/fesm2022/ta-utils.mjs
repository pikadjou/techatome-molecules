import * as i0 from "@angular/core";
import { Component, Directive, ErrorHandler, Injectable, InjectionToken, LOCALE_ID, Pipe, TemplateRef, ViewContainerRef, computed, effect, inject, input, makeEnvironmentProviders, output, provideEnvironmentInitializer, signal } from "@angular/core";
import { DomSanitizer } from "@angular/platform-browser";
import { DOCUMENT, Location } from "@angular/common";
import { ActivatedRoute, Router, convertToParamMap } from "@angular/router";
import { TaIconType } from "@ta/icons";
import { BreakpointObserver } from "@angular/cdk/layout";
import { distinctUntilChanged, map } from "rxjs/operators";
import { addDays, addWeeks, differenceInMinutes, format, isValid, parseISO, startOfWeek } from "date-fns";
import { Capacitor } from "@capacitor/core";
import { Camera, CameraResultType, CameraSource } from "@capacitor/camera";
import Compressor from "compressorjs";
import slugify from "slugify";
import { HttpClient, HttpResponse } from "@angular/common/http";
import { BehaviorSubject, catchError, map as map$1, of, shareReplay, tap } from "rxjs";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
var DndDirective = class DndDirective {
	constructor() {
		this.fileOver = false;
		this.fileDropped = output();
	}
	onDragOver(event) {
		event.preventDefault();
		event.stopPropagation();
		this.fileOver = true;
	}
	onDragLeave(event) {
		event.preventDefault();
		event.stopPropagation();
		this.fileOver = false;
	}
	onDrop(event) {
		event.preventDefault();
		event.stopPropagation();
		this.fileOver = false;
		const files = event.dataTransfer?.files;
		if (files && files.length > 0) this.fileDropped.emit(files);
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: DndDirective,
			deps: [],
			target: i0.ɵɵFactoryTarget.Directive
		});
	}
	static {
		this.ɵdir = i0.ɵɵngDeclareDirective({
			minVersion: "14.0.0",
			version: "22.2.6",
			type: DndDirective,
			isStandalone: true,
			selector: "[appDnd]",
			outputs: { fileDropped: "fileDropped" },
			host: {
				listeners: {
					"dragover": "onDragOver($event)",
					"dragleave": "onDragLeave($event)",
					"drop": "onDrop($event)"
				},
				properties: { "class.fileover": "fileOver" }
			},
			ngImport: i0
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: DndDirective,
	decorators: [{
		type: Directive,
		args: [{
			selector: "[appDnd]",
			standalone: true,
			host: {
				"[class.fileover]": "fileOver",
				"(dragover)": "onDragOver($event)",
				"(dragleave)": "onDragLeave($event)",
				"(drop)": "onDrop($event)"
			}
		}]
	}],
	propDecorators: { fileDropped: [{
		type: i0.Output,
		args: ["fileDropped"]
	}] }
});
var StopPropagationDirective = class StopPropagationDirective {
	constructor() {
		this.stopPropagationActivation = input(true, ...ngDevMode ? [{ debugName: "stopPropagationActivation" }] : /* istanbul ignore next */ []);
	}
	onClick(event) {
		if (event && this.stopPropagationActivation()) {
			event.stopPropagation();
			event.preventDefault();
		}
		return false;
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: StopPropagationDirective,
			deps: [],
			target: i0.ɵɵFactoryTarget.Directive
		});
	}
	static {
		this.ɵdir = i0.ɵɵngDeclareDirective({
			minVersion: "17.1.0",
			version: "22.2.6",
			type: StopPropagationDirective,
			isStandalone: true,
			selector: "[appStopPropagation]",
			inputs: { stopPropagationActivation: {
				classPropertyName: "stopPropagationActivation",
				publicName: "stopPropagationActivation",
				isSignal: true,
				isRequired: false,
				transformFunction: null
			} },
			host: { listeners: { "click": "onClick($event)" } },
			ngImport: i0
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: StopPropagationDirective,
	decorators: [{
		type: Directive,
		args: [{
			selector: "[appStopPropagation]",
			standalone: true,
			host: { "(click)": "onClick($event)" }
		}]
	}],
	propDecorators: { stopPropagationActivation: [{
		type: i0.Input,
		args: [{
			isSignal: true,
			alias: "stopPropagationActivation",
			required: false
		}]
	}] }
});
var TypedTemplateDirective = class TypedTemplateDirective {
	constructor() {
		this.typedTemplate = input.required(...ngDevMode ? [{ debugName: "typedTemplate" }] : /* istanbul ignore next */ []);
		this._contentTemplate = inject(TemplateRef);
	}
	static ngTemplateContextGuard(dir, ctx) {
		return true;
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TypedTemplateDirective,
			deps: [],
			target: i0.ɵɵFactoryTarget.Directive
		});
	}
	static {
		this.ɵdir = i0.ɵɵngDeclareDirective({
			minVersion: "17.1.0",
			version: "22.2.6",
			type: TypedTemplateDirective,
			isStandalone: true,
			selector: "ng-template[typedTemplate]",
			inputs: { typedTemplate: {
				classPropertyName: "typedTemplate",
				publicName: "typedTemplate",
				isSignal: true,
				isRequired: true,
				transformFunction: null
			} },
			ngImport: i0
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: TypedTemplateDirective,
	decorators: [{
		type: Directive,
		args: [{
			selector: "ng-template[typedTemplate]",
			standalone: true
		}]
	}],
	propDecorators: { typedTemplate: [{
		type: i0.Input,
		args: [{
			isSignal: true,
			alias: "typedTemplate",
			required: true
		}]
	}] }
});
var LetDirective = class LetDirective {
	constructor() {
		this._context = {
			ngLet: null,
			$implicit: null
		};
		this._hasView = false;
		this.ngLet = input(...ngDevMode ? [void 0, { debugName: "ngLet" }] : /* istanbul ignore next */ []);
		this._viewContainer = inject(ViewContainerRef);
		this._templateRef = inject(TemplateRef);
		effect(() => {
			const value = this.ngLet();
			this._context.$implicit = this._context.ngLet = value;
			if (!this._hasView) {
				this._viewContainer.createEmbeddedView(this._templateRef, this._context);
				this._hasView = true;
			}
		});
	}
	static ngTemplateContextGuard(dir, ctx) {
		return true;
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: LetDirective,
			deps: [],
			target: i0.ɵɵFactoryTarget.Directive
		});
	}
	static {
		this.ɵdir = i0.ɵɵngDeclareDirective({
			minVersion: "17.1.0",
			version: "22.2.6",
			type: LetDirective,
			isStandalone: true,
			selector: "[ngLet]",
			inputs: { ngLet: {
				classPropertyName: "ngLet",
				publicName: "ngLet",
				isSignal: true,
				isRequired: false,
				transformFunction: null
			} },
			ngImport: i0
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: LetDirective,
	decorators: [{
		type: Directive,
		args: [{
			selector: "[ngLet]",
			standalone: true
		}]
	}],
	ctorParameters: () => [],
	propDecorators: { ngLet: [{
		type: i0.Input,
		args: [{
			isSignal: true,
			alias: "ngLet",
			required: false
		}]
	}] }
});
var OnRenderDirective = class OnRenderDirective {
	constructor() {
		this.onRender = input.required(...ngDevMode ? [{ debugName: "onRender" }] : /* istanbul ignore next */ []);
		this.rendered = output();
	}
	ngOnChanges(changes) {
		if (changes["onRender"].previousValue !== changes["onRender"].currentValue) this.rendered.emit();
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: OnRenderDirective,
			deps: [],
			target: i0.ɵɵFactoryTarget.Directive
		});
	}
	static {
		this.ɵdir = i0.ɵɵngDeclareDirective({
			minVersion: "17.1.0",
			version: "22.2.6",
			type: OnRenderDirective,
			isStandalone: true,
			selector: "[TaOnRender]",
			inputs: { onRender: {
				classPropertyName: "onRender",
				publicName: "onRender",
				isSignal: true,
				isRequired: true,
				transformFunction: null
			} },
			outputs: { rendered: "rendered" },
			usesOnChanges: true,
			ngImport: i0
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: OnRenderDirective,
	decorators: [{
		type: Directive,
		args: [{
			selector: "[TaOnRender]",
			standalone: true
		}]
	}],
	propDecorators: {
		onRender: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "onRender",
				required: true
			}]
		}],
		rendered: [{
			type: i0.Output,
			args: ["rendered"]
		}]
	}
});
var TaTestIdDirective = class TaTestIdDirective {
	constructor() {
		this.taTestId = input.required(...ngDevMode ? [{ debugName: "taTestId" }] : /* istanbul ignore next */ []);
	}
	get attr() {
		return this.taTestId();
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaTestIdDirective,
			deps: [],
			target: i0.ɵɵFactoryTarget.Directive
		});
	}
	static {
		this.ɵdir = i0.ɵɵngDeclareDirective({
			minVersion: "17.1.0",
			version: "22.2.6",
			type: TaTestIdDirective,
			isStandalone: true,
			selector: "[taTestId]",
			inputs: { taTestId: {
				classPropertyName: "taTestId",
				publicName: "taTestId",
				isSignal: true,
				isRequired: true,
				transformFunction: null
			} },
			host: { properties: { "attr.data-testid": "attr" } },
			ngImport: i0
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: TaTestIdDirective,
	decorators: [{
		type: Directive,
		args: [{
			selector: "[taTestId]",
			standalone: true,
			host: { "[attr.data-testid]": "attr" }
		}]
	}],
	propDecorators: { taTestId: [{
		type: i0.Input,
		args: [{
			isSignal: true,
			alias: "taTestId",
			required: true
		}]
	}] }
});
const FILE_SIZE_UNITS = [
	"B",
	"KB",
	"MB",
	"GB",
	"TB",
	"PB",
	"EB",
	"ZB",
	"YB"
];
const FILE_SIZE_UNITS_LONG = [
	"Bytes",
	"Kilobytes",
	"Megabytes",
	"Gigabytes",
	"Pettabytes",
	"Exabytes",
	"Zettabytes",
	"Yottabytes"
];
var FileSizePipe = class FileSizePipe {
	transform(sizeInBytes, longForm = false) {
		if (sizeInBytes === null) return "";
		const units = longForm ? FILE_SIZE_UNITS_LONG : FILE_SIZE_UNITS;
		let power = Math.round(Math.log(sizeInBytes) / Math.log(1024));
		power = Math.min(power, units.length - 1);
		const size = sizeInBytes / Math.pow(1024, power);
		return `${Math.round(size * 100) / 100} ${units[power]}`;
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: FileSizePipe,
			deps: [],
			target: i0.ɵɵFactoryTarget.Pipe
		});
	}
	static {
		this.ɵpipe = i0.ɵɵngDeclarePipe({
			minVersion: "14.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: FileSizePipe,
			isStandalone: true,
			name: "fileSize"
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: FileSizePipe,
	decorators: [{
		type: Pipe,
		args: [{
			name: "fileSize",
			standalone: true
		}]
	}]
});
var JoinPipe = class JoinPipe {
	transform(input, sep = ", ") {
		return input.join(sep);
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: JoinPipe,
			deps: [],
			target: i0.ɵɵFactoryTarget.Pipe
		});
	}
	static {
		this.ɵpipe = i0.ɵɵngDeclarePipe({
			minVersion: "14.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: JoinPipe,
			isStandalone: true,
			name: "join"
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: JoinPipe,
	decorators: [{
		type: Pipe,
		args: [{
			name: "join",
			standalone: true
		}]
	}]
});
var PluralTranslatePipe = class PluralTranslatePipe {
	constructor() {
		this._rules = this._rulesOf(inject(LOCALE_ID));
	}
	transform(key, number) {
		return `${key}.${this._rules.select(Number(number)) === "one" ? "one" : "plural"}`;
	}
	_rulesOf(locale) {
		try {
			return new Intl.PluralRules(locale);
		} catch {
			return new Intl.PluralRules("en");
		}
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: PluralTranslatePipe,
			deps: [],
			target: i0.ɵɵFactoryTarget.Pipe
		});
	}
	static {
		this.ɵpipe = i0.ɵɵngDeclarePipe({
			minVersion: "14.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: PluralTranslatePipe,
			isStandalone: true,
			name: "pluralTranslate",
			pure: false
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: PluralTranslatePipe,
	decorators: [{
		type: Pipe,
		args: [{
			name: "pluralTranslate",
			pure: false,
			standalone: true
		}]
	}]
});
var SafePipe = class SafePipe {
	constructor() {
		this.sanitizer = inject(DomSanitizer);
	}
	transform(value, type) {
		switch (type) {
			case "html": return this.sanitizer.bypassSecurityTrustHtml(value);
			case "style": return this.sanitizer.bypassSecurityTrustStyle(value);
			case "script": return this.sanitizer.bypassSecurityTrustScript(value);
			case "url": return this.sanitizer.bypassSecurityTrustUrl(value);
			case "resourceUrl": return this.sanitizer.bypassSecurityTrustResourceUrl(value);
			default: throw new Error(`Invalid safe type specified: ${type}`);
		}
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: SafePipe,
			deps: [],
			target: i0.ɵɵFactoryTarget.Pipe
		});
	}
	static {
		this.ɵpipe = i0.ɵɵngDeclarePipe({
			minVersion: "14.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: SafePipe,
			isStandalone: true,
			name: "safe"
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: SafePipe,
	decorators: [{
		type: Pipe,
		args: [{
			name: "safe",
			standalone: true
		}]
	}]
});
var EFileExtension;
(function(EFileExtension) {
	EFileExtension[EFileExtension["Unknown"] = 0] = "Unknown";
	EFileExtension[EFileExtension["PDF"] = 1] = "PDF";
	EFileExtension[EFileExtension["Excel"] = 2] = "Excel";
	EFileExtension[EFileExtension["Word"] = 3] = "Word";
	EFileExtension[EFileExtension["Image"] = 4] = "Image";
})(EFileExtension || (EFileExtension = {}));
var TemporaryFile = class {
	constructor() {
		this.files = [];
	}
	addFiles(files) {
		const fileData = this._convertToFileData(files);
		this.files = this.files.concat(fileData);
	}
	removeFiles(files) {
		const urls = files.map((file) => file.localUrl);
		this.files = this.files.filter((file) => !urls.includes(file.url));
	}
	removeAll() {
		this.files = [];
	}
	_convertToFileData(files) {
		return files.map((file, index) => ({
			isLoading: true,
			id: index,
			type: "Image",
			url: file.localUrl || ""
		}));
	}
};
var Civility;
(function(Civility) {
	Civility[Civility["Unknown"] = 0] = "Unknown";
	Civility[Civility["Sir"] = 1] = "Sir";
	Civility[Civility["Madame"] = 2] = "Madame";
	Civility[Civility["Dear"] = 3] = "Dear";
})(Civility || (Civility = {}));
var Culture;
(function(Culture) {
	Culture[Culture["Unknown"] = 0] = "Unknown";
	Culture[Culture["FR_FR"] = 10] = "FR_FR";
	Culture[Culture["FR_BE"] = 11] = "FR_BE";
	Culture[Culture["NL_NL"] = 20] = "NL_NL";
	Culture[Culture["EN_EN"] = 30] = "EN_EN";
	Culture[Culture["ES_ES"] = 40] = "ES_ES";
})(Culture || (Culture = {}));
const breakpoint_xxl = 1400;
const breakpoint_xl = 1200;
const breakpoint_lg = 992;
const breakpoint_md = 768;
const breakpoint_sm = 576;
const Breakpoints = {
	XSmall: `(min-width: 0px) and (max-width: 575px)`,
	Small: `(min-width: ${breakpoint_sm}px) and (max-width: 767px)`,
	Medium: `(min-width: ${breakpoint_md}px) and (max-width: 991px)`,
	Large: `(min-width: ${breakpoint_lg}px) and (max-width: 1199px)`,
	XLarge: `(min-width: ${breakpoint_xl}px) and (max-width: 1399px)`,
	XXLarge: `(min-width: ${breakpoint_xxl}px)`,
	Handset: "(max-width: 575px) and (orientation: portrait), (max-width: 767px) and (orientation: landscape)",
	Tablet: `(min-width: ${breakpoint_sm}px) and (max-width: 839.98px) and (orientation: portrait), (min-width: ${breakpoint_md}px) and (max-width: 991px) and (orientation: landscape)`,
	Web: `(min-width: 840px) and (orientation: portrait), (min-width: ${breakpoint_lg}px) and (orientation: landscape)`,
	HandsetPortrait: `(max-width: 575px) and (orientation: portrait)`,
	TabletPortrait: `(min-width: ${breakpoint_sm}px) and (max-width: 839.98px) and (orientation: portrait)`,
	WebPortrait: `(min-width: 840px) and (orientation: portrait)`,
	HandsetLandscape: `(max-width: 767px) and (orientation: landscape)`,
	TabletLandscape: `(min-width: ${breakpoint_md}px) and (max-width: 991px) and (orientation: landscape)`,
	WebLandscape: `(min-width: ${breakpoint_lg}px) and (orientation: landscape)`
};
var BreakpointDetection = class BreakpointDetection {
	constructor() {
		this.breakpointObserver = inject(BreakpointObserver);
		this.isLessThanXS = this._isMatched([Breakpoints.XSmall]);
		this.isLessThanSM = this._isMatched([Breakpoints.XSmall, Breakpoints.Small]);
		this.isLessThanMD = this._isMatched([
			Breakpoints.XSmall,
			Breakpoints.Small,
			Breakpoints.Medium
		]);
		this.isLessThanLG = this._isMatched([
			Breakpoints.XSmall,
			Breakpoints.Small,
			Breakpoints.Medium,
			Breakpoints.Large
		]);
		this.isMoreThanXS = !this._isMatched([Breakpoints.XSmall]);
		this.isMoreThanSM = !this._isMatched([Breakpoints.XSmall, Breakpoints.Small]);
		this.isMoreThanMD = !this._isMatched([
			Breakpoints.XSmall,
			Breakpoints.Small,
			Breakpoints.Medium
		]);
		this.isMoreThanLG = !this._isMatched([
			Breakpoints.XSmall,
			Breakpoints.Small,
			Breakpoints.Medium,
			Breakpoints.Large
		]);
		this.isLessThanXS$ = this._isMatched$([Breakpoints.XSmall]);
		this.isLessThanSM$ = this._isMatched$([Breakpoints.XSmall, Breakpoints.Small]);
		this.isLessThanMD$ = this._isMatched$([
			Breakpoints.XSmall,
			Breakpoints.Small,
			Breakpoints.Medium
		]);
		this.isLessThanLG$ = this._isMatched$([
			Breakpoints.XSmall,
			Breakpoints.Small,
			Breakpoints.Medium,
			Breakpoints.Large
		]);
		this.isMoreThanXS$ = this._isMatched$([Breakpoints.XSmall]).pipe(map((value) => !value));
		this.isMoreThanSM$ = this._isMatched$([Breakpoints.XSmall, Breakpoints.Small]).pipe(map((value) => !value));
		this.isMoreThanMD$ = this._isMatched$([
			Breakpoints.XSmall,
			Breakpoints.Small,
			Breakpoints.Medium
		]).pipe(map((value) => !value));
		this.isMoreThanLG$ = this._isMatched$([
			Breakpoints.XSmall,
			Breakpoints.Small,
			Breakpoints.Medium,
			Breakpoints.Large
		]).pipe(map((value) => !value));
		this.isMobile = this.isLessThanXS;
		this.isMobile$ = this.isLessThanXS$;
		this.isTablette = this.isLessThanMD;
		this.isTablette$ = this.isLessThanMD$;
		this.isDesktop = this.isMoreThanLG;
		this.isDesktop$ = this.isMoreThanLG$;
	}
	_isMatched$(values) {
		return this.breakpointObserver.observe(values).pipe(map((state) => state.matches));
	}
	_isMatched(values) {
		return this.breakpointObserver.isMatched(values);
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: BreakpointDetection,
			deps: [],
			target: i0.ɵɵFactoryTarget.Injectable
		});
	}
	static {
		this.ɵprov = i0.ɵɵngDeclareInjectable({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: BreakpointDetection,
			providedIn: "root"
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: BreakpointDetection,
	decorators: [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}],
	ctorParameters: () => []
});
var RequestState = class {
	constructor() {
		this.loading = signal(false, ...ngDevMode ? [{ debugName: "loading" }] : /* istanbul ignore next */ []);
		this.error = signal({
			status: -1,
			message: ""
		}, ...ngDevMode ? [{ debugName: "error" }] : /* istanbul ignore next */ []);
		this.alreadyAsked = signal(false, ...ngDevMode ? [{ debugName: "alreadyAsked" }] : /* istanbul ignore next */ []);
	}
	isLoading() {
		return this.loading();
	}
	getErrorStatus() {
		return this.error().status;
	}
	getErrorMessage() {
		return this.error().message;
	}
	clean() {
		this.alreadyAsked.set(false);
		this.loading.set(false);
		this.resetError();
	}
	asked() {
		this.alreadyAsked.set(true);
		this.loading.set(true);
		this.resetError();
	}
	completed() {
		this.loading.set(false);
	}
	resetError() {
		this.error.set({
			status: -1,
			message: ""
		});
	}
	onError(status, message) {
		this.loading.set(false);
		this.error.set({
			status,
			message
		});
	}
};
var SubscriberHandler = class {
	constructor() {
		this._subscriptionList = [];
	}
	destroy() {
		this._subscriptionList.forEach((subscription) => subscription.unsubscribe());
	}
	registerSubscription(subscription) {
		this._subscriptionList.push(subscription);
	}
};
var TaAbstractComponent = class TaAbstractComponent {
	get isMobile() {
		return this.breakpoints.isMobile;
	}
	get isDesktop() {
		return this.breakpoints.isDesktop;
	}
	constructor() {
		this.breakpoints = inject(BreakpointDetection);
		this.requestState = new RequestState();
		this.icon = TaIconType;
		this._subscriberHandler = new SubscriberHandler();
		this._route = inject(ActivatedRoute);
		this._router = inject(Router);
		this._location = inject(Location);
	}
	ngOnDestroy() {
		this._subscriberHandler.destroy();
	}
	_registerSubscription(subscription) {
		this._subscriberHandler.registerSubscription(subscription);
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaAbstractComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "14.0.0",
			version: "22.2.6",
			type: TaAbstractComponent,
			isStandalone: true,
			selector: "ng-component",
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
	type: TaAbstractComponent,
	decorators: [{
		type: Component,
		args: [{
			standalone: true,
			template: ""
		}]
	}],
	ctorParameters: () => []
});
var TaBaseComponent = class TaBaseComponent extends TaAbstractComponent {
	constructor() {
		super();
	}
	trackById(_, item) {
		return item.id;
	}
	trackByKey(_, item) {
		return item.key;
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaBaseComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "14.0.0",
			version: "22.2.6",
			type: TaBaseComponent,
			isStandalone: true,
			selector: "ng-component",
			usesInheritance: true,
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
	type: TaBaseComponent,
	decorators: [{
		type: Component,
		args: [{
			standalone: true,
			template: ""
		}]
	}],
	ctorParameters: () => []
});
const isObject = (variable) => {
	return typeof variable === "object" && variable !== null && !Array.isArray(variable);
};
const isNotEmptyObject = (variable) => {
	return Object.keys(variable).length > 0;
};
const merge = (override = true) => (init, ...objects) => {
	const isObject = (obj) => obj && typeof obj === "object";
	return objects.reduce((prev, obj) => {
		Object.keys(obj).forEach((key) => {
			const pVal = prev[key];
			const oVal = obj[key];
			if (Array.isArray(pVal) && Array.isArray(oVal)) prev[key] = pVal.concat(...oVal);
			else if (isObject(pVal) && isObject(oVal)) prev[key] = merge(override)(pVal, oVal);
			else if (!pVal || pVal && override) prev[key] = oVal;
		});
		return prev;
	}, init);
};
const getPropertyTypes = (obj) => {
	const propertyTypes = {};
	for (const key in obj) if (Object.prototype.hasOwnProperty.call(obj, key)) propertyTypes[key] = typeof obj[key];
	return propertyTypes;
};
const ObjectKeys = (object) => object instanceof Object ? Object.keys(object) : [];
const ObjectKeysReOrder = (base, keysOrder) => {
	return keysOrder.reduce((final, key) => {
		if (Object.prototype.hasOwnProperty.call(base, key)) final[key] = base[key];
		return final;
	}, {});
};
const removeObjectKeys = (obj, keysToRemove) => {
	return Object.keys(obj).reduce((acc, key) => {
		if (!keysToRemove.includes(key)) acc[key] = obj[key];
		return acc;
	}, {});
};
const compareObjectsByKeys = (obj1, obj2, keys) => {
	return keys.every((key) => obj1[key] === obj2[key]);
};
var TaBasePage = class TaBasePage extends TaAbstractComponent {
	constructor() {
		super();
	}
	_getPathParams(data) {
		return this._filterParams(this._route.params, getPropertyTypes(data));
	}
	_getQueryParams(data) {
		return this._filterParams(this._route.queryParams, getPropertyTypes(data));
	}
	_filterParams(routeParams, paramsAsked) {
		return routeParams.pipe(map((params) => convertToParamMap(params)), map((params) => this._getParamsTyped(paramsAsked, params)), distinctUntilChanged());
	}
	_getParamsTyped(paramsAsked, params) {
		let paramObject = {};
		for (let param in paramsAsked) {
			const value = params.get(param);
			if (value) paramObject[param] = paramsAsked[param] === "number" ? Number(value) : value;
		}
		return paramObject;
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaBasePage,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "14.0.0",
			version: "22.2.6",
			type: TaBasePage,
			isStandalone: true,
			selector: "ng-component",
			usesInheritance: true,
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
	type: TaBasePage,
	decorators: [{
		type: Component,
		args: [{
			standalone: true,
			template: ""
		}]
	}],
	ctorParameters: () => []
});
var TaBaseModal = class TaBaseModal extends TaAbstractComponent {
	constructor() {
		super();
		this.modalState = input(null, ...ngDevMode ? [{ debugName: "modalState" }] : /* istanbul ignore next */ []);
		this.closeEvent = output();
	}
	isOpen() {
		return this.modalState()?.open() ?? false;
	}
	confirm(output) {
		this.modalState()?.completed(output);
		this.closeEvent.emit(output);
	}
	dismiss() {
		this.modalState()?.dismissed();
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaBaseModal,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.1.0",
			version: "22.2.6",
			type: TaBaseModal,
			isStandalone: true,
			selector: "ng-component",
			inputs: { modalState: {
				classPropertyName: "modalState",
				publicName: "modalState",
				isSignal: true,
				isRequired: false,
				transformFunction: null
			} },
			outputs: { closeEvent: "closeEvent" },
			usesInheritance: true,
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
	type: TaBaseModal,
	decorators: [{
		type: Component,
		args: [{
			standalone: true,
			template: ""
		}]
	}],
	ctorParameters: () => [],
	propDecorators: {
		modalState: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "modalState",
				required: false
			}]
		}],
		closeEvent: [{
			type: i0.Output,
			args: ["closeEvent"]
		}]
	}
});
const isArray = (variable) => {
	return Array.isArray(variable);
};
const getUniqueValues = (inputArray, propName) => {
	return [...new Map(inputArray.map((x) => [propName(x), x])).values()];
};
const getUniqueArray = (array) => {
	return [...new Set(array)].filter(isNonNullable);
};
const isNonNullable = (value) => {
	return value !== null && value !== void 0;
};
const filterNonNullableItems = (list) => {
	return list.filter((value) => value !== null && value !== void 0);
};
const toArray = (value) => {
	return Array.isArray(value) ? value : [value];
};
const keepUniqueObjectByProperty = (list, property) => {
	return getUniqueArray(list.map(property)).map((u) => list.find((item) => property(item) === u)).filter(isNonNullable);
};
const removeElementsWithSameProperty = (arrayA, arrayB, property) => {
	const idsToDelete = arrayB.map(property);
	return arrayA.filter((item) => !idsToDelete.includes(property(item)));
};
const removeElement = (array, elementToRemove) => {
	let indexOfElement = array.indexOf(elementToRemove);
	if (indexOfElement > -1) array.splice(indexOfElement, 1);
	return array;
};
const isLight = (color) => {
	const hex = color.replace("#", "");
	const c_r = parseInt(hex.substring(0, 2), 16);
	const c_g = parseInt(hex.substring(2, 4), 16);
	const c_b = parseInt(hex.substring(4, 6), 16);
	return (c_r * 299 + c_g * 587 + c_b * 114) / 1e3 > 155;
};
const compare = (a, b, isAsc) => {
	let compare = 0;
	if (!a) compare = 1;
	else if (!b) compare = -1;
	else compare = a < b ? -1 : 1;
	return compare * (isAsc ? 1 : -1);
};
const compareHour = (a, b, isAsc) => {
	if (a.getHours() === b.getHours()) {
		if (a.getMinutes() === b.getMinutes()) {
			if (a.getSeconds() === b.getSeconds()) return 0;
			return (a.getSeconds() - b.getSeconds()) * (isAsc ? 1 : -1);
		}
		return (a.getMinutes() - b.getMinutes()) * (isAsc ? 1 : -1);
	}
	return (a.getHours() - b.getHours()) * (isAsc ? 1 : -1);
};
const COUNTRY_CODES = [
	"AD",
	"AE",
	"AF",
	"AG",
	"AI",
	"AL",
	"AM",
	"AO",
	"AQ",
	"AR",
	"AS",
	"AT",
	"AU",
	"AW",
	"AX",
	"AZ",
	"BA",
	"BB",
	"BD",
	"BE",
	"BF",
	"BG",
	"BH",
	"BI",
	"BJ",
	"BL",
	"BM",
	"BN",
	"BO",
	"BQ",
	"BR",
	"BS",
	"BT",
	"BV",
	"BW",
	"BY",
	"BZ",
	"CA",
	"CC",
	"CD",
	"CF",
	"CG",
	"CH",
	"CI",
	"CK",
	"CL",
	"CM",
	"CN",
	"CO",
	"CR",
	"CU",
	"CV",
	"CW",
	"CX",
	"CY",
	"CZ",
	"DE",
	"DJ",
	"DK",
	"DM",
	"DO",
	"DZ",
	"EC",
	"EE",
	"EG",
	"EH",
	"ER",
	"ES",
	"ET",
	"FI",
	"FJ",
	"FK",
	"FM",
	"FO",
	"FR",
	"GA",
	"GB",
	"GD",
	"GE",
	"GF",
	"GG",
	"GH",
	"GI",
	"GL",
	"GM",
	"GN",
	"GP",
	"GQ",
	"GR",
	"GS",
	"GT",
	"GU",
	"GW",
	"GY",
	"HK",
	"HM",
	"HN",
	"HR",
	"HT",
	"HU",
	"ID",
	"IE",
	"IL",
	"IM",
	"IN",
	"IO",
	"IQ",
	"IR",
	"IS",
	"IT",
	"JE",
	"JM",
	"JO",
	"JP",
	"KE",
	"KG",
	"KH",
	"KI",
	"KM",
	"KN",
	"KP",
	"KR",
	"KW",
	"KY",
	"KZ",
	"LA",
	"LB",
	"LC",
	"LI",
	"LK",
	"LR",
	"LS",
	"LT",
	"LU",
	"LV",
	"LY",
	"MA",
	"MC",
	"MD",
	"ME",
	"MF",
	"MG",
	"MH",
	"MK",
	"ML",
	"MM",
	"MN",
	"MO",
	"MP",
	"MQ",
	"MR",
	"MS",
	"MT",
	"MU",
	"MV",
	"MW",
	"MX",
	"MY",
	"MZ",
	"NA",
	"NC",
	"NE",
	"NF",
	"NG",
	"NI",
	"NL",
	"NO",
	"NP",
	"NR",
	"NU",
	"NZ",
	"OM",
	"PA",
	"PE",
	"PF",
	"PG",
	"PH",
	"PK",
	"PL",
	"PM",
	"PN",
	"PR",
	"PS",
	"PT",
	"PW",
	"PY",
	"QA",
	"RE",
	"RO",
	"RS",
	"RU",
	"RW",
	"SA",
	"SB",
	"SC",
	"SD",
	"SE",
	"SG",
	"SH",
	"SI",
	"SJ",
	"SK",
	"SL",
	"SM",
	"SN",
	"SO",
	"SR",
	"SS",
	"ST",
	"SV",
	"SX",
	"SY",
	"SZ",
	"TC",
	"TD",
	"TF",
	"TG",
	"TH",
	"TJ",
	"TK",
	"TL",
	"TM",
	"TN",
	"TO",
	"TR",
	"TT",
	"TV",
	"TW",
	"TZ",
	"UA",
	"UG",
	"UM",
	"US",
	"UY",
	"UZ",
	"VA",
	"VC",
	"VE",
	"VG",
	"VI",
	"VN",
	"VU",
	"WF",
	"WS",
	"YE",
	"YT",
	"ZA",
	"ZM",
	"ZW"
];
const buildDisplayNames = (locale) => {
	if (typeof Intl === "undefined" || typeof Intl.DisplayNames === "undefined") return null;
	try {
		return new Intl.DisplayNames(locale ? [locale] : void 0, { type: "region" });
	} catch {
		return null;
	}
};
const getCountryName = (code, locale) => {
	if (!code) return "";
	const trimmed = code.trim();
	if (!/^[A-Za-z]{2}$/.test(trimmed)) return trimmed;
	const normalized = trimmed.toUpperCase();
	const displayNames = buildDisplayNames(locale);
	if (!displayNames) return normalized;
	try {
		return displayNames.of(normalized) ?? normalized;
	} catch {
		return normalized;
	}
};
const NAME_LOCALES = [
	"en",
	"fr",
	"nl",
	"de"
];
const resolveCountryCode = (value) => {
	const trimmed = value?.trim() ?? "";
	if (!trimmed) return null;
	const upper = trimmed.toUpperCase();
	if (COUNTRY_CODES.includes(upper)) return upper;
	const wanted = foldName(trimmed);
	for (const locale of NAME_LOCALES) {
		const displayNames = buildDisplayNames(locale);
		if (!displayNames) continue;
		const match = COUNTRY_CODES.find((code) => foldName(displayNames.of(code) ?? "") === wanted);
		if (match) return match;
	}
	return null;
};
const foldName = (name) => {
	return name.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
};
const getCountryList = (locale, priorityCodes = []) => {
	const displayNames = buildDisplayNames(locale);
	const collator = new Intl.Collator(locale ? [locale] : void 0, { sensitivity: "base" });
	const priority = priorityCodes.map((code) => code.trim().toUpperCase());
	const all = COUNTRY_CODES.map((code) => ({
		code,
		name: displayNames?.of(code) ?? code
	}));
	const priorityList = priority.map((code) => all.find((country) => country.code === code)).filter((country) => !!country);
	const rest = all.filter((country) => !priority.includes(country.code)).sort((a, b) => collator.compare(a.name, b.name));
	return [...priorityList, ...rest];
};
const toLocalDateString = (utcDateString) => {
	return toLocalDate(utcDateString).toString();
};
const toLocalDate = (utcDateString) => {
	const utcDate = new Date(utcDateString);
	return /* @__PURE__ */ new Date(utcDate.getTime() - utcDate.getTimezoneOffset() * 60 * 1e3);
};
const toUtcDate = (localDateString) => {
	return /* @__PURE__ */ new Date(localDateString.getTime() - localDateString.getTimezoneOffset() * 60 * 1e3);
};
const diffInHourAndMinutes = (start, end) => {
	const diff = differenceInMinutes(new Date(end), new Date(start));
	const hours = Math.floor(diff / 60);
	const minutes = Math.round(diff - hours * 60);
	return {
		h: hours.toString().padStart(2, "0"),
		m: minutes.toString().padStart(2, "0")
	};
};
const isStrictISODateString = (value) => {
	if (!/^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}:\d{2}(\.\d{3})?(Z|([+-]\d{2}:\d{2})))?$/.test(value)) return false;
	const date = parseISO(value);
	return isValid(date) && value === date.toISOString().slice(0, value.length);
};
const MINUTES_PER_HOUR = 60;
const MINUTES_PER_DAY = 1440;
const MINUTES_PER_WEEK = MINUTES_PER_DAY * 7;
const mod = (value, cycle) => (value % cycle + cycle) % cycle;
const parseTimeToMinutes = (time) => {
	const match = /^(\d{1,2}):(\d{2})$/.exec((time ?? "").trim());
	if (!match) return 0;
	return Number(match[1]) * MINUTES_PER_HOUR + Number(match[2]);
};
const formatMinutesToTime = (minutes) => {
	const normalized = mod(minutes, MINUTES_PER_DAY);
	const hours = Math.floor(normalized / MINUTES_PER_HOUR);
	const rest = normalized % MINUTES_PER_HOUR;
	return `${String(hours).padStart(2, "0")}:${String(rest).padStart(2, "0")}`;
};
const startOfLocalWeek = (reference = /* @__PURE__ */ new Date()) => {
	return startOfWeek(reference, { weekStartsOn: 1 });
};
const localDayKey = (date) => {
	return format(new Date(date), "yyyy-MM-dd");
};
const hasUpcomingOffsetShift = (reference = /* @__PURE__ */ new Date()) => {
	return reference.getTimezoneOffset() !== addWeeks(reference, 1).getTimezoneOffset();
};
const WEEK_DAYS_FROM_MONDAY = [
	1,
	2,
	3,
	4,
	5,
	6,
	0
];
const WEEK_DAY_LABELS = [
	"ui.common.days.sunday",
	"ui.common.days.monday",
	"ui.common.days.tuesday",
	"ui.common.days.wednesday",
	"ui.common.days.thursday",
	"ui.common.days.friday",
	"ui.common.days.saturday"
];
const toWeekMinutes = (slot) => {
	const startOfDayMinutes = parseTimeToMinutes(slot.startTime);
	return {
		start: slot.dayOfWeek * MINUTES_PER_DAY + startOfDayMinutes,
		duration: parseTimeToMinutes(slot.endTime) - startOfDayMinutes
	};
};
const fromWeekMinutes = (start, duration) => {
	const normalized = mod(start, MINUTES_PER_WEEK);
	return {
		dayOfWeek: Math.floor(normalized / MINUTES_PER_DAY),
		startTime: formatMinutesToTime(normalized),
		endTime: formatMinutesToTime(normalized + duration)
	};
};
const weeklySlotToLocal = (slot, reference = /* @__PURE__ */ new Date()) => {
	const { start, duration } = toWeekMinutes(slot);
	return fromWeekMinutes(start - reference.getTimezoneOffset(), duration);
};
const weeklySlotToUtc = (slot, reference = /* @__PURE__ */ new Date()) => {
	const { start, duration } = toWeekMinutes(slot);
	if (duration <= 0) return null;
	const utcStart = start + reference.getTimezoneOffset();
	if (mod(utcStart, MINUTES_PER_DAY) + duration >= MINUTES_PER_DAY) return null;
	return fromWeekMinutes(utcStart, duration);
};
const extractEnum = (allEnum, backendOne = false) => {
	return Object.keys(allEnum).filter((k) => typeof allEnum[k] === "number").map((key) => {
		return {
			value: allEnum[key],
			name: key
		};
	}).filter((item) => backendOne ? item.value !== 0 : true);
};
const newGuid = () => {
	return s4() + s4() + "-" + s4() + "-" + s4() + "-" + s4() + "-" + s4() + s4() + s4();
};
const newId = () => {
	return Math.floor(Math.random() * 1e6 + 1);
};
const sameGuid = (a, b) => {
	if (!a || !b) return false;
	return normalizeGuid(a) === normalizeGuid(b);
};
const normalizeGuid = (guid) => {
	return guid.replace(/-/g, "").toLowerCase();
};
const s4 = () => {
	return Math.floor((1 + Math.random()) * 65536).toString(16).substring(1);
};
const octetsToMo = (octets) => {
	return octets / 1048576;
};
const extractExtension = (name) => {
	var parties = name.split(".");
	return parties[parties.length - 1];
};
const getBase64FromFile = (file) => {
	return new Promise((resolve, reject) => {
		const reader = new FileReader();
		reader.onloadend = () => {
			if (reader.result) resolve(reader.result.toString());
			reject(null);
		};
		reader.readAsDataURL(file);
	});
};
const getBlobImage = async (base64) => {
	const blob = await fetch(base64).then((res) => res.blob());
	return await compressImage(blob);
};
const compressImage = async (blob) => {
	return new Promise((resolve, reject) => {
		new Compressor(blob, {
			quality: .4,
			convertSize: 1e6,
			success: (blob) => {
				resolve(blob);
			},
			error: (error) => {
				reject(error);
			}
		});
	});
};
const downloadFile = (url, filename) => {
	const a = document.createElement("a");
	a.href = url;
	a.download = filename ?? url.split("/").pop() ?? "download";
	a.target = "_blank";
	a.rel = "noopener noreferrer";
	document.body.appendChild(a);
	a.click();
	document.body.removeChild(a);
};
const canTakePhoto = async () => {
	if (Capacitor.isNativePlatform()) return true;
	if (typeof navigator === "undefined" || !navigator.mediaDevices?.enumerateDevices) return false;
	try {
		return (await navigator.mediaDevices.enumerateDevices()).some((device) => device.kind === "videoinput");
	} catch {
		return false;
	}
};
const pickImages = async () => {
	const gallery = await Camera.pickImages({ quality: 60 });
	const pics = [];
	for (let pic of gallery.photos) {
		const file = {
			file: await pathToFile(pic),
			localUrl: pic.webPath
		};
		if (!file.file) continue;
		pics.push(file);
	}
	return pics;
};
const takePhoto = async (source = CameraSource.Prompt) => {
	const photo = await Camera.getPhoto({
		quality: 60,
		resultType: CameraResultType.Uri,
		source
	});
	const file = {
		file: await pathToFile(photo),
		localUrl: photo.webPath ?? null
	};
	if (!file.file) return null;
	return file;
};
const pathToFile = async (pic) => {
	if (!pic.webPath) return null;
	const response = await fetch(pic.webPath);
	const blob = await compressImage(await response.blob());
	return new File([blob], newGuid(), { type: blob.type });
};
const determineNewHeight = (originalHeight, originalWidth, newWidth) => {
	return originalHeight / originalWidth * newWidth;
};
const determineNewWidth = (originalWidth, originalHeight, newHeight) => {
	return originalWidth / originalHeight * newHeight;
};
const determineNewSize = (originalHeight, originalWidth, newWidth, newHeight) => {
	if (newHeight < originalHeight || newWidth < originalWidth) {
		var ratio = Math.min(newWidth / originalWidth, newHeight / originalHeight);
		return {
			width: originalWidth * ratio,
			height: originalHeight * ratio
		};
	}
	return {
		width: originalWidth,
		height: originalHeight
	};
};
const searchOptions = {
	replacement: " ",
	lower: true,
	trim: true
};
const search = (array, term) => {
	const searchTerm = slugify(term, searchOptions);
	for (let item of array) if (slugify(item, searchOptions).includes(searchTerm)) return true;
	return false;
};
const sendMail = (mail) => {
	window.open(`mailto:${mail}`);
};
const isValidEmail = (email) => {
	return /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email);
};
const openMap = (query) => {
	window.open(`https://www.google.com/maps/search/?api=1&query=${query}`);
};
const createRange = (number) => {
	return new Array(number).fill(0).map((n, index) => index + 1);
};
const roundToDecimal = (number, precision) => {
	return Math.round(number * Math.pow(10, precision)) / Math.pow(10, precision);
};
const percentage = (partialValue, totalValue) => {
	return 100 * partialValue / totalValue;
};
const parseNumber = (raw) => {
	if (!raw) return null;
	const value = Number(raw);
	return Number.isFinite(value) ? value : null;
};
const isPositive = (value) => {
	return isNonNullable(value) && value > 0;
};
const centsToEuros = (cents) => {
	return (cents ?? 0) / 100;
};
const vatIncludedCents = (totalCents, vatRate) => {
	return Math.round(totalCents * vatRate / (100 + vatRate));
};
const excludingVatCents = (totalCents, vatRate) => {
	return totalCents - vatIncludedCents(totalCents, vatRate);
};
const getCivilityIcon = (civility) => {
	if (!civility) return null;
	switch (civility) {
		case Civility.Dear: return TaIconType.Profile;
		case Civility.Madame: return TaIconType.Women;
		case Civility.Sir: return TaIconType.Men;
		default: return null;
	}
};
const getCivility = (person) => {
	return person.naming && Object.prototype.hasOwnProperty.call(person.naming, "civility") ? person.naming.civility : null;
};
const fullName = (naming) => {
	return `${naming?.firstname} ${naming?.lastname}`;
};
const call = (phoneNumber) => {
	window.open(`tel:${phoneNumber}`);
};
const sort = (array, options) => {
	if (!options) return array;
	return array.sort((a, b) => {
		return compare(a[options.active], b[options.active], options.direction === "asc");
	});
};
const getFileExtension = (filePath) => {
	switch ((getFullFileNameFromUrl(filePath)?.split(/[?#]/)[0] ?? null)?.split(".").pop()?.toLowerCase() || null) {
		case "pdf": return EFileExtension.PDF;
		case "doc":
		case "docx": return EFileExtension.Word;
		case "xls":
		case "xlsx": return EFileExtension.Excel;
		case "jpg":
		case "jpeg":
		case "png":
		case "gif":
		case "webp":
		case "avif":
		case "bmp":
		case "svg":
		case "heic": return EFileExtension.Image;
	}
	return EFileExtension.Unknown;
};
const getFullFileNameFromUrl = (url) => {
	return url.split("/").pop() || null;
};
const trigram = (name) => {
	if (!name) return "";
	if (name.length < 4) return name;
	return (name[0] + name[2] + name[3]).toUpperCase();
};
const capitalizeFirstLetter = (value) => {
	if (value.length === 0) return value;
	return value.charAt(0).toUpperCase() + value.slice(1);
};
const convertToNumber = (values) => values?.map((value) => Number(value)) || [];
const isURL = (str) => {
	return !!/^https?:\/\//.test(str);
};
const copyTextToClipboard = async (text, success, error) => {
	try {
		await navigator.clipboard.writeText(text);
		success("ui.clipboard.success");
	} catch (err) {
		error("ui.clipboard.error");
	}
};
const openExternalUrl = (url) => {
	window.open(url);
};
const _stylesheetPromises = /* @__PURE__ */ new Map();
const loadStylesheet = (id, href) => {
	const cached = _stylesheetPromises.get(id);
	if (cached) return cached;
	if (document.getElementById(id)) {
		const resolved = Promise.resolve();
		_stylesheetPromises.set(id, resolved);
		return resolved;
	}
	const promise = new Promise((resolve, reject) => {
		const link = document.createElement("link");
		link.id = id;
		link.rel = "stylesheet";
		link.href = href;
		link.onload = () => resolve();
		link.onerror = () => reject(/* @__PURE__ */ new Error(`Failed to load stylesheet: ${href}`));
		document.head.appendChild(link);
	});
	_stylesheetPromises.set(id, promise);
	return promise;
};
function getModifiedValues(current, initial) {
	return Object.keys(current).reduce((result, key) => {
		const typedKey = key;
		if (current[typedKey] !== initial[typedKey]) result[typedKey] = current[typedKey];
		return result;
	}, {});
}
var HorizontalScroll = class {
	constructor(element) {
		this._isDown = false;
		this.mouseDown = (event) => {
			this._isDown = true;
			this._startX = event.pageX - this._elementRef.offsetLeft;
			this._scrollLeft = this._elementRef.scrollLeft;
		};
		this.mouseLeft = () => {
			this._isDown = false;
		};
		this.mouseMove = (event) => {
			if (!this._isDown) return;
			event.preventDefault();
			const walk = event.pageX - this._elementRef.offsetLeft - this._startX;
			this._elementRef.scrollLeft = this._scrollLeft - walk;
		};
		this._elementRef = element;
		this._elementRef.addEventListener("mousedown", this.mouseDown);
		this._elementRef.addEventListener("mousemove", this.mouseMove);
		this._elementRef.addEventListener("mouseleave", this.mouseLeft);
		this._elementRef.addEventListener("mouseup", this.mouseLeft);
	}
};
var ModalState = class {
	constructor() {
		this.open = signal(false, ...ngDevMode ? [{ debugName: "open" }] : /* istanbul ignore next */ []);
		this.input = signal(null, ...ngDevMode ? [{ debugName: "input" }] : /* istanbul ignore next */ []);
		this.output = signal(null, ...ngDevMode ? [{ debugName: "output" }] : /* istanbul ignore next */ []);
	}
	asked(input) {
		this.input.set(input);
		this.output.set(null);
		this.open.set(true);
	}
	completed(output) {
		this.output.set(output);
		this.open.set(false);
	}
	dismissed() {
		this.open.set(false);
	}
};
var TaAddressLookupService = class TaAddressLookupService {
	constructor() {
		this._http = inject(HttpClient);
		this._baseUrl = "https://public.opendatasoft.com/api/explore/v2.1/catalog/datasets/geonames-postal-code/exports/json";
		this._cache = /* @__PURE__ */ new Map();
	}
	getCountryPostalCodes(country) {
		const code = country?.trim().toUpperCase();
		if (!code) return of([]);
		const cached = this._cache.get(code);
		if (cached) return cached;
		const request = this._http.get(this._baseUrl, { params: {
			select: "postal_code,place_name",
			where: `country_code="${code}"`
		} }).pipe(map$1((records) => this._mapRecords(records, code)), catchError(() => of([])), shareReplay(1));
		this._cache.set(code, request);
		return request;
	}
	_mapRecords(records, country) {
		const localities = (records ?? []).filter((record) => !!record.postal_code && !!record.place_name).map((record) => ({
			city: record.place_name ?? "",
			country,
			latitude: record.latitude ?? null,
			longitude: record.longitude ?? null,
			zipCode: record.postal_code ?? ""
		}));
		const seen = /* @__PURE__ */ new Set();
		const unique = localities.filter((locality) => {
			const key = `${locality.zipCode}__${locality.city}`;
			if (seen.has(key)) return false;
			seen.add(key);
			return true;
		});
		unique.sort((a, b) => a.zipCode.localeCompare(b.zipCode) || a.city.localeCompare(b.city));
		return unique;
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaAddressLookupService,
			deps: [],
			target: i0.ɵɵFactoryTarget.Injectable
		});
	}
	static {
		this.ɵprov = i0.ɵɵngDeclareInjectable({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaAddressLookupService,
			providedIn: "root"
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: TaAddressLookupService,
	decorators: [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}]
});
var TaReadOnlyContextService = class TaReadOnlyContextService {
	constructor() {
		this._readonly$ = new BehaviorSubject(false);
		this.isReadOnly$ = this._readonly$.asObservable();
	}
	setReadonly(value) {
		this._readonly$.next(value);
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaReadOnlyContextService,
			deps: [],
			target: i0.ɵɵFactoryTarget.Injectable
		});
	}
	static {
		this.ɵprov = i0.ɵɵngDeclareInjectable({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaReadOnlyContextService,
			providedIn: "root"
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: TaReadOnlyContextService,
	decorators: [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}]
});
const isMinimizedKey = "isMinimizedMenu";
var TaSharedMenuService = class TaSharedMenuService {
	constructor() {
		this.isMinimized$ = new BehaviorSubject(localStorage.getItem(isMinimizedKey) === "1");
		this.isMinimized$.pipe(takeUntilDestroyed()).subscribe((isMinimized) => localStorage.setItem(isMinimizedKey, isMinimized ? "1" : "0"));
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaSharedMenuService,
			deps: [],
			target: i0.ɵɵFactoryTarget.Injectable
		});
	}
	static {
		this.ɵprov = i0.ɵɵngDeclareInjectable({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaSharedMenuService,
			providedIn: "root"
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: TaSharedMenuService,
	decorators: [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}],
	ctorParameters: () => []
});
const LOCAL = "config_local";
const APPLICATION_CONFIG = new InjectionToken("config_application");
const DEFAULT_USER_LANGUAGE = new InjectionToken("default_user_language");
const TA_BEFORE_LOGOUT = new InjectionToken("ta_before_logout");
function runBeforeLogoutHooks(hooks, timeoutMs = 3e3) {
	if (hooks.length === 0) return Promise.resolve();
	const all = Promise.allSettled(hooks.map((hook) => Promise.resolve().then(() => hook())));
	const timeout = new Promise((resolve) => setTimeout(resolve, timeoutMs));
	return Promise.race([all, timeout]).then(() => void 0);
}
const TA_ANALYTICS_MASKED_ZONE_SELECTOR = "[data-ph-mask]";
const asterisks = (value) => value.replace(/\S/g, "*");
const EMAIL = /[^\s@<>()[\]"',;:]+@[^\s@<>()[\]"',;:]+\.[a-z]{2,}/gi;
const IBAN = /\b[A-Z]{2}\d{2}(?:[ \u00a0]?[A-Z0-9]{4}){2,7}(?:[ \u00a0]?[A-Z0-9]{1,4})?\b/g;
const STRUCTURED_COMMUNICATION = /\+{3}\s?\d{3}\/\d{4}\/\d{5}\s?\+{3}/g;
const SPACE = "[\\s\\u00a0\\u202f.']";
const AMOUNT_WITH_CURRENCY = new RegExp(`(?:[-−+]\\s?)?(?:€|EUR)\\s?[-−]?\\d(?:\\d|${SPACE}\\d|[,.]\\d)*|(?:[-−+]\\s?)?\\d(?:\\d|${SPACE}\\d|[,.]\\d)*\\s?(?:€|EUR)`, "gi");
const DECIMAL_AMOUNT = new RegExp(`(?<![\\d/])[-−]?\\d{1,3}(?:${SPACE}?\\d{3})*[,.]\\d{2}(?![\\d/])`, "g");
const PHONE_CANDIDATE = /(?:\+|\b0)[\d\s\u00a0()./-]{7,}\d/g;
const DATE_LIKE = /^\d{1,2}[./-]\d{1,2}[./-]\d{2,4}$/;
const NAME_TOKEN = /[\p{L}][\p{L}'’]*/gu;
function maskPhones(text) {
	return text.replace(PHONE_CANDIDATE, (match) => {
		const digits = match.replace(/\D/g, "").length;
		if (digits < 9 || digits > 15 || DATE_LIKE.test(match.trim())) return match;
		return asterisks(match);
	});
}
const PARTICLES = /* @__PURE__ */ new Set([
	"de",
	"du",
	"des",
	"la",
	"le",
	"les",
	"van",
	"von",
	"der",
	"den",
	"het",
	"ten",
	"ter",
	"el",
	"al",
	"di",
	"da",
	"dos",
	"del",
	"y",
	"et",
	"mc",
	"st"
]);
const MAX_NAMES = 5e4;
const names = /* @__PURE__ */ new Set();
function registerSensitiveName(value, skipFirst = false) {
	const tokens = value.match(NAME_TOKEN) ?? [];
	for (const token of skipFirst ? tokens.slice(1) : tokens) {
		if (names.size >= MAX_NAMES) return;
		const key = token.toLocaleLowerCase();
		if (key.length >= 2 && !PARTICLES.has(key)) names.add(key);
	}
}
function clearSensitiveNames() {
	names.clear();
}
const LAST_NAME_KEY = /^(last_?name|surname|family_?name|nom)$/i;
const FULL_NAME_KEY = /(full_?name|display_?name|(?:tenant|owner|landlord|author|member|person|contact|user|sender|recipient|reviewer|visitor|applicant|guardian|beneficiary)_?name)$/i;
const MAX_DEPTH = 12;
const MAX_NODES = 1e5;
function collectSensitiveNames(body) {
	let visited = 0;
	const walk = (value, depth) => {
		if (depth > MAX_DEPTH || ++visited > MAX_NODES || !value || typeof value !== "object") return;
		if (Array.isArray(value)) {
			for (const item of value) walk(item, depth + 1);
			return;
		}
		for (const [key, child] of Object.entries(value)) if (typeof child === "string") {
			if (LAST_NAME_KEY.test(key)) registerSensitiveName(child);
			else if (FULL_NAME_KEY.test(key)) registerSensitiveName(child, true);
		} else if (child && typeof child === "object") walk(child, depth + 1);
	};
	walk(body, 0);
}
function maskNames(text) {
	if (!names.size) return text;
	return text.replace(NAME_TOKEN, (token) => {
		const first = token[0];
		if (first === first.toLocaleLowerCase()) return token;
		return names.has(token.toLocaleLowerCase()) ? asterisks(token) : token;
	});
}
function redactText(text) {
	if (!text.trim()) return text;
	let out = text.replace(EMAIL, asterisks);
	out = out.replace(STRUCTURED_COMMUNICATION, asterisks);
	out = out.replace(IBAN, asterisks);
	out = out.replace(AMOUNT_WITH_CURRENCY, asterisks);
	out = out.replace(DECIMAL_AMOUNT, asterisks);
	out = maskPhones(out);
	return maskNames(out);
}
const TA_ANALYTICS_DEFAULT_HOST = "https://eu.i.posthog.com";
const TA_ANALYTICS_UNMASKED_TEXT_SELECTOR = "nav, label, th, legend, [data-ph-unmask]";
const TA_ANALYTICS_BLOCKED_SELECTOR = "img, picture, video, object, embed, iframe, canvas";
const TA_ANALYTICS_CONFIG = new InjectionToken("ta_analytics_config");
const TOKEN_SEGMENT = /^[A-Za-z0-9_-]{32,}$/;
function sanitizeAnalyticsUrl(value) {
	const [withoutQuery] = value.split(/[?#]/);
	const match = /^([a-z][a-z0-9+.-]*:\/\/[^/]+)?(.*)$/i.exec(withoutQuery);
	return (match?.[1] ?? "") + (match?.[2] ?? "").split("/").map((segment) => TOKEN_SEGMENT.test(segment) ? ":token" : segment).join("/");
}
const URL_KEY = /(url|referrer|pathname|href)$/i;
function sanitizeProperties(props) {
	if (!props) return;
	for (const key of Object.keys(props)) {
		const value = props[key];
		if (typeof value === "string" && URL_KEY.test(key)) props[key] = sanitizeAnalyticsUrl(value);
	}
}
function sanitizeAnalyticsEvent(event) {
	if (!event) return event;
	sanitizeProperties(event.properties);
	sanitizeProperties(event.$set);
	sanitizeProperties(event.$set_once);
	return event;
}
function maskAnalyticsText(text, element) {
	if (element?.closest?.("nav, label, th, legend, [data-ph-unmask]")) return text;
	if (element?.closest?.("[data-ph-mask]")) return text.replace(/\S/g, "*");
	return redactText(text);
}
function hostnameOf(url) {
	try {
		return new URL(url).hostname;
	} catch {
		return null;
	}
}
function analyticsInitConfig(config, isSuspended) {
	const hostnames = (config.apiUrls ?? []).map(hostnameOf).filter((hostname) => !!hostname);
	return {
		api_host: config.host || "https://eu.i.posthog.com",
		defaults: "2026-08-30",
		capture_pageview: "history_change",
		person_profiles: "identified_only",
		persistence: "localStorage",
		capture_exceptions: false,
		mask_all_text: true,
		mask_all_element_attributes: true,
		enable_recording_console_log: false,
		session_recording: {
			maskAllInputs: true,
			maskTextSelector: "*",
			maskTextFn: maskAnalyticsText,
			blockSelector: config.blockSelector || "img, picture, video, object, embed, iframe, canvas",
			recordHeaders: false,
			recordBody: false
		},
		tracing_headers: [...new Set(hostnames)],
		before_send: (event) => isSuspended() ? null : sanitizeAnalyticsEvent(event)
	};
}
const TA_ANALYTICS_CONSENT_KEY = "ta-analytics-consent";
const TA_ANALYTICS_INTERNAL_KEY = "ta-analytics-internal";
const TA_ANALYTICS_OPTOUT_PARAM = "ph_optout";
function readStoredAnalyticsConsent(version) {
	try {
		const raw = localStorage.getItem(TA_ANALYTICS_CONSENT_KEY);
		if (!raw) return null;
		const parsed = JSON.parse(raw);
		if (parsed.version !== version) return null;
		return parsed.choice === "granted" || parsed.choice === "denied" ? parsed.choice : null;
	} catch {
		return null;
	}
}
function storeAnalyticsConsent(choice, version) {
	const stored = {
		choice,
		version,
		at: (/* @__PURE__ */ new Date()).toISOString()
	};
	try {
		localStorage.setItem(TA_ANALYTICS_CONSENT_KEY, JSON.stringify(stored));
	} catch {}
}
function storeAnalyticsInternalDevice(value) {
	try {
		if (value) localStorage.setItem(TA_ANALYTICS_INTERNAL_KEY, "1");
		else localStorage.removeItem(TA_ANALYTICS_INTERNAL_KEY);
	} catch {}
}
function analyticsOptOutParam(search) {
	const value = new URLSearchParams(search).get(TA_ANALYTICS_OPTOUT_PARAM);
	if (value === "1") return true;
	if (value === "0") return false;
	return null;
}
function readAnalyticsInternalDevice(search) {
	const param = analyticsOptOutParam(search);
	if (isNonNullable(param)) {
		storeAnalyticsInternalDevice(param);
		return param;
	}
	try {
		return localStorage.getItem(TA_ANALYTICS_INTERNAL_KEY) === "1";
	} catch {
		return false;
	}
}
async function analyticsEmailHash(email) {
	const bytes = new TextEncoder().encode(email.trim().toLowerCase());
	const digest = await crypto.subtle.digest("SHA-256", bytes);
	return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}
async function isInternalAnalyticsEmail(email, hashes) {
	if (!email || !hashes.length || !globalThis.crypto?.subtle) return false;
	try {
		return hashes.includes(await analyticsEmailHash(email));
	} catch {
		return false;
	}
}
const TA_ANALYTICS_LOADER = new InjectionToken("ta_analytics_loader", { factory: () => () => import("posthog-js").then((module) => module.default) });
var TaAnalyticsService = class TaAnalyticsService {
	constructor() {
		this._config = inject(TA_ANALYTICS_CONFIG, { optional: true });
		this._document = inject(DOCUMENT);
		this._loader = inject(TA_ANALYTICS_LOADER);
		this._consentVersion = this._config?.consentVersion ?? 1;
		this._consent = signal(readStoredAnalyticsConsent(this._consentVersion), ...ngDevMode ? [{ debugName: "_consent" }] : /* istanbul ignore next */ []);
		this._internalDevice = signal(readAnalyticsInternalDevice(this._document.defaultView?.location?.search ?? ""), ...ngDevMode ? [{ debugName: "_internalDevice" }] : /* istanbul ignore next */ []);
		this._client = null;
		this._loading = null;
		this._identity = null;
		this._context = {};
		this._suspended = false;
		this.consent = this._consent.asReadonly();
		this.internalDevice = this._internalDevice.asReadonly();
		this.available = computed(() => !!this._config?.key && !this._internalDevice(), ...ngDevMode ? [{ debugName: "available" }] : /* istanbul ignore next */ []);
		this.consentPending = computed(() => this.available() && !isNonNullable(this._consent()), ...ngDevMode ? [{ debugName: "consentPending" }] : /* istanbul ignore next */ []);
		this.collecting = computed(() => this.available() && this._consent() === "granted", ...ngDevMode ? [{ debugName: "collecting" }] : /* istanbul ignore next */ []);
	}
	start() {
		this._sync();
	}
	setConsent(choice) {
		storeAnalyticsConsent(choice, this._consentVersion);
		this._consent.set(choice);
		this._sync();
	}
	setInternalDevice(value) {
		storeAnalyticsInternalDevice(value);
		this._internalDevice.set(value);
		this._sync();
	}
	async excludeInternalAccount(email) {
		if (!await isInternalAnalyticsEmail(email, this._config?.internalAccountHashes ?? [])) return false;
		this.setInternalDevice(true);
		return true;
	}
	identify(id, props) {
		if (this._identity?.id === id) return;
		this._identity = {
			id,
			props
		};
		this._active()?.identify(id, props);
	}
	setContext(props) {
		this._context = {
			...this._context,
			...props
		};
		this._client?.register(props);
	}
	capture(event, props) {
		this._active()?.capture(event, props);
	}
	reset() {
		this._identity = null;
		this._context = {};
		clearSensitiveNames();
		if (this._client) {
			this._client.reset();
			this._registerApp(this._client);
		}
	}
	suspend(value) {
		if (this._suspended === value) return;
		this._suspended = value;
		if (!this._client || !this.collecting()) return;
		if (value) this._client.stopSessionRecording();
		else this._applyState();
	}
	captureException(error, props) {
		try {
			this._active()?.captureException(error instanceof Error ? error : new Error(String(error)), props);
		} catch {}
	}
	replayUrl() {
		try {
			return this._active()?.get_session_replay_url({
				withTimestamp: true,
				timestampLookBack: 60
			});
		} catch {
			return;
		}
	}
	_active() {
		return this._client && !this._suspended && this.collecting() ? this._client : null;
	}
	_sync() {
		if (!this._config?.key) return;
		if (this._internalDevice() || this._consent() === "denied") this._stop();
		else if (this._consent() === "granted") this._resume();
	}
	_resume() {
		if (this._client) {
			this._client.opt_in_capturing();
			this._applyState();
			return;
		}
		this._load();
	}
	_stop() {
		if (!this._client) return;
		this._client.stopSessionRecording();
		this._client.opt_out_capturing();
		this._client.reset();
	}
	_load() {
		const config = this._config;
		if (!config) return Promise.resolve(null);
		this._loading ??= this._loader().then((posthog) => {
			posthog.init(config.key, analyticsInitConfig(config, () => this._suspended));
			this._registerApp(posthog);
			this._client = posthog;
			if (this.collecting()) this._applyState();
			else this._stop();
			return posthog;
		}).catch(() => {
			this._loading = null;
			return null;
		});
		return this._loading;
	}
	_registerApp(client) {
		client.register({
			app: this._config?.app ?? "",
			app_version: this._config?.appVersion ?? "",
			...this._config?.environment ? { environment: this._config.environment } : {}
		});
	}
	_applyState() {
		const client = this._client;
		if (!client) return;
		if (Object.keys(this._context).length) client.register(this._context);
		if (this._suspended) {
			client.stopSessionRecording();
			return;
		}
		if (this._identity) client.identify(this._identity.id, this._identity.props);
		client.startSessionRecording();
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaAnalyticsService,
			deps: [],
			target: i0.ɵɵFactoryTarget.Injectable
		});
	}
	static {
		this.ɵprov = i0.ɵɵngDeclareInjectable({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaAnalyticsService,
			providedIn: "root"
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: TaAnalyticsService,
	decorators: [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}]
});
const DEDUP_WINDOW_MS = 1e4;
const MAX_REPORTS_PER_MINUTE = 20;
const MINUTE_MS = 6e4;
function unwrap(error) {
	return error && typeof error === "object" && "rejection" in error ? error.rejection : error;
}
function signatureOf(error) {
	if (error instanceof Error) return `${error.name}:${error.message}`;
	return String(error);
}
var TaAnalyticsErrorHandler = class TaAnalyticsErrorHandler extends ErrorHandler {
	constructor() {
		super(...arguments);
		this._analytics = inject(TaAnalyticsService);
		this._lastSeen = /* @__PURE__ */ new Map();
		this._windowStart = 0;
		this._windowCount = 0;
	}
	handleError(error) {
		super.handleError(error);
		try {
			this._report(unwrap(error));
		} catch {}
	}
	_report(error) {
		const now = Date.now();
		const signature = signatureOf(error);
		const last = this._lastSeen.get(signature);
		this._lastSeen.set(signature, now);
		if (isNonNullable(last) && now - last < DEDUP_WINDOW_MS) return;
		if (now - this._windowStart > MINUTE_MS) {
			this._windowStart = now;
			this._windowCount = 0;
			this._lastSeen.clear();
			this._lastSeen.set(signature, now);
		}
		if (++this._windowCount > MAX_REPORTS_PER_MINUTE) return;
		this._analytics.captureException(error);
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaAnalyticsErrorHandler,
			deps: null,
			target: i0.ɵɵFactoryTarget.Injectable
		});
	}
	static {
		this.ɵprov = i0.ɵɵngDeclareInjectable({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaAnalyticsErrorHandler
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: TaAnalyticsErrorHandler,
	decorators: [{ type: Injectable }]
});
function provideAnalytics(config) {
	return makeEnvironmentProviders([
		{
			provide: TA_ANALYTICS_CONFIG,
			useValue: config
		},
		{
			provide: ErrorHandler,
			useClass: TaAnalyticsErrorHandler
		},
		provideEnvironmentInitializer(() => inject(TaAnalyticsService).start())
	]);
}
const taAnalyticsRedactionInterceptor = (req, next) => {
	const analytics = inject(TaAnalyticsService);
	return next(req).pipe(tap((event) => {
		if (!(event instanceof HttpResponse) || !event.body || typeof event.body !== "object") return;
		if (!analytics.collecting()) return;
		try {
			collectSensitiveNames(event.body);
		} catch {}
	}));
};
export { APPLICATION_CONFIG, BreakpointDetection, Breakpoints, COUNTRY_CODES, Civility, Culture, DEFAULT_USER_LANGUAGE, DndDirective, EFileExtension, FileSizePipe, HorizontalScroll, JoinPipe, LOCAL, LetDirective, ModalState, ObjectKeys, ObjectKeysReOrder, OnRenderDirective, PluralTranslatePipe, TaReadOnlyContextService as ReadOnlyContextService, TaReadOnlyContextService, RequestState, SafePipe, StopPropagationDirective, SubscriberHandler, TA_ANALYTICS_BLOCKED_SELECTOR, TA_ANALYTICS_CONFIG, TA_ANALYTICS_CONSENT_KEY, TA_ANALYTICS_DEFAULT_HOST, TA_ANALYTICS_INTERNAL_KEY, TA_ANALYTICS_LOADER, TA_ANALYTICS_MASKED_ZONE_SELECTOR, TA_ANALYTICS_OPTOUT_PARAM, TA_ANALYTICS_UNMASKED_TEXT_SELECTOR, TA_BEFORE_LOGOUT, TaAbstractComponent, TaAddressLookupService, TaAnalyticsErrorHandler, TaAnalyticsService, TaBaseComponent, TaBaseModal, TaBasePage, TaSharedMenuService, TaTestIdDirective, TemporaryFile, TypedTemplateDirective, WEEK_DAYS_FROM_MONDAY, WEEK_DAY_LABELS, addDays, analyticsEmailHash, analyticsInitConfig, analyticsOptOutParam, call, canTakePhoto, capitalizeFirstLetter, centsToEuros, clearSensitiveNames, collectSensitiveNames, compare, compareHour, compareObjectsByKeys, compressImage, convertToNumber, copyTextToClipboard, createRange, determineNewHeight, determineNewSize, determineNewWidth, diffInHourAndMinutes, downloadFile, excludingVatCents, extractEnum, extractExtension, filterNonNullableItems, formatMinutesToTime, fullName, getBase64FromFile, getBlobImage, getCivility, getCivilityIcon, getCountryList, getCountryName, getFileExtension, getFullFileNameFromUrl, getModifiedValues, getPropertyTypes, getUniqueArray, getUniqueValues, hasUpcomingOffsetShift, isArray, isInternalAnalyticsEmail, isLight, isNonNullable, isNotEmptyObject, isObject, isPositive, isStrictISODateString, isURL, isValidEmail, keepUniqueObjectByProperty, loadStylesheet, localDayKey, maskAnalyticsText, merge, newGuid, newId, normalizeGuid, octetsToMo, openExternalUrl, openMap, parseNumber, parseTimeToMinutes, pathToFile, percentage, pickImages, provideAnalytics, readAnalyticsInternalDevice, readStoredAnalyticsConsent, redactText, registerSensitiveName, removeElement, removeElementsWithSameProperty, removeObjectKeys, resolveCountryCode, roundToDecimal, runBeforeLogoutHooks, s4, sameGuid, sanitizeAnalyticsEvent, sanitizeAnalyticsUrl, search, sendMail, sort, startOfLocalWeek, storeAnalyticsConsent, storeAnalyticsInternalDevice, taAnalyticsRedactionInterceptor, takePhoto, toArray, toLocalDate, toLocalDateString, toUtcDate, trigram, vatIncludedCents, weeklySlotToLocal, weeklySlotToUtc };

//# sourceMappingURL=ta-utils.mjs.map