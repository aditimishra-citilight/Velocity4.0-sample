import { Component, inject } from '@angular/core';
import { DashboardConfigService } from '../../../core/services/dashboard-config.service';
import { ActionButtonComponent } from '../../../shared/components/action-button/action-button.component';
import { DropdownSelectComponent, type DropdownOption } from '../../../shared/components/dropdown-select/dropdown-select.component';

@Component({
  selector: 'app-dashboard-filters',
  standalone: true,
  imports: [ActionButtonComponent, DropdownSelectComponent],
  templateUrl: './dashboard-filters.component.html',
  styleUrl: './dashboard-filters.component.css',
})
export class DashboardFiltersComponent {
  private readonly config = inject(DashboardConfigService);

  readonly filters = this.config.filtersList;

  onFilterChange(filterId: string, value: string | null): void {
    this.config.setFilterValue(filterId, value);
  }

  onApply(): void {
    this.config.applyFilters();
  }
}
