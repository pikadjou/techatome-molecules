import * as i0 from "@angular/core";
import { Component, input, viewChild } from "@angular/core";
import Chart from "chart.js/auto";
import deepEqual from "fast-deep-equal";
var BaseChartComponent = class BaseChartComponent {
	constructor() {
		this.labels = input.required(...ngDevMode ? [{ debugName: "labels" }] : /* istanbul ignore next */ []);
		this.datasets = input.required(...ngDevMode ? [{ debugName: "datasets" }] : /* istanbul ignore next */ []);
		this.chartOptions = input({}, ...ngDevMode ? [{ debugName: "chartOptions" }] : /* istanbul ignore next */ []);
		this.chartHeight = input(...ngDevMode ? [void 0, { debugName: "chartHeight" }] : /* istanbul ignore next */ []);
		this.chartCanvas = viewChild.required("chartCanvas", ...ngDevMode ? [{ debugName: "chartCanvas" }] : /* istanbul ignore next */ []);
		this.chart = null;
	}
	ngAfterViewInit() {
		this.createChart();
	}
	ngOnDestroy() {
		this.chart?.destroy();
		this.chart = null;
	}
	ngOnChanges(changes) {
		if (!deepEqual(changes["labels"]?.previousValue, changes["labels"]?.currentValue) || !deepEqual(changes["datasets"]?.previousValue, changes["datasets"]?.currentValue)) this.refreshChart();
	}
	createChart() {
		this.chart = new Chart(this.chartCanvas().nativeElement, {
			type: this.type,
			options: this.chartOptions(),
			data: {
				labels: this.labels(),
				datasets: this.datasets()
			}
		});
	}
	refreshChart() {
		if (!this.chart) return;
		this.chart.data.labels = this.labels();
		this.chart.data.datasets = this.datasets();
		this.chart?.update();
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: BaseChartComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.2.0",
			version: "22.2.6",
			type: BaseChartComponent,
			isStandalone: true,
			selector: "ng-component",
			inputs: {
				labels: {
					classPropertyName: "labels",
					publicName: "labels",
					isSignal: true,
					isRequired: true,
					transformFunction: null
				},
				datasets: {
					classPropertyName: "datasets",
					publicName: "datasets",
					isSignal: true,
					isRequired: true,
					transformFunction: null
				},
				chartOptions: {
					classPropertyName: "chartOptions",
					publicName: "chartOptions",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				chartHeight: {
					classPropertyName: "chartHeight",
					publicName: "chartHeight",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			viewQueries: [{
				propertyName: "chartCanvas",
				first: true,
				predicate: ["chartCanvas"],
				descendants: true,
				isSignal: true
			}],
			usesOnChanges: true,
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
	type: BaseChartComponent,
	decorators: [{
		type: Component,
		args: [{
			standalone: true,
			template: ""
		}]
	}],
	ctorParameters: () => [],
	propDecorators: {
		labels: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "labels",
				required: true
			}]
		}],
		datasets: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "datasets",
				required: true
			}]
		}],
		chartOptions: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "chartOptions",
				required: false
			}]
		}],
		chartHeight: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "chartHeight",
				required: false
			}]
		}],
		chartCanvas: [{
			type: i0.ViewChild,
			args: ["chartCanvas", { isSignal: true }]
		}]
	}
});
var TaChartBarComponent = class TaChartBarComponent extends BaseChartComponent {
	constructor() {
		super();
		this.type = "bar";
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaChartBarComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "14.0.0",
			version: "22.2.6",
			type: TaChartBarComponent,
			isStandalone: true,
			selector: "ta-bar-chart",
			usesInheritance: true,
			ngImport: i0,
			template: "<div class=\"chart-container\" [style.height.px]=\"this.chartHeight()\">\n  <!-- <canvas [attr.id]=\"this.id\"></canvas> -->\n  <canvas #chartCanvas></canvas>\n</div>\n",
			styles: [""]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: TaChartBarComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-bar-chart",
			imports: [],
			template: "<div class=\"chart-container\" [style.height.px]=\"this.chartHeight()\">\n  <!-- <canvas [attr.id]=\"this.id\"></canvas> -->\n  <canvas #chartCanvas></canvas>\n</div>\n"
		}]
	}],
	ctorParameters: () => []
});
var TaChartLineComponent = class TaChartLineComponent extends BaseChartComponent {
	constructor() {
		super();
		this.type = "line";
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaChartLineComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "14.0.0",
			version: "22.2.6",
			type: TaChartLineComponent,
			isStandalone: true,
			selector: "ta-line-chart",
			usesInheritance: true,
			ngImport: i0,
			template: "<div class=\"chart-container\" [style.height.px]=\"this.chartHeight()\">\n  <!-- <canvas [attr.id]=\"this.id\"></canvas> -->\n  <canvas #chartCanvas></canvas>\n</div>\n",
			styles: [""]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: TaChartLineComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-line-chart",
			imports: [],
			template: "<div class=\"chart-container\" [style.height.px]=\"this.chartHeight()\">\n  <!-- <canvas [attr.id]=\"this.id\"></canvas> -->\n  <canvas #chartCanvas></canvas>\n</div>\n"
		}]
	}],
	ctorParameters: () => []
});
var TaChartDoughnutComponent = class TaChartDoughnutComponent extends BaseChartComponent {
	constructor() {
		super();
		this.type = "doughnut";
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaChartDoughnutComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "14.0.0",
			version: "22.2.6",
			type: TaChartDoughnutComponent,
			isStandalone: true,
			selector: "ta-doughnut-chart",
			usesInheritance: true,
			ngImport: i0,
			template: "<div class=\"chart-container\" [style.height.px]=\"this.chartHeight()\">\n  <!-- <canvas [attr.id]=\"this.id\"></canvas> -->\n  <canvas #chartCanvas></canvas>\n</div>\n",
			styles: [""]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: TaChartDoughnutComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-doughnut-chart",
			imports: [],
			template: "<div class=\"chart-container\" [style.height.px]=\"this.chartHeight()\">\n  <!-- <canvas [attr.id]=\"this.id\"></canvas> -->\n  <canvas #chartCanvas></canvas>\n</div>\n"
		}]
	}],
	ctorParameters: () => []
});
var TaChartMixedComponent = class TaChartMixedComponent extends BaseChartComponent {
	constructor() {
		super();
		this.type = "scatter";
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaChartMixedComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "14.0.0",
			version: "22.2.6",
			type: TaChartMixedComponent,
			isStandalone: true,
			selector: "ta-mixed-chart",
			usesInheritance: true,
			ngImport: i0,
			template: "<div class=\"chart-container\" [style.height.px]=\"this.chartHeight()\">\n  <!-- <canvas [attr.id]=\"this.id\"></canvas> -->\n  <canvas #chartCanvas></canvas>\n</div>\n",
			styles: [""]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: TaChartMixedComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-mixed-chart",
			imports: [],
			template: "<div class=\"chart-container\" [style.height.px]=\"this.chartHeight()\">\n  <!-- <canvas [attr.id]=\"this.id\"></canvas> -->\n  <canvas #chartCanvas></canvas>\n</div>\n"
		}]
	}],
	ctorParameters: () => []
});
var TaChartPieComponent = class TaChartPieComponent extends BaseChartComponent {
	constructor() {
		super();
		this.radius = input(...ngDevMode ? [void 0, { debugName: "radius" }] : /* istanbul ignore next */ []);
		this.type = "pie";
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaChartPieComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.1.0",
			version: "22.2.6",
			type: TaChartPieComponent,
			isStandalone: true,
			selector: "ta-pie-chart",
			inputs: { radius: {
				classPropertyName: "radius",
				publicName: "radius",
				isSignal: true,
				isRequired: false,
				transformFunction: null
			} },
			usesInheritance: true,
			ngImport: i0,
			template: "<div class=\"chart-container\" [style.height.px]=\"this.chartHeight()\">\n  <!-- <canvas [attr.id]=\"this.id\"></canvas> -->\n  <canvas #chartCanvas></canvas>\n</div>\n",
			styles: [""]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: TaChartPieComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-pie-chart",
			imports: [],
			template: "<div class=\"chart-container\" [style.height.px]=\"this.chartHeight()\">\n  <!-- <canvas [attr.id]=\"this.id\"></canvas> -->\n  <canvas #chartCanvas></canvas>\n</div>\n"
		}]
	}],
	ctorParameters: () => [],
	propDecorators: { radius: [{
		type: i0.Input,
		args: [{
			isSignal: true,
			alias: "radius",
			required: false
		}]
	}] }
});
const ChartColors = {
	blue900: "#1f2245",
	blue800: "#172aa5",
	blue700: "#3c54e4",
	blue600: "#6b7cea",
	blue500: "#98a6ff",
	blue400: "#cbd3ff",
	blue300: "#e5e9ff",
	blue200: "#f2f4fe",
	blue100: "#f8f9ff",
	blue50: "#ffffff",
	success: "#4CAF50",
	danger: "#F44336",
	warning: "#FFC107",
	info: "#2196F3",
	light: "#F1F1F1",
	dark: "#212121",
	white: "#FFFFFF",
	black: "#000000"
};
export { ChartColors, TaChartBarComponent, TaChartDoughnutComponent, TaChartLineComponent, TaChartMixedComponent, TaChartPieComponent };

//# sourceMappingURL=ta-charts.mjs.map