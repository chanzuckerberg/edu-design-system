import { flexRender, type Table } from '@tanstack/react-table';
import clsx from 'clsx';
import React, {
  useEffect,
  createContext,
  useContext,
  type ReactNode,
} from 'react';

import type { IconOrContent } from '../../util/utility-types';
import type { EDSBase, Size, Status, Align } from '../../util/variant-types';

import Button, { type ButtonProps } from '../Button';
import ButtonGroup from '../ButtonGroup';
import { hasSlotContent, IconSlot, useSemanticIcon } from '../Icon';
import InputField from '../InputField';
import Text from '../Text';

import styles from './DataTable.module.css';

export type DataTableProps<T = unknown> = EDSBase & {
  // Component API
  /**
   * Collection of buttons/menus to control the table contents
   */
  actions?: React.ReactNode;
  /**
   * Set whether the table has interactive rows
   *
   * **Default is `false`**.
   */
  isInteractive?: boolean;
  /**
   * Data table controller for rendering the contents of the table
   *
   * See Doc.s: https://tanstack.com/table/latest/docs/framework/react/guide/table-state
   */
  table?: Table<T>;
  /**
   * Classes to add to the table to control height, width, and other non-stylistic behaviors
   */
  tableClassName?: string;
  /**
   * Method to call when content is entered into the search field. Also causes the field
   * to appear.
   * @returns void
   */
  onSearchChange?: () => void;
  // Design API
  /**
   * Main caption text to use for the table. Will show a visible title, and add text for
   * the accessible caption within the table.
   */
  caption?: string;
  /**
   * Controls whether the table allows rows for a status color/icon treatment.
   */
  isStatusEligible?: boolean;
  /**
   * Controls the treatment of alternating rows in the table.
   *
   * **Default is `"striped"`**.
   */
  rowStyle?: 'striped' | 'lined';
  /**
   * Size of the padding for the table
   *
   * **Default is `"md"`**.
   */
  size?: Extract<Size, 'sm' | 'md'>;
  /**
   * Sub-caption text to use for the table. This text should be used with `caption` and is not
   * meant to be standalone.
   */
  subCaption?: string;
  /**
   * Controls the treatment of the table container.
   *
   * **Default is `"basic"`**.
   */
  tableStyle?: 'basic' | 'border';
};

export type DataTableTableProps = EDSBase &
  Pick<DataTableProps, 'size' | 'tableStyle' | 'tableClassName' | 'rowStyle'>;

export type DataTableRowProps = Pick<EDSBase, 'children' | 'className'> &
  StatusColumn & {
    'aria-label'?: string;
    isInteractive?: boolean;
    isSelected?: boolean;
  };

export type DataTableHeaderCellProps = EDSBase & {
  // Component API
  /**
   * Handler for clicking on the individual column header sort buttons.
   */
  onSortClick?: React.MouseEventHandler;
  // Design API
  /**
   * Determines the edge alignment of content within the cell
   */
  alignment?: Extract<Align, 'leading' | 'trailing'>;
  /**
   * Whether the cell has a divider between adjacent cells
   */
  hasHorizontalDivider?: boolean;
  /**
   * Marks the header cell as sortable (used in conjunction with `sortDirection`)
   */
  isSortable?: boolean;
  /**
   * Content that prefixes the cell text. Pass an EDS icon name to render a decorative
   * icon, or a node to render it as-is.
   */
  leadingContent?: IconOrContent;
  /**
   * SubLabel to use next to table cell text content
   *
   * ----
   *
   * **Note**: Will warn when used in the wrong context
   */
  subLabel?: ReactNode;
  /**
   * The direction to apply to the icon (for visual treatment)
   *
   * **Default is `"default"`**.
   */
  sortDirection?: DataTableSortDirection;
};

// Used to augment the data model shown in the table with a provided status column type
type StatusColumn = {
  status?: Extract<Status, 'critical' | 'favorable' | 'warning'>;
};

export const SORT_DIRECTION = {
  ascending: 'ascending',
  descending: 'descending',
  default: 'default',
};

export type DataTableSortDirection = keyof typeof SORT_DIRECTION;

export type DataTableDataCellProps = DataTableHeaderCellProps & {
  children: React.ReactNode;
};

export type DataTableStatusCellProps = StatusColumn & {
  'aria-label'?: string;
};

export type DataTableWithStatus<S> = S & StatusColumn;

const DataTableContext = createContext<Pick<DataTableProps, 'size'>>({
  size: 'md',
});

