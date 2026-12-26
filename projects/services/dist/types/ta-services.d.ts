/**
 * Generated bundle index. Do not edit.
 */
import { TaSharedMenuService } from "@ta/utils";
import { GraphEndpoint, GraphQueryPayload, GraphSchema, HandleComplexRequest, HandleSimpleRequest, TaBaseService } from "@ta/server";
import * as i0 from "@angular/core";
export interface TranslatedEnumeration {
  id: number;
  translatedValue: string;
}
interface Department {
  id: number;
  name: string | null;
  iconPath: string | null;
}
interface PersonBase<T> {
  id: number;
  naming: T | null;
  phoneNumber: string | null;
  email: string | null;
}
interface NamingBase {
  name: string;
  firstName: string | null;
}
interface UserNaming extends NamingBase {
  trigram: string;
}
export interface User extends PersonBase<UserNaming> {
  departments: Department[] | null;
  profilePictureUrl?: string;
}
export interface Picture {
  id: number;
  url: string;
  thumbnailUrl?: string;
  isOwner: boolean;
  createdDate: string | null;
}
interface Address {
  id: string;
  country: string;
  city: string;
  postCode: number;
  street: string;
}
export declare enum ProjectStatus {
  Unknown = 0,
  InProgress = 1,
  Pending = 2,
  Done = 3,
  Cancelled = 4
}
interface Tenant {
  id: string;
  tenantName: string;
  projectId: number;
  tenantId?: number;
  customerId?: number;
}
export interface Project {
  id: string;
  name: string;
  status: ProjectStatus;
  projectAddress: Address;
  tenantInformation: Tenant;
  projectPictureUrl: string;
}
export declare const projectProps: GraphSchema<Project>;
export declare function GET_MY_PROJECTS(filters?: {
  statusList?: ProjectStatus[];
  take?: number;
}): GraphQueryPayload;
export declare function GET_PROJECT_BY_ID(id: string): GraphQueryPayload;
export declare function GET_LIGHT_PROJECTS(ids: string[]): GraphQueryPayload;
export declare function GET_PROJECTS(where: string, props: string): GraphQueryPayload;
export declare class TaProjectsService extends TaBaseService {
  protected _graphEndpoint: GraphEndpoint;
  projects: HandleSimpleRequest<Project[]>;
  project: HandleComplexRequest<Project>;
  projectByContact: HandleComplexRequest<Project[]>;
  constructor();
  getProjectsLightInfo$(ids: string[]): import("rxjs").Observable<Project[]>;
  fetchProjectsByContact$(contactId: string): import("rxjs").Observable<Project[]>;
  fetchProjects$(): import("rxjs").Observable<Project[]>;
  fetchProject$(id: string): import("rxjs").Observable<Project>;
  static ɵfac: i0.ɵɵFactoryDeclaration<TaProjectsService, never>;
  static ɵprov: i0.ɵɵInjectableDeclaration<any>;
}
export declare enum FileType {
  Unknown = 0,
  PriceOfferVersion = 1,
  SingleLineDiagram = 2,
  GRDFolder = 3,
  ExternalEmail = 4,
  Invoice = 5,
  PurchaseOrder = 6,
  Checklist = 7,
  SignedPriceOffer = 8,
  ExitVoucher = 9,
  Picture = 10
}
export interface UploadFilePayloadInput {
  type?: FileType;
  description?: String;
  file: File;
}
export interface DocumentDto {
  createdDate?: string;
  description: string;
  id: string;
  url: string;
  size: number;
}
export declare const documentProps: GraphSchema<DocumentDto>;
export declare class TaDocumentsService extends TaBaseService {
  documents: HandleSimpleRequest<DocumentDto[]>;
  constructor();
  getDocuments(ids: string[]): DocumentDto[] | undefined;
  getDocuments$(ids: string[]): import("rxjs").Observable<DocumentDto[] | undefined>;
  fetchDocuments$(ids: string[]): import("rxjs").Observable<DocumentDto[]>;
  addDocument$(doc: UploadFilePayloadInput): import("rxjs").Subject<DocumentDto>;
  static ɵfac: i0.ɵɵFactoryDeclaration<TaDocumentsService, never>;
  static ɵprov: i0.ɵɵInjectableDeclaration<any>;
}
export { TaSharedMenuService };