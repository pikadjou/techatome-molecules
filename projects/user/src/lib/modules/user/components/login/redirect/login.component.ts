import { Component, inject } from '@angular/core';

import { TA_AUTH_TOKEN } from '../../../services/auth.service';

@Component({
  selector: 'ta-login-redirect',
  template: '',
  standalone: true,
})
export class LoginRedirectComponent {
  private _authService = inject(TA_AUTH_TOKEN);

  constructor() {
    this._authService.login();
  }
}
