import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class ErrorMessageService {
  private readonly _message = signal<string | null>(null);

  readonly message = this._message.asReadonly();

  setMessage(message: string): void {
    this._message.set(message);
  }

  clearMessage(): void {
    this._message.set(null);
  }
}