/**
 * ## Usage
 *
 * | Type/Use | Description | Example |
 * |----------|-------------|---------|
 * | Basic | Simple table layout with rows and columns; no interactivity. | Static reports. Read-only data display. |
 * | Selectable rows | Allows row selection via checkboxes or row click. | Bulk actions. Item management. |
 * | Editable | Inline cell or row editing capabilities. | Spreadsheet-like tools. Admin controls. |
 * | Expandable rows | Rows can expand to show nested or detailed data. | Order summaries. Transaction breakdowns. |
 * | Column customization | Users can show/hide or reorder columns. | Power-user features. Data-heavy interfaces. |
 * | Loading & empty states | Shows skeletons or messaging when data is loading or unavailable. | Dynamic data tables. |
 *
 * ### Best Practices
 *
 * * Use small tables for compact density or size-constrained containers like modals; use medium tables to balance density and whitespace.
 * * Use lined tables for static data and striped tables for data entered by users.
 * * Use section headers to organize data when there are 2 or more categories.
 * * Use column dividers only when they enhance clarity.
 * * When `isSortable`, sort by the leading (leftmost) column by default.
 * * Make sure to only use stable data references for columns/data passed to `useReactTable`: see Resources below.
 *
 * ## Interaction
 *
 * Tables scroll horizontally when their width exceeds the available space, and vertically when a
 * height is set; the first column is sticky by default. Sortable column headers reveal a sort
 * indicator on hover and toggle between ascending and descending on click, with only one column
 * sorted at a time. On touch devices, which can't hover, unsorted columns always show their sort
 * indicator so the control stays discoverable. When selectable, a leading column of checkboxes
 * is added; the header checkbox selects or deselects all rows and shows an indeterminate state
 * for partial selections. Action cells sit on the trailing edge, contain no more than three
 * (typically tertiary, icon-only) buttons, and are shown on hover by default.
 *
 * ## Content & Accessibility
 *
 * ### Do's
 *
 * * Write headers that are informative, descriptive, concise, and scannable, 1–3 words ("Last updated", not "Date this was last updated").
 * * Include units of measurement in headers so they aren't repeated throughout the columns ("Size (MB)", then "12" in each cell).
 * * Use sentence case for headers and columns, and be consistent with decimals ("Pass rate", with "92.0%" and "87.5%", not "92%" and "87.5%").
 * * Wrap important content and truncate secondary information (wrap the project name; truncate a long description).
 * * Use clear, descriptive headers and a meaningful title so screen readers can navigate the table (table title "Files in this project").
 * * When the table is empty, say why and what to do ("No files yet. Upload one to get started.").
 * * When filters or a search leave no rows, say what was searched and how to get back ("No files match 'budget.' Clear filters to see all 24.").
 *
 * ### Don'ts
 *
 * * Don't use tables for layout (a two-column table just to place a form next to an image).
 * * Don't include blank rows or columns; adjust row and column spacing instead (an empty spacer row).
 * * Don't use color as the only means of conveying meaning (a red cell also says "Failed").
 * * Don't use end punctuation on headers ("Status", not "Status:").
 * * Don't leave a cell blank when there's no value; show the same short value everywhere ("None" in every empty "Owner" cell).
 *
 * ### Resources
 *
 * * https://tanstack.com/table/latest
 * * https://tanstack.com/table/latest/docs/faq
 */
