import type { Meta, StoryObj } from '@storybook/angular';
import { DashboardLayoutComponent } from './dashboard-layout.component';
import { DataTableComponent, TableColumn, TableRow } from '../../organisms/data-table/data-table.component';
import { FormSectionComponent } from '../../organisms/form-section/form-section.component';
import { FormFieldComponent } from '../../molecules/form-field/form-field.component';
import { SearchBarComponent } from '../../molecules/search-bar/search-bar.component';
import { ButtonComponent } from '../../atoms/button/button.component';

const meta: Meta<DashboardLayoutComponent> = {
  title: 'Templates/Dashboard Layout',
  component: DashboardLayoutComponent,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'Complete dashboard layout template showcasing the full Banco BPM platform interface with navigation, content areas, and responsive behavior.'
      }
    }
  },
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<DashboardLayoutComponent>;

const navigationItems = [
  { id: 'draft', label: 'Draft', count: 6, active: true },
  { id: 'ready', label: 'Ready For Quote', count: 0 },
  { id: 'requested', label: 'Quotation Requested', count: 2 },
  { id: 'progress', label: 'In Progress', count: 2 },
  { id: 'quoted', label: 'Quoted', count: 6 },
  { id: 'booked', label: 'Booked', count: 2 },
  { id: 'rejected', label: 'Rejected', count: 2 },
];

const tableColumns: TableColumn[] = [
  { key: 'rfq', label: 'RFQ', sortable: true },
  { key: 'ndg', label: 'NDG', sortable: true },
  { key: 'product', label: 'Product', sortable: true },
  { key: 'date', label: 'Date', type: 'date', sortable: true },
  { key: 'actions', label: 'Action', type: 'action' },
];

const tableData: TableRow[] = [
  {
    id: '1',
    rfq: '15.30Y 100Y 1000 Hans Offmann',
    ndg: '1001304579',
    product: 'Tasso Massimo',
    date: '2025-01-21'
  },
  {
    id: '2',
    rfq: '2.1 10Y 80Y 2200 Hans Offmann',
    ndg: '2001857394',
    product: 'Tasso Massimo',
    date: '2025-01-22'
  },
  {
    id: '3',
    rfq: '1.8 20Y 80Y 1750 Hans Offmann',
    ndg: '3002984501',
    product: 'Tasso Massimo',
    date: '2025-01-15'
  },
];

export const RFQDashboard: Story = {
  args: {
    navigationTitle: 'RFQ Management',
    pageTitle: 'Draft',
    pageSubtitle: 'Manage your draft RFQ requests',
    navigationItems: navigationItems,
    showHeader: true,
    showFooter: false,
  },
  render: (args) => ({
    props: args,
    template: `
      <app-dashboard-layout
        [navigationTitle]="navigationTitle"
        [pageTitle]="pageTitle"
        [pageSubtitle]="pageSubtitle"
        [navigationItems]="navigationItems"
        [showHeader]="showHeader"
        [showFooter]="showFooter"
      >
        <div slot="header-actions" style="display: flex; gap: 1rem; align-items: center;">
          <app-search-bar 
            placeholder="Enter NDG" 
            size="md"
            [showSearchButton]="true"
            searchButtonText="Apply"
          ></app-search-bar>
        </div>

        <div style="display: flex; flex-direction: column; gap: 1.5rem;">
          <!-- Filter Bar -->
          <div style="display: flex; gap: 1rem; align-items: center; background: white; padding: 1rem; border-radius: 0.5rem; box-shadow: 0 1px 3px rgba(0,0,0,0.1);">
            <app-form-field 
              type="input" 
              placeholder="Enter NDG" 
              size="sm"
              [hideLabel]="true"
              style="min-width: 200px;"
            ></app-form-field>
            <app-form-field 
              type="input" 
              placeholder="Shortname" 
              size="sm"
              [hideLabel]="true"
              style="min-width: 150px;"
            ></app-form-field>
            <app-form-field 
              type="date" 
              placeholder="Date Range" 
              size="sm"
              [hideLabel]="true"
              style="min-width: 150px;"
            ></app-form-field>
            <app-form-field 
              type="select" 
              placeholder="Product" 
              size="sm"
              [hideLabel]="true"
              [options]="[
                { value: 'tasso', label: 'Tasso Massimo' },
                { value: 'other', label: 'Other Product' }
              ]"
              style="min-width: 150px;"
            ></app-form-field>
            <app-button variant="primary" size="sm">Apply</app-button>
          </div>

          <!-- Data Table -->
          <app-data-table
            [columns]="[
              { key: 'rfq', label: 'RFQ', sortable: true },
              { key: 'ndg', label: 'NDG', sortable: true },
              { key: 'product', label: 'Product', sortable: true },
              { key: 'date', label: 'Date', type: 'date', sortable: true },
              { key: 'actions', label: 'Action', type: 'action' }
            ]"
            [data]="[
              {
                id: '1',
                rfq: '15.30Y 100Y 1000 Hans Offmann',
                ndg: '1001304579',
                product: 'Tasso Massimo',
                date: '2025-01-21'
              },
              {
                id: '2',
                rfq: '2.1 10Y 80Y 2200 Hans Offmann',
                ndg: '2001857394',
                product: 'Tasso Massimo',
                date: '2025-01-22'
              },
              {
                id: '3',
                rfq: '1.8 20Y 80Y 1750 Hans Offmann',
                ndg: '3002984501',
                product: 'Tasso Massimo',
                date: '2025-01-15'
              }
            ]"
            [sortable]="true"
            [rowClickable]="true"
          ></app-data-table>
        </div>
      </app-dashboard-layout>
    `,
  }),
};

