/**
 * Generated bundle index. Do not edit.
 */
import { Apollo, TypedDocumentNode, gql as Apollo_gql } from "apollo-angular";
import { BehaviorSubject, Observable, Subject, Subscription } from "rxjs";
import { HttpClient, HttpEvent, HttpHandler, HttpHeaders, HttpInterceptor, HttpRequest } from "@angular/common/http";
import * as i0 from "@angular/core";
import { InjectionToken, OnDestroy, Provider } from "@angular/core";
import { HttpLink } from "apollo-angular/http";
import { ApolloError } from "@apollo/client/errors";
import { GraphQLFormattedError } from "graphql";
export declare class GraphSchema<T> {
  private _fields;
  constructor(_fields: Array<keyof T>);
  get(field: keyof T): keyof T | undefined;
}
export interface KeyValue {
  key: string;
  value: string;
}
export declare const keyValueProps: GraphSchema<KeyValue>;
export declare class HandleComplexRequest<T> {
  data$: BehaviorSubject<{
    [index: string]: T;
  }>;
  constructor();
  fetch(id: string, subscriber: Observable<T>): Observable<T>;
  add(id: string, item: T): void;
  update(id: string, item: T, merge?: boolean): void;
  get(key: string): NonNullable<T> | null;
  get$(key: string): Observable<T>;
}
export declare class HandleSimpleRequest<T> {
  data$: BehaviorSubject<T | null>;
  constructor();
  fetch(subscriber: Observable<T | undefined | null>): Observable<T & {}>;
  get(): NonNullable<T> | null;
  get$(): Observable<T | null>;
}
type CacheStrategy = ECacheStrategy | number;
declare enum ECacheStrategy {
  Inifity = -1,
  NoCache = 0
}
/**
 *
 * @param type
 * @param content
 * @param cacheTime in minutes => -1 = inifity, 0 = no cache (default), x = number of cache in minutes | ByDefault 0
 * @param loginRequired
 */
type RequestOptions = {
  type: string;
  content?: any;
  urlData?: any;
  cacheTime?: CacheStrategy;
  loginRequired?: boolean;
};
export declare class Request {
  id: number;
  type: string;
  loginRequired: boolean;
  cacheTime: CacheStrategy;
  urlData: any;
  private readonly _content;
  get Content(): string;
  get BrutContent(): any;
  constructor({ type, content, urlData, cacheTime, loginRequired }: RequestOptions);
}
export interface IRequestMap {
  type: "POST" | "GET" | "DELETE" | "PUT" | "PATCH" | "FILES" | "UPDATEFILES";
  url: string;
}
export type MappingApiType = {
  [index: string]: IRequestMap;
};
declare class RequestMapCore {
  mappingApi: MappingApiType;
  register(routes: MappingApiType): void;
  getConfigById(id: string): IRequestMap | null;
  parseUrl(data: {
    serverUrl: string;
    url: string;
    request: Request;
    apiExt?: string;
  }): string;
  private _getConfigById;
  private _formatUrl;
}
export declare const RequestMap: RequestMapCore;
export interface TempRequest {
  subject: Subject<Object>;
  request: Request;
}
export interface Subs {
  key: string;
  subNumber: number;
  subModel: any;
}
export interface Correlation {
  id: number;
  request: Request;
  subject: Subject<Object>;
}
export interface TenantConfig {
  tenantId: number | null;
}
export declare const SERVER_CONFIG_KEY: InjectionToken<IRestConfig>;
export interface IRestConfig {
  pendindRequestId: number;
  serverUrl: string;
  apiExt?: string;
}
export declare class TaServerSevice {
  $http: HttpClient;
  private _config?;
  get requestInProgressNumber(): number;
  private _tempLoginRequiredRequest;
  private _tempPendingRequest;
  private _correlations;
  private _isAuthenticated;
  get isAuthenticated(): boolean;
  set isAuthenticated(value: boolean);
  constructor($http: HttpClient, _config?: IRestConfig | undefined);
  registerRoutes(routes: MappingApiType): void;
  request<T>(request: Request): Subject<T>;
  retryRequest(list?: TempRequest[]): void;
  private _send;
  private _sendRequest;
  private _onPacketReceived;
  private _addCorrelation;
  private _resolveCorrelation;
  private _resolveResponseStatus;
  private _retryPending;
  private _retryLoginRequired;
  private _get;
  private _post;
  private _patch;
  private _put;
  private _delete;
  private _files;
  private _updateFiles;
  private _formatReponse;
  private _headers;
  static ɵfac: i0.ɵɵFactoryDeclaration<TaServerSevice, [null, {
    optional: true;
  }]>;
  static ɵprov: i0.ɵɵInjectableDeclaration<any>;
}
export interface PageInfo {
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}
export type GraphReponsePaged<T> = {
  pageInfo?: PageInfo;
  totalCount: number;
  items?: T[];
};
export type OrderType<T> = { [index in keyof Partial<T>]: 'ASC' | 'DESC'; };
export type WhereType<T> = { [index in keyof Partial<T>]: WhereType<T[index]> | WhereType<T>[] | {
  [op: string]: WhereType<T[index]> | string | string[] | number | boolean | Date | null;
}; };
/** Un argument propre à la requête (`estateId`, `includeDismissed`…) : son type GraphQL et sa valeur. */
export interface GraphQueryArgument {
  type: string;
  value: unknown;
}
/**
 * La pagination d'une liste :
 * - `offset` : `skip`/`take`, la réponse porte `totalCount` et `items` ;
 * - `cursor` : `first`/`after` au format Relay, la réponse porte `pageInfo` et `nodes` (voir `toPage`).
 */