export function DataTable<T>({
  actions,
  children,
  className,
  caption,
  isInteractive = false,
  isStatusEligible,
  onSearchChange,
  rowStyle = 'striped',
  size = 'md',
  subCaption,
  table,
  tableClassName,
  tableStyle = 'basic',
  ...rest
}: DataTableProps<T>) {
  const componentClassName = clsx(styles['data-table'], className);
  /**
   * to handle (sub-)caption, render outside the table, but put the combined text in
   * <caption>, and set to hidden in css. that way you can control the layout of the combined
   * header, search field, and actions, and preserve accessibility.
   */
  return (
    <DataTableContext.Provider value={{ size }}>
      <div className={componentClassName} {...rest}>
        {(caption || subCaption || onSearchChange || actions) && (
          <div
            className={clsx(
              styles['data-table__caption-container'],
              size && styles[`data-table--size-${size}`],
              isStatusEligible && styles['data-table--status-eligible'],
            )}
          >
            {(caption || subCaption) && (
              <div className={styles['data-table__caption-text']}>
                {caption && (
                  <Text
                    aria-hidden="true"
                    as="div"
                    className={styles['data-table__caption']}
                    preset={size === 'md' ? 'title-lg' : 'title-md'}
                  >
                    {caption}
                  </Text>
                )}
                {subCaption && (
                  <Text
                    aria-hidden="true"
                    as="div"
                    className={styles['data-table__subCaption']}
                    preset={size === 'md' ? 'body-md' : 'body-sm'}
                  >
                    {subCaption}
                  </Text>
                )}
              </div>
            )}
            {onSearchChange && (
              <div className={styles['data-table__search']}>
                <DataTableSearch />
              </div>
            )}
            {actions && (
              <div>
                <DataTableActions>{actions}</DataTableActions>
              </div>
            )}
          </div>
        )}
        {/* Provide an escape hatch for specifying all aspects of a table using `children` and Sub-components directly */}
        {children ?? (
          <DataTableTable
            className={tableClassName}
            rowStyle={rowStyle}
            size={size}
            tableStyle={tableStyle}
          >
            {(caption || subCaption) && (
              <caption className={styles['data-table__aria-caption']}>
                {`${caption ? caption + ': ' : ''}${subCaption ?? ''}`}
              </caption>
            )}
            <DataTableHeader>
              {table?.getHeaderGroups().map((headerGroup) => (
                <DataTableRow key={headerGroup.id}>
                  {headerGroup.headers.map((header) => {
                    const columnWidth =
                      header.getSize() !== 150
                        ? `${header.getSize()}px`
                        : undefined;

                    const headerClassNames = clsx(
                      styles['data-table__header-cell-container'],
                      header.column.getIsPinned() === 'left' &&
                        styles['data-table--column-is-pinned'],
                    );
                    return (
                      <th
                        className={headerClassNames}
                        colSpan={header.colSpan}
                        key={header.id}
                        style={{
                          width: columnWidth,
                          left:
                            header.column.getIsPinned() === 'left'
                              ? `${header.column.getStart('left')}px`
                              : undefined,
                        }}
                      >
                        {header.isPlaceholder
                          ? null
                          : flexRender(
                              header.column.columnDef.header,
                              header.getContext(),
                            )}
                      </th>
                    );
                  })}
                </DataTableRow>
              ))}
            </DataTableHeader>
            <tbody>
              {table?.getRowModel().rows.map((row) => {
                return (
                  <React.Fragment key={row.id}>
                    {row.getCanExpand() ? (
                      <>
                        <DataTableGroupRow
                          colSpan={3}
                          title={String(row.getAllCells()[0].renderValue())}
                        />
                        {row.getLeafRows().map((row) => (
                          <DataTableRow key={row.id}>
                            {row.getVisibleCells().map((cell) => {
                              const cellClassNames = clsx(
                                styles['data-table__cell-container'],
                                cell.column.getIsPinned() === 'left' &&
                                  styles['data-table--column-is-pinned'],
                              );
                              return (
                                <td
                                  className={cellClassNames}
                                  key={cell.id}
                                  style={{
                                    left:
                                      cell.column.getIsPinned() === 'left'
                                        ? `${cell.column.getStart('left')}px`
                                        : undefined,
                                  }}
                                >
                                  {flexRender(
                                    cell.column.columnDef.cell,
                                    cell.getContext(),
                                  )}
                                </td>
                              );
                            })}
                          </DataTableRow>
                        ))}
                      </>
                    ) : (
                      <DataTableRow
                        isInteractive={isInteractive}
                        isSelected={row.getIsSelected()}
                        status={
                          isStatusEligible ? row.getValue('status') : undefined
                        }
                      >
                        {row.getVisibleCells().map((cell) => {
                          const cellClassNames = clsx(
                            styles['data-table__cell-container'],
                            cell.column.getIsPinned() === 'left' &&
                              styles['data-table--column-is-pinned'],
                          );
                          return (
                            <td
                              className={cellClassNames}
                              key={cell.id}
                              style={{
                                left:
                                  cell.column.getIsPinned() === 'left'
                                    ? `${cell.column.getStart('left')}px`
                                    : undefined,
                              }}
                            >
                              {flexRender(
                                cell.column.columnDef.cell,
                                cell.getContext(),
                              )}
                            </td>
                          );
                        })}
                      </DataTableRow>
                    )}
                  </React.Fragment>
                );
              })}
            </tbody>
          </DataTableTable>
        )}
      </div>
    </DataTableContext.Provider>
  );
}

