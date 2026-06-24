import { Component, Input } from '@angular/core'
import { CommonModule } from '@angular/common'
import { getBadgeClass } from '../../models/device.model'

@Component({
  selector: 'app-badge',
  standalone: true,
  imports: [CommonModule],
  template: `<span class="badge" [class]="badgeClass">{{ status }}</span>`
})
export class BadgeComponent {
  @Input() status: string = 'Normal'
  get badgeClass(): string { return getBadgeClass(this.status) }
}
