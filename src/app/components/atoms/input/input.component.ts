import { Component, Input, Output, EventEmitter, forwardRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ControlValueAccessor, NG_VALUE_ACCESSOR } from '@angular/forms';

export type InputType = 'text' | 'email' | 'password' | 'number' | 'tel' | 'url' | 'search';
export type InputSize = 'sm' | 'md' | 'lg';

@Component({
  selector: 'app-input',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div [class]="wrapperClasses">
      <label *ngIf="label" [for]="inputId" class="input-label">
        {{ label }}
        <span *ngIf="required" class="input-required">*</span>
      </label>
      
      <div class="input-container">
        <input
          [id]="inputId"
          [type]="type"
          [placeholder]="placeholder"
          [disabled]="disabled"
          [readonly]="readonly"
          [value]="value"
          [class]="inputClasses"
          (input)="onInput($event)"
          (blur)="onBlur($event)"
          (focus)="onFocus($event)"
        />
        <div *ngIf="icon" class="input-icon">
          <ng-content select="[slot=icon]"></ng-content>
        </div>
      </div>
      
      <div *ngIf="error" class="input-error">{{ error }}</div>
      <div *ngIf="helpText && !error" class="input-help">{{ helpText }}</div>
    </div>
  `,
  styleUrls: ['./input.component.scss'],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => InputComponent),
      multi: true
    }
  ]
})
export class InputComponent implements ControlValueAccessor {
  @Input() label?: string;
  @Input() placeholder?: string;
  @Input() type: InputType = 'text';
  @Input() size: InputSize = 'md';
  @Input() disabled: boolean = false;
  @Input() readonly: boolean = false;
  @Input() required: boolean = false;
  @Input() error?: string;
  @Input() helpText?: string;
  @Input() icon: boolean = false;
  @Input() inputId: string = `input-${Math.random().toString(36).substr(2, 9)}`;

  @Output() inputChange = new EventEmitter<string>();
  @Output() inputBlur = new EventEmitter<Event>();
  @Output() inputFocus = new EventEmitter<Event>();

  value: string = '';
  private onChange = (value: string) => {};
  private onTouched = () => {};

  get wrapperClasses(): string {
    return [
      'input-wrapper',
      `input-wrapper--${this.size}`,
      this.error ? 'input-wrapper--error' : '',
      this.disabled ? 'input-wrapper--disabled' : ''
    ].filter(Boolean).join(' ');
  }

  get inputClasses(): string {
    return [
      'input',
      `input--${this.size}`,
      this.icon ? 'input--with-icon' : '',
      this.error ? 'input--error' : ''
    ].filter(Boolean).join(' ');
  }

  onInput(event: Event): void {
    const target = event.target as HTMLInputElement;
    this.value = target.value;
    this.onChange(this.value);
    this.inputChange.emit(this.value);
  }

  onBlur(event: Event): void {
    this.onTouched();
    this.inputBlur.emit(event);
  }

  onFocus(event: Event): void {
    this.inputFocus.emit(event);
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
