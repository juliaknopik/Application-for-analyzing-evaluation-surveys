import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, first, Observable } from 'rxjs';
import { JwtResponseType } from '../types/responses/jwt-response.type';
import { environment } from '../../../environments/environment';
import { LoginRequestType } from '../types/requests/login-request.type';
import { ConfigAPI } from '../utils/config';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  private JWT_TOKEN: BehaviorSubject<string | null> = new BehaviorSubject<string | null>(null);

  get JWT_TOKEN$(): Observable<string | null> {
    return this.JWT_TOKEN.asObservable();
  }

  constructor(
    private http: HttpClient,
    private router: Router,
  ) {}

  getJwtToken(): string | null {
    return this.JWT_TOKEN.getValue();
  }

  checkJwtToken(): void {
    const jwt = localStorage.getItem('JWT_TOKEN');

    if (jwt) {
      this.JWT_TOKEN.next(jwt);
    }
  }

  loginUser(loginRequest: LoginRequestType): void {
    this.login(loginRequest)
      .pipe(first())
      .subscribe(({ jwt }) => {
        this.JWT_TOKEN.next(jwt);
        localStorage.setItem('JWT_TOKEN', jwt);
        this.router.navigate(['dashboard']);
      });
  }

  logoutUser(): void {
    this.JWT_TOKEN.next(null);
    localStorage.removeItem('JWT_TOKEN');
    this.router.navigate(['']);
  }

  private login(loginRequest: LoginRequestType): Observable<JwtResponseType> {
    const url = `${environment.apiUrl}/login`;
    return this.http.post<JwtResponseType>(url, loginRequest, ConfigAPI.headers);
  }

}
