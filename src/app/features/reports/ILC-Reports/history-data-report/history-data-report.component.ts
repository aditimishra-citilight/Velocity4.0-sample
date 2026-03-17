import { Component, OnInit, signal, computed, inject } from '@angular/core';
import { CommonModule, DatePipe, DecimalPipe } from '@angular/common';
import { ReportService, type HistoryDataRow } from '../../../../core/services/report.service';

const PAGE_SIZE_OPTIONS = [10, 20, 30, 40, 50, 100];

@Component({
  selector: 'app-history-data-report',
  standalone: true,
  imports: [CommonModule, DecimalPipe],
  template: `
    <div class="history-report">
      <div class="history-report__toolbar">
        <button type="button" class="history-report__btn" (click)="exportToExcel()">
          Export to Excel
        </button>
        <div class="history-report__search">
          <input
            type="text"
            class="history-report__search-input"
            placeholder="Search by luminaire"
            [value]="searchTerm()"
            (input)="onSearch($event)"
          />
          <span class="history-report__search-icon" aria-hidden="true">&#128269;</span>
        </div>
      </div>

      <div class="history-report__table-wrap">
        <table class="history-report__table">
          <thead>
            <tr>
              <th>Luminaire</th>
              <th>DevEUI</th>
              <th>Last update</th>
              <th>Voltage (V)</th>
              <th>Current (A)</th>
              <th>Power (W)</th>
              <th>Power Factor</th>
              <th>RSSI</th>
              <th>LUX</th>
              <th>PWM</th>
              <th>Temperature (°C)</th>
              <th>Total Active Energy</th>
              <th>Total Reactive Energy</th>
              <th>Regulation profile</th>
              <th>Firmware version</th>
            </tr>
          </thead>
          <tbody>
            @if (loading()) {
              <tr>
                <td colspan="15" class="history-report__loading">Loading…</td>
              </tr>
            } @else if (paginatedRows().length === 0) {
              <tr>
                <td colspan="15" class="history-report__empty">No data. The table is ready; data will appear when the API is connected.</td>
              </tr>
            } @else {
              @for (row of paginatedRows(); track row.moongoId || row.luminaireId + row.deveui; let i = $index) {
                <tr>
                  <td>{{ row.luminaireId }}</td>
                  <td>{{ row.deveui }}</td>
                  <td>{{ formatDate(row.lasUpdate) }}</td>
                  <td>{{ row.voltage }}</td>
                  <td>{{ row.current }}</td>
                  <td>{{ row.power != null ? (row.power | number:'1.2-2') : '' }}</td>
                  <td>{{ row.pf }}</td>
                  <td>{{ row.rssi }}</td>
                  <td>{{ row.lux }}</td>
                  <td>{{ row.pwm }}</td>
                  <td>{{ row.temperature }}</td>
                  <td>{{ row.total_Active_Energy }}</td>
                  <td>{{ row.total_Rective_Energy }}</td>
                  <td>{{ row.regulation_profile }}</td>
                  <td>{{ row.firmware_Version }}</td>
                </tr>
              }
            }
          </tbody>
        </table>
      </div>

      @if (filteredRows().length > 0 && !loading()) {
        <div class="history-report__pager">
          <span class="history-report__pager-label">
            Showing {{ firstRowIndex() + 1 }} to {{ lastRowIndex() }} of {{ filteredRows().length }}
          </span>
          <div class="history-report__pager-controls">
            <button
              type="button"
              class="history-report__pager-btn"
              [disabled]="currentPage() <= 1"
              (click)="setPage(currentPage() - 1)"
            >
              Previous
            </button>
            <span class="history-report__pager-page">Page {{ currentPage() }} of {{ totalPages() }}</span>
            <button
              type="button"
              class="history-report__pager-btn"
              [disabled]="currentPage() >= totalPages()"
              (click)="setPage(currentPage() + 1)"
            >
              Next
            </button>
          </div>
          <select
            class="history-report__page-size"
            [value]="pageSize()"
            (change)="onPageSizeChange($event)"
          >
            @for (size of pageSizeOptions; track size) {
              <option [value]="size">{{ size }}</option>
            }
          </select>
        </div>
      }
    </div>
  `,
  styles: [
    `
      :host {
        display: flex;
        flex-direction: column;
        flex: 1;
        min-height: 0;
        overflow: hidden;
      }

      .history-report {
        display: flex;
        flex-direction: column;
        flex: 1;
        min-height: 0;
        margin-top: 0;
        background: #faf9f8;
        border: none;
        border-radius: 0;
        padding: 0.6rem 0.75rem;
        box-shadow: none;
      }

      .history-report__toolbar {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 0.5rem;
        margin-bottom: 0.5rem;
        flex-shrink: 0;
        padding: 0.35rem 0.5rem;
        border-radius: 0.375rem;
        background: linear-gradient(180deg, #BED1EE 0%, rgba(190, 209, 238, 0.5) 100%);
        border: 1px solid #D1CBCB;
      }

      .history-report__btn {
        padding: 0.35rem 0.7rem;
        font-size: 0.74rem;
        font-weight: 600;
        color: #2d2a26;
        background: #fff;
        border: 1px solid #8FA7CC;
        border-radius: 0.375rem;
        cursor: pointer;
        transition: background 0.2s, border-color 0.2s, box-shadow 0.2s;
      }

      .history-report__btn:hover {
        background: rgba(143, 167, 204, 0.2);
        border-color: #6b8bb8;
      }

      .history-report__search {
        display: flex;
        align-items: center;
        border: 1px solid #D1CBCB;
        border-radius: 0.375rem;
        background: #fff;
        padding: 0.25rem 0.5rem;
      }

      .history-report__search-input {
        border: none;
        outline: none;
        font-size: 0.75rem;
        min-width: 9rem;
        color: #2d2a26;
      }

      .history-report__search-icon {
        font-size: 0.8rem;
        color: #BABABA;
      }

      .history-report__table-wrap {
        flex: 1;
        min-height: 0;
        overflow: auto;
        overflow-x: auto;
        -webkit-overflow-scrolling: touch;
        overscroll-behavior: contain;
      }

      .history-report__table {
        width: 100%;
        border-collapse: collapse;
        font-size: 0.7rem;
        min-width: 960px;
      }

      @media (max-width: 768px) {
        .history-report {
          padding: 0.4rem 0.5rem;
        }
        .history-report__table-wrap {
          min-height: 12rem;
          -webkit-overflow-scrolling: touch;
          overflow-x: auto;
          overflow-y: auto;
        }
        .history-report__table {
          font-size: 0.65rem;
          min-width: 800px;
        }
        .history-report__table th,
        .history-report__table td {
          padding: 0.3rem 0.35rem;
        }
        .history-report__toolbar {
          flex-wrap: wrap;
          gap: 0.35rem;
        }
        .history-report__search-input {
          min-width: 7rem;
        }
        .history-report__pager {
          gap: 0.5rem;
          font-size: 0.7rem;
        }
      }

      @media (max-width: 480px) {
        .history-report__table-wrap {
          min-height: 10rem;
        }
      }

      .history-report__table thead {
        background: linear-gradient(180deg, #8FA7CC 0%, #7a96bd 100%);
        color: #fff;
      }

      .history-report__table th,
      .history-report__table td {
        padding: 0.38rem 0.5rem;
        border-bottom: 1px solid #D1CBCB;
        border-right: 1px solid rgba(209, 203, 203, 0.7);
        text-align: left;
        vertical-align: middle;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .history-report__table th:last-child,
      .history-report__table td:last-child {
        border-right: none;
      }

      /* Numeric columns (Voltage through Total Reactive Energy) right-aligned */
      .history-report__table th:nth-child(n+4):nth-child(-n+13),
      .history-report__table td:nth-child(n+4):nth-child(-n+13) {
        text-align: right;
      }

      .history-report__table tbody tr:nth-child(even) {
        background: rgba(190, 209, 238, 0.12);
      }

      .history-report__table tbody tr:hover {
        background: rgba(196, 184, 163, 0.15);
      }

      .history-report__loading,
      .history-report__empty {
        text-align: center;
        color: #5c5650;
        padding: 1rem !important;
      }

      .history-report__pager {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: 0.75rem;
        margin-top: 0.5rem;
        padding-top: 0.5rem;
        border-top: 1px solid #D1CBCB;
        font-size: 0.75rem;
        flex-shrink: 0;
      }

      .history-report__pager-label {
        color: #5c5650;
      }

      .history-report__pager-controls {
        display: flex;
        align-items: center;
        gap: 0.5rem;
      }

      .history-report__pager-btn {
        padding: 0.28rem 0.55rem;
        font-size: 0.72rem;
        font-weight: 500;
        border: 1px solid #D1CBCB;
        border-radius: 0.375rem;
        background: #fff;
        cursor: pointer;
        color: #2d2a26;
        transition: background 0.2s, border-color 0.2s;
      }

      .history-report__pager-btn:disabled {
        opacity: 0.5;
        cursor: not-allowed;
      }

      .history-report__pager-btn:not(:disabled):hover {
        background: rgba(190, 209, 238, 0.4);
        border-color: #8FA7CC;
      }

      .history-report__pager-page {
        color: #5c5650;
      }

      .history-report__page-size {
        padding: 0.25rem 0.5rem;
        font-size: 0.72rem;
        border: 1px solid #D1CBCB;
        border-radius: 0.375rem;
        background: #fff;
        color: #2d2a26;
      }
    `,
  ],
})
export class HistoryDataReportComponent implements OnInit {
  readonly pageSizeOptions = PAGE_SIZE_OPTIONS;

