import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardLayoutComponent } from '../dashboard/dashboard-layout/dashboard-layout.component';

@Component({
  selector: 'app-time-sync-page',
  standalone: true,
  imports: [CommonModule, DashboardLayoutComponent],
  templateUrl: './time-sync-page.component.html',
  styleUrl: './time-sync-page.component.css',
})
export class TimeSyncPageComponent {}

