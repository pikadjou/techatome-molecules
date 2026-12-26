import * as i0 from "@angular/core";
import { ChangeDetectionStrategy, Component, InjectionToken, computed, effect, inject, signal } from "@angular/core";
import { NgComponentOutlet } from "@angular/common";
import { toSignal } from "@angular/core/rxjs-interop";
import { ActivatedRoute } from "@angular/router";
import { map } from "rxjs";
const TA_HARNESS_CASES = new InjectionToken("TA_HARNESS_CASES");
function provideHarnessCases(cases) {
	return {
		provide: TA_HARNESS_CASES,
		useValue: cases
	};
}
var TaHarnessComponent = class TaHarnessComponent {
	constructor() {
		this._cases = inject(TA_HARNESS_CASES);
		this._caseId = toSignal(inject(ActivatedRoute).paramMap.pipe(map((params) => params.get("caseId") ?? "")), { initialValue: "" });
		this._case = computed(() => this._cases.find((c) => c.id === this._caseId()) ?? null, ...ngDevMode ? [{ debugName: "_case" }] : /* istanbul ignore next */ []);
		this._lazy = signal(null, ...ngDevMode ? [{ debugName: "_lazy" }] : /* istanbul ignore next */ []);
		this.component = computed(() => {
			const found = this._case();
			if (!found) return null;
			if (found.component) return found.component;
			const lazy = this._lazy();
			return lazy?.id === found.id ? lazy.component : null;
		}, ...ngDevMode ? [{ debugName: "component" }] : /* istanbul ignore next */ []);
		this.notFound = computed(() => this._case() === null, ...ngDevMode ? [{ debugName: "notFound" }] : /* istanbul ignore next */ []);
		this.loadFailed = computed(() => {
			const found = this._case();
			const lazy = this._lazy();
			return !!found && !found.component && lazy?.id === found.id && lazy.component === null;
		}, ...ngDevMode ? [{ debugName: "loadFailed" }] : /* istanbul ignore next */ []);
		effect(() => {
			const found = this._case();
			if (!found || found.component) return;
			const id = found.id;
			if (!found.load) {
				this._lazy.set({
					id,
					component: null
				});
				return;
			}
			found.load().then((component) => this._lazy.set({
				id,
				component
			})).catch((error) => {
				console.error(`[ta-harness] échec du chargement du cas "${id}"`, error);
				this._lazy.set({
					id,
					component: null
				});
			});
		}, { allowSignalWrites: true });
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaHarnessComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: TaHarnessComponent,
			isStandalone: true,
			selector: "ta-harness",
			ngImport: i0,
			template: `
    @if (this.component(); as cmp) {
      <div data-testid="harness-root">
        <ng-container *ngComponentOutlet="cmp"></ng-container>
      </div>
    } @else if (this.notFound()) {
      <div data-testid="harness-not-found">Case introuvable</div>
    } @else if (this.loadFailed()) {
      <div data-testid="harness-load-error">Échec du chargement du cas</div>
    } @else {
      <div data-testid="harness-loading">Chargement…</div>
    }
  `,
			isInline: true,
			dependencies: [{
				kind: "directive",
				type: NgComponentOutlet,
				selector: "[ngComponentOutlet]",
				inputs: [
					"ngComponentOutlet",
					"ngComponentOutletInputs",
					"ngComponentOutletInjector",
					"ngComponentOutletEnvironmentInjector",
					"ngComponentOutletContent",
					"ngComponentOutletNgModule"
				],
				exportAs: ["ngComponentOutlet"]
			}],
			changeDetection: i0.ChangeDetectionStrategy.OnPush
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: TaHarnessComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-harness",
			imports: [NgComponentOutlet],
			template: `
    @if (this.component(); as cmp) {
      <div data-testid="harness-root">
        <ng-container *ngComponentOutlet="cmp"></ng-container>
      </div>
    } @else if (this.notFound()) {
      <div data-testid="harness-not-found">Case introuvable</div>
    } @else if (this.loadFailed()) {
      <div data-testid="harness-load-error">Échec du chargement du cas</div>
    } @else {
      <div data-testid="harness-loading">Chargement…</div>
    }
  `,
			changeDetection: ChangeDetectionStrategy.OnPush
		}]
	}],
	ctorParameters: () => []
});
function harnessRoutes(basePath = "e2e-harness") {
	return [{
		path: `${basePath}/:caseId`,
		component: TaHarnessComponent
	}];
}
const TA_TESTING_SERVER_CONFIG = new InjectionToken("TA_TESTING_SERVER_CONFIG");
function provideTestingServer(config = {}) {
	return [{
		provide: TA_TESTING_SERVER_CONFIG,
		useValue: config
	}];
}
export { TA_HARNESS_CASES, TA_TESTING_SERVER_CONFIG, TaHarnessComponent, harnessRoutes, provideHarnessCases, provideTestingServer };

//# sourceMappingURL=ta-testing.mjs.map