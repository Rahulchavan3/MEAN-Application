// src/app/services/auth.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { tap } from 'rxjs/operators';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private base = `${environment.apiUrl}/users`;
  private loggedIn$ = new BehaviorSubject<boolean>(!!localStorage.getItem('token'));

  constructor(private http: HttpClient) {}

  register(u: { username: string, password: string }) {
    return this.http.post<any>(`${this.base}/register`, u).pipe(
      tap(res => {
        if (res.token) {
          localStorage.setItem('token', res.token);
          localStorage.setItem('username', u.username);
          this.loggedIn$.next(true);
        }
      })
    );
  }

  login(u: { username: string, password: string }) {
    return this.http.post<any>(`${this.base}/login`, u).pipe(
      tap(res => {
        if (res.token) {
          localStorage.setItem('token', res.token);
          localStorage.setItem('username', u.username);
          this.loggedIn$.next(true);
        }
      })
    );
  }

  logout() {
    localStorage.removeItem('token');
    localStorage.removeItem('username');
    this.loggedIn$.next(false);
  }

  isLoggedIn$() {
    return this.loggedIn$.asObservable();
  }

  getUsername(): string | null {
    return localStorage.getItem('username');
  }
}
