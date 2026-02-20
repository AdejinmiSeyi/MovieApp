import { Component } from '@angular/core';
import { Searchinput } from '../searchinput/searchinput';

@Component({
  selector: 'app-navbar',
  imports: [Searchinput],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {

}
