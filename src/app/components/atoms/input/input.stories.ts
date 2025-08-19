import type { Meta, StoryObj } from '@storybook/angular';
import { InputComponent } from './input.component';

const meta: Meta<InputComponent> = {
  title: 'Atoms/Input',
  component: InputComponent,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A flexible input component supporting various types, sizes, and states. Includes form validation support.'
      }
    }
  },
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: ['text', 'email', 'password', 'number', 'tel', 'url', 'search'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
    disabled: {
      control: 'boolean',
    },
    readonly: {
      control: 'boolean',
    },
    required: {
      control: 'boolean',
    },
    inputChange: { action: 'inputChange' },
  },
};

export default meta;
type Story = StoryObj<InputComponent>;

export const Default: Story = {
  args: {
    label: 'NDG',
    placeholder: '1234567',
    type: 'text',
    size: 'md',
  },
  render: (args) => ({
    props: args,
    template: `
      <div style="width: 300px;">
        <app-input 
          [label]="label" 
          [placeholder]="placeholder" 
          [type]="type" 
          [size]="size"
          [disabled]="disabled"
          [readonly]="readonly"
          [required]="required"
          [error]="error"
          [helpText]="helpText"
          (inputChange)="inputChange($event)"
        ></app-input>
      </div>
    `,
  }),
};

export const WithLabel: Story = {
  args: {
    label: 'Shortname',
    placeholder: 'Enter shortname',
    type: 'text',
    size: 'md',
  },
  render: (args) => ({
    props: args,
    template: `
      <div style="width: 300px;">
        <app-input 
          [label]="label" 
          [placeholder]="placeholder" 
          [type]="type" 
          [size]="size"
        ></app-input>
      </div>
    `,
  }),
};

export const Required: Story = {
  args: {
    label: 'Counterparty Description',
    placeholder: 'Enter description',
    required: true,
    type: 'text',
    size: 'md',
  },
  render: (args) => ({
    props: args,
    template: `
      <div style="width: 300px;">
        <app-input 
          [label]="label" 
          [placeholder]="placeholder" 
          [required]="required" 
          [type]="type" 
          [size]="size"
        ></app-input>
      </div>
    `,
  }),
};

export const WithError: Story = {
  args: {
    label: 'Link ID',
    placeholder: 'Enter Link ID',
    type: 'text',
    size: 'md',
    error: 'This field is required',
  },
  render: (args) => ({
    props: args,
    template: `
      <div style="width: 300px;">
        <app-input 
          [label]="label" 
          [placeholder]="placeholder" 
          [type]="type" 
          [size]="size"
          [error]="error"
        ></app-input>
      </div>
    `,
  }),
};

export const WithHelpText: Story = {
  args: {
    label: 'Notional',
    placeholder: '1,000,000',
    type: 'number',
    size: 'md',
    helpText: 'Enter the notional amount for the trade',
  },
  render: (args) => ({
    props: args,
    template: `
      <div style="width: 300px;">
        <app-input 
          [label]="label" 
          [placeholder]="placeholder" 
          [type]="type" 
          [size]="size"
          [helpText]="helpText"
        ></app-input>
      </div>
    `,
  }),
};

export const Sizes: Story = {
  render: () => ({
    template: `
      <div style="display: flex; flex-direction: column; gap: 1rem; width: 300px;">
        <app-input label="Small Input" placeholder="Small size" size="sm"></app-input>
        <app-input label="Medium Input" placeholder="Medium size" size="md"></app-input>
        <app-input label="Large Input" placeholder="Large size" size="lg"></app-input>
      </div>
    `,
  }),
};

export const States: Story = {
  render: () => ({
    template: `
      <div style="display: flex; flex-direction: column; gap: 1rem; width: 300px;">
        <app-input label="Normal" placeholder="Normal state"></app-input>
        <app-input label="Disabled" placeholder="Disabled state" [disabled]="true"></app-input>
        <app-input label="Readonly" placeholder="Readonly state" [readonly]="true" value="Read only value"></app-input>
        <app-input label="Error State" placeholder="With error" error="This field has an error"></app-input>
      </div>
    `,
  }),
};

export const Types: Story = {
  render: () => ({
    template: `
      <div style="display: flex; flex-direction: column; gap: 1rem; width: 300px;">
        <app-input label="Text" type="text" placeholder="Text input"></app-input>
        <app-input label="Email" type="email" placeholder="email@example.com"></app-input>
        <app-input label="Password" type="password" placeholder="Password"></app-input>
        <app-input label="Number" type="number" placeholder="123"></app-input>
        <app-input label="Search" type="search" placeholder="Search..."></app-input>
      </div>
    `,
  }),
};
