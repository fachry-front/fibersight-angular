import { Component, Input, Output, EventEmitter, inject } from '@angular/core'
import { RouterLink, RouterLinkActive } from '@angular/router'
import { CommonModule } from '@angular/common'
import { DeviceService } from '../../services/device.service'

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, CommonModule],
  template: `
    <aside class="flex flex-col h-screen flex-shrink-0 z-[95]
                  fixed lg:static transition-transform duration-300 ease-in-out"
           [style.transform]="sidebarTransform"
           style="width:200px;background:#161412;border-right:1px solid rgba(200,195,170,0.08)">

      <!-- Logo -->
      <div class="px-4 py-4 flex items-center justify-between flex-shrink-0"
           style="border-bottom:1px solid rgba(200,195,170,0.08)">
        <div class="flex items-center gap-2.5">
          <div class="w-8 h-8 rounded-xl flex items-center justify-center"
               style="background:#c4a23e">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"
                 stroke="#131210" stroke-width="2.5" stroke-linecap="round">
              <path d="M3 12h4l3-9 4 18 3-9h4"/>
            </svg>
          </div>
          <div>
            <div class="text-sm font-bold" style="color:#e8e4d8;font-family:'Plus Jakarta Sans'">
              FiberSight
            </div>
            <div class="text-[9px] font-mono" style="color:rgba(200,195,170,0.3)">
              by PT. SOLU
            </div>
          </div>
        </div>
        <button class="lg:hidden w-7 h-7 rounded-lg flex items-center justify-center"
                style="background:rgba(200,195,170,0.06)"
                (click)="close.emit()">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none"
               stroke="#9a9480" stroke-width="2.5">
            <line x1="18" y1="6" x2="6" y2="18"/>
            <line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>
      </div>

      <!-- Nav -->
      <nav class="flex-1 px-2 py-3 overflow-y-auto flex flex-col gap-0.5">
        <div class="section-label">Main</div>

        <a routerLink="/overview" routerLinkActive="active"
           class="nav-item" (click)="close.emit()">
          <svg class="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="none"
               stroke="currentColor" stroke-width="1.8" style="opacity:0.7">
            <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>
            <polyline points="9 22 9 12 15 12 15 22"/>
          </svg>
          <span>Overview</span>
        </a>

        <a routerLink="/devices" routerLinkActive="active"
           class="nav-item" (click)="close.emit()">
          <svg class="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="none"
               stroke="currentColor" stroke-width="1.8" style="opacity:0.7">
            <rect width="20" height="14" x="2" y="3" rx="2"/>
            <path d="M8 21h8m-4-4v4"/>
          </svg>
          <span>Devices</span>
        </a>

        <a routerLink="/topology" routerLinkActive="active"
           class="nav-item" (click)="close.emit()">
          <svg class="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="none"
               stroke="currentColor" stroke-width="1.8" style="opacity:0.7">
            <circle cx="18" cy="18" r="3"/><circle cx="6" cy="6" r="3"/>
            <path d="M6 21V9a9 9 0 0 0 9 9"/>
          </svg>
          <span>Fiber Topology</span>
        </a>

        <a routerLink="/analytics" routerLinkActive="active"
           class="nav-item" (click)="close.emit()">
          <svg class="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="none"
               stroke="currentColor" stroke-width="1.8" style="opacity:0.7">
            <line x1="18" x2="18" y1="20" y2="10"/>
            <line x1="12" x2="12" y1="20" y2="4"/>
            <line x1="6" x2="6" y1="20" y2="14"/>
          </svg>
          <span>Analytics</span>
        </a>

        <a routerLink="/alerts" routerLinkActive="active"
           class="nav-item" (click)="close.emit()">
          <svg class="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="none"
               stroke="currentColor" stroke-width="1.8" style="opacity:0.7">
            <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/>
            <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>
          </svg>
          <span>Alarm Center</span>
          @if (deviceSvc.unackCount() > 0) {
            <span class="ml-auto text-[9px] font-mono px-1.5 py-0.5 rounded-full font-bold"
                  style="background:#c25050;color:#fff">
              {{ deviceSvc.unackCount() }}
            </span>
          }
        </a>

        <div class="section-label mt-2">Config</div>

        <a routerLink="/settings" routerLinkActive="active"
           class="nav-item" (click)="close.emit()">
          <svg class="w-4 h-4 flex-shrink-0" viewBox="0 0 24 24" fill="none"
               stroke="currentColor" stroke-width="1.8" style="opacity:0.7">
            <circle cx="12" cy="12" r="3"/>
            <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>
          </svg>
          <span>Settings</span>
        </a>
      </nav>

      <!-- System Status -->
      <div class="px-3 py-3 flex-shrink-0"
           style="border-top:1px solid rgba(200,195,170,0.08)">
        <div class="flex items-center gap-2.5 px-2.5 py-2.5 rounded-xl mb-2"
             style="background:rgba(200,195,170,0.05)">
          <div class="w-2 h-2 rounded-full flex-shrink-0"
               style="background:#6aaa56;box-shadow:0 0 6px rgba(106,170,86,0.7);
                      animation:pulse-dot 2.2s ease-in-out infinite"></div>
          <div>
            <div class="text-xs font-semibold" style="color:#e8e4d8">System Status</div>
            <div class="text-[10px] font-mono" style="color:#6aaa56">All systems operational</div>
          </div>
        </div>
        <div class="text-[9px] font-mono text-center mt-2"
             style="color:rgba(200,195,170,0.2)">
          © 2026 FiberSight · PT. SOLU
        </div>
      </div>
    </aside>
  `,
})
export class SidebarComponent {
  deviceSvc = inject(DeviceService)

  /** Whether the sidebar is open (mobile) */
  @Input() open = false

  /** Emitted when the sidebar should close (mobile) */
  @Output() close = new EventEmitter<void>()

  /** Whether viewport is desktop width (≥1024px) */
  @Input() isDesktop = false

  get sidebarTransform(): string {
    // On desktop always visible; on mobile controlled by `open`
    if (this.isDesktop) return 'translateX(0)'
    return this.open ? 'translateX(0)' : 'translateX(-100%)'
  }
}
