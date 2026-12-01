import {
  Dialog,
  DialogPanel,
  DialogTitle,
  Transition,
} from '@headlessui/react';
import clsx from 'clsx';
import type { MutableRefObject, ReactNode } from 'react';
import React from 'react';

import {
  assertEdsUsage,
  assertNoRemovedProp,
  type WithRemovedProps,
} from '../../util/logging';
import type { ExtractProps } from '../../util/utility-types';
import type { Size } from '../../util/variant-types';

import Button from '../Button';
import Heading from '../Heading';
import { useSemanticIcon } from '../Icon';
import ScrollWrapper from '../ScrollWrapper';
import Text from '../Text';

import styles from './Modal.module.css';

type ModalContentProps = {
  // Component API
  /**
   * Optional aria-label for the modal.
   *
   * If undefined, the headingText of the Modal.Header will be used.
   * If there is no Modal.Header, an aria-label is required.
   */
  'aria-label'?: string;
  /**
   * Additional classnames passed in for styling.
   */
  className?: string;
  /**
   * Contents of the modal. Only `Modal.Header`, `Modal.Body`, and `Modal.Footer` are allowed
   * as direct children; anything else logs an error.
   */
  children: ReactNode;
  /**
   * Hides the close button in the top right of the modal.
   *
   * **Default is `false`**.
   */
  hideCloseButton?: boolean;
  /**
   * A ref to an element that should receive focus when the modal first opens.
   *
   * If undefined, the first focusable element (usually the close button) will be used.
   *
   * ```
   * const inputFieldRef = useRef();
   *
   * <Modal initialFocus={inputFieldRef}>
   *   ...
   *   <InputField ref={inputFieldRef} />
   * </Modal>
   * ```
   */
  initialFocus?: MutableRefObject<HTMLElement | null>;
  /**
   * Method called when the close button is clicked. Use this to hide the modal.
   * This should be used to also reset the `open` state.
   *
   * This is required even if you don't have a close button so the ESC key can close the modal.
   *
   * Closing is cancellable by passing in a function that returns `void` or by not altering the state.
   *
   * ```
   * const [isOpen, setIsOpen] = useState(true);
   * // ....
   *
   * <Modal open={isOpen} onClose={() => setIsOpen(false)}>
   *  ...
   * </Modal>
   * ```
   */
  onClose: () => void;
  /**
   * CSS properties defined for the modal's content element. Includes the component's CSS Custom Properties:
   *
   * - `--modal-content__border`
   */
  style?: ModalContentCSSProperties;
  // Design API
  open?: boolean;
  /**
   * The modal's footprint at each breakpoint:
   * - `"sm"` is a compact floating surface that sizes to its content, up to 480px tall
   * - `"lg"` fills the viewport at the smallest breakpoint. Above it, it sizes to its content,
   *   up to the viewport height less a margin
   * - `"full"` takes the whole viewport at every breakpoint
   *
   * Height is managed for you at all three. The body takes whatever space the header and
   * footer leave over and scrolls once the content outgrows it, so the actions stay on screen
   * however long the content runs. The exception is a viewport under 320px tall, too short to
   * seat the header and footer and still leave a body worth scrolling, where the modal scrolls
   * as a whole instead and the footer does go off screen.
   *
   * **Default is `"lg"`**.
   */
  size?: Extract<Size, 'sm' | 'lg'> | 'full';
};

export interface ModalContentCSSProperties extends React.CSSProperties {
  /**
   * Custom property to customize the border color of this component
   */
  '--modal-content__border'?: string;
}

