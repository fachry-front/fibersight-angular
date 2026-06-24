import { Component, OnInit, inject, signal, computed } from '@angular/core'
import { CommonModule } from '@angular/common'
import { DeviceService } from '../../services/device.service'

@Component({
  selector: 'app-alerts',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="space-y-4">
      <div class="page-hdr">
        <div>
          <div class="page-title">Alarm Center</div>
          <div class="page-subtitle">{{ unackCount() }} alarm belum di-acknowledge</div>
        </div>
        @if (unackCount() > 0) {
          <button class="btn btn-primary btn-xs" (click)="acknowledgeAll()">
            ✓ Acknowledge All
          </button>
        }
      </div>

      <!-- Summary -->
      <div class="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div class="stat-card" style="--accent:var(--critical-text)">
          <div class="stat-lbl">Critical</div>
          <div class="stat-val" style="color:var(--critical-text)">{{ criticalAlarms().length }}</div>
          <div class="stat-delta">Active alarms</div>
        </div>
        <div class="stat-card" style="--accent:var(--warning-text)">
          <div class="stat-lbl">Warning</div>
          <div class="stat-val" style="color:var(--warning-text)">{{ warningAlarms().length }}</div>
          <div class="stat-delta">Active warnings</div>
        </div>
        <div class="stat-card" style="--accent:var(--accent-teal)">
          <div class="stat-lbl">Unacknowledged</div>
          <div class="stat-val">{{ unackCount() }}</div>
          <div class="stat-delta">Pending action</div>
        </div>
        <div class="stat-card" style="--accent:var(--normal-text)">
          <div class="stat-lbl">Total</div>
          <div class="stat-val">{{ svc.alarms().length }}</div>
          <div class="stat-delta">This session</div>
        </div>
      </div>

      <!-- Two-column alarms -->
      <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">

        <!-- Critical -->
        <div class="card">
          <div class="card-header">
            <div>
              <div class="card-title" style="color:var(--critical-text)">⚠ Critical Alarms</div>
              <div class="text-[10px] mt-0.5" style="color:var(--text-muted)">Immediate action required</div>
            </div>
          </div>
          <div class="space-y-2">
            @for (alarm of criticalAlarms(); track alarm.id) {
              <div class="flex items-start gap-3 p-3 rounded-lg transition-all duration-300"
                   [class.opacity-50]="dismissed.has(alarm.id)"
                   style="border-left:2px solid var(--critical-text);background:rgba(194,80,80,0.05)">
                <div class="text-lg flex-shrink-0">🔴</div>
                <div style="flex:1;min-width:0">
                  <div class="text-xs font-bold font-mono">{{ alarm.device }}</div>
                  <div class="text-xs mt-0.5" style="color:var(--text-secondary)">{{ alarm.detail }}</div>
                  <div class="text-[10px] mt-0.5" style="color:var(--text-muted)">{{ alarm.location }}</div>
                  <div class="flex items-center gap-2 mt-2">
                    <span class="text-[10px] font-mono" style="color:var(--text-muted)">
                      {{ svc.formatTime(alarm.time) }}
                    </span>
                    @if (acknowledged.has(alarm.id)) {
                      <span class="text-[10px] font-mono text-ok">✓ Acknowledged</span>
                    } @else {
                      <button class="btn btn-xs btn-danger ml-auto"
                              (click)="acknowledge(alarm.id)">Acknowledge</button>
                    }
                  </div>
                </div>
              </div>
            }
            @empty {
              <div class="flex flex-col items-center py-8 gap-2">
                <div class="text-2xl">✓</div>
                <div class="text-[10px] font-mono text-ok">No critical alarms</div>
              </div>
            }
          </div>
        </div>

        <!-- Warning -->
        <div class="card">
          <div class="card-header">
            <div>
              <div class="card-title" style="color:var(--warning-text)">⚡ Warning Alarms</div>
              <div class="text-[10px] mt-0.5" style="color:var(--text-muted)">Monitor closely</div>
            </div>
          </div>
          <div class="space-y-2">
            @for (alarm of warningAlarms(); track alarm.id) {
              <div class="flex items-start gap-3 p-3 rounded-lg"
                   style="border-left:2px solid var(--warning-text);background:rgba(196,162,62,0.05)">
                <div class="text-lg flex-shrink-0">🟡</div>
                <div style="flex:1;min-width:0">
                  <div class="text-xs font-bold font-mono">{{ alarm.device }}</div>
                  <div class="text-xs mt-0.5" style="color:var(--text-secondary)">{{ alarm.detail }}</div>
                  <div class="text-[10px] mt-0.5" style="color:var(--text-muted)">{{ alarm.location }}</div>
                  <div class="flex items-center gap-2 mt-2">
                    <span class="text-[10px] font-mono" style="color:var(--text-muted)">
                      {{ svc.formatTime(alarm.time) }}
                    </span>
                    @if (acknowledged.has(alarm.id)) {
                      <span class="text-[10px] font-mono text-ok">✓ Acknowledged</span>
                    } @else {
                      <button class="btn btn-xs ml-auto"
                              (click)="acknowledge(alarm.id)">Acknowledge</button>
                    }
                  </div>
                </div>
              </div>
            }
            @empty {
              <div class="flex flex-col items-center py-8 gap-2">
                <div class="text-2xl">✓</div>
                <div class="text-[10px] font-mono text-ok">No warnings</div>
              </div>
            }
          </div>
        </div>
      </div>
    </div>
  `,
})
export class AlertsComponent implements OnInit {
  svc         = inject(DeviceService)
  acknowledged = new Set<string>()
  dismissed    = new Set<string>()

  criticalAlarms = computed(() => this.svc.alarms().filter(a => a.type === 'Critical'))
  warningAlarms  = computed(() => this.svc.alarms().filter(a => a.type === 'Warning'))
  unackCount     = computed(() =>
    this.svc.alarms().filter(a => !this.acknowledged.has(a.id)).length
  )

  acknowledge(id: string): void {
    this.dismissed.add(id)
    setTimeout(() => { this.acknowledged.add(id); this.dismissed.delete(id) }, 350)
  }

  acknowledgeAll(): void {
    this.svc.alarms().forEach(a => this.acknowledged.add(a.id))
  }

  async ngOnInit(): Promise<void> {
    await this.svc.fetchAlarms()
  }
}
