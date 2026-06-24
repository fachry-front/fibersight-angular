import {
  Component, OnInit, OnDestroy, AfterViewInit,
  ElementRef, ViewChild, inject, computed, signal, effect
} from '@angular/core'
import { CommonModule } from '@angular/common'
import { FormsModule } from '@angular/forms'
import { RouterLink } from '@angular/router'
import { DeviceService } from '../../services/device.service'
import { BadgeComponent } from '../../components/common/badge.component'
import { SafeHtmlPipe } from '../../components/common/safe-html.pipe'
import { getRxClass } from '../../models/device.model'

const STATUS_COLORS: Record<string, string> = {
  Normal:   '#7aad68',
  Warning:  '#c4a23e',
  Critical: '#e06464',
}

const STATUS_COLOR_VIS: Record<string, { bg: string; border: string; text: string }> = {
  Normal:   { bg: '#1c2418', border: 'rgba(122,173,104,0.5)',  text: '#7aad68' },
  Warning:  { bg: '#22200e', border: 'rgba(196,162,62,0.5)',   text: '#c4a23e' },
  Critical: { bg: '#211010', border: 'rgba(196,82,82,0.65)',   text: '#e06464' },
  OLT:      { bg: '#1d1a10', border: 'rgba(196,162,62,0.6)',   text: '#c4a23e' },
  ODC:      { bg: '#161512', border: 'rgba(160,158,140,0.25)', text: '#9a9688' },
}

