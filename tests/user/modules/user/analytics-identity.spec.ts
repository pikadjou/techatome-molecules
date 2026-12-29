import { TestBed } from '@angular/core/testing';

import { BehaviorSubject } from 'rxjs';

import {
  TA_ANALYTICS_CONSENT_KEY,
  TA_ANALYTICS_INTERNAL_KEY,
  TA_ANALYTICS_LOADER,
  TA_BEFORE_LOGOUT,
  TaAnalyticsService,
  analyticsEmailHash,
  provideAnalytics,
} from '@ta/utils';

import { provideAnalyticsIdentity } from '@lib/user/modules/user/analytics-identity';
import { UserProfile } from '@lib/user/modules/user/services/dto/user-profile';
import { TA_USER_SERVICE } from '@lib/user/modules/user/services/user.service';

interface AppProfile extends UserProfile {
  role?: string;
}

const user = (overrides: Partial<AppProfile> = {}): AppProfile => ({
  dateOfBirth: '',
  email: 'jean@exemple.test',
  firstname: 'Jean',
  id: '42',
  lastname: 'Dupont',
  picture: '',
  ...overrides,
});

describe('provideAnalyticsIdentity', () => {
  let profile$: BehaviorSubject<AppProfile | null>;

  const setup = (
    key = 'phc_test',
    internalAccountHashes: string[] = [],
    identity: Parameters<typeof provideAnalyticsIdentity<AppProfile>>[0] = {}
  ) => {
    TestBed.configureTestingModule({
      providers: [
        provideAnalytics({ app: 'test', internalAccountHashes, key }),
        { provide: TA_ANALYTICS_LOADER, useValue: () => new Promise(() => {}) },
        { provide: TA_USER_SERVICE, useValue: { userProfile: { get$: () => profile$ } } },
        provideAnalyticsIdentity<AppProfile>({
          properties: profile => ({ role: profile.role ?? null }),
          ...identity,
        }),
      ],
    });
    const analytics = TestBed.inject(TaAnalyticsService);
    spyOn(analytics, 'identify');
    spyOn(analytics, 'reset');
    return analytics;
  };
  /** Laisse l'empreinte de l'adresse (asynchrone) aboutir. */
  const settled = () => new Promise(resolve => setTimeout(resolve, 20));

  beforeEach(() => {
    localStorage.removeItem(TA_ANALYTICS_CONSENT_KEY);
    localStorage.removeItem(TA_ANALYTICS_INTERNAL_KEY);
    profile$ = new BehaviorSubject<AppProfile | null>(null);
  });

  afterEach(() => {
    localStorage.removeItem(TA_ANALYTICS_CONSENT_KEY);
    localStorage.removeItem(TA_ANALYTICS_INTERNAL_KEY);
  });

  it('identifie le compte connecté, avec les propriétés de l’application', async () => {
    const analytics = setup();
    await settled();
    expect(analytics.identify).not.toHaveBeenCalled();

    profile$.next(user({ role: 'owner' }));
    await settled();
    expect(analytics.identify).toHaveBeenCalledOnceWith('user:42', {
      email: 'jean@exemple.test',
      name: 'Jean Dupont',
      role: 'owner',
    });
  });

  it('reprend l’identifiant de l’application et tait le nom et l’e-mail quand elle le demande', async () => {
    const analytics = setup('phc_test', [], { contact: false, distinctId: profile => `api-${profile.id}` });
    profile$.next(user({ role: 'owner' }));
    await settled();
    expect(analytics.identify).toHaveBeenCalledOnceWith('api-42', { role: 'owner' });
  });

  it('n’identifie pas deux fois le même compte quand le profil est relu', async () => {
    const analytics = setup();
    profile$.next(user());
    profile$.next(user({ firstname: 'Jean-Luc' }));
    await settled();
    expect(analytics.identify).toHaveBeenCalledTimes(1);
  });

  it('n’envoie jamais l’identité d’un compte de l’équipe et exclut l’appareil', async () => {
    const analytics = setup('phc_test', [await analyticsEmailHash('jean@exemple.test')]);
    profile$.next(user());
    await settled();
    expect(analytics.identify).not.toHaveBeenCalled();
    expect(analytics.internalDevice()).toBeTrue();
  });

  it('reste inerte sans clé de projet', async () => {
    const analytics = setup('');
    profile$.next(user());
    await settled();
    expect(analytics.identify).not.toHaveBeenCalled();
  });

  it('oublie l’identité avant la déconnexion', () => {
    const analytics = setup();
    const hooks = TestBed.inject(TA_BEFORE_LOGOUT);
    expect(hooks.length).toBe(1);
    hooks.forEach(hook => void hook());
    expect(analytics.reset).toHaveBeenCalledTimes(1);
  });
});
