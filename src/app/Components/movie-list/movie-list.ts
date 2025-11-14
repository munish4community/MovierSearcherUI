import { Component, inject } from '@angular/core';
import { MovieService } from '../../Services/movie-service';

@Component({
  selector: 'app-movie-list',
  imports: [],
  templateUrl: './movie-list.html',
  styleUrl: './movie-list.css',
})
export class MovieList {
  private movieService = inject(MovieService);
  private getAllMovies = this.movieService.getAllMovies();
  value = this.getAllMovies.value;
}