type ModalProps = ModalContentProps & {
  /**
   * Whether or not the modal is visible. Recommend using `useState` to set this
   * variable instead of a boolean literal, to avoid component control issues.
   * @see https://headlessui.com/react/dialog
   *
   * ```
   * const [isOpen, setIsOpen] = useState(true);
   * // ....
   *
   * <Modal open={isOpen}>
   *  ...
   * </Modal>
   * ```
   */
  open: boolean;
  /**
   * Additional classnames passed in for the modal container.
   */
  modalContainerClassName?: string;
  /**
   * Asks the user to confirm before the modal closes, so unsaved work in it isn't lost to a
   * stray ESC key, overlay click, or close button click. Uses the browser's `window.confirm`.
   *
   * - `true` always asks
   * - a function is called at close time, and asks only when it returns `true`. Use it to check
   *   whether the modal's state is dirty
   *
   * Only warn when closing actually loses something. Check how the modal's state is held:
   *
   * - **State resets on close** (it lives inside the modal's children, which unmount, or
   *   `onClose` clears it): closing is destructive, so warn
   * - **State survives close** (it is held above the modal and not cleared): reopening brings
   *   the fields back, so closing loses nothing. Don't warn; the prompt only adds friction
   *
   * To warn, the state has to be readable where `Modal` renders. Lift it out of the modal's
   * children, clear it in `onClose`, and pass a function that compares it against its starting
   * values. A function keeps an untouched modal closing without a prompt; `true` asks every
   * time, and fits only when any open modal holds work worth keeping.
   *
   * This covers only the closes the modal triggers itself: ESC, an overlay click, and the close
   * button. A button you put in `Modal.Footer` calls your own handler, so check there too if it
   * discards work.
   *
   * ```
   * const [draft, setDraft] = useState('');
   * const handleClose = () => {
   *   setIsOpen(false);
   *   setDraft(''); // closing discards the draft, so warn while there is one
   * };
   * // ....
   *
   * <Modal warnOnClose={() => draft !== ''} onClose={handleClose} open={isOpen}>
   *  ...
   * </Modal>
   * ```
   *
   * **Default is `false`**.
   */
  warnOnClose?: boolean | (() => boolean);
  /**
   * The question `window.confirm` asks when `warnOnClose` applies. Name what will be lost, for
   * example `"Discard this note?"`, so the user can answer without guessing.
   *
   * **Default is `"You have unsaved changes. Close anyway?"`**.
   */
  warnOnCloseMessage?: string;
};

type ModalTitleProps = ExtractProps<typeof Heading> & {
  // Component API
  /**
   * Contents for the modal title.
   */
  children: ReactNode;
  /**
   * CSS class names that can be appended to the component.
   */
  className?: string;
};

type ModalSubTitleProps = ExtractProps<typeof Text> & {
  // Component API
  /**
   * Contents for the modal title.
   */
  children: ReactNode;
  /**
   * CSS class names that can be appended to the component.
   */
  className?: string;
};

type ModalBodyProps = {
  // Component API
  /**
   * Child node(s) that can be nested inside component. `Modal.Header`,
   * `Modal.Body`, and `Modal.Footer` are the only permissible children of the Modal.
   */
  children: ReactNode;
  /**
   * CSS class names that can be appended to the component.
   */
  className?: string;
};

type ModalHeaderProps = {
  // Component API
  /**
   * Child node(s) to place inside the Modal header.
   * Should include the <Modal.Title>
   */
  children: ReactNode;
  /**
   * CSS class names that can be appended to the component.
   */
  className?: string;
  // Design API
};

type ModalFooterProps = {
  // Component API
  /**
   * Child node(s) to place inside the Modal footer.
   */
  children: ReactNode;
  /**
   * CSS class names that can be appended to the component.
   */
  className?: string;
  // Design API
};

/**
 * Helper function to determine whether a set of children contain a `ModalTitle` or `Modal.Title` child
 *
 * @param children component children (ReactNode)
 * @returns boolean representing whether the set of children (recursive) has a `ModalTitle` or `Modal.Title`
 */
function childrenHaveModalTitle(children?: ReactNode): boolean {
  // TODO: this could be a common utility function for other use cases, or from a library
  const childrenArray = React.Children.toArray(children);
  return childrenArray.some((child) => {
    // `ReactNode` covers strings, numbers, bigints and promises as of React 19,
    // none of which carry `props`.
    if (typeof child !== 'object' || !('props' in child)) {
      return false;
    }
    const { children: grandchildren } = child.props as {
      children?: ReactNode;
    };
    if (
      child.type &&
      typeof child.type !== 'string' &&
      (child.type?.name === 'ModalTitle' || child.type?.name === 'Modal.Title')
    ) {
      return true;
    } else if (grandchildren) {
      return childrenHaveModalTitle(grandchildren);
    }
    return false;
  });
}

/**
 * Helper function to determine whether a set of children has anything other than `Modal.Header`,
 * `Modal.Body`, or `Modal.Footer` at the top level. Fragments are looked through, since they
 * add nothing to the DOM, and empty children (`null`, `false`, `undefined`) are skipped, so
 * conditionally rendered sections are fine.
 *
 * @param children component children (ReactNode)
 * @returns boolean representing whether any top-level child is not one of the three sections
 */
