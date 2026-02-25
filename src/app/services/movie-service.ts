import { Injectable, inject, signal, computed} from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { MovieModel } from '../model/moviemodel';

@Injectable({
  providedIn: 'root',
})
export class MovieService {

  http = inject(HttpClient)
  apiUrl = "http://localhost:3000/movies"

  private _movieArray = signal<MovieModel[]>([]);
  movieArray = this._movieArray.asReadonly();

  getAllMovies () {
    this.http.get<MovieModel[]>(this.apiUrl).subscribe({
      next:(data) => {
        this._movieArray.set(data);
      },
      error:(err) => {
        alert(`Error: ${err.message}`);
      },

    })
  }

  getById(id: number) {
    return this.http.get<MovieModel>(`http://localhost:3000/movies/${id}`)
  }


  
}
