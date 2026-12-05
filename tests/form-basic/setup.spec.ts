import { TestBed } from '@angular/core/testing';

import { LAZY_SERVICE_TOKEN } from '@ta/notification';

/** Le formulaire annonce ses erreurs par notification : un service muet suffit aux specs. */
beforeEach(() => {
  TestBed.configureTestingModule({
    providers: [
      { provide: LAZY_SERVICE_TOKEN, useValue: jasmine.createSpyObj('TaNotificationService', ['addNotification']) },
    ],
  });
});
