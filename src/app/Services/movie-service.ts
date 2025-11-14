import { HttpClient, httpResource } from '@angular/common/http';
import { inject, Injectable, signal } from '@angular/core';
import { movie } from '../model/movie';
@Injectable({
  providedIn: 'root',
})
export class MovieService {
  private http = inject(HttpClient);
  private apiBaseUrl = 'https://localhost:7005';

  addCategoryStatus = signal<'idle' | 'loading' | 'error' | 'success'>('idle');

  getAllMovies() {
    return httpResource<movie[]>(() => `${this.apiBaseUrl}/api/Movie`);
  }
}