function childrenHaveNonSectionChild(children?: ReactNode): boolean {
  return React.Children.toArray(children).some((child) => {
    if (!React.isValidElement(child)) {
      return true;
    }
    if (child.type === React.Fragment) {
      return childrenHaveNonSectionChild(
        (child.props as { children?: ReactNode }).children,
      );
    }
    return (
      child.type !== ModalHeader &&
      child.type !== ModalBody &&
      child.type !== ModalFooter
    );
  });
}

// Mirrors `$eds-bp-sm`, which CSS custom properties can't carry into a media query.
const EDS_BP_SM = '600px';

/**
 * The actual modal, without the dark overlay behind it.
 *
 * This is only exported for testing purposes; please do not import and use this directly.
 */
const ModalContent = (props: ModalContentProps) => {
  const {
    children,
    className,
    hideCloseButton = false,
    open,
    onClose,
    size = 'lg',
    // TODO(next-major): remove, with the asserts below.
    height: removedHeight,
    overlayEmphasis: removedOverlayEmphasis,
    ...other
  } = props as WithRemovedProps<
    ModalContentProps,
    'height' | 'overlayEmphasis'
  >;

  // TODO(next-major): remove.
  assertNoRemovedProp(
    'Modal/.Content',
    'height',
    'It manages its own height now: the body scrolls once the content outgrows the space the header and footer leave over.',
    removedHeight,
  );

  // TODO(next-major): remove.
  assertNoRemovedProp(
    'Modal/.Content',
    'overlayEmphasis',
    'Every modal draws the low-emphasis overlay now.',
    removedOverlayEmphasis,
  );

  assertEdsUsage(
    [childrenHaveNonSectionChild(children)],
    'Modal only takes Modal.Header, Modal.Body, and Modal.Footer as direct children. The modal lays out and scrolls those three sections, so anything else placed alongside them breaks that layout. Move the content into one of the sections, usually Modal.Body.',
    'error',
  );

  const componentClassName = clsx(
    styles['modal__content'],
    size && styles[`modal__content--${size}`],
    open && styles[`modal__content--is-open`],
    className,
  );

  // The close button is semantic: it is the same affordance as every other close in the
  // app, so it is set once through `IconProvider` rather than per modal.
  const closeIcon = useSemanticIcon('close');

  // Shrinks an lg modal to its content when that content is shorter than the lg max height
  // (`100dvh - spacing-size-12`). Taller content keeps the CSS max height and the body scrolls.
  // Below `$eds-bp-sm` the lg modal is full-bleed, so it keeps the full screen there.
  const contentRef = React.useRef<HTMLDivElement>(null);
  const consumerMaxHeight = other.style?.maxHeight;
  React.useEffect(() => {
    const content = contentRef.current;
    // a max-height passed in through `style` is the consumer's call, so leave it to them
    if (!content || size !== 'lg' || consumerMaxHeight !== undefined) return;

    const sections = Array.from(
      content.querySelectorAll<HTMLElement>(
        `:scope > .${styles['modal-header']}, :scope > .${styles['modal-footer']}`,
      ),
    );
    // the body's ScrollWrapper inner, which holds Modal.Body's children
    const scroller = content.querySelector<HTMLElement>(
      `:scope > .${styles['modal-body']} > * > *`,
    );

    // what the fit last wrote, so cleanup can tell it apart from a consumer's value
    let fittedMaxHeight = '';
    const setMaxHeight = (value: string) => {
      fittedMaxHeight = value;
      content.style.maxHeight = value;
    };

    const measureBodyContent = (scroller: HTMLElement) => {
      // Read fresh each time, since a stateful child can add or remove siblings after opening.
      // Skip hidden children: with no box, their zero rect would throw off the measurement.
      const bodyChildren = Array.from(scroller.children).filter(
        (child) => child.getClientRects().length > 0,
      );
      const first = bodyChildren[0];
      const last = bodyChildren[bodyChildren.length - 1];
      if (!first) {
        // plain text has no element to measure, so measure the text itself
        const range = document.createRange();
        range.selectNodeContents(scroller);
        return range.getBoundingClientRect().height;
      }
      return (
        last.getBoundingClientRect().bottom -
        first.getBoundingClientRect().top +
        parseFloat(getComputedStyle(first).marginTop) +
        parseFloat(getComputedStyle(last).marginBottom)
      );
    };

    const fitToContent = () => {
      if (!window.matchMedia(`(min-width: ${EDS_BP_SM})`).matches) {
        setMaxHeight('');
        return;
      }

      // Everything around the body's content: header, footer, body padding, and border. Without
      // a body, that's the header and footer plus the border.
      const chrome = scroller
        ? content.offsetHeight - scroller.clientHeight
        : sections.reduce((sum, section) => {
            // flex items' margins don't collapse, so each one adds to the height
            const { marginTop, marginBottom } = getComputedStyle(section);
            return (
              sum +
              section.offsetHeight +
              parseFloat(marginTop) +
              parseFloat(marginBottom)
            );
          }, 0) +
          content.offsetHeight -
          content.clientHeight;
      const bodyContentHeight = scroller ? measureBodyContent(scroller) : 0;
      // The close button is positioned out of the flow, so nothing above counts it. Without a
      // header, a short body can leave the modal shorter than the button, clipping it.
      const closeButton = content.querySelector<HTMLElement>(
        `:scope > .${styles['modal__close-button']}`,
      );
      const closeButtonBottom = closeButton
        ? closeButton.offsetTop +
          closeButton.offsetHeight +
          content.offsetHeight -
          content.clientHeight
        : 0;
      // a little extra room so the body does not scroll by a pixel or two from rounding
      const total = Math.max(chrome + bodyContentHeight + 4, closeButtonBottom);

      const largeHeight =
        window.innerHeight -
        parseFloat(
          getComputedStyle(document.documentElement).getPropertyValue(
            '--eds-spacing-size-12',
          ),
        );
      // an empty value hands max-height back to the stylesheet
      setMaxHeight(total < largeHeight ? `${total}px` : '');
    };

    fitToContent();
    // Without ResizeObserver, content that changes size after opening waits for a window resize.
    const observer =
      typeof ResizeObserver === 'undefined'
        ? undefined
        : new ResizeObserver(fitToContent);
    const observeAll = () =>
      [
        content,
        ...sections,
        ...(scroller ? [scroller, ...Array.from(scroller.children)] : []),
      ].forEach((el) => observer?.observe(el));
    observeAll();
    // Changes inside the body that resize nothing observable: children added later (which also
    // need observing), text React updates in place, and class or style edits that only move
    // margins.
    const mutationObserver = new MutationObserver(() => {
      // start over, so children that have left the body stop being observed
      observer?.disconnect();
      observeAll();
      fitToContent();
    });
    if (scroller) {
      mutationObserver.observe(scroller, {
        attributeFilter: ['class', 'style'],
        characterData: true,
        childList: true,
        subtree: true,
      });
    }
    window.addEventListener('resize', fitToContent);
    return () => {
      observer?.disconnect();
      mutationObserver.disconnect();
      window.removeEventListener('resize', fitToContent);
      // React commits a new consumer max-height before this runs, so only clear the fit's own
      if (content.style.maxHeight === fittedMaxHeight) {
        content.style.maxHeight = '';
      }
    };
  }, [children, consumerMaxHeight, size]);

  return (
    <div className={componentClassName} ref={contentRef} {...other}>
      {!hideCloseButton && (
        <Button
          aria-label="close"
          className={styles['modal__close-button']}
          context="default"
          icon={closeIcon}
          iconLayout="icon-only"
          onClick={onClose}
          rank="tertiary"
          variant="neutral"
        ></Button>
      )}
      {children}
    </div>
  );
};

