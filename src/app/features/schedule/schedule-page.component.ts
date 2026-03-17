import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardLayoutComponent } from '../dashboard/dashboard-layout/dashboard-layout.component';

@Component({
  selector: 'app-schedule-page',
  standalone: true,
  imports: [CommonModule, DashboardLayoutComponent],
  templateUrl: './schedule-page.component.html',
  styleUrl: './schedule-page.component.css',
})
export class SchedulePageComponent {}

