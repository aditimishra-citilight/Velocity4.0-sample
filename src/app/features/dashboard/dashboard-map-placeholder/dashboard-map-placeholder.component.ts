import { Component, signal } from '@angular/core';

@Component({
  selector: 'app-dashboard-map-placeholder',
  standalone: true,
  templateUrl: './dashboard-map-placeholder.component.html',
  styleUrl: './dashboard-map-placeholder.component.css',
})
export class DashboardMapPlaceholderComponent {
  readonly searchQuery = signal('');

  onSearchInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.searchQuery.set(value);
    // API integration later: trigger search with value
  }

  focusSearch(input: HTMLInputElement): void {
    input.focus();
  }
}
