import type { StorybookConfig } from '@storybook/react-vite' with {
  'resolution-mode': 'import',
};
import remarkGfm from 'remark-gfm';

const config: StorybookConfig = {
  /**
   * Keep stories and docs out of `.storybook/`. Chromatic's TurboSnap treats every file there
   * as config, so anything in it that imports from `src` turns each component change into a
   * full rebuild.
   */
  stories: ['../src/documentation', '../src/components'],
  addons: [
    '@storybook/addon-a11y',
    '@storybook/addon-links',
    'storybook-addon-tag-badges',
    '@chromatic-com/storybook',
    {
      name: '@storybook/addon-docs',
      options: {
        // MDX doesn't parse GFM tables without this, so `| a | b |` renders as plain text.
        mdxPluginOptions: { mdxCompileOptions: { remarkPlugins: [remarkGfm] } },
      },
    },
    '@storybook/addon-themes',
    // Re-enable once vitest storybook config is working properly
    // '@storybook/addon-vitest',
    'storybook-addon-test-codegen',
    '@github-ui/storybook-addon-performance-panel',
    '@storybook/addon-mcp',
  ],

  docs: {
    defaultName: 'Summary Docs',
  },

  // TODO: update config and package.json scripts to support staticDirs
  // This will allow creation of preview-head.html to preload font assets
  // See: https://storybook.js.org/docs/configure/integration/images-and-assets
  // See: https://www.chromatic.com/docs/font-loading/#solution-a-preload-fonts
  // staticDirs: [...],

  framework: '@storybook/react-vite',

  core: {
    disableTelemetry: true,
    builder: '@storybook/builder-vite',
  },

  /**
   * Matches `browserslist` in package.json. Below `light-dark()` support, Vite's Lightning CSS
   * minifier rewrites every `light-dark()` into `--lightningcss-light` / `--lightningcss-dark`
   * fallbacks.
   *
   * Set here rather than in vite.config.ts: Storybook only carries `build.target` over from that file.
   */
  viteFinal: (config) => ({
    ...config,
    build: {
      ...config.build,
      cssTarget: [
        'chrome123',
        'edge123',
        'firefox128',
        'safari17.5',
        'ios17.5',
      ],
    },
  }),

  babel: () => {
    return {
      sourceType: 'unambiguous',
      presets: [
        [
          '@babel/preset-env',
          {
            targets: {
              chrome: 100,
              safari: 15,
              firefox: 91,
            },
          },
        ],
        '@babel/preset-typescript',
        '@babel/preset-react',
      ],
      plugins: [],
    };
  },

  /**
   * This config enables deep parsing of TypeScript types in the table UI, which can interpret
   * the values of unions, and TypeScript utils like `Extract`, `Pick`, etc.
   */
  typescript: {
    reactDocgen: 'react-docgen-typescript',
  },
};

export default config;