  readonly data = signal<HistoryDataRow[]>([]);
  readonly loading = signal(false);
  readonly searchTerm = signal('');
  readonly pageSize = signal(10);
  readonly currentPage = signal(1);

  private readonly reportService = inject(ReportService);
  private readonly datePipe = new DatePipe('en-US');

  readonly filteredRows = computed(() => {
    const list = this.data();
    const term = this.searchTerm().trim().toLowerCase();
    if (!term) return list;
    return list.filter(
      (r) =>
        (r.luminaireId ?? '').toLowerCase().includes(term) ||
        (r.deveui ?? '').toLowerCase().includes(term)
    );
  });

  readonly totalPages = computed(() => {
    const total = this.filteredRows().length;
    const size = this.pageSize();
    return size <= 0 ? 1 : Math.max(1, Math.ceil(total / size));
  });

  readonly firstRowIndex = computed(() => (this.currentPage() - 1) * this.pageSize());
  readonly lastRowIndex = computed(() => {
    const first = this.firstRowIndex();
    const size = this.pageSize();
    const total = this.filteredRows().length;
    return Math.min(first + size, total);
  });

  readonly paginatedRows = computed(() => {
    const list = this.filteredRows();
    const first = this.firstRowIndex();
    const size = this.pageSize();
    return list.slice(first, first + size);
  });

