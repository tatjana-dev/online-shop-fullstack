import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { UserStore } from '../services/user-store';

export const authGuard: CanActivateFn = (route, state) => {
  const userStore = inject(UserStore);
  const router = inject(Router);

  if (userStore.isLoggedIn()){
    return true;
  }

  return router.createUrlTree(['/login'], {queryParams: {returnUrl: state.url},})
};
