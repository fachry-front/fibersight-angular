import { Component, OnInit, OnDestroy, inject, computed, signal } from '@angular/core'
import { CommonModule } from '@angular/common'
import { FormsModule } from '@angular/forms'
import { DeviceService } from '../../services/device.service'
import { BadgeComponent } from '../../components/common/badge.component'
import { getRxClass, getRxColor } from '../../models/device.model'

@Component({
  selector: 'app-devices',
  standalone: true,
  imports: [CommonModule, FormsModule, BadgeComponent],
  template: `
    <div class="space-y-4">
      <div class="page-hdr">
        <div>
          <div class="page-title">Devices</div>
          <div class="page-subtitle">OLT & ODP Device Management</div>
        </div>
        <div class="flex items-center gap-2 flex-wrap">
          <div class="flex gap-1 flex-wrap">
            @for (s of ['All','Normal','Warning','Critical']; track s) {
              <button class="filter-tab" [class.active]="filterStatus() === s"
                      (click)="filterStatus.set(s)">{{ s }}</button>
            }
          </div>
          <div style="position:relative">
            <svg style="position:absolute;left:10px;top:50%;transform:translateY(-50%);
                       width:12px;height:12px;color:var(--text-muted);pointer-events:none"
                 viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
            <input [ngModel]="searchQ()" (ngModelChange)="searchQ.set($event)" type="text" placeholder="Search..."
                   class="form-input pl-8 py-1.5 text-[11px]" style="width:150px"/>
          </div>
          <button class="btn btn-primary btn-xs" (click)="showModal.set(true)">+ Add Device</button>
        </div>
      </div>

      <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div class="stat-card" style="--accent:var(--normal-text)">
          <div class="stat-lbl">Normal</div>
          <div class="stat-val" style="color:var(--normal-text)">{{ svc.analytics().normal }}</div>
        </div>
        <div class="stat-card" style="--accent:var(--warning-text)">
          <div class="stat-lbl">Warning</div>
          <div class="stat-val" style="color:var(--warning-text)">{{ svc.analytics().warning }}</div>
        </div>
        <div class="stat-card" style="--accent:var(--critical-text)">
          <div class="stat-lbl">Critical</div>
          <div class="stat-val" style="color:var(--critical-text)">{{ svc.analytics().critical }}</div>
        </div>
        <div class="stat-card" style="--accent:var(--accent-teal)">
          <div class="stat-lbl">Total</div>
          <div class="stat-val" style="color:var(--accent-teal)">{{ svc.analytics().total }}</div>
        </div>
      </div>

      <div class="grid gap-3" style="grid-template-columns:repeat(auto-fill,minmax(185px,1fr))">
        @for (d of filtered(); track d.id) {
          <div class="device-card" [class.selected]="svc.selectedDeviceId() === d.id"
               (click)="svc.selectDevice(d.id)">
            <div class="flex items-center justify-between mb-2">
              <span class="text-xs font-bold font-mono"
                    style="color:var(--text-primary)">{{ d.id }}</span>
              <app-badge [status]="d.status"/>
            </div>
            <div class="text-xs mb-2" style="color:var(--text-secondary)">{{ d.location }}</div>
            <div class="mb-2">
              <span class="text-xl font-bold"
                    [style.color]="getRxColor(d.rxPower)">{{ d.rxPower }}</span>
              <span class="text-xs ml-1" style="color:var(--text-muted)">dBm</span>
            </div>
            <div class="flex items-center justify-between mt-2">
              <span class="text-[10px] font-mono" style="color:var(--text-muted)">{{ d.type }}</span>
              <div class="flex gap-1">
                <button class="btn btn-xs" (click)="$event.stopPropagation()">👁</button>
                <button class="btn btn-xs btn-danger"
                        (click)="$event.stopPropagation(); deleteDevice(d.id)">✕</button>
              </div>
            </div>
          </div>
        }
      </div>

      @if (svc.selectedDevice()) {
        <div class="card">
          <div class="card-header">
            <div>
              <div class="card-title">{{ svc.selectedDevice()!.id }} — Detail</div>
              <div class="text-[10px] mt-0.5" style="color:var(--text-muted)">
                {{ svc.selectedDevice()!.location }}
              </div>
            </div>
            <div class="flex gap-2">
              <button class="btn btn-xs btn-danger"
                      (click)="deleteDevice(svc.selectedDevice()!.id)">Delete</button>
              <button class="btn btn-xs"
                      (click)="svc.selectDevice(svc.selectedDevice()!.id)">✕ Close</button>
            </div>
          </div>
          <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            <div class="stat-card" style="--accent:var(--accent-teal)">
              <div class="stat-lbl">Rx Power</div>
              <div class="stat-val text-base"
                    [style.color]="getRxColor(svc.selectedDevice()!.rxPower)">
                {{ svc.selectedDevice()!.rxPower }} dBm
              </div>
            </div>
            <div class="stat-card" style="--accent:var(--normal-text)">
              <div class="stat-lbl">Tx Power</div>
              <div class="stat-val text-base">{{ svc.selectedDevice()!.txPower }} dBm</div>
            </div>
            <div class="stat-card" style="--accent:var(--accent-gold)">
              <div class="stat-lbl">Temperature</div>
              <div class="stat-val text-base"
                    [class.text-crit]="svc.selectedDevice()!.temperature >= 65"
                    [class.text-warn]="svc.selectedDevice()!.temperature >= 55">
                {{ svc.selectedDevice()!.temperature }}°C
              </div>
            </div>
            <div class="stat-card" style="--accent:var(--accent-teal)">
              <div class="stat-lbl">ONUs</div>
              <div class="stat-val text-base" style="color:var(--accent-teal)">
                {{ svc.selectedDevice()!.onu }}
              </div>
            </div>
            <div class="stat-card" style="--accent:var(--normal-text)">
              <div class="stat-lbl">Uptime</div>
              <div class="stat-val" style="font-size:14px;padding-top:3px">
                {{ svc.selectedDevice()!.uptime }}
              </div>
            </div>
          </div>
        </div>
      }

      @if (showModal()) {
        <div class="modal-overlay" (click)="$event.target === $event.currentTarget && showModal.set(false)">
          <div class="modal-box">
            <div class="modal-title">Add New Device</div>
            <div class="grid grid-cols-2 gap-3">
              <div class="col-span-2 sm:col-span-1">
                <label class="form-label">Device ID</label>
                <input [(ngModel)]="form.id" class="form-input" placeholder="ODP-99"/>
              </div>
              <div class="col-span-2 sm:col-span-1">
                <label class="form-label">Location</label>
                <input [(ngModel)]="form.location" class="form-input" placeholder="Jakarta Selatan"/>
              </div>
              <div>
                <label class="form-label">Type</label>
                <select [(ngModel)]="form.type" class="form-input">
                  <option>OLT</option><option>ODP</option>
                </select>
              </div>
              <div>
                <label class="form-label">Area</label>
                <select [(ngModel)]="form.area" class="form-input">
                  <option>Jakarta</option><option>Bogor</option>
                  <option>Depok</option><option>Tangerang</option><option>Bekasi</option>
                </select>
              </div>
              <div>
                <label class="form-label">Rx Power (dBm)</label>
                <input [(ngModel)]="form.rxPower" type="number" step="0.1" class="form-input"/>
              </div>
              <div>
                <label class="form-label">Tx Power (dBm)</label>
                <input [(ngModel)]="form.txPower" type="number" step="0.1" class="form-input"/>
              </div>
              <div>
                <label class="form-label">Temperature (°C)</label>
                <input [(ngModel)]="form.temperature" type="number" class="form-input"/>
              </div>
            </div>
            <div class="flex justify-end gap-2 mt-5">
              <button class="btn" (click)="showModal.set(false)">Cancel</button>
              <button class="btn btn-primary" (click)="addDevice()">Add Device</button>
            </div>
          </div>
        </div>
      }

      @if (toastVis()) {
        <div class="toast">{{ toast() }}</div>
      }
    </div>
  `,
})
export class DevicesComponent implements OnInit, OnDestroy {
  svc = inject(DeviceService)
  searchQ = signal('')
  filterStatus = signal('All')
  showModal    = signal(false)
  toast        = signal('')
  toastVis     = signal(false)
  private toastTimer: any

