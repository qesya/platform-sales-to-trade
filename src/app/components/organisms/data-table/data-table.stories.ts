import type { Meta, StoryObj } from '@storybook/angular';
import { DataTableComponent, TableColumn, TableRow } from './data-table.component';

const meta: Meta<DataTableComponent> = {
  title: 'Organisms/Data Table',
  component: DataTableComponent,
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: 'A comprehensive data table component with sorting, pagination, and various column types. Based on the RFQ management interface from Banco BPM.'
      }
    }
  },
  tags: ['autodocs'],
  argTypes: {
    sortable: { control: 'boolean' },
    rowClickable: { control: 'boolean' },
    showPagination: { control: 'boolean' },
    sort: { action: 'sort' },
    rowClick: { action: 'rowClick' },
    action: { action: 'action' },
    pageChange: { action: 'pageChange' },
  },
};

export default meta;
type Story = StoryObj<DataTableComponent>;

const sampleColumns: TableColumn[] = [
  { key: 'rfq', label: 'RFQ', sortable: true, width: '200px' },
  { key: 'ndg', label: 'NDG', sortable: true, width: '120px' },
  { key: 'product', label: 'Product', sortable: true, width: '150px' },
  { key: 'date', label: 'Date', type: 'date', sortable: true, width: '120px' },
  { key: 'status', label: 'Status', type: 'status', width: '140px' },
  { key: 'actions', label: 'Action', type: 'action', width: '80px' },
];

const sampleData: TableRow[] = [
  {
    id: '1',
    rfq: '15.30Y 100Y 1000 Hans Offmann',
    ndg: '1001304579',
    product: 'Tasso Massimo',
    date: '2025-01-21',
    status: 'draft'
  },
  {
    id: '2',
    rfq: '2.1 10Y 80Y 2200 Hans Offmann',
    ndg: '2001857394',
    product: 'Tasso Massimo',
    date: '2025-01-22',
    status: 'progress'
  },
  {
    id: '3',
    rfq: '1.8 20Y 80Y 1750 Hans Offmann',
    ndg: '3002984501',
    product: 'Tasso Massimo',
    date: '2025-01-15',
    status: 'quoted'
  },
  {
    id: '4',
    rfq: '2.3 5Y 80Y 2200 Hans Offmann',
    ndg: '4005837209',
    product: 'Tasso Massimo',
    date: '2025-01-10',
    status: 'booked'
  },
  {
    id: '5',
    rfq: '1.6 25Y 70Y 1600 Hans Offmann',
    ndg: '5006741835',
    product: 'Tasso Massimo',
    date: '2025-01-05',
    status: 'rejected'
  },
];

export const Default: Story = {
  args: {
    columns: sampleColumns,
    data: sampleData,
    sortable: true,
    rowClickable: false,
    showPagination: false,
  },
  render: (args) => ({
    props: args,
    template: `
      <div style="padding: 2rem; background: #f8fafc; min-height: 100vh;">
        <app-data-table
          [columns]="columns"
          [data]="data"
          [sortable]="sortable"
          [rowClickable]="rowClickable"
          [showPagination]="showPagination"
          (sort)="sort($event)"
          (rowClick)="rowClick($event)"
          (action)="action($event)"
          (pageChange)="pageChange($event)"
        ></app-data-table>
      </div>
    `,
  }),
};

export const WithPagination: Story = {
  args: {
    columns: sampleColumns,
    data: sampleData,
    sortable: true,
    rowClickable: false,
    showPagination: true,
    currentPage: 1,
    pageSize: 3,
    totalItems: 25,
  },
  render: (args) => ({
    props: args,
    template: `
      <div style="padding: 2rem; background: #f8fafc; min-height: 100vh;">
        <app-data-table
          [columns]="columns"
          [data]="data"
          [sortable]="sortable"
          [rowClickable]="rowClickable"
          [showPagination]="showPagination"
          [currentPage]="currentPage"
          [pageSize]="pageSize"
          [totalItems]="totalItems"
          (sort)="sort($event)"
          (rowClick)="rowClick($event)"
          (action)="action($event)"
          (pageChange)="pageChange($event)"
        ></app-data-table>
      </div>
    `,
  }),
};

export const ClickableRows: Story = {
  args: {
    columns: sampleColumns,
    data: sampleData,
    sortable: true,
    rowClickable: true,
    showPagination: false,
  },
  render: (args) => ({
    props: args,
    template: `
      <div style="padding: 2rem; background: #f8fafc; min-height: 100vh;">
        <app-data-table
          [columns]="columns"
          [data]="data"
          [sortable]="sortable"
          [rowClickable]="rowClickable"
          [showPagination]="showPagination"
          (sort)="sort($event)"
          (rowClick)="rowClick($event)"
          (action)="action($event)"
          (pageChange)="pageChange($event)"
        ></app-data-table>
      </div>
    `,
  }),
};

export const EmptyState: Story = {
  args: {
    columns: sampleColumns,
    data: [],
    sortable: true,
    emptyMessage: 'No RFQ data available',
  },
  render: (args) => ({
    props: args,
    template: `
      <div style="padding: 2rem; background: #f8fafc; min-height: 100vh;">
        <app-data-table
          [columns]="columns"
          [data]="data"
          [sortable]="sortable"
          [emptyMessage]="emptyMessage"
        ></app-data-table>
      </div>
    `,
  }),
};

export const CompactTable: Story = {
  args: {
    columns: [
      { key: 'rfq', label: 'RFQ', sortable: true },
      { key: 'status', label: 'Status', type: 'status' },
      { key: 'actions', label: 'Action', type: 'action' },
    ],
    data: sampleData.slice(0, 3),
    sortable: true,
  },
  render: (args) => ({
    props: args,
    template: `
      <div style="padding: 2rem; background: #f8fafc; max-width: 600px;">
        <app-data-table
          [columns]="columns"
          [data]="data"
          [sortable]="sortable"
        ></app-data-table>
      </div>
    `,
  }),
};
