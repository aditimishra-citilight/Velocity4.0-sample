import { Component, EventEmitter, Output } from '@angular/core';

export interface ReportFilters {
  zone: string;
  ward: string;
  street: string;
  dateRange: string;
  device: string;
}

@Component({
  selector: 'app-report-filters',
  standalone: true,
  templateUrl: './report-filters.component.html',
  styleUrls: ['./report-filters.component.css'],
})
export class ReportFiltersComponent {
  @Output() filtersChange = new EventEmitter<ReportFilters>();

  filters: ReportFilters = {
    zone: '',
    ward: '',
    street: '',
    dateRange: '',
    device: '',
  };

  emitChange(): void {
    this.filtersChange.emit({ ...this.filters });
  }
}