  getRxColor = getRxColor

  // Explicit form typing fixes the TS2345 mismatch error cleanly
  form: {
    id: string;
    type: 'OLT' | 'ODP';
    location: string;
    area: string;
    rxPower: number;
    txPower: number;
    temperature: number;
  } = { 
    id: '', type: 'ODP', location: '', area: 'Jakarta',
    rxPower: -18.5, txPower: 2.2, temperature: 42 
  }

  filtered = computed(() =>
    this.svc.devices().filter(d => {
      if (this.filterStatus() !== 'All' && d.status !== this.filterStatus()) return false
      const q = this.searchQ().toLowerCase()
      if (q) return d.id.toLowerCase().includes(q) || d.location.toLowerCase().includes(q)
      return true
    })
  )

  async addDevice(): Promise<void> {
    if (!this.form.id || !this.form.location) { this.showToast('Isi semua field!'); return }
    const ok = await this.svc.addDevice({ ...this.form })
    if (!ok) { this.showToast(`${this.form.id} sudah ada!`); return }
    this.showModal.set(false)
    this.showToast(`✓ ${this.form.id} ditambahkan`)
    this.form = { id: '', type: 'ODP', location: '', area: 'Jakarta',
                  rxPower: -18.5, txPower: 2.2, temperature: 42 }
  }

  async deleteDevice(id: string): Promise<void> {
    await this.svc.deleteDevice(id)
    this.showToast(`${id} dihapus`)
  }

  showToast(msg: string): void {
    clearTimeout(this.toastTimer)
    this.toast.set(msg); this.toastVis.set(true)
    this.toastTimer = setTimeout(() => this.toastVis.set(false), 2500)
  }

  async ngOnInit(): Promise<void> {
    if (!this.svc.devices().length) await this.svc.fetchDevices()
    this.svc.startLiveSimulation()
  }

  ngOnDestroy(): void { this.svc.stopLiveSimulation() }
}