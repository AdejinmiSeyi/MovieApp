import { Component, inject, signal, computed, OnInit } from '@angular/core';
import { MovieService } from '../../services/movie-service';
import { Router, Route, ActivatedRoute } from '@angular/router';
import { MovieModel } from '../../model/moviemodel';


@Component({
  selector: 'app-movie-detail',
  imports: [],
  templateUrl: './movie-detail.html',
  styleUrl: './movie-detail.css',
})
export class MovieDetail implements OnInit {
  movieService = inject(MovieService);
  route = inject(ActivatedRoute);

  movie = signal<MovieModel | null>(null);

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.movieService.getById(id).subscribe({
      next: (data) => {
        this.movie.set(data);
      },
      error: (err) => {
        `Error: ${err.message}`;
      },
    });
  }
}