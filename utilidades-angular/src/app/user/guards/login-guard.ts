import { CanActivateFn } from '@angular/router';

export const loginGuard: CanActivateFn = (route, state) => {
  let name = localStorage.getItem('name');
  return name ? false : true;
};