//
// Named sub-components that apply styles
//

/**
 * Sort button utilities
 */
function sortAttrs(
  sort: DataTableSortDirection,
): Pick<ButtonProps, 'aria-label' | 'icon'> {
  switch (sort) {
    case SORT_DIRECTION.ascending:
      return {
        'aria-label': 'Sort Descending',
        icon: 'arrow-up',
      };
    case SORT_DIRECTION.descending:
      return {
        'aria-label': 'Remove sort',
        icon: 'arrow-down',
      };
    case SORT_DIRECTION.default:
    default:
      // Unsorted columns preview the next direction, hidden until hover or focus
      return {
        'aria-label': 'Sort Ascending',
        icon: 'arrow-up',
      };
  }
}

export const DataTableHeaderCell = ({
  alignment,
  children,
  className,
  hasHorizontalDivider,
  isSortable,
  leadingContent,
  sortDirection = 'default',
  onSortClick,
  subLabel,
  ...rest
}: DataTableHeaderCellProps) => (
  <Text
    as="div"
    className={clsx(
      styles['data-table__header-cell'],
      alignment && styles[`data-table__cell--alignment-${alignment}`],
      hasHorizontalDivider &&
        styles['data-table__cell--has-horizontal-divider'],
    )}
    {...rest}
  >
    {hasSlotContent(leadingContent) && (
      <IconSlot
        as="div"
        className={styles['data-cell__cell--leading-content']}
        content={leadingContent}
        size="16px"
      />
    )}
    {(children || subLabel) && (
      <div className={clsx(className, styles['data-table__cell-text'])}>
        <Text as="div" preset="title-xs">
          {children}
        </Text>
        {subLabel && (
          <Text
            as="span"
            className={styles['data-table__cell-subLabel']}
            preset="body-xs"
          >
            {subLabel}
          </Text>
        )}
      </div>
    )}
    {isSortable && sortDirection && (
      <Button
        className={clsx(
          sortDirection === SORT_DIRECTION.default &&
            styles['data-table__sort-button--unsorted'],
        )}
        iconLayout="icon-only"
        onClick={onSortClick}
        rank="tertiary"
        size="md"
        {...sortAttrs(sortDirection)}
      />
    )}
  </Text>
);

export const DataTableDataCell = ({
  alignment = 'leading',
  children,
  className,
  hasHorizontalDivider,
  leadingContent,
  subLabel,
  ...rest
}: DataTableDataCellProps) => {
  const dataCellClassName = clsx(
    styles['data-table__cell'],
    alignment && styles[`data-table__cell--alignment-${alignment}`],
    hasHorizontalDivider && styles['data-table__cell--has-horizontal-divider'],
  );
  return (
    <div className={dataCellClassName} {...rest}>
      {hasSlotContent(leadingContent) && (
        <IconSlot
          as="div"
          className={styles['data-cell__cell--leading-content']}
          content={leadingContent}
          size="16px"
        />
      )}
      {(children || subLabel) && (
        <div className={clsx(className, styles['data-table__cell-text'])}>
          {children}
          {subLabel && (
            <span className={styles['data-table__cell-subLabel']}>
              {subLabel}
            </span>
          )}
        </div>
      )}
    </div>
  );
};

export const DataTableStatusHeaderCell = ({
  'aria-label': ariaLabel,
  status,
  ...rest
}: DataTableStatusCellProps) => {
  return (
    <div className={styles['data-table__status-header-cell']} {...rest}>
      Status Column
    </div>
  );
};

export const DataTableStatusCell = ({
  'aria-label': ariaLabel,
  status,
  ...rest
}: DataTableStatusCellProps) => {
  const statusCellClassName = clsx(
    styles['data-table__status-cell'],
    status && styles[`data-table--status-${status}`],
  );

  const { size } = useContext(DataTableContext);

  // The status icon is semantic, and the same glyph a notification shows for that status,
  // so it comes from `IconProvider` rather than from a map of its own.
  const statusIcon = useSemanticIcon(status);

  return (
    <div className={statusCellClassName} {...rest}>
      {status && hasSlotContent(statusIcon) && (
        <IconSlot
          content={statusIcon}
          purpose="decorative"
          size={size === 'sm' ? '16px' : '24px'}
        />
      )}
    </div>
  );
};

