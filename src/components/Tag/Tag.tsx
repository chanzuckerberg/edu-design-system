import clsx from 'clsx';
import React from 'react';
import { assertEdsUsage } from '../../util/logging';
import type { IconOrContent } from '../../util/utility-types';
import type { Emphasis, Status } from '../../util/variant-types';

import { hasSlotContent, IconSlot } from '../Icon';
import { InternalText } from '../Text/Text';

import styles from './Tag.module.css';

type Props = {
  // Component API
  /**
   * CSS class names that can be appended to the component for styling.
   */
  className?: string;
  /**
   * CSS properties defined for the HTML element. Includes the component's CSS Custom Properties:
   *
   * - `--tag__bg`
   * - `--tag__border`
   * - `--tag__fg`
   */
  style?: TagCSSProperties;
  // Design API
  /**
   * Controls how much the tag stands out. **NOTE**: emphasis can only be set to "low" when status is "informational".
   *
   * **Default is `"high"`**.
   */
  emphasis?: Emphasis;
  /**
   * Leading slot for the tag. Takes an EDS icon name, or any content to render in its
   * place at 16px.
   */
  icon?: IconOrContent;
  /**
   * The text contents of the tag, nested inside the component.
   */
  label?: string;
  /**
   * Status for the component state
   */
  status?: Status;
};

export interface TagCSSProperties extends React.CSSProperties {
  /**
   * Custom property to customize the background color of this component (e.g., background color)
   */
  '--tag__bg'?: string;

  /**
   * Custom property to customize the border color of this component
   */
  '--tag__border'?: string;

  /**
   * Custom property to customize the foreground color of this component (e.g., text, icon, etc.)
   */
  '--tag__fg'?: string;
}

/**
 * ## Usage
 *
 * | Type/Use | Description | Example |
 * |----------|-------------|---------|
 * | State indicators | Shows the current status of an item or process. | A green "Active" tag for a user profile. |
 * | Availability | Indicates if something is available or not. | "Available" or "Unavailable" tag for a product. |
 * | Progress / Workflow | Marks the stage in a workflow or pipeline. | "In Review," "Draft," or "Completed" tags for a document. |
 * | Urgency / Priority | Highlights critical items needing attention. | "High Priority" or "Urgent" tag in a task list. |
 * | Validation status | Shows whether an item passed or failed validation. | "Valid" or "Error" status tags for form inputs. |
 * | New or updated content | Marks new or recently changed items. | A "New" or "Updated" tag for an article or notification. |
 *
 * ### Best Practices
 *
 * * Use short labels, keeping them to 1-2 words since tags represent discrete pieces of information.
 * * When using multiple tags together, separate them with 16px of space.
 * * Use tag status variants that are appropriate for the tag's content.
 * * Don't use tags solely for their colors or in a semantically incorrect way. If you need color-coded tags that are not tied to a particular status, reach out to EDS.
 *
 * ## Content & Accessibility
 *
 * ### Do's
 *
 * * Keep labels to 1–2 words ("In review", not "Currently being reviewed").
 * * Remember that tags represent discrete pieces of information ("Beta", "Early access").
 * * Use sentence case ("In review", not "In Review").
 * * Write related statuses as a set, in the same grammatical shape ("Submitted" / "In review" / "Approved", not "Submitted" / "Reviewing" / "Approved").
 * * Reuse an existing status when one fits ("Verified", not a new "Validated").
 *
 * ### Don'ts
 *
 * * Don't overload users with excessive content, which increases cognitive load (one status tag per row, not four).
 * * Don't rely on just color to communicate status; add text or icons (a green tag also says "Approved").
 * * Don't use end punctuation ("Approved", not "Approved.").
 */
export const Tag = ({
  className,
  emphasis = 'high',
  icon,
  label,
  status = 'informational',
  style,
}: Props) => {
  const componentClassName = clsx(
    styles['tag'],
    emphasis && styles[`tag--emphasis-${emphasis}`],
    status && styles[`tag--status-${status}`],
    className,
  );

  assertEdsUsage(
    [status !== 'informational' && emphasis === 'low'],
    'Emphasis can only be set to low when status is "informational"',
  );

  return (
    <InternalText
      as="span"
      className={componentClassName}
      preset="tag"
      style={style}
    >
      {hasSlotContent(icon) && (
        <IconSlot content={icon} purpose="decorative" size="16px" />
      )}
      {label && <span className={styles['tag__body']}>{label}</span>}
    </InternalText>
  );
};

Tag.displayName = 'Tag';
