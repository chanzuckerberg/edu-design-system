import {
  Disclosure,
  DisclosureButton,
  DisclosurePanel,
} from '@headlessui/react';
import clsx from 'clsx';
import React, { createContext, useContext } from 'react';
import type { ReactNode } from 'react';
import { ENTER_KEYCODE, SPACEBAR_KEYCODE } from '../../util/keycodes';
import {
  assertEdsUsage,
  assertNoRemovedIconProp,
  type WithRemovedIconProps,
} from '../../util/logging';
import type { IconOrContent } from '../../util/utility-types';

import Heading, { type HeadingElement } from '../Heading';
import { hasSlotContent, IconSlot, useSemanticIcon } from '../Icon';
import Text from '../Text';

import styles from './Accordion.module.css';

type AccordionProps = {
  // Component API
  /**
   * Child node(s) that can be nested inside component.
   */
  children: ReactNode;
  /**
   * Additional classnames passed in for styling.
   */
  className?: string;
  // Design API
  /**
   * Used to specify which heading element should be rendered for each `Accordion.Title` child.
   *
   * **Default is `"h2"`**.
   */
  headingAs: HeadingElement;
};

type AccordionButtonProps = {
  // Component API
  /**
   * Child node(s) that can be nested inside component.
   */
  children?: ReactNode;
  /**
   * Additional classnames passed in for styling
   */
  className?: string;
  /**
   * Callback for when accordion is closed.
   */
  onClose?: () => void;
  /**
   * Callback for when according is opened.
   */
  onOpen?: () => void;
  // Design API
  /**
   * Used to specify which heading element should be rendered for the title.
   * If provided, overrides parent <Accordion> headingAs prop.
   */
  headingAs?: HeadingElement;
  /**
   * Content that precedes the text in an accordion header. Pass an EDS icon name to render
   * a decorative icon, or a node to render it as-is.
   */
  leadingContent?: IconOrContent;
  /**
   * Secondary text used to describe the content in more detail
   */
  subTitle?: ReactNode;
  /**
   * The title/heading of the component
   */
  title?: string;
  /**
   * Slot which follows the text in an accordion header
   */
  trailingContent?: ReactNode;
};

type AccordionPanelProps = {
  /**
   * Child node(s) that can be nested inside component.
   */
  children: ReactNode;
  /**
   * Additional class names passed in for styling
   */
  className?: string;
};

type AccordionRowProps = {
  /**
   * Child node(s) that can be nested inside component.
   */
  children: ReactNode | (({ open }: { open: boolean }) => ReactNode);
  /**
   * Additional class names passed in for styling.
   */
  className?: string;
  /**
   * Whether panel is expanded by default.
   */
  defaultOpen?: boolean;
  /**
   * Whether the row can show expandable content
   */
  isExpandable?: boolean;
  /**
   * Whether the row has content on the row's trigger that leads in front of the title
   */
  hasLeadingContent?: boolean;
  /**
   * Whether the row has a content on the row's trigger that trails the title
   */
  hasTrailingContent?: boolean;
};

const AccordionContext = createContext<{
  headingAs: HeadingElement;
}>({
  headingAs: 'h2',
});

const AccordionRowContext = createContext<
  Pick<
    AccordionRowProps,
    'isExpandable' | 'hasLeadingContent' | 'hasTrailingContent'
  >
>({
  isExpandable: true,
  hasLeadingContent: false,
  hasTrailingContent: false,
});

/**
 * ## Usage
 *
 * * **Reducing visual clutter**: Especially when dealing with long pages or dense content.
 * * **FAQs**: Users can click to reveal answers one at a time.
 * * **Grouped settings**: Like categories of options or configuration panels.
 *
 * | Type/Use | Description | Example |
 * |----------|-------------|---------|
 * |Standard|Expands/collapses content vertically when clicked.|FAQs. Lists with optional detail. Simple disclosure sections.|
 * |Multi-expand|Allows multiple sections to be expanded at once.|Filter panels. Settings grouped by category. Multi-topic summaries.|
 * |Single-Expand|Only one section can be open at a time (others collapse automatically).|Navigation menus. Step-by-step instructions. Content prioritization.|
 * |Nested|Accordion items contain sub-accordions inside.|Complex data views. Multi-level navigation or documentation.|
 * |Summary|Shows a brief summary even when collapsed.|Preview content like stats or status. Highlight key info without expanding.|
 * |Disabled|Cannot be expanded; often used to show unavailable or locked content.|Permissions-based content. Progress-dependent sections.|
 *
 * ### Best Practices
 *
 * * Don't mix accordions where some have icons and others do not.
 *
 * ## Interaction
 *
 * ### Collapsed and Expanded Rows
 *
 * By default, clicking another row does not collapse the row that has already been expanded.
 * Designers can customize this  to only allow 1 accordion row to be open at a time. However, beware that this interaction can cause the UI to “jump around” in an unpleasant way.
 *
 * ## Content & Accessibility
 *
 * ### Do's
 *
 * * Order stacked accordions by priority and importance ("Getting started" before "Advanced settings").
 * * Use short, descriptive text for the accordion title, 6 words or fewer, as a phrase or a question ("How scoring works", not "More information").
 * * When the accordion holds a procedure, number the steps in the accordion section sequentially. Use numbers only for steps people do in order ("1. Create a key", "2. Add it to your app").
 * * Use paragraphs and subheads as needed within the accordion body ("Requirements" subhead, then a short paragraph).
 * * Use sentence case for titles ("How scoring works", not "How Scoring Works").
 *
 * ### Don'ts
 *
 * * Don't use paragraphs of text in the accordion title (a two-sentence title).
 * * Don't use end punctuation on titles, unless the title is a question ("How scoring works", not "How scoring works.").
 * * Don't hide information people need to finish their task inside a collapsed section (required setup steps in a closed accordion).
 *
 * ## Resources
 *
 * * https://headlessui.com/react/disclosure
 */
