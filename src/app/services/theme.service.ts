import { Injectable, signal } from '@angular/core'

@Injectable({ providedIn: 'root' })
export class ThemeService {
  isDark = signal<boolean>(this.shouldBeDark())

  constructor() {
    this.applyTheme()
    // Auto-sync every minute to keep theme locked to schedule
    setInterval(() => {
      const shouldDark = this.shouldBeDark()
      if (shouldDark !== this.isDark()) {
        this.isDark.set(shouldDark)
        this.applyTheme()
      }
    }, 60_000)
  }

  // Dark: 17:00 – 05:00 | Light: 05:01 – 16:59
  private shouldBeDark(): boolean {
    const h = new Date().getHours()
    return h >= 17 || h < 5
  }

  /**
   * Re-sync theme to the current time schedule.
   * This replaces the free-toggle — no manual override is allowed.
   * The theme is always determined by shouldBeDark().
   */
  syncToSchedule(): void {
    const shouldDark = this.shouldBeDark()
    this.isDark.set(shouldDark)
    this.applyTheme()
  }

  /** @deprecated Use syncToSchedule() — theme is locked to time schedule */
  toggle(): void {
    this.syncToSchedule()
  }

  private applyTheme(): void {
    const html = document.documentElement
    if (this.isDark()) {
      html.classList.add('dark')
      html.classList.remove('light')
    } else {
      html.classList.remove('dark')
      html.classList.add('light')
    }
  }
}
