import { Component } from '@angular/core';
import { DashboardLayoutComponent } from './dashboard-layout/dashboard-layout.component';
import { DashboardFiltersComponent } from './dashboard-filters/dashboard-filters.component';
import { DashboardMapPlaceholderComponent } from './dashboard-map-placeholder/dashboard-map-placeholder.component';
import { DashboardStatusCardsComponent } from './dashboard-status-cards/dashboard-status-cards.component';

@Component({
  selector: 'app-dashboard-page',
  standalone: true,
  imports: [
    DashboardLayoutComponent,
    DashboardFiltersComponent,
    DashboardMapPlaceholderComponent,
    DashboardStatusCardsComponent,
  ],
  template: `
    <app-dashboard-layout>
      <app-dashboard-filters />
      <div class="dashboard-main__map-wrap">
        <app-dashboard-map-placeholder />
      </div>
      <app-dashboard-status-cards />
    </app-dashboard-layout>
  `,
  styles: [
    `
      .dashboard-main__map-wrap {
        flex: 1;
        min-height: 20rem;
        min-width: 0;
      }

      .dashboard-main__map-wrap app-dashboard-map-placeholder {
        display: block;
        height: 100%;
        min-height: 24rem;
      }

      @media (max-width: 768px) {
        .dashboard-main__map-wrap {
          min-height: 16rem;
        }

        .dashboard-main__map-wrap app-dashboard-map-placeholder {
          min-height: 18rem;
        }
      }

      @media (max-width: 480px) {
        .dashboard-main__map-wrap {
          min-height: 14rem;
        }

        .dashboard-main__map-wrap app-dashboard-map-placeholder {
          min-height: 16rem;
        }
      }
    `,
  ],
})
export class DashboardPageComponent {}