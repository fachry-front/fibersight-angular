import { Component, inject, signal } from '@angular/core'
import { CommonModule } from '@angular/common'
import { FormsModule } from '@angular/forms'
import { ThemeService } from '../../services/theme.service'

@Component({
  selector: 'app-settings',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="space-y-4">
      <div class="page-hdr">
        <div>
          <div class="page-title">Settings</div>
          <div class="page-subtitle">System configuration & preferences</div>
        </div>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-4">

        <div class="card">
          <div class="card-title mb-4">⚡ Alarm Thresholds</div>
          <div class="space-y-3">
            @for (t of thresholdFields; track t.key) {
              <div class="flex items-center justify-between py-2 border-b"
                   style="border-color:rgba(200,195,170,0.07)">
                <div>
                  <div class="text-xs font-medium" style="color:var(--text-primary)">{{ t.label }}</div>
                  <div class="text-[10px] mt-0.5" style="color:var(--text-muted)">{{ t.sub }}</div>
                </div>
                <div class="flex items-center gap-2">
                  <input [(ngModel)]="thresholds[t.key]" type="number" [step]="t.step"
                         class="form-input text-[11px] font-mono text-right"
                         style="width:72px;padding:4px 8px"/>
                  <span class="text-[10px] font-mono" style="color:var(--accent-gold)">{{ t.unit }}</span>
                </div>
              </div>
            }
          </div>
          <button class="btn btn-primary btn-xs mt-4" (click)="save('Threshold')">
            Save Thresholds
          </button>
        </div>

        <div class="card">
          <div class="card-title mb-4">📡 MQTT Configuration</div>
          <div class="space-y-3">
            <div>
              <label class="form-label">Broker Address</label>
              <input [(ngModel)]="mqtt.broker" class="form-input"/>
            </div>
            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="form-label">Port</label>
                <input [(ngModel)]="mqtt.port" type="number" class="form-input"/>
              </div>
              <div>
                <label class="form-label">Poll Interval (sec)</label>
                <input [(ngModel)]="mqtt.interval" type="number" class="form-input"/>
              </div>
            </div>
            <div>
              <label class="form-label">Topic</label>
              <input [(ngModel)]="mqtt.topic" class="form-input"/>
            </div>
            <div class="flex items-center justify-between py-2 border-t"
                 style="border-color:rgba(200,195,170,0.07)">
              <div>
                <div class="text-xs font-medium" style="color:var(--text-primary)">Enable TLS</div>
                <div class="text-[10px] mt-0.5" style="color:var(--text-muted)">Enkripsi koneksi MQTT</div>
              </div>
              <div class="toggle-track" [class.on]="toggles['mqttTLS']"
                   (click)="toggles['mqttTLS'] = !toggles['mqttTLS']">
                <div class="toggle-thumb"></div>
              </div>
            </div>
          </div>
          <button class="btn btn-primary btn-xs mt-4" (click)="save('MQTT')">
            Save MQTT Config
          </button>
        </div>

        <div class="card">
          <div class="card-title mb-4">🔔 Notifications</div>
          <div class="space-y-1">
            @for (item of notifItems; track item.key) {
              <div class="flex items-center justify-between py-2.5 border-b"
                   style="border-color:rgba(200,195,170,0.07)">
                <div>
                  <div class="text-xs font-medium" style="color:var(--text-primary)">{{ item.label }}</div>
                  <div class="text-[10px] mt-0.5" style="color:var(--text-muted)">{{ item.sub }}</div>
                </div>
                <div class="toggle-track" [class.on]="toggles[item.key]"
                     (click)="toggles[item.key] = !toggles[item.key]">
                  <div class="toggle-thumb"></div>
                </div>
              </div>
            }
          </div>
        </div>

        <div class="card">
          <div class="card-title mb-4">⊙ System Information</div>

          <div class="flex items-center justify-between py-2 border-b mb-2"
               style="border-color:rgba(200,195,170,0.07)">
            <div>
              <div class="text-xs font-medium" style="color:var(--text-primary)">Theme Mode</div>
              <div class="text-[10px] mt-0.5" style="color:var(--text-muted)">
                Auto: Dark 17:00–05:00 · Light 05:01–16:59
              </div>
            </div>
            <div class="flex items-center gap-2">
              <span class="text-[10px] font-mono"
                    [style.color]="themeSvc.isDark() ? 'var(--accent-gold)' : 'var(--accent-blue)'">
                {{ themeSvc.isDark() ? '🌙 Dark' : '☀️ Light' }}
              </span>
              <button class="btn btn-xs" (click)="themeSvc.toggle()">Toggle</button>
            </div>
          </div>

          <div class="space-y-1">
            @for (s of sysInfo; track s.label) {
              <div class="flex items-center justify-between py-1">
                <span class="text-[11px]" style="color:var(--text-muted)">{{ s.label }}</span>
                <span class="text-[11px] font-mono"
                      [style.color]="s.ok ? 'var(--normal-text)' : 'var(--accent-gold)'">
                  {{ s.val }}
                </span>
              </div>
            }
          </div>
          <div class="text-[9px] font-mono text-center mt-4 pt-3 border-t"
               style="color:rgba(200,195,170,0.2);border-color:rgba(200,195,170,0.07)">
            © 2026 FiberSight v1.0.0 — Angular Edition · PT. SOLU
          </div>
        </div>
      </div>

      @if (toastVis()) {
        <div class="toast">✓ {{ toast() }}</div>
      }
    </div>
  `,
})
export class SettingsComponent {
  themeSvc = inject(ThemeService)
  toast    = signal('')
  toastVis = signal(false)
  private toastTimer: any

  thresholds: Record<string, number> = {
    rxCritical: -28, rxWarning: -24, tempCritical: 65, tempWarning: 55
  }

  mqtt = { broker: 'mqtt://localhost:1883', port: 1883, topic: 'fibersight/+/telemetry', interval: 4 }

  toggles: Record<string, boolean> = {
    emailNotif: true, smsNotif: false, mqttTLS: true, autoAck: false, liveUpdate: true
  }

  thresholdFields = [
    { key: 'rxCritical',   label: 'Rx Power Critical',  sub: 'Trigger critical alarm di bawah nilai ini', unit: 'dBm', step: 1 },
    { key: 'rxWarning',    label: 'Rx Power Warning',   sub: 'Trigger warning alarm di bawah nilai ini',  unit: 'dBm', step: 1 },
    { key: 'tempCritical', label: 'Temperature Critical', sub: 'Alert suhu terlalu tinggi',                unit: '°C',  step: 1 },
    { key: 'tempWarning',  label: 'Temperature Warning',  sub: 'Threshold suhu warning',                   unit: '°C',  step: 1 },
  ]

  notifItems = [
    { key: 'emailNotif', label: 'Email Notifications',  sub: 'Kirim alert via email' },
    { key: 'smsNotif',   label: 'SMS Notifications',    sub: 'SMS untuk critical alarm' },
    { key: 'autoAck',    label: 'Auto Acknowledge',     sub: 'Auto-ack alarm yang resolved' },
    { key: 'liveUpdate', label: 'Live Data Update',     sub: 'Simulasi data IoT tiap 4 detik' },
  ]

  sysInfo = [
    { label: 'Framework',       val: 'Angular 17 Standalone', ok: false },
    { label: 'Build Tool',      val: 'Angular CLI + Webpack',  ok: false },
    { label: 'Charts',          val: 'SVG Native',             ok: false },
    { label: 'State',           val: 'Angular Signals',        ok: false },
    { label: 'Data Collection', val: 'Active',  ok: true },
    { label: 'MQTT Broker',     val: 'Connected', ok: true },
    { label: 'API Server',      val: 'Healthy',   ok: true },
    { label: 'Database',        val: 'Healthy',   ok: true },
  ]

  save(section: string): void {
    clearTimeout(this.toastTimer)
    this.toast.set(`${section} settings saved`)
    this.toastVis.set(true)
    this.toastTimer = setTimeout(() => this.toastVis.set(false), 2400)
  }
}