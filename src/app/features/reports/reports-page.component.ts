import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardLayoutComponent } from '../dashboard/dashboard-layout/dashboard-layout.component';
import { HistoryDataReportComponent } from './ILC-Reports/history-data-report/history-data-report.component';
import { IlcBurningHourReportComponent } from './ILC-Reports/Burning-hour-report/burning-hour-report.component';

@Component({
  selector: 'app-reports-page',
  standalone: true,
  imports: [
    CommonModule,
    DashboardLayoutComponent,
    HistoryDataReportComponent,
    IlcBurningHourReportComponent,
  ],
  templateUrl: './reports-page.component.html',
  styleUrls: ['./reports-page.component.css'],
})
export class ReportsPageComponent {
  selectedDeviceType: string | null = 'ILC';
  ilcTabIndex = 0;

  readonly zone = signal('');
  readonly ward = signal('');
  readonly street = signal('');
  readonly startDate = signal('');
  readonly endDate = signal('');
  readonly device = signal('');

  onDeviceTypeChange(value: string | null): void {
    this.selectedDeviceType = value;
    this.ilcTabIndex = 0;
  }

  setIlcTab(index: number): void {
    this.ilcTabIndex = index;
  }

  onZoneInput(e: Event): void {
    this.zone.set((e.target as HTMLInputElement).value);
  }
  onWardInput(e: Event): void {
    this.ward.set((e.target as HTMLInputElement).value);
  }
  onStreetInput(e: Event): void {
    this.street.set((e.target as HTMLInputElement).value);
  }
  onStartDateInput(e: Event): void {
    this.startDate.set((e.target as HTMLInputElement).value);
  }
  onEndDateInput(e: Event): void {
    this.endDate.set((e.target as HTMLInputElement).value);
  }
  onDeviceInput(e: Event): void {
    this.device.set((e.target as HTMLInputElement).value);
  }

  applyFilters(): void {
    // Hook for API: pass zone(), ward(), street(), startDate(), endDate(), device()
  }
}