export const TradeFormView: Story = {
  args: {
    navigationTitle: 'Trade Management',
    pageTitle: 'Tasso fisso',
    pageSubtitle: 'Configure trade parameters and loan details',
    navigationItems: navigationItems,
    showHeader: true,
    showFooter: true,
  },
  render: (args) => ({
    props: args,
    template: `
      <app-dashboard-layout
        [navigationTitle]="navigationTitle"
        [pageTitle]="pageTitle"
        [pageSubtitle]="pageSubtitle"
        [navigationItems]="navigationItems"
        [showHeader]="showHeader"
        [showFooter]="showFooter"
      >
        <div slot="header-actions">
          <app-button variant="secondary" size="md">Check Client</app-button>
        </div>

        <div style="display: flex; flex-direction: column; gap: 1.5rem;">
          <!-- Counterparty Section -->
          <app-form-section title="Counterparty" [collapsed]="false">
            <div class="form-field-row">
              <app-form-field 
                type="input" 
                label="NDG" 
                placeholder="1234567"
                [required]="true"
              ></app-form-field>
              <app-form-field 
                type="input" 
                label="Shortname" 
                placeholder="-"
              ></app-form-field>
              <app-form-field 
                type="input" 
                label="Counterparty Description" 
                placeholder="-"
              ></app-form-field>
            </div>
            
            <div class="form-field-row">
              <app-form-field 
                type="select" 
                label="Counterparty Deal Type"
                [options]="[
                  { value: 'type1', label: 'Type 1' },
                  { value: 'type2', label: 'Type 2' }
                ]"
              ></app-form-field>
              <div style="flex: 2;"></div>
            </div>

            <div class="form-field-row">
              <app-form-field 
                type="radio" 
                label="RFQ Type"
                [options]="[
                  { value: 'consultancy', label: 'Consultancy' },
                  { value: 'negotiation', label: 'Negotiation' }
                ]"
                value="consultancy"
                [radioInline]="true"
              ></app-form-field>
              <app-form-field 
                type="select" 
                label="Confirmation Type"
                placeholder="Enter Type"
                [options]="[
                  { value: 'type1', label: 'Type 1' },
                  { value: 'type2', label: 'Type 2' }
                ]"
              ></app-form-field>
            </div>
          </app-form-section>

          <!-- Trade Section -->
          <app-form-section title="Trade" [collapsed]="false">
            <div class="form-field-row">
              <app-form-field 
                type="input" 
                label="Link ID" 
                placeholder="Enter Link ID"
              ></app-form-field>
              <app-form-field 
                type="radio" 
                label="Client's Position"
                [options]="[
                  { value: 'buy', label: 'Buy' },
                  { value: 'sell', label: 'Sell' }
                ]"
                value="buy"
                [radioInline]="true"
              ></app-form-field>
              <app-form-field 
                type="input" 
                label="Notional" 
                placeholder="1,000,000"
                inputType="number"
              ></app-form-field>
              <app-form-field 
                type="select" 
                label="Currency"
                value="EUR"
                [options]="[
                  { value: 'EUR', label: 'EUR' },
                  { value: 'USD', label: 'USD' },
                  { value: 'GBP', label: 'GBP' }
                ]"
              ></app-form-field>
            </div>

            <div class="form-field-row">
              <app-form-field 
                type="radio" 
                label="Type of Amortization"
                [options]="[
                  { value: 'amortizing', label: 'Amortizing' },
                  { value: 'bullet', label: 'Bullet' }
                ]"
                value="amortizing"
                [radioInline]="true"
              ></app-form-field>
              <app-form-field 
                type="date" 
                label="Start Date"
                value="2025-01-21"
              ></app-form-field>
              <app-form-field 
                type="date" 
                label="End Date"
                value="2031-01-21"
              ></app-form-field>
            </div>
          </app-form-section>

          <!-- Loan Section -->
          <app-form-section title="Loan" [collapsed]="false">
            <div class="form-field-row">
              <app-form-field 
                type="radio" 
                label="Loan"
                [options]="[
                  { value: 'internal', label: 'Internal' },
                  { value: 'external', label: 'External' },
                  { value: 'centrale', label: 'Centrale Rischi' }
                ]"
                value="internal"
                [radioInline]="true"
              ></app-form-field>
              <app-form-field 
                type="input" 
                label="Loan Number" 
                placeholder="Placeholder"
              ></app-form-field>
            </div>
          </app-form-section>
        </div>

        <div slot="footer" style="display: flex; justify-content: space-between; align-items: center;">
          <span style="color: var(--text-secondary); font-size: var(--font-size-sm);">
            Last saved: 21/01/2025 14:30
          </span>
          <div style="display: flex; gap: 1rem;">
            <app-button variant="secondary">Save Draft</app-button>
            <app-button variant="primary">Submit for Quote</app-button>
          </div>
        </div>
      </app-dashboard-layout>
    `,
  }),
};

