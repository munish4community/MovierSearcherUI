import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'searchFilter',
})
export class SearchFilterPipe implements PipeTransform {
  transform(items: any[], searchTerm: string): any[] {
    if (!items || !searchTerm) {
      return items;
    }

    searchTerm = searchTerm.toLowerCase();

    // Filter the items based on the search term
    return items.filter((item) => {
      // You can customize the search logic here to check specific properties
      return Object.keys(item).some((key) => {
        return String(item[key]).toLowerCase().includes(searchTerm);
      });
    });
  }
}
