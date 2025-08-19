import { Component, Input, Output, EventEmitter, TemplateRef, ContentChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ButtonComponent } from '../../atoms/button/button.component';
import { StatusChipComponent } from '../../molecules/status-chip/status-chip.component';

export interface TableColumn {
  key: string;
  label: string;
  sortable?: boolean;
  width?: string;
  type?: 'text' | 'status' | 'date' | 'action' | 'custom';
}

export interface TableRow {
  [key: string]: any;
}

export type SortDirection = 'asc' | 'desc' | null;

export interface SortState {
  column: string;
  direction: SortDirection;
}

@Component({
  selector: 'app-data-table',
  standalone: true,
  imports: [CommonModule, ButtonComponent, StatusChipComponent],
  template: `
    <div class="data-table-container">
      <div class="data-table-wrapper">
        <table class="data-table">
          <thead class="data-table__header">
            <tr>
              <th 
                *ngFor="let column of columns; trackBy: trackByColumn"
                [class]="getHeaderClasses(column)"
                [style.width]="column.width"
                (click)="onSort(column)"
              >
                <div class="data-table__header-content">
                  <span>{{ column.label }}</span>
                  <div *ngIf="column.sortable" class="data-table__sort-indicator">
                    <svg 
                      *ngIf="getSortDirection(column.key) !== 'desc'"
                      width="12" 
                      height="12" 
                      viewBox="0 0 24 24" 
                      fill="none" 
                      stroke="currentColor" 
                      stroke-width="2"
                      [class.active]="getSortDirection(column.key) === 'asc'"
                    >
                      <polyline points="18,15 12,9 6,15"></polyline>
                    </svg>
                    <svg 
                      *ngIf="getSortDirection(column.key) !== 'asc'"
                      width="12" 
                      height="12" 
                      viewBox="0 0 24 24" 
                      fill="none" 
                      stroke="currentColor" 
                      stroke-width="2"
                      [class.active]="getSortDirection(column.key) === 'desc'"
                    >
                      <polyline points="6,9 12,15 18,9"></polyline>
                    </svg>
                  </div>
                </div>
              </th>
            </tr>
          </thead>
          
          <tbody class="data-table__body">
            <tr 
              *ngFor="let row of data; trackBy: trackByRow; let i = index"
              class="data-table__row"
              [class.data-table__row--clickable]="rowClickable"
              (click)="onRowClick(row, i)"
            >
              <td 
                *ngFor="let column of columns; trackBy: trackByColumn"
                class="data-table__cell"
                [attr.data-label]="column.label"
              >
                <ng-container [ngSwitch]="column.type">
                  <!-- Status Display -->
                  <app-status-chip
                    *ngSwitchCase="'status'"
                    [text]="getStatusText(row[column.key])"
                    [variant]="getStatusVariant(row[column.key])"
                    size="sm"
                  ></app-status-chip>
                  
                  <!-- Date Display -->
                  <span *ngSwitchCase="'date'" class="data-table__date">
                    {{ formatDate(row[column.key]) }}
                  </span>
                  
                  <!-- Action Buttons -->
                  <div *ngSwitchCase="'action'" class="data-table__actions">
                    <app-button
                      variant="ghost"
                      size="sm"
                      (clicked)="onAction('edit', row, i)"
                      [attr.aria-label]="'Edit ' + getRowLabel(row)"
                    >
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <path d="m18 2 4 4-10 10-6 2 2-6 10-10z"></path>
                      </svg>
                    </app-button>
                  </div>
                  
                  <!-- Custom Template -->
                  <ng-container *ngSwitchCase="'custom'">
                    <ng-container *ngTemplateOutlet="customCellTemplate; context: { $implicit: row, column: column, index: i }"></ng-container>
                  </ng-container>
                  
                  <!-- Default Text -->
                  <span *ngSwitchDefault class="data-table__text">
                    {{ row[column.key] }}
                  </span>
                </ng-container>
              </td>
            </tr>
          </tbody>
        </table>
        
        <div *ngIf="data.length === 0" class="data-table__empty">
          <div class="data-table__empty-content">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1">
              <circle cx="12" cy="12" r="10"></circle>
              <line x1="12" y1="8" x2="12" y2="12"></line>
              <line x1="12" y1="16" x2="12.01" y2="16"></line>
            </svg>
            <p>{{ emptyMessage }}</p>
          </div>
        </div>
      </div>
      
      <div *ngIf="showPagination && data.length > 0" class="data-table__pagination">
        <div class="data-table__pagination-info">
          Showing {{ (currentPage - 1) * pageSize + 1 }} to {{ Math.min(currentPage * pageSize, totalItems) }} of {{ totalItems }} entries
        </div>
        
        <div class="data-table__pagination-controls">
          <app-button
            variant="ghost"
            size="sm"
            [disabled]="currentPage === 1"
            (clicked)="onPageChange(currentPage - 1)"
          >
            Previous
          </app-button>
          
          <div class="data-table__page-numbers">
            <button
              *ngFor="let page of getVisiblePages()"
              class="data-table__page-number"
              [class.active]="page === currentPage"
              [disabled]="page === '...'"
              (click)="page !== '...' && onPageChange(page)"
            >
              {{ page }}
            </button>
          </div>
          
          <app-button
            variant="ghost"
            size="sm"
            [disabled]="currentPage === totalPages"
            (clicked)="onPageChange(currentPage + 1)"
          >
            Next
          </app-button>
        </div>
      </div>
    </div>
  `,
  styleUrls: ['./data-table.component.scss']
})
export class DataTableComponent {
  @Input() columns: TableColumn[] = [];
  @Input() data: TableRow[] = [];
  @Input() sortable: boolean = true;
  @Input() rowClickable: boolean = false;
  @Input() emptyMessage: string = 'No data available';
  @Input() showPagination: boolean = false;
  @Input() currentPage: number = 1;
  @Input() pageSize: number = 10;
  @Input() totalItems: number = 0;