/**
 * ## Usage
 *
 * | Type/Use | Description | Example |
 * |----------|-------------|---------|
 * | Standard | Central overlay with focus trap, used for focused tasks or messages. | Form entry; settings dialogs; confirmations. |
 * | Confirmation | Asks the user to confirm or cancel a critical action. | Deletion prompts; submitting irreversible actions. |
 * | Alert | Displays an important message, usually with a single dismiss button. | Error notifications; access denied messages. |
 * | Full-screen | Takes up the entire viewport for complex or immersive tasks. | Onboarding; mobile workflows; media viewers. |
 * | Success/Feedback | Provides positive feedback after a completed action. | Success confirmation; "Thanks for submitting" messages. |
 *
 * ### Best Practices
 *
 * * Modals are disruptive and should be used sparingly.
 * * Use a modal to request minimal amounts of information from a user. Don't request large forms of information inside a modal.
 * * Don't use a modal when a separate, designated URL is desired.
 * * Show one modal at a time. Don't place a modal on top of another modal. This can create usability issues.
 * * For important error notifications, use Inline Notification or Banner.
 * * For short messaging confirming successful interactions, such as "Email sent", use Inline Notification or Toast.
 *
 * ### Warning on close
 *
 * `warnOnClose` asks the user to confirm before the modal closes. Use it only when closing throws work away.
 *
 * * Warn when the modal's state resets on close, like a partly filled form that comes back empty on reopening.
 * * Don't warn when the state survives closing and reopening. Nothing is lost, so the prompt is only friction.
 * * Pass a function that checks for changes, so a modal the user hasn't touched closes without asking.
 * * Footer buttons that discard work, like Cancel, call your own handler. Check there too.
 *
 * ## Content & Accessibility
 *
 * ### Do's
 *
 * * Use a primary title, body text, and a primary CTA. All other modal content is optional ("Save changes before leaving?" / one sentence / "Save changes").
 * * Use a verb-noun question or statement for the primary title ("Delete project?", "Name this folder").
 * * Ensure people can scan the heading and CTAs and know what to do even if they skip the body text ("Delete project?" with "Delete project" / "Keep project").
 * * Keep primary titles and subtitles to a max of 2 lines each, and titles to 8 words or fewer ("Save changes before leaving?").
 * * Use sentence case for titles ("Invite collaborators", not "Invite Collaborators").
 * * Use either a short phrase or a full sentence for subtitles ("Changes apply to new reports only.").
 * * Keep section titles to less than 1 line; preferably a short phrase ("Permissions").
 * * Break up information with section titles for scanability ("Details", "Permissions").
 * * Try to avoid scrolling text within a modal; keep the body to about 30 words (if it needs more, use a page).
 * * Label buttons so each makes sense read alone ("Save changes" / "Discard changes", not "OK" / "Cancel").
 *
 * ### Don'ts
 *
 * * Don't include long headings or body text. The more words, the less likely people are to read any of it ("Delete project?", not "Are you sure you want to permanently delete this project and everything in it?").
 * * Don't include long passages of informative text in a modal. Use a short summary and then link to a help article, FAQ etc. ("See how scoring works" link instead of three paragraphs).
 * * Avoid applying inline stylistic modifications to the Modal.Title sub-component. Use the defaults or preset props where present (no `style={{ fontSize: 24 }}` on `Modal.Title`).
 * * Don't use end punctuation on the title, unless it's a question ("Name this folder", not "Name this folder.").
 * * Don't title a modal "Confirm" or "Are you sure?"; neither says what's being decided ("Delete project?", not "Are you sure?").
 *
 * ### Destructive confirmations
 *
 * * Say plainly when an action can't be undone, and only then ("Delete file? This can't be undone."; archiving gets no warning).
 * * Use "Delete" when something is destroyed and "Remove" when it's taken out of a context and can come back ("Delete project" / "Remove Alex from this project").
 * * For actions that affect other people or data, list the consequences and ask people to type the item's name to confirm ("This will remove access for all 6 collaborators. Type the project name to confirm.").
 * * In bulk actions, name how many can't be restored ("Delete 5 projects? 2 of them can't be restored.").
 *
 * ## Resources
 *
 * * https://headlessui.dev/react/dialog
 */
