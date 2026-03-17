import { Injectable, signal, computed } from '@angular/core';
import type { NavItem, FilterConfig, StatusCardItem, UserProfile } from '../models';

@Injectable({ providedIn: 'root' })
export class DashboardConfigService {
  private readonly navItems = signal<NavItem[]>([
    { id: 'city-view', label: 'City View', icon: 'building', route: '/dashboard' },
    { id: 'live-data', label: 'Live Data', icon: 'document', route: '/live-data' },
    { id: 'report', label: 'Report', icon: 'chart', route: '/report' },
    { id: 'sync-mode', label: 'Sync & Mode', icon: 'refresh', route: '/sync-mode' },
    { id: 'schedule', label: 'Schedule', icon: 'clock', route: '/schedule' },
    { id: 'alarm-ccms-alert', label: 'Alarm & CCMS Alert', icon: 'bell', route: '/alarm' },
    { id: 'ticket-management', label: 'Ticket Management', icon: 'ticket', route: '/ticket-management' },
    { id: 'asset-configuration', label: 'Asset & Configuration', icon: 'box', route: '/configuration' },
  ]);

  private readonly filters = signal<FilterConfig[]>([
    { id: 'zone', label: 'Zone', placeholder: 'Select Zone', options: [], selectedValue: null },
    { id: 'ward', label: 'Ward', placeholder: 'Select Ward', options: [], selectedValue: null },
    { id: 'street', label: 'Street', placeholder: 'Select Street', options: [], selectedValue: null },
    {
      id: 'device',
      label: 'Device',
      placeholder: 'Select device',
      options: [],
      selectedValue: null,
    },
  ]);

  private readonly statusCards = signal<StatusCardItem[]>([
    { id: 'rtu-total', label: 'RTU total connected', count: 0, indicatorColor: 'red' },
    { id: 'connected', label: 'Connected', count: 0, indicatorColor: 'green' },
    { id: 'alarm', label: 'Alarm', count: 0, indicatorColor: 'yellow' },
    { id: 'non-communicating', label: 'Non communicating', count: 4, indicatorColor: 'orange' },
    { id: 'error-on', label: 'Error ON', count: 0, indicatorColor: 'red' },
    { id: 'non-smart-light', label: 'Non smart light', count: 0, indicatorColor: 'blue' },
  ]);

  private readonly userProfile = signal<UserProfile>({
    id: '1',
    displayName: 'Aman Chawla',
    locationId: 'faridabad',
    locationLabel: 'Faridabad',
    locations: [
      { value: 'faridabad', label: 'Faridabad' },
      { value: 'delhi', label: 'Delhi' },
      { value: 'gurgaon', label: 'Gurgaon' },
    ],
  });

  readonly navItemsList = this.navItems.asReadonly();
  readonly filtersList = this.filters.asReadonly();
  readonly statusCardsList = this.statusCards.asReadonly();
  readonly user = this.userProfile.asReadonly();

  setFilterOptions(filterId: string, options: { value: string; label: string }[]): void {
    this.filters.update((list) =>
      list.map((f) =>
        f.id === filterId ? { ...f, options } : f
      )
    );
  }

  setFilterValue(filterId: string, value: string | null): void {
    this.filters.update((list) =>
      list.map((f) =>
        f.id === filterId ? { ...f, selectedValue: value } : f
      )
    );
  }

  setUserLocation(locationId: string | null, locationLabel: string): void {
    this.userProfile.update((u) => ({ ...u, locationId, locationLabel }));
  }

  setStatusCardCount(cardId: string, count: number): void {
    this.statusCards.update((list) =>
      list.map((c) => (c.id === cardId ? { ...c, count } : c))
    );
  }

  applyFilters(): void {
    // Hook for API: emit or call API with current filter values
    const current = this.filters();
    console.log('Apply filters', current.map((f) => ({ id: f.id, value: f.selectedValue })));
  }
}