  @Output() sort = new EventEmitter<SortState>();
  @Output() rowClick = new EventEmitter<{row: TableRow, index: number}>();
  @Output() action = new EventEmitter<{action: string, row: TableRow, index: number}>();
  @Output() pageChange = new EventEmitter<number>();

  @ContentChild('customCell') customCellTemplate?: TemplateRef<any>;

  sortState: SortState = { column: '', direction: null };

  get totalPages(): number {
    return Math.ceil(this.totalItems / this.pageSize);
  }

  get Math() {
    return Math;
  }

  trackByColumn(index: number, column: TableColumn): string {
    return column.key;
  }

  trackByRow(index: number, row: TableRow): any {
    return row.id || index;
  }

  getHeaderClasses(column: TableColumn): string {
    const classes = ['data-table__header-cell'];
    if (column.sortable && this.sortable) {
      classes.push('data-table__header-cell--sortable');
    }
    if (this.sortState.column === column.key) {
      classes.push('data-table__header-cell--sorted');
    }
    return classes.join(' ');
  }

  getSortDirection(columnKey: string): SortDirection {
    return this.sortState.column === columnKey ? this.sortState.direction : null;
  }

  onSort(column: TableColumn): void {
    if (!column.sortable || !this.sortable) return;

    if (this.sortState.column === column.key) {
      // Cycle through: asc -> desc -> null
      this.sortState.direction = 
        this.sortState.direction === 'asc' ? 'desc' :
        this.sortState.direction === 'desc' ? null : 'asc';
    } else {
      this.sortState.column = column.key;
      this.sortState.direction = 'asc';
    }

    if (this.sortState.direction === null) {
      this.sortState.column = '';
    }

    this.sort.emit({ ...this.sortState });
  }

  onRowClick(row: TableRow, index: number): void {
    if (this.rowClickable) {
      this.rowClick.emit({ row, index });
    }
  }

  onAction(action: string, row: TableRow, index: number): void {
    this.action.emit({ action, row, index });
  }

  onPageChange(page: number): void {
    if (page >= 1 && page <= this.totalPages) {
      this.pageChange.emit(page);
    }
  }

  getStatusText(status: string): string {
    const statusMap: {[key: string]: string} = {
      'draft': 'Draft',
      'ready': 'Ready For Quote',
      'requested': 'Quotation Requested',
      'progress': 'In Progress',
      'quoted': 'Quoted',
      'booked': 'Booked',
      'rejected': 'Rejected'
    };
    return statusMap[status] || status;
  }

  getStatusVariant(status: string): any {
    const variantMap: {[key: string]: string} = {
      'draft': 'draft',
      'ready': 'ready',
      'requested': 'requested',
      'progress': 'progress',
      'quoted': 'quoted',
      'booked': 'booked',
      'rejected': 'rejected'
    };
    return variantMap[status] || 'info';
  }

  formatDate(date: string): string {
    if (!date) return '';
    try {
      return new Date(date).toLocaleDateString('en-GB', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
      });
    } catch {
      return date;
    }
  }

  getRowLabel(row: TableRow): string {
    return row.id || row.name || 'item';
  }

  getVisiblePages(): (number | string)[] {
    const delta = 2;
    const range = [];
    const rangeWithDots = [];

    for (let i = Math.max(2, this.currentPage - delta); 
         i <= Math.min(this.totalPages - 1, this.currentPage + delta); 
         i++) {
      range.push(i);
    }

    if (this.currentPage - delta > 2) {
      rangeWithDots.push(1, '...');
    } else {
      rangeWithDots.push(1);
    }

    rangeWithDots.push(...range);

    if (this.currentPage + delta < this.totalPages - 1) {
      rangeWithDots.push('...', this.totalPages);
    } else if (this.totalPages > 1) {
      rangeWithDots.push(this.totalPages);
    }

    return rangeWithDots;
  }
}