export const Modal = (props: ModalProps) => {
  const {
    'aria-label': ariaLabel,
    initialFocus,
    modalContainerClassName,
    onClose,
    open,
    warnOnClose = false,
    warnOnCloseMessage = 'You have unsaved changes. Close anyway?',
    ...rest
  } = props;

  const handleClose = () => {
    const shouldWarn =
      typeof warnOnClose === 'function' ? warnOnClose() : warnOnClose;
    // the browser's own prompt, which blocks until the user answers
    // eslint-disable-next-line no-alert
    if (shouldWarn && !window.confirm(warnOnCloseMessage)) {
      return;
    }
    onClose();
  };

  assertEdsUsage(
    [!childrenHaveModalTitle(rest.children) && !ariaLabel],
    "You must use the Modal.Title helper component or pass in an aria-label when using the Modal. The Modal uses the Modal.Title to describe the modal to screen readers using aria-labelledby. If you're not using the Modal.Title component, you can pass in an aria-label instead.",
    'error',
  );

  const componentClassName = clsx(styles['modal'], modalContainerClassName);

  return (
    <Transition
      as={React.Fragment}
      enter={styles['modal__transition--enter']}
      enterFrom={styles['modal__transition--enterFrom']}
      enterTo={styles['modal__transition--enterTo']}
      leave={styles['modal__transition--leave']}
      leaveFrom={styles['modal__transition--leaveFrom']}
      leaveTo={styles['modal__transition--leaveTo']}
      show={open}
    >
      <Dialog
        aria-label={ariaLabel}
        className={componentClassName}
        initialFocus={initialFocus}
        // Passing onClose to the Dialog allows it to close the modal when the ESC key is triggered.
        onClose={handleClose}
      >
        <div className={styles['modal__overlay']} />
        <DialogPanel className={styles['modal__panel']}>
          <ModalContent onClose={handleClose} open={open} {...rest} />
        </DialogPanel>
      </Dialog>
    </Transition>
  );
};

