import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';


export const guardsGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const email = localStorage.getItem('userEmail');
  if (email) {
    return true;
  } else {
    router.navigate(['/login']);
    return false;
  }
};
