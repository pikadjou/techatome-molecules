import { AsyncPipe, NgClass, NgTemplateOutlet } from "@angular/common";
import * as i0 from "@angular/core";
import { Component, ElementRef, Injectable, inject, input, output, signal, viewChild } from "@angular/core";
import * as i1 from "@angular/forms";
import { FormGroup, ReactiveFormsModule, TouchedChangeEvent, Validators } from "@angular/forms";
import deepEqual from "fast-deep-equal";
import { BehaviorSubject, distinctUntilChanged, filter, of, switchMap, tap } from "rxjs";
import { ENotificationCode, NotificationInlineComponent } from "@ta/notification";
import { TaLazyTranslationService, TranslatePipe } from "@ta/translation";
import { ButtonComponent, LinkComponent, LoaderComponent, TextComponent, TitleComponent } from "@ta/ui";
import { Culture, StopPropagationDirective, TaAddressLookupService, TaBaseComponent, extractEnum, getCountryList, isNonNullable, resolveCountryCode, toArray } from "@ta/utils";
import { CheckboxComponent, ComponentInputComponent, CultureComponent, DatePickerComponent, DropdownComponent, FormLabelComponent, InputChoicesComponent, InputImageComponent, InputImagesComponent, InputLogoComponent, InputPhoneComponent, InputSchemaComponent, LabelComponent, RadioComponent, RangeSliderComponent, RatingComponent, SliderComponent, SwitchComponent, TaAbstractInputComponent, TextBoxComponent, TextareaComponent, TimePickerComponent, ToggleComponent, UploadComponent, WysiswygComponent } from "@ta/form-input";
import { TranslateService } from "@ngx-translate/core";
import { InputAddress, InputChoices, InputLocality, InputTextBox } from "@ta/form-model";
import { FontIconComponent, LocalIconComponent } from "@ta/icons";
import * as i1$1 from "@angular/material/menu";
import { MatMenuModule } from "@angular/material/menu";
import { Menu, MenuBase } from "@ta/menu";
var TaTranslationForm = class TaTranslationForm extends TaLazyTranslationService {
	constructor() {
		super("form");
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaTranslationForm,
			deps: [],
			target: i0.ɵɵFactoryTarget.Injectable
		});
	}
	static {
		this.ɵprov = i0.ɵɵngDeclareInjectable({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaTranslationForm,
			providedIn: "root"
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: TaTranslationForm,
	decorators: [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}],
	ctorParameters: () => []
});
const DEFAULT_COUNTRY$1 = "BE";
const MAX_RESULTS = 100;
var InputLocalityComponent = class InputLocalityComponent extends TaAbstractInputComponent {
	constructor() {
		super();
		this._choicesRef = viewChild(InputChoicesComponent, ...ngDevMode ? [{ debugName: "_choicesRef" }] : /* istanbul ignore next */ []);
		this._localityItemTpl = viewChild.required("localityItemTpl", ...ngDevMode ? [{ debugName: "_localityItemTpl" }] : /* istanbul ignore next */ []);
		this.available = signal(true, ...ngDevMode ? [{ debugName: "available" }] : /* istanbul ignore next */ []);
		this._lookup = inject(TaAddressLookupService);
		this._currentCountry = null;
		this._isApplyingValue = false;
		this._localities = [];
		this._localityMap = /* @__PURE__ */ new Map();
		this._orphans = /* @__PURE__ */ new Map();
		TaTranslationForm.getInstance();
	}
	ngOnInit() {
		super.ngOnInit();
		this.choicesInput = new InputChoices({
			advancedSearch$: (search) => of(this._searchLocalities(search)),
			disabled: this.input().disabled,
			key: `${this.input().key}_choices`,
			label: this.input().label || "form.address.locality",
			message: this.input().message,
			multiple: this.input().multiple,
			validators: this.input().validators,
			withSearch: true
		});
		this.choicesInput.choiceTemplate = { one: this._localityItemTpl() };
		this.zipCodeInput = new InputTextBox({
			disabled: this.input().disabled,
			key: `${this.input().key}_zipCode`,
			label: "form.address.zipCode",
			validators: this.input().validators
		});
		this.cityInput = new InputTextBox({
			disabled: this.input().disabled,
			key: `${this.input().key}_city`,
			label: "form.address.city",
			validators: this.input().validators
		});
		this._registerSubscription(this.input().changeValue$.subscribe(() => this._applyValueToFields()));
		const control = this.input().formControl;
		if (control) this._registerSubscription(control.events.pipe(filter((event) => event instanceof TouchedChangeEvent && event.touched)).subscribe(() => this._fields().forEach((field) => field.formControl?.markAsTouched())));
		this._registerSubscription((this.input().country$ ?? of(DEFAULT_COUNTRY$1)).pipe(distinctUntilChanged(), tap((country) => {
			if (isNonNullable(this._currentCountry) && country !== this._currentCountry) this._setValue(null);
			this._currentCountry = country;
		}), switchMap((country) => this._lookup.getCountryPostalCodes(country))).subscribe((localities) => {
			this._localities = localities;
			this._localityMap = new Map(localities.map((locality) => [InputLocality.localityId(locality), locality]));
			this.available.set(localities.length > 0);
			this._applyValueToFields();
			this._choicesRef()?.refresh();
		}));
	}
	ngOnDestroy() {
		this._fields().forEach((field) => field.destroy());
		super.ngOnDestroy();
	}
	refreshValidators() {
		const validators = this.input().validators;
		this._fields().forEach((field) => field.setValidators(validators));
	}
	onChoicesChanged() {
		if (this._isApplyingValue) return;
		const localities = (this.choicesInput.value ?? []).map((id) => this._localityMap.get(id) ?? this._orphans.get(id)).filter(isNonNullable);
		this._setValue(this._pack(localities));
	}
	onFreeInputChanged() {
		if (this._isApplyingValue) return;
		const zipCode = this.zipCodeInput.value?.trim() ?? "";
		const city = this.cityInput.value?.trim() ?? "";
		if (!zipCode && !city) {
			this._setValue(null);
			return;
		}
		this._setValue(this._pack([{
			city,
			country: this._currentCountry ?? DEFAULT_COUNTRY$1,
			latitude: null,
			longitude: null,
			zipCode
		}]));
	}
	_fields() {
		return [
			this.choicesInput,
			this.cityInput,
			this.zipCodeInput
		];
	}
	_pack(localities) {
		return this.input().multiple ? localities : localities[0] ?? null;
	}
	_setValue(value) {
		this.input().value = value;
	}
	_applyValueToFields() {
		const localities = toArray(this.input().value).filter(isNonNullable);
		this._orphans = new Map(localities.map((locality) => [InputLocality.localityId(locality), locality]).filter(([id]) => !this._localityMap.has(id)));
		this._isApplyingValue = true;
		const ids = localities.map((locality) => InputLocality.localityId(locality));
		const current = this.choicesInput.value ?? [];
		if (ids.length !== current.length || ids.some((id) => !current.includes(id))) this.choicesInput.value = ids;
		const first = localities[0];
		this.zipCodeInput.value = first?.zipCode ?? "";
		this.cityInput.value = first?.city ?? "";
		this._isApplyingValue = false;
	}
	_searchLocalities(search) {
		const term = (search ?? "").trim().toLowerCase();
		const selected = toArray(this.input().value).filter(isNonNullable);
		const selectedIds = new Set(selected.map((locality) => InputLocality.localityId(locality)));
		const matched = this._localities.filter((locality) => !selectedIds.has(InputLocality.localityId(locality)) && (!term || `${locality.zipCode} ${locality.city}`.toLowerCase().includes(term)));
		return [...selected, ...matched.slice(0, MAX_RESULTS)].map((locality) => this._toOption(locality));
	}
	_toOption(locality) {
		return {
			data: locality,
			id: InputLocality.localityId(locality),
			name: `${locality.zipCode} ${locality.city}`.trim()
		};
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: InputLocalityComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: InputLocalityComponent,
			isStandalone: true,
			selector: "ta-input-locality",
			viewQueries: [{
				propertyName: "_choicesRef",
				first: true,
				predicate: InputChoicesComponent,
				descendants: true,
				isSignal: true
			}, {
				propertyName: "_localityItemTpl",
				first: true,
				predicate: ["localityItemTpl"],
				descendants: true,
				isSignal: true
			}],
			usesInheritance: true,
			ngImport: i0,
			template: "@if (this.available()) {\n  <ta-input-choices\n    [input]=\"this.choicesInput\"\n    [standalone]=\"true\"\n    (valueChanged)=\"this.onChoicesChanged()\"\n  ></ta-input-choices>\n} @else {\n  <div class=\"grid g-space-sm\">\n    <div class=\"one-third\">\n      <ta-input-textbox\n        [input]=\"this.zipCodeInput\"\n        [standalone]=\"true\"\n        (valueChanged)=\"this.onFreeInputChanged()\"\n      ></ta-input-textbox>\n    </div>\n    <div class=\"two-thirds\">\n      <ta-input-textbox\n        [input]=\"this.cityInput\"\n        [standalone]=\"true\"\n        (valueChanged)=\"this.onFreeInputChanged()\"\n      ></ta-input-textbox>\n    </div>\n  </div>\n}\n\n<ng-template #localityItemTpl let-item=\"item\">\n  <span class=\"locality-option\">{{ item.zipCode }} {{ item.city }}</span>\n</ng-template>\n",
			styles: [":host{display:block}.locality-option{color:var(--ta-text-primary);font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-default-weight)}\n"],
			dependencies: [{
				kind: "component",
				type: InputChoicesComponent,
				selector: "ta-input-choices"
			}, {
				kind: "component",
				type: TextBoxComponent,
				selector: "ta-input-textbox",
				inputs: ["space"]
			}]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: InputLocalityComponent,
	decorators: [{
		type: Component,
		args: [{
			imports: [InputChoicesComponent, TextBoxComponent],
			selector: "ta-input-locality",
			template: "@if (this.available()) {\n  <ta-input-choices\n    [input]=\"this.choicesInput\"\n    [standalone]=\"true\"\n    (valueChanged)=\"this.onChoicesChanged()\"\n  ></ta-input-choices>\n} @else {\n  <div class=\"grid g-space-sm\">\n    <div class=\"one-third\">\n      <ta-input-textbox\n        [input]=\"this.zipCodeInput\"\n        [standalone]=\"true\"\n        (valueChanged)=\"this.onFreeInputChanged()\"\n      ></ta-input-textbox>\n    </div>\n    <div class=\"two-thirds\">\n      <ta-input-textbox\n        [input]=\"this.cityInput\"\n        [standalone]=\"true\"\n        (valueChanged)=\"this.onFreeInputChanged()\"\n      ></ta-input-textbox>\n    </div>\n  </div>\n}\n\n<ng-template #localityItemTpl let-item=\"item\">\n  <span class=\"locality-option\">{{ item.zipCode }} {{ item.city }}</span>\n</ng-template>\n",
			styles: [":host{display:block}.locality-option{color:var(--ta-text-primary);font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-default-weight)}\n"]
		}]
	}],
	ctorParameters: () => [],
	propDecorators: {
		_choicesRef: [{
			type: i0.ViewChild,
			args: [i0.forwardRef(() => InputChoicesComponent), { isSignal: true }]
		}],
		_localityItemTpl: [{
			type: i0.ViewChild,
			args: ["localityItemTpl", { isSignal: true }]
		}]
	}
});
const DEFAULT_COUNTRY = "BE";
var InputAddressComponent = class InputAddressComponent extends TaAbstractInputComponent {
	constructor() {
		super();
		this.googleSearchInput = viewChild("googleSearchInput", ...ngDevMode ? [{ debugName: "googleSearchInput" }] : /* istanbul ignore next */ []);
		this._localityRef = viewChild(InputLocalityComponent, ...ngDevMode ? [{ debugName: "_localityRef" }] : /* istanbul ignore next */ []);
		this._countryItemTpl = viewChild.required("countryItemTpl", ...ngDevMode ? [{ debugName: "_countryItemTpl" }] : /* istanbul ignore next */ []);
		this.searchEnabled = signal(false, ...ngDevMode ? [{ debugName: "searchEnabled" }] : /* istanbul ignore next */ []);
		this.complementInput = new InputTextBox({
			key: "displayFloor",
			label: "form.address.floor"
		});
		this.numberInput = new InputTextBox({
			key: "displayNumber",
			label: "form.address.number"
		});
		this.streetInput = new InputTextBox({
			key: "displayStreet",
			label: "form.address.street",
			validators: [Validators.required]
		});
		this._translate = inject(TranslateService);
		this._country$ = new BehaviorSubject(DEFAULT_COUNTRY);
		this._currentCountry = null;
		this._geo = {
			latitude: null,
			longitude: null,
			placeId: null
		};
		this._isApplyingValue = false;
		this._locality = null;
		this._partsRequired = true;
		this._viewReady = false;
		TaTranslationForm.getInstance();
		this.countryInput = new InputChoices({
			key: "displayCountry",
			label: "form.address.country",
			options$: of([]),
			validators: [Validators.required],
			value: [DEFAULT_COUNTRY],
			withSearch: true
		});
		this.localityInput = new InputLocality({
			country$: this._country$,
			key: "displayLocality",
			label: "form.address.locality",
			validators: [Validators.required]
		});
		this.detailsInputs = [
			this.complementInput,
			this.countryInput,
			this.localityInput,
			this.numberInput,
			this.streetInput
		];
	}
	ngOnInit() {
		super.ngOnInit();
		if (this.input().disabled) this.detailsInputs.forEach((i) => i.disabled = true);
		this.searchEnabled.set(this._isGoogleAvailable() && !this.input().disabled);
		this.countryInput.choiceTemplate = { one: this._countryItemTpl() };
		this.countryInput.options$ = of(getCountryList(this._translate.currentLang, this.input().priorityCountries).map((c) => ({
			data: c,
			id: c.code,
			name: c.name
		})));
		const value = this.input().value;
		if (value) this._applyValueToFields(value);
		else this._updateValueFromInputs();
		this._syncRequirement();
		this._currentCountry = this.countryInput.value?.[0] ?? null;
		this._country$.next(this._currentCountry ?? DEFAULT_COUNTRY);
	}
	ngAfterViewInit() {
		super.ngAfterViewInit();
		this._viewReady = true;
		if (this.searchEnabled()) this._bindAutocomplete(this.googleSearchInput()?.nativeElement);
		queueMicrotask(() => this._refreshValidity());
		const control = this.input().formControl;
		if (control) this._registerSubscription(control.events.pipe(filter((event) => event instanceof TouchedChangeEvent && event.touched)).subscribe(() => this.detailsInputs.forEach((i) => i.formControl?.markAsTouched())));
	}
	ngOnDestroy() {
		if (this._autocomplete) {
			google?.maps?.event?.clearInstanceListeners?.(this._autocomplete);
			this._autocomplete.unbindAll?.();
		}
		this.detailsInputs.forEach((i) => i.destroy());
		this._country$.complete();
		super.ngOnDestroy();
	}
	onSubInputChanged() {
		if (this._isApplyingValue) return;
		const country = this.countryInput.value?.[0] ?? null;
		if (country !== this._currentCountry) {
			this._currentCountry = country;
			this._country$.next(country ?? "");
		}
		this._updateValueFromInputs();
		this._syncRequirement();
		this._refreshValidity();
	}
	onLocalityChanged(value) {
		if (this._isApplyingValue) return;
		this._locality = toArray(value).filter(isNonNullable)[0] ?? null;
		this._geo = {
			latitude: this._locality?.latitude ?? null,
			longitude: this._locality?.longitude ?? null,
			placeId: null
		};
		this._updateValueFromInputs();
		this._syncRequirement();
		this._refreshValidity();
	}
	_refreshValidity() {
		const control = this.input().formControl;
		if (!control) return;
		const partsError = this.detailsInputs.some((i) => i.formControl?.invalid ?? false) ? { invalid: true } : null;
		if (!this.input().optional) {
			control.setErrors(partsError);
			return;
		}
		const ownErrors = control.validator ? control.validator(control) : null;
		control.setErrors(ownErrors || partsError ? {
			...ownErrors,
			...partsError
		} : null);
	}
	_syncRequirement() {
		if (!this.input().optional) return;
		const required = !InputAddress.isEmpty(this.input().value);
		if (required === this._partsRequired) return;
		this._partsRequired = required;
		[this.streetInput, this.localityInput].forEach((part) => part.setValidators(required ? [Validators.required] : []));
		if (this._viewReady) this._localityRef()?.refreshValidators();
	}
	_applyValueToFields(value) {
		this._geo = {
			latitude: value.latitude ?? null,
			longitude: value.longitude ?? null,
			placeId: value.placeId ?? null
		};
		this._setFields({
			city: value.city ?? "",
			country: resolveCountryCode(value.country) ?? DEFAULT_COUNTRY,
			floor: value.floor ?? "",
			number: value.number ?? "",
			street: value.street ?? "",
			zipCode: value.zipCode ?? ""
		});
	}
	_isGoogleAvailable() {
		return typeof google !== "undefined" && !!google?.maps?.places?.Autocomplete;
	}
	_bindAutocomplete(el) {
		if (!el) return;
		if (this._autocomplete) google?.maps?.event?.clearInstanceListeners?.(this._autocomplete);
		if (!google?.maps?.places?.Autocomplete) return;
		this._autocomplete = new google.maps.places.Autocomplete(el, { fields: [
			"address_components",
			"geometry",
			"place_id"
		] });
		this._autocomplete.addListener("place_changed", () => {
			const place = this._autocomplete?.getPlace();
			if (place?.geometry) this._parseAddress(place);
		});
	}
	_parseAddress(place) {
		const addressComponents = place.address_components;
		const geometry = place.geometry;
		const getComponent = (type, nameType = "long_name") => {
			const component = addressComponents?.find((c) => c.types.includes(type));
			return component ? component[nameType] : "";
		};
		this._geo = {
			latitude: geometry?.location?.lat() ?? null,
			longitude: geometry?.location?.lng() ?? null,
			placeId: place.place_id ?? null
		};
		this._setFields({
			city: getComponent("locality"),
			country: getComponent("country", "short_name"),
			floor: this.complementInput.value ?? "",
			number: getComponent("street_number"),
			street: getComponent("route"),
			zipCode: getComponent("postal_code")
		});
		this._updateValueFromInputs();
		this._syncRequirement();
		const searchInput = this.googleSearchInput()?.nativeElement;
		if (searchInput) searchInput.value = "";
	}
	_setFields(fields) {
		this._isApplyingValue = true;
		this.complementInput.value = fields.floor;
		this.numberInput.value = fields.number;
		this.streetInput.value = fields.street;
		this.countryInput.value = [fields.country];
		this._currentCountry = fields.country;
		this._country$.next(fields.country);
		this._locality = fields.zipCode || fields.city ? {
			city: fields.city,
			country: fields.country,
			latitude: null,
			longitude: null,
			zipCode: fields.zipCode
		} : null;
		this.localityInput.value = this._locality;
		this._isApplyingValue = false;
	}
	_updateValueFromInputs() {
		this.input().value = {
			city: this._locality?.city ?? null,
			country: this.countryInput.value?.[0] ?? null,
			floor: this.complementInput.value ?? null,
			latitude: this._geo.latitude,
			longitude: this._geo.longitude,
			number: this.numberInput.value ?? null,
			placeId: this._geo.placeId,
			street: this.streetInput.value ?? null,
			zipCode: this._locality?.zipCode ?? null
		};
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: InputAddressComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: InputAddressComponent,
			isStandalone: true,
			selector: "ta-input-address",
			viewQueries: [
				{
					propertyName: "googleSearchInput",
					first: true,
					predicate: ["googleSearchInput"],
					descendants: true,
					isSignal: true
				},
				{
					propertyName: "_localityRef",
					first: true,
					predicate: InputLocalityComponent,
					descendants: true,
					isSignal: true
				},
				{
					propertyName: "_countryItemTpl",
					first: true,
					predicate: ["countryItemTpl"],
					descendants: true,
					isSignal: true
				}
			],
			usesInheritance: true,
			ngImport: i0,
			template: "<ta-form-label [input]=\"this.input()\"></ta-form-label>\n\n<div class=\"address-form flex-column g-space-md\">\n  @if (this.searchEnabled()) {\n    <div class=\"address-search\">\n      <ta-font-icon class=\"address-search__icon\" name=\"search\" type=\"sm\"></ta-font-icon>\n      <input\n        #googleSearchInput\n        class=\"address-search__input\"\n        type=\"text\"\n        autocomplete=\"off\"\n        [placeholder]=\"'form.address.search-google' | translate\"\n      />\n    </div>\n    <span class=\"address-search__hint\">{{ 'form.address.search-hint' | translate }}</span>\n  }\n\n  <div class=\"grid g-space-sm\">\n    <div class=\"one-half mobile-full\">\n      <ta-input-textbox\n        [input]=\"this.streetInput\"\n        [standalone]=\"true\"\n        (valueChanged)=\"this.onSubInputChanged()\"\n      ></ta-input-textbox>\n    </div>\n    <div class=\"one-fourth mobile-one-half\">\n      <ta-input-textbox\n        [input]=\"this.numberInput\"\n        [standalone]=\"true\"\n        (valueChanged)=\"this.onSubInputChanged()\"\n      ></ta-input-textbox>\n    </div>\n    <div class=\"one-fourth mobile-one-half\">\n      <ta-input-textbox\n        [input]=\"this.complementInput\"\n        [standalone]=\"true\"\n        (valueChanged)=\"this.onSubInputChanged()\"\n      ></ta-input-textbox>\n    </div>\n\n    <div class=\"full\">\n      <ta-input-locality\n        [input]=\"this.localityInput\"\n        [standalone]=\"true\"\n        (valueChanged)=\"this.onLocalityChanged($event)\"\n      ></ta-input-locality>\n    </div>\n\n    <div class=\"full\">\n      <ta-input-choices\n        [input]=\"this.countryInput\"\n        [standalone]=\"true\"\n        (valueChanged)=\"this.onSubInputChanged()\"\n      ></ta-input-choices>\n    </div>\n  </div>\n</div>\n\n<ng-template #countryItemTpl let-item=\"item\">\n  <span class=\"locality-option\">{{ item.name }}</span>\n</ng-template>\n",
			styles: [":host{display:block}.address-search{display:flex;align-items:center;gap:var(--ta-space-sm);padding:var(--ta-space-sm) var(--ta-space-md);border:1px solid var(--ta-border-secondary);border-radius:var(--ta-radius-rounded);background:var(--ta-surface-primary);transition:border-color var(--ta-transition-fast),box-shadow var(--ta-transition-fast)}.address-search:focus-within{border-color:var(--ta-border-brand-primary);box-shadow:0 0 0 3px var(--ta-brand-100)}.address-search__icon{flex:0 0 auto;color:var(--ta-icon-brand)}.address-search__input{flex:1 1 auto;min-width:0;border:none;outline:none;background:transparent;color:var(--ta-text-primary);font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-default-weight)}.address-search__input::placeholder{color:var(--ta-text-tertiary)}.address-search__hint{color:var(--ta-text-secondary);font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight)}.locality-option{color:var(--ta-text-primary);font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-default-weight)}\n"],
			dependencies: [
				{
					kind: "component",
					type: FontIconComponent,
					selector: "ta-font-icon",
					inputs: ["name", "type"]
				},
				{
					kind: "component",
					type: FormLabelComponent,
					selector: "ta-form-label",
					inputs: [
						"input",
						"withMarginBottom",
						"variant"
					]
				},
				{
					kind: "component",
					type: InputChoicesComponent,
					selector: "ta-input-choices"
				},
				{
					kind: "component",
					type: InputLocalityComponent,
					selector: "ta-input-locality"
				},
				{
					kind: "component",
					type: TextBoxComponent,
					selector: "ta-input-textbox",
					inputs: ["space"]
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
	type: InputAddressComponent,
	decorators: [{
		type: Component,
		args: [{
			imports: [
				FontIconComponent,
				FormLabelComponent,
				InputChoicesComponent,
				InputLocalityComponent,
				TextBoxComponent,
				TranslatePipe
			],
			selector: "ta-input-address",
			template: "<ta-form-label [input]=\"this.input()\"></ta-form-label>\n\n<div class=\"address-form flex-column g-space-md\">\n  @if (this.searchEnabled()) {\n    <div class=\"address-search\">\n      <ta-font-icon class=\"address-search__icon\" name=\"search\" type=\"sm\"></ta-font-icon>\n      <input\n        #googleSearchInput\n        class=\"address-search__input\"\n        type=\"text\"\n        autocomplete=\"off\"\n        [placeholder]=\"'form.address.search-google' | translate\"\n      />\n    </div>\n    <span class=\"address-search__hint\">{{ 'form.address.search-hint' | translate }}</span>\n  }\n\n  <div class=\"grid g-space-sm\">\n    <div class=\"one-half mobile-full\">\n      <ta-input-textbox\n        [input]=\"this.streetInput\"\n        [standalone]=\"true\"\n        (valueChanged)=\"this.onSubInputChanged()\"\n      ></ta-input-textbox>\n    </div>\n    <div class=\"one-fourth mobile-one-half\">\n      <ta-input-textbox\n        [input]=\"this.numberInput\"\n        [standalone]=\"true\"\n        (valueChanged)=\"this.onSubInputChanged()\"\n      ></ta-input-textbox>\n    </div>\n    <div class=\"one-fourth mobile-one-half\">\n      <ta-input-textbox\n        [input]=\"this.complementInput\"\n        [standalone]=\"true\"\n        (valueChanged)=\"this.onSubInputChanged()\"\n      ></ta-input-textbox>\n    </div>\n\n    <div class=\"full\">\n      <ta-input-locality\n        [input]=\"this.localityInput\"\n        [standalone]=\"true\"\n        (valueChanged)=\"this.onLocalityChanged($event)\"\n      ></ta-input-locality>\n    </div>\n\n    <div class=\"full\">\n      <ta-input-choices\n        [input]=\"this.countryInput\"\n        [standalone]=\"true\"\n        (valueChanged)=\"this.onSubInputChanged()\"\n      ></ta-input-choices>\n    </div>\n  </div>\n</div>\n\n<ng-template #countryItemTpl let-item=\"item\">\n  <span class=\"locality-option\">{{ item.name }}</span>\n</ng-template>\n",
			styles: [":host{display:block}.address-search{display:flex;align-items:center;gap:var(--ta-space-sm);padding:var(--ta-space-sm) var(--ta-space-md);border:1px solid var(--ta-border-secondary);border-radius:var(--ta-radius-rounded);background:var(--ta-surface-primary);transition:border-color var(--ta-transition-fast),box-shadow var(--ta-transition-fast)}.address-search:focus-within{border-color:var(--ta-border-brand-primary);box-shadow:0 0 0 3px var(--ta-brand-100)}.address-search__icon{flex:0 0 auto;color:var(--ta-icon-brand)}.address-search__input{flex:1 1 auto;min-width:0;border:none;outline:none;background:transparent;color:var(--ta-text-primary);font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-default-weight)}.address-search__input::placeholder{color:var(--ta-text-tertiary)}.address-search__hint{color:var(--ta-text-secondary);font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight)}.locality-option{color:var(--ta-text-primary);font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-default-weight)}\n"]
		}]
	}],
	ctorParameters: () => [],
	propDecorators: {
		googleSearchInput: [{
			type: i0.ViewChild,
			args: ["googleSearchInput", { isSignal: true }]
		}],
		_localityRef: [{
			type: i0.ViewChild,
			args: [i0.forwardRef(() => InputLocalityComponent), { isSignal: true }]
		}],
		_countryItemTpl: [{
			type: i0.ViewChild,
			args: ["countryItemTpl", { isSignal: true }]
		}]
	}
});
var DynamicComponent = class DynamicComponent extends TaBaseComponent {
	constructor() {
		super();
		this.inputsTemplate = input.required(...ngDevMode ? [{ debugName: "inputsTemplate" }] : /* istanbul ignore next */ []);
		this.input = input.required(...ngDevMode ? [{ debugName: "input" }] : /* istanbul ignore next */ []);
		this.add = () => {
			this.input().add();
		};
		this.remove = (index) => {
			this.input().remove(index);
		};
	}
	canRemove(index) {
		return !isNaN(Number(index));
	}
	getKeys() {
		return Object.keys(this.input().inputsGroup);
	}
	getInputs(key) {
		return this.input().inputsGroup[key];
	}
	trackByFn(_, key) {
		return key;
	}
	trackInputByFn(_, input) {
		return input.key;
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: DynamicComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: DynamicComponent,
			isStandalone: true,
			selector: "ta-input-dynamic",
			inputs: {
				inputsTemplate: {
					classPropertyName: "inputsTemplate",
					publicName: "inputsTemplate",
					isSignal: true,
					isRequired: true,
					transformFunction: null
				},
				input: {
					classPropertyName: "input",
					publicName: "input",
					isSignal: true,
					isRequired: true,
					transformFunction: null
				}
			},
			usesInheritance: true,
			ngImport: i0,
			template: "<div>\n  <div class=\"header\">\n    <h4>{{ this.input().label }}</h4>\n  </div>\n\n  @for (key of getKeys(); track trackByFn($index, key)) {\n  <div>\n    @if (this.canRemove(key)) {\n    <div class=\"remove-action\">\n      <ta-button\n        class=\"remove-action\"\n        [style]=\"'danger'\"\n        (action)=\"this.remove(key)\"\n      >\n        <ta-local-icon [type]=\"this.icon.DeleteLight\" size=\"xs\"></ta-local-icon>\n      </ta-button>\n    </div>\n    } @for (input of this.getInputs(key); track trackInputByFn($index, input)) {\n    @if (input) {\n    <div [ngClass]=\"input.class\">\n      <ng-container\n        [ngTemplateOutlet]=\"this.inputsTemplate()\"\n        [ngTemplateOutletContext]=\"{\n                input: input,\n              }\"\n      >\n      </ng-container>\n    </div>\n    } }\n  </div>\n  }\n  <ta-button (action)=\"this.add()\">{{ \"form.dynamic.add\" | translate }}</ta-button>\n</div>\n",
			styles: [".remove-action{position:absolute;margin-top:16px;right:8px}\n"],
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
	type: DynamicComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-input-dynamic",
			imports: [
				NgClass,
				NgTemplateOutlet,
				LocalIconComponent,
				ButtonComponent,
				TranslatePipe
			],
			template: "<div>\n  <div class=\"header\">\n    <h4>{{ this.input().label }}</h4>\n  </div>\n\n  @for (key of getKeys(); track trackByFn($index, key)) {\n  <div>\n    @if (this.canRemove(key)) {\n    <div class=\"remove-action\">\n      <ta-button\n        class=\"remove-action\"\n        [style]=\"'danger'\"\n        (action)=\"this.remove(key)\"\n      >\n        <ta-local-icon [type]=\"this.icon.DeleteLight\" size=\"xs\"></ta-local-icon>\n      </ta-button>\n    </div>\n    } @for (input of this.getInputs(key); track trackInputByFn($index, input)) {\n    @if (input) {\n    <div [ngClass]=\"input.class\">\n      <ng-container\n        [ngTemplateOutlet]=\"this.inputsTemplate()\"\n        [ngTemplateOutletContext]=\"{\n                input: input,\n              }\"\n      >\n      </ng-container>\n    </div>\n    } }\n  </div>\n  }\n  <ta-button (action)=\"this.add()\">{{ \"form.dynamic.add\" | translate }}</ta-button>\n</div>\n",
			styles: [".remove-action{position:absolute;margin-top:16px;right:8px}\n"]
		}]
	}],
	ctorParameters: () => [],
	propDecorators: {
		inputsTemplate: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "inputsTemplate",
				required: true
			}]
		}],
		input: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "input",
				required: true
			}]
		}]
	}
});
var PanelComponent = class PanelComponent extends TaBaseComponent {
	constructor() {
		super();
		this.inputsTemplate = input.required(...ngDevMode ? [{ debugName: "inputsTemplate" }] : /* istanbul ignore next */ []);
		this.panel = input.required(...ngDevMode ? [{ debugName: "panel" }] : /* istanbul ignore next */ []);
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: PanelComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: PanelComponent,
			isStandalone: true,
			selector: "ta-form-panel",
			inputs: {
				inputsTemplate: {
					classPropertyName: "inputsTemplate",
					publicName: "inputsTemplate",
					isSignal: true,
					isRequired: true,
					transformFunction: null
				},
				panel: {
					classPropertyName: "panel",
					publicName: "panel",
					isSignal: true,
					isRequired: true,
					transformFunction: null
				}
			},
			usesInheritance: true,
			ngImport: i0,
			template: "<div class=\"flex-column g-space-md\" [ngClass]=\"this.panel().containerClass\">\n  @if (this.panel().label) {\n  <ta-title [level]=\"this.panel().level\" [icon]=\"this.panel().icon\" class=\"panel-title\">{{\n    this.panel().label | translate\n  }}@if (this.panel().required) {<span class=\"required\"> *</span>}</ta-title>\n  }\n\n  <div [ngClass]=\"this.panel().contentClass\">\n    @for (input of this.panel().children; track this.trackByKey($index, input)) {\n    @if (input) {\n    <div\n      [ngClass]=\"input.class\"\n      [style.display]=\"(input.visible$ | async) ? 'block' : 'none'\"\n      class=\"mb-space-sm\"\n    >\n      <ng-container\n        [ngTemplateOutlet]=\"this.inputsTemplate()\"\n        [ngTemplateOutletContext]=\"{\n          input: input\n        }\"\n      >\n      </ng-container>\n    </div>\n    } }\n  </div>\n</div>\n",
			styles: [".with-separator{border-bottom:1px solid var(--ta-border-tertiary);padding-bottom:var(--ta-space-lg);margin-bottom:var(--ta-space-md)}.highlight-title .panel-title{color:var(--ta-text-brand-primary);font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-bold-weight);text-transform:uppercase;letter-spacing:.07em;padding-bottom:var(--ta-space-sm);border-bottom:2px solid var(--ta-border-tertiary);margin-bottom:var(--ta-space-md)}.card{border-radius:var(--ta-radius-rounded);border:1px solid var(--ta-border-tertiary);padding:var(--ta-space-lg);box-shadow:var(--ta-shadow-black-sm)}.no-title-space .panel-title{padding-top:0}\n"],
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
	type: PanelComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-form-panel",
			imports: [
				NgClass,
				AsyncPipe,
				NgTemplateOutlet,
				TranslatePipe,
				TitleComponent
			],
			template: "<div class=\"flex-column g-space-md\" [ngClass]=\"this.panel().containerClass\">\n  @if (this.panel().label) {\n  <ta-title [level]=\"this.panel().level\" [icon]=\"this.panel().icon\" class=\"panel-title\">{{\n    this.panel().label | translate\n  }}@if (this.panel().required) {<span class=\"required\"> *</span>}</ta-title>\n  }\n\n  <div [ngClass]=\"this.panel().contentClass\">\n    @for (input of this.panel().children; track this.trackByKey($index, input)) {\n    @if (input) {\n    <div\n      [ngClass]=\"input.class\"\n      [style.display]=\"(input.visible$ | async) ? 'block' : 'none'\"\n      class=\"mb-space-sm\"\n    >\n      <ng-container\n        [ngTemplateOutlet]=\"this.inputsTemplate()\"\n        [ngTemplateOutletContext]=\"{\n          input: input\n        }\"\n      >\n      </ng-container>\n    </div>\n    } }\n  </div>\n</div>\n",
			styles: [".with-separator{border-bottom:1px solid var(--ta-border-tertiary);padding-bottom:var(--ta-space-lg);margin-bottom:var(--ta-space-md)}.highlight-title .panel-title{color:var(--ta-text-brand-primary);font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-bold-weight);text-transform:uppercase;letter-spacing:.07em;padding-bottom:var(--ta-space-sm);border-bottom:2px solid var(--ta-border-tertiary);margin-bottom:var(--ta-space-md)}.card{border-radius:var(--ta-radius-rounded);border:1px solid var(--ta-border-tertiary);padding:var(--ta-space-lg);box-shadow:var(--ta-shadow-black-sm)}.no-title-space .panel-title{padding-top:0}\n"]
		}]
	}],
	ctorParameters: () => [],
	propDecorators: {
		inputsTemplate: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "inputsTemplate",
				required: true
			}]
		}],
		panel: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "panel",
				required: true
			}]
		}]
	}
});
var InputTranslationComponent = class InputTranslationComponent extends TaBaseComponent {
	constructor() {
		super();
		this.input = input.required(...ngDevMode ? [{ debugName: "input" }] : /* istanbul ignore next */ []);
		this.inputsTemplate = input.required(...ngDevMode ? [{ debugName: "inputsTemplate" }] : /* istanbul ignore next */ []);
		this.cultureList = extractEnum(Culture, true);
		this.cultureMenu = signal(null, ...ngDevMode ? [{ debugName: "cultureMenu" }] : /* istanbul ignore next */ []);
		this.currentCulture = signal(Culture[Culture.FR_BE], ...ngDevMode ? [{ debugName: "currentCulture" }] : /* istanbul ignore next */ []);
	}
	ngOnInit() {
		this._registerSubscription(this.input().listChanged$.subscribe({ next: () => this._renderMenu() }));
		this._renderMenu();
	}
	changeSelection(culture) {
		this.currentCulture.set(culture);
	}
	add(culture) {
		this.input().add(culture);
		this.changeSelection(culture);
	}
	remove(culture) {
		this.input().remove(culture);
	}
	hasKey(culture) {
		return this.getKeys().includes(culture);
	}
	getKeys() {
		return Object.keys(this.input().inputsGroup);
	}
	getInputs(culture) {
		return this.input().inputsGroup[culture];
	}
	trackByFn(_, key) {
		return key;
	}
	trackInputByFn(_, input) {
		return input.key;
	}
	_renderMenu() {
		this.cultureMenu.set(new Menu({
			elements: this.getKeys().map((cul) => new MenuBase({
				key: cul,
				label: cul,
				order: 1,
				defaultOpen: this.currentCulture() === cul,
				callback: () => this.changeSelection(cul)
			})),
			direction: "horizontal"
		}));
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: InputTranslationComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: InputTranslationComponent,
			isStandalone: true,
			selector: "ta-input-translation",
			inputs: {
				input: {
					classPropertyName: "input",
					publicName: "input",
					isSignal: true,
					isRequired: true,
					transformFunction: null
				},
				inputsTemplate: {
					classPropertyName: "inputsTemplate",
					publicName: "inputsTemplate",
					isSignal: true,
					isRequired: true,
					transformFunction: null
				}
			},
			usesInheritance: true,
			ngImport: i0,
			template: "<div class=\"translation-container\">\n  @if (this.input().label) {\n    <ta-title [level]=\"3\" [isBold]=\"true\">{{ this.input().label | translate }}</ta-title>\n  }\n  <div class=\"flex-row align-center g-space-md\">\n    @if (this.cultureMenu()) {\n      cultureMenu\n      <!-- <ta-toggle-navigation\n      [menu]=\"this.cultureMenu()\"\n      container=\"tab\"\n    ></ta-toggle-navigation> -->\n    }\n    <ta-button size=\"small\" [matMenuTriggerFor]=\"menu\" [stopPropagationActivation]=\"false\">+</ta-button>\n  </div>\n\n  <div class=\"pt-space-md\">\n    @for (input of this.getInputs(this.currentCulture()); track input) {\n      @if (input) {\n        <div [ngClass]=\"input.class\">\n          <ng-container\n            [ngTemplateOutlet]=\"this.inputsTemplate()\"\n            [ngTemplateOutletContext]=\"{\n              input: input,\n            }\"\n          ></ng-container>\n        </div>\n      }\n    }\n  </div>\n</div>\n\n<mat-menu #menu=\"matMenu\">\n  @for (culture of this.cultureList; track culture) {\n    <div>\n      <div class=\"flex-row g-space-sm p-space-sm\">\n        @if (this.hasKey(culture.name)) {\n          <ta-font-icon name=\"check-line\" class=\"checked\"></ta-font-icon>\n          <ta-link (action)=\"this.remove(culture.name)\">{{ culture.name }}</ta-link>\n        } @else {\n          <ta-font-icon name=\"check-line\"></ta-font-icon>\n          <ta-link (action)=\"this.add(culture.name)\">{{ culture.name }}</ta-link>\n        }\n      </div>\n    </div>\n  }\n</mat-menu>\n",
			styles: [".checked{color:var(--ta-semantic-token-success)}.translation-container{padding:var(--ta-space-md);border-radius:var(--ta-radius-rounded);border:1px solid var(--ta-border-secondary)}\n"],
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
					kind: "component",
					type: FontIconComponent,
					selector: "ta-font-icon",
					inputs: ["name", "type"]
				},
				{
					kind: "ngmodule",
					type: MatMenuModule
				},
				{
					kind: "component",
					type: i1$1.MatMenu,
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
					type: i1$1.MatMenuTrigger,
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
	type: InputTranslationComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-input-translation",
			imports: [
				NgClass,
				NgTemplateOutlet,
				FontIconComponent,
				MatMenuModule,
				TitleComponent,
				LinkComponent,
				ButtonComponent,
				TranslatePipe
			],
			template: "<div class=\"translation-container\">\n  @if (this.input().label) {\n    <ta-title [level]=\"3\" [isBold]=\"true\">{{ this.input().label | translate }}</ta-title>\n  }\n  <div class=\"flex-row align-center g-space-md\">\n    @if (this.cultureMenu()) {\n      cultureMenu\n      <!-- <ta-toggle-navigation\n      [menu]=\"this.cultureMenu()\"\n      container=\"tab\"\n    ></ta-toggle-navigation> -->\n    }\n    <ta-button size=\"small\" [matMenuTriggerFor]=\"menu\" [stopPropagationActivation]=\"false\">+</ta-button>\n  </div>\n\n  <div class=\"pt-space-md\">\n    @for (input of this.getInputs(this.currentCulture()); track input) {\n      @if (input) {\n        <div [ngClass]=\"input.class\">\n          <ng-container\n            [ngTemplateOutlet]=\"this.inputsTemplate()\"\n            [ngTemplateOutletContext]=\"{\n              input: input,\n            }\"\n          ></ng-container>\n        </div>\n      }\n    }\n  </div>\n</div>\n\n<mat-menu #menu=\"matMenu\">\n  @for (culture of this.cultureList; track culture) {\n    <div>\n      <div class=\"flex-row g-space-sm p-space-sm\">\n        @if (this.hasKey(culture.name)) {\n          <ta-font-icon name=\"check-line\" class=\"checked\"></ta-font-icon>\n          <ta-link (action)=\"this.remove(culture.name)\">{{ culture.name }}</ta-link>\n        } @else {\n          <ta-font-icon name=\"check-line\"></ta-font-icon>\n          <ta-link (action)=\"this.add(culture.name)\">{{ culture.name }}</ta-link>\n        }\n      </div>\n    </div>\n  }\n</mat-menu>\n",
			styles: [".checked{color:var(--ta-semantic-token-success)}.translation-container{padding:var(--ta-space-md);border-radius:var(--ta-radius-rounded);border:1px solid var(--ta-border-secondary)}\n"]
		}]
	}],
	ctorParameters: () => [],
	propDecorators: {
		input: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "input",
				required: true
			}]
		}],
		inputsTemplate: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "inputsTemplate",
				required: true
			}]
		}]
	}
});
var MyErrorStateMatcher = class {
	isErrorState(control, form) {
		const isSubmitted = form && form.submitted;
		return !!(control && control.invalid && (control.dirty || control.touched || isSubmitted));
	}
};
var InputsComponent = class InputsComponent extends TaBaseComponent {
	constructor() {
		super(...arguments);
		this.input = input.required(...ngDevMode ? [{ debugName: "input" }] : /* istanbul ignore next */ []);
		this.standaloneMode = input(false, {
			...ngDevMode ? { debugName: "standaloneMode" } : /* istanbul ignore next */ {},
			alias: "standalone"
		});
		this.onFocusObs = input(void 0, {
			...ngDevMode ? { debugName: "onFocusObs" } : /* istanbul ignore next */ {},
			alias: "onFocus"
		});
		this.space = input(true, ...ngDevMode ? [{ debugName: "space" }] : /* istanbul ignore next */ []);
		this.matcher = new MyErrorStateMatcher();
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: InputsComponent,
			deps: null,
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: InputsComponent,
			isStandalone: true,
			selector: "ta-inputs",
			inputs: {
				input: {
					classPropertyName: "input",
					publicName: "input",
					isSignal: true,
					isRequired: true,
					transformFunction: null
				},
				standaloneMode: {
					classPropertyName: "standaloneMode",
					publicName: "standalone",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				onFocusObs: {
					classPropertyName: "onFocusObs",
					publicName: "onFocus",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				space: {
					classPropertyName: "space",
					publicName: "space",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			usesInheritance: true,
			ngImport: i0,
			template: "<ng-container\n  [ngTemplateOutlet]=\"inputsTemplate\"\n  [ngTemplateOutletContext]=\"{\n    input: this.input(),\n    matcher: this.matcher,\n  }\"\n></ng-container>\n\n<ng-template #inputsTemplate let-input=\"input\" let-matcher=\"matcher\">\n  @switch (input.controlType) {\n    @case ('textbox') {\n      <ta-input-textbox\n        [input]=\"input\"\n        [matcher]=\"matcher\"\n        [onFocus]=\"this.onFocusObs()\"\n        [standalone]=\"this.standaloneMode()\"\n        [space]=\"this.space()\"\n      ></ta-input-textbox>\n    }\n    @case ('textarea') {\n      <ta-input-textarea\n        [input]=\"input\"\n        [matcher]=\"matcher\"\n        [onFocus]=\"this.onFocusObs()\"\n        [standalone]=\"this.standaloneMode()\"\n      ></ta-input-textarea>\n    }\n    @case ('dropdown') {\n      <ta-input-dropdown\n        [input]=\"input\"\n        [matcher]=\"matcher\"\n        [onFocus]=\"this.onFocusObs()\"\n        [standalone]=\"this.standaloneMode()\"\n        [space]=\"this.space()\"\n      ></ta-input-dropdown>\n    }\n    @case ('datePicker') {\n      <ta-input-date-picker\n        [input]=\"input\"\n        [matcher]=\"matcher\"\n        [onFocus]=\"this.onFocusObs()\"\n        [standalone]=\"this.standaloneMode()\"\n      ></ta-input-date-picker>\n    }\n    @case ('timePicker') {\n      <ta-input-time-picker\n        [input]=\"input\"\n        [matcher]=\"matcher\"\n        [onFocus]=\"this.onFocusObs()\"\n        [standalone]=\"this.standaloneMode()\"\n      ></ta-input-time-picker>\n    }\n    @case ('radio') {\n      <ta-input-radio\n        [input]=\"input\"\n        [matcher]=\"matcher\"\n        [onFocus]=\"this.onFocusObs()\"\n        [standalone]=\"this.standaloneMode()\"\n      ></ta-input-radio>\n    }\n    @case ('dynamic') {\n      <ta-input-dynamic [input]=\"input\" [inputsTemplate]=\"inputsTemplate\"></ta-input-dynamic>\n    }\n    @case ('checkbox') {\n      <ta-input-checkbox\n        [input]=\"input\"\n        [matcher]=\"matcher\"\n        [onFocus]=\"this.onFocusObs()\"\n        [standalone]=\"this.standaloneMode()\"\n      ></ta-input-checkbox>\n    }\n    @case ('toggle') {\n      <ta-input-toggle\n        [input]=\"input\"\n        [matcher]=\"matcher\"\n        [onFocus]=\"this.onFocusObs()\"\n        [standalone]=\"this.standaloneMode()\"\n      ></ta-input-toggle>\n    }\n    @case ('panel') {\n      <ta-form-panel [panel]=\"input\" [inputsTemplate]=\"inputsTemplate\"></ta-form-panel>\n    }\n    @case ('label') {\n      <ta-input-label [input]=\"input\"></ta-input-label>\n    }\n    @case ('switch') {\n      <ta-input-switch\n        [input]=\"input\"\n        [matcher]=\"matcher\"\n        [onFocus]=\"this.onFocusObs()\"\n        [standalone]=\"this.standaloneMode()\"\n      ></ta-input-switch>\n    }\n    @case ('images') {\n      <ta-input-images\n        [input]=\"input\"\n        [matcher]=\"matcher\"\n        [onFocus]=\"this.onFocusObs()\"\n        [standalone]=\"this.standaloneMode()\"\n      ></ta-input-images>\n    }\n    @case ('logo') {\n      <ta-input-logo\n        [input]=\"input\"\n        [matcher]=\"matcher\"\n        [onFocus]=\"this.onFocusObs()\"\n        [standalone]=\"this.standaloneMode()\"\n      ></ta-input-logo>\n    }\n    @case ('image') {\n      <ta-input-image\n        [input]=\"input\"\n        [matcher]=\"matcher\"\n        [onFocus]=\"this.onFocusObs()\"\n        [standalone]=\"this.standaloneMode()\"\n      ></ta-input-image>\n    }\n    @case ('schema') {\n      <ta-input-schema\n        [input]=\"input\"\n        [matcher]=\"matcher\"\n        [onFocus]=\"this.onFocusObs()\"\n        [standalone]=\"this.standaloneMode()\"\n      ></ta-input-schema>\n    }\n    @case ('upload') {\n      <ta-input-upload\n        [input]=\"input\"\n        [matcher]=\"matcher\"\n        [onFocus]=\"this.onFocusObs()\"\n        [standalone]=\"this.standaloneMode()\"\n      ></ta-input-upload>\n    }\n    @case ('slider') {\n      <ta-input-slider\n        [input]=\"input\"\n        [matcher]=\"matcher\"\n        [onFocus]=\"this.onFocusObs()\"\n        [standalone]=\"this.standaloneMode()\"\n      ></ta-input-slider>\n    }\n    @case ('rangeSlider') {\n      <ta-input-range-slider\n        [input]=\"input\"\n        [matcher]=\"matcher\"\n        [onFocus]=\"this.onFocusObs()\"\n        [standalone]=\"this.standaloneMode()\"\n      ></ta-input-range-slider>\n    }\n    @case ('choices') {\n      <ta-input-choices\n        [input]=\"input\"\n        [matcher]=\"matcher\"\n        [onFocus]=\"this.onFocusObs()\"\n        [standalone]=\"this.standaloneMode()\"\n      ></ta-input-choices>\n    }\n    @case ('wysiswyg') {\n      <ta-input-wysiswyg\n        [input]=\"input\"\n        [matcher]=\"matcher\"\n        [onFocus]=\"this.onFocusObs()\"\n        [standalone]=\"this.standaloneMode()\"\n      ></ta-input-wysiswyg>\n    }\n    @case ('translation') {\n      <ta-input-translation [input]=\"input\" [inputsTemplate]=\"inputsTemplate\"></ta-input-translation>\n    }\n    @case ('phone') {\n      <ta-input-phone\n        [input]=\"input\"\n        [matcher]=\"matcher\"\n        [onFocus]=\"this.onFocusObs()\"\n        [standalone]=\"this.standaloneMode()\"\n      ></ta-input-phone>\n    }\n    @case ('address') {\n      <ta-input-address\n        [input]=\"input\"\n        [matcher]=\"matcher\"\n        [onFocus]=\"this.onFocusObs()\"\n        [standalone]=\"this.standaloneMode()\"\n      ></ta-input-address>\n    }\n    @case ('locality') {\n      <ta-input-locality\n        [input]=\"input\"\n        [matcher]=\"matcher\"\n        [onFocus]=\"this.onFocusObs()\"\n        [standalone]=\"this.standaloneMode()\"\n      ></ta-input-locality>\n    }\n    @case ('culture') {\n      <ta-input-culture\n        [input]=\"input\"\n        [matcher]=\"matcher\"\n        [onFocus]=\"this.onFocusObs()\"\n        [standalone]=\"this.standaloneMode()\"\n      ></ta-input-culture>\n    }\n    @case ('component') {\n      <ta-input-component\n        [input]=\"input\"\n        [matcher]=\"matcher\"\n        [onFocus]=\"this.onFocusObs()\"\n        [standalone]=\"this.standaloneMode()\"\n      ></ta-input-component>\n    }\n    @case ('rating') {\n      <ta-input-rating\n        [input]=\"input\"\n        [matcher]=\"matcher\"\n        [onFocus]=\"this.onFocusObs()\"\n        [standalone]=\"this.standaloneMode()\"\n      ></ta-input-rating>\n    }\n  }\n</ng-template>\n",
			styles: [""],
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
					type: CheckboxComponent,
					selector: "ta-input-checkbox"
				},
				{
					kind: "component",
					type: InputChoicesComponent,
					selector: "ta-input-choices"
				},
				{
					kind: "component",
					type: ComponentInputComponent,
					selector: "ta-input-component"
				},
				{
					kind: "component",
					type: CultureComponent,
					selector: "ta-input-culture"
				},
				{
					kind: "component",
					type: DatePickerComponent,
					selector: "ta-input-date-picker"
				},
				{
					kind: "component",
					type: DropdownComponent,
					selector: "ta-input-dropdown",
					inputs: ["space"]
				},
				{
					kind: "component",
					type: LabelComponent,
					selector: "ta-input-label"
				},
				{
					kind: "component",
					type: InputPhoneComponent,
					selector: "ta-input-phone"
				},
				{
					kind: "component",
					type: RadioComponent,
					selector: "ta-input-radio"
				},
				{
					kind: "component",
					type: InputSchemaComponent,
					selector: "ta-input-schema"
				},
				{
					kind: "component",
					type: RangeSliderComponent,
					selector: "ta-input-range-slider"
				},
				{
					kind: "component",
					type: SliderComponent,
					selector: "ta-input-slider"
				},
				{
					kind: "component",
					type: SwitchComponent,
					selector: "ta-input-switch"
				},
				{
					kind: "component",
					type: TextareaComponent,
					selector: "ta-input-textarea"
				},
				{
					kind: "component",
					type: TextBoxComponent,
					selector: "ta-input-textbox",
					inputs: ["space"]
				},
				{
					kind: "component",
					type: TimePickerComponent,
					selector: "ta-input-time-picker"
				},
				{
					kind: "component",
					type: ToggleComponent,
					selector: "ta-input-toggle"
				},
				{
					kind: "component",
					type: UploadComponent,
					selector: "ta-input-upload",
					outputs: ["uploadStatusChanged"]
				},
				{
					kind: "component",
					type: InputImageComponent,
					selector: "ta-input-image"
				},
				{
					kind: "component",
					type: InputImagesComponent,
					selector: "ta-input-images"
				},
				{
					kind: "component",
					type: InputLogoComponent,
					selector: "ta-input-logo"
				},
				{
					kind: "component",
					type: WysiswygComponent,
					selector: "ta-input-wysiswyg"
				},
				{
					kind: "component",
					type: DynamicComponent,
					selector: "ta-input-dynamic",
					inputs: ["inputsTemplate", "input"]
				},
				{
					kind: "component",
					type: PanelComponent,
					selector: "ta-form-panel",
					inputs: ["inputsTemplate", "panel"]
				},
				{
					kind: "component",
					type: InputTranslationComponent,
					selector: "ta-input-translation",
					inputs: ["input", "inputsTemplate"]
				},
				{
					kind: "component",
					type: InputAddressComponent,
					selector: "ta-input-address"
				},
				{
					kind: "component",
					type: InputLocalityComponent,
					selector: "ta-input-locality"
				},
				{
					kind: "component",
					type: RatingComponent,
					selector: "ta-input-rating"
				}
			]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: InputsComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-inputs",
			imports: [
				NgTemplateOutlet,
				CheckboxComponent,
				InputChoicesComponent,
				ComponentInputComponent,
				CultureComponent,
				DatePickerComponent,
				DropdownComponent,
				LabelComponent,
				InputPhoneComponent,
				RadioComponent,
				InputSchemaComponent,
				RangeSliderComponent,
				SliderComponent,
				SwitchComponent,
				TextareaComponent,
				TextBoxComponent,
				TimePickerComponent,
				ToggleComponent,
				UploadComponent,
				InputImageComponent,
				InputImagesComponent,
				InputLogoComponent,
				WysiswygComponent,
				DynamicComponent,
				PanelComponent,
				InputTranslationComponent,
				InputAddressComponent,
				InputLocalityComponent,
				RatingComponent
			],
			template: "<ng-container\n  [ngTemplateOutlet]=\"inputsTemplate\"\n  [ngTemplateOutletContext]=\"{\n    input: this.input(),\n    matcher: this.matcher,\n  }\"\n></ng-container>\n\n<ng-template #inputsTemplate let-input=\"input\" let-matcher=\"matcher\">\n  @switch (input.controlType) {\n    @case ('textbox') {\n      <ta-input-textbox\n        [input]=\"input\"\n        [matcher]=\"matcher\"\n        [onFocus]=\"this.onFocusObs()\"\n        [standalone]=\"this.standaloneMode()\"\n        [space]=\"this.space()\"\n      ></ta-input-textbox>\n    }\n    @case ('textarea') {\n      <ta-input-textarea\n        [input]=\"input\"\n        [matcher]=\"matcher\"\n        [onFocus]=\"this.onFocusObs()\"\n        [standalone]=\"this.standaloneMode()\"\n      ></ta-input-textarea>\n    }\n    @case ('dropdown') {\n      <ta-input-dropdown\n        [input]=\"input\"\n        [matcher]=\"matcher\"\n        [onFocus]=\"this.onFocusObs()\"\n        [standalone]=\"this.standaloneMode()\"\n        [space]=\"this.space()\"\n      ></ta-input-dropdown>\n    }\n    @case ('datePicker') {\n      <ta-input-date-picker\n        [input]=\"input\"\n        [matcher]=\"matcher\"\n        [onFocus]=\"this.onFocusObs()\"\n        [standalone]=\"this.standaloneMode()\"\n      ></ta-input-date-picker>\n    }\n    @case ('timePicker') {\n      <ta-input-time-picker\n        [input]=\"input\"\n        [matcher]=\"matcher\"\n        [onFocus]=\"this.onFocusObs()\"\n        [standalone]=\"this.standaloneMode()\"\n      ></ta-input-time-picker>\n    }\n    @case ('radio') {\n      <ta-input-radio\n        [input]=\"input\"\n        [matcher]=\"matcher\"\n        [onFocus]=\"this.onFocusObs()\"\n        [standalone]=\"this.standaloneMode()\"\n      ></ta-input-radio>\n    }\n    @case ('dynamic') {\n      <ta-input-dynamic [input]=\"input\" [inputsTemplate]=\"inputsTemplate\"></ta-input-dynamic>\n    }\n    @case ('checkbox') {\n      <ta-input-checkbox\n        [input]=\"input\"\n        [matcher]=\"matcher\"\n        [onFocus]=\"this.onFocusObs()\"\n        [standalone]=\"this.standaloneMode()\"\n      ></ta-input-checkbox>\n    }\n    @case ('toggle') {\n      <ta-input-toggle\n        [input]=\"input\"\n        [matcher]=\"matcher\"\n        [onFocus]=\"this.onFocusObs()\"\n        [standalone]=\"this.standaloneMode()\"\n      ></ta-input-toggle>\n    }\n    @case ('panel') {\n      <ta-form-panel [panel]=\"input\" [inputsTemplate]=\"inputsTemplate\"></ta-form-panel>\n    }\n    @case ('label') {\n      <ta-input-label [input]=\"input\"></ta-input-label>\n    }\n    @case ('switch') {\n      <ta-input-switch\n        [input]=\"input\"\n        [matcher]=\"matcher\"\n        [onFocus]=\"this.onFocusObs()\"\n        [standalone]=\"this.standaloneMode()\"\n      ></ta-input-switch>\n    }\n    @case ('images') {\n      <ta-input-images\n        [input]=\"input\"\n        [matcher]=\"matcher\"\n        [onFocus]=\"this.onFocusObs()\"\n        [standalone]=\"this.standaloneMode()\"\n      ></ta-input-images>\n    }\n    @case ('logo') {\n      <ta-input-logo\n        [input]=\"input\"\n        [matcher]=\"matcher\"\n        [onFocus]=\"this.onFocusObs()\"\n        [standalone]=\"this.standaloneMode()\"\n      ></ta-input-logo>\n    }\n    @case ('image') {\n      <ta-input-image\n        [input]=\"input\"\n        [matcher]=\"matcher\"\n        [onFocus]=\"this.onFocusObs()\"\n        [standalone]=\"this.standaloneMode()\"\n      ></ta-input-image>\n    }\n    @case ('schema') {\n      <ta-input-schema\n        [input]=\"input\"\n        [matcher]=\"matcher\"\n        [onFocus]=\"this.onFocusObs()\"\n        [standalone]=\"this.standaloneMode()\"\n      ></ta-input-schema>\n    }\n    @case ('upload') {\n      <ta-input-upload\n        [input]=\"input\"\n        [matcher]=\"matcher\"\n        [onFocus]=\"this.onFocusObs()\"\n        [standalone]=\"this.standaloneMode()\"\n      ></ta-input-upload>\n    }\n    @case ('slider') {\n      <ta-input-slider\n        [input]=\"input\"\n        [matcher]=\"matcher\"\n        [onFocus]=\"this.onFocusObs()\"\n        [standalone]=\"this.standaloneMode()\"\n      ></ta-input-slider>\n    }\n    @case ('rangeSlider') {\n      <ta-input-range-slider\n        [input]=\"input\"\n        [matcher]=\"matcher\"\n        [onFocus]=\"this.onFocusObs()\"\n        [standalone]=\"this.standaloneMode()\"\n      ></ta-input-range-slider>\n    }\n    @case ('choices') {\n      <ta-input-choices\n        [input]=\"input\"\n        [matcher]=\"matcher\"\n        [onFocus]=\"this.onFocusObs()\"\n        [standalone]=\"this.standaloneMode()\"\n      ></ta-input-choices>\n    }\n    @case ('wysiswyg') {\n      <ta-input-wysiswyg\n        [input]=\"input\"\n        [matcher]=\"matcher\"\n        [onFocus]=\"this.onFocusObs()\"\n        [standalone]=\"this.standaloneMode()\"\n      ></ta-input-wysiswyg>\n    }\n    @case ('translation') {\n      <ta-input-translation [input]=\"input\" [inputsTemplate]=\"inputsTemplate\"></ta-input-translation>\n    }\n    @case ('phone') {\n      <ta-input-phone\n        [input]=\"input\"\n        [matcher]=\"matcher\"\n        [onFocus]=\"this.onFocusObs()\"\n        [standalone]=\"this.standaloneMode()\"\n      ></ta-input-phone>\n    }\n    @case ('address') {\n      <ta-input-address\n        [input]=\"input\"\n        [matcher]=\"matcher\"\n        [onFocus]=\"this.onFocusObs()\"\n        [standalone]=\"this.standaloneMode()\"\n      ></ta-input-address>\n    }\n    @case ('locality') {\n      <ta-input-locality\n        [input]=\"input\"\n        [matcher]=\"matcher\"\n        [onFocus]=\"this.onFocusObs()\"\n        [standalone]=\"this.standaloneMode()\"\n      ></ta-input-locality>\n    }\n    @case ('culture') {\n      <ta-input-culture\n        [input]=\"input\"\n        [matcher]=\"matcher\"\n        [onFocus]=\"this.onFocusObs()\"\n        [standalone]=\"this.standaloneMode()\"\n      ></ta-input-culture>\n    }\n    @case ('component') {\n      <ta-input-component\n        [input]=\"input\"\n        [matcher]=\"matcher\"\n        [onFocus]=\"this.onFocusObs()\"\n        [standalone]=\"this.standaloneMode()\"\n      ></ta-input-component>\n    }\n    @case ('rating') {\n      <ta-input-rating\n        [input]=\"input\"\n        [matcher]=\"matcher\"\n        [onFocus]=\"this.onFocusObs()\"\n        [standalone]=\"this.standaloneMode()\"\n      ></ta-input-rating>\n    }\n  }\n</ng-template>\n"
		}]
	}],
	propDecorators: {
		input: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "input",
				required: true
			}]
		}],
		standaloneMode: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "standalone",
				required: false
			}]
		}],
		onFocusObs: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "onFocus",
				required: false
			}]
		}],
		space: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "space",
				required: false
			}]
		}]
	}
});
var FormComponent = class FormComponent extends TaBaseComponent {
	constructor() {
		super();
		this.inputs = input.required(...ngDevMode ? [{ debugName: "inputs" }] : /* istanbul ignore next */ []);
		this.askValidation$ = input(...ngDevMode ? [void 0, { debugName: "askValidation$" }] : /* istanbul ignore next */ []);
		this.askOnDestroy = input(...ngDevMode ? [void 0, { debugName: "askOnDestroy" }] : /* istanbul ignore next */ []);
		this.loader = input(false, ...ngDevMode ? [{ debugName: "loader" }] : /* istanbul ignore next */ []);
		this.error = input({
			status: ENotificationCode.none,
			message: ""
		}, ...ngDevMode ? [{ debugName: "error" }] : /* istanbul ignore next */ []);
		this.border = input(true, ...ngDevMode ? [{ debugName: "border" }] : /* istanbul ignore next */ []);
		this.canDisplayButton = input(true, ...ngDevMode ? [{ debugName: "canDisplayButton" }] : /* istanbul ignore next */ []);
		this.buttonTitle = input("form.save", ...ngDevMode ? [{ debugName: "buttonTitle" }] : /* istanbul ignore next */ []);
		this.onLive = input(false, ...ngDevMode ? [{ debugName: "onLive" }] : /* istanbul ignore next */ []);
		this.valid = output();
		this.isFormValid = output();
		this.form = signal(new FormGroup({}), ...ngDevMode ? [{ debugName: "form" }] : /* istanbul ignore next */ []);
		this.invalidSubmitAsked = signal(false, ...ngDevMode ? [{ debugName: "invalidSubmitAsked" }] : /* istanbul ignore next */ []);
		this._formSubscription = null;
		TaTranslationForm.getInstance();
	}
	ngOnInit() {
		this.form.set(this.toFormGroup(this.inputs()));
		this._watchForm();
		const askValidation = this.askValidation$();
		if (askValidation) this._registerSubscription(askValidation.subscribe((_) => this.onSubmit()));
	}
	ngOnChanges(simpleChanges) {
		if (simpleChanges["inputs"] && !simpleChanges["inputs"].firstChange) {
			this.form.set(this.toFormGroup(this.inputs()));
			this._watchForm();
		}
	}
	ngOnDestroy() {
		super.ngOnDestroy();
		this._formSubscription?.unsubscribe();
		this.inputs().forEach((inputItem) => {
			inputItem.destroy();
		});
		if (this.askOnDestroy()) this.onSubmit();
	}
	onSubmit() {
		if (!this.isValid()) {
			this.form().markAllAsTouched();
			return;
		}
		this.valid.emit(this.form().value);
	}
	handleInvalidSubmit() {
		if (!this.isValid()) {
			this.form().markAllAsTouched();
			this.invalidSubmitAsked.set(true);
		}
	}
	isValid() {
		return this.form().valid && !this.loader();
	}
	toFormGroup(inputs) {
		const group = new FormGroup({});
		if (inputs === null || inputs.length === 0) return group;
		inputs.forEach((input) => {
			input.createFormControl(group);
		});
		return group;
	}
	_watchForm() {
		this._formSubscription?.unsubscribe();
		this._formSubscription = this.form().statusChanges.subscribe(() => this.isFormValid.emit(this.isValid()));
		if (this.onLive()) this._formSubscription.add(this.form().valueChanges.pipe(distinctUntilChanged((prev, curr) => deepEqual(prev, curr))).subscribe(() => this.onSubmit()));
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: FormComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: FormComponent,
			isStandalone: true,
			selector: "ta-form",
			inputs: {
				inputs: {
					classPropertyName: "inputs",
					publicName: "inputs",
					isSignal: true,
					isRequired: true,
					transformFunction: null
				},
				askValidation$: {
					classPropertyName: "askValidation$",
					publicName: "askValidation$",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				askOnDestroy: {
					classPropertyName: "askOnDestroy",
					publicName: "askOnDestroy",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				loader: {
					classPropertyName: "loader",
					publicName: "loader",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				error: {
					classPropertyName: "error",
					publicName: "error",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				border: {
					classPropertyName: "border",
					publicName: "border",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				canDisplayButton: {
					classPropertyName: "canDisplayButton",
					publicName: "canDisplayButton",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				buttonTitle: {
					classPropertyName: "buttonTitle",
					publicName: "buttonTitle",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				onLive: {
					classPropertyName: "onLive",
					publicName: "onLive",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			outputs: {
				valid: "valid",
				isFormValid: "isFormValid"
			},
			usesInheritance: true,
			usesOnChanges: true,
			ngImport: i0,
			template: "<div class=\"form-container flex-full\">\n  <form (ngSubmit)=\"this.onSubmit()\" [formGroup]=\"this.form()\" class=\"flex-column g-space-sm flex-full\">\n    @for (input of this.inputs(); track trackByKey($index, input)) {\n      <div>\n        @if (input.visible$ | async) {\n          <ta-inputs [input]=\"input\"></ta-inputs>\n        }\n      </div>\n    }\n    <!-- Rien à montrer (ni erreur, ni bouton) : pas de bloc vide qui creuse le bas du formulaire. -->\n    @if (this.error().message || this.loader() || (this.canDisplayButton() && this.buttonTitle())) {\n    <div>\n      <ta-notification-inline [message]=\"this.error().message\" [code]=\"this.error().status\" class=\"my-space-sm\">\n        <ta-loader [isLoading]=\"this.loader()\">\n          @if (this.canDisplayButton() && this.buttonTitle()) {\n            <div (click)=\"this.handleInvalidSubmit()\">\n              <ta-button\n                class=\"justify-end\"\n                (action)=\"this.onSubmit()\"\n                [state]=\"!this.isValid() ? 'disabled' : 'classic'\"\n                [stopPropagationActivation]=\"false\"\n                icon=\"check-line\"\n              >\n                {{ this.buttonTitle() | translate }}\n              </ta-button>\n            </div>\n            @if (this.invalidSubmitAsked() && !this.form().valid) {\n              <ta-text class=\"justify-end\" size=\"sm\" color=\"secondary\">\n                {{ 'form.missing-fields' | translate }}\n              </ta-text>\n            }\n          }\n        </ta-loader>\n      </ta-notification-inline>\n    </div>\n    }\n  </form>\n</div>\n",
			styles: [":host{display:flex;flex:1 1 100%}\n"],
			dependencies: [
				{
					kind: "ngmodule",
					type: ReactiveFormsModule
				},
				{
					kind: "directive",
					type: i1.ɵNgNoValidate,
					selector: "form:not([ngNoForm]):not([ngNativeValidate])"
				},
				{
					kind: "directive",
					type: i1.NgControlStatusGroup,
					selector: "[formGroupName],[formArrayName],[ngModelGroup],[formGroup],[formArray],form:not([ngNoForm]),[ngForm]"
				},
				{
					kind: "directive",
					type: i1.FormGroupDirective,
					selector: "[formGroup]",
					inputs: ["formGroup"],
					outputs: ["ngSubmit"],
					exportAs: ["ngForm"]
				},
				{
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
					type: InputsComponent,
					selector: "ta-inputs",
					inputs: [
						"input",
						"standalone",
						"onFocus",
						"space"
					]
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
	type: FormComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-form",
			imports: [
				AsyncPipe,
				ReactiveFormsModule,
				NotificationInlineComponent,
				LoaderComponent,
				ButtonComponent,
				TranslatePipe,
				InputsComponent,
				TextComponent
			],
			template: "<div class=\"form-container flex-full\">\n  <form (ngSubmit)=\"this.onSubmit()\" [formGroup]=\"this.form()\" class=\"flex-column g-space-sm flex-full\">\n    @for (input of this.inputs(); track trackByKey($index, input)) {\n      <div>\n        @if (input.visible$ | async) {\n          <ta-inputs [input]=\"input\"></ta-inputs>\n        }\n      </div>\n    }\n    <!-- Rien à montrer (ni erreur, ni bouton) : pas de bloc vide qui creuse le bas du formulaire. -->\n    @if (this.error().message || this.loader() || (this.canDisplayButton() && this.buttonTitle())) {\n    <div>\n      <ta-notification-inline [message]=\"this.error().message\" [code]=\"this.error().status\" class=\"my-space-sm\">\n        <ta-loader [isLoading]=\"this.loader()\">\n          @if (this.canDisplayButton() && this.buttonTitle()) {\n            <div (click)=\"this.handleInvalidSubmit()\">\n              <ta-button\n                class=\"justify-end\"\n                (action)=\"this.onSubmit()\"\n                [state]=\"!this.isValid() ? 'disabled' : 'classic'\"\n                [stopPropagationActivation]=\"false\"\n                icon=\"check-line\"\n              >\n                {{ this.buttonTitle() | translate }}\n              </ta-button>\n            </div>\n            @if (this.invalidSubmitAsked() && !this.form().valid) {\n              <ta-text class=\"justify-end\" size=\"sm\" color=\"secondary\">\n                {{ 'form.missing-fields' | translate }}\n              </ta-text>\n            }\n          }\n        </ta-loader>\n      </ta-notification-inline>\n    </div>\n    }\n  </form>\n</div>\n",
			styles: [":host{display:flex;flex:1 1 100%}\n"]
		}]
	}],
	ctorParameters: () => [],
	propDecorators: {
		inputs: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "inputs",
				required: true
			}]
		}],
		askValidation$: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "askValidation$",
				required: false
			}]
		}],
		askOnDestroy: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "askOnDestroy",
				required: false
			}]
		}],
		loader: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "loader",
				required: false
			}]
		}],
		error: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "error",
				required: false
			}]
		}],
		border: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "border",
				required: false
			}]
		}],
		canDisplayButton: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "canDisplayButton",
				required: false
			}]
		}],
		buttonTitle: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "buttonTitle",
				required: false
			}]
		}],
		onLive: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "onLive",
				required: false
			}]
		}],
		valid: [{
			type: i0.Output,
			args: ["valid"]
		}],
		isFormValid: [{
			type: i0.Output,
			args: ["isFormValid"]
		}]
	}
});
var EditFieldComponent = class EditFieldComponent extends TaBaseComponent {
	onDocumentClick(targetElement) {
		if (!this.editMode()) return;
		if (targetElement.tagName === "INPUT" && targetElement.type === "file") return;
		if (!this._elementRef.nativeElement.contains(targetElement)) this.validation();
	}
	constructor() {
		super();
		this.getInput = input.required(...ngDevMode ? [{ debugName: "getInput" }] : /* istanbul ignore next */ []);
		this.changeEditMode$ = input(null, ...ngDevMode ? [{ debugName: "changeEditMode$" }] : /* istanbul ignore next */ []);
		this.isLoading = input(false, ...ngDevMode ? [{ debugName: "isLoading" }] : /* istanbul ignore next */ []);
		this.withBorder = input(true, ...ngDevMode ? [{ debugName: "withBorder" }] : /* istanbul ignore next */ []);
		this.disabled = input(false, ...ngDevMode ? [{ debugName: "disabled" }] : /* istanbul ignore next */ []);
		this.newValue = output();
		this.onFocusBehavior = new BehaviorSubject(void 0);
		this.renderInput = signal(null, ...ngDevMode ? [{ debugName: "renderInput" }] : /* istanbul ignore next */ []);
		this.editMode = signal(false, ...ngDevMode ? [{ debugName: "editMode" }] : /* istanbul ignore next */ []);
		this._elementRef = inject(ElementRef);
	}
	ngOnInit() {
		const changeEditMode = this.changeEditMode$();
		if (changeEditMode) this._registerSubscription(changeEditMode.subscribe((value) => this.editMode.set(value)));
		this._setInput();
	}
	ngOnChanges(changes) {
		if (changes["isLoading"] && changes["isLoading"].currentValue !== changes["isLoading"].previousValue && changes["isLoading"].currentValue === false) {
			this._setInput();
			this.editMode.set(false);
		}
	}
	toggleEditMode() {
		this.editMode.set(!this.editMode());
		if (this.editMode()) this.onFocusBehavior.next();
	}
	validation() {
		const input = this.renderInput();
		if (!input) return;
		this.newValue.emit(input.value);
		this.toggleEditMode();
	}
	_setInput() {
		this.renderInput.set(this.getInput()());
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: EditFieldComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: EditFieldComponent,
			isStandalone: true,
			selector: "ta-edit-field",
			inputs: {
				getInput: {
					classPropertyName: "getInput",
					publicName: "getInput",
					isSignal: true,
					isRequired: true,
					transformFunction: null
				},
				changeEditMode$: {
					classPropertyName: "changeEditMode$",
					publicName: "changeEditMode$",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				isLoading: {
					classPropertyName: "isLoading",
					publicName: "isLoading",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				withBorder: {
					classPropertyName: "withBorder",
					publicName: "withBorder",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				disabled: {
					classPropertyName: "disabled",
					publicName: "disabled",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			outputs: { newValue: "newValue" },
			host: { listeners: { "document:click": "onDocumentClick($event.target)" } },
			usesInheritance: true,
			usesOnChanges: true,
			ngImport: i0,
			template: "<ta-loader [isLoading]=\"this.isLoading()\">\n  @let input = this.renderInput(); @if (!this.editMode()) {\n  <div\n    class=\"value-container\"\n    [ngClass]=\"{ 'no-border': !this.withBorder() }\"\n    [class.is-disabled]=\"this.disabled()\"\n    (click)=\"!this.disabled() ? this.toggleEditMode() : null\"\n    appStopPropagation\n  >\n    <ng-content></ng-content>\n  </div>\n  } @else if (input) {\n  <div class=\"align-center g-space-sm\">\n    <ta-inputs\n      class=\"flex-fill\"\n      appStopPropagation\n      [input]=\"input\"\n      [standalone]=\"true\"\n      [onFocus]=\"this.onFocusBehavior\"\n    ></ta-inputs>\n  </div>\n  }\n</ta-loader>\n",
			styles: [".value-container{flex-direction:row;justify-content:space-between;align-items:center;border:1px solid;border-radius:4px;border-color:var(--ta-neutral-300);display:flex;padding:var(--ta-space-sm)}.value-container:hover{border-color:var(--ta-neutral-500)}.value-container.no-border{border:none}.value-container.is-disabled:hover{border-color:var(--ta-neutral-300)}.hidden-icon{visibility:hidden}.value-container:hover .hidden-icon{visibility:visible}\n"],
			dependencies: [
				{
					kind: "directive",
					type: NgClass,
					selector: "[ngClass]",
					inputs: ["class", "ngClass"]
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
					type: InputsComponent,
					selector: "ta-inputs",
					inputs: [
						"input",
						"standalone",
						"onFocus",
						"space"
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
	type: EditFieldComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-edit-field",
			host: { "(document:click)": "onDocumentClick($event.target)" },
			imports: [
				NgClass,
				StopPropagationDirective,
				LoaderComponent,
				InputsComponent
			],
			template: "<ta-loader [isLoading]=\"this.isLoading()\">\n  @let input = this.renderInput(); @if (!this.editMode()) {\n  <div\n    class=\"value-container\"\n    [ngClass]=\"{ 'no-border': !this.withBorder() }\"\n    [class.is-disabled]=\"this.disabled()\"\n    (click)=\"!this.disabled() ? this.toggleEditMode() : null\"\n    appStopPropagation\n  >\n    <ng-content></ng-content>\n  </div>\n  } @else if (input) {\n  <div class=\"align-center g-space-sm\">\n    <ta-inputs\n      class=\"flex-fill\"\n      appStopPropagation\n      [input]=\"input\"\n      [standalone]=\"true\"\n      [onFocus]=\"this.onFocusBehavior\"\n    ></ta-inputs>\n  </div>\n  }\n</ta-loader>\n",
			styles: [".value-container{flex-direction:row;justify-content:space-between;align-items:center;border:1px solid;border-radius:4px;border-color:var(--ta-neutral-300);display:flex;padding:var(--ta-space-sm)}.value-container:hover{border-color:var(--ta-neutral-500)}.value-container.no-border{border:none}.value-container.is-disabled:hover{border-color:var(--ta-neutral-300)}.hidden-icon{visibility:hidden}.value-container:hover .hidden-icon{visibility:visible}\n"]
		}]
	}],
	ctorParameters: () => [],
	propDecorators: {
		getInput: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "getInput",
				required: true
			}]
		}],
		changeEditMode$: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "changeEditMode$",
				required: false
			}]
		}],
		isLoading: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "isLoading",
				required: false
			}]
		}],
		withBorder: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "withBorder",
				required: false
			}]
		}],
		disabled: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "disabled",
				required: false
			}]
		}],
		newValue: [{
			type: i0.Output,
			args: ["newValue"]
		}]
	}
});
export { EditFieldComponent, FormComponent, InputsComponent, MyErrorStateMatcher };

//# sourceMappingURL=ta-form-basic.mjs.map