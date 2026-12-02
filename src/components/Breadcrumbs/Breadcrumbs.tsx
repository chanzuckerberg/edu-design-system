import clsx from 'clsx';
import debounce from 'lodash/debounce.js';
import React, { createContext, useContext, type ReactNode } from 'react';
import {
  assertNoRemovedIconProp,
  type WithRemovedIconProps,
} from '../../util/logging';
import { hasSlotContent, IconSlot, useSemanticIcon } from '../Icon';
import Menu from '../Menu';
import Text from '../Text';

import styles from './Breadcrumbs.module.css';

type Separators = '|' | '>' | '/';

type ReactChildArray = ReturnType<typeof React.Children.toArray>;

export function flattenReactChildren(children: ReactNode): ReactChildArray {
  const childrenArray = React.Children.toArray(children);
  return childrenArray.reduce((flatChildren: ReactChildArray, child) => {
    if ((child as React.ReactElement<any>).type === React.Fragment) {
      return flatChildren.concat(
        flattenReactChildren((child as React.ReactElement<any>).props.children),
      );
    }
    flatChildren.push(child);
    return flatChildren;
  }, []);
}

type Props = {
  /**
   * aria-label for `nav` element to describe Breadcrumbs navigation to screen readers
   */
  'aria-label'?: string;
  /**
   * Child node(s) that can be nested inside component
   */
  children?: ReactNode;
  /**
   * CSS class names that can be appended to the component
   */
  className?: string;
  /**
   * HTML id for the component
   */
  id?: string;
  /**
   * Custom string separator between individual breadcrumbs
   *
   * **Defaults to `"/"`**.
   */
  separator?: Separators;
};

type Context = {
  separator?: Separators;
};

const BreadcrumbsContext = createContext<Context>({});

/**
 * ## Usage
 *
 * Navigation component used to show hierarchical position and depth of content in a webpage or
 * application. Can show all available links in the hierarchy, or collapse the links into a menu
 * as needed.
 *
 * | Type/Use | Description | Example |
 * |----------|-------------|---------|
 * | Full trail | Every ancestor is shown as its own link, separated by `separator`. | Shallow hierarchies that fit the available width. |
 * | Collapsed | Middle items move into a `Menu` behind an ellipsis when the trail would overflow. | Deep hierarchies. Narrow containers. |
 * | Back | The parent page is shown as a single back arrow at small breakpoints. | Mobile and other narrow viewports. |
 *
 * ### Best Practices
 *
 * * Use brief text for breadcrumb item text descriptions.
 *
 * ## Interaction
 *
 * Each item in `Breadcrumbs` represents one anchor which leads to a parent page in the hierarchy.
 * Adjacent pages in the information architecture will have the same exact ancestors.
 *
 * ## Content & Accessibility
 *
 * ### Do's
 *
 * * Use `Breadcrumbs` when pages have a tree structure resulting in 1–3 topmost parent pages, and many children per parent ("Projects" > "Grade 3 math" > "Version history").
 * * Use sentence case ("Version history", not "Version History").
 * * Match each crumb to the title of the page it links to (the crumb "Grade 3 math" links to the page titled "Grade 3 math").
 * * Show the current page as the last crumb, not as a link ("Version history" at the end, not clickable).
 *
 * ### Don'ts
 *
 * * Avoid having breadcrumbs with hierarchies greater than 10 ancestors. Consider a custom sub-navigation, more top-level links in `AppHeader`, or other grouping to avoid such deep hierarchies.
 * * Don't go beyond 1–3 words for the text of each breadcrumb ("Grade 3 math", not "Grade 3 mathematics standards project").
 * * Don't use end punctuation ("Projects", not "Projects.").
 * * Don't shorten a page name in the crumb so it no longer matches the page title; if it's too long, shorten the page title ("Gr3 math" in the crumb for a page titled "Grade 3 math").
 *
 * ## Resources
 *
 * * https://www.nngroup.com/articles/breadcrumbs/
 */
