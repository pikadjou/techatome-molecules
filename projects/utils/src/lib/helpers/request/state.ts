import { signal } from "@angular/core";

export type RequeststateErrorType = { status: number; message: string };

export class RequestState {
  public loading = signal(false);

  public readonly error = signal<RequeststateErrorType>({ status: -1, message: "" });
  public readonly alreadyAsked = signal(false);

  public isLoading() {
    return this.loading();
  }
  public getErrorStatus() {
    return this.error().status;
  }
  public getErrorMessage() {
    return this.error().message;
  }
  public clean() {
    this.alreadyAsked.set(false);
    this.loading.set(false);
    this.resetError();
  }
  public asked() {
    this.alreadyAsked.set(true);
    this.loading.set(true);
    this.resetError();
  }
  public completed() {
    this.loading.set(false);
  }
  public resetError() {
    this.error.set({ status: -1, message: "" });
  }
  public onError(status: number, message: string) {
    this.loading.set(false);
    this.error.set({ status, message });
  }
}