export const CollapsedSidebar: Story = {
  args: {
    navigationTitle: 'Navigation',
    pageTitle: 'Collapsed Sidebar View',
    pageSubtitle: 'Sidebar is collapsed to save space',
    navigationItems: navigationItems,
    sidebarCollapsed: true,
    showHeader: true,
  },
  render: (args) => ({
    props: args,
    template: `
      <app-dashboard-layout
        [navigationTitle]="navigationTitle"
        [pageTitle]="pageTitle"
        [pageSubtitle]="pageSubtitle"
        [navigationItems]="navigationItems"
        [sidebarCollapsed]="sidebarCollapsed"
        [showHeader]="showHeader"
      >
        <div style="padding: 2rem; background: white; border-radius: 0.5rem; box-shadow: 0 1px 3px rgba(0,0,0,0.1);">
          <h3>Content Area</h3>
          <p>This demonstrates the layout with a collapsed sidebar. The content area expands to utilize the additional space.</p>
        </div>
      </app-dashboard-layout>
    `,
  }),
};

export const MinimalLayout: Story = {
  args: {
    navigationTitle: 'Simple Nav',
    pageTitle: 'Minimal Layout',
    navigationItems: navigationItems.slice(0, 4),
    showHeader: false,
    showFooter: false,
  },
  render: (args) => ({
    props: args,
    template: `
      <app-dashboard-layout
        [navigationTitle]="navigationTitle"
        [pageTitle]="pageTitle"
        [navigationItems]="navigationItems"
        [showHeader]="showHeader"
        [showFooter]="showFooter"
      >
        <div style="padding: 2rem;">
          <h2>Minimal Dashboard Layout</h2>
          <p>This layout shows just the sidebar and content area without header or footer.</p>
          
          <div style="margin-top: 2rem; padding: 1rem; background: white; border-radius: 0.5rem; box-shadow: 0 1px 3px rgba(0,0,0,0.1);">
            <h3>Sample Content</h3>
            <p>Your main content goes here. The layout is fully responsive and will adapt to different screen sizes.</p>
          </div>
        </div>
      </app-dashboard-layout>
    `,
  }),
};
