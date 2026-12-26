/**
 * Generated bundle index. Do not edit.
 */
import * as i0 from "@angular/core";
import { InjectionToken, Provider, Type } from "@angular/core";
import { Routes } from "@angular/router";
/**
 * Décrit un cas de test harness : un composant standalone wrapper rendant un
 * composant @ta/* dans une configuration canonique, adressable via une route.
 */
export interface HarnessCase {
  /** Identifiant unique utilisé dans l'URL (/e2e-harness/:caseId), ex: "ui-button" */
  id: string;
  /** Libellé lisible optionnel */
  label?: string;
  /**
   * Composant standalone monté directement. Exclusif avec `load`.
   * Les applications existantes ne renseignent que ce champ.
   */
  component?: Type<unknown>;
  /**
   * Chargement paresseux du composant. Exclusif avec `component`. Permet à un
   * catalogue de plusieurs centaines d'entrées de ne rien importer au démarrage.
   */
  load?: () => Promise<Type<unknown>>;
}
/** Token DI portant la liste des cas harness enregistrés par l'application. */
export declare const TA_HARNESS_CASES: InjectionToken<HarnessCase[]>;
/** Enregistre les cas harness d'une application (à ajouter aux providers racine). */
export declare function provideHarnessCases(cases: HarnessCase[]): Provider;
/**
 * Monte dynamiquement un composant @ta/* selon le paramètre de route `caseId`,
 * en le cherchant dans les cas fournis via `provideHarnessCases`.
 * Réutilisable par n'importe quelle app consommatrice des librairies @ta/*.
 *
 * Un cas portant `component` est résolu de façon synchrone, comme auparavant ;
 * un cas portant `load` est chargé à la demande.
 */
export declare class TaHarnessComponent {
  private _cases;
  private _caseId;
  private _case;
  /**
   * Résultat de la résolution paresseuse, mémorisé avec l'identifiant qui l'a
   * produit. `component: null` signale un échec définitif pour ce cas.
   */
  private _lazy;
  readonly component: import("@angular/core").Signal<Type<unknown> | null>;
  readonly notFound: import("@angular/core").Signal<boolean>;
  /**
   * Le cas existe mais son composant ne viendra jamais : `load()` a échoué, ou le
   * cas est mal formé (ni `component` ni `load`). Sans cet état, la page resterait
   * figée sur « Chargement… » indéfiniment.
   */
  readonly loadFailed: import("@angular/core").Signal<boolean>;
  constructor();
  static ɵfac: i0.ɵɵFactoryDeclaration<TaHarnessComponent, never>;
  static ɵcmp: i0.ɵɵComponentDeclaration<TaHarnessComponent, "ta-harness", never, {}, {}, never, never, true, never>;
}
/**
 * Construit la route harness à ajouter au routing de l'application.
 * @param basePath segment de base (défaut "e2e-harness")
 */
export declare function harnessRoutes(basePath?: string): Routes;
export interface TestingServerConfig {
  /** Réponses GraphQL/REST mockées, indexées par nom d'opération */
  responses?: Record<string, unknown>;
}
export declare const TA_TESTING_SERVER_CONFIG: InjectionToken<TestingServerConfig>;
/**
 * Fournit un environnement de test uniforme pour les apps consommatrices :
 * point d'ancrage pour stubber les services @ta/server. À enrichir selon les
 * besoins réels des apps.
 */
export declare function provideTestingServer(config?: TestingServerConfig): Provider[];