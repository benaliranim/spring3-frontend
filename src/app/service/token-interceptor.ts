import { HttpInterceptorFn } from '@angular/common/http';
import { Auth } from './auth';
import { inject } from '@angular/core';

export const tokenInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(Auth);
  const excludeArray: string[] = ['/login', '/register', '/verifyEmail'];
  const excluded = excludeArray.some((url) => req.url.search(url) !== -1);
  // tester s'il s'agit d'une route exclue, on n'ajoute pas Authorization
  if(!excluded){
  let jwt = authService.getToken();
  let reqWithToken = req.clone( {
  setHeaders: { Authorization : "Bearer "+jwt}
  })
  return next(reqWithToken);
  }
  return next(req);

};
