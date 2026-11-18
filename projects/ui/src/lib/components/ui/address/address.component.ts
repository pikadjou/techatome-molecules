import { Component, LOCALE_ID, computed, inject, input } from '@angular/core';

import { getCountryName, resolveCountryCode } from '@ta/utils';

export interface Address {
  id: string;
  street: string;
  number: string;
  city: string;
  zipCode: string;
  country?: string;
  floor: string;
}

@Component({
  selector: 'ta-address',
  templateUrl: './address.component.html',
  styleUrl: './address.component.scss',
  standalone: true,
})
export class AddressComponent {
  address = input.required<Address>();

  private readonly _locale = inject(LOCALE_ID);

  // Code ISO ("BE") ou ancien nom complet ("Belgium") : dans les deux cas, le pays s'affiche dans la langue de l'application.
  countryName = computed(() => {
    const country = this.address().country;
    return getCountryName(resolveCountryCode(country) ?? country, this._locale);
  });
}
