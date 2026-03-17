import { Component, signal } from '@angular/core';

export interface BurningHourRow {
  luminaireId: string;
  date: string;
  totalLampOnTimeDays: number | string;
  location: string;
}

@Component({
  selector: 'app-ilc-burning-hour-report',
  standalone: true,
  templateUrl: './burning-hour-report.component.html',
  styleUrls: ['./burning-hour-report.component.css'],
})
export class IlcBurningHourReportComponent {
  readonly searchTerm = signal('');
  readonly rows = signal<BurningHourRow[]>([]);

  onSearch(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.searchTerm.set(value);
    // TODO: filter rows or call API when integrated
  }

  exportToExcel(): void {
    // TODO: integrate export when API is ready
    console.log('Export to Excel – integrate when API is ready');
  }
}
