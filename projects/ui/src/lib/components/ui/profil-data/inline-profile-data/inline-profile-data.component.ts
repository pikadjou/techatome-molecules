import { Component, input } from '@angular/core';

import { TaSizes } from '@ta/styles';

import { UserLogoData } from '../../user-logo/user-logo.component';
import { UserLogoComponent } from '../../user-logo/user-logo.component';
import { IProfileData } from '../IProfileData';

@Component({
  selector: 'ta-inline-profile-data',
  templateUrl: './inline-profile-data.component.html',
  styleUrl: './inline-profile-data.component.scss',
  imports: [UserLogoComponent],
})
export class InlineProfileDataComponent {
  profile = input.required<IProfileData>();

  userLogo = input<
    | {
        user: UserLogoData;
        size?: TaSizes;
      }
    | null
    | undefined
  >(undefined);
}
