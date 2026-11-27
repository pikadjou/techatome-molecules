import { AsyncPipe, NgTemplateOutlet } from "@angular/common";
import * as i0 from "@angular/core";
import { Component, Injectable, LOCALE_ID, computed, inject, input, output } from "@angular/core";
import { Apollo_gql, GraphSchema, HandleComplexRequest, TENANT_CONFIG_TOKEN, TaBaseStrapiService, baseStrapiProps } from "@ta/server";
import { EmptyComponent, ErrorComponent, LinkComponent as LinkComponent$1, LoaderComponent, TitleComponent } from "@ta/ui";
import { TaBaseComponent, isNonNullable } from "@ta/utils";
import { filter, map, of } from "rxjs";
import { ToggleComponent } from "@ta/form-input";
import { InputCheckBox } from "@ta/form-model";
const cmsProps = new GraphSchema([
	"Title",
	"Description",
	"Tenant",
	"Type"
].concat(baseStrapiProps));
const saleProps = new GraphSchema(["Content"].concat(baseStrapiProps));
function GET_CMS_CONTENT(type, locale, uid) {
	return {
		query: Apollo_gql`
      query CmsContents($type: String!, $locale: I18NLocaleCode!, $uid: String!) {
        contents(locale: $locale, filters: { Type: { eq: $type }, partner: { UID: { eq: $uid } } } ) {
          data {
            id
            attributes {
              ${cmsProps.get("Title")}
              ${cmsProps.get("Description")}
              ${cmsProps.get("Type")}
              ${cmsProps.get("createdAt")}
              ${cmsProps.get("updatedAt")}
              ${cmsProps.get("publishedAt")}
            }
          }
        }
      }
    `,
		variables: {
			type,
			locale,
			uid
		}
	};
}
function GET_SALE_CONTENT(uid, locale) {
	return {
		query: Apollo_gql`
      query Sale($locale: I18NLocaleCode!, $uid: String!) {
        sales(locale: $locale, filters: { partner: { UID: { eq: $uid } } } ) {
          data {
            id
            attributes {
              ${saleProps.get("Content")}
            }
          }
        }
      }
    `,
		variables: {
			locale,
			uid
		}
	};
}
var TaCmsService = class TaCmsService extends TaBaseStrapiService {
	constructor() {
		super();
		this.local = inject(LOCALE_ID);
		this.cmsContents = new HandleComplexRequest();
	}
	fetchCmsContents$(type, tenantId) {
		return this.cmsContents.fetch(type, this._strapiService.fetchQueryList$(GET_CMS_CONTENT(type, this.local, tenantId), "contents").pipe(map((list) => list[0])));
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaCmsService,
			deps: [],
			target: i0.ɵɵFactoryTarget.Injectable
		});
	}
	static {
		this.ɵprov = i0.ɵɵngDeclareInjectable({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaCmsService,
			providedIn: "root"
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: TaCmsService,
	decorators: [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}],
	ctorParameters: () => []
});
var TextComponent = class TextComponent {
	constructor() {
		this.text = input.required(...ngDevMode ? [{ debugName: "text" }] : /* istanbul ignore next */ []);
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
			selector: "ta-rich-paragraph-text",
			inputs: { text: {
				classPropertyName: "text",
				publicName: "text",
				isSignal: true,
				isRequired: true,
				transformFunction: null
			} },
			ngImport: i0,
			template: "<span\n  [class.is-bold]=\"this.text().bold\"\n  [class.is-underline]=\"this.text().underline\"\n  [class.is-italic]=\"this.text().italic\"\n>\n  {{ this.text().text }}\n</span>\n",
			styles: [".is-bold{font-weight:var(--ta-font-body-md-bold-weight)}.is-underline{text-decoration:underline}.is-italic{font-style:italic}\n"]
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
			selector: "ta-rich-paragraph-text",
			standalone: true,
			template: "<span\n  [class.is-bold]=\"this.text().bold\"\n  [class.is-underline]=\"this.text().underline\"\n  [class.is-italic]=\"this.text().italic\"\n>\n  {{ this.text().text }}\n</span>\n",
			styles: [".is-bold{font-weight:var(--ta-font-body-md-bold-weight)}.is-underline{text-decoration:underline}.is-italic{font-style:italic}\n"]
		}]
	}],
	propDecorators: { text: [{
		type: i0.Input,
		args: [{
			isSignal: true,
			alias: "text",
			required: true
		}]
	}] }
});
var LinkComponent = class LinkComponent {
	constructor() {
		this.link = input.required(...ngDevMode ? [{ debugName: "link" }] : /* istanbul ignore next */ []);
	}
	goTo() {
		window.open(this.link().url);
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
			selector: "ta-rich-paragraph-link",
			inputs: { link: {
				classPropertyName: "link",
				publicName: "link",
				isSignal: true,
				isRequired: true,
				transformFunction: null
			} },
			ngImport: i0,
			template: "@for (entity of this.link().children; track entity) {\n<ta-link (action)=\"this.goTo()\">\n  @switch (entity.type) { @case ('text') {\n  <ta-rich-paragraph-text [text]=\"$any(entity)\"></ta-rich-paragraph-text>\n  } }\n</ta-link>\n}\n",
			styles: ["ta-link{display:inline-block}\n"],
			dependencies: [{
				kind: "component",
				type: LinkComponent$1,
				selector: "ta-link",
				inputs: [
					"state",
					"underline",
					"bold",
					"size",
					"icon"
				],
				outputs: ["action"]
			}, {
				kind: "component",
				type: TextComponent,
				selector: "ta-rich-paragraph-text",
				inputs: ["text"]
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
			selector: "ta-rich-paragraph-link",
			imports: [LinkComponent$1, TextComponent],
			template: "@for (entity of this.link().children; track entity) {\n<ta-link (action)=\"this.goTo()\">\n  @switch (entity.type) { @case ('text') {\n  <ta-rich-paragraph-text [text]=\"$any(entity)\"></ta-rich-paragraph-text>\n  } }\n</ta-link>\n}\n",
			styles: ["ta-link{display:inline-block}\n"]
		}]
	}],
	propDecorators: { link: [{
		type: i0.Input,
		args: [{
			isSignal: true,
			alias: "link",
			required: true
		}]
	}] }
});
var RichTextComponent = class RichTextComponent {
	constructor() {
		this.richText = input.required(...ngDevMode ? [{ debugName: "richText" }] : /* istanbul ignore next */ []);
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: RichTextComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: RichTextComponent,
			isStandalone: true,
			selector: "ta-rich-text",
			inputs: { richText: {
				classPropertyName: "richText",
				publicName: "richText",
				isSignal: true,
				isRequired: true,
				transformFunction: null
			} },
			ngImport: i0,
			template: "@for (rich of this.richText(); track rich) { @switch (rich.type) { @case\n('heading') {\n<ta-title [level]=\"rich.level\">\n  <ng-container\n    [ngTemplateOutlet]=\"textTemplate\" [ngTemplateOutletContext]=\"{ childrenText: rich.children }\"\n  ></ng-container>\n</ta-title>\n} @case ('paragraph') {\n<div class=\"paragraph\">\n  <ng-container\n    [ngTemplateOutlet]=\"textTemplate\" [ngTemplateOutletContext]=\"{ childrenText: rich.children }\"\n  ></ng-container>\n</div>\n} } }\n\n<ng-template\n  #textTemplate\n  let-childrenText=\"childrenText\"\n  [typedTemplate]=\"this.typeToken\"\n>\n  @for (entity of childrenText; track entity) { @switch (entity.type) { @case\n  ('text') {\n  <ta-rich-paragraph-text [text]=\"$any(entity)\"></ta-rich-paragraph-text>\n  } @case ('link') {\n  <ta-rich-paragraph-link [link]=\"$any(entity)\"></ta-rich-paragraph-link>\n  } } }\n</ng-template>\n",
			styles: [".paragraph{font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-default-weight);margin:var(--ta-space-md) 0}\n"],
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
					type: TextComponent,
					selector: "ta-rich-paragraph-text",
					inputs: ["text"]
				},
				{
					kind: "component",
					type: LinkComponent,
					selector: "ta-rich-paragraph-link",
					inputs: ["link"]
				}
			]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: RichTextComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-rich-text",
			imports: [
				NgTemplateOutlet,
				TitleComponent,
				TextComponent,
				LinkComponent
			],
			template: "@for (rich of this.richText(); track rich) { @switch (rich.type) { @case\n('heading') {\n<ta-title [level]=\"rich.level\">\n  <ng-container\n    [ngTemplateOutlet]=\"textTemplate\" [ngTemplateOutletContext]=\"{ childrenText: rich.children }\"\n  ></ng-container>\n</ta-title>\n} @case ('paragraph') {\n<div class=\"paragraph\">\n  <ng-container\n    [ngTemplateOutlet]=\"textTemplate\" [ngTemplateOutletContext]=\"{ childrenText: rich.children }\"\n  ></ng-container>\n</div>\n} } }\n\n<ng-template\n  #textTemplate\n  let-childrenText=\"childrenText\"\n  [typedTemplate]=\"this.typeToken\"\n>\n  @for (entity of childrenText; track entity) { @switch (entity.type) { @case\n  ('text') {\n  <ta-rich-paragraph-text [text]=\"$any(entity)\"></ta-rich-paragraph-text>\n  } @case ('link') {\n  <ta-rich-paragraph-link [link]=\"$any(entity)\"></ta-rich-paragraph-link>\n  } } }\n</ng-template>\n",
			styles: [".paragraph{font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-default-weight);margin:var(--ta-space-md) 0}\n"]
		}]
	}],
	propDecorators: { richText: [{
		type: i0.Input,
		args: [{
			isSignal: true,
			alias: "richText",
			required: true
		}]
	}] }
});
var CmsComponent = class CmsComponent extends TaBaseComponent {
	constructor() {
		super();
		this.contentType = input.required(...ngDevMode ? [{ debugName: "contentType" }] : /* istanbul ignore next */ []);
		this.cmsService = inject(TaCmsService);
		this._tenantConfig = inject(TENANT_CONFIG_TOKEN, { optional: true });
		this.content$ = computed(() => this.cmsService.cmsContents.get$(this.contentType()), ...ngDevMode ? [{ debugName: "content$" }] : /* istanbul ignore next */ []);
	}
	ngOnInit() {
		const tenantId = this._tenantConfig?.tenantId ?? 0;
		this.requestState.asked();
		this._registerSubscription(this.cmsService.fetchCmsContents$(this.contentType(), tenantId.toString()).subscribe({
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
			type: CmsComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: CmsComponent,
			isStandalone: true,
			selector: "ta-cms",
			inputs: { contentType: {
				classPropertyName: "contentType",
				publicName: "contentType",
				isSignal: true,
				isRequired: true,
				transformFunction: null
			} },
			usesInheritance: true,
			ngImport: i0,
			template: "@if (this.content$() | async; as content) {\n<ta-loader [isLoading]=\"this.requestState.isLoading()\">\n  <ta-error\n    [message]=\"this.requestState.getErrorMessage()\"\n    [code]=\"this.requestState.getErrorStatus()\"\n  >\n    <ta-empty [isEmpty]=\"!content\">\n      @if (content) {\n      <ta-title>\n        {{ content.Title }}\n      </ta-title>\n\n      <ta-rich-text [richText]=\"content.Description\"></ta-rich-text>\n      }\n    </ta-empty>\n  </ta-error>\n</ta-loader>\n}\n",
			styles: [""],
			dependencies: [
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
					type: RichTextComponent,
					selector: "ta-rich-text",
					inputs: ["richText"]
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
	type: CmsComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-cms",
			imports: [
				AsyncPipe,
				LoaderComponent,
				ErrorComponent,
				EmptyComponent,
				TitleComponent,
				RichTextComponent
			],
			template: "@if (this.content$() | async; as content) {\n<ta-loader [isLoading]=\"this.requestState.isLoading()\">\n  <ta-error\n    [message]=\"this.requestState.getErrorMessage()\"\n    [code]=\"this.requestState.getErrorStatus()\"\n  >\n    <ta-empty [isEmpty]=\"!content\">\n      @if (content) {\n      <ta-title>\n        {{ content.Title }}\n      </ta-title>\n\n      <ta-rich-text [richText]=\"content.Description\"></ta-rich-text>\n      }\n    </ta-empty>\n  </ta-error>\n</ta-loader>\n}\n"
		}]
	}],
	ctorParameters: () => [],
	propDecorators: { contentType: [{
		type: i0.Input,
		args: [{
			isSignal: true,
			alias: "contentType",
			required: true
		}]
	}] }
});
var TaSaleService = class TaSaleService extends TaBaseStrapiService {
	constructor() {
		super();
		this.local = inject(LOCALE_ID);
		this.saleContents = new HandleComplexRequest();
	}
	fetchSaleContents$(tenantId) {
		return this.saleContents.fetch(tenantId, this._strapiService.fetchQueryList$(GET_SALE_CONTENT(tenantId, this.local), "sales").pipe(map((list) => list[0])));
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaSaleService,
			deps: [],
			target: i0.ɵɵFactoryTarget.Injectable
		});
	}
	static {
		this.ɵprov = i0.ɵɵngDeclareInjectable({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaSaleService,
			providedIn: "root"
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: TaSaleService,
	decorators: [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}],
	ctorParameters: () => []
});
var SaleComponent = class SaleComponent extends TaBaseComponent {
	constructor() {
		super();
		this.acceptation = output();
		this.saleService = inject(TaSaleService);
		this._tenantConfig = inject(TENANT_CONFIG_TOKEN, { optional: true });
		this.checkbox = new InputCheckBox({
			label: "strapi.sale.cguAcceptation",
			toggle: true
		});
		this.content$ = computed(() => {
			if (!this._tenantConfig?.tenantId) return of();
			return this.saleService.saleContents.get$(this._tenantConfig?.tenantId?.toString());
		}, ...ngDevMode ? [{ debugName: "content$" }] : /* istanbul ignore next */ []);
		this.checkbox.createFormControl();
		this._registerSubscription(this.checkbox.changeValue$.pipe(filter(isNonNullable)).subscribe({ next: (value) => this.acceptation.emit(value) }));
	}
	ngOnInit() {
		const tenantId = this._tenantConfig?.tenantId ?? 0;
		this.requestState.asked();
		this._registerSubscription(this.saleService.fetchSaleContents$(tenantId.toString()).subscribe({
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
			type: SaleComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: SaleComponent,
			isStandalone: true,
			selector: "ta-sale",
			outputs: { acceptation: "acceptation" },
			usesInheritance: true,
			ngImport: i0,
			template: "@if (this.content$() | async; as content) {\n<ta-loader [isLoading]=\"this.requestState.isLoading()\">\n  <ta-error\n    [message]=\"this.requestState.getErrorMessage()\"\n    [code]=\"this.requestState.getErrorStatus()\"\n  >\n    <ta-empty [isEmpty]=\"!content\">\n      @if (content) {\n      <ta-rich-text [richText]=\"content.Content\"></ta-rich-text>\n\n      <div class=\"checkbox ta-r\">\n        <ta-input-toggle [input]=\"this.checkbox\"></ta-input-toggle>\n      </div>\n      }\n    </ta-empty>\n  </ta-error>\n</ta-loader>\n}\n",
			styles: [""],
			dependencies: [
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
					type: RichTextComponent,
					selector: "ta-rich-text",
					inputs: ["richText"]
				},
				{
					kind: "component",
					type: ToggleComponent,
					selector: "ta-input-toggle"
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
	type: SaleComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-sale",
			imports: [
				AsyncPipe,
				LoaderComponent,
				ErrorComponent,
				EmptyComponent,
				RichTextComponent,
				ToggleComponent
			],
			template: "@if (this.content$() | async; as content) {\n<ta-loader [isLoading]=\"this.requestState.isLoading()\">\n  <ta-error\n    [message]=\"this.requestState.getErrorMessage()\"\n    [code]=\"this.requestState.getErrorStatus()\"\n  >\n    <ta-empty [isEmpty]=\"!content\">\n      @if (content) {\n      <ta-rich-text [richText]=\"content.Content\"></ta-rich-text>\n\n      <div class=\"checkbox ta-r\">\n        <ta-input-toggle [input]=\"this.checkbox\"></ta-input-toggle>\n      </div>\n      }\n    </ta-empty>\n  </ta-error>\n</ta-loader>\n}\n"
		}]
	}],
	ctorParameters: () => [],
	propDecorators: { acceptation: [{
		type: i0.Output,
		args: ["acceptation"]
	}] }
});
export { CmsComponent, SaleComponent, TaCmsService };

//# sourceMappingURL=ta-cms.mjs.map