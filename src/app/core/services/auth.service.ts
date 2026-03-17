import { Injectable, signal, computed } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly loggedIn = signal<boolean>(false);

  readonly isLoggedIn = this.loggedIn.asReadonly();

  /** Call after successful login (API will be integrated later). */
  login(): void {
    this.loggedIn.set(true);
  }

  logout(): void {
    this.loggedIn.set(false);
  }
}
