import { inject, Injectable } from '@angular/core';
import { RegisterData } from '../models/register-data';
import { catchError, EMPTY, Observable, tap } from 'rxjs';
import { RegisterResponse } from '../models/register-response';
import { HttpClient } from '@angular/common/http';
import { UserStore } from './user-store';
import { LoginResponse } from '../models/login-response';
import { UserModel } from '../models/user-model';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private userStore = inject(UserStore);
  private readonly baseUrl = 'http://localhost:8080/api/auth';
  httpClient: HttpClient = inject(HttpClient);

  register(data: RegisterData) : Observable<RegisterResponse> {
    return this.httpClient.post<RegisterResponse>(`${this.baseUrl}/register`, data);
  }

  login(email: string, password: string): Observable<LoginResponse> {
    return this.httpClient
      .post<LoginResponse>(`${this.baseUrl}/login`, {email, password})
      .pipe(
        tap(response => {
          localStorage.setItem('token', response.token);

          this.userStore.setUser({
            id: response.id,
            firstName: response.firstName,
            lastName: response.lastName,
            email: response.email,
          });
        })
      )
  }

  logout() {
    //UserStore current User null setzen
    //token löschen
    this.userStore.clearUser();
    localStorage.removeItem('token');
  }

  restoreSession(){
    if(!localStorage.getItem('token')){
      this.userStore.clearUser()
      return;
    }

    return this.httpClient.get<UserModel>(`${this.baseUrl}/me`)
      .pipe(
      tap(response => {
        this.userStore.setUser(response);
      }),
        catchError(error => {
          this.logout();
          return EMPTY;
        })
      )
      .subscribe();
  }

}