@Component({
  selector: 'app-overview',
  standalone: true,
  imports: [CommonModule, RouterLink, BadgeComponent, FormsModule, SafeHtmlPipe],
  template: `
    <div class="space-y-4">

      @if (svc.loading()) {
        <div class="flex items-center justify-center py-20 gap-3">
          <div class="w-5 h-5 rounded-full border-2 animate-spin"
               style="border-color:var(--accent-gold);border-top-color:transparent"></div>
          <span class="text-sm font-mono" style="color:var(--text-muted)">Memuat data dari backend...</span>
        </div>
      }

      @else if (svc.error()) {
        <div class="card flex items-center gap-3 py-5"
             style="border-color:rgba(194,80,80,0.3);background:rgba(194,80,80,0.05)">
          <div>
            <div class="text-sm font-semibold" style="color:var(--critical-text)">Gagal konek ke backend</div>
            <div class="text-xs mt-1" style="color:var(--text-muted)">Pastikan backend jalan di http://localhost:3000</div>
          </div>
          <button class="btn btn-xs ml-auto" (click)="svc.fetchDevices()">↺ Retry</button>
        </div>
      }

      @else {
        <!-- Header -->
        <div class="page-hdr">
          <div>
            <div class="page-title">Overview</div>
            <div class="page-subtitle">Real-time Optical Network Dashboard</div>
          </div>
          <div class="flex items-center gap-2">
            <div class="btn-group">
              <button class="btn btn-xs active">1H</button>
              <button class="btn btn-xs">6H</button>
              <button class="btn btn-xs">24H</button>
            </div>
            <button class="btn btn-xs" (click)="svc.fetchDevices()">↺ Refresh</button>
          </div>
        </div>

        <!-- Stat Cards -->
        <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          @for (card of statCards(); track card.label) {
            <div class="stat-card" [style.--accent]="card.accent">
              <div class="absolute top-3 right-3 w-8 h-8 rounded-lg flex items-center justify-center"
                   style="background:rgba(128,120,100,0.08)">
                <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"
                     [style.color]="card.accent" [innerHTML]="card.icon | safeHtml"></svg>
              </div>
              <div class="stat-lbl">{{ card.label }}</div>
              <div class="stat-val mt-1" [style.color]="card.accent">
                {{ card.value }}
                @if (card.unit) {
                  <span class="text-base font-normal ml-1" style="color:var(--text-muted)">{{ card.unit }}</span>
                }
              </div>
              <div class="stat-delta" [style.color]="card.up ? 'var(--normal-text)' : 'var(--critical-text)'">
                {{ card.up ? '▲' : '▼' }} {{ card.delta }}
              </div>
            </div>
          }
        </div>

        <!-- Row 2: Chart | Topology | Alarm -->
        <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">

          <!-- Rx Power Chart -->
          <div class="md:col-span-2 xl:col-span-1 card" style="min-height:260px">
            <div class="card-header">
              <div>
                <div class="card-title">Real-time Optical Power (dBm)</div>
                <div class="text-[10px] mt-0.5" style="color:var(--text-muted)">Live Rx Power · FIFO 30 pts</div>
              </div>
            </div>
            <div class="overflow-x-auto">
              <svg [attr.width]="chartWidth" height="160" style="display:block">
                @for (line of gridLines; track line.y) {
                  <line [attr.x1]="40" [attr.y1]="line.y" [attr.x2]="chartWidth" [attr.y2]="line.y"
                        stroke="rgba(200,195,170,0.07)" stroke-width="1" stroke-dasharray="3"/>
                  <text [attr.x]="35" [attr.y]="line.y+4" fill="var(--text-muted)"
                        font-size="8" font-family="Space Mono" text-anchor="end">{{ line.label }}</text>
                }
                <line [attr.x1]="40" [attr.y1]="rxToY(-24)" [attr.x2]="chartWidth" [attr.y2]="rxToY(-24)"
                      stroke="rgba(196,162,62,0.5)" stroke-width="1" stroke-dasharray="4"/>
                <line [attr.x1]="40" [attr.y1]="rxToY(-28)" [attr.x2]="chartWidth" [attr.y2]="rxToY(-28)"
                      stroke="rgba(194,80,80,0.5)" stroke-width="1" stroke-dasharray="4"/>
                @for (ds of chartDatasets(); track ds.id; let i = $index) {
                  <polyline [attr.points]="ds.points"
                            [attr.stroke]="palette[i % palette.length]"
                            stroke-width="1.8" fill="none" stroke-linejoin="round"/>
                }
              </svg>
            </div>
            <div class="flex flex-wrap gap-3 mt-2">
              @for (ds of chartDatasets(); track ds.id; let i = $index) {
                <div class="flex items-center gap-1.5">
                  <div class="w-3 h-0.5 rounded" [style.background]="palette[i % palette.length]"></div>
                  <span class="text-[9px] font-mono" style="color:var(--text-muted)">{{ ds.id }}</span>
                </div>
              }
            </div>
          </div>

          <!-- Topology Tree — vis-network, sama persis dengan Vue -->
          <div class="card" style="min-height:220px;display:flex;flex-direction:column">
            <div class="card-header">
              <div>
                <div class="card-title">Fiber Topology</div>
                <div class="text-[10px] mt-0.5" style="color:#565248">OLT → ODC → ODP live tree</div>
              </div>
              <div class="flex items-center gap-3 text-[9px] font-mono" style="color:#565248">
                <span><span style="color:#7aad68">●</span> Normal</span>
                <span><span style="color:#c4a23e">●</span> Warning</span>
                <span><span style="color:#e06464">●</span> Critical</span>
              </div>
            </div>
            <div #topoContainer class="flex-1 rounded-lg overflow-hidden"
                 style="min-height:180px;background:#131210"></div>
          </div>

          <!-- Alarm Center -->
          <div class="card" style="min-height:220px;display:flex;flex-direction:column">
            <div class="card-header">
              <div class="card-title">Alarm Center</div>
              <a routerLink="/alerts" class="view-all-link">View All</a>
            </div>
            <div style="flex:1;overflow-y:auto">
              @for (alarm of svc.alarms().slice(0,6); track alarm.id) {
                <div class="alarm-item">
                  <app-badge [status]="alarm.type"/>
                  <div style="flex:1;min-width:0">
                    <div class="text-xs font-bold font-mono truncate" style="color:var(--text-primary)">{{ alarm.device }}</div>
                    <div class="text-[11px] truncate mt-0.5" style="color:var(--text-secondary)">{{ alarm.detail }}</div>
                    <div class="text-[10px] mt-0.5" style="color:var(--text-muted)">{{ alarm.location }}</div>
                  </div>
                  <div class="text-[10px] font-mono flex-shrink-0 ml-2" style="color:var(--text-muted)">
                    {{ svc.formatTime(alarm.time) }}
                  </div>
                </div>
              }
              @empty {
                <div class="flex flex-col items-center py-10 gap-2">
                  <div class="text-2xl">✓</div>
                  <div class="text-[11px] font-mono" style="color:var(--text-muted)">No active alarms</div>
                </div>
              }
            </div>
          </div>
        </div>

        <!-- Row 3: AI Insight + Distribution | Leaflet Map -->
        <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <!-- AI Ring -->
            <div class="card">
              <div class="card-title mb-3">AI Prediction Insight</div>
              @if (aiInsight()) {
                <div class="flex items-center gap-4">
                  <div style="position:relative;width:90px;height:90px;flex-shrink:0">
                    <svg viewBox="0 0 88 88" width="90" height="90">
                      <circle cx="44" cy="44" r="36" fill="none" stroke="var(--border)" stroke-width="7"/>
                      <circle cx="44" cy="44" r="36" fill="none" stroke="#c25050" stroke-width="7"
                              [attr.stroke-dasharray]="riskDash()"
                              stroke-linecap="round" transform="rotate(-90 44 44)"
                              style="transition:stroke-dasharray 0.6s ease"/>
                    </svg>
                    <div style="position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center">
                      <span class="font-bold text-xl" style="color:var(--text-primary);font-family:'Plus Jakarta Sans'">
                        {{ aiInsight()!.score }}%
                      </span>
                      <span class="text-[8px] font-mono" style="color:var(--text-muted)">RISK</span>
                    </div>
                  </div>
                  <div style="flex:1;min-width:0">
                    <div class="text-[10px] font-mono font-bold mb-1.5" style="color:var(--critical-text)">⚠ High Risk</div>
                    <div class="text-sm font-bold font-mono" style="color:var(--text-primary)">{{ aiInsight()!.device.id }}</div>
                    <div class="text-[11px] mt-1" style="color:var(--text-secondary)">Kemungkinan putus dalam 14 hari</div>
                    <button class="btn btn-xs mt-2">View Detail</button>
                  </div>
                </div>
              }
            </div>

            <!-- Distribution -->
            <div class="card">
              <div class="card-title mb-3">Power Distribution</div>
              <div class="space-y-3">
                @for (b of distBars(); track b.label) {
                  <div>
                    <div class="flex justify-between mb-1">
                      <span class="text-[10px] font-mono" style="color:var(--text-muted)">{{ b.label }}</span>
                      <span class="text-[10px] font-mono font-bold" [style.color]="b.color">{{ b.count }}</span>
                    </div>
                    <div class="bar-track">
                      <div class="bar-fill" [style.width]="b.pct + '%'" [style.background]="b.color"></div>
                    </div>
                  </div>
                }
                <div class="text-[9px] font-mono" style="color:var(--text-muted)">
                  Total {{ svc.analytics().total }} devices
                </div>
              </div>
            </div>
          </div>

          <!-- Fiber Geographic Map — Leaflet sama persis Vue -->
          <div class="bg-[#121410] border border-[#2a2d24] rounded-xl shadow-lg h-full flex flex-col p-4">
            <div class="flex justify-between items-start mb-4">
              <div>
                <h2 class="text-[#e3e1dc] text-sm font-semibold tracking-wide">Fiber Geographic Map</h2>
              </div>
              <div class="px-2.5 py-1 rounded-md border border-[#2a2d24] bg-[#1a1c17] flex items-center gap-2 text-[10px] font-mono shadow-sm">
                @if (mapReady()) {
                  <span class="w-2 h-2 rounded-full bg-[#7aad68] animate-pulse"></span>
                  <span class="text-[#7aad68]">Live</span>
                } @else if (mapError()) {
                  <span class="w-2 h-2 rounded-full bg-[#c4a23e]"></span>
                  <span class="text-[#c4a23e]">Offline Map</span>
                } @else {
                  <span class="text-gray-400">Loading...</span>
                }
              </div>
            </div>
            <div #mapContainer
                 class="flex-1 rounded-lg overflow-hidden border border-[#2a2d24] relative shadow-inner"
                 style="min-height:200px;background:#0e0f0a"></div>
          </div>
        </div>

        <!-- Device Table -->
        <div class="card">
          <div class="card-header">
            <div>
              <div class="card-title">Device Status Overview</div>
              <div class="text-[10px] mt-0.5" style="color:var(--text-muted)">Klik baris → sync grafik & peta</div>
            </div>
            <div style="position:relative;width:180px">
              <svg style="position:absolute;left:10px;top:50%;transform:translateY(-50%);width:12px;height:12px;color:var(--text-muted);pointer-events:none"
                   viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
              </svg>
              <input [(ngModel)]="searchQ" type="text" placeholder="Search device..."
                     class="form-input pl-8 py-1.5 text-[11px]" style="width:180px"/>
            </div>
          </div>
          <div class="overflow-x-auto -mx-4 px-4">
            <table class="data-table" style="min-width:720px">
              <thead>
                <tr>
                  <th>Device ID</th><th>Type</th><th>Location</th>
                  <th>Rx Power (dBm)</th><th>Tx Power</th><th>Temp</th>
                  <th>Status</th><th>Uptime</th><th>Last Seen</th><th>Action</th>
                </tr>
              </thead>
              <tbody>
                @for (d of filteredDevices(); track d.id) {
                  <tr class="cursor-pointer"
                      [class.selected]="svc.selectedDeviceId() === d.id"
                      (click)="onSelectDevice(d.id)">
                    <td class="td-mono font-bold">{{ d.id }}</td>
                    <td class="td-mono">{{ d.type }}</td>
                    <td class="text-xs">{{ d.location }}</td>
                    <td [class]="getRxClass(d.rxPower)">{{ d.rxPower }}</td>
                    <td class="td-mono">{{ d.txPower }}</td>
                    <td class="td-mono"
                        [class.td-crit]="d.temperature >= 65"
                        [class.td-warn]="d.temperature >= 55 && d.temperature < 65">
                      {{ d.temperature }}°
                    </td>
                    <td><app-badge [status]="d.status"/></td>
                    <td class="td-mono" style="color:var(--text-muted)">{{ d.uptime }}</td>
                    <td class="td-mono" style="color:var(--text-muted)">{{ svc.formatTime(d.lastSeen) }}</td>
                    <td>
                      <div class="flex gap-1.5">
                        <button class="btn btn-xs">👁</button>
                        <button class="btn btn-xs">📊</button>
                      </div>
                    </td>
                  </tr>
                }
              </tbody>
            </table>
          </div>
        </div>
      }
    </div>
  `,
  styles: [`
    :host ::ng-deep .fiber-popup .leaflet-popup-content-wrapper {
      background: transparent !important;
      border: none !important;
      padding: 0 !important;
      box-shadow: none !important;
    }
    :host ::ng-deep .fiber-popup .leaflet-popup-tip { display: none !important; }
    :host ::ng-deep .fiber-popup .leaflet-popup-close-button { display: none !important; }
  `]
})
export class OverviewComponent implements OnInit, AfterViewInit, OnDestroy {
  svc       = inject(DeviceService)
  searchQ   = ''
  palette   = ['#c25050','#6aaa56','#c4a23e','#4a9282','#c47830']
  chartWidth = 500

