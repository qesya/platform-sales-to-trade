import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InputComponent } from '../../atoms/input/input.component';
import { ButtonComponent } from '../../atoms/button/button.component';

@Component({
  selector: 'app-search-bar',
  standalone: true,
  imports: [CommonModule, InputComponent, ButtonComponent],
  template: `
    <div class="search-bar">
      <div class="search-bar__input">
        <app-input
          [placeholder]="placeholder"
          [value]="searchTerm"
          [size]="size"
          [icon]="true"
          (inputChange)="onSearchChange($event)"
        >
          <div slot="icon" class="search-icon">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
              <circle cx="11" cy="11" r="8"></circle>
              <path d="m21 21-4.35-4.35"></path>
            </svg>
          </div>
        </app-input>
      </div>
      
      <app-button 
        *ngIf="showSearchButton"
        [variant]="buttonVariant"
        [size]="size"
        (clicked)="onSearch()"
      >
        {{ searchButtonText }}
      </app-button>
      
      <app-button 
        *ngIf="searchTerm && showClearButton"
        variant="ghost"
        [size]="size"
        (clicked)="onClear()"
      >
        Clear
      </app-button>
    </div>
  `,
  styleUrls: ['./search-bar.component.scss']
})
export class SearchBarComponent {
  @Input() placeholder: string = 'Search...';
  @Input() searchTerm: string = '';
  @Input() size: 'sm' | 'md' | 'lg' = 'md';
  @Input() showSearchButton: boolean = false;
  @Input() showClearButton: boolean = true;
  @Input() searchButtonText: string = 'Search';
  @Input() buttonVariant: 'primary' | 'secondary' | 'outline' = 'primary';

  @Output() searchChange = new EventEmitter<string>();
  @Output() search = new EventEmitter<string>();
  @Output() clear = new EventEmitter<void>();

  onSearchChange(value: string): void {
    this.searchTerm = value;
    this.searchChange.emit(value);
  }

  onSearch(): void {
    this.search.emit(this.searchTerm);
  }

  onClear(): void {
    this.searchTerm = '';
    this.searchChange.emit('');
    this.clear.emit();
  }
}
