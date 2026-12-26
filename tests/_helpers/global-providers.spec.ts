import { provideHttpClient, withXhr } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';

import { provideTranslateService } from '@ngx-translate/core';
import { Apollo } from 'apollo-angular';

/** Fournisseurs dont dépend presque tout composant de la lib (traduction, GraphQL, routeur). */
beforeEach(() => {
  TestBed.configureTestingModule({
    providers: [
      provideHttpClient(withXhr()),
      provideHttpClientTesting(),
      provideRouter([]),
      provideTranslateService(),
      { provide: Apollo, useValue: {} },
    ],
  });
});