  mapReady  = signal(false)
  mapError  = signal(false)

  @ViewChild('mapContainer')  mapContainerRef!: ElementRef<HTMLDivElement>
  @ViewChild('topoContainer') topoContainerRef!: ElementRef<HTMLDivElement>

  private leafletMap: any   = null
  private leafletMarkers: Record<string, any> = {}
  private leafletLib: any   = null
  private topoNetwork: any  = null
  private alarmTimer: any   = null
  private topoRebuildTimer: any = null
  private alarmFetching = false

  gridLines = [
    { y: 20,  label: '-5' },
    { y: 55,  label: '-15' },
    { y: 90,  label: '-25' },
    { y: 130, label: '-35' },
  ]

  getRxClass = getRxClass

  rxToY(rx: number): number {
    const min = -38, max = -5, h = 150
    return h - ((rx - min) / (max - min)) * (h - 10) + 5
  }

  chartDatasets = computed(() =>
    this.svc.odps().slice(0, 5).map(d => {
      const hist = this.svc.getDeviceHistory(d.id)
      if (!hist.length) return { id: d.id, points: '' }
      const pts = hist.map((p, i) => {
        const x = 42 + (i / (hist.length - 1 || 1)) * (this.chartWidth - 52)
        const y = this.rxToY(p.value)
        return `${x},${y}`
      }).join(' ')
      return { id: d.id, points: pts }
    })
  )

