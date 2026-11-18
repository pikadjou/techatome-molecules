/** @type { import('@storybook/angular').StorybookConfig } */
const config = {
  stories: ["../projects/**/*.stories.@(js|jsx|ts|tsx|mdx)"],
  addons: ["@storybook/addon-links", "@storybook/addon-docs"],
  framework: {
    name: "@storybook/angular",
    options: {},
  },
};

export default config;
