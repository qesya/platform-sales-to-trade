import { Component, Input, Output, EventEmitter, forwardRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export type SelectSize = 'sm' | 'md' | 'lg';

@Component({
  selector: 'app-select',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div [class]="wrapperClasses">
      <label *ngIf="label" [for]="selectId" class="select-label">
        {{ label }}
        <span *ngIf="required" class="select-required">*</span>
      </label>
      
      <div class="select-container">
        <select
          [id]="selectId"
          [disabled]="disabled"
          [value]="value"
          [class]="selectClasses"
          (change)="onChange($event)"
          (blur)="onBlur($event)"
          (focus)="onFocus($event)"
        >
          <option *ngIf="placeholder" value="" disabled>{{ placeholder }}</option>
          <option 
            *ngFor="let option of options" 
            [value]="option.value"
            [disabled]="option.disabled"
          >
            {{ option.label }}
          </option>
        </select>
        
        <div class="select-icon">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <polyline points="6,9 12,15 18,9"></polyline>
          </svg>
        </div>
      </div>
      
      <div *ngIf="error" class="select-error">{{ error }}</div>
      <div *ngIf="helpText && !error" class="select-help">{{ helpText }}</div>
    </div>
  `,
  styleUrls: ['./select.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => SelectComponent),
      multi: true
    }
  ]
})
export class SelectComponent implements ControlValueAccessor {
  @Input() label?: string;
  @Input() placeholder?: string;
  @Input() options: SelectOption[] = [];
  @Input() size: SelectSize = 'md';
  @Input() disabled: boolean = false;
  @Input() required: boolean = false;
  @Input() error?: string;
  @Input() helpText?: string;
  @Input() selectId: string = `select-${Math.random().toString(36).substr(2, 9)}`;

  @Output() selectionChange = new EventEmitter<string>();
  @Output() selectBlur = new EventEmitter<Event>();
  @Output() selectFocus = new EventEmitter<Event>();

  value: string = '';
  private onChangeCallback = (value: string) => {};
  private onTouchedCallback = () => {};

  get wrapperClasses(): string {
    return [
      'select-wrapper',
      `select-wrapper--${this.size}`,
      this.error ? 'select-wrapper--error' : '',
      this.disabled ? 'select-wrapper--disabled' : ''
    ].filter(Boolean).join(' ');
  }

  get selectClasses(): string {
    return [
      'select',
      `select--${this.size}`,
      this.error ? 'select--error' : ''
    ].filter(Boolean).join(' ');
  }

  onChange(event: Event): void {
    const target = event.target as HTMLSelectElement;
    this.value = target.value;
    this.onChangeCallback(this.value);
    this.selectionChange.emit(this.value);
  }

  onBlur(event: Event): void {
    this.onTouchedCallback();
    this.selectBlur.emit(event);
  }

  onFocus(event: Event): void {
    this.selectFocus.emit(event);
  }

  // ControlValueAccessor implementation
  writeValue(value: string): void {
    this.value = value || '';
  }

  registerOnChange(fn: (value: string) => void): void {
    this.onChangeCallback = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouchedCallback = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }
}