/**
 * Component defines the body of the modal.
 *
 * The body scrolls its content, so however long that content is, it does not push the header
 * and footer off the viewport. Below 320px of viewport height there is no room to scroll the
 * body within and the modal scrolls as a whole, which is the one case where the footer does
 * move off screen.
 *
 * `ScrollWrapper` leaves the region it scrolls in the tab order, which is how a keyboard user
 * reaches the rest of it; this element only sizes that region, so it stays out of the tab
 * order itself.
 */
const ModalBody = (props: ModalBodyProps) => {
  const {
    children,
    className,
    // TODO(next-major): remove, with the assert below.
    height: removedHeight,
    ...other
  } = props as WithRemovedProps<ModalBodyProps, 'height'>;

  // TODO(next-major): remove.
  assertNoRemovedProp(
    'Modal.Body',
    'height',
    'The body scrolls its own content, at every modal size.',
    removedHeight,
  );

  return (
    <div className={clsx(styles['modal-body'], className)} {...other}>
      <ScrollWrapper shadowType="cover">{children}</ScrollWrapper>
    </div>
  );
};

/**
 * Component defines the Footer section of the modal.
 */
const ModalFooter = ({ children, className, ...other }: ModalFooterProps) => {
  return (
    <div className={clsx(styles['modal-footer'], className)} {...other}>
      {children}
    </div>
  );
};

/**
 * Component defines the Header section of the modal.
 */
const ModalHeader = ({ children, className, ...other }: ModalHeaderProps) => {
  const componentClassName = clsx(styles['modal-header'], className);
  return (
    <div className={componentClassName} {...other}>
      {children}
    </div>
  );
};

/**
 * Component defines the Title section of the modal.
 */
const ModalTitle = ({
  children,
  className,
  preset = 'title-lg',
  ...other
}: ModalTitleProps) => {
  const componentClassName = clsx(styles['modal-title'], className);
  return (
    <DialogTitle as={React.Fragment}>
      <Heading
        as="h2"
        className={componentClassName}
        preset={preset}
        {...other}
      >
        {children}
      </Heading>
    </DialogTitle>
  );
};

const ModalSubTitle = ({
  children,
  className,
  preset = 'body-md',
  ...other
}: ModalSubTitleProps) => {
  const componentClassName = clsx(styles['modal-sub-title'], className);
  return (
    <Text as="div" className={componentClassName} preset={preset} {...other}>
      {children}
    </Text>
  );
};

Modal.displayName = 'Modal';
ModalTitle.displayName = 'Modal.Title';
ModalSubTitle.displayName = 'Modal.SubTitle';
ModalBody.displayName = 'Modal.Body';
ModalFooter.displayName = 'Modal.Footer';
ModalHeader.displayName = 'Modal.Header';
ModalContent.displayName = 'Modal.Content';

Modal.Header = ModalHeader;
Modal.Content = ModalContent;
Modal.Title = ModalTitle;
Modal.SubTitle = ModalSubTitle;
Modal.Body = ModalBody;
Modal.Footer = ModalFooter;
