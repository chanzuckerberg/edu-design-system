import clsx from 'clsx';
import type { ReactNode } from 'react';
import React from 'react';

import styles from './ButtonGroup.module.css';

type ButtonGroupProps = {
  // Component API
  /**
   * The buttons. Should not be wrapped in another element – we just want the buttons.
   */
  children: ReactNode;
  /**
   * Additional classnames passed in for styling.
   *
   * This will be applied to the container we're placing around the buttons.
   */
  className?: string;
  // Design API
  /**
   * Whether the buttons should be laid out horizontally or stacked vertically (along with relative button position).
   *
   * (**Note**: `horizontal-align-left` should ONLY be used in combination with `AppNotification`)
   */
  buttonLayout?:
    | 'horizontal'
    | 'vertical'
    | 'horizontal-progressive'
    | 'horizontal-align-left';
};

/**
 * A container for buttons grouped together horizontally or vertically.
 *
 * ## Content & Accessibility
 *
 * ### Do's
 *
 * * Write each button label so it makes sense on its own, without reading the others ("Save draft" / "Publish", not "Save" / "Save").
 * * Name the alternative in the secondary button, not a generic dismissal ("Save changes" / "Discard changes", not "Save changes" / "Cancel").
 * * Use parallel labels across the group: same pattern, similar length ("Approve" / "Deny" / "Clarify").
 * * Follow the `Button` content guidelines for each label ("Create API key", not "Create Key.").
 *
 * ### Don'ts
 *
 * * Don't pair "Yes" / "No" or "OK" / "Cancel" unless the choice is trivial and the question is short ("Leave page?" with "Leave" / "Stay" is clearer than "OK" / "Cancel").
 * * Don't put two buttons with the same label in one group ("Save" twice in one footer).
 * * Don't group more than 3 buttons; put the rest in a `Menu` ("Edit", "Share", and a "More actions" menu).
 */
export function ButtonGroup({
  children,
  className,
  buttonLayout = 'horizontal',
}: ButtonGroupProps) {
  const componentClassName = clsx(
    styles['button-group'],
    buttonLayout && styles[`button-group--${buttonLayout}`],
    className,
  );

  return <div className={componentClassName}>{children}</div>;
}

ButtonGroup.displayName = 'ButtonGroup';
