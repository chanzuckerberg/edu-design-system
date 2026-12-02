import clsx from 'clsx';

import React from 'react';
import { type IconOrContent, type UserData } from '../../util/utility-types';
import type { Preset, Size } from '../../util/variant-types';
import { hasSlotContent, IconSlot } from '../Icon';
import Text from '../Text';
import styles from './Avatar.module.css';

type AvatarProps = {
  // Component API
  /**
   * Label for the given avatar. Defaults to a string using user data.
   */
  ariaLabel?: string;
  /**
   * CSS class names that can be appended to the component.
   */
  className?: string;
  /**
   * The URL to an image resource (loaded lazily)
   */
  src?: string;
  /**
   * CSS properties defined for the HTML element. Includes the component's CSS Custom Properties:
   *
   * - `--avatar__bg`
   * - `--avatar__border`
   * - `--avatar__fg`
   */
  style?: AvatarCSSProperties;
  /**
   * The user associated with this avatar
   *
   * `UserData` takes the format (`[]` key-values are optional):
   *
   * ```
   * - fullName (string)
   * - [id] (string | number)
   * - [displayName] (string)
   * - [key:string] (string | number | boolean)
   * ```
   */
  user?: UserData;
  // Design API
  /**
   * Set the behavior of the avatar, based on the specified user data.
   *
   * - `default` selects a color from a set, using the user data as a "key"
   * - `fixed` selects a static color that does not change based on the user data
   *
   * **Default is `"default"`**.
   */
  color?: 'default' | 'fixed';
  /**
   * Content for the `"icon"` variant of the avatar. Takes an EDS icon name, or any content
   * to render in its place, sized to match `size`. Default is "person"
   */
  icon?: IconOrContent;
  /**
   * Marking whether the Avatar is intended to be interactive (have focus/hover states)
   */
  isInteractive?: boolean;
  /**
   * The size of the avatar
   */
  size?: Extract<Size, 'sm' | 'md' | 'lg' | 'xl'>;
  /**
   * Variants of how the avatar will be portrayed
   */
  variant?: 'icon' | 'text' | 'image';
};

export interface AvatarCSSProperties extends React.CSSProperties {
  /**
   * Custom property to customize the background color of this component (e.g., background color)
   */
  '--avatar__bg'?: string;

  /**
   * Custom property to customize the border color of this component
   */
  '--avatar__border'?: string;

  /**
   * Custom property to customize the foreground color of this component (e.g., text, icon, etc.)
   */
  '--avatar__fg'?: string;
}

const NUM_COLORS = 6; // this count should match the zero-indexed color schemes in the CSS Module

let graphemeSegmenter: Intl.Segmenter | undefined;

/**
 * Use Intl.Segmenter to take a name part, and select the first grapheme (emoji, surrogate pair, ASCII character)
 */
function produceAbbreviation(fromName: string): string {
  graphemeSegmenter ??= new Intl.Segmenter(undefined, {
    granularity: 'grapheme',
  });
  const [first] = graphemeSegmenter.segment(fromName);
  return first?.segment ?? '?';
}

/**
 * Use the user's name to determine a pseudo-random color scheme/style in their avatar.
 *
 * @param fromName string representing a user's name, or some other string
 * @returns offset used to determine a "random" color for the user's avatar
 */
function calculateColorOffset(fromName: string): number {
  return (
    fromName
      .split('') // chop into individal characters
      .filter((c) => c !== '') // strip out any spaces
      .map((character) => character.codePointAt(0)) // convert to numbered code-points (accounting for UTF-16)
      .filter((cp) => cp !== undefined) // remove any undefined codepoints
      .reduce((charNumber, accumulator) => charNumber + accumulator, 0) %
    NUM_COLORS // accumulate the values, starting with zero
  );
}

export function getInitials(fromName: string): string {
  /**
   * Scenarios:
   * - User's name is spelled as first and last name: John Smith => JS
   * - User's name has a middle name or initial: John C. Smith => JS
   * - User's Name has dashes in it: Kelly Davis-Johnson => KD
   */
  const initials = fromName
    .split(' ')
    .filter((part) => part !== '')
    .map(produceAbbreviation)
    .reduce(
      (prev, curr, idx, arr) =>
        idx === 0 || idx === arr.length - 1 ? prev + curr : prev,
      '',
    )
    .toUpperCase();
  return initials;
}

