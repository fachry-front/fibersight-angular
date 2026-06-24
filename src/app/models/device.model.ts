export interface Device {
  id:          string
  type:        'OLT' | 'ODP'
  location:    string
  area:        string
  rxPower:     number
  txPower:     number
  temperature: number
  uptime:      string
  onu:         number
  lat:         number
  lng:         number
  status:      'Normal' | 'Warning' | 'Critical' | 'Offline'
  lastSeen:    string
  createdAt?:  string
}

export interface TelemetryPoint {
  time:  string
  value: number
}

export interface Alarm {
  id:       string
  device:   string
  type:     'Critical' | 'Warning'
  detail:   string
  location: string
  time:     string
  rxPower:  number
}

export interface Analytics {
  critical:    number
  warning:     number
  normal:      number
  total:       number
  avgRx:       number
  healthScore: number
  activeOlt:   number
  activeOdp:   number
}

// Threshold constants (PDR §4)
export const THRESHOLD = {
  NORMAL_MIN:   -24,
  WARNING_MIN:  -27,
  CRITICAL_MAX: -28,
  TEMP_WARN:     55,
  TEMP_CRIT:     65,
  HISTORY_LIMIT: 30,
} as const

export function getStatus(rxPower: number): Device['status'] {
  if (rxPower <= THRESHOLD.CRITICAL_MAX) return 'Critical'
  if (rxPower  < THRESHOLD.NORMAL_MIN)  return 'Warning'
  return 'Normal'
}

export function getRxClass(rxPower: number): string {
  if (rxPower <= THRESHOLD.CRITICAL_MAX) return 'td-crit'
  if (rxPower  < THRESHOLD.NORMAL_MIN)  return 'td-warn'
  return 'td-ok'
}

export function getBadgeClass(status: string): string {
  if (status === 'Critical') return 'badge-critical'
  if (status === 'Warning')  return 'badge-warning'
  if (status === 'Normal')   return 'badge-normal'
  return 'badge-offline'
}

export function getRxColor(rxPower: number): string {
  if (rxPower <= THRESHOLD.CRITICAL_MAX) return 'var(--critical-text)'
  if (rxPower  < THRESHOLD.NORMAL_MIN)  return 'var(--warning-text)'
  return 'var(--normal-text)'
}
