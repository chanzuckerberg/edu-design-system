import clsx from 'clsx';
import React, { type ReactNode } from 'react';

import { assertEdsUsage } from '../../util/logging';
import type { NavItem, NavLink } from '../../util/utility-types';
import type { Emphasis } from '../../util/variant-types';

import Link from '../Link';
import Text from '../Text';

import styles from './AppFooter.module.css';

export type AppFooterProps = Omit<
  React.HTMLAttributes<HTMLElement>,
  'style' | 'title'
> & {
  // Component API
  /**
   * CSS class names that can be appended to the component.
   */
  className?: string;
  /**
   * Web location for the home page. Use this to direct where the main page of the application lives.
   */
  href?: string;
  /**
   * Sets of navigation targets in the footer. Consider using four at maximum.
   */
  navItems: NavLink[];
  /**
   * Handle the click event for a given clickable link nav item in the footer. Includes the data from the associated/clicked `NavItem` for reference
   * (e.g., attaching events, tracking, etc.)
   */
  onLinkClick?: AppFooterEventHandler;
  /**
   * CSS properties defined for the HTML element. Includes the component's CSS Custom Properties:
   *
   * - `--app-footer__bg`
   * - `--app-footer__fg`
   */
  style?: AppFooterCSSProperties;
  // Design API
  /**
   * Text slot for specifying the copyright information (e.g., "Copyright © ${YEAR}")
   */
  copyright?: string;
  /**
   * Determine the amount of emphasis applied to the component, e.g., low or high.
   *
   * **Default is `"high"`**.
   */
  emphasis?: Emphasis;
  /**
   * Element used for the application's logo (can be text or an image)
   */
  title: ReactNode;
};

export interface AppFooterCSSProperties extends React.CSSProperties {
  /**
   * Custom property to customize the background color of this component (e.g., background color)
   */
  '--app-footer__bg'?: string;

  /**
   * Custom property to customize the foreground color of this component (e.g., text, icon, etc.)
   */
  '--app-footer__fg'?: string;
}

export type AppFooterEventHandler = (
  event: React.SyntheticEvent,
  navItem: NavItem, // Using abstract type to handle future cases
) => void;

/**
 * ## Usage
 *
 * A footer is a navigation component. It can hold links, buttons, company info, copyrights, forms, and many other elements.
 *
 * ### Best Practices
 *
 * * Provide 3-5 important links, along with copyright information, for the footer content.
 * * Logos should be no wider than ~300px, and no taller than ~150px.
 *
 * ## Interaction
 *
 * The links and content can guide users to other pages within the application, or to the marketing pages for the organization.
 *
 * ## Content & Accessibility
 *
 * ### Do's
 *
 * * Include links with brief text ("Privacy policy").
 * * Include at most one logo, pointing to either the home page for the organization, or the application (one logo linking to the home page).
 * * Use sentence case for link text ("Terms of use", not "Terms Of Use").
 * * Name the destination in each link ("Contact support", not "Help").
 * * Set `isExternal` on links that leave the site. The footer opens them in a new tab, adds the `open-in-new` icon after the link text, and names the link for screen readers with the notice ("Privacy policy, opens in a new tab").
 *
 * ### Don'ts
 *
 * * Don't use overly verbose text for any link; keep them to 1–3 words each ("Accessibility", not "Our commitment to accessibility").
 * * Don't use the AppFooter when working on a Single-page Application (SPA).
 * * Don't use a logo for any logged-in experience. Logos in `AppFooter` are just for landing/marketing pages (no logo in the footer of a signed-in dashboard).
 * * Don't use end punctuation on links ("Contact us", not "Contact us.").
 *
 * ## Resources
 *
 * * https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/footer
 * * https://www.nngroup.com/articles/footers/
 */
export const AppFooter = ({
  className,
  copyright,
  emphasis = 'high',
  href,
  navItems,
  onLinkClick,
  title,
  ...other
}: AppFooterProps) => {
  const componentClassName = clsx(
    styles['app-footer'],
    emphasis && styles[`app-footer--emphasis-${emphasis}`],
    className,
  );

  // if title is not a string, and href does not exist, render directly
  // if title is not a string, and href exists, wrap with unstyled anchor
  // if title is a string, and href does not exist, render directly
  // if title is a string and href exists, use a link component

  return (
    <footer className={componentClassName} {...other}>
      <div className={styles['app-footer__wrapper']}>
        {(title || copyright) && (
          <div className={styles['app-footer__colophon']}>
            {href ? (
              typeof title === 'string' ? (
                <Link
                  context="standalone"
                  emphasis="low"
                  href={href}
                  onClick={(ev) => {
                    onLinkClick &&
                      onLinkClick(ev, {
                        name: 'EDS-footer-logo',
                        type: 'link',
                        href: href,
                      } as NavLink);
                  }}
                  size="xs"
                  variant={emphasis === 'low' ? undefined : 'inverse'}
                >
                  {title}
                </Link>
              ) : (
                <a
                  aria-label="homepage"
                  className={styles['app-footer__home-link']}
                  href={href}
                  onClick={(ev) => {
                    onLinkClick &&
                      onLinkClick(ev, {
                        name: 'EDS-footer-logo',
                        type: 'link',
                        href: href,
                      } as NavLink);
                  }}
                >
                  <div className={styles['app-footer__title']}>{title}</div>
                </a>
              )
            ) : (
              <div className={styles['app-footer__title']}>{title}</div>
            )}
            {copyright && (
              <Text
                as="div"
                className={styles['app-footer__copyright']}
                preset="body-xs"
              >
                {copyright}
              </Text>
            )}
          </div>
        )}
        <menu className={styles['app-footer__nav-items']}>
          {navItems?.map((navItem) => {
            switch (navItem.type) {
              case 'link':
                return (
                  <li
                    className={styles['app-footer__nav-item']}
                    key={navItem.name}
                  >
                    <Link
                      // The `open-in-new` icon is decorative, so screen readers get the
                      // new-tab notice from the name. It starts with the visible text so it
                      // extends the label rather than replacing it.
                      aria-label={
                        navItem.isExternal
                          ? `${navItem.name}, opens in a new tab`
                          : undefined
                      }
                      context="standalone"
                      emphasis="low"
                      href={navItem.href}
                      icon={navItem.isExternal ? 'open-in-new' : undefined}
                      onClick={(ev) => {
                        onLinkClick && onLinkClick(ev, navItem);
                      }}
                      rel={
                        navItem.isExternal ? 'noopener noreferrer' : undefined
                      }
                      size="xs"
                      target={navItem.isExternal ? '_blank' : undefined}
                      variant={emphasis === 'low' ? undefined : 'inverse'}
                    >
                      {navItem.name}
                    </Link>
                  </li>
                );
              default:
                // We only allow links in the footer for now, so don't handle other
                // data types
                assertEdsUsage(
                  [true],
                  `Problem with navItem data in footer: ${JSON.stringify(navItem)}`,
                  'error',
                );
                return (
                  <li
                    className={styles['app-footer__nav-item']}
                    key={`error-unknown-nav-item-type-${navItem.name}`}
                  >
                    <Text as="span" preset="body-xs">
                      N/A
                    </Text>
                  </li>
                );
            }
          })}
        </menu>
      </div>
    </footer>
  );
};

AppFooter.displayName = 'AppFooter';
