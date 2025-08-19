import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

export type StatusChipVariant = 'draft' | 'ready' | 'requested' | 'progress' | 'quoted' | 'booked' | 'rejected' | 'success' | 'warning' | 'error' | 'info';
export type StatusChipSize = 'sm' | 'md' | 'lg';

@Component({
  selector: 'app-status-chip',
  standalone: true,
  imports: [CommonModule],
  template: `
    <span [class]="chipClasses">
      <span *ngIf="showDot" class="status-chip__dot"></span>
      <span class="status-chip__text">{{ text }}</span>
      <span *ngIf="count !== undefined" class="status-chip__count">({{ count }})</span>
    </span>
  `,
  styleUrls: ['./status-chip.component.scss']
})
export class StatusChipComponent {
  @Input() text: string = '';
  @Input() variant: StatusChipVariant = 'info';
  @Input() size: StatusChipSize = 'md';
  @Input() showDot: boolean = true;
  @Input() count?: number;

  get chipClasses(): string {
    return [
      'status-chip',
      `status-chip--${this.variant}`,
      `status-chip--${this.size}`
    ].join(' ');
  }
}
