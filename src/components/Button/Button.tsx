import clsx from 'clsx';
import React, { forwardRef } from 'react';
import { assertEdsUsage } from '../../util/logging';
import type { IconOrContent } from '../../util/utility-types';
import type { Size } from '../../util/variant-types';
import { hasSlotContent, IconSlot } from '../Icon';
import LoadingIndicator from '../LoadingIndicator';
import Text from '../Text';

import styles from './Button.module.css';

type ButtonHTMLElementProps = React.ButtonHTMLAttributes<HTMLButtonElement>;

export type ButtonProps<ExtendedElement = unknown> = Omit<
  ButtonHTMLElementProps,
  'style'
> & {
  // Component API
  /**
   * Component used to render the element. Meant to support interaction with framework navigation libraries.
   *
   * **Default is `"button"`**.
   */
  as?: string | React.ElementType;
  /**
   * `Button` contents or label.
   */
  children?: string;
  /**
   * CSS properties defined for the HTML element. Includes the component's CSS Custom Properties:
   *
   * - `--button__bg`
   * - `--button__border`
   * - `--button__fg`
   */
  style?: ButtonCSSProperties;
  /**
   * Determine the behavior of the button upon click:
   * - **button** `Button` is a clickable button with no default behavior
   * - **submit** `Button` is a clickable button that submits form data
   * - **reset** `Button` is a clickable button that resets the form-data to its initial values
   */
  type?: 'button' | 'reset' | 'submit';

  // Design API
  /**
   * Sets the hierarchy rank of the button
   *
   * **Default is `"primary"`**.
   */
  rank?: 'primary' | 'secondary' | 'tertiary';

  /**
   * The size of the button on screen
   */
  size?: Extract<Size, 'sm' | 'md' | 'lg'>;

  /**
   * The variant of the default tertiary button.
   */
  context?: 'default' | 'standalone';

  /**
   * Content for the icon slot, used when `iconLayout` is set. Takes an EDS icon name, or
   * any content to render in its place, sized to match `size`.
   *
   * Required whenever `iconLayout` is anything but `"none"`, and has no default: the layout
   * reserves space for an icon, so a missing one leaves a gap rather than falling back to
   * some arbitrary glyph. EDS warns when the two disagree.
   *
   * Custom content is rendered as-is, so it carries its own accessible treatment. With
   * `iconLayout="icon-only"` the button still takes its accessible name from `aria-label`,
   * the same as it does for an icon name.
   */
  icon?: IconOrContent;

  /**
   * Allows configuation of the icon's positioning within `Button`.
   *
   * - When set to a value besides `"none"`, an icon must be specified.
   * - When `"icon-only"`, `aria-label` must be given a value.
   */
  iconLayout?: 'none' | 'left' | 'right' | 'icon-only';

  /**
   * Status (color) variant for `Button`.
   *
   * **Default is `"default"`**.
   */
  variant?: 'default' | 'neutral' | 'critical' | 'inverse';

  /**
   * Whether the width of the button is set to the full layout.
   */
  isFullWidth?: boolean;

  /**
   * Whether `Button` is set to disabled state (disables interaction and updates appearance).
   *
   * Note: this will set the internal field to `disabled` as well. Prefer this to just setting `disabled`.
   */
  isDisabled?: boolean;

  /**
   * Loading state passed down from higher level used to trigger loader and text change.
   */
  isLoading?: boolean;
} & ExtendedElement;

export interface ButtonCSSProperties extends React.CSSProperties {
  /**
   * Custom property to customize the background color of this component (e.g., background color)
   */
  '--button__bg'?: string;

  /**
   * Custom property to customize the border color of this component
   */
  '--button__border'?: string;

  /**
   * Custom property to customize the foreground color of this component (e.g., text, icon, etc.)
   */
  '--button__fg'?: string;
}

