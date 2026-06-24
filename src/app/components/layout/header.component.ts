import { Component, Input, Output, EventEmitter, inject } from '@angular/core'
import { RouterLink } from '@angular/router'
import { CommonModule } from '@angular/common'
import { FormsModule } from '@angular/forms'
import { ThemeService } from '../../services/theme.service'
import { DeviceService } from '../../services/device.service'

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, CommonModule, FormsModule],
  template: `
    <header class="flex items-center gap-2 px-3 md:px-5 flex-shrink-0"
            style="height:56px;border-bottom:1px solid var(--border);
                   background:var(--bg-surface)">

      <!-- Hamburger (mobile only) -->
      <button class="lg:hidden w-8 h-8 rounded-lg flex items-center justify-center btn"
              (click)="menuClick.emit()">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
             stroke="currentColor" stroke-width="2.2">
          <line x1="3" y1="6"  x2="21" y2="6"/>
          <line x1="3" y1="12" x2="21" y2="12"/>
          <line x1="3" y1="18" x2="21" y2="18"/>
        </svg>
      </button>

      <!-- Search -->
      <div class="relative hidden sm:block" style="width:260px">
        <svg class="absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none w-3.5 h-3.5"
             style="color:var(--text-muted)" viewBox="0 0 24 24" fill="none"
             stroke="currentColor" stroke-width="2">
          <circle cx="11" cy="11" r="8"/>
          <path d="m21 21-4.35-4.35"/>
        </svg>
        <input id="header-search"
               type="text"
               placeholder="Search device, OLT, ODP..."
               [(ngModel)]="searchQuery"
               class="form-input pl-9 py-1.5 text-xs"
               style="height:34px"/>
      </div>

      <div class="flex-1"></div>

      <!-- Time -->
      <div class="hidden lg:flex items-center gap-1.5 text-[10px] font-mono flex-shrink-0"
           style="color:var(--text-muted)">
        {{ timeStr }}
      </div>

      <!-- Theme indicator (schedule-locked, re-syncs on click) -->
      <button class="btn btn-xs flex items-center gap-1.5 flex-shrink-0"
              title="Theme is controlled by time schedule (Dark 17:00–05:00)"
              (click)="themeSvc.syncToSchedule()">
        @if (themeSvc.isDark()) {
          <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none"
               stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="5"/>
            <line x1="12" y1="1" x2="12" y2="3"/>
            <line x1="12" y1="21" x2="12" y2="23"/>
            <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/>
            <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/>
            <line x1="1" y1="12" x2="3" y2="12"/>
            <line x1="21" y1="12" x2="23" y2="12"/>
          </svg>
          <span class="hidden sm:inline">Light (Scheduled)</span>
        } @else {
          <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none"
               stroke="currentColor" stroke-width="2">
            <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
          </svg>
          <span class="hidden sm:inline">Dark (Scheduled)</span>
        }
      </button>

      <!-- Alarm bell -->
      <a routerLink="/alerts"
         class="relative w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 btn">
        <svg class="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none"
             stroke="currentColor" stroke-width="2"
             [style.color]="deviceSvc.alarms().length > 0
               ? 'var(--critical-text)' : 'var(--text-secondary)'">
          <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/>
          <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/>
        </svg>
        @if (deviceSvc.unackCount() > 0) {
          <span class="absolute -top-1 -right-1 w-4 h-4 rounded-full flex items-center
                       justify-center text-[8px] font-mono font-bold"
                style="background:#c25050;color:#fff;
                       border:1.5px solid var(--bg-surface)">
            {{ deviceSvc.unackCount() > 9 ? '9+' : deviceSvc.unackCount() }}
          </span>
        }
      </a>

      <!-- Profile -->
      <div class="flex items-center gap-2 px-2.5 py-1.5 rounded-xl cursor-pointer flex-shrink-0"
           style="background:var(--bg-card);border:1px solid var(--border)">
        <div class="w-6 h-6 rounded-full flex items-center justify-center
                    text-[10px] font-bold"
             style="background:var(--accent-gold);color:var(--text-inverse)">A</div>
        <div class="hidden md:block">
          <div class="text-xs font-semibold" style="color:var(--text-primary)">Admin</div>
          <div class="text-[9px] font-mono" style="color:var(--text-muted)">NOC Engineer</div>
        </div>
      </div>
    </header>
  `,
})
export class HeaderComponent {
  themeSvc  = inject(ThemeService)
  deviceSvc = inject(DeviceService)

  @Input()  timeStr = ''
  @Output() menuClick = new EventEmitter<void>()

  searchQuery = ''
}
