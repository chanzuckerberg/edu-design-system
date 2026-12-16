import clsx from 'clsx';
import React, { type ReactNode } from 'react';

import type { Status } from '../../util/variant-types';

import { hasSlotContent, IconSlot, useSemanticIcon } from '../Icon';
import Text from '../Text';

import styles from './InlineNotification.module.css';

type InlineNotificationProps = {
  // Component API
  /**
   * CSS class names that can be appended to the component for styling.
   */
  className?: string;
  /**
   * CSS properties defined for the HTML element. Includes the component's CSS Custom Properties:
   *
   * - `--inline-notification__bg`
   * - `--inline-notification__fg`
   */
  style?: InlineNotificationCSSProperties;
  // Design API
  /**
   * Keyword to characterize the state of the notification
   *
   * **Default is `"informational"`**.
   */
  status?: Status;
  /**
   * Secondary text used to describe the content in more detail
   */
  subTitle?: ReactNode;
  /**
   * The title/heading of the component
   */
  title: string;
};

export interface InlineNotificationCSSProperties extends React.CSSProperties {
  /**
   * Custom property to customize the background color of this component (e.g., background color)
   */
  '--inline-notification__bg'?: string;

  /**
   * Custom property to customize the foreground color of this component (e.g., text, icon, etc.)
   */
  '--inline-notification__fg'?: string;
}

/**
 * ## Usage
 *
 * * To provide feedback to users about their actions, such as summarizing form-level errors after server-side validation.
 * * To give significant status updates about a task.
 *
 * | Type/Use | Description | Example |
 * |----------|-------------|---------|
 * | Error | Indicates an error next to a specific form field or UI element. | Invalid form input. Required field left empty. |
 * | Warning | Non-blocking alert about a potential issue. | Weak password. Deprecated selection. |
 * | Success | Confirms a successful user action related to a specific element. | Successfully saved value. |
 * | Hint | Provides guidance or clarification without requiring an action. | Input format guidance. Optional field context. |
 * | Info | Offers neutral, supportive information near the related element. | Explain why a field is disabled. |
 * | Validation feedback | Real-time response to user input as they type or select. | Password strength meters. |
 *
 * ## Interaction
 *
 * Inline notifications appear directly above the content they relate to and disappear once the
 * state that caused the alert has been resolved.
 *
 * ## Content & Accessibility
 *
 * ### Do's
 *
 * * Keep titles short and descriptive, ideally one line, and communicate the main message in sentence case ("Query failed").
 * * In the body, explain how to resolve the issue in 1–2 sentences (no more than 2 lines) and include links to more info when necessary ("Check the project ID and try again.").
 * * Place the notification close to the relevant screen elements so it is understood in context (above the form it's about, not at the top of the page).
 * * Say what's happening first, then what people can do about it ("We couldn't save your project. Try again.").
 * * Keep title and body together to about 25 words.
 *
 * ### Don'ts
 *
 * * Don't punctuate the end of the title ("Query failed", not "Query failed.").
 * * Don't repeat or summarize the title in the body ("Upload failed" over "The upload failed.").
 * * Don't use without an icon indicating the notification type and severity (a critical alert shows the error icon).
 * * Don't use an inline notification for an error on one field; put it on the field ("Email address is required." under the field).
 * * Don't use one to confirm an action that just finished; use `ToastNotification` ("Saved" is a toast).
 * * Don't make a critical notification dismissible (a failed save stays until it's fixed).
 */
export const InlineNotification = ({
  className,
  status = 'informational',
  subTitle,
  title,
  ...other
}: InlineNotificationProps) => {
  const componentClassName = clsx(
    styles['inline-notification'],
    status && styles[`inline-notification--status-${status}`],
    className,
  );

  // The status icon is semantic: it is the notification's whole signal of severity, so
  // the app sets it once through `IconProvider` rather than per notification.
  const statusIcon = useSemanticIcon(status);

  return (
    <div className={componentClassName} {...other}>
      {hasSlotContent(statusIcon) && (
        <IconSlot
          className={styles['inline-notification__icon']}
          content={statusIcon}
          purpose="decorative"
          size="16px"
        />
      )}
      <div className={styles['inline-notification__body']}>
        <Text as="div" preset="title-sm">
          {title}
        </Text>
        {subTitle && (
          <Text as="div" preset="body-xs">
            {subTitle}
          </Text>
        )}
      </div>
    </div>
  );
};

InlineNotification.displayName = 'InlineNotification';