  statCards = computed(() => {
    const a = this.svc.analytics()
    return [
      { label: 'Active OLT',    value: a.activeOlt, unit: null, delta: '0 from yesterday', up: true,  accent: 'var(--accent-teal)', icon: '<path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><circle cx="12" cy="20" r="1"/>' },
      { label: 'Active ODP',    value: a.activeOdp, unit: null, delta: '+1 from yesterday', up: true,  accent: 'var(--accent-blue)', icon: '<rect width="20" height="14" x="2" y="3" rx="2"/><path d="M8 21h8m-4-4v4"/>' },
      { label: 'Critical Alarm',value: a.critical,  unit: null, delta: `${a.critical} active`, up: false, accent: 'var(--accent-red)',  icon: '<path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/><path d="M12 9v4"/><path d="M12 17h.01"/>' },
      { label: 'Warning Alarm', value: a.warning,   unit: null, delta: `${a.warning} active`, up: false, accent: 'var(--accent-gold)', icon: '<path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/>' },
      { label: 'Avg Rx Power',  value: a.avgRx,     unit: 'dBm', delta: `Health: ${a.healthScore}%`, up: a.healthScore >= 80, accent: 'var(--accent-gold)', icon: '<polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>' },
    ]
  })

  aiInsight = computed(() => {
    const worst = [...this.svc.devices()].sort((a, b) => a.rxPower - b.rxPower)[0]
    if (!worst) return null
    const score = Math.min(99, Math.round((Math.abs(worst.rxPower) - 15) / 20 * 100))
    return { device: worst, score }
  })

