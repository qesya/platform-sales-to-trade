import { Component, Input, Output, EventEmitter, forwardRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

export type DatePickerSize = 'sm' | 'md' | 'lg';

@Component({
  selector: 'app-date-picker',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div [class]="wrapperClasses">
      <label *ngIf="label" [for]="inputId" class="date-picker-label">
        {{ label }}
        <span *ngIf="required" class="date-picker-required">*</span>
      </label>
      
      <div class="date-picker-container">
        <input
          [id]="inputId"
          type="date"
          [value]="value"
          [disabled]="disabled"
          [readonly]="readonly"
          [min]="min"
          [max]="max"
          [class]="inputClasses"
          (change)="onDateChange($event)"
          (blur)="onBlur($event)"
          (focus)="onFocus($event)"
        />
        
        <div class="date-picker-icon">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
            <line x1="16" y1="2" x2="16" y2="6"></line>
            <line x1="8" y1="2" x2="8" y2="6"></line>
            <line x1="3" y1="10" x2="21" y2="10"></line>
          </svg>
        </div>
      </div>
      
      <div *ngIf="error" class="date-picker-error">{{ error }}</div>
      <div *ngIf="helpText && !error" class="date-picker-help">{{ helpText }}</div>
    </div>
  `,
  styleUrls: ['./date-picker.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => DatePickerComponent),
      multi: true
    }
  ]
})
export class DatePickerComponent implements ControlValueAccessor {
  @Input() label?: string;
  @Input() size: DatePickerSize = 'md';
  @Input() disabled: boolean = false;
  @Input() readonly: boolean = false;
  @Input() required: boolean = false;
  @Input() error?: string;
  @Input() helpText?: string;
  @Input() min?: string;
  @Input() max?: string;
  @Input() inputId: string = `date-picker-${Math.random().toString(36).substr(2, 9)}`;

  @Output() dateChange = new EventEmitter<string>();
  @Output() dateBlur = new EventEmitter<Event>();
  @Output() dateFocus = new EventEmitter<Event>();

  value: string = '';
  private onChange = (value: string) => {};
  private onTouched = () => {};

  get wrapperClasses(): string {
    return [
      'date-picker-wrapper',
      `date-picker-wrapper--${this.size}`,
      this.error ? 'date-picker-wrapper--error' : '',
      this.disabled ? 'date-picker-wrapper--disabled' : ''
    ].filter(Boolean).join(' ');
  }

  get inputClasses(): string {
    return [
      'date-picker-input',
      `date-picker-input--${this.size}`,
      this.error ? 'date-picker-input--error' : ''
    ].filter(Boolean).join(' ');
  }

  onDateChange(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.value = target.value;
    this.onChange(this.value);
    this.dateChange.emit(this.value);
  }

  onBlur(event: Event): void {
    this.onTouched();
    this.dateBlur.emit(event);
  }

  onFocus(event: Event): void {
    this.dateFocus.emit(event);
  }

  // ControlValueAccessor implementation
  writeValue(value: string): void {
    this.value = value || '';
  }

  registerOnChange(fn: (value: string) => void): void {
    this.onChange = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouched = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.disabled = isDisabled;
  }
}
