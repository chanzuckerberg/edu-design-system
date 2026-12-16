import clsx from 'clsx';
import React, { type MouseEventHandler } from 'react';
import type { IconOrContent } from '../../util/utility-types';
import type { Size } from '../../util/variant-types';
import { hasSlotContent, IconSlot, useSemanticIcon } from '../Icon';
import Text from '../Text';

import styles from './InputChip.module.css';

export type InputChipProps = {
  // Component API
  /**
   * CSS class names that can be appended to the component.
   */
  className?: string;
  // Design API
  /**
   * Whether the chip is in a non-interactive, disabled state
   */
  isDisabled?: boolean;
  /**
   * Text used in the chip to give it a description
   */
  label: string;
  /**
   * Leading slot for the chip. Takes an EDS icon name, or any content to render in its
   * place at the chip's own type size.
   */
  leadingComponent?: IconOrContent;
  /**
   * click handler for the action button on the chip (ex: to dismiss or remove the chip from the screen)
   */
  onClick?: MouseEventHandler;
  /**
   * The display size of the chip
   */
  size?: Extract<Size, 'sm' | 'md'>;
};

/**
 * ## Usage
 *
 * | Type/Use | Description | Example |
 * |----------|-------------|---------|
 * | Input | A chip that represents user-generated input and can be edited or removed. | Displaying selected tags, keywords, or values in a form or input field, or combining multiple pieces of data such as a name and avatar. |
 *
 * ### Best Practices
 *
 * * **Displaying multi-selection from a large list**: show selections already made without reopening a long select dropdown. Input chips are most helpful when the list of options exceeds 15 items.
 * * **Representing search filters or criteria**: show active filters or search parameters to make complex filtering feel organized and easily editable.
 * * **Handling user-generated or free-form data**: transform user-entered text (e.g., email addresses) into a discrete component that confirms the UI recognizes the input.
 *
 * ## Interaction
 *
 * Unless used as a toggle, chips should always be presented as a group. Depending on the use, groups can either wrap to multiple lines or scroll horizontally.
 *
 * ## Content & Accessibility
 *
 * ### Do's
 *
 * * Keep labels to 1–2 words ("Grade 3", not "Grade 3 students").
 * * Represent one piece of information per chip (a discrete thing, grouping, or category) ("Math" and "Grade 3" as two chips, not "Math, Grade 3").
 * * Use sentence case ("Early access", not "Early Access").
 * * Show just the value when the field is already visible ("Verified", not "Status: Verified").
 * * Keep `label` to the value alone. The remove button is named from it automatically (`label="Verified"` gives the button the name "remove Verified").
 *
 * ### Don'ts
 *
 * * Don't use end punctuation ("Verified", not "Verified.").
 * * Don't truncate chip text; shorten the value ("Grade 3 math", not "Grade 3 mathem…").
 */
export const InputChip = ({
  className,
  isDisabled,
  label,
  leadingComponent,
  onClick,
  size = 'md',
  ...other
}: InputChipProps) => {
  const componentClassName = clsx(
    styles['input-chip'],
    isDisabled && styles[`input-chip--disabled`],
    className,
  );

  // The chip's action button is semantic: it is the same close affordance as every other
  // one in the app, so it is set once through `IconProvider` rather than per chip. The
  // leading slot above is the consumer's to fill, and is left alone.
  const closeIcon = useSemanticIcon('close');

  return (
    <div className={componentClassName} {...other}>
      <div className={styles['input-chip__label']}>
        {hasSlotContent(leadingComponent) && (
          <IconSlot content={leadingComponent} purpose="decorative" />
        )}
        <Text as="span" preset="body-xs">
          {label}
        </Text>
      </div>
      <button
        // The name belongs on the button rather than on the icon inside it. An
        // `IconProvider` can set `close` to a node, and `IconSlot` leaves custom content's
        // accessible treatment to whoever passed it, so a name carried by the icon would
        // disappear the moment an app overrode the role and leave this button unnamed.
        aria-label={`remove ${label}`}
        className={styles['input-chip__action-button']}
        disabled={isDisabled}
        onClick={onClick}
      >
        {hasSlotContent(closeIcon) && (
          <IconSlot content={closeIcon} purpose="decorative" />
        )}
      </button>
    </div>
  );
};

InputChip.displayName = 'InputChip';
