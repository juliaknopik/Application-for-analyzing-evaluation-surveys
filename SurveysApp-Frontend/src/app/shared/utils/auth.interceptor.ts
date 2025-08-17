import {
  HttpEvent,
  HttpHandler,
  HttpInterceptor,
  HttpRequest,
  HTTP_INTERCEPTORS,
} from '@angular/common/http';
import { Injectable } from '@angular/core';
import { filter, Observable } from 'rxjs';
import { AuthService } from '../services/auth.service';
import { isNull } from 'lodash';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {

  constructor(private authService: AuthService) {}

  intercept(
    request: HttpRequest<unknown>,
    next: HttpHandler
  ): Observable<HttpEvent<unknown>> {
    this.authService.JWT_TOKEN$
      .pipe(filter((authJwtToken) => !!authJwtToken))
      .subscribe((authJwtToken) => {
        if (isNull(authJwtToken)) { return; }

        request = request.clone({
          headers: request.headers.set('auth-token', authJwtToken),
        });
      });

    return next.handle(request);
  }
}

export const AuthInterceptorProvider = {
  provide: HTTP_INTERCEPTORS,
  useClass: AuthInterceptor,
  multi: true,
};
