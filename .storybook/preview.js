import { setCompodocJson } from '@storybook/addon-docs/angular';

// Global styles are handled through Angular's build configuration

export const parameters = {
  actions: { argTypesRegex: '^on[A-Z].*' },
  controls: {
    matchers: {
      color: /(background|color)$/i,
      date: /Date$/,
    },
  },
  docs: {
    inlineStories: true,
  },
  layout: 'padded',
};
