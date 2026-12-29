import { HttpClient, HttpHeaders, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';

import { ENotificationCode } from '@lib/notification/enum';
import {
  errorReferenceOfBody,
  taErrorReferenceInterceptor,
} from '@lib/notification/services/error-reference.interceptor';
import { NotificationItem, TaNotificationService } from '@lib/notification/services/notification.service';

describe('taErrorReferenceInterceptor', () => {
  let http: HttpClient;
  let backend: HttpTestingController;
  let notifications: TaNotificationService;
  let shown: NotificationItem[];

  const traced = { errors: [{ extensions: { traceId: '4bf92f3577b34da6a3ce929d0e0e4736' }, message: 'boom' }] };

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(withInterceptors([taErrorReferenceInterceptor])), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpClient);
    backend = TestBed.inject(HttpTestingController);
    notifications = TestBed.inject(TaNotificationService);
    shown = [];
    notifications.newNotification$.subscribe(item => shown.push(item));
  });

  afterEach(() => backend.verify());

  const post = () => http.post('/graphql', {}).subscribe({ error: () => undefined });

  it('retient le code d’une erreur GraphQL rendue en 200 et l’attache à la notification d’erreur', () => {
    post();
    backend.expectOne('/graphql').flush(traced);
    notifications.addNotification('raté', ENotificationCode.error);
    expect(shown[0].reference).toBe('4bf92f3577b34da6a3ce929d0e0e4736');
  });

  it('retient le code du corps d’une réponse en échec', () => {
    post();
    backend.expectOne('/graphql').flush(traced, { status: 500, statusText: 'Server Error' });
    notifications.addNotification('raté', ENotificationCode.error);
    expect(shown[0].reference).toBe('4bf92f3577b34da6a3ce929d0e0e4736');
  });

  it('se rabat sur l’en-tête X-Trace-Id d’une réponse en échec', () => {
    post();
    backend
      .expectOne('/graphql')
      .flush('KO', { headers: new HttpHeaders({ 'X-Trace-Id': 'abc123' }), status: 500, statusText: 'Server Error' });
    notifications.addNotification('raté', ENotificationCode.error);
    expect(shown[0].reference).toBe('abc123');
  });

  it('ignore l’en-tête d’une réponse réussie', () => {
    post();
    backend.expectOne('/graphql').flush({ data: {} }, { headers: new HttpHeaders({ 'X-Trace-Id': 'abc123' }) });
    notifications.addNotification('raté', ENotificationCode.error);
    expect(shown[0].reference).toBeUndefined();
  });

  it('n’attache rien à un refus métier sans traceId', () => {
    post();
    backend.expectOne('/graphql').flush({ errors: [{ extensions: { code: 'EMAIL_NOT_VERIFIED' } }] });
    notifications.addNotification('raté', ENotificationCode.error);
    expect(shown[0].reference).toBeUndefined();
  });

  it('lit la première erreur qui porte un traceId', () => {
    expect(errorReferenceOfBody({ errors: [{ extensions: { code: 'X' } }, { extensions: { traceId: 't2' } }] })).toBe(
      't2'
    );
    expect(errorReferenceOfBody(null)).toBeNull();
    expect(errorReferenceOfBody({ errors: 'pas une liste' })).toBeNull();
  });
});

describe('TaNotificationService — code d’erreur', () => {
  let notifications: TaNotificationService;
  let shown: NotificationItem[];

  beforeEach(() => {
    TestBed.configureTestingModule({});
    notifications = TestBed.inject(TaNotificationService);
    shown = [];
    notifications.newNotification$.subscribe(item => shown.push(item));
    jasmine.clock().install();
    jasmine.clock().mockDate(new Date(2026, 0, 1));
  });

  afterEach(() => jasmine.clock().uninstall());

  it('n’attache le code qu’à une notification d’erreur, et une seule fois', () => {
    notifications.setErrorReference('t1');
    notifications.addNotification('ok', ENotificationCode.success);
    notifications.addNotification('raté', ENotificationCode.error);
    notifications.addNotification('raté encore', ENotificationCode.error);
    expect(shown.map(item => item.reference)).toEqual([undefined, 't1', undefined]);
  });

  it('oublie un code trop ancien pour concerner la notification', () => {
    notifications.setErrorReference('t1');
    jasmine.clock().tick(10_001);
    notifications.addNotification('raté', ENotificationCode.error);
    expect(shown[0].reference).toBeUndefined();
  });
});
