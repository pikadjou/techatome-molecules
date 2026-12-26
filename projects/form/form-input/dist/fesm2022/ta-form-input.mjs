import * as i0 from "@angular/core";
import { Component, ElementRef, Injectable, computed, importProvidersFrom, inject, input, output, signal, viewChild } from "@angular/core";
import * as i1$1 from "@angular/forms";
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from "@angular/forms";
import { ErrorStateMatcher, provideNativeDateAdapter } from "@angular/material/core";
import { BehaviorSubject, EMPTY, Subject, combineLatest, concatMap, debounceTime, delay, filter, map, merge, of, startWith, switchMap, take, tap } from "rxjs";
import { ModalState, StopPropagationDirective, TaBaseComponent, TaBaseModal, canTakePhoto, downloadFile, getBase64FromFile, getUniqueArray, isNonNullable, loadStylesheet, newGuid, percentage, pickImages, takePhoto, toArray } from "@ta/utils";
import { TaLazyTranslationService, TranslatePipe } from "@ta/translation";
import * as i2$1 from "@angular/material/datepicker";
import { MatDatepickerModule } from "@angular/material/datepicker";
import * as i3$1 from "@angular/material/form-field";
import { MatFormFieldModule } from "@angular/material/form-field";
import * as i4 from "@angular/material/input";
import { MatInputModule } from "@angular/material/input";
import { isEqual } from "date-fns";
import { AsyncPipe, NgClass, NgTemplateOutlet } from "@angular/common";
import { toObservable, toSignal } from "@angular/core/rxjs-interop";
import { FontIconComponent, LocalIconComponent } from "@ta/icons";
import { ButtonComponent, EmptyComponent, LabelComponent as LabelComponent$1, LayoutSideComponent, LayoutSideContentComponent, LayoutSideCtaComponent, LinkComponent, LoaderComponent, MegaoctetComponent, RatingComponent as RatingComponent$1, TaModalComponent, TaOverlayPanelComponent, TextComponent, TitleComponent, UserLogoComponent } from "@ta/ui";
import * as i3 from "@angular/material/timepicker";
import { MatTimepickerModule } from "@angular/material/timepicker";
import { CameraSource } from "@capacitor/camera";
import { TaDocumentsService } from "@ta/services";
import { FileEditComponent, FileListComponent } from "@ta/files-basic";
import * as i2 from "@ngx-translate/core";
import { TranslateModule } from "@ngx-translate/core";
import { InputCheckBox, InputTextBox, phoneValidator } from "@ta/form-model";
import { EditorInputComponent } from "@ta/wysiswyg";
import intlTelInput from "intl-tel-input";
import * as i1 from "@angular/material/progress-bar";
import { MatProgressBarModule } from "@angular/material/progress-bar";
import { FilePicker } from "@capawesome/capacitor-file-picker";
import { MatGoogleMapsAutocompleteModule } from "@angular-material-extensions/google-maps-autocomplete";
var TaAbstractInputComponent = class TaAbstractInputComponent extends TaBaseComponent {
	constructor() {
		super();
		this.input = input.required(...ngDevMode ? [{ debugName: "input" }] : /* istanbul ignore next */ []);
		this.matcher = input(new ErrorStateMatcher(), ...ngDevMode ? [{ debugName: "matcher" }] : /* istanbul ignore next */ []);
		this.standalone = input(false, ...ngDevMode ? [{ debugName: "standalone" }] : /* istanbul ignore next */ []);
		this.autoFocus = input(false, ...ngDevMode ? [{ debugName: "autoFocus" }] : /* istanbul ignore next */ []);
		this._autoFocus$ = new Subject();
		this.onFocus = input(void 0, ...ngDevMode ? [{ debugName: "onFocus" }] : /* istanbul ignore next */ []);
		this.valueChanged = output();
		this.focusedElement = viewChild("focusedElement", {
			...ngDevMode ? { debugName: "focusedElement" } : /* istanbul ignore next */ {},
			read: ElementRef
		});
		this.validators = Validators;
	}
	ngOnInit() {
		if (this.standalone()) this.input().createFormControl();
		this._registerSubscription(this.input().changeValue$.subscribe({ next: (value) => this.onChange(value) }));
	}
	ngAfterViewInit() {
		this._registerSubscription(merge(this._autoFocus$, this.onFocus() ?? EMPTY).pipe(delay(1)).subscribe({ next: () => {
			const focused = this.focusedElement();
			if (focused) {
				focused.nativeElement.click();
				focused.nativeElement.focus();
			}
		} }));
		if (this.autoFocus()) this._autoFocus$.next();
	}
	ngOnDestroy() {
		super.ngOnDestroy();
		if (this.standalone()) this.input().destroy();
	}
	onChange(value) {
		this.valueChanged.emit(value);
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaAbstractInputComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.2.0",
			version: "22.2.6",
			type: TaAbstractInputComponent,
			isStandalone: true,
			selector: "ng-component",
			inputs: {
				input: {
					classPropertyName: "input",
					publicName: "input",
					isSignal: true,
					isRequired: true,
					transformFunction: null
				},
				matcher: {
					classPropertyName: "matcher",
					publicName: "matcher",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				standalone: {
					classPropertyName: "standalone",
					publicName: "standalone",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				autoFocus: {
					classPropertyName: "autoFocus",
					publicName: "autoFocus",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				onFocus: {
					classPropertyName: "onFocus",
					publicName: "onFocus",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			outputs: { valueChanged: "valueChanged" },
			viewQueries: [{
				propertyName: "focusedElement",
				first: true,
				predicate: ["focusedElement"],
				descendants: true,
				read: ElementRef,
				isSignal: true
			}],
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
	type: TaAbstractInputComponent,
	decorators: [{
		type: Component,
		args: [{ template: "" }]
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
		matcher: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "matcher",
				required: false
			}]
		}],
		standalone: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "standalone",
				required: false
			}]
		}],
		autoFocus: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "autoFocus",
				required: false
			}]
		}],
		onFocus: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "onFocus",
				required: false
			}]
		}],
		valueChanged: [{
			type: i0.Output,
			args: ["valueChanged"]
		}],
		focusedElement: [{
			type: i0.ViewChild,
			args: ["focusedElement", {
				read: ElementRef,
				isSignal: true
			}]
		}]
	}
});
var FormLabelComponent = class FormLabelComponent {
	constructor() {
		this.input = input.required(...ngDevMode ? [{ debugName: "input" }] : /* istanbul ignore next */ []);
		this.withMarginBottom = input(true, ...ngDevMode ? [{ debugName: "withMarginBottom" }] : /* istanbul ignore next */ []);
		this.variant = input("field", ...ngDevMode ? [{ debugName: "variant" }] : /* istanbul ignore next */ []);
		this.validators = Validators;
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: FormLabelComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: FormLabelComponent,
			isStandalone: true,
			selector: "ta-form-label",
			inputs: {
				input: {
					classPropertyName: "input",
					publicName: "input",
					isSignal: true,
					isRequired: true,
					transformFunction: null
				},
				withMarginBottom: {
					classPropertyName: "withMarginBottom",
					publicName: "withMarginBottom",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				variant: {
					classPropertyName: "variant",
					publicName: "variant",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			ngImport: i0,
			template: "@if(this.input().label) {\n<label\n  class=\"form-label\"\n  [class.form-label--choice]=\"this.variant() === 'choice'\"\n  [class.mb-space-sm]=\"this.withMarginBottom()\"\n>\n  {{ this.input().label | translate }}\n  @for (validator of this.input().validators; track validator) {\n  <span>\n    @if(validator === validators.required) {\n    <span> * </span>\n    }\n  </span>\n  }\n</label>\n}\n",
			styles: [".form-label{display:block;font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight);color:var(--ta-components-input-label-color);margin-bottom:var(--ta-components-input-label-margin-bottom)}.form-label span{color:var(--ta-components-input-label-required)}.form-label--choice{font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-default-weight);color:var(--ta-text-primary);margin-bottom:0;cursor:pointer}:host-context(.invert) .form-label{color:var(--ta-components-card-invert-secondary)}:host-context(.invert) .form-label--choice{color:var(--ta-components-card-invert-color)}\n"],
			dependencies: [{
				kind: "pipe",
				type: TranslatePipe,
				name: "translate"
			}]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: FormLabelComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-form-label",
			imports: [TranslatePipe],
			template: "@if(this.input().label) {\n<label\n  class=\"form-label\"\n  [class.form-label--choice]=\"this.variant() === 'choice'\"\n  [class.mb-space-sm]=\"this.withMarginBottom()\"\n>\n  {{ this.input().label | translate }}\n  @for (validator of this.input().validators; track validator) {\n  <span>\n    @if(validator === validators.required) {\n    <span> * </span>\n    }\n  </span>\n  }\n</label>\n}\n",
			styles: [".form-label{display:block;font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight);color:var(--ta-components-input-label-color);margin-bottom:var(--ta-components-input-label-margin-bottom)}.form-label span{color:var(--ta-components-input-label-required)}.form-label--choice{font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-default-weight);color:var(--ta-text-primary);margin-bottom:0;cursor:pointer}:host-context(.invert) .form-label{color:var(--ta-components-card-invert-secondary)}:host-context(.invert) .form-label--choice{color:var(--ta-components-card-invert-color)}\n"]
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
		withMarginBottom: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "withMarginBottom",
				required: false
			}]
		}],
		variant: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "variant",
				required: false
			}]
		}]
	}
});
var CheckboxComponent = class CheckboxComponent extends TaAbstractInputComponent {
	constructor() {
		super();
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: CheckboxComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "14.0.0",
			version: "22.2.6",
			type: CheckboxComponent,
			isStandalone: true,
			selector: "ta-input-checkbox",
			usesInheritance: true,
			ngImport: i0,
			template: "<div class=\"custom-checkbox align-center g-space-xs\">\n  <input\n    type=\"checkbox\"\n    #focusedElement\n    (click)=\"this.input().value = !this.input().value\"\n    [checked]=\"this.input().value\"\n    [attr.aria-invalid]=\"this.input().formControl?.invalid\"\n    [disabled]=\"this.input().disabled\"\n  />\n  <ta-form-label\n    [input]=\"this.input()\"\n    [withMarginBottom]=\"false\"\n    variant=\"choice\"\n  ></ta-form-label>\n</div>\n",
			styles: [".custom-checkbox{display:flex;gap:var(--ta-space-sm)}input[type=checkbox]{appearance:none;-webkit-appearance:none;flex:none;margin:0;width:var(--ta-components-control-size);height:var(--ta-components-control-size);border:var(--ta-components-control-border-width) solid var(--ta-components-control-border-color);border-radius:var(--ta-components-control-checkbox-radius);background-color:var(--ta-components-control-background);cursor:pointer;display:grid;place-content:center;transition:all var(--ta-transition-base)}input[type=checkbox]:after{content:\"\";width:5px;height:9px;margin-top:-2px;border:solid transparent;border-width:0 2px 2px 0;transform:rotate(45deg)}input[type=checkbox]:hover:not(:disabled){border-color:var(--ta-border-brand-primary)}input[type=checkbox]:checked{background-color:var(--ta-components-control-checked-background);border-color:var(--ta-components-control-checked-border-color)}input[type=checkbox]:checked:after{border-color:var(--ta-components-control-checked-color)}input[type=checkbox]:focus-visible{outline:none;box-shadow:var(--ta-shadow-focus)}input[type=checkbox]:disabled{border-color:var(--ta-components-control-disabled-border-color);background-color:var(--ta-components-control-disabled-background);cursor:not-allowed}input[type=checkbox]:disabled:after{border-color:var(--ta-components-control-disabled-color)}\n"],
			dependencies: [{
				kind: "component",
				type: FormLabelComponent,
				selector: "ta-form-label",
				inputs: [
					"input",
					"withMarginBottom",
					"variant"
				]
			}]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: CheckboxComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-input-checkbox",
			imports: [FormLabelComponent],
			template: "<div class=\"custom-checkbox align-center g-space-xs\">\n  <input\n    type=\"checkbox\"\n    #focusedElement\n    (click)=\"this.input().value = !this.input().value\"\n    [checked]=\"this.input().value\"\n    [attr.aria-invalid]=\"this.input().formControl?.invalid\"\n    [disabled]=\"this.input().disabled\"\n  />\n  <ta-form-label\n    [input]=\"this.input()\"\n    [withMarginBottom]=\"false\"\n    variant=\"choice\"\n  ></ta-form-label>\n</div>\n",
			styles: [".custom-checkbox{display:flex;gap:var(--ta-space-sm)}input[type=checkbox]{appearance:none;-webkit-appearance:none;flex:none;margin:0;width:var(--ta-components-control-size);height:var(--ta-components-control-size);border:var(--ta-components-control-border-width) solid var(--ta-components-control-border-color);border-radius:var(--ta-components-control-checkbox-radius);background-color:var(--ta-components-control-background);cursor:pointer;display:grid;place-content:center;transition:all var(--ta-transition-base)}input[type=checkbox]:after{content:\"\";width:5px;height:9px;margin-top:-2px;border:solid transparent;border-width:0 2px 2px 0;transform:rotate(45deg)}input[type=checkbox]:hover:not(:disabled){border-color:var(--ta-border-brand-primary)}input[type=checkbox]:checked{background-color:var(--ta-components-control-checked-background);border-color:var(--ta-components-control-checked-border-color)}input[type=checkbox]:checked:after{border-color:var(--ta-components-control-checked-color)}input[type=checkbox]:focus-visible{outline:none;box-shadow:var(--ta-shadow-focus)}input[type=checkbox]:disabled{border-color:var(--ta-components-control-disabled-border-color);background-color:var(--ta-components-control-disabled-background);cursor:not-allowed}input[type=checkbox]:disabled:after{border-color:var(--ta-components-control-disabled-color)}\n"]
		}]
	}],
	ctorParameters: () => []
});
var ColorPickerComponent = class ColorPickerComponent extends TaAbstractInputComponent {
	constructor() {
		super();
	}
	onChangeValue(value) {
		this.input().formControl?.setValue(value);
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: ColorPickerComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "14.0.0",
			version: "22.2.6",
			type: ColorPickerComponent,
			isStandalone: true,
			selector: "ta-input-color-picker",
			usesInheritance: true,
			ngImport: i0,
			template: "<div>\n  <!-- <input\n    [value]=\"this.input().value\"\n    class=\"form-control\"\n    [formControl]=\"$any(this.input().formControl)\"\n    [(colorPicker)]=\"this.input().value\"\n    (colorPickerChange)=\"this.onChangeValue($event)\"\n    [style.background]=\"this.input().value\"\n  /> -->\n</div>\n",
			styles: [".form-control{display:block;width:100%;height:calc(1.5em + .75rem + 2px);padding:var(--ta-space-xs) var(--ta-space-sm);font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight);font-weight:var(--ta-font-weight-regular);line-height:1.5;color:var(--ta-text-primary);background:var(--ta-surface-primary);background-clip:padding-box;border:1px solid var(--ta-border-secondary);border-radius:var(--ta-radius-minimal);transition:border-color .15s ease-in-out,box-shadow .15s ease-in-out}\n"]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: ColorPickerComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-input-color-picker",
			standalone: true,
			template: "<div>\n  <!-- <input\n    [value]=\"this.input().value\"\n    class=\"form-control\"\n    [formControl]=\"$any(this.input().formControl)\"\n    [(colorPicker)]=\"this.input().value\"\n    (colorPickerChange)=\"this.onChangeValue($event)\"\n    [style.background]=\"this.input().value\"\n  /> -->\n</div>\n",
			styles: [".form-control{display:block;width:100%;height:calc(1.5em + .75rem + 2px);padding:var(--ta-space-xs) var(--ta-space-sm);font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight);font-weight:var(--ta-font-weight-regular);line-height:1.5;color:var(--ta-text-primary);background:var(--ta-surface-primary);background-clip:padding-box;border:1px solid var(--ta-border-secondary);border-radius:var(--ta-radius-minimal);transition:border-color .15s ease-in-out,box-shadow .15s ease-in-out}\n"]
		}]
	}],
	ctorParameters: () => []
});
const controlEvents = (input) => toSignal(toObservable(input).pipe(switchMap(({ formControl }) => formControl?.events ?? EMPTY)));
const shownErrors = (input) => {
	const controlEvent = controlEvents(input);
	return computed(() => {
		controlEvent();
		const control = input().formControl;
		return control?.invalid && control.touched ? control.errors : null;
	});
};
const inputValue = (input) => toSignal(toObservable(input).pipe(switchMap((model) => model.changeValue$.pipe(startWith(model.value)))), { initialValue: null });
var InputErrorComponent = class InputErrorComponent {
	constructor() {
		this.input = input.required(...ngDevMode ? [{ debugName: "input" }] : /* istanbul ignore next */ []);
		this.errors = shownErrors(this.input);
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: InputErrorComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: InputErrorComponent,
			isStandalone: true,
			selector: "ta-input-error",
			inputs: { input: {
				classPropertyName: "input",
				publicName: "input",
				isSignal: true,
				isRequired: true,
				transformFunction: null
			} },
			ngImport: i0,
			template: "@if (this.errors()) {\n  <div class=\"error-message\">\n    @if (this.input().formControl?.hasError('message')) {\n      <small class=\"form-text text-danger\">\n        {{ this.input().formControl?.getError('message') }}\n      </small>\n    } @else if (this.input().formControl?.hasError('minlength')) {\n      <small class=\"form-text text-danger\">\n        {{\n          'form.validation.minLength'\n            | translate\n              : { minLength: $safeNavigationMigration(this.input().formControl?.getError('minlength')?.requiredLength) }\n        }}\n      </small>\n    } @else if (this.input().formControl?.hasError('type')) {\n      <div class=\"error\">\n        <small class=\"form-text text-danger\">\n          {{ 'form.text-box.error-occured' | translate }}\n        </small>\n      </div>\n    } @else if (this.input().formControl?.hasError('required')) {\n      <small class=\"form-text text-danger\">\n        {{ 'form.text-box.is-mandatory' | translate }}\n      </small>\n    } @else if (this.input().formControl?.hasError('email')) {\n      <small class=\"form-text text-danger\">\n        {{ 'form.validation.email' | translate }}\n      </small>\n    } @else if (this.input().formControl?.hasError('min')) {\n      <small class=\"form-text text-danger\">\n        {{\n          'form.validation.min'\n            | translate: { min: $safeNavigationMigration(this.input().formControl?.getError('min')?.min) }\n        }}\n      </small>\n    } @else if (this.input().formControl?.hasError('max')) {\n      <small class=\"form-text text-danger\">\n        {{\n          'form.validation.max'\n            | translate: { max: $safeNavigationMigration(this.input().formControl?.getError('max')?.max) }\n        }}\n      </small>\n    } @else if (this.input().formControl?.hasError('maxlength')) {\n      <small class=\"form-text text-danger\">\n        {{\n          'form.validation.maxLength'\n            | translate\n              : { maxLength: $safeNavigationMigration(this.input().formControl?.getError('maxlength')?.requiredLength) }\n        }}\n      </small>\n    } @else if (this.input().formControl?.hasError('validatePhoneNumber')) {\n      <span>{{ 'form.phone.format-error' | translate }}</span>\n    } @else if (this.input().formControl?.hasError('bce')) {\n      <span>{{ 'form.validation.bce' | translate }}</span>\n    }\n  </div>\n}\n",
			styles: [""],
			dependencies: [{
				kind: "pipe",
				type: TranslatePipe,
				name: "translate"
			}]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: InputErrorComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-input-error",
			imports: [TranslatePipe],
			template: "@if (this.errors()) {\n  <div class=\"error-message\">\n    @if (this.input().formControl?.hasError('message')) {\n      <small class=\"form-text text-danger\">\n        {{ this.input().formControl?.getError('message') }}\n      </small>\n    } @else if (this.input().formControl?.hasError('minlength')) {\n      <small class=\"form-text text-danger\">\n        {{\n          'form.validation.minLength'\n            | translate\n              : { minLength: $safeNavigationMigration(this.input().formControl?.getError('minlength')?.requiredLength) }\n        }}\n      </small>\n    } @else if (this.input().formControl?.hasError('type')) {\n      <div class=\"error\">\n        <small class=\"form-text text-danger\">\n          {{ 'form.text-box.error-occured' | translate }}\n        </small>\n      </div>\n    } @else if (this.input().formControl?.hasError('required')) {\n      <small class=\"form-text text-danger\">\n        {{ 'form.text-box.is-mandatory' | translate }}\n      </small>\n    } @else if (this.input().formControl?.hasError('email')) {\n      <small class=\"form-text text-danger\">\n        {{ 'form.validation.email' | translate }}\n      </small>\n    } @else if (this.input().formControl?.hasError('min')) {\n      <small class=\"form-text text-danger\">\n        {{\n          'form.validation.min'\n            | translate: { min: $safeNavigationMigration(this.input().formControl?.getError('min')?.min) }\n        }}\n      </small>\n    } @else if (this.input().formControl?.hasError('max')) {\n      <small class=\"form-text text-danger\">\n        {{\n          'form.validation.max'\n            | translate: { max: $safeNavigationMigration(this.input().formControl?.getError('max')?.max) }\n        }}\n      </small>\n    } @else if (this.input().formControl?.hasError('maxlength')) {\n      <small class=\"form-text text-danger\">\n        {{\n          'form.validation.maxLength'\n            | translate\n              : { maxLength: $safeNavigationMigration(this.input().formControl?.getError('maxlength')?.requiredLength) }\n        }}\n      </small>\n    } @else if (this.input().formControl?.hasError('validatePhoneNumber')) {\n      <span>{{ 'form.phone.format-error' | translate }}</span>\n    } @else if (this.input().formControl?.hasError('bce')) {\n      <span>{{ 'form.validation.bce' | translate }}</span>\n    }\n  </div>\n}\n"
		}]
	}],
	propDecorators: { input: [{
		type: i0.Input,
		args: [{
			isSignal: true,
			alias: "input",
			required: true
		}]
	}] }
});
var InputLayoutComponent = class InputLayoutComponent {
	constructor() {
		this.input = input.required(...ngDevMode ? [{ debugName: "input" }] : /* istanbul ignore next */ []);
		this.errors = shownErrors(this.input);
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: InputLayoutComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.1.0",
			version: "22.2.6",
			type: InputLayoutComponent,
			isStandalone: true,
			selector: "ta-input-layout",
			inputs: { input: {
				classPropertyName: "input",
				publicName: "input",
				isSignal: true,
				isRequired: true,
				transformFunction: null
			} },
			ngImport: i0,
			template: "<ta-form-label [input]=\"this.input()\"></ta-form-label>\n\n<div\n  class=\"input-layout-container\"\n  [ngClass]=\"[this.errors() ? 'error' : '']\"\n>\n  <ng-content></ng-content>\n</div>\n<ta-input-error [input]=\"this.input()\"></ta-input-error>\n",
			styles: [".input-layout-container{width:100%;display:flex;flex-direction:column}.error-message{color:var(--ta-components-input-error-color);font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight);margin-top:var(--ta-space-xs)}\n"],
			dependencies: [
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
					type: InputErrorComponent,
					selector: "ta-input-error",
					inputs: ["input"]
				},
				{
					kind: "directive",
					type: NgClass,
					selector: "[ngClass]",
					inputs: ["class", "ngClass"]
				}
			]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: InputLayoutComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-input-layout",
			imports: [
				FormLabelComponent,
				InputErrorComponent,
				NgClass
			],
			template: "<ta-form-label [input]=\"this.input()\"></ta-form-label>\n\n<div\n  class=\"input-layout-container\"\n  [ngClass]=\"[this.errors() ? 'error' : '']\"\n>\n  <ng-content></ng-content>\n</div>\n<ta-input-error [input]=\"this.input()\"></ta-input-error>\n",
			styles: [".input-layout-container{width:100%;display:flex;flex-direction:column}.error-message{color:var(--ta-components-input-error-color);font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight);margin-top:var(--ta-space-xs)}\n"]
		}]
	}],
	propDecorators: { input: [{
		type: i0.Input,
		args: [{
			isSignal: true,
			alias: "input",
			required: true
		}]
	}] }
});
var DatePickerComponent = class DatePickerComponent extends TaAbstractInputComponent {
	constructor() {
		super();
		this.picker = viewChild.required("picker", ...ngDevMode ? [{ debugName: "picker" }] : /* istanbul ignore next */ []);
		this.range = new FormGroup({
			start: new FormControl(null),
			end: new FormControl(null)
		});
		this._registerSubscription(this.range.valueChanges.subscribe({ next: (value) => {
			if (value.start && value.end && isEqual(value.start, value.end)) {
				this.input().value = value.start;
				return;
			}
			this.input().value = {
				start: value.start,
				end: value.end
			};
		} }));
	}
	onDateSelect(event) {
		if (!event.value) return;
		this.input().value = event.value;
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: DatePickerComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: DatePickerComponent,
			isStandalone: true,
			selector: "ta-input-date-picker",
			viewQueries: [{
				propertyName: "picker",
				first: true,
				predicate: ["picker"],
				descendants: true,
				isSignal: true
			}],
			usesInheritance: true,
			ngImport: i0,
			template: "@if (this.input()) {\n  <ta-input-layout [input]=\"this.input()\">\n    @if (!this.input().rangeEnabled) {\n      <div class=\"align-center\" [class.disabled]=\"this.input().disabled\">\n        <input\n          matInput\n          #focusedElement\n          class=\"form-control\"\n          [matDatepicker]=\"picker\"\n          [value]=\"this.input().value\"\n          (dateInput)=\"this.onDateSelect($event)\"\n          (click)=\"picker.open()\"\n          [min]=\"this.input().minDate\"\n          [max]=\"this.input().maxDate\"\n          readonly\n        />\n        <mat-datepicker #picker></mat-datepicker>\n        <mat-datepicker-toggle matSuffix [for]=\"picker\"></mat-datepicker-toggle>\n      </div>\n    } @else {\n      <div class=\"align-center\">\n        <mat-date-range-input [formGroup]=\"this.range\" [rangePicker]=\"picker\">\n          <input\n            matStartDate\n            #focusedElement\n            placeholder=\"Start date\"\n            [min]=\"this.input().minDate\"\n            [max]=\"this.input().maxDate\"\n            formControlName=\"start\"\n            readonly\n          />\n          <input\n            matEndDate\n            placeholder=\"End date\"\n            [min]=\"this.input().minDate\"\n            [max]=\"this.input().maxDate\"\n            formControlName=\"end\"\n            readonly\n          />\n        </mat-date-range-input>\n        <mat-date-range-picker touchUi #picker></mat-date-range-picker>\n        <mat-datepicker-toggle matSuffix [for]=\"picker\"></mat-datepicker-toggle>\n      </div>\n    }\n  </ta-input-layout>\n}\n",
			styles: [".disabled{border-color:var(--ta-neutral-300);pointer-events:none}\n"],
			dependencies: [
				{
					kind: "ngmodule",
					type: ReactiveFormsModule
				},
				{
					kind: "directive",
					type: i1$1.DefaultValueAccessor,
					selector: "input:not([type=checkbox]):not([ngNoCva])[formControlName],textarea:not([ngNoCva])[formControlName],input:not([type=checkbox]):not([ngNoCva])[formControl],textarea:not([ngNoCva])[formControl],input:not([type=checkbox]):not([ngNoCva])[ngModel],textarea:not([ngNoCva])[ngModel],[ngDefaultControl]"
				},
				{
					kind: "directive",
					type: i1$1.NgControlStatus,
					selector: "[formControlName],[ngModel],[formControl]"
				},
				{
					kind: "directive",
					type: i1$1.NgControlStatusGroup,
					selector: "[formGroupName],[formArrayName],[ngModelGroup],[formGroup],[formArray],form:not([ngNoForm]),[ngForm]"
				},
				{
					kind: "directive",
					type: i1$1.FormGroupDirective,
					selector: "[formGroup]",
					inputs: ["formGroup"],
					outputs: ["ngSubmit"],
					exportAs: ["ngForm"]
				},
				{
					kind: "directive",
					type: i1$1.FormControlName,
					selector: "[formControlName]",
					inputs: [
						"formControlName",
						"disabled",
						"ngModel"
					],
					outputs: ["ngModelChange"]
				},
				{
					kind: "ngmodule",
					type: MatDatepickerModule
				},
				{
					kind: "component",
					type: i2$1.MatDatepicker,
					selector: "mat-datepicker",
					exportAs: ["matDatepicker"]
				},
				{
					kind: "directive",
					type: i2$1.MatDatepickerInput,
					selector: "input[matDatepicker]",
					inputs: [
						"matDatepicker",
						"min",
						"max",
						"matDatepickerFilter"
					],
					exportAs: ["matDatepickerInput"]
				},
				{
					kind: "component",
					type: i2$1.MatDatepickerToggle,
					selector: "mat-datepicker-toggle",
					inputs: [
						"for",
						"tabIndex",
						"aria-label",
						"disabled",
						"disableRipple"
					],
					exportAs: ["matDatepickerToggle"]
				},
				{
					kind: "component",
					type: i2$1.MatDateRangeInput,
					selector: "mat-date-range-input",
					inputs: [
						"rangePicker",
						"required",
						"dateFilter",
						"min",
						"max",
						"disabled",
						"separator",
						"comparisonStart",
						"comparisonEnd"
					],
					exportAs: ["matDateRangeInput"]
				},
				{
					kind: "directive",
					type: i2$1.MatStartDate,
					selector: "input[matStartDate]",
					outputs: ["dateChange", "dateInput"]
				},
				{
					kind: "directive",
					type: i2$1.MatEndDate,
					selector: "input[matEndDate]",
					outputs: ["dateChange", "dateInput"]
				},
				{
					kind: "component",
					type: i2$1.MatDateRangePicker,
					selector: "mat-date-range-picker",
					exportAs: ["matDateRangePicker"]
				},
				{
					kind: "ngmodule",
					type: MatFormFieldModule
				},
				{
					kind: "directive",
					type: i3$1.MatSuffix,
					selector: "[matSuffix], [matIconSuffix], [matTextSuffix]",
					inputs: ["matTextSuffix"]
				},
				{
					kind: "ngmodule",
					type: MatInputModule
				},
				{
					kind: "directive",
					type: i4.MatInput,
					selector: "input[matInput], textarea[matInput], select[matNativeControl],      input[matNativeControl], textarea[matNativeControl]",
					inputs: [
						"disabled",
						"id",
						"placeholder",
						"name",
						"required",
						"type",
						"errorStateMatcher",
						"aria-describedby",
						"value",
						"readonly",
						"disabledInteractive"
					],
					exportAs: ["matInput"]
				},
				{
					kind: "component",
					type: InputLayoutComponent,
					selector: "ta-input-layout",
					inputs: ["input"]
				}
			]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: DatePickerComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-input-date-picker",
			imports: [
				ReactiveFormsModule,
				MatDatepickerModule,
				MatFormFieldModule,
				MatInputModule,
				InputLayoutComponent
			],
			template: "@if (this.input()) {\n  <ta-input-layout [input]=\"this.input()\">\n    @if (!this.input().rangeEnabled) {\n      <div class=\"align-center\" [class.disabled]=\"this.input().disabled\">\n        <input\n          matInput\n          #focusedElement\n          class=\"form-control\"\n          [matDatepicker]=\"picker\"\n          [value]=\"this.input().value\"\n          (dateInput)=\"this.onDateSelect($event)\"\n          (click)=\"picker.open()\"\n          [min]=\"this.input().minDate\"\n          [max]=\"this.input().maxDate\"\n          readonly\n        />\n        <mat-datepicker #picker></mat-datepicker>\n        <mat-datepicker-toggle matSuffix [for]=\"picker\"></mat-datepicker-toggle>\n      </div>\n    } @else {\n      <div class=\"align-center\">\n        <mat-date-range-input [formGroup]=\"this.range\" [rangePicker]=\"picker\">\n          <input\n            matStartDate\n            #focusedElement\n            placeholder=\"Start date\"\n            [min]=\"this.input().minDate\"\n            [max]=\"this.input().maxDate\"\n            formControlName=\"start\"\n            readonly\n          />\n          <input\n            matEndDate\n            placeholder=\"End date\"\n            [min]=\"this.input().minDate\"\n            [max]=\"this.input().maxDate\"\n            formControlName=\"end\"\n            readonly\n          />\n        </mat-date-range-input>\n        <mat-date-range-picker touchUi #picker></mat-date-range-picker>\n        <mat-datepicker-toggle matSuffix [for]=\"picker\"></mat-datepicker-toggle>\n      </div>\n    }\n  </ta-input-layout>\n}\n",
			styles: [".disabled{border-color:var(--ta-neutral-300);pointer-events:none}\n"]
		}]
	}],
	ctorParameters: () => [],
	propDecorators: { picker: [{
		type: i0.ViewChild,
		args: ["picker", { isSignal: true }]
	}] }
});
var TaTranslationInput = class TaTranslationInput extends TaLazyTranslationService {
	constructor() {
		super("input");
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaTranslationInput,
			deps: [],
			target: i0.ɵɵFactoryTarget.Injectable
		});
	}
	static {
		this.ɵprov = i0.ɵɵngDeclareInjectable({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaTranslationInput,
			providedIn: "root"
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: TaTranslationInput,
	decorators: [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}],
	ctorParameters: () => []
});
var DropdownComponent = class DropdownComponent extends TaAbstractInputComponent {
	constructor() {
		super();
		this.space = input(true, ...ngDevMode ? [{ debugName: "space" }] : /* istanbul ignore next */ []);
		this.overlayPanelRef = viewChild.required(TaOverlayPanelComponent, ...ngDevMode ? [{ debugName: "overlayPanelRef" }] : /* istanbul ignore next */ []);
		this.optionsList = signal([], ...ngDevMode ? [{ debugName: "optionsList" }] : /* istanbul ignore next */ []);
		this.filteredOptions = signal([], ...ngDevMode ? [{ debugName: "filteredOptions" }] : /* istanbul ignore next */ []);
		TaTranslationInput.getInstance();
	}
	ngOnInit() {
		super.ngOnInit();
		this._registerSubscription(this.input().options$.subscribe((options) => {
			this.optionsList.set(options);
			this.filteredOptions.set(this._cap(this.optionsList()));
		}));
	}
	_cap(options) {
		return this.input().maxResults ? options.slice(0, this.input().maxResults) : options;
	}
	getOptionName(id) {
		const found = this.optionsList().find((opt) => opt.id === id);
		return found ? found.name : "";
	}
	onMenuSelect(selectedId) {
		if (this.input().multiple) {
			let currentValue = this.input().value || [];
			if (currentValue.includes(selectedId)) currentValue = currentValue.filter((v) => v !== selectedId);
			else currentValue = [...currentValue, selectedId];
			this.input().value = currentValue;
		} else {
			this.input().value = selectedId;
			this.overlayPanelRef().close();
		}
	}
	onOverlayClosed() {
		this.filteredOptions.set(this._cap(this.optionsList()));
	}
	isSelected(id) {
		const currentValue = this.input().value;
		return this.input().multiple ? Array.isArray(currentValue) && currentValue.includes(id) : currentValue === id;
	}
	selectOption(id, event) {
		this.onMenuSelect(id);
	}
	onSearchChange(event) {
		if (!this.input().withSearch) return;
		const searchTerm = event.target.value.trim();
		const filtered = searchTerm.length >= 0 ? this.optionsList().filter((opt) => opt.name.toLowerCase().includes(searchTerm.toLowerCase())) : this.optionsList();
		this.filteredOptions.set(this._cap(filtered));
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: DropdownComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: DropdownComponent,
			isStandalone: true,
			selector: "ta-input-dropdown",
			inputs: { space: {
				classPropertyName: "space",
				publicName: "space",
				isSignal: true,
				isRequired: false,
				transformFunction: null
			} },
			viewQueries: [{
				propertyName: "overlayPanelRef",
				first: true,
				predicate: TaOverlayPanelComponent,
				descendants: true,
				isSignal: true
			}],
			usesInheritance: true,
			ngImport: i0,
			template: "@if (this.input()) {\n  <ta-overlay-panel [panelConfig]=\"{ matchTriggerWidth: true }\" (closed)=\"this.onOverlayClosed()\">\n    <ng-template #panelTrigger>\n      <ta-input-layout [input]=\"this.input()\">\n        <div #focusedElement class=\"custom-dropdown-button form-control\" [class.disabled]=\"this.input().disabled\">\n          <span class=\"selected-value align-center g-space-xs\">\n            @if (!this.input().multiple) {\n              @if (this.input().value) {\n                <span>\n                  {{ this.getOptionName(this.input().value) | translate }}\n                </span>\n              } @else {\n                {{ 'input.dropdown.novalue' | translate }}\n              }\n            } @else if (this.input().multiple) {\n              @for (value of this.input().value; track value) {\n                <ta-label size=\"sm\" class=\"d-flex\">\n                  {{ this.getOptionName(value) | translate }}\n                </ta-label>\n              }\n            }\n          </span>\n          <ta-font-icon name=\"arrow-big-bottom\" type=\"sm\"></ta-font-icon>\n        </div>\n      </ta-input-layout>\n    </ng-template>\n\n    <ng-template #panelContent>\n      <div class=\"custom-menu\">\n        @if (this.input().withSearch) {\n          <input class=\"input-search\" type=\"search\" placeholder=\"Rechercher...\" (input)=\"this.onSearchChange($event)\" />\n        }\n        @for (opt of this.filteredOptions(); track opt.id) {\n          <button\n            [attr.cdkMenuItem]=\"!this.input().multiple ? '' : null\"\n            (click)=\"this.selectOption(opt.id, $event)\"\n            [class.selected]=\"this.isSelected(opt.id)\"\n            [class.disabled]=\"opt.disabled\"\n            class=\"dropdown-option space-between\"\n          >\n            {{ opt.name | translate }}\n            @if (this.isSelected(opt.id)) {\n              <ta-font-icon class=\"checkmark\" name=\"check-line\"></ta-font-icon>\n            }\n          </button>\n        }\n      </div>\n    </ng-template>\n  </ta-overlay-panel>\n}\n",
			styles: [".custom-dropdown-button{text-align:left;display:flex;justify-content:space-between;align-items:center;border:1.5px solid var(--ta-border-tertiary);border-radius:var(--ta-radius-rounded);transition:border-color var(--ta-transition-base),box-shadow var(--ta-transition-base)}.custom-dropdown-button:hover:not(.disabled){border-color:var(--ta-border-hover-primary)}.custom-dropdown-button:focus,.custom-dropdown-button:focus-within{border-color:var(--ta-border-brand-primary);box-shadow:var(--ta-shadow-focus);outline:none}.custom-dropdown-button.disabled{border-color:var(--ta-border-disabled);pointer-events:none;opacity:.6}button .selected-value{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.custom-menu{padding:0;border-radius:var(--ta-radius-rounded);border:1px solid var(--ta-border-tertiary);box-shadow:var(--ta-shadow-black-md);animation:dropdownIn var(--ta-transition-base)}@keyframes dropdownIn{0%{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:translateY(0)}}.input-search{width:100%;display:flex;flex-direction:column;padding:10px;border:none;border-bottom:1px solid var(--ta-border-tertiary);outline:none}.input-search:focus{border:none;border-bottom:1px solid var(--ta-border-tertiary);outline:none;box-shadow:none}.dropdown-option{display:flex;align-items:center;padding:var(--ta-space-sm) var(--ta-space-md);text-align:left;border:none;background:transparent;cursor:pointer;width:100%;transition:background-color var(--ta-transition-fast)}.dropdown-option .checkmark{margin-left:var(--ta-space-sm);color:var(--ta-border-brand-primary)}.dropdown-option:hover{background-color:var(--ta-surface-secondary)}.dropdown-option.selected{background-color:var(--ta-surface-tertiary);font-weight:var(--ta-font-weight-bold)}.dropdown-option.disabled{color:var(--ta-neutral-500);cursor:not-allowed}\n"],
			dependencies: [
				{
					kind: "component",
					type: FontIconComponent,
					selector: "ta-font-icon",
					inputs: ["name", "type"]
				},
				{
					kind: "component",
					type: TaOverlayPanelComponent,
					selector: "ta-overlay-panel",
					inputs: ["panelConfig", "position"],
					outputs: ["closed"]
				},
				{
					kind: "component",
					type: LabelComponent$1,
					selector: "ta-label",
					inputs: [
						"size",
						"type",
						"icon",
						"shape"
					]
				},
				{
					kind: "component",
					type: InputLayoutComponent,
					selector: "ta-input-layout",
					inputs: ["input"]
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
	type: DropdownComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-input-dropdown",
			imports: [
				FontIconComponent,
				TaOverlayPanelComponent,
				LabelComponent$1,
				TranslatePipe,
				InputLayoutComponent
			],
			template: "@if (this.input()) {\n  <ta-overlay-panel [panelConfig]=\"{ matchTriggerWidth: true }\" (closed)=\"this.onOverlayClosed()\">\n    <ng-template #panelTrigger>\n      <ta-input-layout [input]=\"this.input()\">\n        <div #focusedElement class=\"custom-dropdown-button form-control\" [class.disabled]=\"this.input().disabled\">\n          <span class=\"selected-value align-center g-space-xs\">\n            @if (!this.input().multiple) {\n              @if (this.input().value) {\n                <span>\n                  {{ this.getOptionName(this.input().value) | translate }}\n                </span>\n              } @else {\n                {{ 'input.dropdown.novalue' | translate }}\n              }\n            } @else if (this.input().multiple) {\n              @for (value of this.input().value; track value) {\n                <ta-label size=\"sm\" class=\"d-flex\">\n                  {{ this.getOptionName(value) | translate }}\n                </ta-label>\n              }\n            }\n          </span>\n          <ta-font-icon name=\"arrow-big-bottom\" type=\"sm\"></ta-font-icon>\n        </div>\n      </ta-input-layout>\n    </ng-template>\n\n    <ng-template #panelContent>\n      <div class=\"custom-menu\">\n        @if (this.input().withSearch) {\n          <input class=\"input-search\" type=\"search\" placeholder=\"Rechercher...\" (input)=\"this.onSearchChange($event)\" />\n        }\n        @for (opt of this.filteredOptions(); track opt.id) {\n          <button\n            [attr.cdkMenuItem]=\"!this.input().multiple ? '' : null\"\n            (click)=\"this.selectOption(opt.id, $event)\"\n            [class.selected]=\"this.isSelected(opt.id)\"\n            [class.disabled]=\"opt.disabled\"\n            class=\"dropdown-option space-between\"\n          >\n            {{ opt.name | translate }}\n            @if (this.isSelected(opt.id)) {\n              <ta-font-icon class=\"checkmark\" name=\"check-line\"></ta-font-icon>\n            }\n          </button>\n        }\n      </div>\n    </ng-template>\n  </ta-overlay-panel>\n}\n",
			styles: [".custom-dropdown-button{text-align:left;display:flex;justify-content:space-between;align-items:center;border:1.5px solid var(--ta-border-tertiary);border-radius:var(--ta-radius-rounded);transition:border-color var(--ta-transition-base),box-shadow var(--ta-transition-base)}.custom-dropdown-button:hover:not(.disabled){border-color:var(--ta-border-hover-primary)}.custom-dropdown-button:focus,.custom-dropdown-button:focus-within{border-color:var(--ta-border-brand-primary);box-shadow:var(--ta-shadow-focus);outline:none}.custom-dropdown-button.disabled{border-color:var(--ta-border-disabled);pointer-events:none;opacity:.6}button .selected-value{flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.custom-menu{padding:0;border-radius:var(--ta-radius-rounded);border:1px solid var(--ta-border-tertiary);box-shadow:var(--ta-shadow-black-md);animation:dropdownIn var(--ta-transition-base)}@keyframes dropdownIn{0%{opacity:0;transform:translateY(-4px)}to{opacity:1;transform:translateY(0)}}.input-search{width:100%;display:flex;flex-direction:column;padding:10px;border:none;border-bottom:1px solid var(--ta-border-tertiary);outline:none}.input-search:focus{border:none;border-bottom:1px solid var(--ta-border-tertiary);outline:none;box-shadow:none}.dropdown-option{display:flex;align-items:center;padding:var(--ta-space-sm) var(--ta-space-md);text-align:left;border:none;background:transparent;cursor:pointer;width:100%;transition:background-color var(--ta-transition-fast)}.dropdown-option .checkmark{margin-left:var(--ta-space-sm);color:var(--ta-border-brand-primary)}.dropdown-option:hover{background-color:var(--ta-surface-secondary)}.dropdown-option.selected{background-color:var(--ta-surface-tertiary);font-weight:var(--ta-font-weight-bold)}.dropdown-option.disabled{color:var(--ta-neutral-500);cursor:not-allowed}\n"]
		}]
	}],
	ctorParameters: () => [],
	propDecorators: {
		space: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "space",
				required: false
			}]
		}],
		overlayPanelRef: [{
			type: i0.ViewChild,
			args: [i0.forwardRef(() => TaOverlayPanelComponent), { isSignal: true }]
		}]
	}
});
var LabelComponent = class LabelComponent extends TaAbstractInputComponent {
	constructor() {
		super();
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: LabelComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: LabelComponent,
			isStandalone: true,
			selector: "ta-input-label",
			usesInheritance: true,
			ngImport: i0,
			template: "@if(this.input().level) {\n<ta-title [level]=\"this.input().level\" [icon]=\"this.input().icon\">\n  {{ this.input().label | translate }}\n  @if(this.input().required) {\n  <span class=\"required\"> *</span>\n  }\n</ta-title>\n} @else {\n<div class=\"label-text flex-row align-center g-space-sm\">\n  @if(this.input().icon) {\n  <ta-font-icon [name]=\"this.input().icon\" />\n  }\n  <ta-text>{{ this.input().label | translate }}\n    @if(this.input().required) {\n    <span class=\"required\"> *</span>\n    }\n  </ta-text>\n</div>\n}\n",
			styles: [""],
			dependencies: [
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
					selector: "ta-text",
					inputs: [
						"size",
						"isBold",
						"color"
					]
				},
				{
					kind: "component",
					type: FontIconComponent,
					selector: "ta-font-icon",
					inputs: ["name", "type"]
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
	type: LabelComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-input-label",
			imports: [
				TranslatePipe,
				TitleComponent,
				TextComponent,
				FontIconComponent
			],
			template: "@if(this.input().level) {\n<ta-title [level]=\"this.input().level\" [icon]=\"this.input().icon\">\n  {{ this.input().label | translate }}\n  @if(this.input().required) {\n  <span class=\"required\"> *</span>\n  }\n</ta-title>\n} @else {\n<div class=\"label-text flex-row align-center g-space-sm\">\n  @if(this.input().icon) {\n  <ta-font-icon [name]=\"this.input().icon\" />\n  }\n  <ta-text>{{ this.input().label | translate }}\n    @if(this.input().required) {\n    <span class=\"required\"> *</span>\n    }\n  </ta-text>\n</div>\n}\n"
		}]
	}],
	ctorParameters: () => []
});
var RadioComponent = class RadioComponent extends TaAbstractInputComponent {
	constructor() {
		super();
	}
	iconSize(option) {
		return this.hasLabel(option) ? "xs" : "sm";
	}
	hasLabel(option) {
		return !!option.name && option.name.length > 0;
	}
	onOptionClicked(optionId) {
		if (this.input().disabled) return;
		if (this.input().value === optionId) this.input().formControl?.setValue(null);
		else this.input().formControl?.setValue(optionId);
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: RadioComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: RadioComponent,
			isStandalone: true,
			selector: "ta-input-radio",
			usesInheritance: true,
			ngImport: i0,
			template: "<div class=\"radio-label\">\n  <ta-form-label [input]=\"this.input()\"></ta-form-label>\n</div>\n\n<div class=\"radio-container\">\n  @for (option of this.input().options | async; track option.id) {\n  <div\n    class=\"radio-element\"\n    [ngClass]=\"{\n        validated: this.input().value === option.id,\n        disabled: this.input().disabled,\n      }\"\n    (click)=\"this.onOptionClicked(option.id)\"\n  >\n    <div\n      [ngClass]=\"{\n          'button-with-icon': this.hasLabel(option),\n          'only-icon': !this.hasLabel(option),\n        }\"\n    >\n      @if (option.icon) {\n      <ta-local-icon [type]=\"option.icon\" [size]=\"this.iconSize(option)\">\n      </ta-local-icon>\n      } @if (option.name) {\n      <span>\n        {{ option.name | translate }}\n      </span>\n      }\n    </div>\n  </div>\n  }\n</div>\n<ta-input-error [input]=\"this.input()\"></ta-input-error>\n",
			styles: [".radio-label{display:block;padding-bottom:.5em}.button-with-icon{display:flex;flex-direction:row;justify-content:flex-start;align-items:center;column-gap:var(--ta-space-sm)}.only-icon{margin-left:auto;margin-right:auto}.radio-container{display:flex!important;flex-direction:row;flex-wrap:wrap;gap:var(--ta-components-segment-gap)}.radio-container .radio-element{display:flex;flex:1;min-height:50px;border:1px solid var(--ta-border-tertiary);white-space:nowrap;border-radius:var(--ta-components-segment-radius);padding:var(--ta-components-segment-padding-vertical) var(--ta-space-md);box-sizing:border-box;align-items:center;gap:var(--ta-space-sm);justify-content:center;color:var(--ta-components-segment-color);background-color:var(--ta-components-segment-background);font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-default-weight);line-height:28px;font-weight:var(--ta-components-segment-font-weight);cursor:pointer;transition:all var(--ta-transition-base)}.radio-container .radio-element:hover:not(.disabled):not(.validated){background-color:var(--ta-components-segment-hover-background)}.radio-container .radio-element.validated{color:var(--ta-components-segment-selected-color);background-color:var(--ta-components-segment-selected-background);border-color:var(--ta-components-segment-selected-background)}.radio-container .radio-element.validated span{color:var(--ta-components-segment-selected-color)}.radio-container .radio-element.disabled{color:var(--ta-components-segment-disabled-color);background-color:var(--ta-components-segment-disabled-background);cursor:not-allowed}.radio-container .radio-element.disabled app-local-icon,.radio-container .radio-element.disabled ta-local-icon{opacity:.5}\n"],
			dependencies: [
				{
					kind: "directive",
					type: NgClass,
					selector: "[ngClass]",
					inputs: ["class", "ngClass"]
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
					type: InputErrorComponent,
					selector: "ta-input-error",
					inputs: ["input"]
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
	type: RadioComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-input-radio",
			imports: [
				NgClass,
				AsyncPipe,
				LocalIconComponent,
				FormLabelComponent,
				InputErrorComponent,
				TranslatePipe
			],
			template: "<div class=\"radio-label\">\n  <ta-form-label [input]=\"this.input()\"></ta-form-label>\n</div>\n\n<div class=\"radio-container\">\n  @for (option of this.input().options | async; track option.id) {\n  <div\n    class=\"radio-element\"\n    [ngClass]=\"{\n        validated: this.input().value === option.id,\n        disabled: this.input().disabled,\n      }\"\n    (click)=\"this.onOptionClicked(option.id)\"\n  >\n    <div\n      [ngClass]=\"{\n          'button-with-icon': this.hasLabel(option),\n          'only-icon': !this.hasLabel(option),\n        }\"\n    >\n      @if (option.icon) {\n      <ta-local-icon [type]=\"option.icon\" [size]=\"this.iconSize(option)\">\n      </ta-local-icon>\n      } @if (option.name) {\n      <span>\n        {{ option.name | translate }}\n      </span>\n      }\n    </div>\n  </div>\n  }\n</div>\n<ta-input-error [input]=\"this.input()\"></ta-input-error>\n",
			styles: [".radio-label{display:block;padding-bottom:.5em}.button-with-icon{display:flex;flex-direction:row;justify-content:flex-start;align-items:center;column-gap:var(--ta-space-sm)}.only-icon{margin-left:auto;margin-right:auto}.radio-container{display:flex!important;flex-direction:row;flex-wrap:wrap;gap:var(--ta-components-segment-gap)}.radio-container .radio-element{display:flex;flex:1;min-height:50px;border:1px solid var(--ta-border-tertiary);white-space:nowrap;border-radius:var(--ta-components-segment-radius);padding:var(--ta-components-segment-padding-vertical) var(--ta-space-md);box-sizing:border-box;align-items:center;gap:var(--ta-space-sm);justify-content:center;color:var(--ta-components-segment-color);background-color:var(--ta-components-segment-background);font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-default-weight);line-height:28px;font-weight:var(--ta-components-segment-font-weight);cursor:pointer;transition:all var(--ta-transition-base)}.radio-container .radio-element:hover:not(.disabled):not(.validated){background-color:var(--ta-components-segment-hover-background)}.radio-container .radio-element.validated{color:var(--ta-components-segment-selected-color);background-color:var(--ta-components-segment-selected-background);border-color:var(--ta-components-segment-selected-background)}.radio-container .radio-element.validated span{color:var(--ta-components-segment-selected-color)}.radio-container .radio-element.disabled{color:var(--ta-components-segment-disabled-color);background-color:var(--ta-components-segment-disabled-background);cursor:not-allowed}.radio-container .radio-element.disabled app-local-icon,.radio-container .radio-element.disabled ta-local-icon{opacity:.5}\n"]
		}]
	}],
	ctorParameters: () => []
});
var RatingComponent = class RatingComponent extends TaAbstractInputComponent {
	constructor() {
		super();
	}
	ngOnInit() {
		super.ngOnInit();
	}
	onRatingChange(value) {
		this.input().formControl?.setValue(value);
		this.onChange(value);
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: RatingComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "14.0.0",
			version: "22.2.6",
			type: RatingComponent,
			isStandalone: true,
			selector: "ta-input-rating",
			usesInheritance: true,
			ngImport: i0,
			template: "<ta-input-layout [input]=\"this.input()\">\n  <ta-rating\n    [value]=\"this.input().value || 0\"\n    [max]=\"this.input().max\"\n    [size]=\"this.input().size\"\n    [readonly]=\"this.input().readonly || this.input().formControl?.disabled || false\"\n    [showHover]=\"!this.input().readonly\"\n    (ratingChange)=\"this.onRatingChange($event)\"\n  >\n  </ta-rating>\n</ta-input-layout>\n",
			styles: [":host{display:block}:host ta-rating{display:inline-block}\n"],
			dependencies: [
				{
					kind: "ngmodule",
					type: ReactiveFormsModule
				},
				{
					kind: "component",
					type: InputLayoutComponent,
					selector: "ta-input-layout",
					inputs: ["input"]
				},
				{
					kind: "component",
					type: RatingComponent$1,
					selector: "ta-rating",
					inputs: [
						"value",
						"variant",
						"showValue",
						"max",
						"size",
						"color",
						"emptyColor",
						"readonly",
						"showHover",
						"containerClass"
					],
					outputs: ["ratingChange", "hoverChange"]
				}
			]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: RatingComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-input-rating",
			imports: [
				ReactiveFormsModule,
				InputLayoutComponent,
				RatingComponent$1
			],
			template: "<ta-input-layout [input]=\"this.input()\">\n  <ta-rating\n    [value]=\"this.input().value || 0\"\n    [max]=\"this.input().max\"\n    [size]=\"this.input().size\"\n    [readonly]=\"this.input().readonly || this.input().formControl?.disabled || false\"\n    [showHover]=\"!this.input().readonly\"\n    (ratingChange)=\"this.onRatingChange($event)\"\n  >\n  </ta-rating>\n</ta-input-layout>\n",
			styles: [":host{display:block}:host ta-rating{display:inline-block}\n"]
		}]
	}],
	ctorParameters: () => []
});
var SliderComponent = class SliderComponent extends TaAbstractInputComponent {
	constructor() {
		super();
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: SliderComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "14.0.0",
			version: "22.2.6",
			type: SliderComponent,
			isStandalone: true,
			selector: "ta-input-slider",
			usesInheritance: true,
			ngImport: i0,
			template: "<ta-input-layout [input]=\"this.input()\">\n  <div class=\"slider-container\">\n    <input\n      type=\"range\"\n      [min]=\"this.input().min\"\n      [max]=\"this.input().max\"\n      [formControl]=\"$any(this.input().formControl)\"\n      class=\"slider-input\"\n      [attr.aria-invalid]=\"this.input().formControl?.invalid\"\n    />\n  </div>\n</ta-input-layout>\n",
			styles: [".slider-container{width:100%;position:relative}.slider-input{width:100%;margin:0;accent-color:var(--ta-surface-brand-primary);cursor:pointer}.slider-input:focus-visible{outline:none;box-shadow:var(--ta-shadow-focus)}.slider-input:disabled{accent-color:var(--ta-components-control-disabled-border-color);cursor:not-allowed}\n"],
			dependencies: [
				{
					kind: "component",
					type: InputLayoutComponent,
					selector: "ta-input-layout",
					inputs: ["input"]
				},
				{
					kind: "ngmodule",
					type: ReactiveFormsModule
				},
				{
					kind: "directive",
					type: i1$1.DefaultValueAccessor,
					selector: "input:not([type=checkbox]):not([ngNoCva])[formControlName],textarea:not([ngNoCva])[formControlName],input:not([type=checkbox]):not([ngNoCva])[formControl],textarea:not([ngNoCva])[formControl],input:not([type=checkbox]):not([ngNoCva])[ngModel],textarea:not([ngNoCva])[ngModel],[ngDefaultControl]"
				},
				{
					kind: "directive",
					type: i1$1.RangeValueAccessor,
					selector: "input[type=range]:not([ngNoCva])[formControlName],input[type=range]:not([ngNoCva])[formControl],input[type=range]:not([ngNoCva])[ngModel]"
				},
				{
					kind: "directive",
					type: i1$1.NgControlStatus,
					selector: "[formControlName],[ngModel],[formControl]"
				},
				{
					kind: "directive",
					type: i1$1.FormControlDirective,
					selector: "[formControl]",
					inputs: [
						"formControl",
						"disabled",
						"ngModel"
					],
					outputs: ["ngModelChange"],
					exportAs: ["ngForm"]
				}
			]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: SliderComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-input-slider",
			imports: [InputLayoutComponent, ReactiveFormsModule],
			template: "<ta-input-layout [input]=\"this.input()\">\n  <div class=\"slider-container\">\n    <input\n      type=\"range\"\n      [min]=\"this.input().min\"\n      [max]=\"this.input().max\"\n      [formControl]=\"$any(this.input().formControl)\"\n      class=\"slider-input\"\n      [attr.aria-invalid]=\"this.input().formControl?.invalid\"\n    />\n  </div>\n</ta-input-layout>\n",
			styles: [".slider-container{width:100%;position:relative}.slider-input{width:100%;margin:0;accent-color:var(--ta-surface-brand-primary);cursor:pointer}.slider-input:focus-visible{outline:none;box-shadow:var(--ta-shadow-focus)}.slider-input:disabled{accent-color:var(--ta-components-control-disabled-border-color);cursor:not-allowed}\n"]
		}]
	}],
	ctorParameters: () => []
});
var RangeSliderComponent = class RangeSliderComponent extends TaAbstractInputComponent {
	constructor() {
		super(...arguments);
		this.low = computed(() => this.input().value?.min ?? this.input().min, ...ngDevMode ? [{ debugName: "low" }] : /* istanbul ignore next */ []);
		this.high = computed(() => this.input().value?.max ?? this.input().max, ...ngDevMode ? [{ debugName: "high" }] : /* istanbul ignore next */ []);
		this.lowPercent = computed(() => this._percent(this.low()), ...ngDevMode ? [{ debugName: "lowPercent" }] : /* istanbul ignore next */ []);
		this.highPercent = computed(() => this._percent(this.high()), ...ngDevMode ? [{ debugName: "highPercent" }] : /* istanbul ignore next */ []);
		this.lowLabel = computed(() => this.input().format(this.low(), this.low() <= this.input().min), ...ngDevMode ? [{ debugName: "lowLabel" }] : /* istanbul ignore next */ []);
		this.highLabel = computed(() => this.input().format(this.high(), this.high() >= this.input().max), ...ngDevMode ? [{ debugName: "highLabel" }] : /* istanbul ignore next */ []);
		this._first = signal(null, ...ngDevMode ? [{ debugName: "_first" }] : /* istanbul ignore next */ []);
		this._second = signal(null, ...ngDevMode ? [{ debugName: "_second" }] : /* istanbul ignore next */ []);
		this.first = computed(() => this._isInSync() ? this._first() : this.low(), ...ngDevMode ? [{ debugName: "first" }] : /* istanbul ignore next */ []);
		this.second = computed(() => this._isInSync() ? this._second() : this.high(), ...ngDevMode ? [{ debugName: "second" }] : /* istanbul ignore next */ []);
	}
	onFirst(value) {
		this._move(value, this.second());
	}
	onSecond(value) {
		this._move(this.first(), value);
	}
	_move(first, second) {
		this._first.set(first);
		this._second.set(second);
		this.input().value = {
			max: Math.max(first, second),
			min: Math.min(first, second)
		};
	}
	_isInSync() {
		const first = this._first();
		const second = this._second();
		return first !== null && second !== null && Math.min(first, second) === this.low() && Math.max(first, second) === this.high();
	}
	_percent(value) {
		const span = this.input().max - this.input().min;
		return span > 0 ? percentage(value - this.input().min, span) : 0;
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: RangeSliderComponent,
			deps: null,
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "14.0.0",
			version: "22.2.6",
			type: RangeSliderComponent,
			isStandalone: true,
			selector: "ta-input-range-slider",
			usesInheritance: true,
			ngImport: i0,
			template: "<ta-input-layout [input]=\"this.input()\">\n  <div class=\"range-slider\" [class.is-disabled]=\"this.input().disabled\">\n    <div class=\"range-slider-values\" aria-hidden=\"true\">\n      <span class=\"range-slider-value\">{{ this.lowLabel() }}</span>\n      <span class=\"range-slider-value\">{{ this.highLabel() }}</span>\n    </div>\n    <div class=\"range-slider-track\">\n      <div\n        class=\"range-slider-fill\"\n        [style.left.%]=\"this.lowPercent()\"\n        [style.width.%]=\"this.highPercent() - this.lowPercent()\"\n      ></div>\n      <input\n        #focusedElement\n        type=\"range\"\n        class=\"range-slider-input\"\n        [min]=\"this.input().min\"\n        [max]=\"this.input().max\"\n        [step]=\"this.input().step\"\n        [disabled]=\"this.input().disabled || this.input().readonly\"\n        [attr.aria-label]=\"'form.range-slider.minimum' | translate: { label: (this.input().label | translate) }\"\n        [ngModel]=\"this.first()\"\n        (ngModelChange)=\"this.onFirst($event)\"\n      />\n      <input\n        type=\"range\"\n        class=\"range-slider-input\"\n        [min]=\"this.input().min\"\n        [max]=\"this.input().max\"\n        [step]=\"this.input().step\"\n        [disabled]=\"this.input().disabled || this.input().readonly\"\n        [attr.aria-label]=\"'form.range-slider.maximum' | translate: { label: (this.input().label | translate) }\"\n        [ngModel]=\"this.second()\"\n        (ngModelChange)=\"this.onSecond($event)\"\n      />\n    </div>\n  </div>\n</ta-input-layout>\n",
			styles: [".range-slider{display:flex;flex-direction:column;gap:var(--ta-space-sm);width:100%}.range-slider-values{display:flex;flex-direction:row;justify-content:space-between;gap:var(--ta-space-sm);min-width:0}.range-slider-value{font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight);color:var(--ta-components-input-label-color);min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}:host-context(.invert) .range-slider-value{color:var(--ta-components-card-invert-secondary)}.range-slider-track{position:relative;height:var(--ta-components-control-switch-thumb-size)}.range-slider-track:before{content:\"\";position:absolute;inset:50% 0 auto;height:var(--ta-space-xs);transform:translateY(-50%);border-radius:var(--ta-radius-pill);background:var(--ta-components-control-switch-track-background)}.range-slider-fill{position:absolute;top:50%;height:var(--ta-space-xs);transform:translateY(-50%);border-radius:var(--ta-radius-pill);background:var(--ta-surface-brand-secondary)}.range-slider-input{position:absolute;inset:0;width:100%;height:100%;margin:0;background:transparent;pointer-events:none;appearance:none;-webkit-appearance:none}.range-slider-input::-webkit-slider-runnable-track{background:transparent}.range-slider-input::-moz-range-track{background:transparent}.range-slider-input::-webkit-slider-thumb{-webkit-appearance:none;pointer-events:auto;width:var(--ta-components-control-switch-thumb-size);height:var(--ta-components-control-switch-thumb-size);border:var(--ta-components-control-border-width) solid var(--ta-surface-brand-primary);border-radius:var(--ta-radius-pill);background:var(--ta-components-control-switch-thumb-background);cursor:pointer}.range-slider-input::-moz-range-thumb{pointer-events:auto;width:var(--ta-components-control-switch-thumb-size);height:var(--ta-components-control-switch-thumb-size);border:var(--ta-components-control-border-width) solid var(--ta-surface-brand-primary);border-radius:var(--ta-radius-pill);background:var(--ta-components-control-switch-thumb-background);cursor:pointer}.range-slider-input:focus-visible{outline:none}.range-slider-input:focus-visible::-webkit-slider-thumb{box-shadow:var(--ta-shadow-focus)}.range-slider-input:focus-visible::-moz-range-thumb{box-shadow:var(--ta-shadow-focus)}.range-slider-input:disabled::-webkit-slider-thumb{border-color:var(--ta-components-control-disabled-border-color);cursor:not-allowed}.range-slider-input:disabled::-moz-range-thumb{border-color:var(--ta-components-control-disabled-border-color);cursor:not-allowed}.range-slider.is-disabled .range-slider-fill{background:var(--ta-components-control-disabled-border-color)}\n"],
			dependencies: [
				{
					kind: "ngmodule",
					type: FormsModule
				},
				{
					kind: "directive",
					type: i1$1.DefaultValueAccessor,
					selector: "input:not([type=checkbox]):not([ngNoCva])[formControlName],textarea:not([ngNoCva])[formControlName],input:not([type=checkbox]):not([ngNoCva])[formControl],textarea:not([ngNoCva])[formControl],input:not([type=checkbox]):not([ngNoCva])[ngModel],textarea:not([ngNoCva])[ngModel],[ngDefaultControl]"
				},
				{
					kind: "directive",
					type: i1$1.RangeValueAccessor,
					selector: "input[type=range]:not([ngNoCva])[formControlName],input[type=range]:not([ngNoCva])[formControl],input[type=range]:not([ngNoCva])[ngModel]"
				},
				{
					kind: "directive",
					type: i1$1.NgControlStatus,
					selector: "[formControlName],[ngModel],[formControl]"
				},
				{
					kind: "directive",
					type: i1$1.NgModel,
					selector: "[ngModel]:not([formControlName]):not([formControl])",
					inputs: [
						"name",
						"disabled",
						"ngModel",
						"ngModelOptions"
					],
					outputs: ["ngModelChange"],
					exportAs: ["ngModel"]
				},
				{
					kind: "component",
					type: InputLayoutComponent,
					selector: "ta-input-layout",
					inputs: ["input"]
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
	type: RangeSliderComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-input-range-slider",
			imports: [
				FormsModule,
				InputLayoutComponent,
				TranslatePipe
			],
			template: "<ta-input-layout [input]=\"this.input()\">\n  <div class=\"range-slider\" [class.is-disabled]=\"this.input().disabled\">\n    <div class=\"range-slider-values\" aria-hidden=\"true\">\n      <span class=\"range-slider-value\">{{ this.lowLabel() }}</span>\n      <span class=\"range-slider-value\">{{ this.highLabel() }}</span>\n    </div>\n    <div class=\"range-slider-track\">\n      <div\n        class=\"range-slider-fill\"\n        [style.left.%]=\"this.lowPercent()\"\n        [style.width.%]=\"this.highPercent() - this.lowPercent()\"\n      ></div>\n      <input\n        #focusedElement\n        type=\"range\"\n        class=\"range-slider-input\"\n        [min]=\"this.input().min\"\n        [max]=\"this.input().max\"\n        [step]=\"this.input().step\"\n        [disabled]=\"this.input().disabled || this.input().readonly\"\n        [attr.aria-label]=\"'form.range-slider.minimum' | translate: { label: (this.input().label | translate) }\"\n        [ngModel]=\"this.first()\"\n        (ngModelChange)=\"this.onFirst($event)\"\n      />\n      <input\n        type=\"range\"\n        class=\"range-slider-input\"\n        [min]=\"this.input().min\"\n        [max]=\"this.input().max\"\n        [step]=\"this.input().step\"\n        [disabled]=\"this.input().disabled || this.input().readonly\"\n        [attr.aria-label]=\"'form.range-slider.maximum' | translate: { label: (this.input().label | translate) }\"\n        [ngModel]=\"this.second()\"\n        (ngModelChange)=\"this.onSecond($event)\"\n      />\n    </div>\n  </div>\n</ta-input-layout>\n",
			styles: [".range-slider{display:flex;flex-direction:column;gap:var(--ta-space-sm);width:100%}.range-slider-values{display:flex;flex-direction:row;justify-content:space-between;gap:var(--ta-space-sm);min-width:0}.range-slider-value{font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight);color:var(--ta-components-input-label-color);min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}:host-context(.invert) .range-slider-value{color:var(--ta-components-card-invert-secondary)}.range-slider-track{position:relative;height:var(--ta-components-control-switch-thumb-size)}.range-slider-track:before{content:\"\";position:absolute;inset:50% 0 auto;height:var(--ta-space-xs);transform:translateY(-50%);border-radius:var(--ta-radius-pill);background:var(--ta-components-control-switch-track-background)}.range-slider-fill{position:absolute;top:50%;height:var(--ta-space-xs);transform:translateY(-50%);border-radius:var(--ta-radius-pill);background:var(--ta-surface-brand-secondary)}.range-slider-input{position:absolute;inset:0;width:100%;height:100%;margin:0;background:transparent;pointer-events:none;appearance:none;-webkit-appearance:none}.range-slider-input::-webkit-slider-runnable-track{background:transparent}.range-slider-input::-moz-range-track{background:transparent}.range-slider-input::-webkit-slider-thumb{-webkit-appearance:none;pointer-events:auto;width:var(--ta-components-control-switch-thumb-size);height:var(--ta-components-control-switch-thumb-size);border:var(--ta-components-control-border-width) solid var(--ta-surface-brand-primary);border-radius:var(--ta-radius-pill);background:var(--ta-components-control-switch-thumb-background);cursor:pointer}.range-slider-input::-moz-range-thumb{pointer-events:auto;width:var(--ta-components-control-switch-thumb-size);height:var(--ta-components-control-switch-thumb-size);border:var(--ta-components-control-border-width) solid var(--ta-surface-brand-primary);border-radius:var(--ta-radius-pill);background:var(--ta-components-control-switch-thumb-background);cursor:pointer}.range-slider-input:focus-visible{outline:none}.range-slider-input:focus-visible::-webkit-slider-thumb{box-shadow:var(--ta-shadow-focus)}.range-slider-input:focus-visible::-moz-range-thumb{box-shadow:var(--ta-shadow-focus)}.range-slider-input:disabled::-webkit-slider-thumb{border-color:var(--ta-components-control-disabled-border-color);cursor:not-allowed}.range-slider-input:disabled::-moz-range-thumb{border-color:var(--ta-components-control-disabled-border-color);cursor:not-allowed}.range-slider.is-disabled .range-slider-fill{background:var(--ta-components-control-disabled-border-color)}\n"]
		}]
	}]
});
var TextareaComponent = class TextareaComponent extends TaAbstractInputComponent {
	constructor() {
		super();
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TextareaComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "14.0.0",
			version: "22.2.6",
			type: TextareaComponent,
			isStandalone: true,
			selector: "ta-input-textarea",
			usesInheritance: true,
			ngImport: i0,
			template: "<ta-input-layout [input]=\"this.input()\">\n  <textarea\n    #focusedElement\n    cdkTextareaAutosize\n    class=\"form-control\"\n    [value]=\"this.input().value\"\n    [formControl]=\"$any(this.input().formControl)\"\n    [attr.aria-invalid]=\"this.input().formControl?.invalid\"\n    [attr.aria-describedby]=\"\n      this.input().formControl?.invalid && this.input().formControl?.touched\n        ? 'error-message'\n        : null\n    \"\n  ></textarea>\n</ta-input-layout>\n",
			styles: [".textarea-container{width:100%}.form-control{height:auto;font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-default-weight)}\n"],
			dependencies: [
				{
					kind: "component",
					type: InputLayoutComponent,
					selector: "ta-input-layout",
					inputs: ["input"]
				},
				{
					kind: "ngmodule",
					type: ReactiveFormsModule
				},
				{
					kind: "directive",
					type: i1$1.DefaultValueAccessor,
					selector: "input:not([type=checkbox]):not([ngNoCva])[formControlName],textarea:not([ngNoCva])[formControlName],input:not([type=checkbox]):not([ngNoCva])[formControl],textarea:not([ngNoCva])[formControl],input:not([type=checkbox]):not([ngNoCva])[ngModel],textarea:not([ngNoCva])[ngModel],[ngDefaultControl]"
				},
				{
					kind: "directive",
					type: i1$1.NgControlStatus,
					selector: "[formControlName],[ngModel],[formControl]"
				},
				{
					kind: "directive",
					type: i1$1.FormControlDirective,
					selector: "[formControl]",
					inputs: [
						"formControl",
						"disabled",
						"ngModel"
					],
					outputs: ["ngModelChange"],
					exportAs: ["ngForm"]
				}
			]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: TextareaComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-input-textarea",
			imports: [InputLayoutComponent, ReactiveFormsModule],
			template: "<ta-input-layout [input]=\"this.input()\">\n  <textarea\n    #focusedElement\n    cdkTextareaAutosize\n    class=\"form-control\"\n    [value]=\"this.input().value\"\n    [formControl]=\"$any(this.input().formControl)\"\n    [attr.aria-invalid]=\"this.input().formControl?.invalid\"\n    [attr.aria-describedby]=\"\n      this.input().formControl?.invalid && this.input().formControl?.touched\n        ? 'error-message'\n        : null\n    \"\n  ></textarea>\n</ta-input-layout>\n",
			styles: [".textarea-container{width:100%}.form-control{height:auto;font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-default-weight)}\n"]
		}]
	}],
	ctorParameters: () => []
});
var TextBoxComponent = class TextBoxComponent extends TaAbstractInputComponent {
	constructor() {
		super();
		this.space = input(true, ...ngDevMode ? [{ debugName: "space" }] : /* istanbul ignore next */ []);
		this.hide = signal(false, ...ngDevMode ? [{ debugName: "hide" }] : /* istanbul ignore next */ []);
		this.isPassword = computed(() => this.input().type === "password", ...ngDevMode ? [{ debugName: "isPassword" }] : /* istanbul ignore next */ []);
	}
	ngOnInit() {
		super.ngOnInit();
		if (this.isPassword()) this.hide.set(true);
	}
	iconClicked() {
		this.input().iconClicked?.();
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TextBoxComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: TextBoxComponent,
			isStandalone: true,
			selector: "ta-input-textbox",
			inputs: { space: {
				classPropertyName: "space",
				publicName: "space",
				isSignal: true,
				isRequired: false,
				transformFunction: null
			} },
			usesInheritance: true,
			ngImport: i0,
			template: "@if (this.input().type === 'textarea') {\n<ta-input-textarea\n  [input]=\"this.input()\"\n  [matcher]=\"this.matcher()\"\n></ta-input-textarea>\n} @else {\n<ta-input-layout [input]=\"this.input()\">\n  <div>\n    <input\n      #box\n      #focusedElement\n      class=\"form-control\"\n      [formControl]=\"$any(this.input().formControl)\"\n      [readonly]=\"this.input().disabled || this.input().readonly\"\n      [type]=\"this.isPassword() && !this.hide() ? 'text' : this.input().type\"\n      [attr.step]=\"this.input().step || null\"\n      (keyup)=\"this.onChange(box.value)\"\n    />\n    @if (this.isPassword()) {\n    <span class=\"toggle-icon\" (click)=\"this.hide.set(!this.hide())\">\n      <ta-font-icon name=\"eye\"></ta-font-icon>\n    </span>\n    }\n  </div>\n</ta-input-layout>\n}\n",
			styles: [".form-control{box-sizing:border-box}\n"],
			dependencies: [
				{
					kind: "component",
					type: FontIconComponent,
					selector: "ta-font-icon",
					inputs: ["name", "type"]
				},
				{
					kind: "ngmodule",
					type: ReactiveFormsModule
				},
				{
					kind: "directive",
					type: i1$1.DefaultValueAccessor,
					selector: "input:not([type=checkbox]):not([ngNoCva])[formControlName],textarea:not([ngNoCva])[formControlName],input:not([type=checkbox]):not([ngNoCva])[formControl],textarea:not([ngNoCva])[formControl],input:not([type=checkbox]):not([ngNoCva])[ngModel],textarea:not([ngNoCva])[ngModel],[ngDefaultControl]"
				},
				{
					kind: "directive",
					type: i1$1.NgControlStatus,
					selector: "[formControlName],[ngModel],[formControl]"
				},
				{
					kind: "directive",
					type: i1$1.FormControlDirective,
					selector: "[formControl]",
					inputs: [
						"formControl",
						"disabled",
						"ngModel"
					],
					outputs: ["ngModelChange"],
					exportAs: ["ngForm"]
				},
				{
					kind: "component",
					type: TextareaComponent,
					selector: "ta-input-textarea"
				},
				{
					kind: "component",
					type: InputLayoutComponent,
					selector: "ta-input-layout",
					inputs: ["input"]
				}
			]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: TextBoxComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-input-textbox",
			imports: [
				FontIconComponent,
				ReactiveFormsModule,
				TextareaComponent,
				InputLayoutComponent
			],
			template: "@if (this.input().type === 'textarea') {\n<ta-input-textarea\n  [input]=\"this.input()\"\n  [matcher]=\"this.matcher()\"\n></ta-input-textarea>\n} @else {\n<ta-input-layout [input]=\"this.input()\">\n  <div>\n    <input\n      #box\n      #focusedElement\n      class=\"form-control\"\n      [formControl]=\"$any(this.input().formControl)\"\n      [readonly]=\"this.input().disabled || this.input().readonly\"\n      [type]=\"this.isPassword() && !this.hide() ? 'text' : this.input().type\"\n      [attr.step]=\"this.input().step || null\"\n      (keyup)=\"this.onChange(box.value)\"\n    />\n    @if (this.isPassword()) {\n    <span class=\"toggle-icon\" (click)=\"this.hide.set(!this.hide())\">\n      <ta-font-icon name=\"eye\"></ta-font-icon>\n    </span>\n    }\n  </div>\n</ta-input-layout>\n}\n",
			styles: [".form-control{box-sizing:border-box}\n"]
		}]
	}],
	ctorParameters: () => [],
	propDecorators: { space: [{
		type: i0.Input,
		args: [{
			isSignal: true,
			alias: "space",
			required: false
		}]
	}] }
});
var SwitchComponent = class SwitchComponent extends TaAbstractInputComponent {
	constructor() {
		super();
		TaTranslationInput.getInstance();
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: SwitchComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: SwitchComponent,
			isStandalone: true,
			selector: "ta-input-switch",
			usesInheritance: true,
			ngImport: i0,
			template: "<div>\n  @switch (this.input().matchtype()) { @case ('textbox') {\n  <ta-input-textbox [input]=\"$any(this.input())\"></ta-input-textbox>\n  } @case ('number') {\n  <ta-input-textbox [input]=\"$any(this.input())\"></ta-input-textbox>\n  } @case ('checkbox') {\n  <ta-input-checkbox [input]=\"$any(this.input())\"></ta-input-checkbox>\n  } @case ('datePicker') {\n  <ta-input-date-picker [input]=\"$any(this.input())\"></ta-input-date-picker>\n  } @case ('dropdown') {\n  <ta-input-dropdown [input]=\"$any(this.input())\"></ta-input-dropdown>\n  } @default {\n  <span>{{ \"input.switch.novalue\" | translate }}</span>\n  } }\n</div>\n",
			styles: [".mat-form-field{display:block}.form-control{display:block;width:100%;height:calc(1.5em + .75rem + 2px);padding:var(--ta-space-xs) var(--ta-space-sm);font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight);font-weight:var(--ta-font-weight-regular);line-height:1.5;color:var(--ta-text-primary);background:var(--ta-surface-primary);background-clip:padding-box;border:1px solid var(--ta-border-secondary);border-radius:var(--ta-radius-minimal);transition:border-color .15s ease-in-out,box-shadow .15s ease-in-out}\n"],
			dependencies: [
				{
					kind: "component",
					type: TextBoxComponent,
					selector: "ta-input-textbox",
					inputs: ["space"]
				},
				{
					kind: "component",
					type: CheckboxComponent,
					selector: "ta-input-checkbox"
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
	type: SwitchComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-input-switch",
			imports: [
				TextBoxComponent,
				CheckboxComponent,
				DatePickerComponent,
				DropdownComponent,
				TranslatePipe
			],
			template: "<div>\n  @switch (this.input().matchtype()) { @case ('textbox') {\n  <ta-input-textbox [input]=\"$any(this.input())\"></ta-input-textbox>\n  } @case ('number') {\n  <ta-input-textbox [input]=\"$any(this.input())\"></ta-input-textbox>\n  } @case ('checkbox') {\n  <ta-input-checkbox [input]=\"$any(this.input())\"></ta-input-checkbox>\n  } @case ('datePicker') {\n  <ta-input-date-picker [input]=\"$any(this.input())\"></ta-input-date-picker>\n  } @case ('dropdown') {\n  <ta-input-dropdown [input]=\"$any(this.input())\"></ta-input-dropdown>\n  } @default {\n  <span>{{ \"input.switch.novalue\" | translate }}</span>\n  } }\n</div>\n",
			styles: [".mat-form-field{display:block}.form-control{display:block;width:100%;height:calc(1.5em + .75rem + 2px);padding:var(--ta-space-xs) var(--ta-space-sm);font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight);font-weight:var(--ta-font-weight-regular);line-height:1.5;color:var(--ta-text-primary);background:var(--ta-surface-primary);background-clip:padding-box;border:1px solid var(--ta-border-secondary);border-radius:var(--ta-radius-minimal);transition:border-color .15s ease-in-out,box-shadow .15s ease-in-out}\n"]
		}]
	}],
	ctorParameters: () => []
});
const TIME_PATTERN = /^(\d{1,2}):(\d{2})/;
const timeToDate = (time) => {
	const match = TIME_PATTERN.exec(time ?? "");
	if (!match) return null;
	const hours = Number(match[1]);
	const minutes = Number(match[2]);
	if (hours > 23 || minutes > 59) return null;
	const date = /* @__PURE__ */ new Date();
	date.setHours(hours, minutes, 0, 0);
	return date;
};
const dateToTime = (date) => {
	if (!date || Number.isNaN(date.getTime())) return null;
	return `${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}`;
};
var TimePickerComponent = class TimePickerComponent extends TaAbstractInputComponent {
	constructor() {
		super();
		this.timeControl = new FormControl(null);
	}
	ngOnInit() {
		super.ngOnInit();
		const formControl = this.input().formControl;
		this._syncFromForm(formControl?.value ?? this.input().value);
		if (!formControl) return;
		this._registerSubscription(this.timeControl.valueChanges.subscribe({ next: (date) => {
			const time = dateToTime(date);
			if (time !== (formControl.value ?? null)) {
				formControl.setValue(time);
				formControl.markAsDirty();
			}
		} }));
		this._registerSubscription(formControl.valueChanges.subscribe({ next: (value) => this._syncFromForm(value) }));
		this._registerSubscription(formControl.statusChanges.subscribe({ next: () => this._syncDisabled(formControl.disabled) }));
		this._syncDisabled(formControl.disabled);
	}
	onBlur() {
		this.input().formControl?.markAsTouched();
	}
	_syncFromForm(value) {
		if (dateToTime(this.timeControl.value) !== (dateToTime(timeToDate(value)) ?? null)) this.timeControl.setValue(timeToDate(value), { emitEvent: false });
	}
	_syncDisabled(disabled) {
		if (disabled && this.timeControl.enabled) this.timeControl.disable({ emitEvent: false });
		else if (!disabled && this.timeControl.disabled) this.timeControl.enable({ emitEvent: false });
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TimePickerComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "14.0.0",
			version: "22.2.6",
			type: TimePickerComponent,
			isStandalone: true,
			selector: "ta-input-time-picker",
			providers: [provideNativeDateAdapter()],
			usesInheritance: true,
			ngImport: i0,
			template: "<ta-input-layout [input]=\"this.input()\">\n  <input\n    matInput\n    #focusedElement\n    class=\"form-control\"\n    [matTimepicker]=\"picker\"\n    [formControl]=\"this.timeControl\"\n    (blur)=\"this.onBlur()\"\n  />\n  <mat-timepicker #picker interval=\"15min\"></mat-timepicker>\n</ta-input-layout>\n",
			styles: [".mat-form-field{display:block}.time-picker-container{width:100%}\n"],
			dependencies: [
				{
					kind: "component",
					type: InputLayoutComponent,
					selector: "ta-input-layout",
					inputs: ["input"]
				},
				{
					kind: "ngmodule",
					type: ReactiveFormsModule
				},
				{
					kind: "directive",
					type: i1$1.DefaultValueAccessor,
					selector: "input:not([type=checkbox]):not([ngNoCva])[formControlName],textarea:not([ngNoCva])[formControlName],input:not([type=checkbox]):not([ngNoCva])[formControl],textarea:not([ngNoCva])[formControl],input:not([type=checkbox]):not([ngNoCva])[ngModel],textarea:not([ngNoCva])[ngModel],[ngDefaultControl]"
				},
				{
					kind: "directive",
					type: i1$1.NgControlStatus,
					selector: "[formControlName],[ngModel],[formControl]"
				},
				{
					kind: "directive",
					type: i1$1.FormControlDirective,
					selector: "[formControl]",
					inputs: [
						"formControl",
						"disabled",
						"ngModel"
					],
					outputs: ["ngModelChange"],
					exportAs: ["ngForm"]
				},
				{
					kind: "ngmodule",
					type: MatInputModule
				},
				{
					kind: "directive",
					type: i4.MatInput,
					selector: "input[matInput], textarea[matInput], select[matNativeControl],      input[matNativeControl], textarea[matNativeControl]",
					inputs: [
						"disabled",
						"id",
						"placeholder",
						"name",
						"required",
						"type",
						"errorStateMatcher",
						"aria-describedby",
						"value",
						"readonly",
						"disabledInteractive"
					],
					exportAs: ["matInput"]
				},
				{
					kind: "ngmodule",
					type: MatTimepickerModule
				},
				{
					kind: "component",
					type: i3.MatTimepicker,
					selector: "mat-timepicker",
					inputs: [
						"interval",
						"options",
						"disableRipple",
						"aria-label",
						"aria-labelledby",
						"panelClass"
					],
					outputs: [
						"selected",
						"opened",
						"closed"
					],
					exportAs: ["matTimepicker"]
				},
				{
					kind: "directive",
					type: i3.MatTimepickerInput,
					selector: "input[matTimepicker]",
					inputs: [
						"value",
						"matTimepicker",
						"matTimepickerMin",
						"matTimepickerMax",
						"matTimepickerOpenOnClick",
						"disabled"
					],
					outputs: ["valueChange"],
					exportAs: ["matTimepickerInput"]
				}
			]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: TimePickerComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-input-time-picker",
			imports: [
				InputLayoutComponent,
				ReactiveFormsModule,
				MatInputModule,
				MatTimepickerModule
			],
			providers: [provideNativeDateAdapter()],
			template: "<ta-input-layout [input]=\"this.input()\">\n  <input\n    matInput\n    #focusedElement\n    class=\"form-control\"\n    [matTimepicker]=\"picker\"\n    [formControl]=\"this.timeControl\"\n    (blur)=\"this.onBlur()\"\n  />\n  <mat-timepicker #picker interval=\"15min\"></mat-timepicker>\n</ta-input-layout>\n",
			styles: [".mat-form-field{display:block}.time-picker-container{width:100%}\n"]
		}]
	}],
	ctorParameters: () => []
});
var ToggleComponent = class ToggleComponent extends TaAbstractInputComponent {
	stateLabel() {
		return (this.input().value ? this.input().onLabel : this.input().offLabel) ?? null;
	}
	constructor() {
		super();
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: ToggleComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: ToggleComponent,
			isStandalone: true,
			selector: "ta-input-toggle",
			usesInheritance: true,
			ngImport: i0,
			template: "<label class=\"toggle-switch\">\n  <input\n    type=\"checkbox\"\n    (click)=\"this.input().value = !this.input().value\"\n    [checked]=\"this.input().value\"\n    [disabled]=\"this.input().disabled\"\n    [attr.aria-invalid]=\"this.input().formControl?.invalid\"\n  />\n  <span class=\"slider\"></span>\n  @if (this.stateLabel(); as stateLabel) {\n    <span class=\"toggle-state\" [class.is-on]=\"this.input().value\">{{ stateLabel | translate }}</span>\n  }\n  <ta-form-label [input]=\"this.input()\" [withMarginBottom]=\"false\" variant=\"choice\"></ta-form-label>\n</label>\n",
			styles: [".toggle-switch{display:inline-flex;align-items:center;cursor:pointer;-webkit-user-select:none;user-select:none}.toggle-switch input{display:none}.toggle-switch input:checked+.slider{background-color:var(--ta-components-control-switch-checked-track-background)}.toggle-switch input:checked+.slider:before{background-color:var(--ta-components-control-switch-checked-thumb-background);transform:translate(calc(var(--ta-components-control-switch-track-width) - var(--ta-components-control-switch-thumb-size) - 2 * var(--ta-components-control-switch-thumb-offset)))}.toggle-switch input:disabled+.slider{background-color:var(--ta-components-control-disabled-background);border-color:var(--ta-components-control-disabled-border-color);cursor:not-allowed}.toggle-switch input:disabled+.slider:before{background-color:var(--ta-components-control-disabled-border-color)}.toggle-state{font-size:var(--ta-font-body-xs-default-size);font-weight:var(--ta-font-body-xs-default-weight);font-weight:var(--ta-font-weight-bold);letter-spacing:.06em;text-transform:uppercase;color:var(--ta-text-tertiary);margin-right:var(--ta-space-sm);white-space:nowrap}.toggle-state.is-on{color:var(--ta-text-success)}.slider{position:relative;flex:none;width:var(--ta-components-control-switch-track-width);height:var(--ta-components-control-switch-track-height);background-color:var(--ta-components-control-switch-track-background);border-radius:var(--ta-components-control-switch-track-radius);transition:background-color var(--ta-transition-base);margin-right:var(--ta-space-sm)}.slider:before{content:\"\";position:absolute;width:var(--ta-components-control-switch-thumb-size);height:var(--ta-components-control-switch-thumb-size);left:var(--ta-components-control-switch-thumb-offset);top:var(--ta-components-control-switch-thumb-offset);background-color:var(--ta-components-control-switch-thumb-background);border-radius:var(--ta-radius-full);transition:transform var(--ta-transition-base),background-color var(--ta-transition-base)}\n"],
			dependencies: [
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
					kind: "ngmodule",
					type: ReactiveFormsModule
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
	type: ToggleComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-input-toggle",
			imports: [
				FormLabelComponent,
				ReactiveFormsModule,
				TranslatePipe
			],
			template: "<label class=\"toggle-switch\">\n  <input\n    type=\"checkbox\"\n    (click)=\"this.input().value = !this.input().value\"\n    [checked]=\"this.input().value\"\n    [disabled]=\"this.input().disabled\"\n    [attr.aria-invalid]=\"this.input().formControl?.invalid\"\n  />\n  <span class=\"slider\"></span>\n  @if (this.stateLabel(); as stateLabel) {\n    <span class=\"toggle-state\" [class.is-on]=\"this.input().value\">{{ stateLabel | translate }}</span>\n  }\n  <ta-form-label [input]=\"this.input()\" [withMarginBottom]=\"false\" variant=\"choice\"></ta-form-label>\n</label>\n",
			styles: [".toggle-switch{display:inline-flex;align-items:center;cursor:pointer;-webkit-user-select:none;user-select:none}.toggle-switch input{display:none}.toggle-switch input:checked+.slider{background-color:var(--ta-components-control-switch-checked-track-background)}.toggle-switch input:checked+.slider:before{background-color:var(--ta-components-control-switch-checked-thumb-background);transform:translate(calc(var(--ta-components-control-switch-track-width) - var(--ta-components-control-switch-thumb-size) - 2 * var(--ta-components-control-switch-thumb-offset)))}.toggle-switch input:disabled+.slider{background-color:var(--ta-components-control-disabled-background);border-color:var(--ta-components-control-disabled-border-color);cursor:not-allowed}.toggle-switch input:disabled+.slider:before{background-color:var(--ta-components-control-disabled-border-color)}.toggle-state{font-size:var(--ta-font-body-xs-default-size);font-weight:var(--ta-font-body-xs-default-weight);font-weight:var(--ta-font-weight-bold);letter-spacing:.06em;text-transform:uppercase;color:var(--ta-text-tertiary);margin-right:var(--ta-space-sm);white-space:nowrap}.toggle-state.is-on{color:var(--ta-text-success)}.slider{position:relative;flex:none;width:var(--ta-components-control-switch-track-width);height:var(--ta-components-control-switch-track-height);background-color:var(--ta-components-control-switch-track-background);border-radius:var(--ta-components-control-switch-track-radius);transition:background-color var(--ta-transition-base);margin-right:var(--ta-space-sm)}.slider:before{content:\"\";position:absolute;width:var(--ta-components-control-switch-thumb-size);height:var(--ta-components-control-switch-thumb-size);left:var(--ta-components-control-switch-thumb-offset);top:var(--ta-components-control-switch-thumb-offset);background-color:var(--ta-components-control-switch-thumb-background);border-radius:var(--ta-radius-full);transition:transform var(--ta-transition-base),background-color var(--ta-transition-base)}\n"]
		}]
	}],
	ctorParameters: () => []
});
var InputImagesComponent = class InputImagesComponent extends TaAbstractInputComponent {
	constructor() {
		super();
		this.showTakePhoto = signal(false, ...ngDevMode ? [{ debugName: "showTakePhoto" }] : /* istanbul ignore next */ []);
		this._documentsService = inject(TaDocumentsService);
		TaTranslationInput.getInstance();
	}
	async ngOnInit() {
		super.ngOnInit();
		this.showTakePhoto.set(await canTakePhoto());
	}
	async openGallery() {
		const files = (await pickImages()).map((image) => image.file).filter(isNonNullable);
		if (files.length === 0) return;
		this.requestState.asked();
		this._registerSubscription(combineLatest(files.map((file) => this._documentsService.addDocument$({ file }))).subscribe({
			next: (documents) => {
				this.input().value = [...this.input().value || [], ...documents];
				this.requestState.completed();
			},
			error: () => {
				this.requestState.completed();
			}
		}));
	}
	async takePhoto() {
		const file = (await takePhoto(CameraSource.Camera))?.file ?? null;
		if (!file) return;
		this.requestState.asked();
		this._registerSubscription(this._documentsService.addDocument$({ file }).subscribe({
			next: (document) => {
				this.input().value = [...this.input().value || [], document];
				this.requestState.completed();
			},
			error: () => {
				this.requestState.completed();
			}
		}));
	}
	onFileDeleted(fileData) {
		const documents = this.input().value;
		if (!documents) return;
		this.input().value = documents.filter((doc) => doc.url !== fileData.url);
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: InputImagesComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: InputImagesComponent,
			isStandalone: true,
			selector: "ta-input-images",
			usesInheritance: true,
			ngImport: i0,
			template: "<div class=\"row g-0 align-items-center mb-space-2\">\n  <div class=\"col\">\n    <ta-form-label [input]=\"this.input()\"></ta-form-label>\n  </div>\n</div>\n\n<ta-loader [isLoading]=\"this.requestState.isLoading()\" size=\"sm\">\n  <div class=\"flex-column g-space-xs\">\n    @if (this.input().value?.length ?? 0 > 0) {\n    <div class=\"grid g-space-md\">\n      @for(value of this.input().value; track value.id) {\n      <div class=\"image-preview-wrapper one-fourth\">\n        <img [src]=\"value.url\" class=\"image-preview\" />\n        <div class=\"image-remove\">\n          <ta-button\n            type=\"danger\"\n            (action)=\"this.onFileDeleted(value)\"\n            icon=\"delete\"\n          >\n          </ta-button>\n        </div>\n      </div>\n      }\n    </div>\n    }\n    <div class=\"flex-start\">\n      <ta-overlay-panel #addPanel [panelConfig]=\"{ manualTrigger: true, matchTriggerWidth: false }\">\n        <ng-template #panelTrigger>\n          <ta-button type=\"tertiary\" icon=\"add_a_photo\" (action)=\"addPanel.open(true)\">\n            {{ 'input.images.add' | translate }}\n          </ta-button>\n        </ng-template>\n        <ng-template #panelContent>\n          <div class=\"add-image-menu flex-column\">\n            @if (this.showTakePhoto()) {\n              <button type=\"button\" class=\"add-image-option\" (click)=\"this.takePhoto(); addPanel.close()\">\n                <ta-font-icon name=\"add_a_photo\" type=\"sm\"></ta-font-icon>\n                <span>{{ 'input.images.take-photo' | translate }}</span>\n              </button>\n            }\n            <button type=\"button\" class=\"add-image-option\" (click)=\"this.openGallery(); addPanel.close()\">\n              <ta-font-icon name=\"image\" type=\"sm\"></ta-font-icon>\n              <span>{{ 'input.images.gallery' | translate }}</span>\n            </button>\n          </div>\n        </ng-template>\n      </ta-overlay-panel>\n    </div>\n  </div>\n</ta-loader>\n<ta-input-error [input]=\"this.input()\"></ta-input-error>\n",
			styles: [".add-image-menu{padding:var(--ta-space-xs);background-color:var(--ta-surface-primary);border:1px solid var(--ta-border-secondary);border-radius:var(--ta-radius-rounded);box-shadow:var(--ta-shadow-black-sm)}.add-image-option{display:flex;align-items:center;gap:var(--ta-space-sm);width:100%;padding:var(--ta-space-sm) var(--ta-space-md);border:none;background:transparent;border-radius:var(--ta-radius-minimal);color:var(--ta-text-primary);cursor:pointer;white-space:nowrap;text-align:left;font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-default-weight);transition:background-color var(--ta-transition-fast),color var(--ta-transition-fast)}.add-image-option:hover{color:var(--ta-text-brand-primary);background-color:var(--ta-surface-hover)}.image-preview-wrapper{position:relative;background-color:var(--ta-surface-secondary)}.image-preview-wrapper img{border-radius:var(--ta-radius-rounded);aspect-ratio:3/4;overflow:hidden}.image-remove{padding:var(--ta-spacing-sm)}\n"],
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
					type: InputErrorComponent,
					selector: "ta-input-error",
					inputs: ["input"]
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
	type: InputImagesComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-input-images",
			imports: [
				ButtonComponent,
				FontIconComponent,
				FormLabelComponent,
				InputErrorComponent,
				LoaderComponent,
				TaOverlayPanelComponent,
				TranslatePipe
			],
			template: "<div class=\"row g-0 align-items-center mb-space-2\">\n  <div class=\"col\">\n    <ta-form-label [input]=\"this.input()\"></ta-form-label>\n  </div>\n</div>\n\n<ta-loader [isLoading]=\"this.requestState.isLoading()\" size=\"sm\">\n  <div class=\"flex-column g-space-xs\">\n    @if (this.input().value?.length ?? 0 > 0) {\n    <div class=\"grid g-space-md\">\n      @for(value of this.input().value; track value.id) {\n      <div class=\"image-preview-wrapper one-fourth\">\n        <img [src]=\"value.url\" class=\"image-preview\" />\n        <div class=\"image-remove\">\n          <ta-button\n            type=\"danger\"\n            (action)=\"this.onFileDeleted(value)\"\n            icon=\"delete\"\n          >\n          </ta-button>\n        </div>\n      </div>\n      }\n    </div>\n    }\n    <div class=\"flex-start\">\n      <ta-overlay-panel #addPanel [panelConfig]=\"{ manualTrigger: true, matchTriggerWidth: false }\">\n        <ng-template #panelTrigger>\n          <ta-button type=\"tertiary\" icon=\"add_a_photo\" (action)=\"addPanel.open(true)\">\n            {{ 'input.images.add' | translate }}\n          </ta-button>\n        </ng-template>\n        <ng-template #panelContent>\n          <div class=\"add-image-menu flex-column\">\n            @if (this.showTakePhoto()) {\n              <button type=\"button\" class=\"add-image-option\" (click)=\"this.takePhoto(); addPanel.close()\">\n                <ta-font-icon name=\"add_a_photo\" type=\"sm\"></ta-font-icon>\n                <span>{{ 'input.images.take-photo' | translate }}</span>\n              </button>\n            }\n            <button type=\"button\" class=\"add-image-option\" (click)=\"this.openGallery(); addPanel.close()\">\n              <ta-font-icon name=\"image\" type=\"sm\"></ta-font-icon>\n              <span>{{ 'input.images.gallery' | translate }}</span>\n            </button>\n          </div>\n        </ng-template>\n      </ta-overlay-panel>\n    </div>\n  </div>\n</ta-loader>\n<ta-input-error [input]=\"this.input()\"></ta-input-error>\n",
			styles: [".add-image-menu{padding:var(--ta-space-xs);background-color:var(--ta-surface-primary);border:1px solid var(--ta-border-secondary);border-radius:var(--ta-radius-rounded);box-shadow:var(--ta-shadow-black-sm)}.add-image-option{display:flex;align-items:center;gap:var(--ta-space-sm);width:100%;padding:var(--ta-space-sm) var(--ta-space-md);border:none;background:transparent;border-radius:var(--ta-radius-minimal);color:var(--ta-text-primary);cursor:pointer;white-space:nowrap;text-align:left;font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-default-weight);transition:background-color var(--ta-transition-fast),color var(--ta-transition-fast)}.add-image-option:hover{color:var(--ta-text-brand-primary);background-color:var(--ta-surface-hover)}.image-preview-wrapper{position:relative;background-color:var(--ta-surface-secondary)}.image-preview-wrapper img{border-radius:var(--ta-radius-rounded);aspect-ratio:3/4;overflow:hidden}.image-remove{padding:var(--ta-spacing-sm)}\n"]
		}]
	}],
	ctorParameters: () => []
});
var InputImageComponent = class InputImageComponent extends TaAbstractInputComponent {
	constructor() {
		super(...arguments);
		this._value = inputValue(this.input);
		this.selection = computed(() => this._value()?.map((value) => value.url), ...ngDevMode ? [{ debugName: "selection" }] : /* istanbul ignore next */ []);
		this.userInfo = computed(() => this.selection()?.map((selection) => ({
			picture: selection,
			firstname: "",
			lastname: ""
		}))[0], ...ngDevMode ? [{ debugName: "userInfo" }] : /* istanbul ignore next */ []);
		this.isLimitReached = computed(() => {
			const limit = this.input().limit;
			if (limit == null) return false;
			return (this._value()?.length ?? 0) >= limit;
		}, ...ngDevMode ? [{ debugName: "isLimitReached" }] : /* istanbul ignore next */ []);
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: InputImageComponent,
			deps: null,
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: InputImageComponent,
			isStandalone: true,
			selector: "ta-input-image",
			usesInheritance: true,
			ngImport: i0,
			template: "@if (this.userInfo()) {\n<ta-user-logo [user]=\"this.userInfo()\" size=\"xl\"></ta-user-logo>\n}\n",
			styles: [""],
			dependencies: [{
				kind: "component",
				type: UserLogoComponent,
				selector: "ta-user-logo",
				inputs: [
					"user",
					"size",
					"forcedSize",
					"defaultType",
					"shape",
					"tone"
				]
			}]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: InputImageComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-input-image",
			imports: [UserLogoComponent],
			template: "@if (this.userInfo()) {\n<ta-user-logo [user]=\"this.userInfo()\" size=\"xl\"></ta-user-logo>\n}\n"
		}]
	}]
});
var InputLogoComponent = class InputLogoComponent extends TaAbstractInputComponent {
	constructor() {
		super();
		this.showTakePhoto = signal(false, ...ngDevMode ? [{ debugName: "showTakePhoto" }] : /* istanbul ignore next */ []);
		this._documentsService = inject(TaDocumentsService);
		TaTranslationInput.getInstance();
	}
	async ngOnInit() {
		super.ngOnInit();
		this.showTakePhoto.set(await canTakePhoto());
	}
	async openCamera() {
		const photo = await takePhoto(CameraSource.Camera);
		this._uploadLogo(photo?.file ?? null);
	}
	async openGallery() {
		const photo = await takePhoto(CameraSource.Photos);
		this._uploadLogo(photo?.file ?? null);
	}
	removeLogo() {
		this.input().value = null;
	}
	_uploadLogo(logoFile) {
		if (!logoFile) return;
		this.requestState.asked();
		this._registerSubscription(this._documentsService.addDocument$({
			file: logoFile,
			description: "logo"
		}).subscribe({
			next: (document) => {
				this.input().value = document;
				this.requestState.completed();
			},
			error: () => {
				this.requestState.completed();
			}
		}));
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: InputLogoComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: InputLogoComponent,
			isStandalone: true,
			selector: "ta-input-logo",
			usesInheritance: true,
			ngImport: i0,
			template: "<ta-form-label [input]=\"this.input()\"></ta-form-label>\n\n<ta-loader [isLoading]=\"this.requestState.isLoading()\" size=\"sm\">\n  <div class=\"logo-wrapper\">\n    <!-- Désactivé : l'image seule, sans sélecteur ni suppression. -->\n    @if (this.input().disabled) {\n      <div class=\"logo-preview\" [class.has-value]=\"!!this.input().value\">\n        @if (this.input().value) {\n          <img [src]=\"this.input().value.url\" class=\"logo-image\" />\n        } @else {\n          <div class=\"logo-placeholder\">\n            <ta-font-icon name=\"add_a_photo\" type=\"lg\"></ta-font-icon>\n          </div>\n        }\n      </div>\n    } @else {\n    <div class=\"logo-frame\">\n    <ta-overlay-panel #logoPanel [panelConfig]=\"{ matchTriggerWidth: false }\">\n      <ng-template #panelTrigger>\n        <div class=\"logo-preview\" [class.has-value]=\"!!this.input().value\">\n          @if (this.input().value) {\n            <img [src]=\"this.input().value.url\" class=\"logo-image\" />\n            <div class=\"logo-overlay\">\n              <ta-font-icon name=\"edit\" type=\"md\"></ta-font-icon>\n            </div>\n          } @else {\n            <div class=\"logo-placeholder\">\n              <ta-font-icon name=\"add_a_photo\" type=\"lg\"></ta-font-icon>\n              <span class=\"logo-placeholder-text\">{{ 'input.logo.add' | translate }}</span>\n            </div>\n          }\n        </div>\n      </ng-template>\n      <ng-template #panelContent>\n        <div class=\"logo-menu flex-column\">\n          @if (this.showTakePhoto()) {\n            <button type=\"button\" class=\"logo-option\" (click)=\"this.openCamera(); logoPanel.close()\">\n              <ta-font-icon name=\"add_a_photo\" type=\"sm\"></ta-font-icon>\n              <span>{{ 'input.logo.take-photo' | translate }}</span>\n            </button>\n          }\n          <button type=\"button\" class=\"logo-option\" (click)=\"this.openGallery(); logoPanel.close()\">\n            <ta-font-icon name=\"image\" type=\"sm\"></ta-font-icon>\n            <span>{{ 'input.logo.gallery' | translate }}</span>\n          </button>\n        </div>\n      </ng-template>\n    </ta-overlay-panel>\n\n    <!-- La suppression se pose sur le coin de l'image qu'elle retire. -->\n    @if (this.input().value) {\n      <ta-button\n        class=\"logo-remove\"\n        type=\"danger\"\n        size=\"small\"\n        icon=\"delete\"\n        [options]=\"{ circular: 'small' }\"\n        [attr.title]=\"'input.logo.remove' | translate\"\n        [attr.aria-label]=\"'input.logo.remove' | translate\"\n        (action)=\"this.removeLogo()\"\n      ></ta-button>\n    }\n    </div>\n    }\n  </div>\n</ta-loader>\n<ta-input-error [input]=\"this.input()\"></ta-input-error>\n",
			styles: [":host{display:block}.logo-wrapper{flex-direction:column;display:flex;align-items:center;gap:var(--ta-space-sm)}.logo-frame{position:relative}.logo-remove{position:absolute;top:var(--ta-space-xs);right:var(--ta-space-xs)}.logo-preview{position:relative;width:120px;height:120px;border-radius:var(--ta-radius-label);overflow:hidden;cursor:pointer;border:2px dashed var(--ta-border-secondary);background-color:var(--ta-surface-secondary);transition:border-color .2s ease,background-color .2s ease,box-shadow .2s ease}.logo-preview:hover{border-color:var(--ta-brand-500);background-color:var(--ta-surface-hover)}.logo-preview:hover .logo-overlay{opacity:1}.logo-preview:hover .logo-placeholder{color:var(--ta-text-brand)}.logo-preview:hover .logo-placeholder ta-font-icon{transform:scale(1.1)}.logo-preview.has-value{border-style:solid;border-color:var(--ta-border-primary);background-color:var(--ta-surface-primary)}.logo-preview.has-value:hover{box-shadow:var(--ta-shadow-brand-sm);border-color:var(--ta-brand-500)}.logo-menu{padding:var(--ta-space-xs);background-color:var(--ta-surface-primary);border:1px solid var(--ta-border-secondary);border-radius:var(--ta-radius-rounded);box-shadow:var(--ta-shadow-black-sm)}.logo-option{display:flex;align-items:center;gap:var(--ta-space-sm);width:100%;padding:var(--ta-space-sm) var(--ta-space-md);border:none;background:transparent;border-radius:var(--ta-radius-minimal);color:var(--ta-text-primary);cursor:pointer;white-space:nowrap;text-align:left;font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-default-weight);transition:background-color var(--ta-transition-fast),color var(--ta-transition-fast)}.logo-option:hover{color:var(--ta-text-brand-primary);background-color:var(--ta-surface-hover)}.logo-image{width:100%;height:100%;object-fit:cover;display:block}.logo-overlay{position:absolute;inset:0;background-color:#0006;flex-direction:column;align-items:center;display:flex;justify-content:center;margin:auto;opacity:0;transition:opacity .2s ease;color:var(--ta-text-inverse)}.logo-placeholder{width:100%;height:100%;flex-direction:column;align-items:center;display:flex;justify-content:center;margin:auto;gap:var(--ta-space-sm);box-sizing:border-box;padding:var(--ta-space-sm);color:var(--ta-text-tertiary);transition:color .2s ease}.logo-placeholder ta-font-icon{transition:transform .2s ease}.logo-placeholder-text{max-width:100%;text-align:center;overflow-wrap:anywhere;hyphens:auto;font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-bold-weight)}\n"],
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
					type: InputErrorComponent,
					selector: "ta-input-error",
					inputs: ["input"]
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
	type: InputLogoComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-input-logo",
			imports: [
				ButtonComponent,
				FontIconComponent,
				FormLabelComponent,
				InputErrorComponent,
				LoaderComponent,
				TaOverlayPanelComponent,
				TranslatePipe
			],
			template: "<ta-form-label [input]=\"this.input()\"></ta-form-label>\n\n<ta-loader [isLoading]=\"this.requestState.isLoading()\" size=\"sm\">\n  <div class=\"logo-wrapper\">\n    <!-- Désactivé : l'image seule, sans sélecteur ni suppression. -->\n    @if (this.input().disabled) {\n      <div class=\"logo-preview\" [class.has-value]=\"!!this.input().value\">\n        @if (this.input().value) {\n          <img [src]=\"this.input().value.url\" class=\"logo-image\" />\n        } @else {\n          <div class=\"logo-placeholder\">\n            <ta-font-icon name=\"add_a_photo\" type=\"lg\"></ta-font-icon>\n          </div>\n        }\n      </div>\n    } @else {\n    <div class=\"logo-frame\">\n    <ta-overlay-panel #logoPanel [panelConfig]=\"{ matchTriggerWidth: false }\">\n      <ng-template #panelTrigger>\n        <div class=\"logo-preview\" [class.has-value]=\"!!this.input().value\">\n          @if (this.input().value) {\n            <img [src]=\"this.input().value.url\" class=\"logo-image\" />\n            <div class=\"logo-overlay\">\n              <ta-font-icon name=\"edit\" type=\"md\"></ta-font-icon>\n            </div>\n          } @else {\n            <div class=\"logo-placeholder\">\n              <ta-font-icon name=\"add_a_photo\" type=\"lg\"></ta-font-icon>\n              <span class=\"logo-placeholder-text\">{{ 'input.logo.add' | translate }}</span>\n            </div>\n          }\n        </div>\n      </ng-template>\n      <ng-template #panelContent>\n        <div class=\"logo-menu flex-column\">\n          @if (this.showTakePhoto()) {\n            <button type=\"button\" class=\"logo-option\" (click)=\"this.openCamera(); logoPanel.close()\">\n              <ta-font-icon name=\"add_a_photo\" type=\"sm\"></ta-font-icon>\n              <span>{{ 'input.logo.take-photo' | translate }}</span>\n            </button>\n          }\n          <button type=\"button\" class=\"logo-option\" (click)=\"this.openGallery(); logoPanel.close()\">\n            <ta-font-icon name=\"image\" type=\"sm\"></ta-font-icon>\n            <span>{{ 'input.logo.gallery' | translate }}</span>\n          </button>\n        </div>\n      </ng-template>\n    </ta-overlay-panel>\n\n    <!-- La suppression se pose sur le coin de l'image qu'elle retire. -->\n    @if (this.input().value) {\n      <ta-button\n        class=\"logo-remove\"\n        type=\"danger\"\n        size=\"small\"\n        icon=\"delete\"\n        [options]=\"{ circular: 'small' }\"\n        [attr.title]=\"'input.logo.remove' | translate\"\n        [attr.aria-label]=\"'input.logo.remove' | translate\"\n        (action)=\"this.removeLogo()\"\n      ></ta-button>\n    }\n    </div>\n    }\n  </div>\n</ta-loader>\n<ta-input-error [input]=\"this.input()\"></ta-input-error>\n",
			styles: [":host{display:block}.logo-wrapper{flex-direction:column;display:flex;align-items:center;gap:var(--ta-space-sm)}.logo-frame{position:relative}.logo-remove{position:absolute;top:var(--ta-space-xs);right:var(--ta-space-xs)}.logo-preview{position:relative;width:120px;height:120px;border-radius:var(--ta-radius-label);overflow:hidden;cursor:pointer;border:2px dashed var(--ta-border-secondary);background-color:var(--ta-surface-secondary);transition:border-color .2s ease,background-color .2s ease,box-shadow .2s ease}.logo-preview:hover{border-color:var(--ta-brand-500);background-color:var(--ta-surface-hover)}.logo-preview:hover .logo-overlay{opacity:1}.logo-preview:hover .logo-placeholder{color:var(--ta-text-brand)}.logo-preview:hover .logo-placeholder ta-font-icon{transform:scale(1.1)}.logo-preview.has-value{border-style:solid;border-color:var(--ta-border-primary);background-color:var(--ta-surface-primary)}.logo-preview.has-value:hover{box-shadow:var(--ta-shadow-brand-sm);border-color:var(--ta-brand-500)}.logo-menu{padding:var(--ta-space-xs);background-color:var(--ta-surface-primary);border:1px solid var(--ta-border-secondary);border-radius:var(--ta-radius-rounded);box-shadow:var(--ta-shadow-black-sm)}.logo-option{display:flex;align-items:center;gap:var(--ta-space-sm);width:100%;padding:var(--ta-space-sm) var(--ta-space-md);border:none;background:transparent;border-radius:var(--ta-radius-minimal);color:var(--ta-text-primary);cursor:pointer;white-space:nowrap;text-align:left;font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-default-weight);transition:background-color var(--ta-transition-fast),color var(--ta-transition-fast)}.logo-option:hover{color:var(--ta-text-brand-primary);background-color:var(--ta-surface-hover)}.logo-image{width:100%;height:100%;object-fit:cover;display:block}.logo-overlay{position:absolute;inset:0;background-color:#0006;flex-direction:column;align-items:center;display:flex;justify-content:center;margin:auto;opacity:0;transition:opacity .2s ease;color:var(--ta-text-inverse)}.logo-placeholder{width:100%;height:100%;flex-direction:column;align-items:center;display:flex;justify-content:center;margin:auto;gap:var(--ta-space-sm);box-sizing:border-box;padding:var(--ta-space-sm);color:var(--ta-text-tertiary);transition:color .2s ease}.logo-placeholder ta-font-icon{transition:transform .2s ease}.logo-placeholder-text{max-width:100%;text-align:center;overflow-wrap:anywhere;hyphens:auto;font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-bold-weight)}\n"]
		}]
	}],
	ctorParameters: () => []
});
var InputSchemaModal = class InputSchemaModal extends TaBaseModal {
	constructor() {
		super();
		this.askImage$ = new Subject();
		this.imagePath = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAA+gAAAPoAQMAAAB3bUanAAAABlBMVEUAAAD8/vwnjUF/AAAAAXRSTlMAQObYZgAAAAlwSFlzAAAOxAAADsQBlSsOGwAAAcVJREFUeJztzTEBAAAMAiD7l9YYOwYFSC/Fbrfb7Xa73W632+12u91ut9vtdrvdbrfb7Xa73W632+12u91ut9vtdrvdbrfb7Xa73W632+12u91ut9vtdrvdbrfb7Xa73W632+12u91ut9vtdrvdbrfb7Xa73W632+12u91ut9vtdrvdbrfb7Xa73W632+12u91ut9vtdrvdbrfb7Xa73W632+12u91ut9vtdrvdbrfb7Xa73W632+12u91ut9vtdrvdbrfb7Xa73W632+12u91ut9vtdrvdbrfb7Xa73W632+12u91ut9vtdrvdbrfb7Xa73W632+12u91ut9vtdrvdbrfb7Xa73W632+12u91ut9vtdrvdbrfb7Xa73W632+12u91ut9vtdrvdbrfb7Xa73W632+12u91ut9vtdrvdbrfb7Xa73W632+12u91ut9vtdrvdbrfb7Xa73W632+12u91ut9vtdrvdbrfb7Xa73W632+12u91ut9vtdrvdbrfb7Xa73W632+12u91ut9vtdrvdbrfb7Xb7g32cNHwzdl5x4gAAAABJRU5ErkJggg==";
		this.close = () => {
			this.dismiss();
		};
		this.selected = () => {
			this.askImage$.next(null);
		};
	}
	savedImage(blob) {
		const file = new File([blob], newGuid(), { type: blob.type });
		this.confirm({ file: {
			file,
			localUrl: this.imagePath
		} });
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: InputSchemaModal,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "14.0.0",
			version: "22.2.6",
			type: InputSchemaModal,
			isStandalone: true,
			selector: "ta-input-schema-modal",
			usesInheritance: true,
			ngImport: i0,
			template: "<ta-modal [open]=\"this.isOpen()\" size=\"fullscreen\" title=\"\" (closeEvent)=\"this.close()\">\n  <div modal-content class=\"edit-schema-container\">\n    <ta-files-edit\n      [imagePath]=\"this.imagePath\"\n      [saveImage$]=\"this.askImage$\"\n      (savedImage)=\"this.savedImage($event)\"\n    ></ta-files-edit>\n  </div>\n</ta-modal>\n",
			styles: [".edit-schema-container{height:80vh;padding-bottom:70px}\n"],
			dependencies: [{
				kind: "component",
				type: FileEditComponent,
				selector: "ta-files-edit",
				inputs: ["imagePath", "saveImage$"],
				outputs: ["savedImage"]
			}, {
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
			}]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: InputSchemaModal,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-input-schema-modal",
			imports: [FileEditComponent, TaModalComponent],
			template: "<ta-modal [open]=\"this.isOpen()\" size=\"fullscreen\" title=\"\" (closeEvent)=\"this.close()\">\n  <div modal-content class=\"edit-schema-container\">\n    <ta-files-edit\n      [imagePath]=\"this.imagePath\"\n      [saveImage$]=\"this.askImage$\"\n      (savedImage)=\"this.savedImage($event)\"\n    ></ta-files-edit>\n  </div>\n</ta-modal>\n",
			styles: [".edit-schema-container{height:80vh;padding-bottom:70px}\n"]
		}]
	}],
	ctorParameters: () => []
});
var InputSchemaComponent = class InputSchemaComponent extends TaAbstractInputComponent {
	constructor() {
		super();
		this.schemaModal = new ModalState();
		this._value = inputValue(this.input);
		this.pics = computed(() => {
			const url = this._value();
			return url ? [{
				id: 0,
				type: "Image",
				url
			}] : null;
		}, ...ngDevMode ? [{ debugName: "pics" }] : /* istanbul ignore next */ []);
		this.isCircularButton = computed(() => (this.pics()?.length ?? 0) > 0, ...ngDevMode ? [{ debugName: "isCircularButton" }] : /* istanbul ignore next */ []);
	}
	openDialog() {
		this.schemaModal.asked(null);
	}
	async onSavedFile(data) {
		if (!data?.file) return;
		const update = this.input().update;
		if (update) {
			const pics = await update([data.file]);
			if (pics && pics.length > 0 && data.file.file) this.input().formControl?.setValue(await getBase64FromFile(data.file.file));
		}
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: InputSchemaComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: InputSchemaComponent,
			isStandalone: true,
			selector: "ta-input-schema",
			usesInheritance: true,
			ngImport: i0,
			template: "<ta-input-layout [input]=\"this.input()\">\n  <ta-button\n    #focusedElement\n    (action)=\"this.openDialog()\"\n    [options]=\"{ circular: this.isCircularButton() }\"\n    [style]=\"'secondary'\"\n  >\n    <ta-local-icon [type]=\"this.icon.Pencil\"></ta-local-icon>\n  </ta-button>\n\n  @if (this.pics()) {\n    <ta-files-list [files]=\"this.pics()\"></ta-files-list>\n  }\n</ta-input-layout>\n\n<ta-input-schema-modal [modalState]=\"this.schemaModal\" (closeEvent)=\"this.onSavedFile($event)\"></ta-input-schema-modal>\n",
			styles: [""],
			dependencies: [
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
					kind: "component",
					type: FileListComponent,
					selector: "ta-files-list",
					inputs: ["files", "canDeleteFile"],
					outputs: [
						"fileSelected",
						"moreInformationSelected",
						"fileDeleted"
					]
				},
				{
					kind: "component",
					type: InputLayoutComponent,
					selector: "ta-input-layout",
					inputs: ["input"]
				},
				{
					kind: "component",
					type: InputSchemaModal,
					selector: "ta-input-schema-modal"
				}
			]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: InputSchemaComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-input-schema",
			imports: [
				LocalIconComponent,
				ButtonComponent,
				FileListComponent,
				InputLayoutComponent,
				InputSchemaModal
			],
			template: "<ta-input-layout [input]=\"this.input()\">\n  <ta-button\n    #focusedElement\n    (action)=\"this.openDialog()\"\n    [options]=\"{ circular: this.isCircularButton() }\"\n    [style]=\"'secondary'\"\n  >\n    <ta-local-icon [type]=\"this.icon.Pencil\"></ta-local-icon>\n  </ta-button>\n\n  @if (this.pics()) {\n    <ta-files-list [files]=\"this.pics()\"></ta-files-list>\n  }\n</ta-input-layout>\n\n<ta-input-schema-modal [modalState]=\"this.schemaModal\" (closeEvent)=\"this.onSavedFile($event)\"></ta-input-schema-modal>\n"
		}]
	}],
	ctorParameters: () => []
});
var SearchFieldComponent = class SearchFieldComponent extends TaAbstractInputComponent {
	constructor() {
		super();
		this.isOpen = input(false, ...ngDevMode ? [{ debugName: "isOpen" }] : /* istanbul ignore next */ []);
		this.placeholder = input("", ...ngDevMode ? [{ debugName: "placeholder" }] : /* istanbul ignore next */ []);
		this.space = input(true, ...ngDevMode ? [{ debugName: "space" }] : /* istanbul ignore next */ []);
		this.type = input("sm", ...ngDevMode ? [{ debugName: "type" }] : /* istanbul ignore next */ []);
		this.valueCompleted = output();
		this.isDeployed = signal(false, ...ngDevMode ? [{ debugName: "isDeployed" }] : /* istanbul ignore next */ []);
		this.focusTextBox = signal(false, ...ngDevMode ? [{ debugName: "focusTextBox" }] : /* istanbul ignore next */ []);
		this.keyPress = (event) => {
			if (event.key === "Enter") this.iconClicked();
		};
	}
	ngOnInit() {
		super.ngOnInit();
		this.isDeployed.set(this.isOpen());
		if (this.input().value) this.isDeployed.set(true);
		this.input().createFormControl();
	}
	ngOnDestroy() {
		super.ngOnDestroy();
		this.input().destroy();
	}
	iconClicked() {
		if (!this.isDeployed()) {
			this.isDeployed.set(true);
			return;
		}
		this.valueCompleted.emit(this.input().value ?? "");
		if (!this.input().value && !this.isOpen()) this.isDeployed.set(false);
	}
	focus() {
		this.focusTextBox.set(true);
	}
	focusOut() {
		this.focusTextBox.set(false);
		if (!this.isOpen()) this.isDeployed.set(!!this.input().value);
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: SearchFieldComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.1.0",
			version: "22.2.6",
			type: SearchFieldComponent,
			isStandalone: true,
			selector: "ta-search-field",
			inputs: {
				isOpen: {
					classPropertyName: "isOpen",
					publicName: "isOpen",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				placeholder: {
					classPropertyName: "placeholder",
					publicName: "placeholder",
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
				},
				type: {
					classPropertyName: "type",
					publicName: "type",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			outputs: { valueCompleted: "valueCompleted" },
			host: { listeners: { "window:keyup": "keyPress($event)" } },
			usesInheritance: true,
			ngImport: i0,
			template: "<ta-input-layout [input]=\"this.input()\">\n  <div\n    class=\"input-group\"\n    [class.isDeployed]=\"this.isDeployed()\"\n    [class.focus]=\"this.focusTextBox()\"\n  >\n    <div class=\"search-div\" appStopPropagation (click)=\"this.iconClicked()\">\n      <div class=\"action\">\n        <ta-font-icon name=\"search\" size=\"xs\"></ta-font-icon>\n      </div>\n    </div>\n    <div class=\"inner-div\" [hidden]=\"!this.isDeployed()\">\n      <div class=\"search-input-container\">\n        <input\n          type=\"text\"\n          class=\"form-control\"\n          #focusedElement\n          [placeholder]=\"this.placeholder() | translate\"\n          [value]=\"this.input().value\"\n          [formControl]=\"$any(this.input().formControl)\"\n          [readonly]=\"this.input().disabled\"\n          (blur)=\"this.focusOut()\"\n          (focus)=\"this.focus()\"\n        />\n      </div>\n    </div>\n  </div>\n</ta-input-layout>\n",
			styles: [".input-group{flex-wrap:nowrap;display:flex;align-items:center;padding:0 var(--ta-space-sm);gap:var(--ta-space-sm);box-sizing:border-box}.input-group.focus ta-font-icon{color:var(--ta-icon-brand-primary)}.input-group.disabled{color:var(--ta-text-tertiary);opacity:.6}.input-group.disabled ta-font-icon{color:var(--ta-icon-tertiary)}.input-group .inner-div{flex-grow:1}.search-input-container,.form-control{width:100%}\n"],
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
					kind: "ngmodule",
					type: ReactiveFormsModule
				},
				{
					kind: "directive",
					type: i1$1.DefaultValueAccessor,
					selector: "input:not([type=checkbox]):not([ngNoCva])[formControlName],textarea:not([ngNoCva])[formControlName],input:not([type=checkbox]):not([ngNoCva])[formControl],textarea:not([ngNoCva])[formControl],input:not([type=checkbox]):not([ngNoCva])[ngModel],textarea:not([ngNoCva])[ngModel],[ngDefaultControl]"
				},
				{
					kind: "directive",
					type: i1$1.NgControlStatus,
					selector: "[formControlName],[ngModel],[formControl]"
				},
				{
					kind: "directive",
					type: i1$1.FormControlDirective,
					selector: "[formControl]",
					inputs: [
						"formControl",
						"disabled",
						"ngModel"
					],
					outputs: ["ngModelChange"],
					exportAs: ["ngForm"]
				},
				{
					kind: "ngmodule",
					type: TranslateModule
				},
				{
					kind: "component",
					type: InputLayoutComponent,
					selector: "ta-input-layout",
					inputs: ["input"]
				},
				{
					kind: "pipe",
					type: i2.TranslatePipe,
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
	type: SearchFieldComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-search-field",
			host: { "(window:keyup)": "keyPress($event)" },
			imports: [
				FontIconComponent,
				StopPropagationDirective,
				ReactiveFormsModule,
				TranslateModule,
				InputLayoutComponent
			],
			template: "<ta-input-layout [input]=\"this.input()\">\n  <div\n    class=\"input-group\"\n    [class.isDeployed]=\"this.isDeployed()\"\n    [class.focus]=\"this.focusTextBox()\"\n  >\n    <div class=\"search-div\" appStopPropagation (click)=\"this.iconClicked()\">\n      <div class=\"action\">\n        <ta-font-icon name=\"search\" size=\"xs\"></ta-font-icon>\n      </div>\n    </div>\n    <div class=\"inner-div\" [hidden]=\"!this.isDeployed()\">\n      <div class=\"search-input-container\">\n        <input\n          type=\"text\"\n          class=\"form-control\"\n          #focusedElement\n          [placeholder]=\"this.placeholder() | translate\"\n          [value]=\"this.input().value\"\n          [formControl]=\"$any(this.input().formControl)\"\n          [readonly]=\"this.input().disabled\"\n          (blur)=\"this.focusOut()\"\n          (focus)=\"this.focus()\"\n        />\n      </div>\n    </div>\n  </div>\n</ta-input-layout>\n",
			styles: [".input-group{flex-wrap:nowrap;display:flex;align-items:center;padding:0 var(--ta-space-sm);gap:var(--ta-space-sm);box-sizing:border-box}.input-group.focus ta-font-icon{color:var(--ta-icon-brand-primary)}.input-group.disabled{color:var(--ta-text-tertiary);opacity:.6}.input-group.disabled ta-font-icon{color:var(--ta-icon-tertiary)}.input-group .inner-div{flex-grow:1}.search-input-container,.form-control{width:100%}\n"]
		}]
	}],
	ctorParameters: () => [],
	propDecorators: {
		isOpen: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "isOpen",
				required: false
			}]
		}],
		placeholder: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "placeholder",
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
		}],
		type: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "type",
				required: false
			}]
		}],
		valueCompleted: [{
			type: i0.Output,
			args: ["valueCompleted"]
		}]
	}
});
var InputChoicesComponent = class InputChoicesComponent extends TaAbstractInputComponent {
	constructor() {
		super();
		this.overlayPanelRef = viewChild.required(TaOverlayPanelComponent, ...ngDevMode ? [{ debugName: "overlayPanelRef" }] : /* istanbul ignore next */ []);
		this.inputSearch = new InputTextBox();
		this.inputNullable = new InputCheckBox({ label: "input.choices.nullable.label" });
		this.filteredOptions$ = signal(null, ...ngDevMode ? [{ debugName: "filteredOptions$" }] : /* istanbul ignore next */ []);
		this.bOptions$ = new BehaviorSubject([]);
		this.searchFocus = new Subject();
		this.refresh = () => {
			(this.input().advancedSearch$?.() ?? of()).pipe(take(1)).subscribe({ next: (data) => {
				this.bOptions$.next(data);
			} });
		};
		this.select = (option) => {
			if (this.input().disabled) return;
			const values = this.input().value ?? [];
			if (values.includes(option.id)) {
				this.input().value = values.filter((val) => val !== option.id);
				return;
			}
			if (!this.input().multiple) {
				this.input().value = [option.id];
				this.close();
				return;
			}
			this.input().value = [...values, option.id];
		};
		this.isSelected = (option) => {
			return toArray(this.input().value).includes(option.id);
		};
		TaTranslationInput.getInstance();
	}
	ngOnInit() {
		super.ngOnInit();
		if (!this.input().advancedSearch$) {
			this.requestState.asked();
			this._registerSubscription(this.input().options$.subscribe({ next: (data) => {
				this.bOptions$.next(data);
				this.requestState.completed();
			} }));
			this.filteredOptions$.set(combineLatest([this.inputSearch.changeValue$.pipe(startWith(""), filter(isNonNullable)), this.bOptions$]).pipe(map((data) => ({
				search: data[0],
				list: data[1]
			})), map(({ search, list }) => list.filter((item) => item.name.toLocaleLowerCase().includes(search.toLocaleLowerCase())))));
		} else {
			this.filteredOptions$.set(this.bOptions$);
			this.refresh();
			this._registerSubscription(this.inputSearch.changeValue$.pipe(debounceTime(500), filter(isNonNullable), tap(() => this.requestState.asked()), concatMap((search) => this.input().advancedSearch$?.(search) ?? of())).subscribe({ next: (data) => {
				const prevData = this.bOptions$.getValue();
				this.bOptions$.next(getUniqueArray([...prevData.filter((item) => this.input().value?.includes(item.id)), ...data]));
				this.requestState.completed();
			} }));
		}
	}
	ngAfterViewInit() {
		super.ngAfterViewInit();
		if (this.input().focusSearch) this.searchFocus.next();
	}
	getName$(id) {
		return this.bOptions$.pipe(map((values) => values.find((value) => value.id === id)?.name ?? null), map((name) => name ?? id));
	}
	onOverlayClosed() {
		if (this.inputSearch.value) this.inputSearch.value = "";
	}
	selectNullable(select) {
		if (!select) {
			this.input().value = [];
			return;
		}
		this.input().value = [""];
	}
	clear() {
		this.input().formControl?.setValue([]);
		this.close();
	}
	close() {
		this.focusedElement()?.nativeElement.click();
		this.overlayPanelRef().close();
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: InputChoicesComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: InputChoicesComponent,
			isStandalone: true,
			selector: "ta-input-choices",
			viewQueries: [{
				propertyName: "overlayPanelRef",
				first: true,
				predicate: TaOverlayPanelComponent,
				descendants: true,
				isSignal: true
			}],
			usesInheritance: true,
			ngImport: i0,
			template: "@if (this.input().onlyTemplate !== true) {\n  <ta-overlay-panel [panelConfig]=\"{ matchTriggerWidth: false }\" (closed)=\"this.onOverlayClosed()\">\n    <ng-template #panelTrigger>\n      <ta-input-layout [input]=\"this.input()\">\n        <div class=\"form-control\" #focusedElement>\n          <div class=\"input-group flex-full\">\n            <input type=\"hidden\" [formControl]=\"$any(this.input().formControl)\" [value]=\"this.input().value\" />\n\n            <div class=\"flex-start g-space-xs\">\n              @for (value of this.input().value; track value) {\n                <ta-label size=\"sm\" class=\"d-flex\">\n                  {{ (getName$(value) | async) ?? '' | translate }}\n                </ta-label>\n              }\n            </div>\n            @if (this.input().message) {\n              <div class=\"message\">\n                <small class=\"form-text text-muted\">\n                  <span>{{ this.input().message | translate }}</span>\n                </small>\n              </div>\n            }\n          </div>\n        </div>\n      </ta-input-layout>\n    </ng-template>\n    <ng-template #panelContent>\n      <ng-template [ngTemplateOutlet]=\"choicesTemplate\"></ng-template>\n    </ng-template>\n  </ta-overlay-panel>\n} @else {\n  <div class=\"only-template\">\n    <ng-template [ngTemplateOutlet]=\"choicesTemplate\"></ng-template>\n  </div>\n}\n\n<ng-template #choicesTemplate>\n  <div appStopPropagation class=\"flex-column g-space-sm\">\n    @if (!this.input().choiceTemplate) {\n      @if (this.input().withSearch) {\n        <ta-search-field\n          [isOpen]=\"true\"\n          [input]=\"this.inputSearch\"\n          [onFocus]=\"this.searchFocus\"\n          [autoFocus]=\"this.input().onlyTemplate !== true\"\n          [standalone]=\"true\"\n          class=\"m-space-sm\"\n        ></ta-search-field>\n      }\n\n      <ta-layout-side class=\"flex-full choices-wrapper\" style=\"min-height: 300px; max-height: 400px\">\n        <ta-layout-side-content>\n          <ta-loader [isLoading]=\"this.requestState.isLoading()\">\n            <ta-empty [isEmpty]=\"(this.filteredOptions$() | async)?.length === 0\">\n              @if (this.input().showNullableFields) {\n                <div class=\"p-space-sm\">\n                  <ta-input-checkbox\n                    [input]=\"this.inputNullable\"\n                    [standalone]=\"true\"\n                    (valueChanged)=\"this.selectNullable($event)\"\n                  ></ta-input-checkbox>\n                </div>\n              }\n              @for (option of this.filteredOptions$() | async; track option) {\n                <div\n                  class=\"flex-row pointer m-space-sm p-space-sm item\"\n                  [class.is-selected]=\"this.isSelected(option)\"\n                  (click)=\"this.select(option)\"\n                >\n                  <ta-text>{{ option.name }}</ta-text>\n                </div>\n              }\n            </ta-empty>\n          </ta-loader>\n        </ta-layout-side-content>\n        <ta-layout-side-cta [background]=\"false\">\n          <div class=\"choices-cta\">\n            <ta-link icon=\"close\" size=\"sm\" [underline]=\"false\" (action)=\"this.clear()\">\n              {{ 'input.button.clear' | translate }}\n            </ta-link>\n            @if (this.input().onlyTemplate !== true) {\n              <ta-button size=\"small\" icon=\"check\" (action)=\"this.close()\">\n                {{ 'input.button.select' | translate }}\n              </ta-button>\n            }\n          </div>\n        </ta-layout-side-cta>\n      </ta-layout-side>\n    } @else if (this.input().choiceTemplate && this.filteredOptions$()) {\n      @if (this.input().withSearch) {\n        <ta-search-field\n          [isOpen]=\"true\"\n          [input]=\"this.inputSearch\"\n          [onFocus]=\"this.searchFocus\"\n          [autoFocus]=\"this.input().onlyTemplate !== true\"\n          class=\"m-space-sm\"\n          [standalone]=\"true\"\n        ></ta-search-field>\n      }\n      <ta-layout-side class=\"flex-full\" style=\"min-height: 300px; max-height: 400px\">\n        <ta-layout-side-content>\n          <ta-loader [isLoading]=\"this.requestState.isLoading()\">\n            @if (this.input().choiceTemplate.one) {\n              <ta-empty [isEmpty]=\"(this.filteredOptions$() | async)?.length === 0\">\n                <div class=\"flex-column flex-full\">\n                  @for (option of this.filteredOptions$() | async; track option) {\n                    <div\n                      class=\"flex-row pointer m-space-sm p-space-sm item\"\n                      [class.is-selected]=\"this.isSelected(option)\"\n                      (click)=\"this.select(option)\"\n                    >\n                      <ng-template\n                        [ngTemplateOutlet]=\"this.input().choiceTemplate.one\"\n                        [ngTemplateOutletContext]=\"{ item: option.data }\"\n                      ></ng-template>\n                    </div>\n                  }\n                </div>\n              </ta-empty>\n            } @else if (this.input().choiceTemplate.list) {\n              <ng-template\n                [ngTemplateOutlet]=\"this.input().choiceTemplate.list\"\n                [ngTemplateOutletContext]=\"{\n                  data: {\n                    items: this.filteredOptions$() | async,\n                    isselected: this.isSelected,\n                    select: this.select,\n                    search: this.inputSearch.value,\n                    refresh: this.refresh,\n                    values: this.input().value,\n                  },\n                }\"\n              ></ng-template>\n            }\n          </ta-loader>\n        </ta-layout-side-content>\n        <ta-layout-side-cta [background]=\"false\">\n          <div class=\"choices-cta\">\n            <ta-link icon=\"close\" size=\"sm\" [underline]=\"false\" (action)=\"this.clear()\">\n              {{ 'input.filter.clear' | translate }}\n            </ta-link>\n            @if (this.input().onlyTemplate !== true) {\n              <ta-button size=\"small\" icon=\"check\" (action)=\"this.close()\">\n                {{ 'input.validate' | translate }}\n              </ta-button>\n            }\n          </div>\n        </ta-layout-side-cta>\n      </ta-layout-side>\n    }\n  </div>\n</ng-template>\n",
			styles: [".textbox-container{width:100%}.input-group{position:relative}.input-group .action{position:absolute;right:8px;top:16px;bottom:0}.is-selected{border:1px solid var(--ta-border-secondary);border-radius:var(--ta-radius-full)}.menu-panel{background-color:var(--ta-neutral-white);border-radius:var(--ta-radius-rounded);border:1px solid;border-color:var(--ta-neutral-300);overflow:hidden}.choices-wrapper{overflow:visible;max-height:none}.choices-cta{flex-direction:row;display:flex;align-items:center;justify-content:space-between;gap:var(--ta-space-sm);border-top:1px solid var(--ta-border-tertiary);padding-top:var(--ta-space-sm)}.item{border-radius:var(--ta-radius-minimal)}.item:hover{background-color:var(--ta-surface-brand-tertiary)}.only-template{background:var(--ta-neutral-white);border-radius:var(--ta-radius-rounded)}\n"],
			dependencies: [
				{
					kind: "directive",
					type: StopPropagationDirective,
					selector: "[appStopPropagation]",
					inputs: ["stopPropagationActivation"]
				},
				{
					kind: "ngmodule",
					type: TranslateModule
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
					type: TaOverlayPanelComponent,
					selector: "ta-overlay-panel",
					inputs: ["panelConfig", "position"],
					outputs: ["closed"]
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
					type: LayoutSideCtaComponent,
					selector: "ta-layout-side-cta",
					inputs: ["background", "rounded"]
				},
				{
					kind: "component",
					type: LayoutSideContentComponent,
					selector: "ta-layout-side-content"
				},
				{
					kind: "component",
					type: LayoutSideComponent,
					selector: "ta-layout-side"
				},
				{
					kind: "component",
					type: SearchFieldComponent,
					selector: "ta-search-field",
					inputs: [
						"isOpen",
						"placeholder",
						"space",
						"type"
					],
					outputs: ["valueCompleted"]
				},
				{
					kind: "component",
					type: LabelComponent$1,
					selector: "ta-label",
					inputs: [
						"size",
						"type",
						"icon",
						"shape"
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
					kind: "component",
					type: CheckboxComponent,
					selector: "ta-input-checkbox"
				},
				{
					kind: "ngmodule",
					type: ReactiveFormsModule
				},
				{
					kind: "directive",
					type: i1$1.DefaultValueAccessor,
					selector: "input:not([type=checkbox]):not([ngNoCva])[formControlName],textarea:not([ngNoCva])[formControlName],input:not([type=checkbox]):not([ngNoCva])[formControl],textarea:not([ngNoCva])[formControl],input:not([type=checkbox]):not([ngNoCva])[ngModel],textarea:not([ngNoCva])[ngModel],[ngDefaultControl]"
				},
				{
					kind: "directive",
					type: i1$1.NgControlStatus,
					selector: "[formControlName],[ngModel],[formControl]"
				},
				{
					kind: "directive",
					type: i1$1.FormControlDirective,
					selector: "[formControl]",
					inputs: [
						"formControl",
						"disabled",
						"ngModel"
					],
					outputs: ["ngModelChange"],
					exportAs: ["ngForm"]
				},
				{
					kind: "component",
					type: InputLayoutComponent,
					selector: "ta-input-layout",
					inputs: ["input"]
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
					kind: "pipe",
					type: AsyncPipe,
					name: "async"
				},
				{
					kind: "pipe",
					type: i2.TranslatePipe,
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
	type: InputChoicesComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-input-choices",
			imports: [
				AsyncPipe,
				StopPropagationDirective,
				TranslateModule,
				ButtonComponent,
				LinkComponent,
				TaOverlayPanelComponent,
				EmptyComponent,
				LoaderComponent,
				LayoutSideCtaComponent,
				LayoutSideContentComponent,
				LayoutSideComponent,
				SearchFieldComponent,
				LabelComponent$1,
				TextComponent,
				CheckboxComponent,
				ReactiveFormsModule,
				InputLayoutComponent,
				NgTemplateOutlet
			],
			template: "@if (this.input().onlyTemplate !== true) {\n  <ta-overlay-panel [panelConfig]=\"{ matchTriggerWidth: false }\" (closed)=\"this.onOverlayClosed()\">\n    <ng-template #panelTrigger>\n      <ta-input-layout [input]=\"this.input()\">\n        <div class=\"form-control\" #focusedElement>\n          <div class=\"input-group flex-full\">\n            <input type=\"hidden\" [formControl]=\"$any(this.input().formControl)\" [value]=\"this.input().value\" />\n\n            <div class=\"flex-start g-space-xs\">\n              @for (value of this.input().value; track value) {\n                <ta-label size=\"sm\" class=\"d-flex\">\n                  {{ (getName$(value) | async) ?? '' | translate }}\n                </ta-label>\n              }\n            </div>\n            @if (this.input().message) {\n              <div class=\"message\">\n                <small class=\"form-text text-muted\">\n                  <span>{{ this.input().message | translate }}</span>\n                </small>\n              </div>\n            }\n          </div>\n        </div>\n      </ta-input-layout>\n    </ng-template>\n    <ng-template #panelContent>\n      <ng-template [ngTemplateOutlet]=\"choicesTemplate\"></ng-template>\n    </ng-template>\n  </ta-overlay-panel>\n} @else {\n  <div class=\"only-template\">\n    <ng-template [ngTemplateOutlet]=\"choicesTemplate\"></ng-template>\n  </div>\n}\n\n<ng-template #choicesTemplate>\n  <div appStopPropagation class=\"flex-column g-space-sm\">\n    @if (!this.input().choiceTemplate) {\n      @if (this.input().withSearch) {\n        <ta-search-field\n          [isOpen]=\"true\"\n          [input]=\"this.inputSearch\"\n          [onFocus]=\"this.searchFocus\"\n          [autoFocus]=\"this.input().onlyTemplate !== true\"\n          [standalone]=\"true\"\n          class=\"m-space-sm\"\n        ></ta-search-field>\n      }\n\n      <ta-layout-side class=\"flex-full choices-wrapper\" style=\"min-height: 300px; max-height: 400px\">\n        <ta-layout-side-content>\n          <ta-loader [isLoading]=\"this.requestState.isLoading()\">\n            <ta-empty [isEmpty]=\"(this.filteredOptions$() | async)?.length === 0\">\n              @if (this.input().showNullableFields) {\n                <div class=\"p-space-sm\">\n                  <ta-input-checkbox\n                    [input]=\"this.inputNullable\"\n                    [standalone]=\"true\"\n                    (valueChanged)=\"this.selectNullable($event)\"\n                  ></ta-input-checkbox>\n                </div>\n              }\n              @for (option of this.filteredOptions$() | async; track option) {\n                <div\n                  class=\"flex-row pointer m-space-sm p-space-sm item\"\n                  [class.is-selected]=\"this.isSelected(option)\"\n                  (click)=\"this.select(option)\"\n                >\n                  <ta-text>{{ option.name }}</ta-text>\n                </div>\n              }\n            </ta-empty>\n          </ta-loader>\n        </ta-layout-side-content>\n        <ta-layout-side-cta [background]=\"false\">\n          <div class=\"choices-cta\">\n            <ta-link icon=\"close\" size=\"sm\" [underline]=\"false\" (action)=\"this.clear()\">\n              {{ 'input.button.clear' | translate }}\n            </ta-link>\n            @if (this.input().onlyTemplate !== true) {\n              <ta-button size=\"small\" icon=\"check\" (action)=\"this.close()\">\n                {{ 'input.button.select' | translate }}\n              </ta-button>\n            }\n          </div>\n        </ta-layout-side-cta>\n      </ta-layout-side>\n    } @else if (this.input().choiceTemplate && this.filteredOptions$()) {\n      @if (this.input().withSearch) {\n        <ta-search-field\n          [isOpen]=\"true\"\n          [input]=\"this.inputSearch\"\n          [onFocus]=\"this.searchFocus\"\n          [autoFocus]=\"this.input().onlyTemplate !== true\"\n          class=\"m-space-sm\"\n          [standalone]=\"true\"\n        ></ta-search-field>\n      }\n      <ta-layout-side class=\"flex-full\" style=\"min-height: 300px; max-height: 400px\">\n        <ta-layout-side-content>\n          <ta-loader [isLoading]=\"this.requestState.isLoading()\">\n            @if (this.input().choiceTemplate.one) {\n              <ta-empty [isEmpty]=\"(this.filteredOptions$() | async)?.length === 0\">\n                <div class=\"flex-column flex-full\">\n                  @for (option of this.filteredOptions$() | async; track option) {\n                    <div\n                      class=\"flex-row pointer m-space-sm p-space-sm item\"\n                      [class.is-selected]=\"this.isSelected(option)\"\n                      (click)=\"this.select(option)\"\n                    >\n                      <ng-template\n                        [ngTemplateOutlet]=\"this.input().choiceTemplate.one\"\n                        [ngTemplateOutletContext]=\"{ item: option.data }\"\n                      ></ng-template>\n                    </div>\n                  }\n                </div>\n              </ta-empty>\n            } @else if (this.input().choiceTemplate.list) {\n              <ng-template\n                [ngTemplateOutlet]=\"this.input().choiceTemplate.list\"\n                [ngTemplateOutletContext]=\"{\n                  data: {\n                    items: this.filteredOptions$() | async,\n                    isselected: this.isSelected,\n                    select: this.select,\n                    search: this.inputSearch.value,\n                    refresh: this.refresh,\n                    values: this.input().value,\n                  },\n                }\"\n              ></ng-template>\n            }\n          </ta-loader>\n        </ta-layout-side-content>\n        <ta-layout-side-cta [background]=\"false\">\n          <div class=\"choices-cta\">\n            <ta-link icon=\"close\" size=\"sm\" [underline]=\"false\" (action)=\"this.clear()\">\n              {{ 'input.filter.clear' | translate }}\n            </ta-link>\n            @if (this.input().onlyTemplate !== true) {\n              <ta-button size=\"small\" icon=\"check\" (action)=\"this.close()\">\n                {{ 'input.validate' | translate }}\n              </ta-button>\n            }\n          </div>\n        </ta-layout-side-cta>\n      </ta-layout-side>\n    }\n  </div>\n</ng-template>\n",
			styles: [".textbox-container{width:100%}.input-group{position:relative}.input-group .action{position:absolute;right:8px;top:16px;bottom:0}.is-selected{border:1px solid var(--ta-border-secondary);border-radius:var(--ta-radius-full)}.menu-panel{background-color:var(--ta-neutral-white);border-radius:var(--ta-radius-rounded);border:1px solid;border-color:var(--ta-neutral-300);overflow:hidden}.choices-wrapper{overflow:visible;max-height:none}.choices-cta{flex-direction:row;display:flex;align-items:center;justify-content:space-between;gap:var(--ta-space-sm);border-top:1px solid var(--ta-border-tertiary);padding-top:var(--ta-space-sm)}.item{border-radius:var(--ta-radius-minimal)}.item:hover{background-color:var(--ta-surface-brand-tertiary)}.only-template{background:var(--ta-neutral-white);border-radius:var(--ta-radius-rounded)}\n"]
		}]
	}],
	ctorParameters: () => [],
	propDecorators: { overlayPanelRef: [{
		type: i0.ViewChild,
		args: [i0.forwardRef(() => TaOverlayPanelComponent), { isSignal: true }]
	}] }
});
var WysiswygComponent = class WysiswygComponent extends TaAbstractInputComponent {
	set(value) {
		this.input().value = value.blocks;
	}
	clear() {
		this.input().value = null;
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: WysiswygComponent,
			deps: null,
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "14.0.0",
			version: "22.2.6",
			type: WysiswygComponent,
			isStandalone: true,
			selector: "ta-input-wysiswyg",
			usesInheritance: true,
			ngImport: i0,
			template: "<ta-input-layout [input]=\"this.input()\">\n  <input\n    type=\"hidden\"\n    #focusedElement\n    [formControl]=\"$any(this.input().formControl)\"\n    [value]=\"this.input().value\"\n  />\n\n  <ta-cms-editor-input\n    class=\"form-control\"\n    [initValue]=\"this.input().value\"\n    [enabledTools]=\"this.input().enabledTools\"\n    [placeholder]=\"this.input().placeholder | translate\"\n    (saved)=\"this.set($event)\"\n    [saveOnChange]=\"true\"\n  >\n  </ta-cms-editor-input>\n</ta-input-layout>\n",
			styles: [".textbox-container{width:100%}.form-control{width:auto}\n"],
			dependencies: [
				{
					kind: "component",
					type: EditorInputComponent,
					selector: "ta-cms-editor-input",
					inputs: [
						"initValue",
						"setNewValue$",
						"requestSave$",
						"clear$",
						"users",
						"saveOnChange",
						"maxHeight",
						"enabledTools",
						"placeholder",
						"showToolbar",
						"isCompact",
						"resizable"
					],
					outputs: ["changed", "saved"]
				},
				{
					kind: "component",
					type: InputLayoutComponent,
					selector: "ta-input-layout",
					inputs: ["input"]
				},
				{
					kind: "ngmodule",
					type: ReactiveFormsModule
				},
				{
					kind: "directive",
					type: i1$1.DefaultValueAccessor,
					selector: "input:not([type=checkbox]):not([ngNoCva])[formControlName],textarea:not([ngNoCva])[formControlName],input:not([type=checkbox]):not([ngNoCva])[formControl],textarea:not([ngNoCva])[formControl],input:not([type=checkbox]):not([ngNoCva])[ngModel],textarea:not([ngNoCva])[ngModel],[ngDefaultControl]"
				},
				{
					kind: "directive",
					type: i1$1.NgControlStatus,
					selector: "[formControlName],[ngModel],[formControl]"
				},
				{
					kind: "directive",
					type: i1$1.FormControlDirective,
					selector: "[formControl]",
					inputs: [
						"formControl",
						"disabled",
						"ngModel"
					],
					outputs: ["ngModelChange"],
					exportAs: ["ngForm"]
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
	type: WysiswygComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-input-wysiswyg",
			imports: [
				EditorInputComponent,
				InputLayoutComponent,
				ReactiveFormsModule,
				TranslatePipe
			],
			template: "<ta-input-layout [input]=\"this.input()\">\n  <input\n    type=\"hidden\"\n    #focusedElement\n    [formControl]=\"$any(this.input().formControl)\"\n    [value]=\"this.input().value\"\n  />\n\n  <ta-cms-editor-input\n    class=\"form-control\"\n    [initValue]=\"this.input().value\"\n    [enabledTools]=\"this.input().enabledTools\"\n    [placeholder]=\"this.input().placeholder | translate\"\n    (saved)=\"this.set($event)\"\n    [saveOnChange]=\"true\"\n  >\n  </ta-cms-editor-input>\n</ta-input-layout>\n",
			styles: [".textbox-container{width:100%}.form-control{width:auto}\n"]
		}]
	}]
});
intlTelInput.attachUtils(() => import("intl-tel-input/utils"));
var InputPhoneComponent = class InputPhoneComponent extends TaAbstractInputComponent {
	constructor() {
		super(...arguments);
		this.phoneInput = viewChild.required("phoneInput", ...ngDevMode ? [{ debugName: "phoneInput" }] : /* istanbul ignore next */ []);
		this.isReady = signal(false, ...ngDevMode ? [{ debugName: "isReady" }] : /* istanbul ignore next */ []);
		this._syncingFromControl = false;
	}
	ngOnInit() {
		super.ngOnInit();
		this._stylesheetReady$ = loadStylesheet("intl-tel-input-css", "https://cdn.jsdelivr.net/npm/intl-tel-input@25.3.0/build/css/intlTelInput.min.css");
	}
	ngAfterViewInit() {
		super.ngAfterViewInit();
		(this._stylesheetReady$ ?? Promise.resolve()).catch(() => void 0).then(() => this._initPhoneInput());
	}
	_initPhoneInput() {
		this._iti = intlTelInput(this.phoneInput().nativeElement, {
			initialCountry: "be",
			countryOrder: this.input().preferredCountries,
			separateDialCode: true
		});
		const control = this.input().formControl;
		if (!control) return;
		this._iti.promise.then(() => {
			if (control.value) this._writeFromControl(control.value);
			control.updateValueAndValidity({ emitEvent: false });
			this.isReady.set(true);
		});
		this._validator = phoneValidator(() => this._iti);
		control.addValidators(this._validator);
		control.updateValueAndValidity({ emitEvent: false });
		this._registerSubscription(control.valueChanges.subscribe((value) => {
			if (this._syncingFromControl) return;
			this._writeFromControl(value);
		}));
		this._iti.setDisabled(control.disabled);
		this._registerSubscription(control.statusChanges.subscribe(() => {
			this._iti?.setDisabled(control.disabled);
		}));
	}
	ngOnDestroy() {
		if (this._validator) this.input().formControl?.removeValidators(this._validator);
		this._iti?.destroy();
		super.ngOnDestroy();
	}
	onBlur() {
		if (!this.isReady()) return;
		this._dispatch();
	}
	onCountryChange() {
		if (!this.isReady()) return;
		this._dispatch();
		this.input().formControl?.updateValueAndValidity();
	}
	_dispatch() {
		const control = this.input().formControl;
		if (!control) return;
		const fullValue = this._iti?.getNumber() ?? "";
		if (control.value !== fullValue) {
			this._syncingFromControl = true;
			control.setValue(fullValue);
			this._syncingFromControl = false;
		}
	}
	_writeFromControl(value) {
		this._syncingFromControl = true;
		this._iti?.setNumber(typeof value === "string" ? value : "");
		this._syncingFromControl = false;
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: InputPhoneComponent,
			deps: null,
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: InputPhoneComponent,
			isStandalone: true,
			selector: "ta-input-phone",
			viewQueries: [{
				propertyName: "phoneInput",
				first: true,
				predicate: ["phoneInput"],
				descendants: true,
				isSignal: true
			}],
			usesInheritance: true,
			ngImport: i0,
			template: "<ta-input-layout [input]=\"this.input()\">\n  @if (!this.isReady()) {\n    <ta-loader [isLoading]=\"true\"></ta-loader>\n  }\n  <div class=\"ta-input-phone__field\" [class.ta-input-phone__field--hidden]=\"!this.isReady()\">\n    <input\n      class=\"form-control\"\n      #phoneInput\n      type=\"tel\"\n      (blur)=\"this.onBlur()\"\n      (countrychange)=\"this.onCountryChange()\"\n    />\n  </div>\n</ta-input-layout>\n",
			styles: [".textbox-container{width:100%}.ta-input-phone__field--hidden{display:none}\n"],
			dependencies: [{
				kind: "component",
				type: InputLayoutComponent,
				selector: "ta-input-layout",
				inputs: ["input"]
			}, {
				kind: "component",
				type: LoaderComponent,
				selector: "ta-loader",
				inputs: [
					"isLoading",
					"skeleton",
					"size",
					"text"
				]
			}]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: InputPhoneComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-input-phone",
			imports: [InputLayoutComponent, LoaderComponent],
			template: "<ta-input-layout [input]=\"this.input()\">\n  @if (!this.isReady()) {\n    <ta-loader [isLoading]=\"true\"></ta-loader>\n  }\n  <div class=\"ta-input-phone__field\" [class.ta-input-phone__field--hidden]=\"!this.isReady()\">\n    <input\n      class=\"form-control\"\n      #phoneInput\n      type=\"tel\"\n      (blur)=\"this.onBlur()\"\n      (countrychange)=\"this.onCountryChange()\"\n    />\n  </div>\n</ta-input-layout>\n",
			styles: [".textbox-container{width:100%}.ta-input-phone__field--hidden{display:none}\n"]
		}]
	}],
	propDecorators: { phoneInput: [{
		type: i0.ViewChild,
		args: ["phoneInput", { isSignal: true }]
	}] }
});
var UploadComponent = class UploadComponent extends TaAbstractInputComponent {
	constructor() {
		super();
		this.uploadStatusChanged = output();
		this.fileDropEl = viewChild("fileDropRef", ...ngDevMode ? [{ debugName: "fileDropEl" }] : /* istanbul ignore next */ []);
		this._documentsService = inject(TaDocumentsService);
		this.inProgressFiles = signal([], ...ngDevMode ? [{ debugName: "inProgressFiles" }] : /* istanbul ignore next */ []);
		this._invervalId = window.setInterval(() => {
			if (this.inProgressFiles().every((file) => file.progress >= 95)) return;
			for (const file of this.inProgressFiles()) if (file.progress < 95) file.progress += 5;
			this.inProgressFiles.update((files) => [...files]);
		}, 1e3);
	}
	ngOnInit() {
		super.ngOnInit();
		const files = this.input().value;
		if (files && files.length > 0) {
			const ids = files.map((file) => file.id);
			this.requestState.asked();
			this._registerSubscription(this._documentsService.fetchDocuments$(ids).subscribe({ next: () => {
				const documents = this._documentsService.getDocuments(ids);
				this.inProgressFiles.update((files) => [...files, ...(documents ?? []).map((doc) => ({
					name: doc.description ?? "",
					completed: doc,
					progress: 100
				}))]);
				this.requestState.completed();
			} }));
		}
	}
	ngOnDestroy() {
		window.clearInterval(this._invervalId);
	}
	onFileDropped($event) {
		this.prepareFilesList($event);
	}
	fileBrowseHandler(files) {
		this.prepareFilesList(files.files);
	}
	openDocument(doc) {
		downloadFile(doc.url);
	}
	isValidDocumentList() {
		if (this.inProgressFiles().length === 0) return false;
		return !this.inProgressFiles().find((file) => file.progress < 100);
	}
	validation() {
		const values = this.inProgressFiles().map((file) => file.completed ? {
			id: file.completed.id,
			name: file.completed.description ?? "",
			url: file.completed.url
		} : null).filter(isNonNullable);
		this.input().confirmValue(values);
	}
	deleteInProgressFile(name) {
		this.inProgressFiles.update((files) => files.filter((file) => file.name !== name));
		this._refreshUploadStatus();
	}
	deleteFile(id) {
		this.inProgressFiles.update((files) => files.filter((file) => file.completed?.id !== id));
		this._refreshUploadStatus();
	}
	prepareFilesList(files) {
		for (const item of files) {
			const inProgressFile = {
				name: item.name,
				progress: 0,
				completed: null
			};
			this.inProgressFiles.update((files) => [...files, inProgressFile]);
			this.uploadStatusChanged.emit(false);
			this._registerSubscription(this._documentsService.addDocument$({ file: item }).subscribe({ next: (data) => {
				inProgressFile.progress = 100;
				inProgressFile.completed = data;
				this.inProgressFiles.update((files) => [...files]);
				this._refreshUploadStatus();
				if (!this.input().confirmButton) this.validation();
			} }));
		}
	}
	async uploadFile() {
		const pickFiles = await FilePicker.pickFiles({
			multiple: true,
			types: [
				"application/pdf",
				"application/vnd.openxmlformats-officedocument.wordprocessingml.document",
				"application/msword",
				"application/vnd.ms-excel",
				"application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
				"text/plain"
			]
		});
		const files = [];
		for (let file of pickFiles.files) {
			if (!file || !file.blob) continue;
			files.push(this._localToFile(file));
		}
		this.prepareFilesList(files);
	}
	_refreshUploadStatus() {
		const allComplete = this.inProgressFiles().every((file) => file.progress === 100);
		this.uploadStatusChanged.emit(allComplete);
	}
	_localToFile(file) {
		return new File([file.blob], file.name, { type: file.mimeType });
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: UploadComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: UploadComponent,
			isStandalone: true,
			selector: "ta-input-upload",
			outputs: { uploadStatusChanged: "uploadStatusChanged" },
			viewQueries: [{
				propertyName: "fileDropEl",
				first: true,
				predicate: ["fileDropRef"],
				descendants: true,
				isSignal: true
			}],
			usesInheritance: true,
			ngImport: i0,
			template: "<ta-loader [isLoading]=\"this.requestState.isLoading()\">\n  <div class=\"upload-container flex-column\" appDnd (fileDropped)=\"this.onFileDropped($event)\">\n    <div class=\"flex-responsive-ctr g-space-md\">\n      @if (this.inProgressFiles().length > 0) {\n        <div class=\"files-list flex-column g-space-sm\">\n          @for (item of this.inProgressFiles(); track item) {\n            <div class=\"flex-column\">\n              <div class=\"flex-row align-center\">\n                <ta-font-icon name=\"doc\" size=\"xs\"></ta-font-icon>\n                @if (item.progress < 100) {\n                  <ta-text class=\"name\" size=\"sm\">\n                    {{ item.name }}\n                  </ta-text>\n                } @else if (item.progress === 100 && item.completed) {\n                  <ta-link class=\"name\" (action)=\"this.openDocument(item.completed)\" size=\"sm\">{{ item.name }}</ta-link>\n                }\n              </div>\n              <div class=\"extra flex-row g-space-md\">\n                @if (item.progress < 100) {\n                  <mat-progress-bar mode=\"determinate\" [value]=\"item.progress\"></mat-progress-bar>\n                  <ta-link (action)=\"this.deleteInProgressFile(item.name)\" [underline]=\"false\">\n                    <ta-font-icon name=\"close\" type=\"sm\"></ta-font-icon>\n                  </ta-link>\n                } @else if (item.progress === 100 && item.completed) {\n                  <ta-text size=\"sm\" class=\"justify-end\">\n                    <ta-megaoctet [octet]=\"item.completed.size\"></ta-megaoctet>\n                  </ta-text>\n                  @if (item.completed.id) {\n                    <ta-link (action)=\"this.deleteFile(item.completed.id)\" [underline]=\"false\">\n                      <ta-font-icon name=\"close\" type=\"sm\"></ta-font-icon>\n                    </ta-link>\n                  }\n                }\n              </div>\n            </div>\n          }\n        </div>\n      }\n      <div class=\"content ta-c\">\n        <input type=\"file\" multiple (change)=\"this.fileBrowseHandler($event.target)\" />\n        <h3>\n          {{ 'input.upload.dragndrop' | translate }}\n        </h3>\n        <div class=\"d-flex\">\n          <ta-button type=\"secondary\" icon=\"add\" class=\"m-a\" (action)=\"this.uploadFile()\">\n            {{ 'input.upload.add' | translate }}\n          </ta-button>\n        </div>\n      </div>\n    </div>\n    @if (this.input().confirmButton) {\n      <div class=\"d-flex\">\n        <ta-button\n          icon=\"check-line\"\n          class=\"justify-end align-center\"\n          (action)=\"this.validation()\"\n          size=\"small\"\n          [state]=\"this.isValidDocumentList() ? 'classic' : 'disabled'\"\n        >\n          {{ 'input.upload.confirm' | translate }}\n        </ta-button>\n      </div>\n    }\n  </div>\n</ta-loader>\n",
			styles: [".upload-container{display:flex;border:1px dotted var(--ta-border-primary);padding:var(--ta-space-md);gap:var(--ta-space-md)}.upload-container .files-list{width:50%;max-height:500px}.upload-container .files-list ta-font-icon{color:var(--ta-surface-brand-secondary)}.upload-container .files-list .name{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.upload-container .content{position:relative;background-color:var(--ta-surface-default);padding:var(--ta-space-xl);flex:1}.upload-container .content input{opacity:0;position:absolute;z-index:2;width:100%;height:100%;top:0;left:0;cursor:pointer}\n"],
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
					kind: "ngmodule",
					type: TranslateModule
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
					kind: "component",
					type: MegaoctetComponent,
					selector: "ta-megaoctet",
					inputs: ["octet", "icon"]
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
					kind: "ngmodule",
					type: MatProgressBarModule
				},
				{
					kind: "component",
					type: i1.MatProgressBar,
					selector: "mat-progress-bar",
					inputs: [
						"color",
						"value",
						"bufferValue",
						"mode"
					],
					outputs: ["animationEnd"],
					exportAs: ["matProgressBar"]
				},
				{
					kind: "pipe",
					type: i2.TranslatePipe,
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
	type: UploadComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-input-upload",
			imports: [
				FontIconComponent,
				ButtonComponent,
				TranslateModule,
				TextComponent,
				MegaoctetComponent,
				LinkComponent,
				LoaderComponent,
				MatProgressBarModule
			],
			template: "<ta-loader [isLoading]=\"this.requestState.isLoading()\">\n  <div class=\"upload-container flex-column\" appDnd (fileDropped)=\"this.onFileDropped($event)\">\n    <div class=\"flex-responsive-ctr g-space-md\">\n      @if (this.inProgressFiles().length > 0) {\n        <div class=\"files-list flex-column g-space-sm\">\n          @for (item of this.inProgressFiles(); track item) {\n            <div class=\"flex-column\">\n              <div class=\"flex-row align-center\">\n                <ta-font-icon name=\"doc\" size=\"xs\"></ta-font-icon>\n                @if (item.progress < 100) {\n                  <ta-text class=\"name\" size=\"sm\">\n                    {{ item.name }}\n                  </ta-text>\n                } @else if (item.progress === 100 && item.completed) {\n                  <ta-link class=\"name\" (action)=\"this.openDocument(item.completed)\" size=\"sm\">{{ item.name }}</ta-link>\n                }\n              </div>\n              <div class=\"extra flex-row g-space-md\">\n                @if (item.progress < 100) {\n                  <mat-progress-bar mode=\"determinate\" [value]=\"item.progress\"></mat-progress-bar>\n                  <ta-link (action)=\"this.deleteInProgressFile(item.name)\" [underline]=\"false\">\n                    <ta-font-icon name=\"close\" type=\"sm\"></ta-font-icon>\n                  </ta-link>\n                } @else if (item.progress === 100 && item.completed) {\n                  <ta-text size=\"sm\" class=\"justify-end\">\n                    <ta-megaoctet [octet]=\"item.completed.size\"></ta-megaoctet>\n                  </ta-text>\n                  @if (item.completed.id) {\n                    <ta-link (action)=\"this.deleteFile(item.completed.id)\" [underline]=\"false\">\n                      <ta-font-icon name=\"close\" type=\"sm\"></ta-font-icon>\n                    </ta-link>\n                  }\n                }\n              </div>\n            </div>\n          }\n        </div>\n      }\n      <div class=\"content ta-c\">\n        <input type=\"file\" multiple (change)=\"this.fileBrowseHandler($event.target)\" />\n        <h3>\n          {{ 'input.upload.dragndrop' | translate }}\n        </h3>\n        <div class=\"d-flex\">\n          <ta-button type=\"secondary\" icon=\"add\" class=\"m-a\" (action)=\"this.uploadFile()\">\n            {{ 'input.upload.add' | translate }}\n          </ta-button>\n        </div>\n      </div>\n    </div>\n    @if (this.input().confirmButton) {\n      <div class=\"d-flex\">\n        <ta-button\n          icon=\"check-line\"\n          class=\"justify-end align-center\"\n          (action)=\"this.validation()\"\n          size=\"small\"\n          [state]=\"this.isValidDocumentList() ? 'classic' : 'disabled'\"\n        >\n          {{ 'input.upload.confirm' | translate }}\n        </ta-button>\n      </div>\n    }\n  </div>\n</ta-loader>\n",
			styles: [".upload-container{display:flex;border:1px dotted var(--ta-border-primary);padding:var(--ta-space-md);gap:var(--ta-space-md)}.upload-container .files-list{width:50%;max-height:500px}.upload-container .files-list ta-font-icon{color:var(--ta-surface-brand-secondary)}.upload-container .files-list .name{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.upload-container .content{position:relative;background-color:var(--ta-surface-default);padding:var(--ta-space-xl);flex:1}.upload-container .content input{opacity:0;position:absolute;z-index:2;width:100%;height:100%;top:0;left:0;cursor:pointer}\n"]
		}]
	}],
	ctorParameters: () => [],
	propDecorators: {
		uploadStatusChanged: [{
			type: i0.Output,
			args: ["uploadStatusChanged"]
		}],
		fileDropEl: [{
			type: i0.ViewChild,
			args: ["fileDropRef", { isSignal: true }]
		}]
	}
});
var CultureComponent = class CultureComponent extends TaAbstractInputComponent {
	constructor() {
		super();
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: CultureComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "14.0.0",
			version: "22.2.6",
			type: CultureComponent,
			isStandalone: true,
			selector: "ta-input-culture",
			usesInheritance: true,
			ngImport: i0,
			template: "<ta-input-dropdown [input]=\"this.input()\"></ta-input-dropdown>\n",
			styles: [""],
			dependencies: [{
				kind: "component",
				type: DropdownComponent,
				selector: "ta-input-dropdown",
				inputs: ["space"]
			}]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: CultureComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-input-culture",
			imports: [DropdownComponent],
			template: "<ta-input-dropdown [input]=\"this.input()\"></ta-input-dropdown>\n"
		}]
	}],
	ctorParameters: () => []
});
var ComponentSelectorModal = class ComponentSelectorModal extends TaBaseModal {
	constructor() {
		super();
		this.selectedValue$ = new Subject();
		this._registerSubscription(this.selectedValue$.subscribe({ next: (value) => this.select(value) }));
	}
	select(value) {
		this.modalState()?.input()?.selectedValue$.next(value);
		this.confirm(value);
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: ComponentSelectorModal,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: ComponentSelectorModal,
			isStandalone: true,
			selector: "ta-component-selector-modal",
			usesInheritance: true,
			ngImport: i0,
			template: "<ta-modal [open]=\"this.isOpen()\" size=\"medium\" title=\"input.component.modal.title\" (closeEvent)=\"this.dismiss()\">\n  <div modal-content>\n    @if (this.modalState()?.input()?.template; as template) {\n      <ng-template\n        [ngTemplateOutlet]=\"template\"\n        [ngTemplateOutletContext]=\"{ selectedValue$: this.selectedValue$ }\"\n      ></ng-template>\n    }\n  </div>\n</ta-modal>\n",
			dependencies: [{
				kind: "directive",
				type: NgTemplateOutlet,
				selector: "[ngTemplateOutlet]",
				inputs: [
					"ngTemplateOutletContext",
					"ngTemplateOutlet",
					"ngTemplateOutletInjector"
				]
			}, {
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
			}]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: ComponentSelectorModal,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-component-selector-modal",
			imports: [NgTemplateOutlet, TaModalComponent],
			template: "<ta-modal [open]=\"this.isOpen()\" size=\"medium\" title=\"input.component.modal.title\" (closeEvent)=\"this.dismiss()\">\n  <div modal-content>\n    @if (this.modalState()?.input()?.template; as template) {\n      <ng-template\n        [ngTemplateOutlet]=\"template\"\n        [ngTemplateOutletContext]=\"{ selectedValue$: this.selectedValue$ }\"\n      ></ng-template>\n    }\n  </div>\n</ta-modal>\n"
		}]
	}],
	ctorParameters: () => []
});
var ComponentInputComponent = class ComponentInputComponent extends TaAbstractInputComponent {
	constructor() {
		super(...arguments);
		this.selectorModal = new ModalState();
	}
	open() {
		this.selectorModal.asked(this.input());
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: ComponentInputComponent,
			deps: null,
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "14.0.0",
			version: "22.2.6",
			type: ComponentInputComponent,
			isStandalone: true,
			selector: "ta-input-component",
			usesInheritance: true,
			ngImport: i0,
			template: "<ta-input-layout [input]=\"this.input()\">\n  <div class=\"component-container\">\n    <input\n      #box\n      #focusedElement\n      class=\"form-control\"\n      [value]=\"this.input().value\"\n      [formControl]=\"$any(this.input().formControl)\"\n      [readonly]=\"this.input().disabled\"\n      type=\"text\"\n    />\n    <div class=\"cta\" (click)=\"this.open()\">\n      <ta-font-icon name=\"ressources\"></ta-font-icon>\n    </div>\n  </div>\n</ta-input-layout>\n\n<ta-component-selector-modal [modalState]=\"this.selectorModal\"></ta-component-selector-modal>\n",
			styles: [".component-container{position:relative}.cta{position:absolute;top:0;right:0;padding:var(--ta-space-sm)}\n"],
			dependencies: [
				{
					kind: "component",
					type: InputLayoutComponent,
					selector: "ta-input-layout",
					inputs: ["input"]
				},
				{
					kind: "ngmodule",
					type: ReactiveFormsModule
				},
				{
					kind: "directive",
					type: i1$1.DefaultValueAccessor,
					selector: "input:not([type=checkbox]):not([ngNoCva])[formControlName],textarea:not([ngNoCva])[formControlName],input:not([type=checkbox]):not([ngNoCva])[formControl],textarea:not([ngNoCva])[formControl],input:not([type=checkbox]):not([ngNoCva])[ngModel],textarea:not([ngNoCva])[ngModel],[ngDefaultControl]"
				},
				{
					kind: "directive",
					type: i1$1.NgControlStatus,
					selector: "[formControlName],[ngModel],[formControl]"
				},
				{
					kind: "directive",
					type: i1$1.FormControlDirective,
					selector: "[formControl]",
					inputs: [
						"formControl",
						"disabled",
						"ngModel"
					],
					outputs: ["ngModelChange"],
					exportAs: ["ngForm"]
				},
				{
					kind: "component",
					type: FontIconComponent,
					selector: "ta-font-icon",
					inputs: ["name", "type"]
				},
				{
					kind: "component",
					type: ComponentSelectorModal,
					selector: "ta-component-selector-modal"
				}
			]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: ComponentInputComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-input-component",
			imports: [
				InputLayoutComponent,
				ReactiveFormsModule,
				FontIconComponent,
				ComponentSelectorModal
			],
			template: "<ta-input-layout [input]=\"this.input()\">\n  <div class=\"component-container\">\n    <input\n      #box\n      #focusedElement\n      class=\"form-control\"\n      [value]=\"this.input().value\"\n      [formControl]=\"$any(this.input().formControl)\"\n      [readonly]=\"this.input().disabled\"\n      type=\"text\"\n    />\n    <div class=\"cta\" (click)=\"this.open()\">\n      <ta-font-icon name=\"ressources\"></ta-font-icon>\n    </div>\n  </div>\n</ta-input-layout>\n\n<ta-component-selector-modal [modalState]=\"this.selectorModal\"></ta-component-selector-modal>\n",
			styles: [".component-container{position:relative}.cta{position:absolute;top:0;right:0;padding:var(--ta-space-sm)}\n"]
		}]
	}]
});
const provideForm = (options) => [importProvidersFrom(MatGoogleMapsAutocompleteModule.forRoot(options.googleMapsApiKey))];
export { CheckboxComponent, ColorPickerComponent, ComponentInputComponent, ComponentSelectorModal, CultureComponent, DatePickerComponent, DropdownComponent, FormLabelComponent, InputChoicesComponent, InputImageComponent, InputImagesComponent, InputLogoComponent, InputPhoneComponent, InputSchemaComponent, LabelComponent, RadioComponent, RangeSliderComponent, RatingComponent, SearchFieldComponent, SliderComponent, SwitchComponent, TaAbstractInputComponent, TaTranslationInput, TextBoxComponent, TextareaComponent, TimePickerComponent, ToggleComponent, UploadComponent, WysiswygComponent, dateToTime, provideForm, timeToDate };

//# sourceMappingURL=ta-form-input.mjs.map