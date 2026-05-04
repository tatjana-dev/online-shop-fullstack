import { HttpInterceptorFn } from '@angular/common/http';

export const authInterceptor: HttpInterceptorFn = (req, next) => {

  if(req.url.includes("api/auth/login") || req.url.includes("api/auth/register")){
    return next(req);
  }

  const token = localStorage.getItem('token');

  // Wenn kein Token → Request unverändert weitergeben
  if (!token) {
    return next(req);
  }

  //Request klonen und Header hinzufügen
  const authRequest = req.clone({
    setHeaders: {
      Authorization: `Bearer ${token}`,
    },
  })

  return next(authRequest);
};
