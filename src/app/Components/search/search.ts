import { Component } from '@angular/core';
import { DummyResults } from '../dummy-mock';

@Component({
  selector: 'app-search',
  imports: [],
  templateUrl: './search.html',
  styleUrl: './search.css',
})
export class Search {
  mockData: any = DummyResults;
  searchedResults: any = DummyResults;

  getResults(searchvalue: any) {
    var value = searchvalue.target.value;
    var results = [...this.mockData];
    this.searchedResults = results.filter((data: { mov_title: string }) => {
      if (data && data.mov_title) {
        var name = data.mov_title.toLowerCase();
        return name.includes(value.toLowerCase());
      }
      return false;
    });
  }
}