export const Accordion = ({
  children,
  className,
  headingAs,
  ...other
}: AccordionProps) => {
  return (
    <AccordionContext.Provider value={{ headingAs }}>
      <div className={className} {...other}>
        {children}
      </div>
    </AccordionContext.Provider>
  );
};

const AccordionButton = (props: AccordionButtonProps) => {
  const {
    children,
    className,
    headingAs,
    leadingContent,
    title,
    trailingContent,
    subTitle,
    onClose,
    onOpen,
    // TODO(next-major): remove these two, with the asserts below.
    indicatorContent: removedIndicatorContent,
    trailingIcon: removedTrailingIcon,
    ...other
  } = props as WithRemovedIconProps<
    AccordionButtonProps,
    'indicatorContent' | 'trailingIcon'
  >;

  // TODO(next-major): remove.
  assertNoRemovedIconProp(
    'Accordion.Button',
    'indicatorContent',
    'expand',
    removedIndicatorContent,
  );
  // TODO(next-major): remove.
  assertNoRemovedIconProp(
    'Accordion.Button',
    'trailingIcon',
    'expand',
    removedTrailingIcon,
  );

  const { headingAs: contextHeadingAs } = useContext(AccordionContext);

  const { isExpandable } = useContext(AccordionRowContext);

  // The indicator is semantic: it marks the row as the thing that expands, and reads as
  // that only if every expandable thing in the app carries the same mark. It comes from
  // `IconProvider` for that reason, and not from a prop on this row. The leading and
  // trailing slots above are the consumer's to fill, and are left alone.
  const expandIcon = useSemanticIcon('expand');

  const componentClassName = clsx(
    styles['accordion-button'],
    !isExpandable && styles['accordion-button--empty'],
    className,
  );

  assertEdsUsage(
    [
      typeof children !== 'undefined' &&
        (typeof title !== 'undefined' || typeof subTitle !== 'undefined'),
    ],
    'Cannot use `children` with `title`/`subTitle',
  );

  return (
    <DisclosureButton as={React.Fragment}>
      {({ open }) => (
        <button
          className={componentClassName}
          onClick={() => {
            if (open && isExpandable && onClose) {
              onClose();
            }
            if (!open && isExpandable && onOpen) {
              onOpen();
            }
          }}
          onKeyDown={(e) => {
            if (e.key === SPACEBAR_KEYCODE || e.key === ENTER_KEYCODE) {
              if (open && isExpandable && onClose) {
                onClose();
              }
              if (!open && isExpandable && onOpen) {
                onOpen();
              }
            }
          }}
          {...other}
        >
          {hasSlotContent(leadingContent) && (
            <span className={styles['accordion-button__leading-content']}>
              <IconSlot content={leadingContent} size="24px" />
            </span>
          )}
          <Heading
            as={headingAs || contextHeadingAs}
            className={styles['accordion-button__heading']}
            preset="title-md"
          >
            {(title || children) && (
              <Text
                as="span"
                className={styles['accordion-button__title']}
                preset="title-md"
              >
                {title}
                {children}
              </Text>
            )}
            {subTitle && (
              <Text
                as="span"
                className={styles['accordion-button__subTitle']}
                preset="body-md"
              >
                {subTitle}
              </Text>
            )}
          </Heading>
          {trailingContent}
          {isExpandable && hasSlotContent(expandIcon) && (
            <IconSlot
              className={clsx(
                styles['accordion-button__indicator'],
                open && styles['accordion-button__indicator--open'],
              )}
              content={expandIcon}
              purpose="informative"
              size="24px"
              title={open ? 'hide content' : 'show content'}
            />
          )}
        </button>
      )}
    </DisclosureButton>
  );
};

const AccordionPanel = ({
  className,
  children,
  ...other
}: AccordionPanelProps) => {
  const { isExpandable, hasLeadingContent } = useContext(AccordionRowContext);

  const componentClassName = clsx(
    styles['accordion-panel'],
    !isExpandable && styles['accordion-panel--hidden'],
    hasLeadingContent && styles['accordion-panel--leading-content'],
    className,
  );

  return (
    <DisclosurePanel className={componentClassName} {...other}>
      {isExpandable && (
        <Text as="span" preset="body-md">
          {children}
        </Text>
      )}
    </DisclosurePanel>
  );
};

const AccordionRow = ({
  className,
  defaultOpen,
  children,
  isExpandable = true,
  hasLeadingContent,
  hasTrailingContent,
  ...other
}: AccordionRowProps) => {
  const componentClassName = clsx(styles['accordion-row'], className);
  return (
    <AccordionRowContext.Provider value={{ isExpandable, hasLeadingContent }}>
      <Disclosure defaultOpen={defaultOpen}>
        {({ open }) => (
          <div className={componentClassName} {...other}>
            {typeof children === 'function' ? children({ open }) : children}
          </div>
        )}
      </Disclosure>
    </AccordionRowContext.Provider>
  );
};

Accordion.displayName = 'Accordion';
AccordionButton.displayName = 'Accordion.Button';
AccordionPanel.displayName = 'Accordion.Panel';
AccordionRow.displayName = 'Accordion.Row';

Accordion.Button = AccordionButton;
Accordion.Panel = AccordionPanel;
Accordion.Row = AccordionRow;
