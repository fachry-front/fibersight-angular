import {
  Component, OnInit, OnDestroy, signal,
  HostListener, inject
} from '@angular/core'
import { RouterOutlet } from '@angular/router'
import { CommonModule } from '@angular/common'
import { FormsModule } from '@angular/forms'
import { ThemeService } from './services/theme.service'
import { DeviceService } from './services/device.service'
import { SidebarComponent } from './components/layout/sidebar.component'
import { HeaderComponent } from './components/layout/header.component'

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule, FormsModule, SidebarComponent, HeaderComponent],
  template: `
    <!-- SOLU Loading Screen -->
    @if (loading()) {
      <div class="solu-loading">
        <div class="solu-glow-1"></div>
        <div class="solu-glow-2"></div>
        <div class="solu-logo-wrap">
          <div class="solu-orbit-ring">
            <div class="solu-orbit-dot solu-dot-1"></div>
            <div class="solu-orbit-dot solu-dot-2"></div>
            <div class="solu-orbit-dot solu-dot-3"></div>
            <div class="solu-orbit-dot solu-dot-4"></div>
          </div>
          <div class="solu-center-icon">
            <svg width="26" height="26" viewBox="0 0 24 24" fill="none"
                 stroke="#c4a23e" stroke-width="2.2" stroke-linecap="round">
              <path d="M3 12h4l3-9 4 18 3-9h4"/>
            </svg>
            <div class="solu-pulse-ring"></div>
            <div class="solu-pulse-ring solu-pulse-2"></div>
          </div>
        </div>
        <div class="solu-brand">
          <div class="solu-pt-name">PT. SOLU</div>
          <div class="solu-product-name">FiberSight</div>
          <div class="solu-product-sub">Optical Monitoring System</div>
        </div>
        <div class="solu-progress-wrap">
          <div class="solu-progress-track">
            <div class="solu-progress-fill"></div>
          </div>
          <div class="solu-progress-label">INITIALIZING SYSTEM...</div>
        </div>
      </div>
    }

    <!-- App Shell -->
    @if (!loading()) {
      <div class="app-shell">

        <!-- Mobile overlay -->
        @if (sidebarOpen()) {
          <div class="fixed inset-0 z-[90] lg:hidden"
               style="background:rgba(0,0,0,0.6);backdrop-filter:blur(3px)"
               (click)="sidebarOpen.set(false)"></div>
        }

        <!-- Sidebar — isDesktop() ensures transform is always translateX(0) on desktop -->
        <app-sidebar
          [open]="sidebarOpen()"
          [isDesktop]="isDesktop()"
          (close)="sidebarOpen.set(false)">
        </app-sidebar>

        <!-- Main content area -->
        <div class="main-wrap min-w-0" style="margin-left: 0">

          <!-- Header -->
          <app-header
            [timeStr]="timeStr"
            (menuClick)="sidebarOpen.set(!sidebarOpen())">
          </app-header>

          <!-- Page content -->
          <main class="page-area">
            <router-outlet/>
          </main>
        </div>
      </div>
    }
  `,
})
export class AppComponent implements OnInit, OnDestroy {
  themeSvc  = inject(ThemeService)
  deviceSvc = inject(DeviceService)

  loading     = signal(true)
  sidebarOpen = signal(false)

  /** Tracks whether the viewport is desktop-width (≥ 1024 px).
   *  Passed to SidebarComponent to override transform instead of using
   *  the broken [class.lg:!translate-x-0] Tailwind binding. */
  isDesktop = signal(typeof window !== 'undefined' && window.innerWidth >= 1024)

  timeStr = ''
  private clockTimer: any

  ngOnInit(): void {
    setTimeout(() => this.loading.set(false), 2200)
    this.updateTime()
    this.clockTimer = setInterval(() => this.updateTime(), 1000)
  }

  ngOnDestroy(): void {
    clearInterval(this.clockTimer)
  }

  updateTime(): void {
    this.timeStr = new Date().toLocaleString('id-ID', {
      day: '2-digit', month: 'short', year: 'numeric',
      hour: '2-digit', minute: '2-digit', second: '2-digit'
    })
  }

  @HostListener('window:resize')
  onResize(): void {
    const desktop = window.innerWidth >= 1024
    this.isDesktop.set(desktop)
    if (desktop) this.sidebarOpen.set(false)
  }
}
