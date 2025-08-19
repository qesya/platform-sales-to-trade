import { Component, Input, Output, EventEmitter, forwardRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

export interface RadioOption {
  value: string;
  label: string;
  disabled?: boolean;
}

@Component({
  selector: 'app-radio',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="radio-group">
      <div *ngIf="label" class="radio-group-label">
        {{ label }}
        <span *ngIf="required" class="radio-required">*</span>
      </div>
      
      <div class="radio-options" [class.radio-options--inline]="inline">
        <label 
          *ngFor="let option of options; trackBy: trackByValue"
          class="radio-option"
          [class.radio-option--disabled]="option.disabled || disabled"
        >
          <input
            type="radio"
            [name]="name"
            [value]="option.value"
            [checked]="value === option.value"
            [disabled]="option.disabled || disabled"
            (change)="onSelectionChange(option.value)"
            class="radio-input"
          />
          <span class="radio-indicator"></span>
          <span class="radio-label">{{ option.label }}</span>
        </label>
      </div>
      
      <div *ngIf="error" class="radio-error">{{ error }}</div>
      <div *ngIf="helpText && !error" class="radio-help">{{ helpText }}</div>
    </div>
  `,
  styleUrls: ['./radio.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => RadioComponent),
      multi: true
    }
  ]
})
export class RadioComponent implements ControlValueAccessor {
  @Input() label?: string;
  @Input() options: RadioOption[] = [];
  @Input() name: string = `radio-${Math.random().toString(36).substr(2, 9)}`;
  @Input() disabled: boolean = false;
  @Input() required: boolean = false;
  @Input() inline: boolean = false;
  @Input() error?: string;
  @Input() helpText?: string;

  @Output() selectionChange = new EventEmitter<string>();

  value: string = '';
  private onChange = (value: string) => {};
  private onTouched = () => {};

  onSelectionChange(selectedValue: string): void {
    this.value = selectedValue;
    this.onChange(this.value);
    this.onTouched();
    this.selectionChange.emit(this.value);
  }

  trackByValue(index: number, option: RadioOption): string {
    return option.value;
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
