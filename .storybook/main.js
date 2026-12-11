/** Storybook do kit base da Marketing na Pele. */
export default {
  framework: { name: '@storybook/vue3-vite', options: {} },
  stories: ['../src/components/base/**/*.mdx', '../src/components/base/**/*.stories.js'],
  addons: ['@storybook/addon-docs'],
  staticDirs: ['../public'],
}
