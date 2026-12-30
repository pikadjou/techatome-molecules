# Mesure d'usage (PostHog) — `provideAnalytics`, `TaAnalyticsService`

**Importer** :

```typescript
import { TaAnalyticsService, provideAnalytics, taAnalyticsRedactionInterceptor } from '@ta/utils';
import { AnalyticsConsentBannerComponent, AnalyticsConsentSettingComponent } from '@ta/ui';
import { provideAnalyticsIdentity } from '@ta/user';
```

**Quand l'utiliser** : mesurer l'usage d'une application, enregistrer les sessions (masquées) et remonter les erreurs du navigateur dans PostHog (région UE), **seulement après consentement**.

## Règles tenues par la librairie

- Sans clé (`key` vide ou `provideAnalytics` absent) : tout est inerte, ni bandeau ni réglage.
- Sans consentement : `posthog-js` n'est même pas téléchargé (import dynamique), rien n'est déposé sur l'appareil.
- Appareil de l'équipe (compte dont l'empreinte SHA-256 de l'e-mail est dans `internalAccountHashes`, ou `?ph_optout=1` dans l'adresse, `=0` pour annuler) : rien n'est chargé ni envoyé, pas de bandeau. Retenu par origine (`ta-analytics-internal`).
- Enregistrements : saisies masquées, images / vidéos / cadres bloqués, e-mails, téléphones, IBAN, communications structurées et montants masqués par leur forme, noms de famille appris dans les réponses de l'API puis masqués. Tout le texte d'un élément `[data-ph-mask]` est masqué, sauf `nav, label, th, legend, [data-ph-unmask]`.
- Adresses envoyées sans paramètres ni ancre, jetons remplacés par `:token`.
- Erreurs : `provideAnalytics` pose `TaAnalyticsErrorHandler` (console conservée, dédoublonnage 10 s, 20 erreurs distinctes par minute).

## Branchement

```typescript
// app.config.ts
provideHttpClient(withInterceptorsFromDi(), withInterceptors([taAnalyticsRedactionInterceptor])),
provideUser({ service: UserService }),
provideAnalytics({
  key: environment.POSTHOG.key, // vide = désactivé
  host: environment.POSTHOG.host, // défaut : https://eu.i.posthog.com
  app: 'mon-app',
  appVersion: environment.version,
  consentVersion: 1, // à monter quand ce qui est collecté change : le bandeau redemande l'accord
  // consentGrantedByDefault: environment.development, // test seulement : accord acquis, sans bandeau
  internalAccountHashes: ['<sha256 de l’e-mail en minuscules>'],
  // apiUrls: [environment.GRAPHQL_SERVER_CONFIG.url],
}),
provideAnalyticsIdentity<UserProfile>({
  properties: user => ({ language: user.preferredLanguage ?? null }),
}),
```

```html
<!-- composant racine -->
<ta-analytics-consent-banner [privacyUrl]="this.privacyUrl"></ta-analytics-consent-banner>

<!-- page de réglages : ne rend rien si la mesure n'est pas disponible -->
<ta-analytics-consent-setting [privacyUrl]="this.privacyUrl"></ta-analytics-consent-setting>

<!-- écran sensible (finances, revenus, dossier) : tout le texte est masqué -->
<app-billing-history data-ph-mask></app-billing-history>
```

## API

```typescript
interface ITaAnalyticsConfig {
  key: string;
  host?: string;
  app: string;
  appVersion?: string;
  apiUrls?: string[];
  consentVersion?: number;
  consentGrantedByDefault?: boolean; // défaut false ; un refus posé dans les réglages reste respecté
  internalAccountHashes?: readonly string[];
  blockSelector?: string; // défaut : 'img, picture, video, object, embed, iframe, canvas'
}

class TaAnalyticsService {
  consent: Signal<'granted' | 'denied' | null>;
  internalDevice: Signal<boolean>;
  available: Signal<boolean>; // clé configurée et appareil non exclu
  consentPending: Signal<boolean>; // le bandeau attend une réponse
  collecting: Signal<boolean>; // les événements partent

  setConsent(choice: 'granted' | 'denied'): void;
  setInternalDevice(value: boolean): void;
  excludeInternalAccount(email): Promise<boolean>;
  identify(id: string, props?): void; // mémorisé tant que PostHog n'est pas chargé
  setContext(props): void; // joint à tous les événements suivants
  capture(event: string, props?): void; // événement métier
  reset(): void; // déconnexion
  suspend(value: boolean): void; // impersonation : rien n'est enregistré
  captureException(error, props?): void;
  replayUrl(): string | undefined; // lien de l'enregistrement en cours (support)
}
```

- `ta-analytics-consent-banner` : inputs `privacyUrl` (lien « En savoir plus ») et `message` (clé de traduction, défaut `ui.analytics.message`, à remplacer si l'application collecte autre chose que le socle).
- `provideAnalyticsIdentity` (à déclarer après `provideUser`) : identifie `user:<id>` avec nom et e-mail, exclut les comptes de l'équipe, oublie l'identité avant la déconnexion (`TA_BEFORE_LOGOUT`).
- `TA_ANALYTICS_LOADER` : jeton à remplacer dans les tests pour ne pas télécharger PostHog.

## Pièges

- **`apiUrls`** ajoute des en-têtes de session (`X-POSTHOG-SESSION-ID`…) aux requêtes vers ces hôtes : l'API doit les autoriser dans son CORS (`Access-Control-Allow-Headers`), sinon **toutes** ses requêtes échouent au preflight une fois le consentement donné. Ne le renseigner qu'après avoir vérifié le backend.
- Une application qui déclare son propre `ErrorHandler` le fait **après** `provideAnalytics` et appelle `TaAnalyticsService.captureException`.
- Tout nouvel écran sensible porte `data-ph-mask` ; toute nouvelle donnée envoyée doit figurer dans la politique de confidentialité, et `consentVersion` monte.
- La clé de projet est publique par nature (elle part dans le bundle) ; l'adresse e-mail des comptes internes ne doit jamais y figurer en clair, seulement son empreinte :
  `node -e "console.log(require('crypto').createHash('sha256').update('adresse').digest('hex'))"`.