export type GraphQueryPaging = {
  mode: 'offset';
  skip?: number | null;
} | {
  mode: 'cursor';
  first?: number | null;
  after?: string | null;
};
export interface GraphQueryInput<T = any> {
  props: string;
  where?: WhereType<T> | null;
  order?: OrderType<T> | OrderType<T>[] | null;
  take?: number;
  prefixType?: string;
  args?: {
    [name: string]: GraphQueryArgument;
  };
  paging?: GraphQueryPaging;
}
export interface GraphQueryPayload {
  query: any;
  variables: any;
}
export interface GraphPayload extends GraphQueryPayload {
  name: string;
}
export interface GraphMutationPayload {
  mutation: TypedDocumentNode<unknown, unknown>;
  variables: any;
}
export interface GraphMutationBuilderPayload extends GraphMutationPayload {
  name: string;
}
/**
 * L'unique argument d'une mutation : son nom (`payload` par défaut), son type GraphQL
 * (déduit du nom sinon), sa valeur et les champs à relire (`id` par défaut, `''` pour un scalaire).
 */
export interface GraphMutationInput {
  argument?: string;
  type?: string;
  value: unknown;
  props?: string;
  operation?: string;
}
/**
 * Construit une requête de lecture : filtres, tri, arguments propres et pagination déclarés en
 * variables. Sans `paging`, la réponse est la liste elle-même ; avec, elle suit le mode choisi.
 *
 * ```ts
 * createQuery('mySuggestedEstates', {
 *   props: suggestionComposition,
 *   args: { includeDismissed: { type: 'Boolean!', value: true } },
 *   paging: { mode: 'cursor', first: 20, after: null },
 * });
 * ```
 */
export declare function createQuery<T>(name: string, input?: GraphQueryInput<T>): GraphPayload;
/**
 * Construit une mutation à un argument, nommée d'après son champ racine : `mutateBuilder` relit la
 * réponse sous `name` sans qu'on le répète.
 *
 * ```ts
 * createMutation('registerPushSubscription', {
 *   argument: 'input',
 *   type: 'RegisterPushSubscriptionInput!',
 *   value: input,
 *   props: 'id lastSeenAt',
 * });
 * ```
 */
export declare function createMutation(name: string, input: GraphMutationInput): GraphMutationBuilderPayload;
/**
 * Une connexion au format Relay, telle que l'API la renvoie : le curseur de fin, la présence d'une
 * page suivante, et les nœuds. Les deux champs sont optionnels parce qu'une réponse partielle ou
 * vide reste une réponse.
 */
