import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h1>Platform Sales to Trader Design System</h1>
    <p>This is the main application. Use Storybook to explore the components.</p>
  `,
  styles: [`
    :host {
      display: block;
      padding: var(--spacing-xl);
    }
    
    h1 {
      color: var(--primary-blue);
      margin-bottom: var(--spacing-md);
    }
  `]
})
export class AppComponent {
  title = 'platform-sales-to-trader-design-system';
}
