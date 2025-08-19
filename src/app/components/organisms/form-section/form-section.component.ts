import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-form-section',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="form-section" [class.form-section--collapsed]="collapsed">
      <button
        type="button"
        class="form-section__header"
        [class.form-section__header--collapsible]="collapsible"
        (click)="onToggle()"
        [attr.aria-expanded]="!collapsed"
        [attr.aria-controls]="sectionId"
      >
        <div class="form-section__header-content">
          <h3 class="form-section__title">{{ title }}</h3>
          <p *ngIf="subtitle" class="form-section__subtitle">{{ subtitle }}</p>
        </div>
        
        <div *ngIf="collapsible" class="form-section__toggle">
          <svg 
            width="16" 
            height="16" 
            viewBox="0 0 24 24" 
            fill="none" 
            stroke="currentColor" 
            stroke-width="2"
            [class.form-section__toggle--rotated]="collapsed"
          >
            <polyline points="6,9 12,15 18,9"></polyline>
          </svg>
        </div>
      </button>
      
      <div 
        [id]="sectionId"
        class="form-section__content"
        [class.form-section__content--collapsed]="collapsed"
        [attr.aria-hidden]="collapsed"
      >
        <div class="form-section__body">
          <ng-content></ng-content>
        </div>
      </div>
    </div>
  `,
  styleUrls: ['./form-section.component.scss']
})
export class FormSectionComponent {
  @Input() title: string = '';
  @Input() subtitle?: string;
  @Input() collapsible: boolean = true;
  @Input() collapsed: boolean = false;
  @Input() sectionId: string = `section-${Math.random().toString(36).substr(2, 9)}`;

  @Output() toggleChange = new EventEmitter<boolean>();

  onToggle(): void {
    if (this.collapsible) {
      this.collapsed = !this.collapsed;
      this.toggleChange.emit(this.collapsed);
    }
  }
}
