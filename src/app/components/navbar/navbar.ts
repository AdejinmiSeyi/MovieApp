import { Component, inject } from '@angular/core';
import { Searchinput } from '../searchinput/searchinput';
import { RouterLink } from '@angular/router';
import { Authservices } from '../../services/authservices';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, Searchinput],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  authservice = inject(Authservices);

  bread() {
    this.authservice.logOut();
  }



}
