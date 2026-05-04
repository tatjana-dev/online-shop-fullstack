import { computed, Injectable, signal } from '@angular/core';
import { UserModel } from '../models/user-model';

@Injectable({
  providedIn: 'root',
})
export class UserStore {
  private readonly _currentUser = signal<UserModel | null>(null);
  readonly currentUser = this._currentUser.asReadonly()

  isLoggedIn = computed(() => !!this._currentUser())

  setUser(user: UserModel) {
    this._currentUser.set(user);
  }

  clearUser() {
    this._currentUser.set(null);
  }
}