export const Breadcrumbs = ({
  'aria-label': ariaLabel = 'breadcrumbs links',
  className,
  children,
  id,
  separator,
  ...other
}: Props) => {
  const [shouldTruncate, setShouldTruncate] = React.useState(false);

  const ref = React.useRef<HTMLUListElement>(null);

  React.useEffect(() => {
    const updateShouldTruncate = () => {
      const willOverflow = ref.current
        ? ref.current.clientWidth < ref.current.scrollWidth
        : false;

      setShouldTruncate(willOverflow);
    };

    const debouncedUpdateShouldTruncate = debounce(updateShouldTruncate, 200);

    updateShouldTruncate();
    window.addEventListener('resize', debouncedUpdateShouldTruncate);
    return () => {
      window.removeEventListener('resize', debouncedUpdateShouldTruncate);
    };
  }, []);

  /**
   * Flattens breadcrumb items that may be wrapped in React.Fragment into an array so they can be manipulated easily.
   */
  const breadcrumbsItems = flattenBreadcrumbsItems(children);

  /**
   * Finds the second to last breadcrumb item for mobile Breadcrumbs back icon.
   */
  const backBreadCrumb =
    breadcrumbsItems.length > 1
      ? React.cloneElement(
          breadcrumbsItems[
            breadcrumbsItems.length - 2
          ] as React.ReactElement<any>,
          {
            variant: 'back',
          },
        )
      : null;

  /**
   * Finds all the breadcrumb items between the first and last breadcrumb items so they can be placed in the Menu.
   */
  const menuItems = breadcrumbsItems
    .slice(1, breadcrumbsItems.length - 1)
    .map((breadcrumbItem, index) => {
      const menuItem = breadcrumbItem as React.JSX.Element;
      return (
        <Menu.Item
          href={menuItem.props.href}
          // FIXME
          // eslint-disable-next-line react/no-array-index-key
          key={`breadcrumb-menu-item-${index}`}
          leadingContent="link"
        >
          {menuItem.props.text}
        </Menu.Item>
      );
    });

  return (
    <BreadcrumbsContext.Provider value={{ separator }}>
      <nav aria-label={ariaLabel} className={className} id={id} {...other}>
        <ul className={styles['breadcrumbs__list']} ref={ref}>
          {/**
           * Back icon breadcrumb always exists, just hidden via css depending on breakpoint to increase performance
           */}
          {backBreadCrumb}
          {/**
           * The ellipsis breadcrumb with Menu only exists if there would be overflow and there are 3 or more breadcrumb items.
           */}
          {shouldTruncate && breadcrumbsItems.length > 2 ? (
            <>
              {breadcrumbsItems[0]}
              <BreadcrumbsItem
                href={null}
                menuItems={menuItems}
                separator={separator}
                variant="collapsed"
              />
              {breadcrumbsItems[breadcrumbsItems.length - 1]}
            </>
          ) : (
            /**
             * If the above conditions aren't met, display all breadcrumbs.
             */
            breadcrumbsItems
          )}
        </ul>
      </nav>
    </BreadcrumbsContext.Provider>
  );
};

const flattenBreadcrumbsItems = (children: ReactNode) => {
  const flattenedChildren = flattenReactChildren(children);
  /**
   * Throws error if children are not BreadcrumbsItems
   */
  const shouldThrowError = (flattenedChildren as React.JSX.Element[]).some(
    (child) => {
      if (child.type === BreadcrumbsItem || child.type === Breadcrumbs.Item) {
        return false;
      }
      return true;
    },
  );
  if (process.env.NODE_ENV !== 'production' && shouldThrowError) {
    throw new Error(
      'Only <Breadcrumbs.Item> or React.Fragment of aforementioned components allowed',
    );
  }
  return flattenedChildren;
};

const CustomSeparatorBreadcrumbsItem = (
  props: React.ComponentProps<typeof BreadcrumbsItem>,
) => {
  const { separator } = useContext(BreadcrumbsContext);
  return <BreadcrumbsItem separator={separator} {...props} />;
};

