import { Component, Input, Output, EventEmitter, ContentChild, TemplateRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { InputComponent } from '../../atoms/input/input.component';
import { SelectComponent } from '../../atoms/select/select.component';
import { DatePickerComponent } from '../../atoms/date-picker/date-picker.component';
import { RadioComponent } from '../../atoms/radio/radio.component';

export type FormFieldType = 'input' | 'select' | 'date' | 'radio';

@Component({
  selector: 'app-form-field',
  standalone: true,
  imports: [CommonModule, InputComponent, SelectComponent, DatePickerComponent, RadioComponent],
  template: `
    <div class="form-field" [class.form-field--horizontal]="horizontal">
      <div class="form-field__label" *ngIf="label && !hideLabel">
        <label [for]="fieldId" class="form-field__label-text">
          {{ label }}
          <span *ngIf="required" class="form-field__required">*</span>
        </label>
        <span *ngIf="helpText" class="form-field__help">{{ helpText }}</span>
      </div>
      
      <div class="form-field__control">
        <ng-container [ngSwitch]="type">
          <!-- Input Field -->
          <app-input
            *ngSwitchCase="'input'"
            [inputId]="fieldId"
            [placeholder]="placeholder"
            [type]="inputType"
            [size]="size"
            [disabled]="disabled"
            [readonly]="readonly"
            [required]="required"
            [error]="error"
            [value]="value"
            (inputChange)="onValueChange($event)"
          ></app-input>
          
          <!-- Select Field -->
          <app-select
            *ngSwitchCase="'select'"
            [selectId]="fieldId"
            [placeholder]="placeholder"
            [options]="options || []"
            [size]="size"
            [disabled]="disabled"
            [required]="required"
            [error]="error"
            [value]="value"
            (selectionChange)="onValueChange($event)"
          ></app-select>
          
          <!-- Date Picker -->
          <app-date-picker
            *ngSwitchCase="'date'"
            [inputId]="fieldId"
            [size]="size"
            [disabled]="disabled"
            [readonly]="readonly"
            [required]="required"
            [error]="error"
            [min]="minDate"
            [max]="maxDate"
            [value]="value"
            (dateChange)="onValueChange($event)"
          ></app-date-picker>
          
          <!-- Radio Group -->
          <app-radio
            *ngSwitchCase="'radio'"
            [name]="fieldId"
            [options]="options || []"
            [disabled]="disabled"
            [required]="required"
            [error]="error"
            [inline]="radioInline"
            [value]="value"
            (selectionChange)="onValueChange($event)"
          ></app-radio>
        </ng-container>
      </div>
    </div>
  `,
  styleUrls: ['./form-field.component.scss']
})
export class FormFieldComponent {
  @Input() type: FormFieldType = 'input';
  @Input() label?: string;
  @Input() placeholder?: string;
  @Input() value: any = '';
  @Input() size: 'sm' | 'md' | 'lg' = 'md';
  @Input() disabled: boolean = false;
  @Input() readonly: boolean = false;
  @Input() required: boolean = false;
  @Input() error?: string;
  @Input() helpText?: string;
  @Input() hideLabel: boolean = false;
  @Input() horizontal: boolean = false;
  @Input() fieldId: string = `field-${Math.random().toString(36).substr(2, 9)}`;
  
  // Input specific
  @Input() inputType: 'text' | 'email' | 'password' | 'number' | 'tel' | 'url' | 'search' = 'text';
  
  // Select/Radio specific
  @Input() options?: Array<{value: string, label: string, disabled?: boolean}>;
  
  // Date specific
  @Input() minDate?: string;
  @Input() maxDate?: string;
  
  // Radio specific
  @Input() radioInline: boolean = false;

  @Output() valueChange = new EventEmitter<any>();

  onValueChange(value: any): void {
    this.value = value;
    this.valueChange.emit(value);
  }
}
