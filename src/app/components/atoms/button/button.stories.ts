import type { Meta, StoryObj } from '@storybook/angular';
import { ButtonComponent } from './button.component';

const meta: Meta<ButtonComponent> = {
  title: 'Atoms/Button',
  component: ButtonComponent,
  parameters: {
    layout: 'centered',
    docs: {
      description: {
        component: 'A versatile button component with multiple variants and sizes. Based on the Banco BPM design system.'
      }
    }
  },
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'outline', 'ghost', 'danger'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
    disabled: {
      control: 'boolean',
    },
    fullWidth: {
      control: 'boolean',
    },
    clicked: { action: 'clicked' },
  },
};

export default meta;
type Story = StoryObj<ButtonComponent>;

export const Primary: Story = {
  args: {
    variant: 'primary',
    size: 'md',
    disabled: false,
  },
  render: (args) => ({
    props: args,
    template: '<app-button [variant]="variant" [size]="size" [disabled]="disabled" [fullWidth]="fullWidth" (clicked)="clicked($event)">Apply</app-button>',
  }),
};

export const Secondary: Story = {
  args: {
    variant: 'secondary',
    size: 'md',
    disabled: false,
  },
  render: (args) => ({
    props: args,
    template: '<app-button [variant]="variant" [size]="size" [disabled]="disabled" [fullWidth]="fullWidth" (clicked)="clicked($event)">Check Client</app-button>',
  }),
};

export const Outline: Story = {
  args: {
    variant: 'outline',
    size: 'md',
    disabled: false,
  },
  render: (args) => ({
    props: args,
    template: '<app-button [variant]="variant" [size]="size" [disabled]="disabled" [fullWidth]="fullWidth" (clicked)="clicked($event)">Outline Button</app-button>',
  }),
};

export const Sizes: Story = {
  render: () => ({
    template: `
      <div style="display: flex; gap: 1rem; align-items: center;">
        <app-button variant="primary" size="sm">Small</app-button>
        <app-button variant="primary" size="md">Medium</app-button>
        <app-button variant="primary" size="lg">Large</app-button>
      </div>
    `,
  }),
};

export const Variants: Story = {
  render: () => ({
    template: `
      <div style="display: flex; gap: 1rem; align-items: center; flex-wrap: wrap;">
        <app-button variant="primary">Primary</app-button>
        <app-button variant="secondary">Secondary</app-button>
        <app-button variant="outline">Outline</app-button>
        <app-button variant="ghost">Ghost</app-button>
        <app-button variant="danger">Danger</app-button>
      </div>
    `,
  }),
};

export const Disabled: Story = {
  render: () => ({
    template: `
      <div style="display: flex; gap: 1rem; align-items: center; flex-wrap: wrap;">
        <app-button variant="primary" [disabled]="true">Primary Disabled</app-button>
        <app-button variant="secondary" [disabled]="true">Secondary Disabled</app-button>
        <app-button variant="outline" [disabled]="true">Outline Disabled</app-button>
      </div>
    `,
  }),
};

export const FullWidth: Story = {
  args: {
    variant: 'primary',
    fullWidth: true,
  },
  render: (args) => ({
    props: args,
    template: '<div style="width: 300px;"><app-button [variant]="variant" [fullWidth]="fullWidth">Full Width Button</app-button></div>',
  }),
};
