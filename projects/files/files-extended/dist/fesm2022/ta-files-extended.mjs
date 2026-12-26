import { AsyncPipe } from "@angular/common";
import * as i0 from "@angular/core";
import { Component, Injectable, computed, input, output } from "@angular/core";
import { FileListComponent } from "@ta/files-basic";
import { NavigationComponent } from "@ta/menu";
import { ActionButtonComponent, ButtonComponent, ErrorComponent, LoaderComponent } from "@ta/ui";
import { TaBaseComponent, pathToFile, pickImages } from "@ta/utils";
import { Camera, CameraResultType } from "@capacitor/camera";
import { FilePicker } from "@capawesome/capacitor-file-picker";
import { map } from "rxjs/operators";
import { of } from "rxjs";
import { InputDropdown, InputPanel, InputTextarea } from "@ta/form-model";
var UploadComponent = class UploadComponent {
	constructor() {
		this.features = input([], ...ngDevMode ? [{ debugName: "features" }] : /* istanbul ignore next */ []);
		this.canSelectMultipleFiles = input(false, ...ngDevMode ? [{ debugName: "canSelectMultipleFiles" }] : /* istanbul ignore next */ []);
		this.showInActionButton = input(true, ...ngDevMode ? [{ debugName: "showInActionButton" }] : /* istanbul ignore next */ []);
		this.filesPicked = output();
		this.addActions = computed(() => {
			const actionsAvailable = [];
			if (this._haveFeature("take-pic")) actionsAvailable.push({
				label: "Take",
				icon: "add_a_photo",
				callback: (_) => this._takePic()
			});
			if (this._haveFeature("upload-pic")) actionsAvailable.push({
				label: "Upload",
				icon: "insert_photo",
				callback: (_) => this._uploadPic()
			});
			if (this._haveFeature("upload-file")) actionsAvailable.push({
				label: "upload file",
				icon: "upload_file",
				callback: (_) => this._uploadFile()
			});
			return actionsAvailable;
		}, ...ngDevMode ? [{ debugName: "addActions" }] : /* istanbul ignore next */ []);
	}
	_haveFeature(feature) {
		return this.features().includes(feature);
	}
	async _takePic() {
		const image = await Camera.getPhoto({
			quality: 60,
			allowEditing: true,
			saveToGallery: true,
			resultType: CameraResultType.Uri
		});
		const file = {
			file: await pathToFile(image),
			localUrl: image.webPath || null
		};
		if (!file.file) return;
		this.filesPicked.emit([file]);
	}
	async _uploadPic() {
		const pics = await pickImages();
		this.filesPicked.emit(pics);
	}
	async _uploadFile() {
		const pickFiles = await FilePicker.pickFiles({
			multiple: this.canSelectMultipleFiles(),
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
			files.push({
				file: this._localToFile(file),
				localUrl: null
			});
		}
		this.filesPicked.emit(files);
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
			selector: "ta-files-upload",
			inputs: {
				features: {
					classPropertyName: "features",
					publicName: "features",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				canSelectMultipleFiles: {
					classPropertyName: "canSelectMultipleFiles",
					publicName: "canSelectMultipleFiles",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				showInActionButton: {
					classPropertyName: "showInActionButton",
					publicName: "showInActionButton",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			outputs: { filesPicked: "filesPicked" },
			ngImport: i0,
			template: "@if (this.showInActionButton()) {\n  <ta-action-button [actions]=\"this.addActions()\"></ta-action-button>\n} @else {\n  @for (action of this.addActions(); track action) {\n    <ta-button (action)=\"action.callback()\">\n      {{ action.label }}\n    </ta-button>\n  }\n}\n",
			styles: [""],
			dependencies: [{
				kind: "component",
				type: ActionButtonComponent,
				selector: "ta-action-button",
				inputs: ["actions"]
			}, {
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
			}]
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
			selector: "ta-files-upload",
			imports: [ActionButtonComponent, ButtonComponent],
			template: "@if (this.showInActionButton()) {\n  <ta-action-button [actions]=\"this.addActions()\"></ta-action-button>\n} @else {\n  @for (action of this.addActions(); track action) {\n    <ta-button (action)=\"action.callback()\">\n      {{ action.label }}\n    </ta-button>\n  }\n}\n"
		}]
	}],
	propDecorators: {
		features: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "features",
				required: false
			}]
		}],
		canSelectMultipleFiles: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "canSelectMultipleFiles",
				required: false
			}]
		}],
		showInActionButton: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "showInActionButton",
				required: false
			}]
		}],
		filesPicked: [{
			type: i0.Output,
			args: ["filesPicked"]
		}]
	}
});
var FilesDisplayComponent = class FilesDisplayComponent extends TaBaseComponent {
	constructor() {
		super(...arguments);
		this.files$ = input.required(...ngDevMode ? [{ debugName: "files$" }] : /* istanbul ignore next */ []);
		this.menu = input.required(...ngDevMode ? [{ debugName: "menu" }] : /* istanbul ignore next */ []);
		this.canAddFile = input(true, ...ngDevMode ? [{ debugName: "canAddFile" }] : /* istanbul ignore next */ []);
		this.tempFiles = input.required(...ngDevMode ? [{ debugName: "tempFiles" }] : /* istanbul ignore next */ []);
		this.fileType = input.required(...ngDevMode ? [{ debugName: "fileType" }] : /* istanbul ignore next */ []);
		this.fileSelected = output();
		this.moreInformationSelected = output();
		this.fileUploading = output();
		this.canSelectMultipleFiles = computed(() => {
			switch (this.fileType()) {
				case "Document": return false;
				case "Image": return true;
				default: return false;
			}
		}, ...ngDevMode ? [{ debugName: "canSelectMultipleFiles" }] : /* istanbul ignore next */ []);
		this.canDisplayTempsFiles = computed(() => this.tempFiles()?.length > 0, ...ngDevMode ? [{ debugName: "canDisplayTempsFiles" }] : /* istanbul ignore next */ []);
	}
	getFeature() {
		switch (this.fileType()) {
			case "Document": return ["upload-file"];
			case "Image": return ["upload-pic"];
			default: return [];
		}
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: FilesDisplayComponent,
			deps: null,
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: FilesDisplayComponent,
			isStandalone: true,
			selector: "ta-files-display",
			inputs: {
				files$: {
					classPropertyName: "files$",
					publicName: "files$",
					isSignal: true,
					isRequired: true,
					transformFunction: null
				},
				menu: {
					classPropertyName: "menu",
					publicName: "menu",
					isSignal: true,
					isRequired: true,
					transformFunction: null
				},
				canAddFile: {
					classPropertyName: "canAddFile",
					publicName: "canAddFile",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				tempFiles: {
					classPropertyName: "tempFiles",
					publicName: "tempFiles",
					isSignal: true,
					isRequired: true,
					transformFunction: null
				},
				fileType: {
					classPropertyName: "fileType",
					publicName: "fileType",
					isSignal: true,
					isRequired: true,
					transformFunction: null
				}
			},
			outputs: {
				fileSelected: "fileSelected",
				moreInformationSelected: "moreInformationSelected",
				fileUploading: "fileUploading"
			},
			usesInheritance: true,
			ngImport: i0,
			template: "<div class=\"toggle-navigation\">\n  <ta-menu-navigation [menu]=\"this.menu()\" [container]=\"'tab'\"></ta-menu-navigation>\n</div>\n\n@if (this.canDisplayTempsFiles()) {\n  <div>\n    <ta-files-list [files]=\"this.tempFiles()\"></ta-files-list>\n    <hr />\n  </div>\n}\n\n<ta-loader [isLoading]=\"this.requestState.isLoading()\" skeleton=\"fileList\">\n  <ta-error [message]=\"this.requestState.getErrorMessage()\" [code]=\"this.requestState.getErrorStatus()\">\n    <div class=\"list\">\n      <ta-files-list\n        [files]=\"(this.files$() | async) || []\"\n        (fileSelected)=\"this.fileSelected.emit($event)\"\n        (moreInformationSelected)=\"this.moreInformationSelected.emit($event)\"\n      ></ta-files-list>\n    </div>\n  </ta-error>\n</ta-loader>\n\n@if (this.canAddFile() === true) {\n  <div class=\"floating-add\">\n    <ta-files-upload\n      [features]=\"this.getFeature()\"\n      [canSelectMultipleFiles]=\"this.canSelectMultipleFiles()\"\n      (filesPicked)=\"this.fileUploading.emit($event)\"\n    ></ta-files-upload>\n  </div>\n}\n",
			styles: [".toggle-navigation{margin-bottom:var(--ta-space-sm)}\n"],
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
					type: UploadComponent,
					selector: "ta-files-upload",
					inputs: [
						"features",
						"canSelectMultipleFiles",
						"showInActionButton"
					],
					outputs: ["filesPicked"]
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
					type: NavigationComponent,
					selector: "ta-menu-navigation",
					inputs: [
						"menu",
						"container",
						"swiper",
						"options",
						"manuallyChanged$"
					]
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
	type: FilesDisplayComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-files-display",
			imports: [
				AsyncPipe,
				LoaderComponent,
				ErrorComponent,
				UploadComponent,
				FileListComponent,
				NavigationComponent
			],
			template: "<div class=\"toggle-navigation\">\n  <ta-menu-navigation [menu]=\"this.menu()\" [container]=\"'tab'\"></ta-menu-navigation>\n</div>\n\n@if (this.canDisplayTempsFiles()) {\n  <div>\n    <ta-files-list [files]=\"this.tempFiles()\"></ta-files-list>\n    <hr />\n  </div>\n}\n\n<ta-loader [isLoading]=\"this.requestState.isLoading()\" skeleton=\"fileList\">\n  <ta-error [message]=\"this.requestState.getErrorMessage()\" [code]=\"this.requestState.getErrorStatus()\">\n    <div class=\"list\">\n      <ta-files-list\n        [files]=\"(this.files$() | async) || []\"\n        (fileSelected)=\"this.fileSelected.emit($event)\"\n        (moreInformationSelected)=\"this.moreInformationSelected.emit($event)\"\n      ></ta-files-list>\n    </div>\n  </ta-error>\n</ta-loader>\n\n@if (this.canAddFile() === true) {\n  <div class=\"floating-add\">\n    <ta-files-upload\n      [features]=\"this.getFeature()\"\n      [canSelectMultipleFiles]=\"this.canSelectMultipleFiles()\"\n      (filesPicked)=\"this.fileUploading.emit($event)\"\n    ></ta-files-upload>\n  </div>\n}\n",
			styles: [".toggle-navigation{margin-bottom:var(--ta-space-sm)}\n"]
		}]
	}],
	propDecorators: {
		files$: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "files$",
				required: true
			}]
		}],
		menu: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "menu",
				required: true
			}]
		}],
		canAddFile: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "canAddFile",
				required: false
			}]
		}],
		tempFiles: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "tempFiles",
				required: true
			}]
		}],
		fileType: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "fileType",
				required: true
			}]
		}],
		fileSelected: [{
			type: i0.Output,
			args: ["fileSelected"]
		}],
		moreInformationSelected: [{
			type: i0.Output,
			args: ["moreInformationSelected"]
		}],
		fileUploading: [{
			type: i0.Output,
			args: ["fileUploading"]
		}]
	}
});
var TaUploadDocumentFormService = class TaUploadDocumentFormService {
	constructor() {}
	getGroupForm(data) {
		return [new InputPanel({
			key: "panel",
			label: "documents.upload.dialog.title",
			containerClass: [
				"highlight-title",
				"no-title-space",
				"p-20"
			],
			children: [new InputDropdown({
				key: "documentType",
				label: "documents.upload.dialog.document-type",
				options$: data.documentTypes$.pipe(map((fileTypes) => {
					return fileTypes.map((fileType) => {
						return {
							id: fileType.id.toString(),
							name: fileType.translatedValue
						};
					});
				})),
				multiple: false,
				visible$: of(true)
			}), new InputTextarea({
				key: "description",
				label: "documents.upload.dialog.description",
				value: data.description
			})]
		})];
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaUploadDocumentFormService,
			deps: [],
			target: i0.ɵɵFactoryTarget.Injectable
		});
	}
	static {
		this.ɵprov = i0.ɵɵngDeclareInjectable({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaUploadDocumentFormService,
			providedIn: "root"
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: TaUploadDocumentFormService,
	decorators: [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}],
	ctorParameters: () => []
});
export { FilesDisplayComponent, TaUploadDocumentFormService, TaUploadDocumentFormService as UploadDocumentFormService, UploadComponent };

//# sourceMappingURL=ta-files-extended.mjs.map