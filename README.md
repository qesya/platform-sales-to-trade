# Banco BPM Platform Sales-to-Trader Design System

A comprehensive Angular component library built with Atomic Design principles for the Banco BPM sales-to-trader platform.

## 🎯 Overview

This design system provides a complete set of reusable UI components designed specifically for financial trading platforms. Built with Angular 17+ and Storybook, it follows atomic design methodology to ensure consistency, scalability, and maintainability.

## 🏗️ Architecture

### Atomic Design Structure

```
src/app/components/
├── atoms/           # Basic building blocks
│   ├── button/      # Button component
│   ├── input/       # Input component
│   ├── select/      # Select dropdown
│   ├── radio/       # Radio button group
│   └── date-picker/ # Date picker input
├── molecules/       # Simple components made from atoms
│   ├── search-bar/  # Search input with button
│   ├── form-field/  # Complete form field with label
│   └── status-chip/ # Status indicator badges
├── organisms/       # Complex components
│   ├── data-table/  # Full-featured data table
│   ├── sidebar-navigation/ # Navigation sidebar
│   └── form-section/ # Collapsible form sections
└── templates/       # Page layouts
    └── dashboard-layout/ # Complete dashboard layout
```

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ 
- npm 9+

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd platform-sales-to-trader
```

2. Install dependencies:
```bash
npm install
```

3. Start Storybook:
```bash
npm run storybook
```

4. Start the development server:
```bash
npm start
```

## 📚 Storybook

Our design system is documented and showcased using Storybook. It provides:

- **Component playground** - Interactive component testing
- **Documentation** - Comprehensive component documentation
- **Design tokens** - Color palette, typography, spacing
- **Usage examples** - Real-world implementation examples

Access Storybook at `http://localhost:6006` after running `npm run storybook`.

## 🎨 Design Tokens

### Color Palette

```scss
--primary-blue: #3B82C4;     // Primary brand color
--secondary-gray: #F8FAFC;   // Background and secondary elements
--success-green: #10B981;    // Success states
--warning-orange: #F59E0B;   // Warning states
--error-red: #EF4444;        // Error states
```

### Typography Scale

```scss
--font-size-xs: 0.75rem;     // 12px
--font-size-sm: 0.875rem;    // 14px
--font-size-base: 1rem;      // 16px
--font-size-lg: 1.125rem;    // 18px
--font-size-xl: 1.25rem;     // 20px
--font-size-2xl: 1.5rem;     // 24px
```

### Spacing System

```scss
--spacing-xs: 0.25rem;       // 4px
--spacing-sm: 0.5rem;        // 8px
--spacing-md: 1rem;          // 16px
--spacing-lg: 1.5rem;        // 24px
--spacing-xl: 2rem;          // 32px
--spacing-2xl: 3rem;         // 48px
```

## 🧩 Component Usage

### Basic Button

```html
<app-button variant="primary" size="md" (clicked)="handleClick()">
  Apply
</app-button>
```

### Form Field

```html
<app-form-field 
  type="input" 
  label="NDG" 
  placeholder="1234567"
  [required]="true"
  (valueChange)="onValueChange($event)">
</app-form-field>
```

### Data Table

```html
<app-data-table
  [columns]="tableColumns"
  [data]="tableData"
  [sortable]="true"
  [showPagination]="true"
  (sort)="onSort($event)"
  (rowClick)="onRowClick($event)">
</app-data-table>
```

### Dashboard Layout

```html
<app-dashboard-layout
  [navigationItems]="navItems"
  pageTitle="RFQ Management"
  pageSubtitle="Manage your requests for quotes">
  
  <div slot="header-actions">
    <app-button variant="primary">New RFQ</app-button>
  </div>
  
  <!-- Main content -->
  <app-data-table [columns]="columns" [data]="data"></app-data-table>
  
</app-dashboard-layout>
```

## 🔧 Development

### Project Structure

```
├── .storybook/              # Storybook configuration
├── src/
│   ├── app/
│   │   └── components/      # Component library
│   ├── stories/             # Storybook stories
│   └── styles.scss          # Global styles and design tokens
├── angular.json             # Angular workspace configuration
├── package.json             # Dependencies and scripts
└── tsconfig.json           # TypeScript configuration
```

### Available Scripts

```bash
npm start              # Start development server
npm run build          # Build the application
npm run storybook      # Start Storybook
npm run build-storybook # Build Storybook for production
npm test               # Run unit tests
npm run lint           # Run linting
```

### Adding New Components

1. **Create the component** in the appropriate atomic level directory
2. **Add the component** to the relevant module
3. **Create stories** for Storybook documentation
4. **Update exports** in the public API
5. **Add tests** for the component

## 📱 Responsive Design

All components are built with mobile-first responsive design:

- **Mobile**: < 768px
- **Tablet**: 768px - 1024px  
- **Desktop**: > 1024px

Key responsive features:
- Flexible grid layouts
- Scalable typography
- Touch-friendly interactions
- Adaptive navigation

## ♿ Accessibility

The design system follows WCAG 2.1 AA guidelines:

- **Keyboard navigation** - All interactive elements are keyboard accessible
- **Screen reader support** - Proper ARIA labels and semantic markup
- **Color contrast** - Meets minimum contrast ratios
- **Focus management** - Clear focus indicators
- **Responsive text** - Text scales with browser settings

## 🎭 Component States

### Button States
- Default, Hover, Active, Disabled, Loading

### Form States  
- Default, Focus, Error, Disabled, ReadOnly

### Data States
- Loading, Empty, Error, Success

### Navigation States
- Active, Inactive, Disabled, Collapsed

## 🚀 Production Build

```bash
# Build the application
npm run build

# Build Storybook for deployment
npm run build-storybook
```

## 📄 License

This project is proprietary to Banco BPM and is not intended for public distribution.

## 🤝 Contributing

1. Follow the established atomic design patterns
2. Maintain consistency with existing components
3. Add comprehensive Storybook documentation
4. Include unit tests for new components
5. Follow the established coding standards

## 📞 Support

For questions or support, please contact the development team.

---

Built with ❤️ for Banco BPM's trading platform.
