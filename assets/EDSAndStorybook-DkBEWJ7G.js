import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{l as t,m as n}from"./blocks-DTr90iPW.js";import{t as r}from"./jsx-runtime-MKhVqBIO.js";import{i,r as a}from"./react-BJryJUio.js";function o(e){let n={a:`a`,code:`code`,h1:`h1`,h2:`h2`,h3:`h3`,li:`li`,p:`p`,pre:`pre`,strong:`strong`,ul:`ul`,...i(),...e.components};return(0,c.jsxs)(c.Fragment,{children:[(0,c.jsx)(t,{title:`Documentation/Theming/Using EDS Theming with Storybook`}),`
`,(0,c.jsx)(n.h1,{id:`using-eds-theming-with-storybook`,children:`Using EDS Theming with Storybook`}),`
`,(0,c.jsxs)(n.p,{children:[`When using a custom EDS theme, your application will reflect the theme chosen, but you still must configure `,(0,c.jsx)(n.a,{href:`https://storybook.js.org/docs`,rel:`nofollow`,children:`Storybook`}),` to use the theme as well.`]}),`
`,(0,c.jsx)(n.h2,{id:`telling-storybook-about-the-theme-files`,children:`Telling storybook about the theme file(s)`}),`
`,(0,c.jsx)(n.p,{children:`Storybook allows for customizations that affect how stories are rendered. One of the most important things to do when using EDS is to tell storybook about the same setup
used when constructing an application.`}),`
`,(0,c.jsx)(n.h3,{id:`updating-previewtsjs`,children:`Updating preview.(ts|js)`}),`
`,(0,c.jsxs)(n.ul,{children:[`
`,(0,c.jsx)(n.li,{children:`Make sure to add in the relevant base CSS files, placing them after any app CSS files`}),`
`]}),`
`,(0,c.jsx)(n.pre,{children:(0,c.jsx)(n.code,{className:`language-ts`,children:`import type {Preview} from '@storybook/react-vite';

// Style import order matters. See app/root.tsx for reference.
import '~/app.css';
// Load the Tailwind base first so that EDS styles take precedence.
import '~/tailwind-base.css';
import '@chanzuckerberg/eds/index.css';
`})}),`
`,(0,c.jsxs)(n.ul,{children:[`
`,(0,c.jsx)(n.li,{children:`When using theming, reference the initialized theme files AFTER any utility CSS files`}),`
`]}),`
`,(0,c.jsx)(n.pre,{children:(0,c.jsx)(n.code,{className:`language-ts`,children:`// Load the Tailwind utility classes last so they can be used to override EDS styles.
import '~/tailwind.css';
import '~/components/app-theme.css';
`})}),`
`,(0,c.jsx)(n.h3,{id:`updating-preview-headhtml`,children:`Updating preview-head.html`}),`
`,(0,c.jsxs)(n.ul,{children:[`
`,(0,c.jsx)(n.li,{children:`Load any custom font files / links here, so that they get added to the HTML template`}),`
`]}),`
`,(0,c.jsx)(n.pre,{children:(0,c.jsx)(n.code,{className:`language-html`,children:`<!-- Performance optimization -->
<link rel="preconnect" href="https://fonts.googleapis.com" />
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />

<!-- Load fonts -->
<link
  rel="stylesheet"
  href="https://fonts.googleapis.com/css2?family=..."
/>
<link
  rel="stylesheet"
  href="https://fonts.googleapis.com/css2?family=..."
/>
`})}),`
`,(0,c.jsxs)(n.p,{children:[(0,c.jsx)(n.strong,{children:`NOTE`}),`: This should use the exact link HREF specified by Google Fonts, Adobe fonts, etc.`]}),`
`,(0,c.jsx)(n.h2,{id:`using-storybook-modes`,children:`Using Storybook Modes`}),`
`,(0,c.jsxs)(n.p,{children:[(0,c.jsx)(n.a,{href:`https://www.chromatic.com/docs/modes/`,rel:`nofollow`,children:`Chromatic modes`}),` snapshot one story under several sets of `,(0,c.jsx)(n.a,{href:`https://storybook.js.org/docs/essentials/toolbars-and-globals`,rel:`nofollow`,children:`globals`}),` (theme, viewport, locale, and so on). EDS uses them to cover dark mode and responsive layouts in visual regression tests.`]}),`
`,(0,c.jsx)(n.h3,{id:`how-eds-switches-between-light-and-dark`,children:`How EDS switches between light and dark`}),`
`,(0,c.jsxs)(n.p,{children:[(0,c.jsx)(n.code,{children:`@chanzuckerberg/eds/index.css`}),` ships both token sets: `,(0,c.jsx)(n.code,{children:`--eds-theme-*`}),` (light) and `,(0,c.jsx)(n.code,{children:`--eds-dark-theme-*`}),` (dark). Components choose between them with `,(0,c.jsx)(n.a,{href:`https://developer.mozilla.org/en-US/docs/Web/CSS/color_value/light-dark`,rel:`nofollow`,children:(0,c.jsx)(n.code,{children:`light-dark()`})}),`, which resolves against the `,(0,c.jsx)(n.a,{href:`https://developer.mozilla.org/en-US/docs/Web/CSS/color-scheme`,rel:`nofollow`,children:(0,c.jsx)(n.code,{children:`color-scheme`})}),` of the page:`]}),`
`,(0,c.jsx)(n.pre,{children:(0,c.jsx)(n.code,{className:`language-css`,children:`:root {
  color-scheme: light dark; /* follows the OS setting */
}

html[data-theme='light'] {
  color-scheme: light;
}

html[data-theme='dark'] {
  color-scheme: dark;
}
`})}),`
`,(0,c.jsxs)(n.p,{children:[`So setting `,(0,c.jsx)(n.code,{children:`data-theme`}),` on `,(0,c.jsx)(n.code,{children:`<html>`}),` is all a theme switch needs. Leaving it unset follows the OS, which is light in Chromatic.`]}),`
`,(0,c.jsx)(n.h3,{id:`adding-a-theme-toggle-to-storybook`,children:`Adding a theme toggle to Storybook`}),`
`,(0,c.jsxs)(n.p,{children:[`Use `,(0,c.jsx)(n.a,{href:`https://storybook.js.org/addons/@storybook/addon-themes`,rel:`nofollow`,children:(0,c.jsx)(n.code,{children:`@storybook/addon-themes`})}),` to set `,(0,c.jsx)(n.code,{children:`data-theme`}),` from the toolbar. The decorator registers a `,(0,c.jsx)(n.code,{children:`theme`}),` global, which is the key a mode sets.`]}),`
`,(0,c.jsx)(n.pre,{children:(0,c.jsx)(n.code,{className:`language-tsx`,children:`// .storybook/preview.tsx
import { withThemeByDataAttribute } from '@storybook/addon-themes';
import type { Preview, ReactRenderer } from '@storybook/react-vite';

const preview: Preview = {
  decorators: [
    withThemeByDataAttribute<ReactRenderer>({
      themes: { light: 'light', dark: 'dark' },
      defaultTheme: '', // no attribute, so the OS setting applies
      attributeName: 'data-theme', // set on <html> by default
    }),
  ],
};

export default preview;
`})}),`
`,(0,c.jsx)(n.h3,{id:`defining-modes`,children:`Defining modes`}),`
`,(0,c.jsx)(n.p,{children:`A mode is a named set of globals. Keep them in one module and import them into stories:`}),`
`,(0,c.jsx)(n.pre,{children:(0,c.jsx)(n.code,{className:`language-ts`,children:`export const themeModes = {
  light: { theme: 'light' },
  dark: { theme: 'dark' },
} as const;
`})}),`
`,(0,c.jsx)(n.p,{children:`Then list the modes a story should snapshot:`}),`
`,(0,c.jsx)(n.pre,{children:(0,c.jsx)(n.code,{className:`language-ts`,children:`export const Default: Story = {
  parameters: {
    chromatic: { modes: themeModes },
  },
};
`})}),`
`,(0,c.jsx)(n.p,{children:`Things to know before adding modes:`}),`
`,(0,c.jsxs)(n.ul,{children:[`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`Each mode is its own snapshot`}),`, with its own baseline and approval.`]}),`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`Modes replace the default snapshot.`}),` A story that lists only `,(0,c.jsx)(n.code,{children:`dark`}),` stops taking its light snapshot, so list both.`]}),`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`Modes merge from meta (and project) to story.`}),` Story-level modes are added to inherited ones, they don't replace them. To turn an inherited mode off, set `,(0,c.jsx)(n.code,{children:`{ disable: true }`}),` on its key (`,(0,c.jsx)(n.a,{href:`https://www.chromatic.com/docs/modes/#stacking-modes`,rel:`nofollow`,children:`stacking modes`}),`).`]}),`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsxs)(n.strong,{children:[`Modes and legacy `,(0,c.jsx)(n.code,{children:`viewports`}),` can't be combined.`]}),` Chromatic errors if one story has both, including when `,(0,c.jsx)(n.code,{children:`viewports`}),` comes from the meta (`,(0,c.jsx)(n.a,{href:`https://www.chromatic.com/docs/modes/viewports/`,rel:`nofollow`,children:`migration guide`}),`).`]}),`
`,(0,c.jsx)(n.li,{children:(0,c.jsx)(n.strong,{children:`Without a viewport, Chromatic snapshots at 1200 × 900.`})}),`
`]}),`
`,(0,c.jsx)(n.h3,{id:`helpers-used-in-eds`,children:`Helpers used in EDS`}),`
`,(0,c.jsxs)(n.p,{children:[`The EDS stories use the helpers in `,(0,c.jsx)(n.code,{children:`src/util/modes.ts`}),`. They aren't exported from the package. Copy them if they fit your setup.`]}),`
`,(0,c.jsxs)(n.ul,{children:[`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:(0,c.jsx)(n.code,{children:`themeModes`})}),`: `,(0,c.jsx)(n.code,{children:`{ light, dark }`}),`, each setting the `,(0,c.jsx)(n.code,{children:`theme`}),` global. Use it for light and dark snapshots of a story.`]}),`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:(0,c.jsx)(n.code,{children:`viewportModes(...widths)`})}),`: one `,(0,c.jsx)(n.code,{children:`{ viewport: width }`}),` mode per width, named `,(0,c.jsx)(n.code,{children:`<width>px`}),`. Use it in place of a legacy `,(0,c.jsx)(n.code,{children:`viewports: [...]`}),` array.`]}),`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:(0,c.jsx)(n.code,{children:`disabledViewportModes(...widths)`})}),`: one `,(0,c.jsx)(n.code,{children:`{ disable: true }`}),` mode per width, named `,(0,c.jsx)(n.code,{children:`<width>px`}),`. Use it to turn off viewport modes a story inherits from its meta.`]}),`
`]}),`
`,(0,c.jsx)(n.p,{children:`Technical notes:`}),`
`,(0,c.jsxs)(n.ul,{children:[`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsxs)(n.strong,{children:[`Widths come from `,(0,c.jsx)(n.code,{children:`chromaticViewports`})]}),` in `,(0,c.jsx)(n.code,{children:`src/util/viewports.ts`}),`, so modes and the Storybook viewport toolbar use the same device list.`]}),`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsxs)(n.strong,{children:[(0,c.jsx)(n.code,{children:`viewportModes`}),` sets width only.`]}),` A number given as `,(0,c.jsx)(n.code,{children:`viewport`}),` is a width, and Chromatic keeps its default height of 900px. That matches how legacy `,(0,c.jsx)(n.code,{children:`viewports`}),` behaved. For a specific height, pass `,(0,c.jsx)(n.code,{children:`{ width, height }`}),` instead (`,(0,c.jsx)(n.a,{href:`https://www.chromatic.com/docs/modes/viewports/`,rel:`nofollow`,children:`viewport modes`}),`).`]}),`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsxs)(n.strong,{children:[`Modes are named `,(0,c.jsx)(n.code,{children:`<width>px`})]}),` because Chromatic gives converted legacy `,(0,c.jsx)(n.code,{children:`viewports`}),` entries the same names. That keeps mode names stable when you migrate a story from `,(0,c.jsx)(n.code,{children:`viewports`}),`.`]}),`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsxs)(n.strong,{children:[(0,c.jsx)(n.code,{children:`disabledViewportModes`}),` exists because merging changed.`]}),` A story-level `,(0,c.jsx)(n.code,{children:`viewports`}),` array used to replace the meta's array. `,(0,c.jsx)(n.code,{children:`modes`}),` objects merge instead, so a story that needs only some of the meta's widths has to turn the others off:`]}),`
`]}),`
`,(0,c.jsx)(n.pre,{children:(0,c.jsx)(n.code,{className:`language-ts`,children:`export default {
  parameters: {
    chromatic: {
      modes: viewportModes(
        chromaticViewports.googlePixel2,
        chromaticViewports.ipadMini,
        chromaticViewports.chromebook,
      ),
    },
  },
} as Meta<typeof AppHeader>;

// Snapshots at the Chromebook width only
export const CanExpandFullSizeMenu: Story = {
  parameters: {
    chromatic: {
      modes: disabledViewportModes(
        chromaticViewports.googlePixel2,
        chromaticViewports.ipadMini,
      ),
    },
  },
};
`})}),`
`,(0,c.jsx)(n.h3,{id:`how-eds-applies-them`,children:`How EDS applies them`}),`
`,(0,c.jsxs)(n.ul,{children:[`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsxs)(n.strong,{children:[`Every component's `,(0,c.jsx)(n.code,{children:`Default`}),` story uses `,(0,c.jsx)(n.code,{children:`themeModes`}),`.`]}),` That gives a light and a dark snapshot at 1200 × 900.`]}),`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsxs)(n.strong,{children:[`When `,(0,c.jsx)(n.code,{children:`Default`}),` already has viewport modes`]}),`, from its meta or its own parameters, it adds only `,(0,c.jsx)(n.code,{children:`dark: themeModes.dark`}),`. The viewport snapshots already render in light, so a separate `,(0,c.jsx)(n.code,{children:`light`}),` mode would be a duplicate:`]}),`
`]}),`
`,(0,c.jsx)(n.pre,{children:(0,c.jsx)(n.code,{className:`language-ts`,children:`export const Default: Story = {
  parameters: {
    chromatic: {
      modes: {
        ...viewportModes(
          chromaticViewports.googlePixel2,
          chromaticViewports.chromebook,
        ),
        dark: themeModes.dark,
      },
    },
  },
};
`})}),`
`,(0,c.jsxs)(n.ul,{children:[`
`,(0,c.jsxs)(n.li,{children:[(0,c.jsx)(n.strong,{children:`Other stories stay in light only.`}),` Add `,(0,c.jsx)(n.code,{children:`themeModes`}),` to a story when its dark rendering differs in a way that `,(0,c.jsx)(n.code,{children:`Default`}),` doesn't cover.`]}),`
`]})]})}function s(e={}){let{wrapper:t}={...i(),...e.components};return t?(0,c.jsx)(t,{...e,children:(0,c.jsx)(o,{...e})}):o(e)}var c;function l(){return(l=e((()=>{c=r(),a(),n()})))()}l();export{s as default};