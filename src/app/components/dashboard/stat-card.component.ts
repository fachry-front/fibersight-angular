import { Component, Input } from '@angular/core'
import { CommonModule } from '@angular/common'
import { SafeHtmlPipe } from '../common/safe-html.pipe'

export interface StatCardData {
  label:  string
  value:  number | string
  unit:   string | null
  delta:  string
  up:     boolean
  accent: string
  icon:   string
}

@Component({
  selector: 'app-stat-card',
  standalone: true,
  imports: [CommonModule, SafeHtmlPipe],
  template: `
    <div class="stat-card" [style.--accent]="card.accent">
      <div class="absolute top-3 right-3 w-8 h-8 rounded-lg flex items-center justify-center"
           style="background:rgba(128,120,100,0.08)">
        <svg class="w-4 h-4" viewBox="0 0 24 24" fill="none"
             stroke="currentColor" stroke-width="1.8"
             [style.color]="card.accent"
             [innerHTML]="card.icon | safeHtml"></svg>
      </div>
      <div class="stat-lbl">{{ card.label }}</div>
      <div class="stat-val mt-1" [style.color]="card.accent">
        {{ card.value }}
        @if (card.unit) {
          <span class="text-base font-normal ml-1" style="color:var(--text-muted)">
            {{ card.unit }}
          </span>
        }
      </div>
      <div class="stat-delta"
           [style.color]="card.up ? 'var(--normal-text)' : 'var(--critical-text)'">
        {{ card.up ? '▲' : '▼' }} {{ card.delta }}
      </div>
    </div>
  `,
})
export class StatCardComponent {
  @Input({ required: true }) card!: StatCardData
}
