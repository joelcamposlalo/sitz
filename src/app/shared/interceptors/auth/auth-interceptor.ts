import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { CookieService } from 'ngx-cookie-service';
import { Router } from '@angular/router';
import { catchError } from 'rxjs/operators';
import { throwError } from 'rxjs';
import Swal from 'sweetalert2';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const cookieService = inject(CookieService);
  const token = cookieService.get('token');
  const router = inject(Router);

  const authreq = token
    ? req.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`,
        },
      })
    : req;

  return next(authreq).pipe(
    catchError((error) => {
      // Token inválido, expirado, o no autorizado
      if (error.status === 401 || error.status === 403) {
        cookieService.delete('token');
      }
      Swal.fire({
        icon: 'error',
        title: 'Oops...',
        text: 'Sesión expirada',
      }).then(() => {
        router.navigate(['/login']);
      });

      return throwError(() => error);
    })
  );
};