type BreadcrumbItemProps = {
  /**
   * CSS class names that can be appended to the component.
   */
  className?: string;
  /**
   * URL for the breadcrumbs item.
   * Required since breadcrumbs should reroute user.
   * Null case is used for the collapsed variant, which uses Menu Items which has hrefs.
   */
  href: string | null;
  /**
   * URLs for the collapsed breadcrumbs variant.
   * Should be <Menu.Item href={href}>{text}</Menu.Item>.
   */
  menuItems?: ReactNode[];
  /**
   * Custom string separator after current breadcrumb item.
   * Defaults to '/'
   */
  separator?: Separators;
  /**
   * Breadcrumbs item text.
   */
  text?: string;
  /**
   * Behavior variations for the breadcrumbs item.
   * - **back** - results in a left facing icon, usually denoting the second last breadcrumb item in a mobile breakpoint.
   * - **collapsed** - results in an ellipsis, where interaction spawns a Menu containing more links.
   */
  variant?: 'back' | 'collapsed';
};

/**
 * A single breadcrumb subcomponent, to be used in the Breadcrumbs component.
 */
export const BreadcrumbsItem = (props: BreadcrumbItemProps) => {
  const {
    className,
    href,
    menuItems,
    separator = '/',
    text,
    variant,
    // TODO(next-major): remove, with the assert below.
    icon: removedIcon,
    ...other
  } = props as WithRemovedIconProps<BreadcrumbItemProps, 'icon'>;

  // TODO(next-major): remove.
  assertNoRemovedIconProp('Breadcrumbs.Item', 'icon', 'back', removedIcon);

  // The back arrow is semantic: it is the same "up one level" mark used elsewhere in the
  // app, so it comes from `IconProvider` rather than from a prop on this item.
  const backIcon = useSemanticIcon('back');

  const componentClassName = clsx(
    styles['breadcrumbs__item'],
    variant === 'back' && styles['breadcrumbs__item-back'],
    className,
  );

  const ellipsisButtonClassName = clsx(
    styles['breadcrumbs__link'],
    styles['breadcrumbs__ellipsis'],
  );

  const getInteractionElement = () => {
    if (variant === 'collapsed') {
      /* The collapsed variant is a button with ellipsis. Interaction spawns a Menu containing the collapsed breadcrumb links. */
      return (
        <Menu>
          <Menu.PlainButton
            aria-label="Show more breadcrumbs"
            className={ellipsisButtonClassName}
          >
            …
          </Menu.PlainButton>
          <Menu.Items>{menuItems}</Menu.Items>
        </Menu>
      );
    } else if (variant === 'back') {
      /* The back variant is a left pointing icon that usually links to the second last breadcrumb href. */
      return (
        // The name belongs on the link rather than on the icon inside it, for the same
        // reason as `InputChip`'s action button: a provider can set `back` to a node, whose
        // accessible treatment is its author's, which would leave this link unnamed.
        <a
          // `text` is optional, and this variant renders an icon rather than a label, so
          // without a fallback the link reaches assistive tech unnamed.
          aria-label={text || 'Back'}
          className={styles['breadcrumbs__link']}
          href={href as string}
        >
          {hasSlotContent(backIcon) && (
            <IconSlot
              className={styles['breadcrumbs__back-icon']}
              content={backIcon}
              purpose="decorative"
            />
          )}
        </a>
      );
    } else {
      /* The default variant displays the prop text and links the prop href. */
      return (
        <a className={styles['breadcrumbs__link']} href={href as string}>
          {text}
        </a>
      );
    }
  };

  return (
    <li className={componentClassName} {...other}>
      {getInteractionElement()}
      <Text aria-hidden as="span" className={styles['breadcrumbs__separator']}>
        {separator}
      </Text>
    </li>
  );
};

Breadcrumbs.displayName = 'Breadcrumbs';
CustomSeparatorBreadcrumbsItem.displayName = 'Breadcrumbs.Item';

Breadcrumbs.Item = CustomSeparatorBreadcrumbsItem;
