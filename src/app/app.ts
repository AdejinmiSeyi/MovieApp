import { Component, signal, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './components/navbar/navbar';
import { Login } from './components/login/login';
import { Authservices } from './services/authservices';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Navbar, Login],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  authService = inject(Authservices)

  protected readonly title = signal('movie-app');

  isLogged() {
    return this.authService.logging()
  } 
}