  ngOnInit(): void {
    this.loadData();
  }

  loadData(): void {
    this.loading.set(true);
    this.reportService.getHistoryData(null).subscribe({
      next: (rows) => {
        this.data.set(rows ?? []);
        this.loading.set(false);
        this.currentPage.set(1);
      },
      error: () => {
        this.loading.set(false);
        this.data.set([]);
      },
    });
  }

  onSearch(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.searchTerm.set(input?.value ?? '');
    this.currentPage.set(1);
  }

  setPage(page: number): void {
    const max = this.totalPages();
    this.currentPage.set(Math.max(1, Math.min(page, max)));
  }

  onPageSizeChange(event: Event): void {
    const select = event.target as HTMLSelectElement;
    const size = Number(select?.value) || 10;
    this.pageSize.set(size);
    this.currentPage.set(1);
  }

  formatDate(value: string | null | undefined): string {
    if (value == null || value === '') return '';
    const d = this.parseDateString(value);
    return this.datePipe.transform(d, 'dd/MM/yyyy HH:mm:ss') ?? value;
  }

  private parseDateString(dateStr: string): Date {
    const parts = dateStr.split(/[/\s-]/);
    const timePart = dateStr.match(/\d{1,2}:\d{1,2}(?::\d{1,2})?/);
    if (parts.length >= 3) {
      const day = parseInt(parts[0], 10);
      const month = parseInt(parts[1], 10) - 1;
      const year = parseInt(parts[2], 10);
      let hours = 0, minutes = 0, seconds = 0;
      if (timePart) {
        const [h, m, s] = timePart[0].split(':').map(Number);
        hours = h; minutes = m; seconds = s ?? 0;
      }
      return new Date(year, month, day, hours, minutes, seconds);
    }
    return new Date(dateStr);
  }

  exportToExcel(): void {
    const rows = this.filteredRows();
    const headers = [
      'Luminaire', 'DevEUI', 'Last update', 'Voltage (V)', 'Current (A)', 'Power (W)',
      'Power Factor', 'RSSI', 'LUX', 'PWM', 'Temperature (°C)', 'Total Active Energy',
      'Total Reactive Energy', 'Regulation profile', 'Firmware version',
    ];
    const csvRows = [headers.join(',')];
    for (const r of rows) {
      const cells = [
        r.luminaireId ?? '',
        r.deveui ?? '',
        this.formatDate(r.lasUpdate),
        r.voltage ?? '',
        r.current ?? '',
        r.power ?? '',
        r.pf ?? '',
        r.rssi ?? '',
        r.lux ?? '',
        r.pwm ?? '',
        r.temperature ?? '',
        r.total_Active_Energy ?? '',
        r.total_Rective_Energy ?? '',
        String(r.regulation_profile ?? ''),
        String(r.firmware_Version ?? ''),
      ].map((c) => `"${String(c).replace(/"/g, '""')}"`);
      csvRows.push(cells.join(','));
    }
    const blob = new Blob(['\uFEFF' + csvRows.join('\r\n')], { type: 'text/csv;charset=utf-8;' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'History_Data_Report.csv';
    a.click();
    URL.revokeObjectURL(a.href);
  }
}
