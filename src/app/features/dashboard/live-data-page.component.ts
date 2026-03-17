import { Component, computed, inject } from '@angular/core';
import { DashboardLayoutComponent } from './dashboard-layout/dashboard-layout.component';
import { DashboardFiltersComponent } from './dashboard-filters/dashboard-filters.component';
import { DashboardConfigService } from '../../core/services/dashboard-config.service';

@Component({
  selector: 'app-live-data-page',
  standalone: true,
  imports: [
    DashboardLayoutComponent,
    DashboardFiltersComponent,
  ],
  template: `
    <div class="live-page">
    <app-dashboard-layout>
      <section class="live-kpis" aria-label="Live data summary cards">
        <article class="live-kpi-card">
          <p class="live-kpi-card__label">Connected Devices</p>
          <p class="live-kpi-card__value">120</p>
        </article>
        <article class="live-kpi-card live-kpi-card--warning">
          <p class="live-kpi-card__label">Offline</p>
          <p class="live-kpi-card__value">7</p>
        </article>
        <article class="live-kpi-card">
          <p class="live-kpi-card__label">Lights ON</p>
          <p class="live-kpi-card__value">96</p>
        </article>
        <article class="live-kpi-card">
          <p class="live-kpi-card__label">Power</p>
          <p class="live-kpi-card__value">2.3 kW</p>
        </article>
      </section>

      <section class="live-charts" aria-label="Live data charts">
        <article class="live-charts__card">
          <header class="live-charts__card-header">
            <h2 class="live-charts__title">Device Status Chart</h2>
            <p class="live-charts__subtitle">Sample pie chart layout</p>
          </header>
          <div class="live-charts__body live-charts__body--pie">
            <div class="pie-demo" aria-hidden="true">
              <div class="pie-demo__chart"></div>
              <div class="pie-demo__legend">
                <div class="pie-demo__legend-item">
                  <span class="pie-demo__swatch pie-demo__swatch--green"></span>
                  <span class="pie-demo__legend-label">Connected</span>
                </div>
                <div class="pie-demo__legend-item">
                  <span class="pie-demo__swatch pie-demo__swatch--blue"></span>
                  <span class="pie-demo__legend-label">Warning</span>
                </div>
                <div class="pie-demo__legend-item">
                  <span class="pie-demo__swatch pie-demo__swatch--amber"></span>
                  <span class="pie-demo__legend-label">Offline</span>
                </div>
              </div>
            </div>
          </div>
        </article>

        <article class="live-charts__card">
          <header class="live-charts__card-header">
            <h2 class="live-charts__title">Voltage Trend Chart</h2>
            <p class="live-charts__subtitle">Sample trend layout</p>
          </header>
          <div class="live-charts__body live-charts__body--trend">
            <div class="trend-bars" aria-hidden="true">
              <span class="trend-bars__bar trend-bars__bar--1"></span>
              <span class="trend-bars__bar trend-bars__bar--2"></span>
              <span class="trend-bars__bar trend-bars__bar--3"></span>
              <span class="trend-bars__bar trend-bars__bar--4"></span>
            </div>
            <span class="trend-line" aria-hidden="true"></span>
          </div>
        </article>
      </section>

      <section class="live-filters" aria-label="Device filters and actions">
        <div class="live-filters__left">
          <app-dashboard-filters />
        </div>
        <div class="live-filters__right">
          <button type="button" class="live-btn live-btn--ghost">
            Export to Excel
          </button>
          <div class="live-search">
            <input
              type="text"
              class="live-search__input"
              placeholder="Search luminaire"
            />
            <button type="button" class="live-search__icon-btn" aria-label="Search">
              🔍
            </button>
          </div>
        </div>
      </section>

      <section class="live-table" aria-label="Device telemetry table">
        @if (deviceType() === 'ILC') {
          <div class="live-table__scroll">
            <table class="live-table__table">
              <thead>
                <tr>
                  <th>Luminaire</th>
                  <th>DevEUI</th>
                  <th>Status</th>
                  <th>Last update</th>
                  <th>Voltage (V)</th>
                  <th>Current (A)</th>
                  <th>Power (W)</th>
                  <th>Power Factor</th>
                  <th>Temperature (°C)</th>
                  <th>Location</th>
                  <th>PWM</th>
                  <th>Relay Status</th>
                  <th>Schedule Name</th>
                  <th>RSSI</th>
                  <th>Total Active Energy</th>
                  <th>Total Rective Energy</th>
                  <th>Regulation Profile</th>
                  <th>Fixture Wattage</th>
                  <th>Pole No</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Main Street‑001</td>
                  <td>70B3D57ED0000001</td>
                  <td>Online</td>
                  <td>2026‑03‑13 10:45</td>
                  <td>230 V</td>
                  <td>1.2 A</td>
                  <td>120 W</td>
                  <td>0.96</td>
                  <td>32 °C</td>
                  <td>Pole‑12, Sector‑A</td>
                  <td>80 %</td>
                  <td>Closed</td>
                  <td>Evening Profile</td>
                  <td>-78 dBm</td>
                  <td>12.4 kWh</td>
                  <td>1.3 kVArh</td>
                  <td>Profile‑A</td>
                  <td>120 W</td>
                  <td>12</td>
                </tr>
              </tbody>
            </table>
          </div>
        } @else if (deviceType() === 'CCMS') {
          <div class="live-table__scroll">
            <table class="live-table__table">
              <thead>
                <tr>
                  <th>CCMS No.</th>
                  <th>Module ID</th>
                  <th>Status</th>
                  <th>Last Comm</th>
                  <th>Total Lights</th>
                  <th>R Phase PF</th>
                  <th>R Phase Current</th>
                  <th>R Phase Voltage</th>
                  <th>B Phase Voltage</th>
                  <th>Non Operational Lights</th>
                  <th>Y Phase Current</th>
                  <th>B Phase PF</th>
                  <th>Y Phase PF</th>
                  <th>Light Count</th>
                  <th>B Phase Current</th>
                  <th>Y Phase Voltage</th>
                  <th>B Phase Power</th>
                  <th>R Phase Power</th>
                  <th>Operational Lights</th>
                  <th>Y Phase Power</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>CCMS‑001</td>
                  <td>MOD‑C1</td>
                  <td>Online</td>
                  <td>2026‑03‑13 10:45</td>
                  <td>64</td>
                  <td>0.96</td>
                  <td>12 A</td>
                  <td>230 V</td>
                  <td>231 V</td>
                  <td>2</td>
                  <td>11.5 A</td>
                  <td>0.95</td>
                  <td>0.94</td>
                  <td>62</td>
                  <td>11.8 A</td>
                  <td>229 V</td>
                  <td>4.5 kW</td>
                  <td>4.7 kW</td>
                  <td>62</td>
                  <td>4.3 kW</td>
                </tr>
              </tbody>
            </table>
          </div>
        }
      </section>
    </app-dashboard-layout>
    </div>
  `,
  styles: [
    `
      :host {
        display: block;
        height: 100%;
      }

      .live-page {
        max-width: 1320px;
        margin: 0 auto;
      }

      .live-kpis {
        display: grid;
        grid-template-columns: repeat(4, minmax(0, 1fr));
        gap: 0.9rem;
        margin-bottom: 1rem;
      }

      .live-kpi-card {
        background: linear-gradient(135deg, #ffffff 0%, rgba(190, 209, 238, 0.12) 100%);
        border-radius: var(--theme-radius, 0.5rem);
        padding: 0.8rem 1rem;
        border: 1px solid var(--theme-warm-gray, #D1CBCB);
        box-shadow: var(--theme-shadow, 0 2px 8px rgba(143, 167, 204, 0.12));
        display: flex;
        flex-direction: column;
        gap: 0.3rem;
      }

      .live-kpi-card__label {
        margin: 0;
        font-size: 0.75rem;
        text-transform: uppercase;
        letter-spacing: 0.12em;
        color: var(--theme-muted, #5c5650);
      }

      .live-kpi-card__value {
        margin: 0;
        font-size: 1.3rem;
        font-weight: 600;
        color: var(--theme-text, #2d2a26);
      }

      .live-kpi-card--warning .live-kpi-card__value {
        color: var(--status-red);
      }

      .live-charts {
        display: grid;
        grid-template-columns: minmax(0, 1.1fr) minmax(0, 1.4fr);
        gap: 1rem;
        margin-bottom: 1rem;
      }

      .live-charts__card {
        background: #ffffff;
        border-radius: var(--theme-radius);
        padding: 0.9rem 1rem 1rem;
        border: 1px solid var(--theme-warm-gray);
        box-shadow: var(--theme-shadow);
        display: flex;
        flex-direction: column;
        gap: 0.6rem;
      }

      .live-charts__card-header {
        display: flex;
        flex-direction: column;
        gap: 0.2rem;
      }

      .live-charts__title {
        margin: 0;
        font-size: 0.9rem;
        font-weight: 600;
        color: var(--theme-text);
      }

      .live-charts__subtitle {
        margin: 0;
        font-size: 0.75rem;
        color: var(--theme-muted);
      }

      .live-charts__body {
        flex: 1;
        min-height: 9rem;
        border-radius: var(--theme-radius-sm);
        position: relative;
        overflow: hidden;
      }

      .live-charts__body--pie {
        background: linear-gradient(180deg, var(--theme-lavender) 0%, rgba(190, 209, 238, 0.35) 100%);
        border: 1px dashed var(--theme-blue);
        padding: 0.9rem 1.1rem;
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 1.2rem;
      }

      .pie-demo {
        display: flex;
        align-items: center;
        justify-content: space-between;
        width: 100%;
        gap: 1.5rem;
      }

      .pie-demo__chart {
        width: 5.2rem;
        height: 5.2rem;
        border-radius: 50%;
        background-image: conic-gradient(
          var(--status-green) 0 38%,
          var(--theme-blue) 38% 65%,
          var(--theme-tan) 65% 100%
        );
        box-shadow: 0 4px 12px rgba(143, 167, 204, 0.35);
      }

      .pie-demo__legend {
        display: flex;
        flex-direction: column;
        gap: 0.3rem;
      }

      .pie-demo__legend-item {
        display: flex;
        align-items: center;
        gap: 0.4rem;
        font-size: 0.7rem;
        color: var(--theme-text);
      }

      .pie-demo__swatch {
        width: 0.75rem;
        height: 0.75rem;
        border-radius: 0.25rem;
      }

      .pie-demo__swatch--green {
        background: var(--status-green);
      }

      .pie-demo__swatch--blue {
        background: var(--theme-blue);
      }

      .pie-demo__swatch--amber {
        background: var(--theme-tan);
      }

      .pie-demo__legend-label {
        opacity: 0.9;
      }

      .live-charts__body--trend {
        background: linear-gradient(180deg, var(--theme-lavender) 0%, rgba(190, 209, 238, 0.25) 100%);
        border: 1px dashed var(--theme-blue);
        padding: 1rem 1.25rem;
        display: flex;
        align-items: flex-end;
      }

      .trend-bars {
        position: relative;
        display: flex;
        gap: 0.6rem;
        width: 100%;
        align-items: flex-end;
      }

      .trend-bars__bar {
        flex: 1;
        border-radius: var(--theme-radius-sm);
        background: linear-gradient(180deg, var(--theme-blue) 0%, var(--theme-blue-dark) 100%);
        box-shadow: 0 4px 12px rgba(143, 167, 204, 0.35);
      }

      .trend-bars__bar--1 {
        height: 45%;
      }

      .trend-bars__bar--2 {
        height: 60%;
      }

      .trend-bars__bar--3 {
        height: 75%;
      }

      .trend-bars__bar--4 {
        height: 88%;
      }

      .trend-line {
        position: absolute;
        inset: 1.2rem 1.25rem auto 1.25rem;
        height: 0.125rem;
        background: linear-gradient(90deg, rgba(143, 167, 204, 0.3), var(--theme-blue));
        transform-origin: left center;
        transform: skewY(-12deg);
        border-radius: 999px;
      }

      .live-filters {
        display: flex;
        flex-wrap: nowrap;
        justify-content: space-between;
        align-items: center;
        gap: 0.5rem;
        margin-top: 0.5rem;
        padding: 0.35rem 0.5rem;
        border-radius: var(--theme-radius);
        background: linear-gradient(180deg, var(--theme-lavender) 0%, rgba(190, 209, 238, 0.4) 100%);
        border: 1px solid var(--theme-warm-gray);
        box-shadow: 0 1px 3px rgba(196, 184, 163, 0.15);
        min-width: 0;
      }

      .live-filters__left {
        flex: 1;
        min-width: 0;
      }

      .live-filters__right {
        display: flex;
        flex-wrap: nowrap;
        gap: 0.4rem;
        align-items: center;
        flex-shrink: 0;
      }

      .live-btn {
        border-radius: var(--theme-radius-sm);
        padding: 0.28rem 0.6rem;
        font-size: 0.72rem;
        border: 1px solid transparent;
        cursor: pointer;
        white-space: nowrap;
        transition: background 0.2s ease, color 0.2s ease, box-shadow 0.2s ease,
          transform 0.1s ease, border-color 0.2s ease;
      }

      .live-btn--ghost {
        background: #ffffff;
        border-color: var(--theme-blue);
        color: var(--theme-blue-dark);
      }

      .live-btn--ghost:hover {
        background: rgba(190, 209, 238, 0.4);
        box-shadow: var(--theme-shadow);
        transform: translateY(-1px);
      }

      .live-btn--primary {
        background: linear-gradient(180deg, var(--theme-blue) 0%, var(--theme-blue-dark) 100%);
        color: #ffffff;
        box-shadow: 0 2px 6px rgba(143, 167, 204, 0.4);
      }

      .live-btn--primary:hover {
        filter: brightness(1.03);
        transform: translateY(-1px);
      }

      .live-search {
        display: flex;
        align-items: center;
        gap: 0.2rem;
        padding: 0.2rem 0.35rem;
        border-radius: var(--theme-radius-sm);
        border: 1px solid var(--theme-warm-gray);
        background: #ffffff;
        box-shadow: 0 1px 2px rgba(143, 167, 204, 0.1);
      }

      .live-search__input {
        border: none;
        outline: none;
        font-size: 0.72rem;
        padding: 0.1rem 0.2rem;
        min-width: 6rem;
        color: var(--theme-text);
      }

      .live-search__input::placeholder {
        color: var(--theme-gray);
      }

      .live-search__icon-btn {
        border: none;
        background: transparent;
        cursor: pointer;
        font-size: 0.8rem;
        line-height: 1;
        padding: 0;
      }

      .live-table {
        margin-top: 0.9rem;
        background: #ffffff;
        border-radius: var(--theme-radius);
        border: 1px solid #D1CBCB;
        box-shadow: var(--theme-shadow);
        padding: 0.6rem 0.75rem 0.75rem;
      }

      .live-table__title-row {
        display: flex;
        flex-wrap: wrap;
        align-items: baseline;
        justify-content: space-between;
        gap: 0.5rem;
        margin-bottom: 0.5rem;
      }

      .live-table__title {
        margin: 0;
        font-size: 0.9rem;
        font-weight: 600;
        color: var(--theme-text);
      }

      .live-table__subtitle {
        font-size: 0.75rem;
        color: var(--theme-muted);
      }

      .live-table__scroll {
        overflow-x: auto;
        -webkit-overflow-scrolling: touch;
      }

      .live-table__table {
        width: 100%;
        border-collapse: collapse;
        font-size: 0.7rem;
        min-width: 960px;
      }

      .live-table__table thead {
        background: linear-gradient(180deg, #8FA7CC 0%, #7a96bd 100%);
        color: #fff;
      }

      .live-table__table th,
      .live-table__table td {
        padding: 0.38rem 0.5rem;
        border-bottom: 1px solid #D1CBCB;
        border-right: 1px solid rgba(209, 203, 203, 0.7);
        text-align: left;
        vertical-align: middle;
        white-space: nowrap;
        overflow: hidden;
        text-overflow: ellipsis;
      }

      .live-table__table th:last-child,
      .live-table__table td:last-child {
        border-right: none;
      }

      .live-table__table th {
        font-weight: 600;
        color: #fff;
      }

      /* Numeric columns (Voltage onwards) right-aligned – same as report */
      .live-table__table th:nth-child(n+5),
      .live-table__table td:nth-child(n+5) {
        text-align: right;
      }

      .live-table__table tbody tr:nth-child(even) {
        background: rgba(190, 209, 238, 0.12);
      }

      .live-table__table tbody tr:hover {
        background: rgba(196, 184, 163, 0.15);
      }

      @media (max-width: 1024px) {
        .live-kpis {
          grid-template-columns: repeat(2, minmax(0, 1fr));
        }

        .live-charts {
          grid-template-columns: 1fr;
        }
      }

      @media (max-width: 768px) {
        .live-kpis {
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 0.6rem;
          margin-bottom: 0.6rem;
        }

        .live-charts {
          gap: 0.7rem;
          margin-bottom: 0.7rem;
        }

        .live-filters {
          flex-direction: column;
          align-items: stretch;
          gap: 0.5rem;
        }

        .live-filters__right {
          justify-content: flex-start;
        }
      }

      @media (max-width: 480px) {
        .live-kpis {
          grid-template-columns: minmax(0, 1fr);
        }

        .live-btn {
          width: 100%;
          justify-content: center;
        }

        .live-filters__right {
          flex-direction: column;
        }
      }
    `,
  ],
})
export class LiveDataPageComponent {
  private readonly config = inject(DashboardConfigService);

  readonly deviceType = computed(() => {
    const filters = this.config.filtersList();
    const deviceFilter = filters.find((f) => f.id === 'device');
    return deviceFilter?.selectedValue ?? 'ILC';
  });
}
