import { Component, input, viewChild, signal } from '@angular/core';

import { InputDropdown } from '@ta/form-model';
import { FontIconComponent } from '@ta/icons';
import { TranslatePipe } from '@ta/translation';
import { LabelComponent, TaOverlayPanelComponent } from '@ta/ui';

import { TaTranslationInput } from '../../../translation.service';
import { TaAbstractInputComponent } from '../../abstract.component';
import { InputLayoutComponent } from '../../input-layout/input-layout.component';

@Component({
  selector: 'ta-input-dropdown',
  templateUrl: './dropdown.component.html',
  styleUrl: './dropdown.component.scss',
  imports: [FontIconComponent, TaOverlayPanelComponent, LabelComponent, TranslatePipe, InputLayoutComponent],
})
export class DropdownComponent extends TaAbstractInputComponent<InputDropdown<any>, any> {
  space = input<boolean>(true);

  overlayPanelRef = viewChild.required(TaOverlayPanelComponent);

  public readonly optionsList = signal<{ id: string; name: string; disabled?: boolean }[]>([]);
  public readonly filteredOptions = signal<{ id: string; name: string; disabled?: boolean }[]>([]);

  constructor() {
    super();
    TaTranslationInput.getInstance();
  }
  override ngOnInit() {
    super.ngOnInit();
    this._registerSubscription(
      this.input().options$.subscribe(options => {
        this.optionsList.set(options);
        this.filteredOptions.set(this._cap(this.optionsList()));
      })
    );
  }

  private _cap(options: { id: string; name: string; disabled?: boolean }[]) {
    return this.input().maxResults ? options.slice(0, this.input().maxResults) : options;
  }

  public getOptionName(id: any): string {
    const found = this.optionsList().find(opt => opt.id === id);
    return found ? found.name : '';
  }

  public onMenuSelect(selectedId: any) {
    if (this.input().multiple) {
      let currentValue = this.input().value || [];
      if (currentValue.includes(selectedId)) {
        currentValue = currentValue.filter((v: any) => v !== selectedId);
      } else {
        currentValue = [...currentValue, selectedId];
      }
      this.input().value = currentValue;
    } else {
      this.input().value = selectedId;
      this.overlayPanelRef().close();
    }
  }

  public onOverlayClosed(): void {
    this.filteredOptions.set(this._cap(this.optionsList()));
  }

  public isSelected(id: any): boolean {
    const currentValue = this.input().value;
    return this.input().multiple ? Array.isArray(currentValue) && currentValue.includes(id) : currentValue === id;
  }

  public selectOption(id: any, event: MouseEvent): void {
    this.onMenuSelect(id);
  }

  public onSearchChange(event: Event): void {
    if (!this.input().withSearch) return;
    const target = event.target as HTMLInputElement;
    const searchTerm = target.value.trim();
    const filtered =
      searchTerm.length >= 0
        ? this.optionsList().filter(opt => opt.name.toLowerCase().includes(searchTerm.toLowerCase()))
        : this.optionsList();
    this.filteredOptions.set(this._cap(filtered));
  }
}
