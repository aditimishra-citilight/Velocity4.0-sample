import { Component } from '@angular/core';
import { DashboardFiltersComponent } from '../dashboard-filters/dashboard-filters.component';
import { DashboardMapPlaceholderComponent } from '../dashboard-map-placeholder/dashboard-map-placeholder.component';
import { DashboardStatusCardsComponent } from '../dashboard-status-cards/dashboard-status-cards.component';

@Component({
  selector: 'app-city-view-page',
  standalone: true,
  imports: [
    DashboardFiltersComponent,
    DashboardMapPlaceholderComponent,
    DashboardStatusCardsComponent,
  ],
  template: `
    <app-dashboard-filters />
    <div class="city-view__map-wrap">
      <app-dashboard-map-placeholder />
    </div>
    <app-dashboard-status-cards />
  `,
  styles: [
    `
      :host {
        display: flex;
        flex-direction: column;
        flex: 1;
        min-height: 0;
      }
      .city-view__map-wrap {
        flex: 1;
        min-height: 20rem;
        min-width: 0;
      }
      .city-view__map-wrap app-dashboard-map-placeholder {
        display: block;
        height: 100%;
        min-height: 24rem;
      }
      @media (max-width: 768px) {
        .city-view__map-wrap {
          min-height: 16rem;
        }
        .city-view__map-wrap app-dashboard-map-placeholder {
          min-height: 18rem;
        }
      }
      @media (max-width: 480px) {
        .city-view__map-wrap {
          min-height: 14rem;
        }
        .city-view__map-wrap app-dashboard-map-placeholder {
          min-height: 16rem;
        }
      }
    `,
  ],
})
export class CityViewPageComponent {}
