import clsx from 'clsx';
import delay from 'lodash/delay.js';
import React from 'react';

import Markdown from 'react-markdown';
import { Prism, type SyntaxHighlighterProps } from 'react-syntax-highlighter';

import theme from './theme';

import Button from '../Button';
import { useSemanticIcon } from '../Icon';

import styles from './CodeBlock.module.css';

// Workaround for temporary React 18 support
// See: https://github.com/react-syntax-highlighter/react-syntax-highlighter/issues/539
const SyntaxHighlighter = Prism as any as React.FC<SyntaxHighlighterProps>;

export type CodeBlockProps = {
  // Component API
  children: string;
  /**
   * CSS class names that can be appended to the component.
   */
  className?: string;
  /**
   * Determines whether we render a copy button (on hover)
   */
  copyStyle?: 'text' | 'icon';
  /**
   * The programming language to use for syntax highlighting
   */
  language: SyntaxHighlighterProps['language'];
  // Design API
} & Omit<React.HTMLAttributes<HTMLDivElement>, 'children'>;

/**
 * ## Usage
 *
 * Show a block of formatted code, with syntax highlighting, in a block container.
 *
 * | Type/Use | Description | Example |
 * |----------|-------------|---------|
 * | Read-only | The snippet is displayed on its own, with no copy affordance. | Illustrating syntax inline with surrounding prose. |
 * | Icon copy | `copyStyle="icon"` adds an icon-only button that copies the snippet. | Dense layouts where a labeled button would crowd the block. |
 * | Text copy | `copyStyle="text"` adds a labeled button that copies the snippet. | Snippets the reader is expected to run, like install commands. |
 *
 * ## Interaction
 *
 * `CodeBlock` displays syntax highlighting with a theme that follows the page color scheme:
 * `<html data-theme="light|dark">` when set, otherwise the operating system preference. It also
 * includes the ability to show a copy button which, when clicked, will copy the code block to
 * the user's clipboard.
 *
 * ## Content & Accessibility
 *
 * ### Do's
 *
 * * Use `CodeBlock` when you want to format and display any multi-line code to the user (a 6-line config example).
 * * Use `CodeBlock` when a single-line code block applies to command line snippets, or other code which has complex, lengthy text (`npm install @chanzuckerberg/eds`).
 * * Set `language` to the code's language, so it gets the right syntax highlighting (`language="bash"`, `language="json"`).
 * * Name the language or tool in the text or heading right before the block, because `language` only sets highlighting and isn't shown or announced ("Install with npm:", "Example request (JSON)").
 * * Use `copyStyle="text"` for snippets people are expected to run, so the button says "Copy" (install commands).
 *
 * ### Don'ts
 *
 * * Avoid using `CodeBlock` for single-word code snippets. Instead use the `Text` component with one of the `code-*` presets (`API_KEY` inline in a sentence).
 * * Don't rely on syntax colors alone to explain the code; say what matters in the surrounding text ("Replace `YOUR_KEY` with your API key.").
 *
 * ## Resources
 *
 * * https://github.com/react-syntax-highlighter/react-syntax-highlighter
 */
export const CodeBlock = ({
  children,
  className,
  copyStyle,
  language,
  ...other
}: CodeBlockProps) => {
  // The copy affordance is semantic: it is the same mark every copy button in the app
  // carries, so it comes from `IconProvider` rather than from a prop on this block. The
  // confirmation that follows a copy is a transient state, not a role, so it stays a
  // checkmark.
  const copyIcon = useSemanticIcon('copy');

  const [hasCopied, setHasCopied] = React.useState<boolean>(false);
  const [copyButtonText, setCopyButtonText] = React.useState<string>('Copy');

  const componentClassName = clsx(styles['code-block'], className);
  const composedCodeSnippet = `~~~${language}
${children}
~~~`;

  return (
    <div className={componentClassName} {...other}>
      <Markdown
        components={{
          code(props) {
            const { children, className, node, ...rest } = props;
            const match = /language-(\w+)/.exec(className || '');
            return match ? (
              <SyntaxHighlighter
                {...rest}
                children={String(children).replace(/\n$/, '')}
                codeTagProps={{
                  className: styles['code-block__block'],
                }}
                language={match[1]}
                PreTag="div"
                // override the type to match the declarations in RSH's built-in themes
                style={
                  theme as { [key: string]: React.CSSProperties } | undefined
                }
                wrapLongLines
              />
            ) : (
              <code {...rest} className={className}>
                {children}
              </code>
            );
          },
        }}
      >
        {composedCodeSnippet}
      </Markdown>
      {copyStyle && (
        <div className={styles['code-block__copy']}>
          <Button
            aria-label="Copy this code block"
            data-testid="copy-button"
            icon={
              copyStyle === 'icon'
                ? hasCopied
                  ? 'check'
                  : copyIcon
                : undefined
            }
            iconLayout={copyStyle === 'icon' ? 'icon-only' : undefined}
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(children);
                copyStyle === 'icon'
                  ? setHasCopied(true)
                  : setCopyButtonText('Copied!');

                delay(() => {
                  copyStyle === 'icon'
                    ? setHasCopied(false)
                    : setCopyButtonText('Copy');
                }, 3000);
              } catch (error) {
                console.error(error);
              }
            }}
            rank="secondary"
            size="md"
          >
            {copyStyle === 'text' ? copyButtonText : undefined}
          </Button>
        </div>
      )}
    </div>
  );
};

CodeBlock.displayName = 'CodeBlock';
