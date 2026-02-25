import { Injectable, inject, signal } from '@angular/core';
import { Route, Router} from '@angular/router';

@Injectable({
  providedIn: 'root',
})
export class Authservices {
  route = inject(Router);

  isLoggedin = signal<boolean>(false);

  login(email: string) {
    localStorage.setItem('userEmail', email);
    this.isLoggedin.set(true);
    this.route.navigate(['/movies']);
  }

  logging() {
    return localStorage.getItem('userEmail');
  }
  

  logOut() {
    localStorage.removeItem('userEmail');
    this.isLoggedin.set(false);
    this.route.navigate(['/login'])
  }
}
