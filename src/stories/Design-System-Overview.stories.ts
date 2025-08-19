import type { Meta, StoryObj } from '@storybook/angular';
import { Component } from '@angular/core';
import { ButtonComponent } from '../app/components/atoms/button/button.component';
import { InputComponent } from '../app/components/atoms/input/input.component';
import { SelectComponent } from '../app/components/atoms/select/select.component';
import { StatusChipComponent } from '../app/components/molecules/status-chip/status-chip.component';
import { FormFieldComponent } from '../app/components/molecules/form-field/form-field.component';
import { SearchBarComponent } from '../app/components/molecules/search-bar/search-bar.component';

@Component({
  selector: 'design-system-overview',
  standalone: true,
  imports: [
    ButtonComponent,
    InputComponent,
    SelectComponent,
    StatusChipComponent,
    FormFieldComponent,
    SearchBarComponent
  ],
  template: `
    <div class="design-system-overview">
      <!-- Header -->
      <div class="overview-header">
        <h1>Banco BPM Platform Design System</h1>
        <p>A comprehensive Angular component library built with Atomic Design principles for the sales-to-trader platform.</p>
      </div>

      <!-- Color Palette -->
      <section class="overview-section">
        <h2>Color Palette</h2>
        <div class="color-grid">
          <div class="color-item">
            <div class="color-swatch" style="background-color: var(--primary-blue);"></div>
            <span>Primary Blue</span>
            <code>#3B82C4</code>
          </div>
          <div class="color-item">
            <div class="color-swatch" style="background-color: var(--secondary-gray);"></div>
            <span>Secondary Gray</span>
            <code>#F8FAFC</code>
          </div>
          <div class="color-item">
            <div class="color-swatch" style="background-color: var(--success-green);"></div>
            <span>Success Green</span>
            <code>#10B981</code>
          </div>
          <div class="color-item">
            <div class="color-swatch" style="background-color: var(--warning-orange);"></div>
            <span>Warning Orange</span>
            <code>#F59E0B</code>
          </div>
          <div class="color-item">
            <div class="color-swatch" style="background-color: var(--error-red);"></div>
            <span>Error Red</span>
            <code>#EF4444</code>
          </div>
        </div>
      </section>

      <!-- Typography -->
      <section class="overview-section">
        <h2>Typography Scale</h2>
        <div class="typography-grid">
          <div class="typography-item">
            <h1 style="font-size: var(--font-size-2xl); margin: 0;">Heading XL</h1>
            <span>24px / 1.5rem</span>
          </div>
          <div class="typography-item">
            <h2 style="font-size: var(--font-size-xl); margin: 0;">Heading L</h2>
            <span>20px / 1.25rem</span>
          </div>
          <div class="typography-item">
            <h3 style="font-size: var(--font-size-lg); margin: 0;">Heading M</h3>
            <span>18px / 1.125rem</span>
          </div>
          <div class="typography-item">
            <p style="font-size: var(--font-size-base); margin: 0;">Body Text</p>
            <span>16px / 1rem</span>
          </div>
          <div class="typography-item">
            <p style="font-size: var(--font-size-sm); margin: 0;">Small Text</p>
            <span>14px / 0.875rem</span>
          </div>
          <div class="typography-item">
            <p style="font-size: var(--font-size-xs); margin: 0;">Extra Small</p>
            <span>12px / 0.75rem</span>
          </div>
        </div>
      </section>

      <!-- Atoms -->
      <section class="overview-section">
        <h2>Atoms</h2>
        
        <div class="component-demo">
          <h3>Buttons</h3>
          <div class="demo-grid">
            <app-button variant="primary">Primary</app-button>
            <app-button variant="secondary">Secondary</app-button>
            <app-button variant="outline">Outline</app-button>
            <app-button variant="ghost">Ghost</app-button>
            <app-button variant="danger">Danger</app-button>
          </div>
        </div>

        <div class="component-demo">
          <h3>Form Controls</h3>
          <div class="demo-grid">
            <div class="demo-item">
              <app-input label="Text Input" placeholder="Enter text"></app-input>
            </div>
            <div class="demo-item">
              <app-select 
                label="Select" 
                placeholder="Choose option"
                [options]="[
                  { value: 'option1', label: 'Option 1' },
                  { value: 'option2', label: 'Option 2' }
                ]">
              </app-select>
            </div>
          </div>
        </div>

        <div class="component-demo">
          <h3>Status Indicators</h3>
          <div class="demo-grid">
            <app-status-chip text="Draft" variant="draft" [count]="6"></app-status-chip>
            <app-status-chip text="In Progress" variant="progress" [count]="2"></app-status-chip>
            <app-status-chip text="Quoted" variant="quoted" [count]="6"></app-status-chip>
            <app-status-chip text="Booked" variant="booked" [count]="2"></app-status-chip>
            <app-status-chip text="Rejected" variant="rejected" [count]="2"></app-status-chip>
          </div>
        </div>
      </section>

      <!-- Molecules -->
      <section class="overview-section">
        <h2>Molecules</h2>
        
        <div class="component-demo">
          <h3>Search Bar</h3>
          <app-search-bar 
            placeholder="Search RFQs..." 
            [showSearchButton]="true"
            searchButtonText="Apply">
          </app-search-bar>
        </div>

        <div class="component-demo">
          <h3>Form Fields</h3>
          <div class="demo-grid" style="grid-template-columns: 1fr 1fr;">
            <app-form-field 
              type="input" 
              label="NDG" 
              placeholder="1234567"
              helpText="Enter the customer NDG">
            </app-form-field>
            <app-form-field 
              type="select" 
              label="Product Type"
              [options]="[
                { value: 'tasso', label: 'Tasso Massimo' },
                { value: 'other', label: 'Other Product' }
              ]">
            </app-form-field>
          </div>
        </div>
      </section>

      <!-- Design Principles -->
      <section class="overview-section">
        <h2>Design Principles</h2>
        <div class="principles-grid">
          <div class="principle-item">
            <h4>🎯 Consistency</h4>
            <p>Consistent visual language and interaction patterns across all components</p>
          </div>
          <div class="principle-item">
            <h4>📱 Responsive</h4>
            <p>Components adapt seamlessly to different screen sizes and devices</p>
          </div>
          <div class="principle-item">
            <h4>♿ Accessible</h4>
            <p>Built with accessibility in mind, supporting keyboard navigation and screen readers</p>
          </div>
          <div class="principle-item">
            <h4>🔧 Modular</h4>
            <p>Atomic design approach allows for flexible composition and reuse</p>
          </div>
          <div class="principle-item">
            <h4>🎨 Themed</h4>
            <p>CSS custom properties enable easy theming and customization</p>
          </div>
          <div class="principle-item">
            <h4>⚡ Performance</h4>
            <p>Lightweight components with minimal bundle impact</p>
          </div>
        </div>
      </section>

      <!-- Component Hierarchy -->
      <section class="overview-section">
        <h2>Atomic Design Hierarchy</h2>
        <div class="hierarchy-diagram">
          <div class="hierarchy-level">
            <div class="level-title">Atoms</div>
            <div class="level-description">Basic building blocks: buttons, inputs, labels</div>
          </div>
          <div class="hierarchy-arrow">→</div>
          <div class="hierarchy-level">
            <div class="level-title">Molecules</div>
            <div class="level-description">Simple components: search bar, form fields</div>
          </div>
          <div class="hierarchy-arrow">→</div>
          <div class="hierarchy-level">
            <div class="level-title">Organisms</div>
            <div class="level-description">Complex components: data table, navigation</div>
          </div>
          <div class="hierarchy-arrow">→</div>
          <div class="hierarchy-level">
            <div class="level-title">Templates</div>
            <div class="level-description">Page layouts: dashboard, form views</div>
          </div>
        </div>
      </section>
    </div>
  `,
  styles: [`
    .design-system-overview {
      max-width: 1200px;
      margin: 0 auto;
      padding: 2rem;
      font-family: var(--font-family);
    }

    .overview-header {
      text-align: center;
      margin-bottom: 3rem;
      padding-bottom: 2rem;
      border-bottom: 1px solid var(--border-color);
    }

    .overview-header h1 {
      color: var(--primary-blue);
      font-size: 2.5rem;
      margin-bottom: 1rem;
    }

    .overview-header p {
      color: var(--text-secondary);
      font-size: 1.125rem;
      max-width: 600px;
      margin: 0 auto;
    }

    .overview-section {
      margin-bottom: 3rem;
    }

    .overview-section h2 {
      color: var(--text-primary);
      font-size: 1.875rem;
      margin-bottom: 1.5rem;
      padding-bottom: 0.5rem;
      border-bottom: 2px solid var(--primary-blue);
    }

    .color-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
      gap: 1rem;
    }

    .color-item {
      text-align: center;
    }

    .color-swatch {
      width: 100%;
      height: 80px;
      border-radius: 8px;
      margin-bottom: 0.5rem;
      border: 1px solid var(--border-color);
    }

    .color-item span {
      display: block;
      font-weight: 500;
      margin-bottom: 0.25rem;
    }

    .color-item code {
      font-size: 0.875rem;
      color: var(--text-secondary);
      background: var(--secondary-gray);
      padding: 0.25rem 0.5rem;
      border-radius: 4px;
    }

    .typography-grid {
      display: grid;
      gap: 1rem;
    }

    .typography-item {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 1rem;
      background: var(--white);
      border: 1px solid var(--border-color);
      border-radius: 8px;
    }

    .typography-item span {
      color: var(--text-secondary);
      font-size: 0.875rem;
    }

    .component-demo {
      margin-bottom: 2rem;
    }

    .component-demo h3 {
      color: var(--text-primary);
      margin-bottom: 1rem;
    }

    .demo-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
      gap: 1rem;
      align-items: center;
    }

    .demo-item {
      min-width: 200px;
    }

    .principles-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
      gap: 1.5rem;
    }

    .principle-item {
      padding: 1.5rem;
      background: var(--white);
      border: 1px solid var(--border-color);
      border-radius: 8px;
    }

    .principle-item h4 {
      color: var(--text-primary);
      margin-bottom: 0.5rem;
      font-size: 1.125rem;
    }

    .principle-item p {
      color: var(--text-secondary);
      line-height: 1.6;
      margin: 0;
    }

    .hierarchy-diagram {
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 1rem;
      padding: 2rem;
      background: var(--secondary-gray);
      border-radius: 12px;
      overflow-x: auto;
    }

    .hierarchy-level {
      text-align: center;
      min-width: 150px;
    }

    .level-title {
      font-weight: 600;
      font-size: 1.125rem;
      color: var(--primary-blue);
      margin-bottom: 0.5rem;
    }

    .level-description {
      font-size: 0.875rem;
      color: var(--text-secondary);
      line-height: 1.4;
    }

    .hierarchy-arrow {
      font-size: 1.5rem;
      color: var(--primary-blue);
      font-weight: bold;
    }

    @media (max-width: 768px) {
      .hierarchy-diagram {
        flex-direction: column;
      }

      .hierarchy-arrow {
        transform: rotate(90deg);
      }

      .color-grid {
        grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
      }

      .demo-grid {
        grid-template-columns: 1fr;
      }

      .principles-grid {
        grid-template-columns: 1fr;
      }
    }
  `]
})
class DesignSystemOverviewComponent {}

const meta: Meta<DesignSystemOverviewComponent> = {
  title: 'Design System/Overview',
  component: DesignSystemOverviewComponent,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'Complete overview of the Banco BPM Platform Design System showcasing all components, design principles, and atomic design hierarchy.'
      }
    }
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<DesignSystemOverviewComponent>;

export const CompleteOverview: Story = {
  render: () => ({
    template: '<design-system-overview></design-system-overview>',
  }),
};
