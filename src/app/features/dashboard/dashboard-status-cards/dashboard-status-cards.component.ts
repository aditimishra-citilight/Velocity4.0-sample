import { Component, inject } from '@angular/core';
import { NgClass } from '@angular/common';
import { DashboardConfigService } from '../../../core/services/dashboard-config.service';
import type { StatusIndicatorColor } from '../../../core/models';

@Component({
  selector: 'app-dashboard-status-cards',
  standalone: true,
  imports: [NgClass],
  templateUrl: './dashboard-status-cards.component.html',
  styleUrl: './dashboard-status-cards.component.css',
})
export class DashboardStatusCardsComponent {
  private readonly config = inject(DashboardConfigService);

  readonly cards = this.config.statusCardsList;

  indicatorClass(color: StatusIndicatorColor): string {
    return `status-bar__dot--${color}`;
  }
}