export interface TaConnection<T> {
  pageInfo?: {
    hasNextPage: boolean;
    endCursor: string | null;
  } | null;
  nodes?: T[] | null;
}
/** La même page, à plat : ce qu'un écran ou un état de service consomme. */
export interface TaPage<T> {
  nodes: T[];
  hasNextPage: boolean;
  endCursor: string | null;
}
/** Le corps d'une connexion, écrit une seule fois pour toutes les requêtes paginées. */
export declare function connectionFields(props: string): string;
/** Avant toute lecture, et à chaque relecture depuis le début. */
export declare function emptyPage<T>(): TaPage<T>;
/** Aplatit la réponse de l'API ; une connexion absente vaut une page vide. */
export declare function toPage<T>(connection: TaConnection<T> | null | undefined): TaPage<T>;
/** La page suivante s'ajoute à ce qui est déjà lu ; le curseur et la suite sont ceux de la dernière. */
export declare function appendPage<T>(current: TaPage<T>, next: TaPage<T>): TaPage<T>;
export interface GraphEndpoint {
  clientName: string;
  endpoint: string;
  headers?: HttpHeaders;
}
export declare const GRAPHQL_SERVER_CONFIG = "config_graphQl_server";
export interface IGraphConfig {
  url: string;
  visitor?: string;
  local_urls?: {
    [index: string]: string;
  };
}
export declare const graphQlTake: (take?: number | null) => string;
export declare const graphQlPaginationFields: () => string;
export declare const graphQlUpdateFields: (object: any) => {
  updatedFields: string[];
};
interface PageInfo$1 {
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}
export type GraphOptions = {
  visitor: boolean;
};
export declare class TaGraphService {
  private _graphConfig;
  private httpLink;
  private apollo;
  isReady$: BehaviorSubject<boolean>;
  private _errorServices;
  private _defaultEndpoint;
  private _cache;
  constructor(_graphConfig: IGraphConfig, httpLink: HttpLink, apollo: Apollo);
  clearCache(key: string): void;
  fetchQueryList<T>(payload: GraphQueryPayload, node: string, context: string): import("rxjs").Observable<T[]>;
  fetchPagedQueryList<T>(payload: GraphQueryPayload, node: string, context: string): import("rxjs").Observable<{
    pageInfo?: PageInfo$1;
    totalCount: number;
    items?: T[] | undefined;
  }>;
  /**
   * `fresh` : la reponse vient du serveur sans passer par le cache, sans pour autant l'invalider —
   * de quoi lire une donnee qui change sans nous (un webhook, l'action d'un autre utilisateur) sans
   * priver les autres ecrans de leur cache.
   */
  fetchQueryBuilder<T>(payload: GraphPayload, context: string, options?: {
    fresh?: boolean;
  }): import("rxjs").Observable<T>;
  /**
   * Comme `fetchQueryBuilder`, mais la requête reste ouverte : Apollo la rejoue toutes les
   * `pollInterval` millisecondes et chaque réponse est émise, sans passer par le cache. Le flux ne
   * se termine pas de lui-même — c'est à l'appelant de se désabonner quand il a ce qu'il attend.
   */
  watchQueryBuilder<T>(payload: GraphPayload, context: string, pollInterval: number): import("rxjs").Observable<T>;
  fetchQuery<T>(payload: GraphQueryPayload, node: string, context: string): import("rxjs").Observable<T>;
  mutate<T>(payload: GraphMutationPayload, mutationName: string, context: string, clearCache?: string[]): import("rxjs").Observable<T>;
  mutateBuilder<T>(payload: GraphMutationBuilderPayload, context: string, clearCache?: string[]): import("rxjs").Observable<T>;
  registerGraphEndpoint(graphEndpoint: GraphEndpoint, options?: GraphOptions): void;
  private _setupData;
  private _getWrapper;
  static ɵfac: i0.ɵɵFactoryDeclaration<TaGraphService, [{
    optional: true;
  }, null, null]>;
  static ɵprov: i0.ɵɵInjectableDeclaration<any>;
}
export declare abstract class TaBaseService implements OnDestroy {
  protected _subscriptionList: Subscription[];
  protected _serverService: TaServerSevice;
  protected _graphService: TaGraphService;
  constructor(apiRoutes?: MappingApiType);
  registerRoutes(routes: {
    apiRoutes?: MappingApiType;
    graphEndpoint?: GraphEndpoint;
  }, options?: GraphOptions): void;
  ngOnDestroy(): void;
  protected _registerSubscription(subscription: Subscription): void;
  static ɵfac: i0.ɵɵFactoryDeclaration<TaBaseService, never>;
  static ɵprov: i0.ɵɵInjectableDeclaration<any>;
}
export declare class CacheInterceptor implements HttpInterceptor {
  private cache;
  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>>;
  static ɵfac: i0.ɵɵFactoryDeclaration<CacheInterceptor, never>;
  static ɵprov: i0.ɵɵInjectableDeclaration<any>;
}
interface IHeaders {
  destination: string;
}
export interface IBackResponse {
  data: object;
}
export interface IResponse {
  body: string | IBaseResponse;
  headers?: IHeaders;
}
export declare enum StatusReponse {
  Unknown = 0,
  Successful = 200,
  NoContent = 204,
  Unauthorized = 401,
  Forbidden = 403,
  Error = 500
}
export interface IBaseResponse {
  Status: StatusReponse;
  Content: Object;
}
export interface IGetTokenResponse extends IBaseResponse {
  token: string;
}
export type ServerError = {
  query: string;
  variables: any;
  error: ApolloError;
  errorsMessage: GraphQLFormattedError[];
};
export declare class TaServerErrorService {
  notifications: import("@angular/core").WritableSignal<ServerError[]>;
  private _notificationHandler;
  constructor();
  addError(query: GraphQueryPayload | GraphMutationPayload, error: ApolloError): void;
  private _extractErrorMessages;
  private _extractUserMessage;
  static ɵfac: i0.ɵɵFactoryDeclaration<TaServerErrorService, never>;
  static ɵprov: i0.ɵɵInjectableDeclaration<any>;
}
export declare class Logger {
  static DEBUG: Number;
  static INFO: Number;
  static WARNING: Number;
  static ERROR: Number;
  static config: {
    DEBUG: boolean;
    DEBUG_LEVEL: Number;
  };
  static LogDebug(message: string, data?: string | Object | any): void;
  static LogInfo(message: string, ...data: any[]): void;
  static LogWarning(message: string, data?: string | Object | any): void;
  static LogError(message: string, data?: any): void;
  private static _fsLog;
}
export declare const STRAPI_SERVER_CONFIG = "config_strapi_server";
export interface IStrapiConfig {
  url: string;
  token: string;
}
export declare class TaStrapiService extends TaBaseService {
  private _strapiConfig;
  constructor(_strapiConfig: IStrapiConfig | null);
  fetchQuery$<T>(payload: GraphQueryPayload, node: string): import("rxjs").Observable<T & {}>;
  fetchQueryList$<T>(payload: GraphQueryPayload, node: string): import("rxjs").Observable<T[]>;
  static ɵfac: i0.ɵɵFactoryDeclaration<TaStrapiService, [{
    optional: true;
  }]>;
  static ɵprov: i0.ɵɵInjectableDeclaration<any>;
}
export declare abstract class TaBaseStrapiService extends TaBaseService {
  protected _strapiService: TaStrapiService;
}
export interface BaseStrapi {
  createdAt?: string;
  updatedAt?: string;
  publishedAt?: string;
}
export declare const baseStrapiProps: (keyof BaseStrapi)[];
export declare const TENANT_CONFIG_TOKEN: InjectionToken<TenantConfig>;
export type NotificationHandler = (message: string, code: number) => void;
export declare const NOTIFICATION_HANDLER_TOKEN: InjectionToken<NotificationHandler>;
export declare const provideServer: (data: {
  graphQlConfig?: IGraphConfig;
  restConfig?: IRestConfig;
  notificationHandler?: NotificationHandler;
}) => Provider;
export declare const provideStrapi: (data: {
  strapiConfig: IStrapiConfig;
}) => Provider;
export { Apollo_gql };