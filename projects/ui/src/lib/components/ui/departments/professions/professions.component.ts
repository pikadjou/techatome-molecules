import { Component, input, computed } from '@angular/core';

import { TaSizes } from '@ta/styles';

import { BadgeComponent } from '../../badge/badge.component';

@Component({
  selector: 'ta-department-professions',
  templateUrl: './professions.component.html',
  styleUrl: './professions.component.scss',
  imports: [BadgeComponent],
})
export class DepartmentProfessionsComponent {
  /**
   * List of professions to display
   */
  professions = input.required<string[]>();

  /**
   * font-size
   */
  fontSize = input<TaSizes>('xs');

  maxVisible = input<number | undefined>(undefined);

  readonly visibleProfessions = computed(() => {
    if (this.maxVisible()) {
      return this.professions().slice(0, this.maxVisible());
    }
    return this.professions();
  });

  constructor() {}
}
