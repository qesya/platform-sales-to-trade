import { Component, Input, Output, EventEmitter, ContentChild, TemplateRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SidebarNavigationComponent, NavigationItem } from '../../organisms/sidebar-navigation/sidebar-navigation.component';

@Component({
  selector: 'app-dashboard-layout',
  standalone: true,
  imports: [CommonModule, SidebarNavigationComponent],
  template: `
    <div class="dashboard-layout" [class.dashboard-layout--sidebar-collapsed]="sidebarCollapsed">
      <!-- Sidebar Navigation -->
      <aside class="dashboard-layout__sidebar">
        <app-sidebar-navigation
          [title]="navigationTitle"
          [logoText]="logoText"
          [userName]="userName"
          [userId]="userId"
          [items]="navigationItems"
          [collapsed]="sidebarCollapsed"
          (itemClick)="onNavigationItemClick($event)"
          (toggle)="onSidebarToggle($event)"
        ></app-sidebar-navigation>
      </aside>

      <!-- Main Content Area -->
      <main class="dashboard-layout__main">
        <!-- Header -->
        <header *ngIf="showHeader" class="dashboard-layout__header">
          <div class="dashboard-layout__header-content">
            <div class="dashboard-layout__header-left">
              <button
                *ngIf="showMobileMenuToggle"
                class="dashboard-layout__mobile-menu-toggle"
                (click)="onMobileMenuToggle()"
                [attr.aria-label]="mobileMenuOpen ? 'Close menu' : 'Open menu'"
              >
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <line x1="3" y1="6" x2="21" y2="6"></line>
                  <line x1="3" y1="12" x2="21" y2="12"></line>
                  <line x1="3" y1="18" x2="21" y2="18"></line>
                </svg>
              </button>
              
              <div class="dashboard-layout__page-info">
                <h1 *ngIf="pageTitle" class="dashboard-layout__page-title">{{ pageTitle }}</h1>
                <p *ngIf="pageSubtitle" class="dashboard-layout__page-subtitle">{{ pageSubtitle }}</p>
              </div>
            </div>
            
            <div class="dashboard-layout__header-right">
              <ng-content select="[slot=header-actions]"></ng-content>
            </div>
          </div>
        </header>

        <!-- Content Area -->
        <div class="dashboard-layout__content">
          <ng-content></ng-content>
        </div>

        <!-- Footer -->
        <footer *ngIf="showFooter" class="dashboard-layout__footer">
          <ng-content select="[slot=footer]"></ng-content>
        </footer>
      </main>

      <!-- Mobile Overlay -->
      <div 
        *ngIf="mobileMenuOpen"
        class="dashboard-layout__overlay"
        (click)="onMobileMenuToggle()"
        [attr.aria-hidden]="true"
      ></div>
    </div>
  `,
  styleUrls: ['./dashboard-layout.component.scss']
})
export class DashboardLayoutComponent {
  @Input() navigationTitle: string = 'Navigation';
  @Input() logoText: string = 'BANCO BPM';
  @Input() userName: string = 'John Doe';
  @Input() userId: string = 'JD123456';
  @Input() navigationItems: NavigationItem[] = [];
  @Input() sidebarCollapsed: boolean = false;
  @Input() pageTitle?: string;
  @Input() pageSubtitle?: string;
  @Input() showHeader: boolean = true;
  @Input() showFooter: boolean = false;
  @Input() showMobileMenuToggle: boolean = true;

  @Output() navigationItemClick = new EventEmitter<NavigationItem>();
  @Output() sidebarToggle = new EventEmitter<boolean>();
  @Output() mobileMenuToggle = new EventEmitter<boolean>();

  mobileMenuOpen: boolean = false;

  onNavigationItemClick(item: NavigationItem): void {
    this.navigationItemClick.emit(item);
    // Close mobile menu on navigation
    if (this.mobileMenuOpen) {
      this.mobileMenuOpen = false;
      this.mobileMenuToggle.emit(false);
    }
  }

  onSidebarToggle(collapsed: boolean): void {
    this.sidebarCollapsed = collapsed;
    this.sidebarToggle.emit(collapsed);
  }

  onMobileMenuToggle(): void {
    this.mobileMenuOpen = !this.mobileMenuOpen;
    this.mobileMenuToggle.emit(this.mobileMenuOpen);
  }
}
