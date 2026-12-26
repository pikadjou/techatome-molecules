import * as i0 from "@angular/core";
import { ChangeDetectionStrategy, Component, Injectable, Injector, ViewEncapsulation, computed, inject, input, output, signal } from "@angular/core";
import { BehaviorSubject, Subject, distinctUntilChanged, filter, firstValueFrom, map, of, skip } from "rxjs";
import { InputCheckBox, InputChoices, InputDatePicker, InputDropdown, InputLocality, InputPanel, InputRangeSlider, InputTextBox } from "@ta/form-model";
import { format } from "date-fns";
import { PluralTranslatePipe, TaBaseComponent, getUniqueArray, isNonNullable } from "@ta/utils";
import { HandleComplexRequest, TaBaseService, createQuery } from "@ta/server";
import { FormComponent } from "@ta/form-basic";
import { TaLazyTranslationService, TranslatePipe } from "@ta/translation";
import { BadgeComponent, ButtonComponent, EmptyComponent, ErrorComponent, LayoutFullPanelComponent, LoaderComponent, TaOverlayPanelComponent, TextComponent, TitleComponent } from "@ta/ui";
import { AsyncPipe, NgTemplateOutlet } from "@angular/common";
import * as i1 from "@ngx-translate/core";
import { TranslateModule } from "@ngx-translate/core";
import { FontIconComponent } from "@ta/icons";
import { SearchFieldComponent } from "@ta/form-input";
import { toObservable } from "@angular/core/rxjs-interop";
var ParameterType;
(function(ParameterType) {
	ParameterType[ParameterType["Unknown"] = 0] = "Unknown";
	ParameterType[ParameterType["String"] = 1] = "String";
	ParameterType[ParameterType["Number"] = 2] = "Number";
	ParameterType[ParameterType["Boolean"] = 3] = "Boolean";
	ParameterType[ParameterType["DateTime"] = 4] = "DateTime";
	ParameterType[ParameterType["Enum"] = 5] = "Enum";
	ParameterType[ParameterType["Relation"] = 6] = "Relation";
	ParameterType[ParameterType["Range"] = 7] = "Range";
	ParameterType[ParameterType["Locality"] = 8] = "Locality";
	ParameterType[ParameterType["Choices"] = 9] = "Choices";
})(ParameterType || (ParameterType = {}));
var TaTableState = class {
	constructor() {
		this.rows = signal([], ...ngDevMode ? [{ debugName: "rows" }] : /* istanbul ignore next */ []);
		this.currentPage = signal(1, ...ngDevMode ? [{ debugName: "currentPage" }] : /* istanbul ignore next */ []);
		this.pageSize = signal(20, ...ngDevMode ? [{ debugName: "pageSize" }] : /* istanbul ignore next */ []);
		this.totalItems = signal(0, ...ngDevMode ? [{ debugName: "totalItems" }] : /* istanbul ignore next */ []);
		this.totalPages = computed(() => Math.max(1, Math.ceil(this.totalItems() / this.pageSize())), ...ngDevMode ? [{ debugName: "totalPages" }] : /* istanbul ignore next */ []);
		this.sortField = signal(null, ...ngDevMode ? [{ debugName: "sortField" }] : /* istanbul ignore next */ []);
		this.sortDir = signal("asc", ...ngDevMode ? [{ debugName: "sortDir" }] : /* istanbul ignore next */ []);
		this.filters = signal([], ...ngDevMode ? [{ debugName: "filters" }] : /* istanbul ignore next */ []);
		this.groupByField = signal(null, ...ngDevMode ? [{ debugName: "groupByField" }] : /* istanbul ignore next */ []);
		this.isLoading = signal(false, ...ngDevMode ? [{ debugName: "isLoading" }] : /* istanbul ignore next */ []);
		this.errorMessage = signal("", ...ngDevMode ? [{ debugName: "errorMessage" }] : /* istanbul ignore next */ []);
		this.hasNextPage = signal(false, ...ngDevMode ? [{ debugName: "hasNextPage" }] : /* istanbul ignore next */ []);
		this.endCursor = signal(null, ...ngDevMode ? [{ debugName: "endCursor" }] : /* istanbul ignore next */ []);
		this.cursorPages = signal([null], ...ngDevMode ? [{ debugName: "cursorPages" }] : /* istanbul ignore next */ []);
		this.selectedIds = signal(/* @__PURE__ */ new Set(), ...ngDevMode ? [{ debugName: "selectedIds" }] : /* istanbul ignore next */ []);
		this.selectionChanged$ = new Subject();
		this.rowClicked$ = new Subject();
		this.isReady$ = new BehaviorSubject(false);
		this.isDataReady$ = new BehaviorSubject(false);
		this._services = null;
		this._pagination = "page";
		this._appendNext = false;
		this._allData = [];
		this._colsMetaData = [];
		this._fetchTimer = null;
		this._fetchId = 0;
	}
	init(params) {
		this._services = params.services ?? null;
		this._colsMetaData = params.colsMetaData;
		this._onDataUpdate = params.onDataUpdate;
		this._pagination = params.pagination ?? "page";
		if (params.pageSize) this.pageSize.set(params.pageSize);
		if (params.initialFilter?.length) this.filters.set(params.initialFilter);
		if (params.data && !params.services) this._allData = params.data;
		this.isReady$.next(true);
		this._scheduleUpdate();
	}
	getData() {
		return this.rows();
	}
	getPage() {
		return this.currentPage();
	}
	getPageMax() {
		return this.isCursorPagesMode() ? this.cursorPages().length : this.totalPages();
	}
	isCursorMode() {
		return this._pagination === "cursor";
	}
	isCursorPagesMode() {
		return this._pagination === "cursor-pages";
	}
	hasKnownTotal() {
		return this._pagination === "page";
	}
	loadMore() {
		if (!this.isCursorMode() || !this.hasNextPage() || this.isLoading()) return;
		this._appendNext = true;
		this._scheduleUpdate();
	}
	setPage(n) {
		if (n >= 1 && n <= this.getPageMax()) {
			this.currentPage.set(n);
			this._scheduleUpdate();
		}
	}
	nextPage() {
		if (this.currentPage() < this.getPageMax()) {
			this.currentPage.update((p) => p + 1);
			this._scheduleUpdate();
		}
	}
	previousPage() {
		if (this.currentPage() > 1) {
			this.currentPage.update((p) => p - 1);
			this._scheduleUpdate();
		}
	}
	setFilter(filters) {
		this.currentPage.set(1);
		this._resetCursor();
		this.filters.set(filters);
		this._scheduleUpdate();
	}
	getFilters(_includeHeaderFilters) {
		return this.filters();
	}
	removeFilter(field, type, value) {
		this.filters.update((f) => f.filter((filter) => !(filter.field === field && filter.type === type && filter.value === value)));
		this.currentPage.set(1);
		this._resetCursor();
		this._scheduleUpdate();
	}
	setSort(field, dir) {
		this.sortField.set(field);
		this.sortDir.set(dir);
		this.currentPage.set(1);
		this._resetCursor();
		this._scheduleUpdate();
	}
	setGroupBy(field) {
		this.groupByField.set(field);
		this.currentPage.set(1);
		this._scheduleUpdate();
	}
	refresh() {
		this._resetCursor();
		this._scheduleUpdate();
	}
	_resetCursor() {
		this._appendNext = false;
		this.endCursor.set(null);
		this.hasNextPage.set(false);
		if (this.isCursorPagesMode()) {
			this.cursorPages.set([null]);
			this.currentPage.set(1);
		}
	}
	toggleRow(id) {
		this.selectedIds.update((set) => {
			const next = new Set(set);
			if (next.has(id)) next.delete(id);
			else next.add(id);
			return next;
		});
		this.selectionChanged$.next([...this.selectedIds()]);
	}
	toggleAll() {
		const pageIds = this.rows().map((r) => r.id);
		const allSelected = pageIds.length > 0 && pageIds.every((id) => this.selectedIds().has(id));
		this.selectedIds.update((set) => {
			const next = new Set(set);
			if (allSelected) pageIds.forEach((id) => next.delete(id));
			else pageIds.forEach((id) => next.add(id));
			return next;
		});
		this.selectionChanged$.next([...this.selectedIds()]);
	}
	clearSelection() {
		this.selectedIds.set(/* @__PURE__ */ new Set());
		this.selectionChanged$.next([]);
	}
	isAllPageSelected() {
		const pageIds = this.rows().map((r) => r.id);
		return pageIds.length > 0 && pageIds.every((id) => this.selectedIds().has(id));
	}
	destroy() {
		if (this._fetchTimer) {
			clearTimeout(this._fetchTimer);
			this._fetchTimer = null;
		}
		++this._fetchId;
		this.selectionChanged$.complete();
		this.rowClicked$.complete();
		this.isReady$.complete();
		this.isDataReady$.complete();
	}
	_scheduleUpdate() {
		if (!this._services) {
			this._applyLocalFilter();
			return;
		}
		if (this._fetchTimer) clearTimeout(this._fetchTimer);
		this._fetchTimer = setTimeout(() => this._fetchData(), 0);
	}
	_applyLocalFilter() {
		let data = [...this._allData];
		for (const f of this.filters()) {
			if (f.field === "search") {
				const searchFields = this._colsMetaData.filter((c) => c.isSearchField).map((c) => String(c.name));
				if (searchFields.length && f.value) {
					const needle = String(f.value).toLowerCase();
					data = data.filter((item) => searchFields.some((key) => String(item[key] ?? "").toLowerCase().includes(needle)));
				}
				continue;
			}
			data = data.filter((item) => {
				const val = item[f.field];
				const target = f.value;
				switch (f.type) {
					case "=": return val == target;
					case "!=": return val != target;
					case "like": return String(val ?? "").toLowerCase().includes(String(target).toLowerCase());
					case "<": return val < target;
					case ">": return val > target;
					case "<=": return val <= target;
					case ">=": return val >= target;
					case "starts": return String(val ?? "").toLowerCase().startsWith(String(target).toLowerCase());
					case "ends": return String(val ?? "").toLowerCase().endsWith(String(target).toLowerCase());
					case "in": return Array.isArray(target) ? target.includes(val) : val == target;
					default: return true;
				}
			});
		}
		if (this.sortField()) {
			const field = this.sortField();
			const dir = this.sortDir();
			data.sort((a, b) => {
				const av = a[field];
				const bv = b[field];
				if (av == null) return 1;
				if (bv == null) return -1;
				const cmp = av > bv ? 1 : av < bv ? -1 : 0;
				return dir === "asc" ? cmp : -cmp;
			});
		}
		const total = data.length;
		this.totalItems.set(total);
		this.errorMessage.set("");
		const page = this.currentPage();
		const size = this.pageSize();
		const start = (page - 1) * size;
		this.rows.set(data.slice(start, start + size));
		this.isDataReady$.next(true);
		this._onDataUpdate?.(total);
	}
	_pageCursor() {
		return this.isCursorPagesMode() ? this.cursorPages()[this.currentPage() - 1] ?? null : null;
	}
	_fetchData() {
		if (!this._services) return;
		const id = ++this._fetchId;
		this.isLoading.set(true);
		const sort = this.sortField() ? [{
			field: this.sortField(),
			dir: this.sortDir()
		}] : [];
		const append = this._appendNext;
		this._appendNext = false;
		firstValueFrom(this._services.getData$({
			filter: this.filters(),
			sort,
			groupBy: this.groupByField(),
			page: this.currentPage(),
			size: this.pageSize(),
			colsMetaData: this._colsMetaData,
			cursor: append ? this.endCursor() : this._pageCursor()
		})).then((response) => {
			if (id !== this._fetchId) return;
			this.rows.set(append ? [...this.rows(), ...response.data] : response.data);
			if (this.isCursorPagesMode()) {
				this.hasNextPage.set(response.hasNextPage ?? false);
				this.endCursor.set(response.endCursor ?? null);
				this.totalItems.set(this.rows().length);
				if (response.hasNextPage && this.currentPage() === this.cursorPages().length) this.cursorPages.update((pages) => [...pages, response.endCursor ?? null]);
			} else if (this.isCursorMode()) {
				this.hasNextPage.set(response.hasNextPage ?? false);
				this.endCursor.set(response.endCursor ?? null);
				this.totalItems.set(this.rows().length);
			} else this.totalItems.set(response.total);
			this.errorMessage.set("");
			this.isLoading.set(false);
			this.isDataReady$.next(true);
			this._onDataUpdate?.(this.totalItems());
		}).catch(() => {
			if (id !== this._fetchId) return;
			this.isLoading.set(false);
			this.errorMessage.set("grid.error.fetch");
		});
	}
};
var BaseCol = class {
	key() {
		return this.data.col.name;
	}
	inputLabel() {
		return this.data.col.label ?? `grid.${this.data.scope}.core.${this.key()}`;
	}
	activeFilters() {
		return this.model.filters?.get().find((filter) => filter.key === this.key())?.values ?? [];
	}
	filterValues() {
		return this.activeFilters().map((f) => f.value);
	}
	constructor(data, model) {
		this.data = data;
		this.model = model;
	}
	getColConfig() {
		return {
			key: this.key(),
			title: this.inputLabel(),
			sortable: true,
			width: this.data.col.width,
			align: this.data.col.align,
			template: this.data.col.template
		};
	}
	defaultFormatter(row) {
		const value = row[this.key()];
		return value != null ? String(value) : "";
	}
	formatFilterValue(value) {
		return Array.isArray(value) ? value.join(", ") : String(value);
	}
	getInputForm() {
		return null;
	}
	formatInputForm(data) {
		const value = data[this.key()];
		if (!value) return null;
		return {
			field: this.key(),
			type: "=",
			value: value.trim()
		};
	}
};
var BoolCol = class extends BaseCol {
	defaultFormatter(row) {
		const value = row[this.key()];
		if (value == null) return "";
		return value ? "✓" : "✗";
	}
	getInputForm() {
		return new InputCheckBox({
			key: this.key(),
			label: this.inputLabel(),
			message: this.data.col.filter?.message,
			toggle: true,
			value: this.filterValues()[0] === true
		});
	}
	formatInputForm(data) {
		if (data[this.key()] !== true) return null;
		return {
			field: this.key(),
			type: this.data.col.filter?.operator ?? "=",
			value: true
		};
	}
};
var ChoicesCol = class extends BaseCol {
	constructor() {
		super(...arguments);
		this._names = /* @__PURE__ */ new Map();
	}
	getInputForm() {
		const filter = this.data.col.filter;
		const template = filter?.choiceTemplate;
		return new InputChoices({
			choiceTemplate: template ? { list: template } : void 0,
			key: this.key(),
			label: this.inputLabel(),
			message: filter?.message,
			multiple: true,
			onlyTemplate: !!template,
			options$: (filter?.options$ ?? of([])).pipe(map((options) => options.map((option) => {
				this._names.set(option.id, option.name);
				return {
					data: option.data ?? option.id,
					id: option.id,
					name: option.name
				};
			}))),
			value: this.filterValues()[0] ?? [],
			withSearch: true
		});
	}
	formatInputForm(data) {
		const value = data[this.key()];
		if (!value?.length) return null;
		return {
			field: this.key(),
			type: "in",
			value
		};
	}
	formatFilterValue(value) {
		return (value ?? []).map((id) => this._names.get(id) ?? id).join(", ");
	}
};
var DateCol = class extends BaseCol {
	getInputForm() {
		const filter = this.data.col.filter;
		if (filter?.operator) return new InputDatePicker({
			key: this.key(),
			label: this.inputLabel(),
			message: filter.message,
			minDate: filter.minDate,
			value: this.filterValues()[0] ? String(this.filterValues()[0]) : void 0
		});
		return new InputDatePicker({
			key: this.key(),
			label: this.inputLabel(),
			rangeEnabled: true,
			value: this.filterValues()[0] ? { start: this.filterValues()[0] } : void 0
		});
	}
	defaultFormatter(row) {
		const value = row[this.key()];
		if (!value) return "";
		const date = new Date(value);
		if (isNaN(date.getTime())) return String(value);
		return format(date, "dd/MM/yyyy");
	}
	formatInputForm(data) {
		const value = data[this.key()];
		if (!value) return null;
		const operator = this.data.col.filter?.operator;
		if (operator) return {
			field: this.key(),
			type: operator,
			value: format(new Date(value), "yyyy-MM-dd")
		};
		return {
			field: this.key(),
			type: "like",
			value: format(value, "yyyy-MM-dd") + "%"
		};
	}
};
const GRID_FILTER_ANY = "__any__";
var EnumCol = class extends BaseCol {
	constructor() {
		super(...arguments);
		this._names = /* @__PURE__ */ new Map();
	}
	getInputForm() {
		const filter = this.data.col.filter;
		const options$ = (filter?.options$ ?? of(this.data.col.enumValues?.map((value) => ({
			id: value,
			name: value
		})) ?? [])).pipe(map((options) => {
			options.forEach((option) => this._names.set(option.id, option.name));
			return filter?.anyLabel ? [{
				id: GRID_FILTER_ANY,
				name: filter.anyLabel
			}, ...options] : options;
		}));
		const value = this.filterValues()[0];
		return new InputDropdown({
			key: this.key(),
			label: this.inputLabel(),
			message: filter?.message,
			options$,
			value: value !== void 0 ? String(value) : filter?.anyLabel ? GRID_FILTER_ANY : void 0
		});
	}
	formatInputForm(data) {
		const value = data[this.key()];
		if (!value || value === "__any__") return null;
		return {
			field: this.key(),
			type: this.data.col.filter?.operator ?? "=",
			value
		};
	}
	formatFilterValue(value) {
		return this._names.get(String(value)) ?? String(value);
	}
};
var LocalityCol = class extends BaseCol {
	getInputForm() {
		return new InputLocality({
			key: this.key(),
			label: this.inputLabel(),
			message: this.data.col.filter?.message,
			multiple: true,
			value: this.filterValues()[0] ?? []
		});
	}
	formatInputForm(data) {
		const value = data[this.key()];
		if (!value?.length) return null;
		return {
			field: this.key(),
			type: "in",
			value
		};
	}
	formatFilterValue(value) {
		return (value ?? []).map((locality) => `${locality.zipCode} ${locality.city}`).join(", ");
	}
};
var NumberCol = class extends BaseCol {
	getInputForm() {
		return new InputPanel({
			key: "number-panel",
			contentClass: "row g-0",
			children: [new InputTextBox({
				key: this.key(),
				label: this.inputLabel(),
				step: "1",
				type: "number",
				value: this.filterValues()[0] ?? null
			})]
		});
	}
	formatInputForm(data) {
		const value = data[this.key()];
		if (!value) return null;
		return {
			field: this.key(),
			type: "=",
			value: Number(value)
		};
	}
};
var RangeCol = class extends BaseCol {
	get _track() {
		return {
			max: 100,
			min: 0,
			...this.data.col.filter?.range
		};
	}
	getInputForm() {
		const track = this._track;
		const bound = (type) => this.activeFilters().find((filter) => filter.type === type)?.value;
		return new InputRangeSlider({
			format: track.format,
			key: this.key(),
			label: this.inputLabel(),
			max: track.max,
			message: this.data.col.filter?.message,
			min: track.min,
			step: track.step,
			value: {
				max: bound("<=") ?? track.max,
				min: bound(">=") ?? track.min
			}
		});
	}
	formatInputForm(data) {
		const value = data[this.key()];
		if (!value) return null;
		const track = this._track;
		const filters = [];
		if (value.min > track.min) filters.push({
			field: this.key(),
			type: ">=",
			value: value.min
		});
		if (value.max < track.max) filters.push({
			field: this.key(),
			type: "<=",
			value: value.max
		});
		return filters.length ? filters : null;
	}
	formatFilterValue(value) {
		return this._track.format?.(Number(value), false) ?? String(value);
	}
};
var RelationCol = class extends BaseCol {
	getInputForm() {
		if (this.data.col.dataSearch$) return new InputChoices({
			key: this.key(),
			label: this.inputLabel(),
			class: "pb-2",
			advancedSearch$: this.data.col.dataSearch$,
			value: this.filterValues()
		});
		return new InputTextBox({
			key: this.key(),
			value: this.filterValues()[0]
		});
	}
	formatInputForm(data) {
		const value = data[this.key()];
		if (!value) return null;
		return {
			field: this.key(),
			type: this.data.col.multivalues ? "in" : "=",
			value: Number(value)
		};
	}
};
var StringCol = class extends BaseCol {
	getInputForm() {
		return new InputTextBox({
			key: this.key(),
			label: this.inputLabel(),
			class: "pb-2",
			value: this.filterValues()[0]
		});
	}
	formatInputForm(data) {
		const value = data[this.key()];
		if (!value || value === "" || value.length === 0) return null;
		return {
			field: this.key(),
			type: "like",
			value
		};
	}
};
var TaGridFilters = class {
	constructor(scope, table, preset = []) {
		this.scope = scope;
		this.table = table;
		this.preset = preset;
		this.reset$ = new Subject();
		this._debounceTimer = null;
		this._pending = null;
	}
	get() {
		return this.table.getFilters(false).reduce((acc, filter) => {
			const existing = acc.find((tag) => tag.key === filter.field);
			if (existing) existing.values.push(filter);
			else acc.push({
				key: filter.field,
				values: [filter]
			});
			return acc;
		}, []);
	}
	apply(filters) {
		if (this._debounceTimer) clearTimeout(this._debounceTimer);
		this._pending = filters;
		this._debounceTimer = setTimeout(() => {
			this._debounceTimer = null;
			this.table.setFilter(this._pending ?? []);
			this._pending = null;
		}, 500);
	}
	applyFields(fields, filters) {
		const current = this._pending ?? this.table.getFilters(false);
		this.apply([...current.filter((filter) => !fields.includes(filter.field)), ...filters]);
	}
	clear(fields) {
		const current = this._pending ?? this.table.getFilters(false);
		this.destroy();
		this.table.setFilter(fields ? current.filter((filter) => !fields.includes(filter.field)) : []);
		this.reset$.next();
	}
	remove(filter) {
		this.table.removeFilter(filter.field, filter.type, filter.value);
		this.reset$.next();
	}
	destroy() {
		if (this._debounceTimer) {
			clearTimeout(this._debounceTimer);
			this._debounceTimer = null;
		}
		this._pending = null;
	}
};
const groupBy = (key, data) => {
	if (!key) return [{
		key: "",
		data
	}];
	return getUniqueArray(data.map((item) => item[key])).map((k) => ({
		key: k.toString(),
		data: data.filter((item) => item[key] === k)
	}));
};
var TaGridData = class {
	data() {
		return this.table?.getData() ?? [];
	}
	dataByGroup() {
		return groupBy(this._groupBy(), this.data());
	}
	isGroup() {
		return this._groupBy() !== null;
	}
	groupBy() {
		return this._groupBy();
	}
	constructor(scope) {
		this.scope = scope;
		this.rowClicked$ = new Subject();
		this.table = null;
		this.cols = {};
		this.filters = null;
		this.isReady$ = new BehaviorSubject(false);
		this.isDataReady$ = new BehaviorSubject(false);
		this._tableSubs = [];
		this.displayType = signal("card", ...ngDevMode ? [{ debugName: "displayType" }] : /* istanbul ignore next */ []);
		this._groupBy = signal(null, ...ngDevMode ? [{ debugName: "_groupBy" }] : /* istanbul ignore next */ []);
		this.totalItems = signal(0, ...ngDevMode ? [{ debugName: "totalItems" }] : /* istanbul ignore next */ []);
	}
	init(params) {
		if (this.table) {
			this._tableSubs.forEach((s) => s.unsubscribe());
			this._tableSubs = [];
			this.table.destroy();
		}
		this._buildCols(params.colsMetaData);
		this.table = new TaTableState();
		this.table.init({
			colsMetaData: params.colsMetaData,
			data: params.data,
			services: params.services,
			initialFilter: params.initialFilter,
			pagination: params.pagination,
			pageSize: params.pageSize,
			onDataUpdate: (total) => this.totalItems.set(total)
		});
		this.filters = new TaGridFilters(this.scope, this.table, params.preset);
		this._tableSubs.push(this.table.isReady$.subscribe((ready) => {
			if (ready) this.isReady$.next(true);
		}), this.table.isDataReady$.subscribe((ready) => {
			if (ready) this.isDataReady$.next(true);
		}), this.table.rowClicked$.subscribe((row) => this.rowClicked$.next(row)));
	}
	destroy() {
		this._tableSubs.forEach((s) => s.unsubscribe());
		this._tableSubs = [];
		this.filters?.destroy();
		this.filters = null;
		this.table?.destroy();
		this.table = null;
		this._groupBy.set(null);
		this.totalItems.set(0);
		this.isReady$.next(false);
		this.isDataReady$.next(false);
	}
	setGroupBy(field) {
		this._groupBy.set(field);
		this.table?.setGroupBy(field);
	}
	clearGroupBy() {
		this._groupBy.set(null);
		this.table?.setGroupBy(null);
	}
	switchView(type) {
		this.displayType.set(type);
	}
	_buildCols(colsMetaData) {
		this.cols = Object.fromEntries(colsMetaData.map((meta) => {
			const field = this._factoryCols(meta);
			return [field.key(), field];
		}));
	}
	_factoryCols(col) {
		switch (col.type) {
			case ParameterType.String: return new StringCol({
				scope: this.scope,
				col
			}, this);
			case ParameterType.Enum: return new EnumCol({
				scope: this.scope,
				col
			}, this);
			case ParameterType.Number: return new NumberCol({
				scope: this.scope,
				col
			}, this);
			case ParameterType.DateTime: return new DateCol({
				scope: this.scope,
				col
			}, this);
			case ParameterType.Boolean: return new BoolCol({
				scope: this.scope,
				col
			}, this);
			case ParameterType.Relation: return new RelationCol({
				scope: this.scope,
				col
			}, this);
			case ParameterType.Range: return new RangeCol({
				scope: this.scope,
				col
			}, this);
			case ParameterType.Locality: return new LocalityCol({
				scope: this.scope,
				col
			}, this);
			case ParameterType.Choices: return new ChoicesCol({
				scope: this.scope,
				col
			}, this);
			default: return new BaseCol({
				scope: this.scope,
				col
			}, this);
		}
	}
};
var TaGridInstanceService = class TaGridInstanceService {
	constructor() {
		this.grids = {};
	}
	create(key) {
		if (!this.has(key)) this.grids[key] = new TaGridData(key);
	}
	get(key, create = false) {
		if (!this.has(key) && create) this.create(key);
		return this.grids[key];
	}
	has(key) {
		return !!this.grids[key];
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaGridInstanceService,
			deps: [],
			target: i0.ɵɵFactoryTarget.Injectable
		});
	}
	static {
		this.ɵprov = i0.ɵɵngDeclareInjectable({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaGridInstanceService,
			providedIn: "root"
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: TaGridInstanceService,
	decorators: [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}],
	ctorParameters: () => []
});
var TaGridSessionService = class TaGridSessionService {
	constructor() {
		this._filterData = new HandleComplexRequest();
		this._openForms = /* @__PURE__ */ new Set();
	}
	setFilter(key, filter) {
		if (this._filterData.get(key)) this._filterData.update(key, filter, false);
		else this._filterData.add(key, filter);
	}
	getFilter(key) {
		return this._filterData.get(key);
	}
	clearFilter(key) {
		this.setFilter(key, []);
	}
	isFormOpen(key) {
		return this._openForms.has(key);
	}
	setFormOpen(key, open) {
		if (open) this._openForms.add(key);
		else this._openForms.delete(key);
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaGridSessionService,
			deps: [],
			target: i0.ɵɵFactoryTarget.Injectable
		});
	}
	static {
		this.ɵprov = i0.ɵɵngDeclareInjectable({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaGridSessionService,
			providedIn: "root"
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: TaGridSessionService,
	decorators: [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}]
});
var TaGridFormService = class TaGridFormService {
	constructor() {}
	getFiltersForm(model) {
		const children = this._filterInputs(model, this.filterKeys(model));
		if (children.length === 0) return [];
		return [new InputPanel({
			key: "main-panel",
			class: "p-space-sm",
			contentClass: "grid g-space-md",
			children
		})];
	}
	getHighlightedFiltersForm(model) {
		const children = this._filterInputs(model, this.highlightedKeys(model));
		if (children.length === 0) return [];
		return [new InputPanel({
			key: "highlight-panel",
			contentClass: "grid g-space-md",
			children
		})];
	}
	filterKeys(model) {
		return Object.keys(model.cols).filter((key) => model.cols[key].data.col.showOnSearch);
	}
	highlightedKeys(model) {
		return Object.keys(model.cols).filter((key) => model.cols[key].data.col.highlighted);
	}
	formatFiltersForm(model, data) {
		return Object.keys(model.cols).filter((key) => key in data).flatMap((key) => model.cols[key].formatInputForm(data) ?? []);
	}
	getGroupForm(model) {
		return [new InputPanel({
			key: "main-panel",
			class: "p-space-sm",
			children: [new InputDropdown({
				key: "group",
				label: "grid.core.groupBy",
				options$: of(Object.values(model.cols).filter((col) => col.data.col.showOnSearch && !col.data.col.notDisplayable).map((group) => ({
					id: group.key(),
					name: group.inputLabel()
				}))),
				value: model.groupBy()
			})]
		})];
	}
	formatGroupForm(data) {
		return data["group"] || null;
	}
	_filterInputs(model, keys) {
		return keys.map((key) => {
			const input = model.cols[key].getInputForm();
			return input ? new InputPanel({
				key: `panel-${input.key}`,
				class: model.cols[key].data.col.filter?.class ?? "full",
				children: [input]
			}) : null;
		}).filter(isNonNullable);
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaGridFormService,
			deps: [],
			target: i0.ɵɵFactoryTarget.Injectable
		});
	}
	static {
		this.ɵprov = i0.ɵɵngDeclareInjectable({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaGridFormService,
			providedIn: "root"
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: TaGridFormService,
	decorators: [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}],
	ctorParameters: () => []
});
var TaTranslationGrid = class TaTranslationGrid extends TaLazyTranslationService {
	constructor() {
		super("grid");
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaTranslationGrid,
			deps: [],
			target: i0.ɵɵFactoryTarget.Injectable
		});
	}
	static {
		this.ɵprov = i0.ɵɵngDeclareInjectable({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaTranslationGrid,
			providedIn: "root"
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: TaTranslationGrid,
	decorators: [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}],
	ctorParameters: () => []
});
var TaAbstractGridComponent = class TaAbstractGridComponent extends TaBaseComponent {
	grid() {
		return this._grid;
	}
	isGroup() {
		return this._grid.isGroup();
	}
	data() {
		return this._grid.data();
	}
	dataByGroup() {
		return this._grid.dataByGroup();
	}
	displayType() {
		return this._grid.displayType();
	}
	constructor() {
		super();
		this.gridId = input.required(...ngDevMode ? [{ debugName: "gridId" }] : /* istanbul ignore next */ []);
		this._dataService = inject(TaGridInstanceService);
		TaTranslationGrid.getInstance();
	}
	ngOnInit() {
		this._grid = this._dataService.get(this.gridId(), true);
		this.isReady$ = this._grid.isReady$.pipe(distinctUntilChanged(), filter((isReady) => isReady));
		this.isDataReady$ = this._grid.isDataReady$.pipe(distinctUntilChanged(), filter((isReady) => isReady));
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaAbstractGridComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.1.0",
			version: "22.2.6",
			type: TaAbstractGridComponent,
			isStandalone: true,
			selector: "ng-component",
			inputs: { gridId: {
				classPropertyName: "gridId",
				publicName: "gridId",
				isSignal: true,
				isRequired: true,
				transformFunction: null
			} },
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
	type: TaAbstractGridComponent,
	decorators: [{
		type: Component,
		args: [{
			standalone: true,
			template: ""
		}]
	}],
	ctorParameters: () => [],
	propDecorators: { gridId: [{
		type: i0.Input,
		args: [{
			isSignal: true,
			alias: "gridId",
			required: true
		}]
	}] }
});
var TaGridFormComponent = class TaGridFormComponent extends TaAbstractGridComponent {
	constructor() {
		super(...arguments);
		this.showTitle = input(true, ...ngDevMode ? [{ debugName: "showTitle" }] : /* istanbul ignore next */ []);
		this.showReset = input(true, ...ngDevMode ? [{ debugName: "showReset" }] : /* istanbul ignore next */ []);
		this.title = input("grid.form.title", ...ngDevMode ? [{ debugName: "title" }] : /* istanbul ignore next */ []);
		this.showResultCount = input(true, ...ngDevMode ? [{ debugName: "showResultCount" }] : /* istanbul ignore next */ []);
		this.showGroup = input(false, ...ngDevMode ? [{ debugName: "showGroup" }] : /* istanbul ignore next */ []);
		this.filtersForm = signal([], ...ngDevMode ? [{ debugName: "filtersForm" }] : /* istanbul ignore next */ []);
		this.groupForm = signal([], ...ngDevMode ? [{ debugName: "groupForm" }] : /* istanbul ignore next */ []);
		this._formService = inject(TaGridFormService);
	}
	ngOnInit() {
		super.ngOnInit();
		this._registerSubscription(this.isReady$.subscribe({ next: () => {
			this._setFiltersForm();
			this.groupForm.set(this._formService.getGroupForm(this._grid));
			const filters = this._grid.filters;
			if (filters) this._registerSubscription(filters.reset$.subscribe(() => this._setFiltersForm()));
		} }));
	}
	applyFilters(data) {
		this._grid.filters?.applyFields(this._formService.filterKeys(this._grid), this._formService.formatFiltersForm(this._grid, data));
	}
	applyGroup(data) {
		const group = this._formService.formatGroupForm(data);
		if (!group) {
			this._grid.clearGroupBy();
			return;
		}
		this._grid.setGroupBy(group);
	}
	reset() {
		this._grid.filters?.clear(this._formService.filterKeys(this._grid));
		if (this.showGroup()) this._grid.clearGroupBy();
	}
	_setFiltersForm() {
		this.filtersForm.set(this._formService.getFiltersForm(this._grid));
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaGridFormComponent,
			deps: null,
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: TaGridFormComponent,
			isStandalone: true,
			selector: "ta-grid-form",
			inputs: {
				showTitle: {
					classPropertyName: "showTitle",
					publicName: "showTitle",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				showReset: {
					classPropertyName: "showReset",
					publicName: "showReset",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				title: {
					classPropertyName: "title",
					publicName: "title",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				showResultCount: {
					classPropertyName: "showResultCount",
					publicName: "showResultCount",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				showGroup: {
					classPropertyName: "showGroup",
					publicName: "showGroup",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			usesInheritance: true,
			ngImport: i0,
			template: "<div class=\"grid-form\">\n  @if (this.showTitle()) {\n    <div class=\"grid-form__header\">\n      <ta-title [level]=\"3\">{{ this.title() | translate }}</ta-title>\n      @if (this.showResultCount()) {\n        <ta-text class=\"grid-form__count\">\n          {{ 'grid.tag.results' | pluralTranslate: this.grid().totalItems() | translate: { nb: this.grid().totalItems() } }}\n        </ta-text>\n      }\n    </div>\n  }\n\n  <div class=\"grid-form__body\">\n    <div class=\"grid-form__section\">\n      <ta-form\n        [inputs]=\"this.filtersForm()\"\n        (valid)=\"this.applyFilters($event)\"\n        [onLive]=\"true\"\n        [askOnDestroy]=\"true\"\n        [canDisplayButton]=\"false\"\n      ></ta-form>\n    </div>\n\n    @if (this.showGroup() && this.groupForm().length > 0) {\n      <div class=\"grid-form__section\">\n        <div class=\"grid-form__section-title\">{{ 'grid.form.group.title' | translate }}</div>\n        <ta-form\n          [inputs]=\"this.groupForm()\"\n          (valid)=\"this.applyGroup($event)\"\n          [onLive]=\"true\"\n          [askOnDestroy]=\"true\"\n          [canDisplayButton]=\"false\"\n        ></ta-form>\n      </div>\n    }\n  </div>\n\n  @if (this.showReset()) {\n    <div class=\"grid-form__footer\">\n      <ta-button type=\"tertiary\" size=\"small\" (action)=\"this.reset()\">\n        {{ 'grid.form.reset' | translate }}\n      </ta-button>\n    </div>\n  }\n</div>\n",
			styles: [":host{display:block}.grid-form{display:flex;flex-direction:column;gap:var(--ta-space-md)}.grid-form__header{flex-wrap:nowrap;align-items:center;display:flex;flex-direction:row;justify-content:space-between;gap:var(--ta-space-md);padding-bottom:var(--ta-space-sm)}.grid-form__count{font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight);color:var(--ta-text-secondary);white-space:nowrap}.grid-form__body{display:flex;flex-direction:column;gap:var(--ta-space-md)}.grid-form__section+.grid-form__section{padding-top:var(--ta-space-md);border-top:1px solid var(--ta-border-tertiary)}.grid-form__section-title{font-size:var(--ta-font-body-xs-default-size);font-weight:var(--ta-font-body-xs-default-weight);margin-bottom:var(--ta-space-sm);color:var(--ta-text-secondary);text-transform:uppercase;letter-spacing:.06em;font-weight:var(--ta-font-weight-bold)}.grid-form__footer{flex-wrap:nowrap;display:flex;align-items:center;justify-content:flex-end;padding-top:var(--ta-space-sm);border-top:1px solid var(--ta-border-tertiary)}\n"],
			dependencies: [
				{
					kind: "component",
					type: FormComponent,
					selector: "ta-form",
					inputs: [
						"inputs",
						"askValidation$",
						"askOnDestroy",
						"loader",
						"error",
						"border",
						"canDisplayButton",
						"buttonTitle",
						"onLive"
					],
					outputs: ["valid", "isFormValid"]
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
					selector: "ta-text",
					inputs: [
						"size",
						"isBold",
						"color"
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
				},
				{
					kind: "pipe",
					type: PluralTranslatePipe,
					name: "pluralTranslate"
				}
			]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: TaGridFormComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-grid-form",
			imports: [
				FormComponent,
				TitleComponent,
				TextComponent,
				TranslatePipe,
				PluralTranslatePipe,
				ButtonComponent
			],
			template: "<div class=\"grid-form\">\n  @if (this.showTitle()) {\n    <div class=\"grid-form__header\">\n      <ta-title [level]=\"3\">{{ this.title() | translate }}</ta-title>\n      @if (this.showResultCount()) {\n        <ta-text class=\"grid-form__count\">\n          {{ 'grid.tag.results' | pluralTranslate: this.grid().totalItems() | translate: { nb: this.grid().totalItems() } }}\n        </ta-text>\n      }\n    </div>\n  }\n\n  <div class=\"grid-form__body\">\n    <div class=\"grid-form__section\">\n      <ta-form\n        [inputs]=\"this.filtersForm()\"\n        (valid)=\"this.applyFilters($event)\"\n        [onLive]=\"true\"\n        [askOnDestroy]=\"true\"\n        [canDisplayButton]=\"false\"\n      ></ta-form>\n    </div>\n\n    @if (this.showGroup() && this.groupForm().length > 0) {\n      <div class=\"grid-form__section\">\n        <div class=\"grid-form__section-title\">{{ 'grid.form.group.title' | translate }}</div>\n        <ta-form\n          [inputs]=\"this.groupForm()\"\n          (valid)=\"this.applyGroup($event)\"\n          [onLive]=\"true\"\n          [askOnDestroy]=\"true\"\n          [canDisplayButton]=\"false\"\n        ></ta-form>\n      </div>\n    }\n  </div>\n\n  @if (this.showReset()) {\n    <div class=\"grid-form__footer\">\n      <ta-button type=\"tertiary\" size=\"small\" (action)=\"this.reset()\">\n        {{ 'grid.form.reset' | translate }}\n      </ta-button>\n    </div>\n  }\n</div>\n",
			styles: [":host{display:block}.grid-form{display:flex;flex-direction:column;gap:var(--ta-space-md)}.grid-form__header{flex-wrap:nowrap;align-items:center;display:flex;flex-direction:row;justify-content:space-between;gap:var(--ta-space-md);padding-bottom:var(--ta-space-sm)}.grid-form__count{font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight);color:var(--ta-text-secondary);white-space:nowrap}.grid-form__body{display:flex;flex-direction:column;gap:var(--ta-space-md)}.grid-form__section+.grid-form__section{padding-top:var(--ta-space-md);border-top:1px solid var(--ta-border-tertiary)}.grid-form__section-title{font-size:var(--ta-font-body-xs-default-size);font-weight:var(--ta-font-body-xs-default-weight);margin-bottom:var(--ta-space-sm);color:var(--ta-text-secondary);text-transform:uppercase;letter-spacing:.06em;font-weight:var(--ta-font-weight-bold)}.grid-form__footer{flex-wrap:nowrap;display:flex;align-items:center;justify-content:flex-end;padding-top:var(--ta-space-sm);border-top:1px solid var(--ta-border-tertiary)}\n"]
		}]
	}],
	propDecorators: {
		showTitle: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "showTitle",
				required: false
			}]
		}],
		showReset: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "showReset",
				required: false
			}]
		}],
		title: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "title",
				required: false
			}]
		}],
		showResultCount: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "showResultCount",
				required: false
			}]
		}],
		showGroup: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "showGroup",
				required: false
			}]
		}]
	}
});
var PaginationComponent = class PaginationComponent extends TaAbstractGridComponent {
	constructor() {
		super(...arguments);
		this.maxPageNumber = 7;
	}
	show() {
		return this.isCursorMode() ? this.hasNextPage() : this.totalPages() > 1;
	}
	isCursorMode() {
		return this.grid().table?.isCursorMode() ?? false;
	}
	hasKnownTotal() {
		return this.grid().table?.hasKnownTotal() ?? false;
	}
	hasNextPage() {
		return this.grid().table?.hasNextPage() ?? false;
	}
	isLoading() {
		return this.grid().table?.isLoading() ?? false;
	}
	currentPage() {
		return this.grid().table?.getPage() ?? 1;
	}
	totalPages() {
		return this.grid().table?.getPageMax() ?? 0;
	}
	range() {
		const table = this.grid().table;
		const total = table?.totalItems() ?? 0;
		const size = table?.pageSize() ?? 0;
		const start = total === 0 ? 0 : (this.currentPage() - 1) * size + 1;
		return {
			end: Math.min(this.currentPage() * size, total),
			start,
			total
		};
	}
	goToPrevious() {
		this.grid().table?.previousPage();
	}
	goToNext() {
		this.grid().table?.nextPage();
	}
	goToPage(page) {
		this.grid().table?.setPage(page);
	}
	loadMore() {
		this.grid().table?.loadMore();
	}
	getListPage() {
		const total = this.totalPages();
		if (total <= 1) return [];
		if (total <= this.maxPageNumber) return this._range(1, total);
		const current = this.currentPage();
		const left = Math.max(current - 1, 2);
		const right = Math.min(current + 1, total - 1);
		const pages = [{ number: 1 }];
		if (left > 2) pages.push({
			isEllipsis: true,
			number: -1
		});
		pages.push(...this._range(left, right));
		if (right < total - 1) pages.push({
			isEllipsis: true,
			number: -2
		});
		pages.push({ number: total });
		return pages;
	}
	_range(start, end) {
		const pages = [];
		for (let i = start; i <= end; i++) pages.push({ number: i });
		return pages;
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: PaginationComponent,
			deps: null,
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: PaginationComponent,
			isStandalone: true,
			selector: "ta-grid-pagination",
			usesInheritance: true,
			ngImport: i0,
			template: "@if (this.grid() && this.grid().table && this.show()) {\n  @if (this.isCursorMode()) {\n    <div class=\"load-more flex-row justify-center\">\n      <ta-button type=\"secondary\" [state]=\"this.isLoading() ? 'inactive' : 'classic'\" (action)=\"this.loadMore()\">\n        {{ 'grid.pagination.load_more' | translate }}\n      </ta-button>\n    </div>\n  } @else {\n    <div class=\"pagination-container\">\n      <div class=\"pagination-info\">\n        @if (this.hasKnownTotal()) {\n          @let range = this.range();\n          <ta-text size=\"sm\" color=\"secondary\">\n            {{ 'grid.pagination.range' | translate: { start: range.start, end: range.end, total: range.total } }}\n          </ta-text>\n        }\n      </div>\n\n      <div class=\"pagination-controls\">\n        <ta-button\n          type=\"tertiary\"\n          size=\"small\"\n          icon=\"chevron_left\"\n          [state]=\"this.currentPage() === 1 || this.isLoading() ? 'disabled' : 'classic'\"\n          [attr.aria-label]=\"'grid.pagination.previous' | translate\"\n          (action)=\"this.goToPrevious()\"\n        ></ta-button>\n\n        @for (page of this.getListPage(); track page.number) {\n          @if (page.isEllipsis) {\n            <ta-text class=\"pagination-ellipsis\" size=\"sm\" color=\"secondary\">…</ta-text>\n          } @else {\n            <ta-button\n              size=\"small\"\n              [type]=\"page.number === this.currentPage() ? 'primary' : 'tertiary'\"\n              [state]=\"this.isLoading() && page.number !== this.currentPage() ? 'disabled' : 'classic'\"\n              (action)=\"this.goToPage(page.number)\"\n            >\n              {{ page.number }}\n            </ta-button>\n          }\n        }\n\n        <ta-button\n          type=\"tertiary\"\n          size=\"small\"\n          icon=\"chevron_right\"\n          [state]=\"this.currentPage() === this.totalPages() || this.isLoading() ? 'disabled' : 'classic'\"\n          [attr.aria-label]=\"'grid.pagination.next' | translate\"\n          (action)=\"this.goToNext()\"\n        ></ta-button>\n      </div>\n    </div>\n  }\n}\n",
			styles: [":host{display:block;width:100%}.pagination-container{flex-wrap:nowrap;display:flex;align-items:center;flex-wrap:wrap;justify-content:space-between;gap:var(--ta-space-md)}.pagination-info,.pagination-controls{flex-wrap:nowrap;display:flex;align-items:center;gap:var(--ta-space-xs)}.pagination-ellipsis{padding:0 var(--ta-space-xs)}\n"],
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
	type: PaginationComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-grid-pagination",
			imports: [
				ButtonComponent,
				TextComponent,
				TranslatePipe
			],
			template: "@if (this.grid() && this.grid().table && this.show()) {\n  @if (this.isCursorMode()) {\n    <div class=\"load-more flex-row justify-center\">\n      <ta-button type=\"secondary\" [state]=\"this.isLoading() ? 'inactive' : 'classic'\" (action)=\"this.loadMore()\">\n        {{ 'grid.pagination.load_more' | translate }}\n      </ta-button>\n    </div>\n  } @else {\n    <div class=\"pagination-container\">\n      <div class=\"pagination-info\">\n        @if (this.hasKnownTotal()) {\n          @let range = this.range();\n          <ta-text size=\"sm\" color=\"secondary\">\n            {{ 'grid.pagination.range' | translate: { start: range.start, end: range.end, total: range.total } }}\n          </ta-text>\n        }\n      </div>\n\n      <div class=\"pagination-controls\">\n        <ta-button\n          type=\"tertiary\"\n          size=\"small\"\n          icon=\"chevron_left\"\n          [state]=\"this.currentPage() === 1 || this.isLoading() ? 'disabled' : 'classic'\"\n          [attr.aria-label]=\"'grid.pagination.previous' | translate\"\n          (action)=\"this.goToPrevious()\"\n        ></ta-button>\n\n        @for (page of this.getListPage(); track page.number) {\n          @if (page.isEllipsis) {\n            <ta-text class=\"pagination-ellipsis\" size=\"sm\" color=\"secondary\">…</ta-text>\n          } @else {\n            <ta-button\n              size=\"small\"\n              [type]=\"page.number === this.currentPage() ? 'primary' : 'tertiary'\"\n              [state]=\"this.isLoading() && page.number !== this.currentPage() ? 'disabled' : 'classic'\"\n              (action)=\"this.goToPage(page.number)\"\n            >\n              {{ page.number }}\n            </ta-button>\n          }\n        }\n\n        <ta-button\n          type=\"tertiary\"\n          size=\"small\"\n          icon=\"chevron_right\"\n          [state]=\"this.currentPage() === this.totalPages() || this.isLoading() ? 'disabled' : 'classic'\"\n          [attr.aria-label]=\"'grid.pagination.next' | translate\"\n          (action)=\"this.goToNext()\"\n        ></ta-button>\n      </div>\n    </div>\n  }\n}\n",
			styles: [":host{display:block;width:100%}.pagination-container{flex-wrap:nowrap;display:flex;align-items:center;flex-wrap:wrap;justify-content:space-between;gap:var(--ta-space-md)}.pagination-info,.pagination-controls{flex-wrap:nowrap;display:flex;align-items:center;gap:var(--ta-space-xs)}.pagination-ellipsis{padding:0 var(--ta-space-xs)}\n"]
		}]
	}]
});
var TaGridComponent = class TaGridComponent extends TaAbstractGridComponent {
	constructor() {
		super();
		this.cardTemplate = input.required(...ngDevMode ? [{ debugName: "cardTemplate" }] : /* istanbul ignore next */ []);
		this.showSelection = input(false, ...ngDevMode ? [{ debugName: "showSelection" }] : /* istanbul ignore next */ []);
		this.density = input("comfortable", ...ngDevMode ? [{ debugName: "density" }] : /* istanbul ignore next */ []);
		this.emptyText = input("ui.container.empty.title", ...ngDevMode ? [{ debugName: "emptyText" }] : /* istanbul ignore next */ []);
		this.emptySubtitle = input("", ...ngDevMode ? [{ debugName: "emptySubtitle" }] : /* istanbul ignore next */ []);
		this.emptyIcon = input("sentiment_dissatisfied", ...ngDevMode ? [{ debugName: "emptyIcon" }] : /* istanbul ignore next */ []);
		this.rowClicked = output();
		this.selectionChanged = output();
	}
	ngOnInit() {
		super.ngOnInit();
		this.visibleCols = computed(() => Object.values(this.grid().cols).filter((col) => !col.data.col.notDisplayable && !col.key().startsWith("_")).map((col) => col.getColConfig()), ...ngDevMode ? [{ debugName: "visibleCols" }] : /* istanbul ignore next */ []);
		this._registerSubscription(this._grid.rowClicked$.subscribe({ next: (row) => this.rowClicked.emit(row) }));
		if (this._grid.table) this._registerSubscription(this._grid.table.selectionChanged$.subscribe((ids) => {
			this.selectionChanged.emit(this.rows().filter((r) => ids.includes(r.id)));
		}));
	}
	rows() {
		return this._grid.table?.rows() ?? [];
	}
	sortField() {
		return this._grid.table?.sortField() ?? null;
	}
	sortDir() {
		return this._grid.table?.sortDir() ?? "asc";
	}
	isLoading() {
		return this._grid.table?.isLoading() ?? false;
	}
	errorMessage() {
		return this._grid.table?.errorMessage() ?? "";
	}
	colspan() {
		return this.visibleCols().length + (this.showSelection() ? 1 : 0);
	}
	selectedIds() {
		return this._grid.table?.selectedIds() ?? /* @__PURE__ */ new Set();
	}
	isSelected(id) {
		return this.selectedIds().has(id);
	}
	isAllPageSelected() {
		return this._grid.table?.isAllPageSelected() ?? false;
	}
	toggleRow(row) {
		this._grid.table?.toggleRow(row.id);
	}
	toggleAll() {
		this._grid.table?.toggleAll();
	}
	groupLabel(value) {
		const field = this._grid.groupBy();
		const col = field ? this._grid.cols[field] : null;
		if (!col) return value;
		const casted = value === "true" ? true : value === "false" ? false : value;
		return col.defaultFormatter({ [field]: casted }) || value;
	}
	getCellValue(row, key) {
		return row[key];
	}
	onRowClick(row) {
		this._grid.rowClicked$.next(row);
	}
	onSort(col) {
		if (!col.sortable || !this._grid.table) return;
		const current = this.sortField();
		const dir = this.sortDir();
		if (current !== col.key) this._grid.table.setSort(col.key, "asc");
		else if (dir === "asc") this._grid.table.setSort(col.key, "desc");
		else this._grid.table.setSort(null, "asc");
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaGridComponent,
			deps: [],
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: TaGridComponent,
			isStandalone: true,
			selector: "ta-grid",
			inputs: {
				cardTemplate: {
					classPropertyName: "cardTemplate",
					publicName: "cardTemplate",
					isSignal: true,
					isRequired: true,
					transformFunction: null
				},
				showSelection: {
					classPropertyName: "showSelection",
					publicName: "showSelection",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				density: {
					classPropertyName: "density",
					publicName: "density",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				emptyText: {
					classPropertyName: "emptyText",
					publicName: "emptyText",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				emptySubtitle: {
					classPropertyName: "emptySubtitle",
					publicName: "emptySubtitle",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				emptyIcon: {
					classPropertyName: "emptyIcon",
					publicName: "emptyIcon",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			outputs: {
				rowClicked: "rowClicked",
				selectionChanged: "selectionChanged"
			},
			usesInheritance: true,
			ngImport: i0,
			template: "@if (this.isReady$ | async) {\n<ta-loader [isLoading]=\"this.isLoading()\">\n  <ta-error [message]=\"this.errorMessage()\" (retry)=\"this._grid.table?.refresh()\">\n    <ta-empty\n      [isEmpty]=\"this.rows().length === 0\"\n      [text]=\"this.emptyText()\"\n      [subtitle]=\"this.emptySubtitle()\"\n      [emptyIcon]=\"this.emptyIcon()\"\n    >\n      <!-- L'action proposée quand il n'y a rien : c'est l'écran qui sait laquelle. -->\n      <ng-content select=\"[emptyAction]\" ngProjectAs=\"[emptyAction]\"></ng-content>\n      @if (this.displayType() === 'grid') {\n      <div class=\"ta-grid-table-wrapper\">\n        <table class=\"ta-grid-table\" [class.is-compact]=\"this.density() === 'compact'\">\n          <thead>\n            <tr>\n              @if (this.showSelection()) {\n              <th class=\"ta-grid-th ta-grid-th--select\" (click)=\"this.toggleAll()\">\n                <ta-font-icon\n                  class=\"c-pointer\"\n                  [name]=\"this.isAllPageSelected() ? 'check_box' : 'check_box_outline_blank'\"\n                />\n              </th>\n              } @for (col of this.visibleCols(); track col.key) {\n              <th\n                class=\"ta-grid-th\"\n                [class.is-sortable]=\"col.sortable\"\n                [class.is-sorted]=\"this.sortField() === col.key\"\n                [style.width]=\"col.width ?? 'auto'\"\n                [style.text-align]=\"col.align ?? 'left'\"\n                (click)=\"this.onSort(col)\"\n              >\n                <div class=\"ta-grid-th__inner\">\n                  <span class=\"ta-grid-th__label\">{{ col.title | translate }}</span>\n                  @if (this.sortField() === col.key) {\n                  <ta-font-icon\n                    class=\"ta-grid-th__sort-icon\"\n                    [name]=\"this.sortDir() === 'asc' ? 'arrow-up' : 'arrow-down'\"\n                  />\n                  }\n                </div>\n              </th>\n              }\n            </tr>\n          </thead>\n          <tbody>\n            @if (this.isGroup()) {\n            <!-- Regroupement : une ligne d'en-tête introduit chaque groupe. -->\n            @for (group of this.dataByGroup(); track group.key) {\n            <tr class=\"ta-grid-group-row\">\n              <td class=\"ta-grid-group-row__cell\" [attr.colspan]=\"this.colspan()\">\n                <div class=\"ta-grid-group-row__inner\">\n                  <span class=\"ta-grid-group-row__label\">{{ this.groupLabel(group.key) }}</span>\n                  <span class=\"ta-grid-group-row__count\">{{ group.data.length }}</span>\n                </div>\n              </td>\n            </tr>\n            @for (row of group.data; track row.id) {\n            <ng-container [ngTemplateOutlet]=\"rowTpl\" [ngTemplateOutletContext]=\"{ $implicit: row }\"></ng-container>\n            } } } @else { @for (row of this.rows(); track row.id) {\n            <ng-container [ngTemplateOutlet]=\"rowTpl\" [ngTemplateOutletContext]=\"{ $implicit: row }\"></ng-container>\n            } }\n          </tbody>\n        </table>\n      </div>\n      } @if (this.displayType() === 'card') { @if (this.isGroup()) { @for (group of this.dataByGroup(); track group.key) {\n      <div class=\"ta-grid-group-header\">\n        <ta-title [level]=\"3\">{{ this.groupLabel(group.key) }}</ta-title>\n        <span class=\"ta-grid-group-header__count\">{{ group.data.length }}</span>\n      </div>\n      <div class=\"py-space-md\">\n        <ng-template\n          [ngTemplateOutlet]=\"this.cardTemplate()\"\n          [ngTemplateOutletContext]=\"{ items: group.data, selectedIds: this.selectedIds() }\"\n        ></ng-template>\n      </div>\n      } } @else {\n      <ng-template\n        [ngTemplateOutlet]=\"this.cardTemplate()\"\n        [ngTemplateOutletContext]=\"{ items: this.data(), selectedIds: this.selectedIds() }\"\n      ></ng-template>\n      } }\n\n      <div class=\"py-space-md align-center\">\n        <ta-grid-pagination [gridId]=\"this.gridId()\"></ta-grid-pagination>\n      </div>\n    </ta-empty>\n  </ta-error>\n</ta-loader>\n}\n\n<ng-template #rowTpl let-row>\n  <tr class=\"ta-grid-tr c-pointer\" [class.is-selected]=\"this.isSelected(row.id)\" (click)=\"this.onRowClick(row)\">\n    @if (this.showSelection()) {\n    <td class=\"ta-grid-td ta-grid-td--select\" (click)=\"$event.stopPropagation(); this.toggleRow(row)\">\n      <ta-font-icon class=\"c-pointer\" [name]=\"this.isSelected(row.id) ? 'check_box' : 'check_box_outline_blank'\" />\n    </td>\n    } @for (col of this.visibleCols(); track col.key) {\n    <td class=\"ta-grid-td\" [style.text-align]=\"col.align ?? 'left'\">\n      @if (col.template) {\n      <ng-container\n        [ngTemplateOutlet]=\"col.template\"\n        [ngTemplateOutletContext]=\"{ $implicit: row, value: this.getCellValue(row, col.key) }\"\n      ></ng-container>\n      } @else {\n      {{ this.grid().cols[col.key]?.defaultFormatter(row) ?? this.getCellValue(row, col.key) }}\n      }\n    </td>\n    }\n  </tr>\n</ng-template>\n",
			styles: [".ta-grid-table-wrapper{width:100%;overflow-x:auto}.ta-grid-table{width:100%;border-collapse:collapse;font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight)}.ta-grid-table .ta-grid-th{font-size:var(--ta-font-body-xs-default-size);font-weight:var(--ta-font-body-xs-default-weight);padding:var(--ta-space-sm) var(--ta-space-md);text-align:left;border-bottom:1px solid var(--ta-border-tertiary);color:var(--ta-text-secondary);text-transform:uppercase;letter-spacing:.06em;font-weight:var(--ta-font-weight-bold);white-space:nowrap;-webkit-user-select:none;user-select:none}.ta-grid-table .ta-grid-th.is-sortable{cursor:pointer}.ta-grid-table .ta-grid-th.is-sortable:hover{color:var(--ta-text-primary);background:var(--ta-surface-hover-primary)}.ta-grid-table .ta-grid-th.is-sorted{color:var(--ta-text-brand-primary)}.ta-grid-table .ta-grid-th__inner{display:flex;align-items:center;gap:var(--ta-space-xs)}.ta-grid-table .ta-grid-tr{border-bottom:1px solid var(--ta-border-tertiary);transition:background-color .12s ease}.ta-grid-table .ta-grid-tr:last-child{border-bottom:none}.ta-grid-table .ta-grid-tr:hover{background:var(--ta-surface-secondary)}.ta-grid-table .ta-grid-tr.is-selected{background:var(--ta-surface-tertiary)}.ta-grid-table .ta-grid-td{font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight);padding:var(--ta-space-sm) var(--ta-space-md);color:var(--ta-text-primary);vertical-align:middle}.ta-grid-table .ta-grid-th--select,.ta-grid-table .ta-grid-td--select{width:1%;padding-right:0;color:var(--ta-icon-secondary)}.ta-grid-table.is-compact .ta-grid-th,.ta-grid-table.is-compact .ta-grid-td{padding-top:var(--ta-space-xs);padding-bottom:var(--ta-space-xs)}.ta-grid-group-row__cell{padding:var(--ta-space-sm) var(--ta-space-md);background:var(--ta-surface-secondary);border-bottom:1px solid var(--ta-border-tertiary)}.ta-grid-group-row__inner{flex-wrap:nowrap;display:flex;align-items:center;gap:var(--ta-space-sm)}.ta-grid-group-row__label{font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight);color:var(--ta-text-primary);font-weight:var(--ta-font-weight-bold)}.ta-grid-group-row__count{font-size:var(--ta-font-body-xs-default-size);font-weight:var(--ta-font-body-xs-default-weight);padding:0 var(--ta-space-sm);border-radius:var(--ta-radius-full);background:var(--ta-surface-primary);color:var(--ta-text-secondary);font-weight:var(--ta-font-weight-bold)}.ta-grid-group-header{flex-wrap:nowrap;display:flex;align-items:center;gap:var(--ta-space-sm);padding-top:var(--ta-space-md)}.ta-grid-group-header__count{font-size:var(--ta-font-body-xs-default-size);font-weight:var(--ta-font-body-xs-default-weight);padding:0 var(--ta-space-sm);border-radius:var(--ta-radius-full);background:var(--ta-surface-secondary);color:var(--ta-text-secondary);font-weight:var(--ta-font-weight-bold)}\n"],
			dependencies: [
				{
					kind: "component",
					type: PaginationComponent,
					selector: "ta-grid-pagination"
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
					type: FontIconComponent,
					selector: "ta-font-icon",
					inputs: ["name", "type"]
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
					kind: "ngmodule",
					type: TranslateModule
				},
				{
					kind: "pipe",
					type: AsyncPipe,
					name: "async"
				},
				{
					kind: "pipe",
					type: i1.TranslatePipe,
					name: "translate"
				}
			],
			encapsulation: i0.ViewEncapsulation.None
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: TaGridComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-grid",
			imports: [
				PaginationComponent,
				NgTemplateOutlet,
				AsyncPipe,
				EmptyComponent,
				ErrorComponent,
				FontIconComponent,
				LoaderComponent,
				TitleComponent,
				TranslateModule
			],
			encapsulation: ViewEncapsulation.None,
			template: "@if (this.isReady$ | async) {\n<ta-loader [isLoading]=\"this.isLoading()\">\n  <ta-error [message]=\"this.errorMessage()\" (retry)=\"this._grid.table?.refresh()\">\n    <ta-empty\n      [isEmpty]=\"this.rows().length === 0\"\n      [text]=\"this.emptyText()\"\n      [subtitle]=\"this.emptySubtitle()\"\n      [emptyIcon]=\"this.emptyIcon()\"\n    >\n      <!-- L'action proposée quand il n'y a rien : c'est l'écran qui sait laquelle. -->\n      <ng-content select=\"[emptyAction]\" ngProjectAs=\"[emptyAction]\"></ng-content>\n      @if (this.displayType() === 'grid') {\n      <div class=\"ta-grid-table-wrapper\">\n        <table class=\"ta-grid-table\" [class.is-compact]=\"this.density() === 'compact'\">\n          <thead>\n            <tr>\n              @if (this.showSelection()) {\n              <th class=\"ta-grid-th ta-grid-th--select\" (click)=\"this.toggleAll()\">\n                <ta-font-icon\n                  class=\"c-pointer\"\n                  [name]=\"this.isAllPageSelected() ? 'check_box' : 'check_box_outline_blank'\"\n                />\n              </th>\n              } @for (col of this.visibleCols(); track col.key) {\n              <th\n                class=\"ta-grid-th\"\n                [class.is-sortable]=\"col.sortable\"\n                [class.is-sorted]=\"this.sortField() === col.key\"\n                [style.width]=\"col.width ?? 'auto'\"\n                [style.text-align]=\"col.align ?? 'left'\"\n                (click)=\"this.onSort(col)\"\n              >\n                <div class=\"ta-grid-th__inner\">\n                  <span class=\"ta-grid-th__label\">{{ col.title | translate }}</span>\n                  @if (this.sortField() === col.key) {\n                  <ta-font-icon\n                    class=\"ta-grid-th__sort-icon\"\n                    [name]=\"this.sortDir() === 'asc' ? 'arrow-up' : 'arrow-down'\"\n                  />\n                  }\n                </div>\n              </th>\n              }\n            </tr>\n          </thead>\n          <tbody>\n            @if (this.isGroup()) {\n            <!-- Regroupement : une ligne d'en-tête introduit chaque groupe. -->\n            @for (group of this.dataByGroup(); track group.key) {\n            <tr class=\"ta-grid-group-row\">\n              <td class=\"ta-grid-group-row__cell\" [attr.colspan]=\"this.colspan()\">\n                <div class=\"ta-grid-group-row__inner\">\n                  <span class=\"ta-grid-group-row__label\">{{ this.groupLabel(group.key) }}</span>\n                  <span class=\"ta-grid-group-row__count\">{{ group.data.length }}</span>\n                </div>\n              </td>\n            </tr>\n            @for (row of group.data; track row.id) {\n            <ng-container [ngTemplateOutlet]=\"rowTpl\" [ngTemplateOutletContext]=\"{ $implicit: row }\"></ng-container>\n            } } } @else { @for (row of this.rows(); track row.id) {\n            <ng-container [ngTemplateOutlet]=\"rowTpl\" [ngTemplateOutletContext]=\"{ $implicit: row }\"></ng-container>\n            } }\n          </tbody>\n        </table>\n      </div>\n      } @if (this.displayType() === 'card') { @if (this.isGroup()) { @for (group of this.dataByGroup(); track group.key) {\n      <div class=\"ta-grid-group-header\">\n        <ta-title [level]=\"3\">{{ this.groupLabel(group.key) }}</ta-title>\n        <span class=\"ta-grid-group-header__count\">{{ group.data.length }}</span>\n      </div>\n      <div class=\"py-space-md\">\n        <ng-template\n          [ngTemplateOutlet]=\"this.cardTemplate()\"\n          [ngTemplateOutletContext]=\"{ items: group.data, selectedIds: this.selectedIds() }\"\n        ></ng-template>\n      </div>\n      } } @else {\n      <ng-template\n        [ngTemplateOutlet]=\"this.cardTemplate()\"\n        [ngTemplateOutletContext]=\"{ items: this.data(), selectedIds: this.selectedIds() }\"\n      ></ng-template>\n      } }\n\n      <div class=\"py-space-md align-center\">\n        <ta-grid-pagination [gridId]=\"this.gridId()\"></ta-grid-pagination>\n      </div>\n    </ta-empty>\n  </ta-error>\n</ta-loader>\n}\n\n<ng-template #rowTpl let-row>\n  <tr class=\"ta-grid-tr c-pointer\" [class.is-selected]=\"this.isSelected(row.id)\" (click)=\"this.onRowClick(row)\">\n    @if (this.showSelection()) {\n    <td class=\"ta-grid-td ta-grid-td--select\" (click)=\"$event.stopPropagation(); this.toggleRow(row)\">\n      <ta-font-icon class=\"c-pointer\" [name]=\"this.isSelected(row.id) ? 'check_box' : 'check_box_outline_blank'\" />\n    </td>\n    } @for (col of this.visibleCols(); track col.key) {\n    <td class=\"ta-grid-td\" [style.text-align]=\"col.align ?? 'left'\">\n      @if (col.template) {\n      <ng-container\n        [ngTemplateOutlet]=\"col.template\"\n        [ngTemplateOutletContext]=\"{ $implicit: row, value: this.getCellValue(row, col.key) }\"\n      ></ng-container>\n      } @else {\n      {{ this.grid().cols[col.key]?.defaultFormatter(row) ?? this.getCellValue(row, col.key) }}\n      }\n    </td>\n    }\n  </tr>\n</ng-template>\n",
			styles: [".ta-grid-table-wrapper{width:100%;overflow-x:auto}.ta-grid-table{width:100%;border-collapse:collapse;font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight)}.ta-grid-table .ta-grid-th{font-size:var(--ta-font-body-xs-default-size);font-weight:var(--ta-font-body-xs-default-weight);padding:var(--ta-space-sm) var(--ta-space-md);text-align:left;border-bottom:1px solid var(--ta-border-tertiary);color:var(--ta-text-secondary);text-transform:uppercase;letter-spacing:.06em;font-weight:var(--ta-font-weight-bold);white-space:nowrap;-webkit-user-select:none;user-select:none}.ta-grid-table .ta-grid-th.is-sortable{cursor:pointer}.ta-grid-table .ta-grid-th.is-sortable:hover{color:var(--ta-text-primary);background:var(--ta-surface-hover-primary)}.ta-grid-table .ta-grid-th.is-sorted{color:var(--ta-text-brand-primary)}.ta-grid-table .ta-grid-th__inner{display:flex;align-items:center;gap:var(--ta-space-xs)}.ta-grid-table .ta-grid-tr{border-bottom:1px solid var(--ta-border-tertiary);transition:background-color .12s ease}.ta-grid-table .ta-grid-tr:last-child{border-bottom:none}.ta-grid-table .ta-grid-tr:hover{background:var(--ta-surface-secondary)}.ta-grid-table .ta-grid-tr.is-selected{background:var(--ta-surface-tertiary)}.ta-grid-table .ta-grid-td{font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight);padding:var(--ta-space-sm) var(--ta-space-md);color:var(--ta-text-primary);vertical-align:middle}.ta-grid-table .ta-grid-th--select,.ta-grid-table .ta-grid-td--select{width:1%;padding-right:0;color:var(--ta-icon-secondary)}.ta-grid-table.is-compact .ta-grid-th,.ta-grid-table.is-compact .ta-grid-td{padding-top:var(--ta-space-xs);padding-bottom:var(--ta-space-xs)}.ta-grid-group-row__cell{padding:var(--ta-space-sm) var(--ta-space-md);background:var(--ta-surface-secondary);border-bottom:1px solid var(--ta-border-tertiary)}.ta-grid-group-row__inner{flex-wrap:nowrap;display:flex;align-items:center;gap:var(--ta-space-sm)}.ta-grid-group-row__label{font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight);color:var(--ta-text-primary);font-weight:var(--ta-font-weight-bold)}.ta-grid-group-row__count{font-size:var(--ta-font-body-xs-default-size);font-weight:var(--ta-font-body-xs-default-weight);padding:0 var(--ta-space-sm);border-radius:var(--ta-radius-full);background:var(--ta-surface-primary);color:var(--ta-text-secondary);font-weight:var(--ta-font-weight-bold)}.ta-grid-group-header{flex-wrap:nowrap;display:flex;align-items:center;gap:var(--ta-space-sm);padding-top:var(--ta-space-md)}.ta-grid-group-header__count{font-size:var(--ta-font-body-xs-default-size);font-weight:var(--ta-font-body-xs-default-weight);padding:0 var(--ta-space-sm);border-radius:var(--ta-radius-full);background:var(--ta-surface-secondary);color:var(--ta-text-secondary);font-weight:var(--ta-font-weight-bold)}\n"]
		}]
	}],
	ctorParameters: () => [],
	propDecorators: {
		cardTemplate: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "cardTemplate",
				required: true
			}]
		}],
		showSelection: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "showSelection",
				required: false
			}]
		}],
		density: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "density",
				required: false
			}]
		}],
		emptyText: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "emptyText",
				required: false
			}]
		}],
		emptySubtitle: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "emptySubtitle",
				required: false
			}]
		}],
		emptyIcon: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "emptyIcon",
				required: false
			}]
		}],
		rowClicked: [{
			type: i0.Output,
			args: ["rowClicked"]
		}],
		selectionChanged: [{
			type: i0.Output,
			args: ["selectionChanged"]
		}]
	}
});
var TaGridHighlightFiltersComponent = class TaGridHighlightFiltersComponent extends TaAbstractGridComponent {
	constructor() {
		super(...arguments);
		this.showResultCount = input(true, ...ngDevMode ? [{ debugName: "showResultCount" }] : /* istanbul ignore next */ []);
		this.showReset = input(true, ...ngDevMode ? [{ debugName: "showReset" }] : /* istanbul ignore next */ []);
		this.highlightForm = signal([], ...ngDevMode ? [{ debugName: "highlightForm" }] : /* istanbul ignore next */ []);
		this._formService = inject(TaGridFormService);
	}
	hasActiveFilters() {
		const keys = this._formService.highlightedKeys(this._grid);
		return (this._grid.table?.filters() ?? []).some((filter) => keys.includes(filter.field));
	}
	ngOnInit() {
		super.ngOnInit();
		this._registerSubscription(this.isReady$.subscribe({ next: () => {
			this._setHighlightForm();
			const filters = this._grid.filters;
			if (filters) this._registerSubscription(filters.reset$.subscribe(() => this._setHighlightForm()));
		} }));
	}
	applyFilters(data) {
		this._grid.filters?.applyFields(this._formService.highlightedKeys(this._grid), this._formService.formatFiltersForm(this._grid, data));
	}
	reset() {
		this._grid.filters?.clear(this._formService.highlightedKeys(this._grid));
	}
	_setHighlightForm() {
		this.highlightForm.set(this._formService.getHighlightedFiltersForm(this._grid));
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaGridHighlightFiltersComponent,
			deps: null,
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: TaGridHighlightFiltersComponent,
			isStandalone: true,
			selector: "ta-grid-highlight-filters",
			inputs: {
				showResultCount: {
					classPropertyName: "showResultCount",
					publicName: "showResultCount",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				showReset: {
					classPropertyName: "showReset",
					publicName: "showReset",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			usesInheritance: true,
			ngImport: i0,
			template: "@if (this.highlightForm().length > 0) {\n  <div class=\"highlight-filters\" [class.highlight-filters--active]=\"this.hasActiveFilters()\">\n    <div class=\"highlight-filters__form\">\n      <ta-form\n        [inputs]=\"this.highlightForm()\"\n        (valid)=\"this.applyFilters($event)\"\n        [onLive]=\"true\"\n        [askOnDestroy]=\"true\"\n        [canDisplayButton]=\"false\"\n      ></ta-form>\n    </div>\n\n    @if (this.showResultCount() || (this.showReset() && this.hasActiveFilters())) {\n      <div class=\"highlight-filters__meta\">\n        @if (this.showResultCount()) {\n          <ta-text class=\"highlight-filters__count\">\n            {{ 'grid.tag.results' | pluralTranslate: this.grid().totalItems() | translate: { nb: this.grid().totalItems() } }}\n          </ta-text>\n        }\n\n        @if (this.showReset() && this.hasActiveFilters()) {\n          <ta-button type=\"tertiary\" size=\"small\" icon=\"close\" (action)=\"this.reset()\">\n            {{ 'grid.form.reset' | translate }}\n          </ta-button>\n        }\n      </div>\n    }\n  </div>\n}\n",
			styles: [":host{display:block}.highlight-filters{flex-wrap:nowrap;display:flex;align-items:center;gap:var(--ta-space-xs);padding:var(--ta-space-xs)}.highlight-filters__form{display:flex;flex:1 1 100%;min-width:0}.highlight-filters__meta{flex-wrap:nowrap;display:flex;align-items:center;gap:var(--ta-space-sm);flex-shrink:0;padding:0 var(--ta-space-md);border-left:1px solid var(--ta-border-tertiary)}.highlight-filters__count{font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight);color:var(--ta-text-primary);font-weight:var(--ta-font-weight-bold);white-space:nowrap}@media screen and (max-width:767px){.highlight-filters{flex-wrap:wrap;padding:var(--ta-space-sm)}.highlight-filters__form{flex-basis:100%}.highlight-filters__meta{width:100%;justify-content:space-between;padding:var(--ta-space-xs) var(--ta-space-sm) 0;border-left:none;border-top:1px solid var(--ta-border-tertiary)}}\n"],
			dependencies: [
				{
					kind: "component",
					type: FormComponent,
					selector: "ta-form",
					inputs: [
						"inputs",
						"askValidation$",
						"askOnDestroy",
						"loader",
						"error",
						"border",
						"canDisplayButton",
						"buttonTitle",
						"onLive"
					],
					outputs: ["valid", "isFormValid"]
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
					type: TranslatePipe,
					name: "translate"
				},
				{
					kind: "pipe",
					type: PluralTranslatePipe,
					name: "pluralTranslate"
				}
			],
			changeDetection: i0.ChangeDetectionStrategy.OnPush
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: TaGridHighlightFiltersComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-grid-highlight-filters",
			imports: [
				FormComponent,
				TranslatePipe,
				PluralTranslatePipe,
				ButtonComponent,
				TextComponent
			],
			changeDetection: ChangeDetectionStrategy.OnPush,
			template: "@if (this.highlightForm().length > 0) {\n  <div class=\"highlight-filters\" [class.highlight-filters--active]=\"this.hasActiveFilters()\">\n    <div class=\"highlight-filters__form\">\n      <ta-form\n        [inputs]=\"this.highlightForm()\"\n        (valid)=\"this.applyFilters($event)\"\n        [onLive]=\"true\"\n        [askOnDestroy]=\"true\"\n        [canDisplayButton]=\"false\"\n      ></ta-form>\n    </div>\n\n    @if (this.showResultCount() || (this.showReset() && this.hasActiveFilters())) {\n      <div class=\"highlight-filters__meta\">\n        @if (this.showResultCount()) {\n          <ta-text class=\"highlight-filters__count\">\n            {{ 'grid.tag.results' | pluralTranslate: this.grid().totalItems() | translate: { nb: this.grid().totalItems() } }}\n          </ta-text>\n        }\n\n        @if (this.showReset() && this.hasActiveFilters()) {\n          <ta-button type=\"tertiary\" size=\"small\" icon=\"close\" (action)=\"this.reset()\">\n            {{ 'grid.form.reset' | translate }}\n          </ta-button>\n        }\n      </div>\n    }\n  </div>\n}\n",
			styles: [":host{display:block}.highlight-filters{flex-wrap:nowrap;display:flex;align-items:center;gap:var(--ta-space-xs);padding:var(--ta-space-xs)}.highlight-filters__form{display:flex;flex:1 1 100%;min-width:0}.highlight-filters__meta{flex-wrap:nowrap;display:flex;align-items:center;gap:var(--ta-space-sm);flex-shrink:0;padding:0 var(--ta-space-md);border-left:1px solid var(--ta-border-tertiary)}.highlight-filters__count{font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight);color:var(--ta-text-primary);font-weight:var(--ta-font-weight-bold);white-space:nowrap}@media screen and (max-width:767px){.highlight-filters{flex-wrap:wrap;padding:var(--ta-space-sm)}.highlight-filters__form{flex-basis:100%}.highlight-filters__meta{width:100%;justify-content:space-between;padding:var(--ta-space-xs) var(--ta-space-sm) 0;border-left:none;border-top:1px solid var(--ta-border-tertiary)}}\n"]
		}]
	}],
	propDecorators: {
		showResultCount: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "showResultCount",
				required: false
			}]
		}],
		showReset: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "showReset",
				required: false
			}]
		}]
	}
});
const gridSearchFieldsName = "search";
const filterTypeToGql = {
	"=": "eq",
	"!=": "neq",
	"like": "contains",
	"<": "lt",
	">": "gt",
	"<=": "lte",
	">=": "gte",
	"in": "in",
	"starts": "startsWith",
	"ends": "endsWith",
	"regex": "contains"
};
function buildWhere(filters, colsMetaData) {
	if (!filters.length) return null;
	const conditions = [];
	for (const f of filters) {
		if (f.field === "search") {
			const searchFields = colsMetaData.filter((c) => c.isSearchField).map((c) => c.name);
			if (searchFields.length && f.value) conditions.push({ or: searchFields.map((field) => ({ [field]: { contains: f.value } })) });
			continue;
		}
		const op = filterTypeToGql[f.type] ?? "eq";
		conditions.push({ [f.field]: { [op]: f.value } });
	}
	if (!conditions.length) return null;
	if (conditions.length === 1) return conditions[0];
	return { and: conditions };
}
function buildOrder(sort) {
	if (!sort.length) return null;
	return sort.map((s) => ({ [s.field]: s.dir.toUpperCase() }));
}
var TaGridViewService = class TaGridViewService extends TaBaseService {
	constructor() {
		super();
	}
	getData$(model, params) {
		const props = params.colsMetaData.filter((c) => !c.notDisplayable).map((c) => c.name).join("\n              ");
		const where = buildWhere(params.filter, params.colsMetaData);
		const order = buildOrder(params.sort);
		const skip = (params.page - 1) * params.size;
		return this._graphService.fetchQueryBuilder(createQuery(model, {
			props,
			where,
			order,
			take: params.size,
			paging: {
				mode: "offset",
				skip
			}
		}), "").pipe(filter(isNonNullable), map((response) => ({
			data: response.items ?? [],
			total: response.totalCount,
			last_page: Math.ceil(response.totalCount / params.size)
		})));
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaGridViewService,
			deps: [],
			target: i0.ɵɵFactoryTarget.Injectable
		});
	}
	static {
		this.ɵprov = i0.ɵɵngDeclareInjectable({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaGridViewService,
			providedIn: "root"
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: TaGridViewService,
	decorators: [{
		type: Injectable,
		args: [{ providedIn: "root" }]
	}],
	ctorParameters: () => []
});
const OPERATOR_SYMBOLS = {
	"!=": "≠",
	"<": "<",
	"<=": "≤",
	">": ">",
	">=": "≥"
};
var TaGridTagsComponent = class TaGridTagsComponent extends TaAbstractGridComponent {
	constructor() {
		super(...arguments);
		this.showResultCount = input(true, ...ngDevMode ? [{ debugName: "showResultCount" }] : /* istanbul ignore next */ []);
	}
	group() {
		return this._grid.groupBy();
	}
	activeFilters() {
		return this._grid.filters?.get() ?? [];
	}
	hasActiveFilters() {
		return this.activeFilters().length > 0 || !!this.group();
	}
	labelKey(key) {
		if (key === "search") return "grid.tag.search";
		return this._grid.cols[key]?.inputLabel() ?? key;
	}
	formatValue(filter) {
		if (typeof filter.value === "boolean") return ` ${filter.value ? "✓" : "✗"}`;
		const col = this._grid.cols[filter.field];
		const value = col ? col.formatFilterValue(filter.value) : Array.isArray(filter.value) ? filter.value.join(", ") : String(filter.value);
		switch (filter.type) {
			case "like":
			case "regex": return ` : « ${value} »`;
			case "starts": return ` : ${value}…`;
			case "ends": return ` : …${value}`;
			case "=":
			case "in": return ` : ${value}`;
			default: return ` ${OPERATOR_SYMBOLS[filter.type] ?? filter.type} ${value}`;
		}
	}
	remove(filter) {
		this._grid.filters?.remove(filter);
	}
	removeGroup() {
		this._grid.clearGroupBy();
	}
	clear() {
		this._grid.filters?.clear();
		this._grid.clearGroupBy();
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaGridTagsComponent,
			deps: null,
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: TaGridTagsComponent,
			isStandalone: true,
			selector: "ta-grid-tags",
			inputs: { showResultCount: {
				classPropertyName: "showResultCount",
				publicName: "showResultCount",
				isSignal: true,
				isRequired: false,
				transformFunction: null
			} },
			usesInheritance: true,
			ngImport: i0,
			template: "<div class=\"grid-tags\">\n  @if (this.showResultCount()) {\n    <ta-text class=\"grid-tags__results\">\n      {{ 'grid.tag.results' | pluralTranslate: this.grid().totalItems() | translate: { nb: this.grid().totalItems() } }}\n    </ta-text>\n  }\n\n  @if (this.hasActiveFilters()) {\n    <div class=\"grid-tags__list\">\n      @if (this.group()) {\n        <ta-badge\n          class=\"grid-tags__chip grid-tags__chip--group\"\n          [value]=\"('grid.tag.group' | translate) + ' : ' + (this.labelKey(this.group()) | translate)\"\n          type=\"secondary\"\n          icon=\"close\"\n          (clickAction)=\"this.removeGroup()\"\n        ></ta-badge>\n      }\n\n      @for (tag of this.activeFilters(); track tag.key) {\n        @for (value of tag.values; track value.type + value.value) {\n          <ta-badge\n            class=\"grid-tags__chip\"\n            [value]=\"(this.labelKey(tag.key) | translate) + this.formatValue(value)\"\n            type=\"primary\"\n            icon=\"close\"\n            (clickAction)=\"this.remove(value)\"\n          ></ta-badge>\n        }\n      }\n    </div>\n\n    <ta-button class=\"grid-tags__clear\" type=\"tertiary\" size=\"small\" (action)=\"this.clear()\">\n      {{ 'grid.tag.reset' | translate }}\n    </ta-button>\n  }\n</div>\n",
			styles: [":host{display:block}.grid-tags{flex-wrap:nowrap;display:flex;align-items:center;flex-wrap:wrap;gap:var(--ta-space-sm) var(--ta-space-md);padding:var(--ta-space-sm) 0}.grid-tags__results{font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-bold-weight);color:var(--ta-text-primary);white-space:nowrap}.grid-tags__list{flex-wrap:nowrap;display:flex;align-items:center;flex:1 1 auto;flex-wrap:wrap;gap:var(--ta-space-sm);min-width:0}\n"],
			dependencies: [
				{
					kind: "component",
					type: BadgeComponent,
					selector: "ta-badge",
					inputs: [
						"value",
						"type",
						"showClickOption",
						"icon"
					],
					outputs: ["clickAction"]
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
				},
				{
					kind: "pipe",
					type: PluralTranslatePipe,
					name: "pluralTranslate"
				}
			]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: TaGridTagsComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-grid-tags",
			imports: [
				TranslatePipe,
				PluralTranslatePipe,
				BadgeComponent,
				TextComponent,
				ButtonComponent
			],
			template: "<div class=\"grid-tags\">\n  @if (this.showResultCount()) {\n    <ta-text class=\"grid-tags__results\">\n      {{ 'grid.tag.results' | pluralTranslate: this.grid().totalItems() | translate: { nb: this.grid().totalItems() } }}\n    </ta-text>\n  }\n\n  @if (this.hasActiveFilters()) {\n    <div class=\"grid-tags__list\">\n      @if (this.group()) {\n        <ta-badge\n          class=\"grid-tags__chip grid-tags__chip--group\"\n          [value]=\"('grid.tag.group' | translate) + ' : ' + (this.labelKey(this.group()) | translate)\"\n          type=\"secondary\"\n          icon=\"close\"\n          (clickAction)=\"this.removeGroup()\"\n        ></ta-badge>\n      }\n\n      @for (tag of this.activeFilters(); track tag.key) {\n        @for (value of tag.values; track value.type + value.value) {\n          <ta-badge\n            class=\"grid-tags__chip\"\n            [value]=\"(this.labelKey(tag.key) | translate) + this.formatValue(value)\"\n            type=\"primary\"\n            icon=\"close\"\n            (clickAction)=\"this.remove(value)\"\n          ></ta-badge>\n        }\n      }\n    </div>\n\n    <ta-button class=\"grid-tags__clear\" type=\"tertiary\" size=\"small\" (action)=\"this.clear()\">\n      {{ 'grid.tag.reset' | translate }}\n    </ta-button>\n  }\n</div>\n",
			styles: [":host{display:block}.grid-tags{flex-wrap:nowrap;display:flex;align-items:center;flex-wrap:wrap;gap:var(--ta-space-sm) var(--ta-space-md);padding:var(--ta-space-sm) 0}.grid-tags__results{font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-bold-weight);color:var(--ta-text-primary);white-space:nowrap}.grid-tags__list{flex-wrap:nowrap;display:flex;align-items:center;flex:1 1 auto;flex-wrap:wrap;gap:var(--ta-space-sm);min-width:0}\n"]
		}]
	}],
	propDecorators: { showResultCount: [{
		type: i0.Input,
		args: [{
			isSignal: true,
			alias: "showResultCount",
			required: false
		}]
	}] }
});
var TaGridFiltersPanelComponent = class TaGridFiltersPanelComponent extends TaAbstractGridComponent {
	constructor() {
		super(...arguments);
		this.closeEvent = output();
	}
	resultCount() {
		return this.grid()?.totalItems() ?? 0;
	}
	reset() {
		this._grid.filters?.clear();
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaGridFiltersPanelComponent,
			deps: null,
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "14.0.0",
			version: "22.2.6",
			type: TaGridFiltersPanelComponent,
			isStandalone: true,
			selector: "ta-grid-filters-panel",
			outputs: { closeEvent: "closeEvent" },
			usesInheritance: true,
			ngImport: i0,
			template: "<ta-layout-full-panel\n  width=\"420px\"\n  [title]=\"'grid.filters.title' | translate\"\n  (closeEvent)=\"this.closeEvent.emit()\"\n>\n  <div panel-content>\n    <ta-grid-form [gridId]=\"this.gridId()\" [showTitle]=\"false\" [showReset]=\"false\"></ta-grid-form>\n  </div>\n\n  <div panel-footer class=\"filters-panel__footer\">\n    <ta-button type=\"tertiary\" (action)=\"this.reset()\">\n      {{ 'grid.form.reset' | translate }}\n    </ta-button>\n\n    <ta-button (action)=\"this.closeEvent.emit()\">\n      {{ 'grid.filters.applyCount' | pluralTranslate: this.resultCount() | translate: { nb: this.resultCount() } }}\n    </ta-button>\n  </div>\n</ta-layout-full-panel>\n",
			styles: [".filters-panel__footer{flex-wrap:nowrap;align-items:center;display:flex;flex-direction:row;justify-content:space-between;gap:var(--ta-space-md);width:100%}\n"],
			dependencies: [
				{
					kind: "component",
					type: TaGridFormComponent,
					selector: "ta-grid-form",
					inputs: [
						"showTitle",
						"showReset",
						"title",
						"showResultCount",
						"showGroup"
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
					type: LayoutFullPanelComponent,
					selector: "ta-layout-full-panel",
					inputs: ["width", "title"],
					outputs: ["closeEvent"]
				},
				{
					kind: "pipe",
					type: TranslatePipe,
					name: "translate"
				},
				{
					kind: "pipe",
					type: PluralTranslatePipe,
					name: "pluralTranslate"
				}
			]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: TaGridFiltersPanelComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-grid-filters-panel",
			imports: [
				TaGridFormComponent,
				ButtonComponent,
				LayoutFullPanelComponent,
				TranslatePipe,
				PluralTranslatePipe
			],
			template: "<ta-layout-full-panel\n  width=\"420px\"\n  [title]=\"'grid.filters.title' | translate\"\n  (closeEvent)=\"this.closeEvent.emit()\"\n>\n  <div panel-content>\n    <ta-grid-form [gridId]=\"this.gridId()\" [showTitle]=\"false\" [showReset]=\"false\"></ta-grid-form>\n  </div>\n\n  <div panel-footer class=\"filters-panel__footer\">\n    <ta-button type=\"tertiary\" (action)=\"this.reset()\">\n      {{ 'grid.form.reset' | translate }}\n    </ta-button>\n\n    <ta-button (action)=\"this.closeEvent.emit()\">\n      {{ 'grid.filters.applyCount' | pluralTranslate: this.resultCount() | translate: { nb: this.resultCount() } }}\n    </ta-button>\n  </div>\n</ta-layout-full-panel>\n",
			styles: [".filters-panel__footer{flex-wrap:nowrap;align-items:center;display:flex;flex-direction:row;justify-content:space-between;gap:var(--ta-space-md);width:100%}\n"]
		}]
	}],
	propDecorators: { closeEvent: [{
		type: i0.Output,
		args: ["closeEvent"]
	}] }
});
var TaGridControlComponent = class TaGridControlComponent extends TaAbstractGridComponent {
	constructor() {
		super(...arguments);
		this.show = input({
			filters: true,
			group: true,
			preset: true,
			sort: true,
			switchView: true
		}, ...ngDevMode ? [{ debugName: "show" }] : /* istanbul ignore next */ []);
		this.compact = input(false, ...ngDevMode ? [{ debugName: "compact" }] : /* istanbul ignore next */ []);
		this.isFiltersOpen = signal(false, ...ngDevMode ? [{ debugName: "isFiltersOpen" }] : /* istanbul ignore next */ []);
	}
	groupableCols() {
		return Object.values(this.grid()?.cols ?? {}).filter((col) => col.data.col.showOnSearch && !col.data.col.notDisplayable).map((col) => ({
			key: col.key(),
			label: col.inputLabel()
		}));
	}
	hasGroupableCols() {
		return this.groupableCols().length > 0;
	}
	sortableCols() {
		return Object.values(this.grid()?.cols ?? {}).filter((col) => !col.data.col.notDisplayable && !col.key().startsWith("_")).map((col) => ({
			key: col.key(),
			label: col.inputLabel()
		}));
	}
	hasSortableCols() {
		return this.sortableCols().length > 0;
	}
	activeSort() {
		return this.grid()?.table?.sortField() ?? null;
	}
	activeSortDir() {
		return this.grid()?.table?.sortDir() ?? "asc";
	}
	activeSortLabel() {
		const key = this.activeSort();
		return key ? this.grid()?.cols[key]?.inputLabel() ?? key : null;
	}
	activeGroup() {
		return this.grid()?.groupBy() ?? null;
	}
	activeGroupLabel() {
		const key = this.activeGroup();
		return key ? this.grid()?.cols[key]?.inputLabel() ?? key : null;
	}
	hasPresets() {
		return (this.grid()?.filters?.preset?.length ?? 0) > 0;
	}
	activePresetName() {
		return this.grid()?.filters?.preset?.find((preset) => this.isPresetActive(preset))?.name ?? null;
	}
	ngOnInit() {
		super.ngOnInit();
		if (this.breakpoints.isMobile && this.show().switchView) this.switchView("card");
	}
	activeFiltersCount() {
		return (this.grid()?.filters?.get() ?? []).filter((tag) => tag.key !== gridSearchFieldsName).reduce((count, tag) => count + tag.values.length, 0);
	}
	switchView(type) {
		this._grid.switchView(type);
	}
	openFilters() {
		this.isFiltersOpen.set(true);
	}
	setPreset(preset) {
		this.grid().filters?.apply(this.isPresetActive(preset) ? [] : preset.filters);
	}
	chooseSort(key, panel) {
		this.setSort(key);
		panel.close();
	}
	setSort(key) {
		if (!key) {
			this.grid()?.table?.setSort(null, "asc");
			return;
		}
		const dir = key === this.activeSort() && this.activeSortDir() === "asc" ? "desc" : "asc";
		this.grid()?.table?.setSort(key, dir);
	}
	toggleSortDir() {
		const key = this.activeSort();
		if (!key) return;
		this.grid()?.table?.setSort(key, this.activeSortDir() === "asc" ? "desc" : "asc");
	}
	setGroup(key) {
		if (!key || key === this.activeGroup()) {
			this._grid.clearGroupBy();
			return;
		}
		this._grid.setGroupBy(key);
	}
	isPresetActive(preset) {
		if (!preset.filters.length) return false;
		const active = (this.grid()?.filters?.get() ?? []).flatMap((tag) => tag.values);
		return preset.filters.every((filter) => active.some((current) => current.field === filter.field && current.type === filter.type && String(current.value) === String(filter.value)));
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaGridControlComponent,
			deps: null,
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: TaGridControlComponent,
			isStandalone: true,
			selector: "ta-grid-control",
			inputs: {
				show: {
					classPropertyName: "show",
					publicName: "show",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				compact: {
					classPropertyName: "compact",
					publicName: "compact",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			usesInheritance: true,
			ngImport: i0,
			template: "@if (this.isReady$ | async) {\n  <div class=\"grid-control\" [class.grid-control--compact]=\"this.compact()\">\n    @if (this.show().filters) {\n      <ta-button\n        [type]=\"this.activeFiltersCount() > 0 ? 'secondary' : 'tertiary'\"\n        icon=\"filter_alt\"\n        (action)=\"this.openFilters()\"\n      >\n        <span class=\"grid-control__label\">{{ 'grid.control.filters' | translate }}</span>\n        @if (this.activeFiltersCount() > 0) {\n          <span class=\"grid-control__count\">{{ this.activeFiltersCount() }}</span>\n        }\n      </ta-button>\n    }\n\n    @if (this.show().preset && this.hasPresets()) {\n      <ta-overlay-panel [panelConfig]=\"{ matchTriggerWidth: false }\">\n        <ng-template #panelTrigger>\n          <!-- Pas de stopPropagation : le clic doit atteindre l'overlay. -->\n          <ta-button\n            [type]=\"this.activePresetName() ? 'secondary' : 'tertiary'\"\n            icon=\"tune\"\n            [stopPropagationActivation]=\"false\"\n          >\n            <span class=\"grid-control__label\">\n              {{ this.activePresetName() ?? ('grid.control.presets' | translate) }}\n            </span>\n          </ta-button>\n        </ng-template>\n\n        <ng-template #panelContent>\n          <div class=\"preset-menu\">\n            <div class=\"preset-menu__title\">{{ 'grid.control.presets' | translate }}</div>\n            @for (preset of this.grid().filters?.preset; track preset.name) {\n              <div\n                class=\"preset-menu__item c-pointer\"\n                [class.is-active]=\"this.isPresetActive(preset)\"\n                (click)=\"this.setPreset(preset)\"\n              >\n                <span class=\"preset-menu__item-label\">{{ preset.name }}</span>\n                @if (this.isPresetActive(preset)) {\n                  <ta-font-icon name=\"check\" type=\"sm\"></ta-font-icon>\n                }\n              </div>\n            }\n          </div>\n        </ng-template>\n      </ta-overlay-panel>\n    }\n\n    @if (this.show().sort && this.hasSortableCols()) {\n      <ta-overlay-panel #sortPanel [panelConfig]=\"{ matchTriggerWidth: false }\">\n        <ng-template #panelTrigger>\n          <!-- Le clic doit atteindre le déclencheur de l'overlay : pas de stopPropagation. -->\n          <ta-button\n            [type]=\"this.activeSort() ? 'secondary' : 'tertiary'\"\n            icon=\"swap_vert\"\n            [stopPropagationActivation]=\"false\"\n          >\n            <span class=\"grid-control__label\">\n              {{ this.activeSortLabel() ? (this.activeSortLabel() | translate) : ('grid.control.sort' | translate) }}\n            </span>\n          </ta-button>\n        </ng-template>\n\n        <ng-template #panelContent>\n          <div class=\"preset-menu\">\n            <div class=\"preset-menu__title\">{{ 'grid.control.sort' | translate }}</div>\n\n            <div class=\"preset-menu__item c-pointer\" [class.is-active]=\"!this.activeSort()\" (click)=\"this.chooseSort(null, sortPanel)\">\n              <span class=\"preset-menu__item-label\">{{ 'grid.control.sortNone' | translate }}</span>\n              @if (!this.activeSort()) {\n                <ta-font-icon name=\"check\" type=\"sm\"></ta-font-icon>\n              }\n            </div>\n\n            @for (col of this.sortableCols(); track col.key) {\n              <div\n                class=\"preset-menu__item c-pointer\"\n                [class.is-active]=\"this.activeSort() === col.key\"\n                (click)=\"this.chooseSort(col.key, sortPanel)\"\n              >\n                <span class=\"preset-menu__item-label\">{{ col.label | translate }}</span>\n                @if (this.activeSort() === col.key) {\n                  <ta-font-icon\n                    [name]=\"this.activeSortDir() === 'desc' ? 'arrow_downward' : 'arrow_upward'\"\n                    type=\"sm\"\n                  ></ta-font-icon>\n                }\n              </div>\n            }\n          </div>\n        </ng-template>\n      </ta-overlay-panel>\n\n      <!-- La flèche est un bouton à part : elle inverse le sens, sans rouvrir le menu. -->\n      @if (this.activeSort()) {\n        <ta-button\n          type=\"secondary\"\n          [icon]=\"this.activeSortDir() === 'desc' ? 'arrow_downward' : 'arrow_upward'\"\n          [options]=\"{ square: true }\"\n          (action)=\"this.toggleSortDir()\"\n        ></ta-button>\n      }\n    }\n\n    @if (this.show().group && this.hasGroupableCols()) {\n      <ta-overlay-panel [panelConfig]=\"{ matchTriggerWidth: false }\">\n        <ng-template #panelTrigger>\n          <!-- Le clic doit atteindre le déclencheur de l'overlay : pas de stopPropagation. -->\n          <ta-button\n            [type]=\"this.activeGroup() ? 'secondary' : 'tertiary'\"\n            icon=\"workspaces\"\n            [stopPropagationActivation]=\"false\"\n          >\n            <span class=\"grid-control__label\">\n              {{ this.activeGroupLabel() ? (this.activeGroupLabel() | translate) : ('grid.control.group' | translate) }}\n            </span>\n          </ta-button>\n        </ng-template>\n\n        <ng-template #panelContent>\n          <div class=\"preset-menu\">\n            <div class=\"preset-menu__title\">{{ 'grid.control.group' | translate }}</div>\n\n            <div\n              class=\"preset-menu__item c-pointer\"\n              [class.is-active]=\"!this.activeGroup()\"\n              (click)=\"this.setGroup(null)\"\n            >\n              <span class=\"preset-menu__item-label\">{{ 'grid.control.groupNone' | translate }}</span>\n              @if (!this.activeGroup()) {\n                <ta-font-icon name=\"check\" type=\"sm\"></ta-font-icon>\n              }\n            </div>\n\n            @for (col of this.groupableCols(); track col.key) {\n              <div\n                class=\"preset-menu__item c-pointer\"\n                [class.is-active]=\"this.activeGroup() === col.key\"\n                (click)=\"this.setGroup(col.key)\"\n              >\n                <span class=\"preset-menu__item-label\">{{ col.label | translate }}</span>\n                @if (this.activeGroup() === col.key) {\n                  <ta-font-icon name=\"check\" type=\"sm\"></ta-font-icon>\n                }\n              </div>\n            }\n          </div>\n        </ng-template>\n      </ta-overlay-panel>\n    }\n\n    @if (this.show().switchView) {\n      <div class=\"grid-control__switch\" role=\"group\">\n        <div class=\"grid-control__segment\" [class.is-active]=\"this.displayType() === 'grid'\">\n          <ta-button type=\"tertiary\" icon=\"view_list\" size=\"small\" (action)=\"this.switchView('grid')\">\n            <span class=\"grid-control__label\">{{ 'grid.control.table' | translate }}</span>\n          </ta-button>\n        </div>\n        <div class=\"grid-control__segment\" [class.is-active]=\"this.displayType() === 'card'\">\n          <ta-button type=\"tertiary\" icon=\"grid_view\" size=\"small\" (action)=\"this.switchView('card')\">\n            <span class=\"grid-control__label\">{{ 'grid.control.card' | translate }}</span>\n          </ta-button>\n        </div>\n      </div>\n    }\n  </div>\n}\n\n@if (this.isFiltersOpen()) {\n  <ta-grid-filters-panel [gridId]=\"this.gridId()\" (closeEvent)=\"this.isFiltersOpen.set(false)\"></ta-grid-filters-panel>\n}\n",
			styles: [".grid-control{flex-wrap:nowrap;display:flex;align-items:center;gap:var(--ta-space-sm)}.grid-control__label{font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight);font-weight:var(--ta-font-weight-medium)}.grid-control__count{flex-wrap:nowrap;align-items:center;display:flex;justify-content:center;margin:auto;font-size:var(--ta-font-body-xs-default-size);font-weight:var(--ta-font-body-xs-default-weight);min-width:var(--ta-space-md);height:var(--ta-space-md);padding:0 var(--ta-space-xs);border-radius:var(--ta-radius-full);background:var(--ta-surface-brand-primary);color:var(--ta-text-invert-primary);font-weight:var(--ta-font-weight-bold);line-height:1}.grid-control__switch{flex-wrap:nowrap;display:flex;align-items:center;gap:var(--ta-space-xs);padding:var(--ta-space-xs);border-radius:var(--ta-radius-full);background:var(--ta-surface-secondary)}.grid-control__segment{border-radius:var(--ta-radius-full)}.grid-control__segment.is-active{background:var(--ta-surface-primary);box-shadow:var(--ta-shadow-black-sm)}.grid-control--compact .grid-control__label{display:none}@media screen and (max-width:767px){.grid-control__label{display:none}}.preset-menu{display:flex;flex-direction:column;min-width:220px;padding:var(--ta-space-xs)}.preset-menu__title{font-size:var(--ta-font-body-xs-default-size);font-weight:var(--ta-font-body-xs-default-weight);padding:var(--ta-space-xs) var(--ta-space-sm);color:var(--ta-text-secondary);text-transform:uppercase;letter-spacing:.06em;font-weight:var(--ta-font-weight-bold)}.preset-menu__item{flex-wrap:nowrap;align-items:center;display:flex;flex-direction:row;justify-content:space-between;font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-default-weight);gap:var(--ta-space-md);padding:var(--ta-space-sm) var(--ta-space-sm);border-radius:var(--ta-radius-minimal);color:var(--ta-text-primary)}.preset-menu__item:hover{background:var(--ta-surface-hover-primary)}.preset-menu__item.is-active{color:var(--ta-text-brand-primary);font-weight:var(--ta-font-weight-bold)}.preset-menu__item.is-active ta-font-icon{color:var(--ta-icon-brand-primary)}.preset-menu__item-label{display:flex;flex:1 1 100%}\n"],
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
					kind: "component",
					type: TaOverlayPanelComponent,
					selector: "ta-overlay-panel",
					inputs: ["panelConfig", "position"],
					outputs: ["closed"]
				},
				{
					kind: "component",
					type: TaGridFiltersPanelComponent,
					selector: "ta-grid-filters-panel",
					outputs: ["closeEvent"]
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
	type: TaGridControlComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-grid-control",
			imports: [
				AsyncPipe,
				FontIconComponent,
				ButtonComponent,
				TaOverlayPanelComponent,
				TaGridFiltersPanelComponent,
				TranslatePipe
			],
			template: "@if (this.isReady$ | async) {\n  <div class=\"grid-control\" [class.grid-control--compact]=\"this.compact()\">\n    @if (this.show().filters) {\n      <ta-button\n        [type]=\"this.activeFiltersCount() > 0 ? 'secondary' : 'tertiary'\"\n        icon=\"filter_alt\"\n        (action)=\"this.openFilters()\"\n      >\n        <span class=\"grid-control__label\">{{ 'grid.control.filters' | translate }}</span>\n        @if (this.activeFiltersCount() > 0) {\n          <span class=\"grid-control__count\">{{ this.activeFiltersCount() }}</span>\n        }\n      </ta-button>\n    }\n\n    @if (this.show().preset && this.hasPresets()) {\n      <ta-overlay-panel [panelConfig]=\"{ matchTriggerWidth: false }\">\n        <ng-template #panelTrigger>\n          <!-- Pas de stopPropagation : le clic doit atteindre l'overlay. -->\n          <ta-button\n            [type]=\"this.activePresetName() ? 'secondary' : 'tertiary'\"\n            icon=\"tune\"\n            [stopPropagationActivation]=\"false\"\n          >\n            <span class=\"grid-control__label\">\n              {{ this.activePresetName() ?? ('grid.control.presets' | translate) }}\n            </span>\n          </ta-button>\n        </ng-template>\n\n        <ng-template #panelContent>\n          <div class=\"preset-menu\">\n            <div class=\"preset-menu__title\">{{ 'grid.control.presets' | translate }}</div>\n            @for (preset of this.grid().filters?.preset; track preset.name) {\n              <div\n                class=\"preset-menu__item c-pointer\"\n                [class.is-active]=\"this.isPresetActive(preset)\"\n                (click)=\"this.setPreset(preset)\"\n              >\n                <span class=\"preset-menu__item-label\">{{ preset.name }}</span>\n                @if (this.isPresetActive(preset)) {\n                  <ta-font-icon name=\"check\" type=\"sm\"></ta-font-icon>\n                }\n              </div>\n            }\n          </div>\n        </ng-template>\n      </ta-overlay-panel>\n    }\n\n    @if (this.show().sort && this.hasSortableCols()) {\n      <ta-overlay-panel #sortPanel [panelConfig]=\"{ matchTriggerWidth: false }\">\n        <ng-template #panelTrigger>\n          <!-- Le clic doit atteindre le déclencheur de l'overlay : pas de stopPropagation. -->\n          <ta-button\n            [type]=\"this.activeSort() ? 'secondary' : 'tertiary'\"\n            icon=\"swap_vert\"\n            [stopPropagationActivation]=\"false\"\n          >\n            <span class=\"grid-control__label\">\n              {{ this.activeSortLabel() ? (this.activeSortLabel() | translate) : ('grid.control.sort' | translate) }}\n            </span>\n          </ta-button>\n        </ng-template>\n\n        <ng-template #panelContent>\n          <div class=\"preset-menu\">\n            <div class=\"preset-menu__title\">{{ 'grid.control.sort' | translate }}</div>\n\n            <div class=\"preset-menu__item c-pointer\" [class.is-active]=\"!this.activeSort()\" (click)=\"this.chooseSort(null, sortPanel)\">\n              <span class=\"preset-menu__item-label\">{{ 'grid.control.sortNone' | translate }}</span>\n              @if (!this.activeSort()) {\n                <ta-font-icon name=\"check\" type=\"sm\"></ta-font-icon>\n              }\n            </div>\n\n            @for (col of this.sortableCols(); track col.key) {\n              <div\n                class=\"preset-menu__item c-pointer\"\n                [class.is-active]=\"this.activeSort() === col.key\"\n                (click)=\"this.chooseSort(col.key, sortPanel)\"\n              >\n                <span class=\"preset-menu__item-label\">{{ col.label | translate }}</span>\n                @if (this.activeSort() === col.key) {\n                  <ta-font-icon\n                    [name]=\"this.activeSortDir() === 'desc' ? 'arrow_downward' : 'arrow_upward'\"\n                    type=\"sm\"\n                  ></ta-font-icon>\n                }\n              </div>\n            }\n          </div>\n        </ng-template>\n      </ta-overlay-panel>\n\n      <!-- La flèche est un bouton à part : elle inverse le sens, sans rouvrir le menu. -->\n      @if (this.activeSort()) {\n        <ta-button\n          type=\"secondary\"\n          [icon]=\"this.activeSortDir() === 'desc' ? 'arrow_downward' : 'arrow_upward'\"\n          [options]=\"{ square: true }\"\n          (action)=\"this.toggleSortDir()\"\n        ></ta-button>\n      }\n    }\n\n    @if (this.show().group && this.hasGroupableCols()) {\n      <ta-overlay-panel [panelConfig]=\"{ matchTriggerWidth: false }\">\n        <ng-template #panelTrigger>\n          <!-- Le clic doit atteindre le déclencheur de l'overlay : pas de stopPropagation. -->\n          <ta-button\n            [type]=\"this.activeGroup() ? 'secondary' : 'tertiary'\"\n            icon=\"workspaces\"\n            [stopPropagationActivation]=\"false\"\n          >\n            <span class=\"grid-control__label\">\n              {{ this.activeGroupLabel() ? (this.activeGroupLabel() | translate) : ('grid.control.group' | translate) }}\n            </span>\n          </ta-button>\n        </ng-template>\n\n        <ng-template #panelContent>\n          <div class=\"preset-menu\">\n            <div class=\"preset-menu__title\">{{ 'grid.control.group' | translate }}</div>\n\n            <div\n              class=\"preset-menu__item c-pointer\"\n              [class.is-active]=\"!this.activeGroup()\"\n              (click)=\"this.setGroup(null)\"\n            >\n              <span class=\"preset-menu__item-label\">{{ 'grid.control.groupNone' | translate }}</span>\n              @if (!this.activeGroup()) {\n                <ta-font-icon name=\"check\" type=\"sm\"></ta-font-icon>\n              }\n            </div>\n\n            @for (col of this.groupableCols(); track col.key) {\n              <div\n                class=\"preset-menu__item c-pointer\"\n                [class.is-active]=\"this.activeGroup() === col.key\"\n                (click)=\"this.setGroup(col.key)\"\n              >\n                <span class=\"preset-menu__item-label\">{{ col.label | translate }}</span>\n                @if (this.activeGroup() === col.key) {\n                  <ta-font-icon name=\"check\" type=\"sm\"></ta-font-icon>\n                }\n              </div>\n            }\n          </div>\n        </ng-template>\n      </ta-overlay-panel>\n    }\n\n    @if (this.show().switchView) {\n      <div class=\"grid-control__switch\" role=\"group\">\n        <div class=\"grid-control__segment\" [class.is-active]=\"this.displayType() === 'grid'\">\n          <ta-button type=\"tertiary\" icon=\"view_list\" size=\"small\" (action)=\"this.switchView('grid')\">\n            <span class=\"grid-control__label\">{{ 'grid.control.table' | translate }}</span>\n          </ta-button>\n        </div>\n        <div class=\"grid-control__segment\" [class.is-active]=\"this.displayType() === 'card'\">\n          <ta-button type=\"tertiary\" icon=\"grid_view\" size=\"small\" (action)=\"this.switchView('card')\">\n            <span class=\"grid-control__label\">{{ 'grid.control.card' | translate }}</span>\n          </ta-button>\n        </div>\n      </div>\n    }\n  </div>\n}\n\n@if (this.isFiltersOpen()) {\n  <ta-grid-filters-panel [gridId]=\"this.gridId()\" (closeEvent)=\"this.isFiltersOpen.set(false)\"></ta-grid-filters-panel>\n}\n",
			styles: [".grid-control{flex-wrap:nowrap;display:flex;align-items:center;gap:var(--ta-space-sm)}.grid-control__label{font-size:var(--ta-font-body-sm-default-size);font-weight:var(--ta-font-body-sm-default-weight);font-weight:var(--ta-font-weight-medium)}.grid-control__count{flex-wrap:nowrap;align-items:center;display:flex;justify-content:center;margin:auto;font-size:var(--ta-font-body-xs-default-size);font-weight:var(--ta-font-body-xs-default-weight);min-width:var(--ta-space-md);height:var(--ta-space-md);padding:0 var(--ta-space-xs);border-radius:var(--ta-radius-full);background:var(--ta-surface-brand-primary);color:var(--ta-text-invert-primary);font-weight:var(--ta-font-weight-bold);line-height:1}.grid-control__switch{flex-wrap:nowrap;display:flex;align-items:center;gap:var(--ta-space-xs);padding:var(--ta-space-xs);border-radius:var(--ta-radius-full);background:var(--ta-surface-secondary)}.grid-control__segment{border-radius:var(--ta-radius-full)}.grid-control__segment.is-active{background:var(--ta-surface-primary);box-shadow:var(--ta-shadow-black-sm)}.grid-control--compact .grid-control__label{display:none}@media screen and (max-width:767px){.grid-control__label{display:none}}.preset-menu{display:flex;flex-direction:column;min-width:220px;padding:var(--ta-space-xs)}.preset-menu__title{font-size:var(--ta-font-body-xs-default-size);font-weight:var(--ta-font-body-xs-default-weight);padding:var(--ta-space-xs) var(--ta-space-sm);color:var(--ta-text-secondary);text-transform:uppercase;letter-spacing:.06em;font-weight:var(--ta-font-weight-bold)}.preset-menu__item{flex-wrap:nowrap;align-items:center;display:flex;flex-direction:row;justify-content:space-between;font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-default-weight);gap:var(--ta-space-md);padding:var(--ta-space-sm) var(--ta-space-sm);border-radius:var(--ta-radius-minimal);color:var(--ta-text-primary)}.preset-menu__item:hover{background:var(--ta-surface-hover-primary)}.preset-menu__item.is-active{color:var(--ta-text-brand-primary);font-weight:var(--ta-font-weight-bold)}.preset-menu__item.is-active ta-font-icon{color:var(--ta-icon-brand-primary)}.preset-menu__item-label{display:flex;flex:1 1 100%}\n"]
		}]
	}],
	propDecorators: {
		show: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "show",
				required: false
			}]
		}],
		compact: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "compact",
				required: false
			}]
		}]
	}
});
var TaGridSearchComponent = class TaGridSearchComponent extends TaAbstractGridComponent {
	constructor() {
		super(...arguments);
		this.placeholder = input("grid.search.placeholder", ...ngDevMode ? [{ debugName: "placeholder" }] : /* istanbul ignore next */ []);
		this.searchInput = new InputTextBox();
	}
	valueChanged(value) {
		const trimmed = (value ?? "").trim();
		const filters = trimmed ? [{
			field: gridSearchFieldsName,
			type: "like",
			value: trimmed
		}] : [];
		this.grid().filters?.apply(filters);
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaGridSearchComponent,
			deps: null,
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.1.0",
			version: "22.2.6",
			type: TaGridSearchComponent,
			isStandalone: true,
			selector: "ta-grid-search",
			inputs: { placeholder: {
				classPropertyName: "placeholder",
				publicName: "placeholder",
				isSignal: true,
				isRequired: false,
				transformFunction: null
			} },
			usesInheritance: true,
			ngImport: i0,
			template: "<ta-search-field\n  [input]=\"this.searchInput\"\n  [isOpen]=\"true\"\n  [placeholder]=\"this.placeholder()\"\n  (valueCompleted)=\"this.valueChanged($event)\"\n></ta-search-field>\n",
			styles: [":host{display:block;width:100%}\n"],
			dependencies: [{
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
			}]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: TaGridSearchComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-grid-search",
			imports: [SearchFieldComponent],
			template: "<ta-search-field\n  [input]=\"this.searchInput\"\n  [isOpen]=\"true\"\n  [placeholder]=\"this.placeholder()\"\n  (valueCompleted)=\"this.valueChanged($event)\"\n></ta-search-field>\n",
			styles: [":host{display:block;width:100%}\n"]
		}]
	}],
	propDecorators: { placeholder: [{
		type: i0.Input,
		args: [{
			isSignal: true,
			alias: "placeholder",
			required: false
		}]
	}] }
});
var TaGridCountComponent = class TaGridCountComponent extends TaAbstractGridComponent {
	constructor() {
		super(...arguments);
		this.label = input("grid.tag.results", ...ngDevMode ? [{ debugName: "label" }] : /* istanbul ignore next */ []);
	}
	total() {
		return this.grid()?.totalItems() ?? 0;
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaGridCountComponent,
			deps: null,
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.0.0",
			version: "22.2.6",
			type: TaGridCountComponent,
			isStandalone: true,
			selector: "ta-grid-count",
			inputs: { label: {
				classPropertyName: "label",
				publicName: "label",
				isSignal: true,
				isRequired: false,
				transformFunction: null
			} },
			usesInheritance: true,
			ngImport: i0,
			template: "@if (this.isReady$ | async) {\n  <span class=\"grid-count\">\n    {{ this.label() | pluralTranslate: this.total() | translate: { nb: this.total() } }}\n  </span>\n}\n",
			styles: [".grid-count{font-family:var(--ta-font-display-family);font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-default-weight);font-weight:var(--ta-font-weight-bold);color:var(--ta-text-primary)}\n"],
			dependencies: [
				{
					kind: "pipe",
					type: AsyncPipe,
					name: "async"
				},
				{
					kind: "pipe",
					type: PluralTranslatePipe,
					name: "pluralTranslate"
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
	type: TaGridCountComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-grid-count",
			imports: [
				AsyncPipe,
				PluralTranslatePipe,
				TranslatePipe
			],
			template: "@if (this.isReady$ | async) {\n  <span class=\"grid-count\">\n    {{ this.label() | pluralTranslate: this.total() | translate: { nb: this.total() } }}\n  </span>\n}\n",
			styles: [".grid-count{font-family:var(--ta-font-display-family);font-size:var(--ta-font-body-md-default-size);font-weight:var(--ta-font-body-md-default-weight);font-weight:var(--ta-font-weight-bold);color:var(--ta-text-primary)}\n"]
		}]
	}],
	propDecorators: { label: [{
		type: i0.Input,
		args: [{
			isSignal: true,
			alias: "label",
			required: false
		}]
	}] }
});
var TaGridContainerComponent = class TaGridContainerComponent extends TaAbstractGridComponent {
	constructor() {
		super(...arguments);
		this.initialData = input(...ngDevMode ? [void 0, { debugName: "initialData" }] : /* istanbul ignore next */ []);
		this.model = input("", ...ngDevMode ? [{ debugName: "model" }] : /* istanbul ignore next */ []);
		this.colsMetaData = input([], ...ngDevMode ? [{ debugName: "colsMetaData" }] : /* istanbul ignore next */ []);
		this.preset = input(...ngDevMode ? [void 0, { debugName: "preset" }] : /* istanbul ignore next */ []);
		this.initialFilter = input([], ...ngDevMode ? [{ debugName: "initialFilter" }] : /* istanbul ignore next */ []);
		this.dataService = input(...ngDevMode ? [void 0, { debugName: "dataService" }] : /* istanbul ignore next */ []);
		this.pagination = input("page", ...ngDevMode ? [{ debugName: "pagination" }] : /* istanbul ignore next */ []);
		this.pageSize = input(...ngDevMode ? [void 0, { debugName: "pageSize" }] : /* istanbul ignore next */ []);
		this._session = inject(TaGridSessionService);
		this._service = inject(TaGridViewService);
		this._injector = inject(Injector);
	}
	ngOnInit() {
		super.ngOnInit();
		const saved = this._session.getFilter(this.gridId());
		this._grid.init({
			colsMetaData: this.colsMetaData(),
			initialFilter: saved ?? this.initialFilter(),
			data: this.initialData(),
			preset: this.preset(),
			pagination: this.pagination(),
			pageSize: this.pageSize(),
			services: this.dataService() ?? (this.model() ? { getData$: (params) => this._service.getData$(this.model(), params) } : void 0)
		});
		const table = this._grid.table;
		if (table) this._registerSubscription(toObservable(table.filters, { injector: this._injector }).pipe(skip(1)).subscribe((filters) => this._session.setFilter(this.gridId(), filters)));
	}
	ngOnDestroy() {
		super.ngOnDestroy();
		this._grid.destroy();
	}
	static {
		this.ɵfac = i0.ɵɵngDeclareFactory({
			minVersion: "12.0.0",
			version: "22.2.6",
			ngImport: i0,
			type: TaGridContainerComponent,
			deps: null,
			target: i0.ɵɵFactoryTarget.Component
		});
	}
	static {
		this.ɵcmp = i0.ɵɵngDeclareComponent({
			minVersion: "17.1.0",
			version: "22.2.6",
			type: TaGridContainerComponent,
			isStandalone: true,
			selector: "ta-grid-container",
			inputs: {
				initialData: {
					classPropertyName: "initialData",
					publicName: "initialData",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				model: {
					classPropertyName: "model",
					publicName: "model",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				colsMetaData: {
					classPropertyName: "colsMetaData",
					publicName: "colsMetaData",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				preset: {
					classPropertyName: "preset",
					publicName: "preset",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				initialFilter: {
					classPropertyName: "initialFilter",
					publicName: "initialFilter",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				dataService: {
					classPropertyName: "dataService",
					publicName: "dataService",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				pagination: {
					classPropertyName: "pagination",
					publicName: "pagination",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				},
				pageSize: {
					classPropertyName: "pageSize",
					publicName: "pageSize",
					isSignal: true,
					isRequired: false,
					transformFunction: null
				}
			},
			usesInheritance: true,
			ngImport: i0,
			template: "<ng-content></ng-content>\n",
			styles: [""]
		});
	}
};
i0.ɵɵngDeclareClassMetadata({
	minVersion: "12.0.0",
	version: "22.2.6",
	ngImport: i0,
	type: TaGridContainerComponent,
	decorators: [{
		type: Component,
		args: [{
			selector: "ta-grid-container",
			imports: [],
			template: "<ng-content></ng-content>\n"
		}]
	}],
	propDecorators: {
		initialData: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "initialData",
				required: false
			}]
		}],
		model: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "model",
				required: false
			}]
		}],
		colsMetaData: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "colsMetaData",
				required: false
			}]
		}],
		preset: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "preset",
				required: false
			}]
		}],
		initialFilter: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "initialFilter",
				required: false
			}]
		}],
		dataService: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "dataService",
				required: false
			}]
		}],
		pagination: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "pagination",
				required: false
			}]
		}],
		pageSize: [{
			type: i0.Input,
			args: [{
				isSignal: true,
				alias: "pageSize",
				required: false
			}]
		}]
	}
});
export { ParameterType, TaGridComponent, TaGridContainerComponent, TaGridControlComponent, TaGridCountComponent, TaGridData, TaGridFiltersPanelComponent as TaGridFiltersPanel, TaGridFiltersPanelComponent, TaGridFormComponent, TaGridHighlightFiltersComponent, TaGridInstanceService, TaGridSearchComponent, TaGridSessionService, TaGridTagsComponent, TaTableState };

//# sourceMappingURL=ta-features.mjs.map