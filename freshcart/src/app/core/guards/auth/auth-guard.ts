import { inject } from '@angular/core';
import { Auth } from './../../services/auth/auth';
import { CanActivateFn, Router } from '@angular/router';

export const authGuard: CanActivateFn = (route, state) => {
  let _Auth: Auth = inject(Auth);
  let _Router: Router = inject(Router);

  if (_Auth.userdata.getValue() != null) {
    return true;
  }

  _Router.navigate(['login']);

  return false;
};
