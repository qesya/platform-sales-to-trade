import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StatusChipComponent } from '../../molecules/status-chip/status-chip.component';

export interface NavigationItem {
  id: string;
  label: string;
  count?: number;
  active?: boolean;
  disabled?: boolean;
}

@Component({
  selector: 'app-sidebar-navigation',
  standalone: true,
  imports: [CommonModule, StatusChipComponent],
  template: `
    <nav class="sidebar-nav" [class.sidebar-nav--collapsed]="collapsed">
      <div class="sidebar-nav__header">
        <div class="sidebar-nav__logo">
          <img 
            src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIiIGhlaWdodD0iMzIiIHZpZXdCb3g9IjAgMCAzMiAzMiIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjMyIiBoZWlnaHQ9IjMyIiByeD0iOCIgZmlsbD0iIzNCODJDNCIvPgo8cGF0aCBkPSJNOCA4SDE2VjI0SDhWOFoiIGZpbGw9IndoaXRlIi8+CjxwYXRoIGQ9Ik0xOCA4SDI0VjE2SDE4VjhaIiBmaWxsPSJ3aGl0ZSIvPgo8cGF0aCBkPSJNMTggMThIMjRWMjRIMThWMThaIiBmaWxsPSJ3aGl0ZSIvPgo8L3N2Zz4K" 
            alt="Logo"
            class="sidebar-nav__logo-image"
          />
          <span *ngIf="!collapsed" class="sidebar-nav__logo-text">{{ logoText }}</span>
        </div>
        
        <button 
          class="sidebar-nav__toggle"
          (click)="onToggle()"
          [attr.aria-label]="collapsed ? 'Expand sidebar' : 'Collapse sidebar'"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <path [attr.d]="collapsed ? 'm9 18 6-6-6-6' : 'm15 18-6-6 6-6'"></path>
          </svg>
        </button>
      </div>

      <div class="sidebar-nav__content">
        <div class="sidebar-nav__section">
          <h3 *ngIf="!collapsed" class="sidebar-nav__section-title">{{ title }}</h3>
          
          <ul class="sidebar-nav__list">
            <li 
              *ngFor="let item of items; trackBy: trackByItem"
              class="sidebar-nav__item"
            >
              <button
                class="sidebar-nav__link"
                [class.sidebar-nav__link--active]="item.active"
                [class.sidebar-nav__link--disabled]="item.disabled"
                [disabled]="item.disabled"
                (click)="onItemClick(item)"
                [attr.aria-label]="getItemLabel(item)"
              >
                <span class="sidebar-nav__link-text">{{ item.label }}</span>
                <span 
                  *ngIf="item.count !== undefined && item.count > 0" 
                  class="sidebar-nav__link-count"
                  [class.sidebar-nav__link-count--collapsed]="collapsed"
                >
                  {{ item.count }}
                </span>
              </button>
            </li>
          </ul>
        </div>
      </div>

      <div class="sidebar-nav__footer">
        <div class="sidebar-nav__user">
          <div class="sidebar-nav__user-avatar">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
              <circle cx="12" cy="7" r="4"></circle>
            </svg>
          </div>
          <div *ngIf="!collapsed" class="sidebar-nav__user-info">
            <div class="sidebar-nav__user-name">{{ userName }}</div>
            <div class="sidebar-nav__user-id">{{ userId }}</div>
          </div>
        </div>
      </div>
    </nav>
  `,
  styleUrls: ['./sidebar-navigation.component.scss']
})
export class SidebarNavigationComponent {
  @Input() title: string = 'Navigation';
  @Input() logoText: string = 'BANCO BPM';
  @Input() userName: string = 'John Doe';
  @Input() userId: string = 'JD123456';
  @Input() items: NavigationItem[] = [];
  @Input() collapsed: boolean = false;

  @Output() itemClick = new EventEmitter<NavigationItem>();
  @Output() toggle = new EventEmitter<boolean>();

  trackByItem(index: number, item: NavigationItem): string {
    return item.id;
  }

  onItemClick(item: NavigationItem): void {
    if (!item.disabled) {
      this.itemClick.emit(item);
    }
  }

  onToggle(): void {
    this.collapsed = !this.collapsed;
    this.toggle.emit(this.collapsed);
  }

  getItemLabel(item: NavigationItem): string {
    const label = item.label;
    const count = item.count ? ` (${item.count})` : '';
    return `${label}${count}`;
  }
}
