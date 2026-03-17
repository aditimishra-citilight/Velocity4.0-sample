import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { DashboardConfigService } from '../../../core/services/dashboard-config.service';
import { AuthService } from '../../../core/services/auth.service';
import { ActionButtonComponent } from '../../../shared/components/action-button/action-button.component';
import { DropdownSelectComponent } from '../../../shared/components/dropdown-select/dropdown-select.component';

@Component({
  selector: 'app-dashboard-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, ActionButtonComponent, DropdownSelectComponent],
  templateUrl: './dashboard-sidebar.component.html',
  styleUrl: './dashboard-sidebar.component.css',
})
export class DashboardSidebarComponent {
  private readonly config = inject(DashboardConfigService);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);

  readonly navItems = this.config.navItemsList;
  readonly user = this.config.user;

  onLocationChange(value: string | null): void {
    const u = this.user();
    const loc = u.locations.find((l) => l.value === value);
    this.config.setUserLocation(value ?? null, loc?.label ?? '');
  }

  onLogout(): void {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