/**
 * ## Usage
 *
 * Avatars represent a single user in the system. The representation can be generated (using a color derived from the
 * user data), or include an image for each user. `Avatar` supports text, images, and multi-byte characters (e.g., emoji),
 * and can reference flexible metadata for the associated user.
 *
 * | Type/Use | Description | Example |
 * |----------|-------------|---------|
 * | Text | Initials generated from `user.fullName`, or a `displayName` you supply directly. | Comment authors. Member lists. Emoji stand-ins. |
 * | Image | A profile photo loaded from `src`, falling back to text when no source is set. | Account menus. Profile pages. |
 * | Icon | A named EDS icon instead of user-specific content. | Unidentified users. "Add a person" affordances. |
 *
 * ### Best Practices
 *
 * * Use avatars in places where we want to show a user as identified and logged in.
 * * Avatars can be used in place of regular `Button`s for triggers in certain components (e.g., `Menu`, `Tooltip`).
 *
 * ## Interaction
 *
 * Avatars support focus rings and can exist in the tab order when used as a trigger. Set `isInteractive` to get focus
 * and hover states.
 *
 * `Avatar` instances in a collection can overlap by 50% for efficient use of space. A hover state on the container
 * holding multiple instances can then remove the overlap and show every `Avatar` in full.
 *
 * ## Content & Accessibility
 *
 * ### Do's
 *
 * * Use `Avatar` to represent users in `AppHeader` when logged in (the signed-in person's avatar opens the account menu).
 * * Use the large size `Avatar` when the component is shown in the main page area. For menus and navigation, use a smaller `Avatar` (`size="lg"` on a profile page, `size="sm"` in the header).
 * * Set the accessible label to the person's full name (`aria-label="Alex Kim"`, not `"avatar"` or `"profile picture"`).
 * * When the avatar opens a menu, say so in the label (`aria-label="Account menu for Alex Kim"`).
 *
 * ### Don'ts
 *
 * * Avoid relying on the icon or text as the only indication of which user is being represented. Use adjacent text, or `aria-*` tags for screen-reader support (initials "AK" alone, with no name nearby or in the label).
 * * Avoid using very large image files for user profiles in `Avatar`. Save a specific, low-resolution file for user avatar images (a 96px image, not a 4MB photo).
 * * Don't repeat the name as the label when it already sits right next to the avatar; mark the avatar decorative so the name isn't read twice ("Alex Kim" printed beside an avatar labelled "Alex Kim").
 *
 * ## Resources
 *
 * * https://github.com/flmnt/graphemer
 */
export const Avatar = React.forwardRef<HTMLDivElement, AvatarProps>(
  (
    {
      ariaLabel,
      className,
      color = 'default',
      icon = 'person',
      isInteractive,
      size = 'md',
      user,
      variant = 'text',
      src,
      ...other
    }: AvatarProps,
    ref,
  ) => {
    const componentClassName = clsx(
      styles['avatar'],
      isInteractive && styles['avatar--is-interactive'],
      size && styles[`avatar--${size}`],
      variant && styles[`avatar--${variant}`],
      color === 'default' &&
        styles[
          `avatar--color-scheme-${calculateColorOffset(user?.fullName || 'unknown')}`
        ],
      className,
    );

    const descriptiveLabel =
      ariaLabel ??
      `Avatar for ${user ? '' : 'unknown '}user ${user?.fullName || ''}`;

    // use the display name if prop is provided. Otherwise, try to calculate initials
    let avatarDisplayName = user ? getInitials(user.fullName) : '??';

    if (user?.displayName) {
      avatarDisplayName = user.displayName;
    }

    // trim text to one character when size=sm
    if (size === 'sm') {
      avatarDisplayName = produceAbbreviation(avatarDisplayName);
    }

    const presetMap: Record<NonNullable<AvatarProps['size']>, Preset> = {
      sm: 'label-sm',
      md: 'label-sm',
      lg: 'label-lg',
      xl: 'label-xl',
    };

    const iconSizeMap: Record<NonNullable<AvatarProps['size']>, number> = {
      sm: 16,
      md: 24,
      lg: 32,
      xl: 40,
    };

    return (
      <div
        aria-label={descriptiveLabel}
        className={componentClassName}
        role="img"
        {...other}
      >
        {variant === 'text' && (
          <Text as="span" preset={presetMap[size]}>
            {avatarDisplayName}
          </Text>
        )}
        {variant === 'icon' && hasSlotContent(icon) && (
          <IconSlot
            content={icon}
            purpose="decorative"
            size={`${iconSizeMap[size]}px`}
          />
        )}
        {variant === 'image' && src && (
          <img alt="user" className={styles['avatar__image']} src={src} />
        )}
        {variant === 'image' && !src && (
          <Text as="span" preset={presetMap[size]}>
            {avatarDisplayName}
          </Text>
        )}
      </div>
    );
  },
);

Avatar.displayName = 'Avatar';
