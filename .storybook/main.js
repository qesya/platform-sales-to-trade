module.exports = {
  stories: ['../src/**/*.stories.@(js|jsx|ts|tsx|mdx)'],
  addons: [
    '@storybook/addon-links',
    '@storybook/addon-essentials',
    '@storybook/addon-interactions',
    '@storybook/addon-docs',
    '@storybook/addon-controls',
    '@storybook/addon-actions',
  ],
  framework: {
    name: '@storybook/angular',
    options: {},
  },
  docs: {
    autodocs: 'tag',
  },
  typescript: {
    check: false,
    reactDocgen: false,
  },
  webpackFinal: async (config) => {
    // Remove any existing SCSS rules that might conflict
    config.module.rules = config.module.rules.filter(rule => {
      if (rule.test && rule.test.toString().includes('scss')) {
        return false;
      }
      return true;
    });

    // Add proper SCSS handling for Angular components
    config.module.rules.push({
      test: /\.scss$/,
      use: [
        'to-string-loader',
        {
          loader: 'css-loader',
          options: {
            esModule: false,
          }
        },
        'sass-loader'
      ],
      include: /\.component\.scss$/,
    });

    // Add global SCSS handling
    config.module.rules.push({
      test: /\.scss$/,
      use: [
        'style-loader',
        'css-loader',
        'sass-loader'
      ],
      exclude: /\.component\.scss$/,
    });

    return config;
  },
};
