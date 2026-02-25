import { Component, OnInit, inject} from '@angular/core';
import { CommonModule } from '@angular/common';
import { MovieService } from '../../services/movie-service';
import { RouterLink } from '@angular/router';


@Component({
  selector: 'app-movielist',
  imports: [CommonModule, RouterLink],
  templateUrl: './movielist.html',
  styleUrl: './movielist.css',
})
export class Movielist implements OnInit {

  movieService = inject(MovieService)

  array = this.movieService.movieArray

  ngOnInit(): void {
    this.movieService.getAllMovies()
    
  }



  

}