export const DataTableTable = ({
  children,
  tableClassName,
  tableStyle,
  rowStyle,
  size,
}: DataTableTableProps) => {
  const tableClassNames = clsx(
    tableClassName,
    styles['data-table__table'],
    tableStyle && styles[`data-table--tableStyle-${tableStyle}`],
    rowStyle && styles[`data-table--rowStyle-${rowStyle}`],
    size && styles[`data-table--size-${size}`],
  );

  useEffect(() => {
    /**
     * Here, we set up a selector on the header of a table, and look for it to start
     * clipping off the top edge of its visible area. Once it does the observer will trigger
     * causing the state class to be added / removed (depending on the intersection value).
     *
     * We use the generated class names from the module for both the trigger and whats toggled
     */
    let observer: IntersectionObserver;
    let el: Element | null;
    function triggerEffect() {
      el = document.querySelector(`.${styles['data-table__table']} thead`);
      if (el && typeof window !== 'undefined') {
        observer = new IntersectionObserver(
          ([event]) => {
            return event.target.classList.toggle(
              styles['data-table--row-is-pinned'],
              event.intersectionRatio < 1,
            );
          },

          { threshold: [1] },
        );

        observer.observe(el);
      }
    }
    triggerEffect();

    return () => {
      if (el) {
        observer.unobserve(el);
      }
    };
  }, []);

  return <table className={tableClassNames}>{children}</table>;
};

export const DataTableHeader = ({
  children,
  ...rest
}: Pick<EDSBase, 'children'>) => {
  return (
    <thead {...rest} className={styles['data-table__header-row']}>
      {children}
    </thead>
  );
};

export const DataTableRow = ({
  'aria-label': ariaLabel,
  children,
  className,
  isInteractive,
  isSelected,
  status,
  ...rest
}: DataTableRowProps) => {
  const componnentClassName = clsx(
    className,
    styles['data-table__row'],
    isInteractive && styles['data-table__row--is-interactive'],
    isSelected && styles['data-table__row--is-selected'],
    status && styles[`data-table--status-${status}`],
  );

  const rowA11yDesc =
    ariaLabel ||
    (status &&
      {
        favorable: 'This table row has a favorable status',
        critical: 'This table row has a critical status',
        warning: 'This table row has a warning status',
      }[status]);

  return (
    <tr aria-label={rowA11yDesc} className={componnentClassName} {...rest}>
      {children}
    </tr>
  );
};

export const DataTableGroupRow = ({
  colSpan,
  title,
}: {
  title: string;
  colSpan: number;
}) => {
  return (
    <tr>
      <td className={styles['data-table__group-row']} colSpan={colSpan}>
        <Text as="span" preset="label-sm">
          {title}
        </Text>
      </td>
    </tr>
  );
};

/**
 * For future development
 */
const DataTableSearch = () => {
  return (
    <InputField
      aria-label="search"
      disabled
      leadingContent="search"
      placeholder="Search..."
      type="search"
    />
  );
};

const DataTableActions = ({ children }: Pick<EDSBase, 'children'>) => {
  return <ButtonGroup>{children}</ButtonGroup>;
};

// Assemble composed component with re-exported sub-components
DataTable.displayName = 'DataTable';
DataTableSearch.displayName = 'DataTable.Search';
DataTableActions.displayName = 'DataTable.Actions';
DataTableTable.displayName = 'DataTable.Table';
DataTableHeader.displayName = 'DataTable.Header';
DataTableRow.displayName = 'DataTable.Row';
DataTableGroupRow.displayName = 'DataTable.GroupRow';
DataTableHeaderCell.displayName = 'DataTable.HeaderCell';
DataTableDataCell.displayName = 'DataTable.DataCell';
DataTableStatusCell.displayName = 'DataTable.StatusCell';
DataTableStatusHeaderCell.displayName = 'DataTable.StatusHeaderCell';
DataTable.Search = DataTableSearch;
DataTable.Actions = DataTableActions;
DataTable.Table = DataTableTable;
DataTable.Header = DataTableHeader;
DataTable.Row = DataTableRow;
DataTable.GroupRow = DataTableGroupRow;
DataTable.HeaderCell = DataTableHeaderCell;
DataTable.DataCell = DataTableDataCell;

// Special Cell Sub-types and data
DataTable.StatusCell = DataTableStatusCell;
DataTable.StatusHeaderCell = DataTableStatusHeaderCell;
DataTable.__StatusColumnId__ = 'status' as const;
DataTable.SORT_DIRECTION = SORT_DIRECTION;
