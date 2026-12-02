import clsx from 'clsx';
import React, { type ReactNode } from 'react';
import Button from '../Button';
import { useSemanticIcon } from '../Icon';
import Text from '../Text';

import styles from './AppNotification.module.css';

export type AppNotificationProps = {
  // Design API
  /**
   * The title/heading of the notification
   */
  title: string;
  /**
   * Secondary text used to describe the notification in more detail
   */
  subTitle: ReactNode;
  /**
   * Treatment for component (whether it is dark on light text, or light on dark text)
   */
  variant: 'default' | 'inverse';

  // Component API
  /**
   * Contents of the component below the title and sub-title (used mainly for `ButtonGroup` containing ranked, `size="sm"` `Buttons`)
   */
  children?: ReactNode;
  /**
   * CSS class names that can be appended to the component.
   */
  className?: string;
  /**
   * Callback when banner is dismissed. When passed in, renders banner with a close icon in the top right.
   */
  onDismiss?: () => void;
};

/**
 * ## Usage
 *
 * * Use app notifications sparingly for global messages that affect an entire system.
 * * Don't use them for engagement messaging, upselling a new feature, or feedback messaging. Use an inline notification or a toast notification instead.
 * * Don't use for quick confirmation messages. Use a toast component instead because they appear and disappear with little disruption.
 *
 * ### Best Practices
 *
 * * Do use for a global condition required for the website or app to function, for example, maintenance updates.
 * * Don't use for quick confirmation messages.
 *
 * ## Interaction
 *
 * App notifications follow users from screen to screen and remain until dismissed or until the state that caused the notification is resolved. Designers can specify whether the notification is dismissable or persistent. When dismissable, an "X" appears in the top right corner.
 *
 * ## Content & Accessibility
 *
 * App notification titles should be concise, ideally no more than two lines long.
 *
 * ### Do's
 *
 * * Focus on a single message or piece of information ("Scheduled maintenance on Oct 15").
 * * Ensure users can get the basic message and take action by scanning just the heading and CTA(s) ("Sharing opens in Fall 2026" + "See which plans include it").
 * * Keep the title short and descriptive, communicating the main message in sentence case ("New report types available").
 * * Keep the body to 1–2 sentences, using sentence case ("Reports will be unavailable from 9–10 PM PT.").
 * * Use a real date when one is known ("Oct 15, 2026", not "soon").
 * * Include at most one action, and link the words that say what people will get ("See which plans include it", not "Click here").
 * * Show one banner at a time; if two compete, show the more severe one or combine them (a maintenance notice waits while an outage banner is up).
 *
 * ### Don'ts
 *
 * * Don't rely on color to convey meaning (a red banner also says "Service outage" in words).
 * * Don't punctuate the end of the title ("Maintenance on Oct 15", not "Maintenance on Oct 15.").
 * * Don't repeat or paraphrase information in the heading ("Maintenance tonight" over "There will be maintenance tonight.").
 * * Don't truncate content; if more information is needed, link to it or consider a different component ("See the full schedule" link).
 * * Don't use more than 3 sentences, title and body together (move the detail to a help page).
 */
export const AppNotification = ({
  className,
  children,
  onDismiss,
  subTitle,
  title,
  variant = 'default',
  ...other
}: AppNotificationProps) => {
  const componentClassName = clsx(
    styles['app-notification'],
    variant && styles[`app-notification--variant-${variant}`],
    className,
  );

  // The dismiss button is semantic: it is the same close affordance as every other one in
  // the app, so it comes from `IconProvider`.
  const closeIcon = useSemanticIcon('close');

  return (
    <div className={componentClassName} role="status" {...other}>
      <div className={styles['app-notification__content']}>
        <section>
          <Text
            as="div"
            className={styles['app-notification__title']}
            preset="title-md"
          >
            {title}
          </Text>
          <Text as="span" preset="body-sm">
            {subTitle}
          </Text>
          {children && (
            <div className={styles['app-notification__actions']}>
              {children}
            </div>
          )}
        </section>
        {onDismiss && (
          <Button
            aria-label="close"
            className={styles['app-notification__close-btn']}
            context="default"
            icon={closeIcon}
            iconLayout="icon-only"
            onClick={onDismiss}
            rank="tertiary"
            variant={variant === 'inverse' ? 'neutral' : 'inverse'}
          ></Button>
        )}
      </div>
    </div>
  );
};

AppNotification.displayName = 'AppNotification';
