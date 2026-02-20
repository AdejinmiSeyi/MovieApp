import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-movielist',
  imports: [CommonModule],
  templateUrl: './movielist.html',
  styleUrl: './movielist.css',
})
export class Movielist {

  movies: any[] = [
    {},
    {},
    {},
    {}
  ];

}
