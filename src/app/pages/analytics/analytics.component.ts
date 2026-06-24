import { Component, OnInit, OnDestroy, inject, computed, signal } from '@angular/core'
import { CommonModule } from '@angular/common'
import { DeviceService } from '../../services/device.service'
import { BadgeComponent } from '../../components/common/badge.component'
import { getRxClass } from '../../models/device.model'

@Component({
  selector: 'app-analytics',
  standalone: true,
  imports: [CommonModule, BadgeComponent],
  template: `
    <div class="space-y-4">
      <div class="page-hdr">
        <div>
          <div class="page-title">Analytics & Trends</div>
          <div class="page-subtitle">Multi-device Rx Power deep analysis</div>
        </div>
        <div class="flex gap-1">
          @for (t of ['1H','6H','24H','ALL']; track t) {
            <button class="filter-tab" [class.active]="timeRange() === t"
                    (click)="timeRange.set(t)">{{ t }}</button>
          }
        </div>
      </div>

      <!-- Trend SVG Chart -->
      <div class="card">
        <div class="card-header">
          <div>
            <div class="card-title">Rx Power Trend — Multi Device</div>
            <div class="text-[10px] mt-0.5" style="color:var(--text-muted)">
              Optical receive power (dBm) — FIFO 30 points
            </div>
          </div>
        </div>
        <div class="overflow-x-auto">
          <svg width="100%" height="220" style="display:block;min-width:500px">
            <!-- Grid -->
            @for (line of gridLines; track line.y) {
              <line [attr.x1]="48" [attr.y1]="line.y" x2="98%" [attr.y2]="line.y"
                    stroke="rgba(200,195,170,0.07)" stroke-width="1" stroke-dasharray="3"/>
              <text [attr.x]="44" [attr.y]="line.y + 4" fill="var(--text-muted)"
                    font-size="8" font-family="Space Mono" text-anchor="end">
                {{ line.label }} dBm
              </text>
            }
            <!-- Threshold lines -->
            <line x1="48" [attr.y1]="rxToY(-24)" x2="98%" [attr.y2]="rxToY(-24)"
                  stroke="rgba(196,162,62,0.5)" stroke-width="1" stroke-dasharray="4"/>
            <text x="50" [attr.y]="rxToY(-24) - 4" fill="#c4a23e"
                  font-size="8" font-family="Space Mono">Warning</text>
            <line x1="48" [attr.y1]="rxToY(-28)" x2="98%" [attr.y2]="rxToY(-28)"
                  stroke="rgba(194,80,80,0.5)" stroke-width="1" stroke-dasharray="4"/>
            <text x="50" [attr.y]="rxToY(-28) - 4" fill="#c25050"
                  font-size="8" font-family="Space Mono">Critical</text>
            <!-- Lines -->
            @for (ds of chartDatasets(); track ds.id; let i = $index) {
              @if (ds.points) {
                <polyline [attr.points]="ds.points"
                          [attr.stroke]="palette[i % palette.length]"
                          stroke-width="2" fill="none" stroke-linejoin="round"/>
              }
            }
          </svg>
        </div>
        <!-- Legend -->
        <div class="flex flex-wrap gap-4 mt-3">
          @for (ds of chartDatasets(); track ds.id; let i = $index) {
            <div class="flex items-center gap-2">
              <div class="w-4 h-0.5 rounded" [style.background]="palette[i % palette.length]"></div>
              <span class="text-[10px] font-mono" style="color:var(--text-secondary)">{{ ds.id }}</span>
            </div>
          }
        </div>
      </div>

      <!-- Bottom row -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">

        <!-- Worst performers -->
        <div class="card">
          <div class="card-header">
            <div class="card-title">Worst Performing Devices</div>
            <div class="text-[10px]" style="color:var(--text-muted)">Sorted by Rx Power ↑</div>
          </div>
          <table class="data-table">
            <thead>
              <tr>
                <th>Device</th><th>Location</th><th>Rx Power</th>
                <th>Status</th><th>Last Seen</th>
              </tr>
            </thead>
            <tbody>
              @for (d of worstDevices(); track d.id) {
                <tr>
                  <td class="td-mono font-bold">{{ d.id }}</td>
                  <td class="text-xs">{{ d.location }}</td>
                  <td [class]="getRxClass(d.rxPower)">{{ d.rxPower }} dBm</td>
                  <td><app-badge [status]="d.status"/></td>
                  <td class="td-mono" style="color:var(--text-muted)">
                    {{ svc.formatTime(d.lastSeen) }}
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>

        <!-- Temperature bars -->
        <div class="card">
          <div class="card-header">
            <div class="card-title">Temperature per Device</div>
            <div class="text-[10px]" style="color:var(--text-muted)">
              <span class="text-ok">■</span> Normal
              <span class="text-warn ml-2">■</span> ≥55°C
              <span class="text-crit ml-2">■</span> ≥65°C
            </div>
          </div>
          <div class="space-y-2.5">
            @for (d of svc.odps().slice(0,8); track d.id) {
              <div class="flex items-center gap-2">
                <span class="text-[10px] font-mono text-right flex-shrink-0"
                      style="width:50px;color:var(--text-muted)">{{ d.id }}</span>
                <div class="bar-track flex-1">
                  <div class="bar-fill"
                       [style.width]="(d.temperature / 80 * 100) + '%'"
                       [style.background]="d.temperature >= 65 ? 'var(--critical-text)' : d.temperature >= 55 ? 'var(--warning-text)' : 'var(--accent-teal)'">
                  </div>
                </div>
                <span class="text-[10px] font-mono flex-shrink-0"
                      style="width:40px;color:var(--text-secondary)">
                  {{ d.temperature }}°C
                </span>
              </div>
            }
          </div>
        </div>
      </div>
    </div>
  `,
})
export class AnalyticsComponent implements OnInit, OnDestroy {
  svc       = inject(DeviceService)
  timeRange = signal('1H')
  palette   = ['#c25050','#6aaa56','#c4a23e','#4a9282','#c47030']
  private liveTimer: any
  getRxClass = getRxClass

  gridLines = [
    { y: 20,  label: '-5'  },
    { y: 60,  label: '-15' },
    { y: 100, label: '-25' },
    { y: 140, label: '-35' },
    { y: 180, label: '-45' },
  ]

  rxToY(rx: number): number {
    const min = -45, max = -5, h = 200
    return h - ((rx - min) / (max - min)) * (h - 20) + 10
  }

  chartDatasets = computed(() =>
    this.svc.odps().slice(0, 5).map(d => {
      const hist = this.svc.getDeviceHistory(d.id)
      if (hist.length < 2) return { id: d.id, points: '' }
      const W = 1200
      const pts = hist.map((p, i) => {
        const x = 50 + (i / (hist.length - 1)) * (W - 60)
        return `${x},${this.rxToY(p.value)}`
      }).join(' ')
      return { id: d.id, points: pts }
    })
  )

  worstDevices = computed(() =>
    [...this.svc.devices()].sort((a, b) => a.rxPower - b.rxPower).slice(0, 8)
  )

  async ngOnInit(): Promise<void> {
    if (!this.svc.devices().length) await this.svc.fetchDevices()
    this.svc.startLiveSimulation()
    this.liveTimer = setInterval(() => {}, 5000)
  }

  ngOnDestroy(): void {
    this.svc.stopLiveSimulation()
    clearInterval(this.liveTimer)
  }
}
