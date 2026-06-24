import { Injectable, signal, computed } from '@angular/core'
import { io, Socket } from 'socket.io-client'
import { environment } from '../../environments/environment'
import {
  Device, Alarm, Analytics, TelemetryPoint,
  THRESHOLD, getStatus
} from '../models/device.model'

@Injectable({ providedIn: 'root' })
export class DeviceService {
  // ── Signals (Angular equivalent of Vue ref/computed) ──
  devices          = signal<Device[]>([])
  rxHistories      = signal<Record<string, TelemetryPoint[]>>({})
  selectedDeviceId = signal<string | null>(null)
  alarms           = signal<Alarm[]>([])
  loading          = signal<boolean>(false)
  error            = signal<string | null>(null)

  private socket: Socket | null = null

  // ── Computed ──
  selectedDevice = computed(() =>
    this.devices().find(d => d.id === this.selectedDeviceId()) ?? null
  )

  analytics = computed<Analytics>(() => {
    const d        = this.devices()
    const critical = d.filter(x => x.status === 'Critical').length
    const warning  = d.filter(x => x.status === 'Warning').length
    const normal   = d.filter(x => x.status === 'Normal').length
    const avgRx    = d.length ? d.reduce((s, x) => s + x.rxPower, 0) / d.length : 0
    const health   = Math.max(0, Math.round(100 - critical * 7 - warning * 2.5))
    return {
      critical, warning, normal,
      total:       d.length,
      avgRx:       parseFloat(avgRx.toFixed(2)),
      healthScore: health,
      activeOlt:   d.filter(x => x.type === 'OLT').length,
      activeOdp:   d.filter(x => x.type === 'ODP').length,
    }
  })

  odps = computed(() => this.devices().filter(d => d.type === 'ODP'))
  olts = computed(() => this.devices().filter(d => d.type === 'OLT'))

  unackCount = signal<number>(0)

  // ── API ──
  async fetchDevices(): Promise<void> {
    this.loading.set(true)
    this.error.set(null)
    try {
      const res  = await fetch(`${environment.apiUrl}/api/devices`)
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      
      const rawData = await res.json()
      
      // Proteksi Data: Ekstrak array jika backend membungkusnya dalam object (data / devices)
      const data: Device[] = Array.isArray(rawData) 
        ? rawData 
        : (rawData.devices || rawData.data || [])
        
      this.devices.set(data)

      // Init histories
      const histories = { ...this.rxHistories() }
      data.forEach(d => {
        if (!histories[d.id]) {
          histories[d.id] = [{ time: d.lastSeen, value: d.rxPower }]
        }
      })
      this.rxHistories.set(histories)
    } catch (err: any) {
      this.error.set(err.message)
    } finally {
      this.loading.set(false)
    }
  }

  async fetchHistory(deviceId: string): Promise<void> {
    try {
      const res  = await fetch(`${environment.apiUrl}/api/devices/${deviceId}/history`)
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const data: TelemetryPoint[] = await res.json()
      this.rxHistories.update(h => ({ ...h, [deviceId]: data }))
    } catch (err) {
      console.error(`fetchHistory(${deviceId}) error:`, err)
    }
  }

  async fetchAlarms(): Promise<void> {
    try {
      const res  = await fetch(`${environment.apiUrl}/api/alarms`)
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const data: Alarm[] = await res.json()
      this.alarms.set(data)
      this.unackCount.set(data.length)
    } catch (err) {
      console.error('fetchAlarms error:', err)
    }
  }

  async addDevice(deviceData: Partial<Device>): Promise<boolean> {
    try {
      const res = await fetch(`${environment.apiUrl}/api/devices`, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body:    JSON.stringify(deviceData),
      })
      if (res.status === 409) return false
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      const newDev: Device = await res.json()
      this.devices.update(devs => [...(Array.isArray(devs) ? devs : []), newDev])
      this.rxHistories.update(h => ({
        ...h,
        [newDev.id]: [{ time: newDev.lastSeen, value: newDev.rxPower }]
      }))
      return true
    } catch (err) {
      console.error('addDevice error:', err)
      return false
    }
  }

  async deleteDevice(id: string): Promise<void> {
    try {
      const res = await fetch(`${environment.apiUrl}/api/devices/${id}`, { method: 'DELETE' })
      if (!res.ok) throw new Error(`HTTP ${res.status}`)
      this.devices.update(devs => {
        const currentDevs = Array.isArray(devs) ? devs : []
        return currentDevs.filter(d => d.id !== id)
      })
      this.rxHistories.update(h => { const n = { ...h }; delete n[id]; return n })
      if (this.selectedDeviceId() === id) this.selectedDeviceId.set(null)
    } catch (err) {
      console.error('deleteDevice error:', err)
    }
  }

  selectDevice(id: string): void {
    this.selectedDeviceId.set(
      id === this.selectedDeviceId() ? null : id
    )
    if (this.selectedDeviceId()) this.fetchHistory(this.selectedDeviceId()!)
  }

  getDeviceHistory(id: string): TelemetryPoint[] {
    return this.rxHistories()[id] ?? []
  }

  // ── WebSocket ──
  startLiveSimulation(): void {
    if (this.socket) return
    this.socket = io(environment.socketUrl, {
      transports: ['websocket', 'polling']
    })

    this.socket.on('connect', () => {
      console.log('🔌 Angular WebSocket connected')
    })

    this.socket.on('telemetryUpdate', (data: any) => {
      // Update device signal dengan proteksi Array terjamin aman
      this.devices.update(devs => {
        const currentDevs = Array.isArray(devs) ? devs : []
        return currentDevs.map(d => d.id === data.id
          ? { ...d, rxPower: data.rxPower, status: data.status, lastSeen: data.lastSeen }
          : d
        )
      })

      // FIFO push — max 30 (PDR §6)
      this.rxHistories.update(h => {
        const hist = [...(h[data.id] ?? [])]
        hist.push({ time: data.lastSeen, value: data.rxPower })
        if (hist.length > THRESHOLD.HISTORY_LIMIT) hist.shift()
        return { ...h, [data.id]: hist }
      })
    })

    this.socket.on('connect_error', (err: any) => {
      console.warn('⚠️ WebSocket error:', err.message)
    })
  }

  stopLiveSimulation(): void {
    if (this.socket) {
      this.socket.disconnect()
      this.socket = null
    }
  }

  // Format time helper
  formatTime(ts: string): string {
    return new Date(ts).toLocaleTimeString('id-ID', {
      hour: '2-digit', minute: '2-digit', second: '2-digit'
    })
  }
}