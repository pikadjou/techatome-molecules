import { InjectionToken, Injectable, inject } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';

import { TranslateService } from '@ngx-translate/core';
import { Observable, debounceTime, map, mergeMap } from 'rxjs';
import { LocalStorage } from 'storage-manager-js';

import { TaTranslationRegistryService } from './translation-registry.service';

export const TRANSLATION_CONFIG = new InjectionToken<ITranslationConfig>('config_translation');
export interface ITranslationConfig {
  default: string;
  supportedLanguages: string[];
}

@Injectable({
  providedIn: 'root',
})
export class TaTranslationService {
  public translateService = inject(TranslateService);
  private _registry = inject(TaTranslationRegistryService);

  /** Langue active, à chaque changement (les applications n'importent pas ngx-translate). */
  public readonly onLangChange$: Observable<string> = this.translateService.onLangChange.pipe(
    map(({ lang }) => lang)
  );

  /** Fichiers de traduction (re)chargés sans changement de langue : `reloadLang()`. */
  public readonly onTranslationChange$: Observable<string> = this.translateService.onTranslationChange.pipe(
    map(({ lang }) => lang)
  );

  private readonly _config: ITranslationConfig = inject(TRANSLATION_CONFIG, { optional: true }) ?? {
    default: 'fr',
    supportedLanguages: ['fr'],
  };

  constructor() {
    // this language will be used as a fallback when a translation isn't found in the current language
    this.translateService.setDefaultLang(this._config.default);

    // the lang to use, if the lang isn't available, it will use the current loader to get them
    let lang: string = LocalStorage.get('lang') ?? this.translateService.getBrowserLang() ?? this._config.default;

    if (!lang || !this._config.supportedLanguages.find(langId => langId === lang)) {
      lang = this._config.default;
    }
    const startupLang = lang;
    this.translateService.use(lang);
    this._registry.newRegistrationSubscription$
      .pipe(
        debounceTime(100),
        mergeMap(() => this.translateService.reloadLang(this.translateService.currentLang)),
        takeUntilDestroyed()
      )
      .subscribe({
        next: translations =>
          this.translateService.onTranslationChange.emit({
            lang: this.translateService.currentLang,
            translations,
          }),
      });

    this.translateService.onLangChange.pipe(takeUntilDestroyed()).subscribe(({ lang }) => {
      if (!LocalStorage.has('lang')) {
        LocalStorage.set('lang', lang);
        // Une langue demandée avant la fin du premier chargement arrive ici en premier : la page a
        // pourtant démarré (LOCALE_ID, formats de date) dans la langue de départ.
        if (lang !== startupLang) {
          location.reload();
        }
        return;
      }

      if (lang === LocalStorage.get('lang')) {
        return;
      }

      LocalStorage.set('lang', lang);
      location.reload();
    });
  }

  public init() {}

  public getLanguage(): string {
    return this.translateService.currentLang;
  }

  public get(key: string | string[], interpolateParams?: Object) {
    return this.translateService.get(key, interpolateParams);
  }

  /** Traduction immédiate ; rend la clé tant que les fichiers ne sont pas chargés. */
  public instant(key: string | string[], interpolateParams?: Object): string {
    return this.translateService.instant(key, interpolateParams);
  }

  /** Traduction qui suit les changements de langue. */
  public stream(key: string | string[], interpolateParams?: Object): Observable<string> {
    return this.translateService.stream(key, interpolateParams);
  }

  public use(lang: string) {
    return this.translateService.use(lang);
  }
}
