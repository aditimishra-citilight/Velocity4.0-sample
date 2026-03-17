import { Injectable } from '@angular/core';
import { Observable, of } from 'rxjs';

export interface HistoryDataFilter {
  wardName?: string[];
  zoneName?: string[];
  streetName?: string[];
}

export interface HistoryDataRow {
  moongoId?: string;
  luminaireId: string;
  deveui: string;
  lasUpdate: string;
  voltage?: number;
  current?: number;
  power?: number;
  pf?: number;
  rssi?: number;
  lux?: number;
  pwm?: number;
  temperature?: number;
  total_Active_Energy?: number;
  total_Rective_Energy?: number;
  regulation_profile?: string | number;
  firmware_Version?: string | number;
}

/** Static mock data. When integrating API, remove this and use http.get<HistoryDataRow[]>(...). */
function getStaticHistoryData(): HistoryDataRow[] {
  const now = new Date();
  const fmt = (d: Date) =>
    `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()} ${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}:${String(d.getSeconds()).padStart(2, '0')}`;
  const rows: HistoryDataRow[] = [];
  for (let i = 1; i <= 24; i++) {
    const t = new Date(now.getTime() - i * 3600000);
    rows.push({
      moongoId: `mock-${i}`,
      luminaireId: `LUM-${1000 + i}`,
      deveui: `70B3D5${String(i).padStart(2, '0')}00${String(100 + i).padStart(3, '0')}`,
      lasUpdate: fmt(t),
      voltage: 220 + (i % 10),
      current: 0.15 + (i % 5) * 0.02,
      power: 32 + (i % 8),
      pf: 0.92 + (i % 7) * 0.01,
      rssi: -85 - (i % 15),
      lux: 50 + i * 2,
      pwm: 80 + (i % 20),
      temperature: 38 + (i % 6),
      total_Active_Energy: 1200 + i * 50,
      total_Rective_Energy: 80 + i * 2,
      regulation_profile: `Profile-${(i % 3) + 1}`,
      firmware_Version: `1.${i % 5}.${i % 10}`,
    });
  }
  return rows;
}

@Injectable({ providedIn: 'root' })
export class ReportService {
  /**
   * Returns ILC history data. Currently static. When integrating API replace with:
   * return this.http.get<HistoryDataRow[]>('/api/reports/history', { params: ... });
   */
  getHistoryData(filterData: HistoryDataFilter | null = null): Observable<HistoryDataRow[]> {
    return of(getStaticHistoryData());
  }
}