  riskDash = computed(() => {
    const ins = this.aiInsight()
    if (!ins) return '0 226.2'
    const circ = 2 * Math.PI * 36
    return `${circ * ins.score / 100} ${circ}`
  })

  distBars = computed(() => {
    const a = this.svc.analytics(); const t = a.total || 1
    return [
      { label: 'Normal',   count: a.normal,   pct: Math.round(a.normal   / t * 100), color: '#6aaa56' },
      { label: 'Warning',  count: a.warning,  pct: Math.round(a.warning  / t * 100), color: '#c4a23e' },
      { label: 'Critical', count: a.critical, pct: Math.round(a.critical / t * 100), color: '#c25050' },
    ]
  })

  filteredDevices = computed(() => {
    const q = this.searchQ.toLowerCase()
    return this.svc.devices().filter(d =>
      !q || d.id.toLowerCase().includes(q) || d.location.toLowerCase().includes(q)
    )
  })

  // ── Lifecycle ──────────────────────────────────────────────────────────────

  async ngOnInit(): Promise<void> {
    await this.svc.fetchDevices()
    await this.svc.fetchAlarms()
    this.svc.startLiveSimulation()
    this.alarmTimer = setInterval(() => {
      if (this.alarmFetching) return
      this.alarmFetching = true
      this.svc.fetchAlarms().finally(() => { this.alarmFetching = false })
    }, 30000)
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      this.initLeafletMap()
      this.buildTopoNetwork()
    }, 150)

    // Watch selectedDevice → fly map + open popup (same as Vue watch)
    let lastSelectedId: string | null = null
    setInterval(() => {
      const id = this.svc.selectedDeviceId()
      if (id !== lastSelectedId) {
        lastSelectedId = id
        if (id && this.leafletMap && this.leafletLib) {
          const dev = this.svc.devices().find(d => d.id === id)
          if (dev?.lat && dev?.lng) {
            this.leafletMap.flyTo([dev.lat, dev.lng], 13, { duration: 1.2 })
            const marker = this.leafletMarkers[id]
            if (marker) setTimeout(() => marker.openPopup(), 1300)
          }
        }
      }
    }, 200)

    // Rebuild topo network on device data change (debounced)
    let lastTopoKey = ''
    this.topoRebuildTimer = setInterval(() => {
      const key = this.svc.devices().map(d => d.status + d.rxPower).join('|')
      if (key !== lastTopoKey) {
        lastTopoKey = key
        this.buildTopoNetwork()
      }
    }, 600)
  }

  // ── Leaflet Map (ported 1:1 from FiberMap.vue) ─────────────────────────────

  makeLeafletIcon(status: string, L: any): any {
    const color = STATUS_COLORS[status] || '#9a9688'
    const isCritical = status === 'Critical'
    const glow = isCritical
      ? `box-shadow:0 0 12px 3px ${color}66;animation:pulse 1.5s infinite;`
      : `box-shadow:0 2px 5px rgba(0,0,0,0.6);`
    return L.divIcon({
      className: '',
      iconSize: [16, 16],
      iconAnchor: [8, 8],
      html: `<div style="width:16px;height:16px;border-radius:50%;background:${color};border:2px solid #ffffff;${glow}"></div>`
    })
  }

  async initLeafletMap(): Promise<void> {
    if (!this.mapContainerRef?.nativeElement) return
    try {
      let L = await import('leaflet') as any
      L = L.default || L
      this.leafletLib = L

      this.leafletMap = L.map(this.mapContainerRef.nativeElement, {
        center: [-6.3, 106.85],
        zoom: 10,
        zoomControl: true,
        attributionControl: false,
      })

      L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
        attribution: '© CartoDB',
        subdomains: 'abcd',
        maxZoom: 19,
      }).addTo(this.leafletMap)

      this.svc.devices()
        .filter(d => d.lat && d.lng)
        .forEach(d => {
          const icon   = this.makeLeafletIcon(d.status, L)
          const marker = L.marker([d.lat, d.lng], { icon }).addTo(this.leafletMap)

          // Popup sama persis dengan Vue FiberMap.vue
          marker.bindPopup(`
            <div style="background:rgba(24,24,27,0.85);backdrop-filter:blur(8px);border:1px solid rgba(255,255,255,0.1);padding:14px;border-radius:12px;font-family:ui-sans-serif,system-ui;font-size:12px;color:#e5e7eb;min-width:180px;">
              <div style="border-bottom:1px solid rgba(255,255,255,0.08);padding-bottom:8px;margin-bottom:8px;display:flex;justify-content:space-between;align-items:center;">
                <strong style="color:#fff;font-size:14px;">${d.id}</strong>
                <span style="display:inline-block;width:8px;height:8px;border-radius:50%;background:${STATUS_COLORS[d.status]};"></span>
              </div>
              <div style="display:flex;flex-direction:column;gap:6px;">
                <div style="display:flex;justify-content:space-between;">
                  <span style="color:#9ca3af;">Location</span>
                  <span style="font-weight:500;">${d.location}</span>
                </div>
                <div style="display:flex;justify-content:space-between;">
                  <span style="color:#9ca3af;">Rx Power</span>
                  <span style="font-family:monospace;">${d.rxPower} dBm</span>
                </div>
                <div style="display:flex;justify-content:space-between;">
                  <span style="color:#9ca3af;">Tx Power</span>
                  <span style="font-family:monospace;">${d.txPower} dBm</span>
                </div>
                <div style="display:flex;justify-content:space-between;">
                  <span style="color:#9ca3af;">Temp</span>
                  <span style="font-family:monospace;">${d.temperature}°C</span>
                </div>
                <div style="display:flex;justify-content:space-between;">
                  <span style="color:#9ca3af;">Status</span>
                  <span style="color:${STATUS_COLORS[d.status]};font-weight:600;">${d.status}</span>
                </div>
              </div>
            </div>
          `, { className: 'fiber-popup' })

          this.leafletMarkers[d.id] = marker
        })

      this.mapReady.set(true)
    } catch (err) {
      console.warn('Leaflet tidak tersedia:', err)
      this.mapError.set(true)
      this.drawFallbackMap()
    }
  }

  drawFallbackMap(): void {
    const container = this.mapContainerRef?.nativeElement
    if (!container) return
    const canvas = document.createElement('canvas')
    canvas.style.width  = '100%'
    canvas.style.height = '100%'
    container.appendChild(canvas)

    const draw = () => {
      canvas.width  = container.offsetWidth  || 400
      canvas.height = container.offsetHeight || 200
      const ctx = canvas.getContext('2d')!
      const W = canvas.width, H = canvas.height

      ctx.fillStyle = '#0e0f0a'
      ctx.fillRect(0, 0, W, H)
      ctx.strokeStyle = 'rgba(160,158,140,0.06)'
      ctx.lineWidth = 1
      for (let i = 0; i < W; i += 40) { ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, H); ctx.stroke() }
      for (let i = 0; i < H; i += 40) { ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(W, i); ctx.stroke() }

      const latMin = -6.7, latMax = -6.0, lngMin = 106.6, lngMax = 107.1
      const project = (lat: number, lng: number): [number, number] => [
        ((lng - lngMin) / (lngMax - lngMin)) * (W - 40) + 20,
        ((latMax - lat) / (latMax - latMin)) * (H - 40) + 20,
      ]

      ctx.fillStyle = 'rgba(160,158,140,0.12)'
      ctx.font = '10px monospace'
      ctx.fillText('Tangerang', 30, 60)
      ctx.fillText('Jakarta', W / 2 - 20, 50)

      this.svc.devices().filter(d => d.lat && d.lng).forEach(d => {
        const [x, y] = project(d.lat, d.lng)
        const color  = STATUS_COLORS[d.status] || '#9a9688'
        if (d.status === 'Critical') {
          ctx.beginPath(); ctx.arc(x, y, 12, 0, Math.PI * 2)
          ctx.fillStyle = `${color}33`; ctx.fill()
        }
        ctx.beginPath(); ctx.arc(x, y, 6, 0, Math.PI * 2)
        ctx.fillStyle = color; ctx.fill()
        ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 1.5; ctx.stroke()
      })
    }
    draw()
  }

  // ── vis-network mini topology (same as TopologyTree.vue) ──────────────────

  async buildTopoNetwork(): Promise<void> {
    if (!this.topoContainerRef?.nativeElement) return
    try {
      const visModule = await import(
        /* @vite-ignore */
        'vis-network/standalone/esm/vis-network.min.js'
      ) as any
      const { Network, DataSet } = visModule

      const nodes: any[] = []
      const edges: any[] = []

      const olt = this.svc.olts()[0]
      if (olt) {
        nodes.push({
          id: olt.id, label: olt.id,
          color: { background: STATUS_COLOR_VIS['OLT'].bg, border: STATUS_COLOR_VIS['OLT'].border,
                   highlight: { background: '#242118', border: '#c4a23e' } },
          font:  { color: STATUS_COLOR_VIS['OLT'].text, size: 11, face: 'Space Mono', bold: { color: STATUS_COLOR_VIS['OLT'].text } },
          shape: 'box', margin: { top: 6, bottom: 6, left: 10, right: 10 },
          borderWidth: 1.5, shadow: false,
        })
      }

      const odcs = [{ id: 'ODC-01' }, { id: 'ODC-02' }]
      odcs.forEach(odc => {
        nodes.push({
          id: odc.id, label: odc.id,
          color: { background: STATUS_COLOR_VIS['ODC'].bg, border: STATUS_COLOR_VIS['ODC'].border },
          font:  { color: STATUS_COLOR_VIS['ODC'].text, size: 10, face: 'Space Mono' },
          shape: 'box', margin: { top: 5, bottom: 5, left: 8, right: 8 },
          borderWidth: 1,
        })
        if (olt) edges.push({
          from: olt.id, to: odc.id,
          color: { color: 'rgba(160,158,140,0.18)', highlight: '#c4a23e' },
          width: 1, smooth: { type: 'cubicBezier' }
        })
      })

      this.svc.odps().forEach((d, i) => {
        const c = STATUS_COLOR_VIS[d.status] || STATUS_COLOR_VIS['Normal']
        nodes.push({
          id: d.id,
          label: `${d.id}\n${d.rxPower} dBm`,
          color: { background: c.bg, border: c.border, highlight: { background: c.bg, border: c.text } },
          font:  { color: c.text, size: 9, face: 'Space Mono', multi: true },
          shape: 'box', margin: { top: 5, bottom: 5, left: 8, right: 8 },
          borderWidth: d.status === 'Critical' ? 2 : 1,
        })
        const parentOdc = i < Math.ceil(this.svc.odps().length / 2) ? 'ODC-01' : 'ODC-02'
        edges.push({
          from: parentOdc, to: d.id,
          color: {
            color: d.status === 'Critical' ? 'rgba(196,82,82,0.35)'
                 : d.status === 'Warning'  ? 'rgba(196,162,62,0.3)'
                 : 'rgba(160,158,140,0.14)',
            highlight: c.text
          },
          width: 1, smooth: { type: 'cubicBezier' }
        })
      })

      if (this.topoNetwork) { this.topoNetwork.destroy(); this.topoNetwork = null }

      this.topoNetwork = new Network(
        this.topoContainerRef.nativeElement,
        { nodes: new DataSet(nodes), edges: new DataSet(edges) },
        {
          layout: { hierarchical: { direction: 'UD', sortMethod: 'directed', levelSeparation: 80, nodeSpacing: 100 } },
          physics: { enabled: false },
          interaction: { hover: true, tooltipDelay: 200 },
          nodes: { borderWidthSelected: 2 },
          edges: { arrows: { to: { enabled: true, scaleFactor: 0.5 } }, smooth: { type: 'cubicBezier' } },
        }
      )

      this.topoNetwork.on('click', (params: any) => {
        if (params.nodes.length > 0) {
          this.svc.selectDevice(params.nodes[0])
        }
      })

    } catch (err) {
      console.warn('vis-network tidak tersedia:', err)
    }
  }

  onSelectDevice(id: string): void {
    this.svc.selectDevice(id)
  }

  ngOnDestroy(): void {
    this.svc.stopLiveSimulation()
    clearInterval(this.alarmTimer)
    clearInterval(this.topoRebuildTimer)
    if (this.topoNetwork)  { this.topoNetwork.destroy();   this.topoNetwork  = null }
    if (this.leafletMap)   { this.leafletMap.remove();     this.leafletMap   = null }
  }
}
