import { Component, inject } from '@angular/core';
import { MovieService } from '../../Services/movie-service';
import { filter } from 'rxjs';
import { FormsModule } from '@angular/forms';
import { SearchFilterPipe } from '../../Pipe/search-filter.pipe';
@Component({
  selector: 'app-movie-search',
  imports: [FormsModule, SearchFilterPipe],
  templateUrl: './movie-search.html',
  styleUrl: './movie-search.css',
})
export class MovieSearch {
  searchTerm: string = '';
  private movieService = inject(MovieService);
  private getAllMovies = this.movieService.getAllMovies();
  value = this.getAllMovies.value;
  searchText = '';
  allitems = [
    {
      mov_id: '901',
      mov_title: 'Vertigo',
      mov_year: '1958',
      mov_time: '128',
      mov_lang: 'English',
      mov_dt_rel: '1958-08-24',
      mov_rel_country: 'UK',
    },
    {
      mov_id: '902',
      mov_title: 'The Innocents',
      mov_year: '1961',
      mov_time: '100',
      mov_lang: 'English',
      mov_dt_rel: '1962-02-19',
      mov_rel_country: 'SW',
    },
    {
      mov_id: '903',
      mov_title: 'Lawrence of Arabia',
      mov_year: '1962',
      mov_time: '216',
      mov_lang: 'English',
      mov_dt_rel: '1962-12-11',
      mov_rel_country: 'UK',
    },
    {
      mov_id: '904',
      mov_title: 'The Deer Hunter',
      mov_year: '1978',
      mov_time: '183',
      mov_lang: 'English',
      mov_dt_rel: '1979-03-08',
      mov_rel_country: 'UK',
    },
    {
      mov_id: '905',
      mov_title: 'Amadeus',
      mov_year: '1984',
      mov_time: '160',
      mov_lang: 'English',
      mov_dt_rel: '1985-01-07',
      mov_rel_country: 'UK',
    },
  ];
  filteredItems = [...this.allitems]; // Initialize with all items
  onSearchChange(): void {
    const term = this.searchTerm.toLowerCase();
    this.filteredItems = this.allitems.filter(
      (item) =>
        item.mov_title.toLowerCase().includes(term) || item.mov_id.toLowerCase().includes(term)
    );
  }
}
