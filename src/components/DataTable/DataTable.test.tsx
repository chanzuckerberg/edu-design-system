import { generateSnapshots } from '@chanzuckerberg/story-utils';
import { composeStories } from '@storybook/react-vite';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import React from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { DataTable } from './DataTable';
import * as stories from './DataTable.stories';
import type { StoryFile } from '../../../.storybook/utility-types';
import { utils as DataTableUtils } from '../../components/DataTable';
import styles from './DataTable.module.css';

const { Sortable } = composeStories(stories);

describe('<DataTable />', () => {
  generateSnapshots(stories as StoryFile);

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  describe('HeaderCell', () => {
    it('labels the sort button by the next sort direction', async () => {
      const user = userEvent.setup();
      const onSortClick = vi.fn();
      const { rerender } = render(
        <DataTable.HeaderCell isSortable onSortClick={onSortClick}>
          Name
        </DataTable.HeaderCell>,
      );

      await user.click(screen.getByRole('button', { name: 'Sort Ascending' }));
      expect(onSortClick).toHaveBeenCalledTimes(1);

      rerender(
        <DataTable.HeaderCell isSortable sortDirection="ascending">
          Name
        </DataTable.HeaderCell>,
      );
      expect(
        screen.getByRole('button', { name: 'Sort Descending' }),
      ).toBeInTheDocument();

      rerender(
        <DataTable.HeaderCell isSortable sortDirection="descending">
          Name
        </DataTable.HeaderCell>,
      );
      expect(
        screen.getByRole('button', { name: 'Remove sort' }),
      ).toBeInTheDocument();
    });

    it('hides the sort glyph until hover or focus when unsorted', () => {
      const { rerender } = render(
        <DataTable.HeaderCell isSortable>Name</DataTable.HeaderCell>,
      );
      expect(
        screen.getByRole('button', { name: 'Sort Ascending' }),
      ).toHaveClass(styles['data-table__sort-button--unsorted']);

      rerender(
        <DataTable.HeaderCell isSortable sortDirection="ascending">
          Name
        </DataTable.HeaderCell>,
      );
      expect(
        screen.getByRole('button', { name: 'Sort Descending' }),
      ).not.toHaveClass(styles['data-table__sort-button--unsorted']);

      rerender(
        <DataTable.HeaderCell isSortable sortDirection="descending">
          Name
        </DataTable.HeaderCell>,
      );
      expect(
        screen.getByRole('button', { name: 'Remove sort' }),
      ).not.toHaveClass(styles['data-table__sort-button--unsorted']);
    });

    it('shows a sort glyph only on the sorted column in the Sortable story', async () => {
      const user = userEvent.setup();
      render(<Sortable />);

      const unsortedClass = styles['data-table__sort-button--unsorted'];
      expect(
        screen.getByRole('button', { name: 'Sort Descending' }),
      ).not.toHaveClass(unsortedClass);
      const unsorted = screen.getAllByRole('button', {
        name: 'Sort Ascending',
      });
      expect(unsorted).toHaveLength(2);
      unsorted.forEach((button) => expect(button).toHaveClass(unsortedClass));

      // Sorting another column moves the glyph to it
      await user.click(unsorted[0]);
      expect(unsorted[0]).toHaveAccessibleName('Sort Descending');
      expect(unsorted[0]).not.toHaveClass(unsortedClass);
      expect(
        screen.getAllByRole('button', { name: 'Sort Ascending' }),
      ).toHaveLength(2);
      screen
        .getAllByRole('button', { name: 'Sort Ascending' })
        .forEach((button) => expect(button).toHaveClass(unsortedClass));
    });

    it('adds a column to the sort on shift-click in the Sortable story', async () => {
      const user = userEvent.setup();
      render(<Sortable />);

      const [lastName] = screen.getAllByRole('button', {
        name: 'Sort Ascending',
      });
      await user.keyboard('{Shift>}');
      await user.click(lastName);
      await user.keyboard('{/Shift}');

      // First Name keeps its sort, and Last Name joins it
      const sorted = screen.getAllByRole('button', { name: 'Sort Descending' });
      expect(sorted).toHaveLength(2);
      expect(sorted).toContain(lastName);
      sorted.forEach((button) =>
        expect(button).not.toHaveClass(
          styles['data-table__sort-button--unsorted'],
        ),
      );
    });

    it('renders a sub-label without a label', () => {
      render(<DataTable.HeaderCell subLabel="Given Name" />);

      expect(screen.getByText('Given Name')).toBeInTheDocument();
    });
  });

  describe('DataCell', () => {
    it('renders a sub-label without a label', () => {
      render(
        <DataTable.DataCell subLabel="Last visited">
          {undefined}
        </DataTable.DataCell>,
      );

      expect(screen.getByText('Last visited')).toBeInTheDocument();
    });
  });

  describe('StatusCell', () => {
    it('uses a smaller status icon in small tables', () => {
      render(
        <DataTable size="sm">
          <DataTable.StatusCell data-testid="status" status="critical" />
        </DataTable>,
      );

      const icon = screen.getByTestId('status').querySelector('svg');
      expect(icon).toHaveAttribute('width', '16px');
    });

    it('uses a full-size status icon in default tables', () => {
      render(
        <DataTable>
          <DataTable.StatusCell data-testid="status" status="critical" />
        </DataTable>,
      );

      const icon = screen.getByTestId('status').querySelector('svg');
      expect(icon).toHaveAttribute('width', '24px');
    });
  });

  describe('Row', () => {
    it('describes the row status and marks selected rows', () => {
      render(
        <table>
          <tbody>
            <DataTable.Row isSelected status="warning">
              <td>Cell</td>
            </DataTable.Row>
          </tbody>
        </table>,
      );

      const row = screen.getByRole('row', {
        name: 'This table row has a warning status',
      });
      expect(row).toHaveClass(styles['data-table__row--is-selected']);
    });
  });

  describe('captions', () => {
    type Person = { firstName: string };
    const columnHelper = DataTableUtils.createColumnHelper<Person>();

    const CaptionTable = (props: { caption?: string; subCaption?: string }) => {
      const table = DataTableUtils.useReactTable({
        data: [{ firstName: 'Tanner' }],
        columns: [columnHelper.accessor('firstName', {})],
        getCoreRowModel: DataTableUtils.getCoreRowModel(),
      });
      return <DataTable {...props} table={table} />;
    };

    it('builds the accessible caption from the caption alone', () => {
      render(<CaptionTable caption="People" />);

      expect(
        screen.getByRole('table', { name: 'People:' }),
      ).toBeInTheDocument();
    });

    it('builds the accessible caption from the sub-caption alone', () => {
      render(<CaptionTable subCaption="Everyone we know" />);

      expect(
        screen.getByRole('table', { name: 'Everyone we know' }),
      ).toBeInTheDocument();
    });
  });

  describe('grouped rows with pinned columns', () => {
    type Wine = { name: string; country?: string; wines?: Wine[] };
    const columnHelper = DataTableUtils.createColumnHelper<Wine>();

    const GroupedTable = () => {
      const table = DataTableUtils.useReactTable({
        data: [
          {
            name: 'Reds',
            wines: [
              { name: 'Merlot', country: 'France' },
              { name: 'Chianti', country: 'Italy' },
            ],
          },
        ],
        columns: [
          columnHelper.accessor('name', { header: 'Name' }),
          columnHelper.group({
            id: 'origin',
            header: 'Origin',
            columns: [columnHelper.accessor('country', { header: 'Country' })],
          }),
        ],
        getSubRows: (row) => row.wines,
        getCoreRowModel: DataTableUtils.getCoreRowModel(),
        getExpandedRowModel: DataTableUtils.getExpandedRowModel(),
        initialState: { columnPinning: { left: ['name'] } },
      });
      return <DataTable table={table} />;
    };

    it('pins leaf row cells and leaves placeholder headers empty', () => {
      render(<GroupedTable />);

      const pinnedCell = screen.getByRole('cell', { name: 'Merlot' });
      expect(pinnedCell).toHaveClass(styles['data-table--column-is-pinned']);
      expect(pinnedCell).toHaveStyle({ left: '0px' });
      expect(screen.getByRole('cell', { name: 'France' })).not.toHaveClass(
        styles['data-table--column-is-pinned'],
      );

      // "Name" has no parent group, so its top-level header is a placeholder
      const [groupHeaderRow] = screen.getAllByRole('row');
      const groupHeaders = groupHeaderRow.querySelectorAll('th');
      expect(groupHeaders[0]).toBeEmptyDOMElement();
      expect(groupHeaders[1]).toHaveTextContent('Origin');
    });
  });

  describe('sticky header', () => {
    const observe = vi.fn();
    const unobserve = vi.fn();
    let intersectionCallback: IntersectionObserverCallback;

    const stubIntersectionObserver = () => {
      vi.stubGlobal(
        'IntersectionObserver',
        vi.fn(function (callback: IntersectionObserverCallback) {
          intersectionCallback = callback;
          return { observe, unobserve };
        }),
      );
    };

    it('marks the header as pinned once it clips the top of the viewport', () => {
      stubIntersectionObserver();
      const { unmount } = render(
        <DataTable>
          <DataTable.Table>
            <DataTable.Header>
              <DataTable.Row>
                <th>Name</th>
              </DataTable.Row>
            </DataTable.Header>
          </DataTable.Table>
        </DataTable>,
      );

      const thead = screen.getAllByRole('rowgroup')[0];
      expect(observe).toHaveBeenCalledWith(thead);

      const notify = (intersectionRatio: number) =>
        intersectionCallback(
          [
            {
              target: thead,
              intersectionRatio,
            } as unknown as IntersectionObserverEntry,
          ],
          {} as IntersectionObserver,
        );

      notify(0.5);
      expect(thead).toHaveClass(styles['data-table--row-is-pinned']);
      notify(1);
      expect(thead).not.toHaveClass(styles['data-table--row-is-pinned']);

      unmount();
      expect(unobserve).toHaveBeenCalledWith(thead);
    });

    it('skips observing tables without a header', () => {
      stubIntersectionObserver();
      observe.mockClear();
      unobserve.mockClear();

      const { unmount } = render(
        <DataTable>
          <DataTable.Table>
            <tbody>
              <DataTable.Row>
                <td>Cell</td>
              </DataTable.Row>
            </tbody>
          </DataTable.Table>
        </DataTable>,
      );
      unmount();

      expect(observe).not.toHaveBeenCalled();
      expect(unobserve).not.toHaveBeenCalled();
    });
  });
});