/**
 * ## Usage
 *
 * | Type/Use | Description | Example |
 * |----------|-------------|---------|
 * | Primary default | Main call-to-action with highest visual prominence. | Submit form. Complete purchase. Save changes. |
 * | Secondary default | Less prominent than primary, used for alternative actions. | Cancel. Edit. Learn more. Go back. |
 * | Tertiary default | Minimal styling (often text-only); used for low-emphasis actions. | View details. Skip. Optional settings. |
 * | Critical | Styled to indicate danger. | Delete. Remove. Reset. Sign out. |
 * | Inverse | Transparent background; used on dark surfaces or inside modals. | De-emphasized actions on colored backgrounds. |
 * | Icon | Icon-only or icon + tooltip; compact for toolbars or utility actions. | Favorite. Share. Settings. Search. Close. |
 * | Loading | Temporarily disabled with a spinner, which hides the label. | `aria-label="Saving…"`, `aria-label="Loading…"`. |
 *
 * ### Best Practices
 *
 * * Use one primary button per action to highlight the action the user is most likely to take.
 * * Use secondary buttons alongside a primary button; don't use a secondary button in isolation.
 * * Use tertiary buttons alongside primary or secondary actions. To use a tertiary button alone, set its `context` to `"standalone"`.
 *
 * ## Content & Accessibility
 *
 * ### Do's
 *
 * * Use a label that indicates what will happen after the button is clicked ("Save changes", not "OK").
 * * Start with a verb that encourages action ("Create project", not "New project").
 * * Use sentence case and try to stay to 3 or fewer words ("Invite collaborators", not "Invite Your Team Members").
 * * Use the *{verb} + {noun}* formula, except for common actions like "Done", "Close", "Cancel", "Add", or "Delete" ("Download report"; "Done" on its own is fine).
 * * Name the object on destructive buttons, even when the dialog already names it ("Delete project", not "Delete").
 * * While a button is loading, set `aria-label` to a present-progressive verb with an ellipsis (`aria-label="Saving…"`, not `"Please wait"`). The spinner hides the visible label, so changing `children` is neither seen nor announced.
 * * Give icon-only buttons an accessible name that says the action (`aria-label="Close dialog"`, not `aria-label="X"`).
 * * Use the standard label when the action is listed in the button table in Content Guidelines > Component Patterns ("Sign out", not "Log out").
 * * When a button is disabled, say why in visible helper text next to it, not in a tooltip ("Add a name to create the key.").
 *
 * ### Don'ts
 *
 * * Don't use end punctuation ("Save", not "Save.").
 * * Don't use "Yes" / "No" or "OK" / "Cancel" for a decision; label each button with its action ("Delete project" / "Keep project").
 */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      as: Component = 'button',
      children,
      className,
      context,
      icon,
      iconLayout = 'none',
      isDisabled,
      isFullWidth,
      isLoading,
      type = 'button',
      rank = 'primary',
      size = 'lg',
      variant = 'default',
      ...other
    },
    ref,
  ) => {
    const componentClassName = clsx(
      styles['button'],
      context && styles[`button--context-${context}`],
      iconLayout && styles[`button--layout-${iconLayout}`],
      isDisabled && styles['button--disabled'],
      isFullWidth && styles['button--full-width'],
      rank && styles[`button--${rank}`],
      size && styles[`button--${size}`],
      size && styles[`button--size-${size}`],
      variant && styles[`button--variant-${variant}`],
      className,
    );

    const buttonContentClassName = clsx(
      styles['button__text'],
      isLoading && styles['button--is-loading'],
    );

    assertEdsUsage(
      [
        typeof isDisabled === 'undefined' &&
          typeof other.disabled !== 'undefined',
      ],
      'Use "isDisabled" instead of "disabled" on Button instances',
      'error',
    );

    assertEdsUsage(
      [iconLayout === 'icon-only' && typeof children !== 'undefined'],
      'Specifying content for "children" when using icon-only layout is not required and can be removed.',
    );

    assertEdsUsage(
      [iconLayout !== 'none' && !hasSlotContent(icon)],
      `Button has iconLayout="${iconLayout}" and no "icon" to put in it. The layout reserves space for one, so the button renders a gap where the icon should be — or nothing at all when the layout is "icon-only", since that hides "children" too. Pass an "icon", or leave "iconLayout" unset.`,
    );

    return (
      <Component
        className={componentClassName}
        disabled={isDisabled}
        ref={ref}
        type={type}
        {...other}
      >
        <Text
          as="span"
          className={buttonContentClassName}
          preset={`label-${size}`}
        >
          {iconLayout === 'icon-only' && hasSlotContent(icon) && (
            <IconSlot
              content={icon}
              purpose="decorative"
              size={size === 'lg' ? '24px' : '16px'}
            />
          )}
          {iconLayout === 'left' && hasSlotContent(icon) && (
            <IconSlot
              content={icon}
              purpose="decorative"
              size={size === 'lg' ? '24px' : '16px'}
            />
          )}
          {iconLayout !== 'icon-only' && children}
          {iconLayout === 'right' && hasSlotContent(icon) && (
            <IconSlot
              content={icon}
              purpose="decorative"
              size={size === 'lg' ? '24px' : '16px'}
            />
          )}
        </Text>
        {isLoading && (
          <LoadingIndicator className={styles['button__loader']} size="xs" />
        )}
      </Component>
    );
  },
);

Button.displayName = 'Button';
