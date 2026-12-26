/**
 * Generated bundle index. Do not edit.
 */
import { BaseStrapi, HandleComplexRequest, TaBaseStrapiService } from "@ta/server";
import * as i0 from "@angular/core";
import { OnInit } from "@angular/core";
import { TaBaseComponent } from "@ta/utils";
import { InputCheckBox } from "@ta/form-model";
type RichText = RichStructure[];
interface RichStructure {
  type: "paragraph" | "heading";
  level: 1 | 2 | 3 | 4 | 5 | 6;
  children: RichTextChildren[];
}
type RichTextChildren = RichParagraphText | RichParagraphLink;
type RichParagraphText = {
  bold: boolean;
  underline: boolean;
  italic: boolean;
  text: string;
  type: "text";
};
type RichParagraphLink = {
  children: RichParagraphText[];
  type: "link";
  url: string;
};
interface Cms extends BaseStrapi {
  Title: string;
  Description: RichText;
  Tenant: "default" | "reno-energy";
  Type: string;
}
export declare class TaCmsService extends TaBaseStrapiService {
  readonly local: string;
  readonly cmsContents: HandleComplexRequest<Cms>;
  constructor();
  fetchCmsContents$(type: string, tenantId: string): import("rxjs").Observable<Cms>;
  static ɵfac: i0.ɵɵFactoryDeclaration<TaCmsService, never>;
  static ɵprov: i0.ɵɵInjectableDeclaration<any>;
}
export declare class CmsComponent extends TaBaseComponent implements OnInit {
  contentType: import("@angular/core").InputSignal<string>;
  readonly cmsService: TaCmsService;
  private readonly _tenantConfig;
  readonly content$: import("@angular/core").Signal<import("rxjs").Observable<Cms>>;
  constructor();
  ngOnInit(): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<CmsComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<CmsComponent, "ta-cms", never, {
    "contentType": {
      "alias": "contentType";
      "required": true;
      "isSignal": true;
    };
  }, {}, never, never, true, never>;
}
interface Sale extends BaseStrapi {
  Content: RichText;
}
declare class TaSaleService extends TaBaseStrapiService {
  readonly local: string;
  readonly saleContents: HandleComplexRequest<Sale>;
  constructor();
  fetchSaleContents$(tenantId: string): import("rxjs").Observable<Sale>;
  static ɵfac: i0.ɵɵFactoryDeclaration<TaSaleService, never>;
  static ɵprov: i0.ɵɵInjectableDeclaration<any>;
}
export declare class SaleComponent extends TaBaseComponent implements OnInit {
  acceptation: import("@angular/core").OutputEmitterRef<boolean>;
  readonly saleService: TaSaleService;
  private readonly _tenantConfig;
  checkbox: InputCheckBox;
  readonly content$: import("@angular/core").Signal<import("rxjs").Observable<Sale>>;
  constructor();
  ngOnInit(): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<SaleComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<SaleComponent, "ta-sale", never, {}, {
    "acceptation": "acceptation";
  }, never, never, true, never>;
}
export {};