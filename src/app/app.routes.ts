import { Routes } from '@angular/router'

export const routes: Routes = [
  { path: '', redirectTo: 'overview', pathMatch: 'full' },
  {
    path: 'overview',
    loadComponent: () => import('./pages/overview/overview.component').then(m => m.OverviewComponent),
    title: 'Overview — FiberSight'
  },
  {
    path: 'devices',
    loadComponent: () => import('./pages/devices/devices.component').then(m => m.DevicesComponent),
    title: 'Devices — FiberSight'
  },
  {
    path: 'topology',
    loadComponent: () => import('./pages/topology/topology.component').then(m => m.TopologyComponent),
    title: 'Fiber Topology — FiberSight'
  },
  {
    path: 'analytics',
    loadComponent: () => import('./pages/analytics/analytics.component').then(m => m.AnalyticsComponent),
    title: 'Analytics — FiberSight'
  },
  {
    path: 'alerts',
    loadComponent: () => import('./pages/alerts/alerts.component').then(m => m.AlertsComponent),
    title: 'Alarm Center — FiberSight'
  },
  {
    path: 'settings',
    loadComponent: () => import('./pages/settings/settings.component').then(m => m.SettingsComponent),
    title: 'Settings — FiberSight'
  },
  { path: '**', redirectTo: 'overview' }
]
