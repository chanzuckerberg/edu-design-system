import type { StoryObj, Meta } from '@storybook/react-vite' with {
  'resolution-mode': 'import',
};

import React from 'react';

import { AppFooter } from './AppFooter';
import { themeModes, viewportModes } from '../../util/modes';
import { chromaticViewports } from '../../util/viewports';

export default {
  title: 'Components/AppFooter',
  component: AppFooter,

  parameters: {
    docs: {
      subtitle:
        'The persistent navigation element that appears at the bottom of a page, which provides sitemap links, space for a logo, and quick access to key actions and information. It anchors the user experience by ensuring consistent access to core functionality across all pages, which largely point to other company-wide resources. It also serves as the <footer> for accessibility landmarks.',
    },
    chromatic: {
      modes: {
        ...themeModes,
      },
    },
  },

  args: {
    title: <div className="fpo h-[40px] w-[176px]">Logo goes here</div>,
    navItems: [
      {
        type: 'link',
        name: 'Support',
        href: '#support',
      },
      {
        type: 'link',
        name: 'Terms of Use',
        href: '#tos',
      },
      {
        type: 'link',
        name: 'Privacy Policy',
        href: '#privacy',
      },
      {
        type: 'link',
        name: 'Community Guidelines',
        href: '#guidelines',
      },
    ],
  },

  tags: ['autodocs', 'beta', 'version:2.1.0'],
} as Meta<typeof AppFooter>;

type Story = StoryObj<typeof AppFooter>;

export const Default: Story = {
  args: {},
};

export const Responsive: Story = {
  parameters: {
    chromatic: {
      modes: {
        ...viewportModes(
          chromaticViewports.googlePixel2,
          chromaticViewports.ipadMini,
          chromaticViewports.chromebook,
        ),
      },
    },
  },
};

export const WithTextLogo: Story = {
  args: {
    title: 'Logo Ipsum, Inc.',
  },
};

export const WithCopyright: Story = {
  args: {
    copyright: 'Copyright © 2026',
  },
};

/**
 * Footers using the `href` prop get a link on the logo/text.
 */
export const WithFooterLink: Story = {
  args: {
    ...WithCopyright.args,
    href: 'http://example.org/',
  },
};

export const WithTextLogoAndCopyright: Story = {
  args: {
    ...WithTextLogo.args,
    ...WithFooterLink.args,
  },
};

/**
 * When using the low emphasis footer, make sure not to include any logo or copyright elements.
 */
export const LowEmphasis: Story = {
  args: {
    ...Default.args,
    title: undefined,
    emphasis: 'low',
  },
};

/**
 * Links with `isExternal` open in a new tab and show the `open-in-new` icon after the link text.
 */
export const WithExternalLinks: Story = {
  args: {
    ...WithCopyright.args,
    navItems: [
      {
        type: 'link',
        name: 'Support',
        href: '#support',
      },
      {
        type: 'link',
        name: 'Community forum',
        href: 'https://example.org/forum',
        isExternal: true,
      },
    ],
  },
};

export const HighEmphasis: Story = {
  args: {
    ...WithCopyright.args,
    emphasis: 'high',
  },
};

/**
 * Each emphasis sets its own colors, and `--app-footer__bg` / `--app-footer__fg` override those
 * for either one. Pass them through the `style` prop.
 *
 * Wrap each value in `light-dark()` so the override follows the color mode, the same way the
 * emphasis defaults do. Here the two colors swap places in dark mode.
 *
 * Reach for a theme token in real usage. The literal colors here are only to make the point
 * unmistakable: neither emphasis uses them, so the footer below is colored by the override
 * rather than by its emphasis.
 */
export const CustomColors: Story = {
  args: {
    ...WithCopyright.args,
    style: {
      '--app-footer__bg': 'light-dark(rebeccapurple, papayawhip)',
      '--app-footer__fg': 'light-dark(papayawhip, rebeccapurple)',
    },
  },
};
