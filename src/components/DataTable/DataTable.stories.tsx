import type { StoryObj, Meta } from '@storybook/react-vite' with {
  'resolution-mode': 'import',
};

import React from 'react';

import {
  DataTable,
  type DataTableProps,
  type DataTableSortDirection,
  type DataTableWithStatus,
} from './DataTable';

// We import all of the utilities from tanstack here, and this can contain other custom utilities
import { utils as DataTableUtils } from '../../components/DataTable';

import FpoBlock from '../../storyUtils/FpoBlock';
import { alternativeSemanticIcons } from '../../storyUtils/semanticIconOverrides';
import { themeModes, viewportModes } from '../../util/modes';
import { chromaticViewports } from '../../util/viewports';
import Button from '../Button';
import Checkbox from '../Checkbox';
import { IconProvider } from '../Icon';
import Menu from '../Menu';

export default {
  title: 'Components/DataTable',
  component: DataTable,
  parameters: {
    docs: {
      subtitle:
        'Tables display and organize data in a structured format. They include customizations for size, style, interactivity, and data presentation.',
    },
    chromatic: {
      modes: {
        ...themeModes,
      },
    },
  },
  argTypes: {
    actions: {
      control: false,
    },
    children: {
      control: false,
    },
  },
  tags: ['autodocs', 'version:3.0.1'],
} as Meta<Args>;

type Args = DataTableProps;

// Specifying an example data type for the rows of a table
// This column is used for tables that are eligible for status
type Person = DataTableWithStatus<{
  firstName: string;
  lastName: string;
  age: number;
  visits: number;
  progress: number;
}>;

// Specifying the example (static) data for the table to use with tanstack primitives
// Note: Only use stable data references to prevent infinite loops during render. See https://tanstack.com/table/latest/docs/faq
const defaultData: Person[] = [
  {
    firstName: 'Joe',
    lastName: 'Dirte',
    age: 45,
    visits: 20,
    progress: 10,
  },
  {
    firstName: 'Tandy',
    lastName: 'Miller',
    age: 40,
    visits: 40,
    progress: 80,
    status: 'warning',
  },
  {
    firstName: 'Tanner',
    lastName: 'Lindsey',
    age: 24,
    visits: 100,
    progress: 50,
  },
  {
    firstName: 'Joe',
    lastName: 'Dirte',
    age: 45,
    visits: 20,
    progress: 10,
    status: 'critical',
  },
  {
    firstName: 'Tandy',
    lastName: 'Miller',
    age: 40,
    visits: 40,
    progress: 80,
  },
  {
    firstName: 'Tanner',
    lastName: 'Lindsey',
    age: 24,
    visits: 100,
    progress: 50,
  },
  {
    firstName: 'Joe',
    lastName: 'Dirte',
    age: 45,
    visits: 20,
    progress: 10,
    status: 'favorable',
  },
  {
    firstName: 'Tandy',
    lastName: 'Miller',
    age: 40,
    visits: 40,
    progress: 80,
  },
  {
    firstName: 'Tanner',
    lastName: 'Lindsey',
    age: 24,
    visits: 100,
    progress: 50,
  },
  {
    firstName: 'Joe',
    lastName: 'Dirte',
    age: 45,
    visits: 20,
    progress: 10,
  },
  {
    firstName: 'Tandy',
    lastName: 'Miller',
    age: 40,
    visits: 40,
    progress: 80,
  },
  {
    firstName: 'Tanner',
    lastName: 'Lindsey',
    age: 24,
    visits: 100,
    progress: 50,
  },
];

// We generate a helper object to generate the display columns and use the type for the structure
const columnHelper = DataTableUtils.createColumnHelper<Person>();

// TODO: how to make the data type apply the correct alignment and other UI props
const columns = [
  columnHelper.accessor('firstName', {
    header: () => (
      <DataTable.HeaderCell sortDirection="ascending" subLabel="Given Name">
        First Name
      </DataTable.HeaderCell>
    ),
    cell: (info) => <DataTable.DataCell>{info.getValue()}</DataTable.DataCell>,
  }),
  columnHelper.accessor((row) => row.lastName, {
    id: 'lastName',
    header: () => (
      <DataTable.HeaderCell subLabel="Surname">Last Name</DataTable.HeaderCell>
    ),
    cell: (info) => <DataTable.DataCell>{info.getValue()}</DataTable.DataCell>,
  }),
  columnHelper.accessor('age', {
    header: () => (
      <DataTable.HeaderCell alignment="trailing">Age</DataTable.HeaderCell>
    ),
    cell: (info) => (
      <DataTable.DataCell alignment="trailing">
        {info.renderValue()}
      </DataTable.DataCell>
    ),
  }),
  columnHelper.accessor('visits', {
    header: () => (
      <DataTable.HeaderCell alignment="trailing">Visits</DataTable.HeaderCell>
    ),
    cell: (info) => (
      <DataTable.DataCell alignment="trailing">
        {info.renderValue()}
      </DataTable.DataCell>
    ),
  }),
  columnHelper.accessor('progress', {
    header: () => (
      <DataTable.HeaderCell alignment="trailing" subLabel='"Complete" is > 80%'>
        Profile Progress
      </DataTable.HeaderCell>
    ),
    cell: (info) => (
      <DataTable.DataCell
        alignment="trailing"
        subLabel={Number(info.renderValue()) >= 80 ? 'Complete' : 'Incomplete'}
      >
        {info.renderValue()}
      </DataTable.DataCell>
    ),
  }),
];

/**
 * Using the hooks provided by Tanstack's Table, you can control the dimensions and contents of the table.
 *
 * When specifying the cells, you can use `className` to control content controls like truncation or other customizations.
 */
export const Default: StoryObj<Args> = {
  args: {
    caption: 'Test table',
    subCaption: 'Additional Subcaption',
  },
  render: (args) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const table = DataTableUtils.useReactTable({
      data: defaultData,
      columns,
      getCoreRowModel: DataTableUtils.getCoreRowModel(),
    });

    return <DataTable {...args} table={table} />;
  },
};

const toSortDirection = (
  sort: false | DataTableUtils.SortDirection,
): DataTableSortDirection =>
  sort === 'asc' ? 'ascending' : sort === 'desc' ? 'descending' : 'default';

const sortableColumns = [
  columnHelper.accessor('firstName', {
    header: ({ column }) => (
      <DataTable.HeaderCell
        isSortable
        onSortClick={column.getToggleSortingHandler()}
        sortDirection={toSortDirection(column.getIsSorted())}
        subLabel="Given Name"
      >
        First Name
      </DataTable.HeaderCell>
    ),
    cell: (info) => <DataTable.DataCell>{info.getValue()}</DataTable.DataCell>,
  }),
  columnHelper.accessor((row) => row.lastName, {
    id: 'lastName',
    header: ({ column }) => (
      <DataTable.HeaderCell
        isSortable
        onSortClick={column.getToggleSortingHandler()}
        sortDirection={toSortDirection(column.getIsSorted())}
        subLabel="Surname"
      >
        Last Name
      </DataTable.HeaderCell>
    ),
    cell: (info) => <DataTable.DataCell>{info.getValue()}</DataTable.DataCell>,
  }),
  columnHelper.accessor('age', {
    header: ({ column }) => (
      <DataTable.HeaderCell
        alignment="trailing"
        isSortable
        onSortClick={column.getToggleSortingHandler()}
        sortDirection={toSortDirection(column.getIsSorted())}
      >
        Age
      </DataTable.HeaderCell>
    ),
    cell: (info) => (
      <DataTable.DataCell alignment="trailing">
        {info.renderValue()}
      </DataTable.DataCell>
    ),
  }),
];

/**
 * Sortable columns use `isSortable`, `sortDirection`, and `onSortClick`, here wired to Tanstack's
 * sorting state. Only the column controlling the sort shows a sort glyph; the other sortable
 * columns reveal theirs on hover or keyboard focus. On touch devices, which can't hover, every
 * sortable column shows its glyph. Clicking cycles ascending, descending, then unsorted.
 *
 * Shift-click a column to add it to the sort instead of replacing it (multi-sort, Tanstack's
 * default). Every column in the sort shows its glyph.
 */
export const Sortable: StoryObj<Args> = {
  args: {
    caption: 'Sortable table',
  },
  render: (args) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const table = DataTableUtils.useReactTable({
      data: defaultData,
      columns: sortableColumns,
      getCoreRowModel: DataTableUtils.getCoreRowModel(),
      getSortedRowModel: DataTableUtils.getSortedRowModel(),
      initialState: { sorting: [{ id: 'firstName', desc: false }] },
      // Always start at ascending, so the hover glyph matches the next sort
      sortDescFirst: false,
    });

    return <DataTable {...args} table={table} />;
  },
};

export const Responsive: StoryObj<Args> = {
  ...Default,
  parameters: {
    chromatic: {
      modes: {
        ...viewportModes(
          chromaticViewports.ipadMini,
          chromaticViewports.chromebook,
          chromaticViewports.googlePixel2,
        ),
      },
    },
  },
};

/**
 * `DataTable` can also have a different border style between cells.
 */
export const TableStyleBorder: StoryObj<Args> = {
  parameters: Default.parameters,
  args: {
    tableStyle: 'border',
  },
  render: (args) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [data] = React.useState(() => [...defaultData]);

    // eslint-disable-next-line react-hooks/rules-of-hooks
    const table = DataTableUtils.useReactTable({
      data,
      columns,
      getCoreRowModel: DataTableUtils.getCoreRowModel(),
    });

    return <DataTable {...args} table={table} />;
  },
};

/**
 * Note that `DataTable` can be nested within another scrollable container. in such cases, we want to make sure the [content box](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_display/Containing_block#identifying_the_containing_block) of the direct ancestor has no padding. If it does, this can lead to misplacement of a sticky header.
 *
 * Instead of using padding in the ancestor, use margins or a spacer element like an `<hr />` or `<div>`.
 */
export const DataTableInFullContentBox: StoryObj<Args> = {
  parameters: Default.parameters,
  args: {
    ...Default.args,
  },
  render: (args) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const table = DataTableUtils.useReactTable({
      data: defaultData,
      columns,
      getCoreRowModel: DataTableUtils.getCoreRowModel(),
    });

    // make the content area of the DIV scrollable for this test
    return (
      // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
      <div className="mt-spacing-size-8 h-[75vh] overflow-scroll" tabIndex={0}>
        <DataTable {...args} table={table} />
      </div>
    );
  },
};

/**
 * When using table size small, we have less padding on the cells and header
 *
 * **Note**: using `subLabel`s when `size` = `'sm'` is not allowed.
 */
export const TableSizeSm: StoryObj<Args> = {
  parameters: Default.parameters,
  args: {
    tableStyle: 'border',
    size: 'sm',
  },
  render: (args) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const table = DataTableUtils.useReactTable({
      data: defaultData,
      columns,
      getCoreRowModel: DataTableUtils.getCoreRowModel(),
    });

    return <DataTable {...args} table={table} />;
  },
};

export const RowStyleLined: StoryObj<Args> = {
  parameters: Default.parameters,
  args: {
    tableStyle: 'border',
    rowStyle: 'lined',
  },
  render: (args) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const table = DataTableUtils.useReactTable({
      data: defaultData,
      columns,
      getCoreRowModel: DataTableUtils.getCoreRowModel(),
    });

    return <DataTable {...args} table={table} />;
  },
};

/**
 * Implementation example of how to build selectable rows.
 *
 * For more information: https://tanstack.com/table/latest/docs/framework/react/examples/row-selection
 */
export const Selectable: StoryObj<Args> = {
  parameters: Default.parameters,
  args: {
    caption: 'Test table',
    subCaption: 'Additional Subcaption',
    isInteractive: true,
  },
  render: (args) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [rowSelection, setRowSelection] = React.useState({}); // TODO: demonstrate one is selected

    // TODO(docs): Why must `any` be passed as second type param to avoid `unknown`?
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const selectableColumns = React.useMemo<
      DataTableUtils.ColumnDef<Person, any>[]
    >(
      () => [
        {
          id: 'select',
          header: ({ table }) => (
            <DataTable.HeaderCell>
              <Checkbox
                {...{
                  checked: table.getIsAllRowsSelected(),
                  indeterminate: table.getIsSomeRowsSelected(),
                  onChange: table.getToggleAllRowsSelectedHandler(),
                  'aria-label': 'check',
                }}
              />
            </DataTable.HeaderCell>
          ),
          cell: ({ row }) => (
            <DataTable.DataCell>
              <Checkbox
                {...{
                  checked: row.getIsSelected(),
                  disabled: !row.getCanSelect(),
                  indeterminate: row.getIsSomeSelected(),
                  onChange: row.getToggleSelectedHandler(),
                  'aria-label': 'check',
                }}
              />
            </DataTable.DataCell>
          ),
          // Widths can be set on header cells (using pixels)
          // More information: https://tanstack.com/table/latest/docs/guide/column-sizing#column-widths
          // TODO(design): what is the column size for the selectable column
          size: 40,
        },
        columnHelper.accessor('firstName', {
          header: () => (
            <DataTable.HeaderCell
              leadingContent="person-add"
              sortDirection="ascending"
              subLabel="Given Name"
            >
              First Name
            </DataTable.HeaderCell>
          ),
          cell: (info) => (
            <DataTable.DataCell leadingContent="person-add">
              {info.getValue()}
            </DataTable.DataCell>
          ),
        }),
        columnHelper.accessor((row) => row.lastName, {
          id: 'lastName',
          header: () => (
            <DataTable.HeaderCell subLabel="Surname">
              Last Name
            </DataTable.HeaderCell>
          ),
          cell: (info) => (
            <DataTable.DataCell>{info.getValue()}</DataTable.DataCell>
          ),
        }),
        columnHelper.accessor('age', {
          header: () => (
            <DataTable.HeaderCell alignment="trailing">
              Age
            </DataTable.HeaderCell>
          ),
          cell: (info) => (
            <DataTable.DataCell alignment="trailing">
              {info.renderValue()}
            </DataTable.DataCell>
          ),
        }),
        columnHelper.accessor('visits', {
          header: () => (
            <DataTable.HeaderCell alignment="trailing">
              Visits
            </DataTable.HeaderCell>
          ),
          cell: (info) => (
            <DataTable.DataCell alignment="trailing">
              {info.renderValue()}
            </DataTable.DataCell>
          ),
        }),
        columnHelper.accessor('progress', {
          header: () => (
            <DataTable.HeaderCell
              alignment="trailing"
              subLabel='"Complete" is > 80%'
            >
              Profile Progress
            </DataTable.HeaderCell>
          ),
          cell: (info) => (
            <DataTable.DataCell
              alignment="trailing"
              subLabel={
                Number(info.renderValue()) >= 80 ? 'Complete' : 'Incomplete'
              }
            >
              {info.renderValue()}
            </DataTable.DataCell>
          ),
        }),
      ],
      [],
    );
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const table = DataTableUtils.useReactTable({
      data: defaultData,
      columns: selectableColumns,
      state: {
        rowSelection,
      },
      enableRowSelection: true,
      onRowSelectionChange: setRowSelection,
      getCoreRowModel: DataTableUtils.getCoreRowModel(),
    });

    return <DataTable {...args} table={table} />;
  },
};

/**
 * Implementation example of how to build selectable rows.
 *
 * TODO: verify if selection will interfere with row groupings
 *
 * For more information: https://tanstack.com/table/latest/docs/framework/react/examples/row-selection
 */
export const VerticalDivider: StoryObj<Args> = {
  args: {
    caption: 'Test table',
    subCaption: 'Additional Subcaption',
    isInteractive: true,
  },
  parameters: {
    ...Default.parameters,
    chromatic: {
      diffThreshold: 0.75,
    },
  },
  render: (args) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [rowSelection, setRowSelection] = React.useState({});

    // TODO(docs): Why must `any` be passed as second type param to avoid `unknown`?
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const selectableColumns = React.useMemo<
      DataTableUtils.ColumnDef<Person, any>[]
    >(
      () => [
        {
          id: 'select',
          header: ({ table }) => (
            <DataTable.HeaderCell>
              <Checkbox
                {...{
                  checked: table.getIsAllRowsSelected(),
                  indeterminate: table.getIsSomeRowsSelected(),
                  onChange: table.getToggleAllRowsSelectedHandler(),
                  'aria-label': 'check',
                }}
              />
            </DataTable.HeaderCell>
          ),
          cell: ({ row }) => (
            <DataTable.DataCell>
              <Checkbox
                {...{
                  checked: row.getIsSelected(),
                  disabled: !row.getCanSelect(),
                  indeterminate: row.getIsSomeSelected(),
                  onChange: row.getToggleSelectedHandler(),
                  'aria-label': 'check',
                }}
              />
            </DataTable.DataCell>
          ),
          // Widths can be set on header cells (using pixels)
          // More information: https://tanstack.com/table/latest/docs/guide/column-sizing#column-widths
          // TODO(design): what is the column size for the selectable column
          size: 40,
        },
        columnHelper.accessor('firstName', {
          header: () => (
            <DataTable.HeaderCell
              hasHorizontalDivider
              leadingContent="person-add"
              sortDirection="ascending"
              subLabel="Given Name"
            >
              First Name
            </DataTable.HeaderCell>
          ),
          cell: (info) => (
            <DataTable.DataCell
              hasHorizontalDivider
              leadingContent="person-add"
            >
              {info.getValue()}
            </DataTable.DataCell>
          ),
        }),
        columnHelper.accessor((row) => row.lastName, {
          id: 'lastName',
          header: () => (
            <DataTable.HeaderCell hasHorizontalDivider subLabel="Surname">
              Last Name
            </DataTable.HeaderCell>
          ),
          cell: (info) => (
            <DataTable.DataCell hasHorizontalDivider>
              {info.getValue()}
            </DataTable.DataCell>
          ),
        }),
        columnHelper.accessor('age', {
          header: () => (
            <DataTable.HeaderCell alignment="trailing" hasHorizontalDivider>
              Age
            </DataTable.HeaderCell>
          ),
          cell: (info) => (
            <DataTable.DataCell alignment="trailing" hasHorizontalDivider>
              {info.renderValue()}
            </DataTable.DataCell>
          ),
        }),
        columnHelper.accessor('visits', {
          header: () => (
            <DataTable.HeaderCell alignment="trailing" hasHorizontalDivider>
              Visits
            </DataTable.HeaderCell>
          ),
          cell: (info) => (
            <DataTable.DataCell alignment="trailing" hasHorizontalDivider>
              {info.renderValue()}
            </DataTable.DataCell>
          ),
        }),
        columnHelper.accessor('progress', {
          header: () => (
            <DataTable.HeaderCell
              alignment="trailing"
              hasHorizontalDivider
              subLabel='"Complete" is > 80%'
            >
              Profile Progress
            </DataTable.HeaderCell>
          ),
          cell: (info) => (
            <DataTable.DataCell
              alignment="trailing"
              hasHorizontalDivider
              subLabel={
                Number(info.renderValue()) >= 80 ? 'Complete' : 'Incomplete'
              }
            >
              {info.renderValue()}
            </DataTable.DataCell>
          ),
        }),
      ],
      [],
    );
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const table = DataTableUtils.useReactTable({
      data: defaultData,
      columns: selectableColumns,
      state: {
        rowSelection,
      },
      enableRowSelection: true,
      onRowSelectionChange: setRowSelection,
      getCoreRowModel: DataTableUtils.getCoreRowModel(),
    });

    return <DataTable {...args} table={table} />;
  },
};

/**
 * Implementation example showing how you can achieve grouping by creating a nested data object,
 * and specify that grouping should be enabled in the data models.
 *
 * See:
 * - https://tanstack.com/table/latest/docs/guide/expanding
 * - https://tanstack.com/table/latest/docs/api/core/row#getleafrows
 */
export const Grouping: StoryObj<Args> = {
  parameters: Default.parameters,
  args: {
    caption: 'Types of Wine',
    tableStyle: 'border',
    rowStyle: 'lined',
  },
  render: (args) => {
    type Wine = {
      name: string;
      country?: string;
      year?: number;
    };
    type GroupedWine = Wine & { wines?: Wine[] };
    const wineData: GroupedWine[] = [
      {
        name: 'Reds',
        wines: [
          {
            name: 'Merlot',
            country: 'France',
            year: 2016,
          },
          {
            name: 'Pinot Noir',
            country: 'France',
            year: 2018,
          },
          {
            name: 'Chianti',
            country: 'Italy',
            year: 2018,
          },
        ],
      },
      {
        name: 'Whites',
        wines: [
          {
            name: 'Chardonnay',
            country: 'France',
            year: 2016,
          },
          {
            name: 'Riesling',
            country: 'Germany',
            year: 2018,
          },
        ],
      },
      {
        name: 'Rosés',
        wines: [
          {
            name: 'Rosado',
            country: 'Spain',
            year: 2021,
          },
          {
            name: 'Rosato',
            country: 'Italy',
            year: 2024,
          },
        ],
      },
    ];

    const columnHelper = DataTableUtils.createColumnHelper<GroupedWine>();

    const wineColumns = [
      columnHelper.accessor('name', {
        header: () => <DataTable.HeaderCell>Name</DataTable.HeaderCell>,
        cell: (info) => (
          <DataTable.DataCell>{info.getValue()}</DataTable.DataCell>
        ),
      }),
      columnHelper.accessor('country', {
        id: 'lastName',
        header: () => (
          <DataTable.HeaderCell>Country of Origin</DataTable.HeaderCell>
        ),
        cell: (info) => (
          <DataTable.DataCell>{info.getValue()}</DataTable.DataCell>
        ),
      }),
      columnHelper.accessor('year', {
        header: () => (
          <DataTable.HeaderCell alignment="trailing">Year</DataTable.HeaderCell>
        ),
        cell: (info) => (
          <DataTable.DataCell alignment="trailing">
            {info.renderValue()}
          </DataTable.DataCell>
        ),
      }),
    ];

    // eslint-disable-next-line react-hooks/rules-of-hooks
    const table = DataTableUtils.useReactTable({
      data: wineData,
      columns: wineColumns,
      getSubRows: (row) => row.wines,
      getCoreRowModel: DataTableUtils.getCoreRowModel(),
      getExpandedRowModel: DataTableUtils.getExpandedRowModel(),
    });

    return <DataTable {...args} table={table} />;
  },
};

/**
 * You can specify detailed statuses for each row in a table, matching a few common options.
 * Extend the data type to include `status` which maps to the internal type
 *
 * Use `DataTableWithStatus` on your data type model to add in the column handler. this
 * will add add a `status` item, to be used with a column with header name `DataTable.__StatusColumnId__`.
 */
export const StatusRows: StoryObj<Args> = {
  parameters: Default.parameters,
  args: {
    caption: 'Test table',
    subCaption: 'Additional Subcaption',
    isStatusEligible: true,
    tableStyle: 'border',
    rowStyle: 'lined',
    size: 'sm',
  },
  render: (args) => {
    const columns = [
      columnHelper.accessor(DataTable.__StatusColumnId__, {
        header: () => <DataTable.StatusHeaderCell />,
        cell: (info) => <DataTable.StatusCell status={info.getValue()} />,
        size: 32,
      }),
      columnHelper.accessor('firstName', {
        header: () => (
          <DataTable.HeaderCell sortDirection="ascending">
            First Name
          </DataTable.HeaderCell>
        ),
        cell: (info) => (
          <DataTable.DataCell>{info.getValue()}</DataTable.DataCell>
        ),
      }),
      columnHelper.accessor((row) => row.lastName, {
        id: 'lastName',
        header: () => <DataTable.HeaderCell>Last Name</DataTable.HeaderCell>,
        cell: (info) => (
          <DataTable.DataCell>{info.getValue()}</DataTable.DataCell>
        ),
      }),
      columnHelper.accessor('age', {
        header: () => (
          <DataTable.HeaderCell alignment="trailing">Age</DataTable.HeaderCell>
        ),
        cell: (info) => (
          <DataTable.DataCell alignment="trailing">
            {info.renderValue()}
          </DataTable.DataCell>
        ),
      }),
      columnHelper.accessor('visits', {
        header: () => (
          <DataTable.HeaderCell alignment="trailing">
            Visits
          </DataTable.HeaderCell>
        ),
        cell: (info) => (
          <DataTable.DataCell alignment="trailing">
            {info.renderValue()}
          </DataTable.DataCell>
        ),
      }),
      columnHelper.accessor('progress', {
        header: () => (
          <DataTable.HeaderCell alignment="trailing">
            Profile Progress
          </DataTable.HeaderCell>
        ),
        cell: (info) => (
          <DataTable.DataCell alignment="trailing">
            {info.renderValue()}
          </DataTable.DataCell>
        ),
      }),
    ];

    // eslint-disable-next-line react-hooks/rules-of-hooks
    const table = DataTableUtils.useReactTable({
      data: defaultData,
      columns,
      getCoreRowModel: DataTableUtils.getCoreRowModel(),
    });

    return <DataTable {...args} table={table} />;
  },
};

/**
 * Allow for fixing some columns to not scroll off the screen, like freezing a column
 *
 * * This first column is sticky by default
 * * Subsequent rows can be made sticky as well
 *
 * See: https://tanstack.com/table/latest/docs/framework/react/examples/column-pinning-sticky
 * See: https://tanstack.com/table/latest/docs/guide/column-pinning
 */
export const HorizontalScrolling: StoryObj<Args> = {
  parameters: Default.parameters,
  args: {
    tableStyle: 'border',
    size: 'sm',
  },
  render: (args) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const table = DataTableUtils.useReactTable({
      data: [...defaultData, ...defaultData],
      columns,
      getCoreRowModel: DataTableUtils.getCoreRowModel(),
      initialState: {
        columnPinning: {
          left: ['firstName'],
        },
      },
    });

    return <DataTable {...args} className="w-[800px]" table={table} />;
  },
};

export const DefaultWithCustomTable: StoryObj<Args> = {
  args: {
    children: (
      <table>
        <tbody className="border-utility-default-lowEmphasis-hover border-2">
          <tr>
            <td>Custom or standard table rows/cells here</td>
          </tr>
        </tbody>
      </table>
    ),
  },
};

export const WithBasicCaption: StoryObj<Args> = {
  parameters: Default.parameters,
  args: {
    ...DefaultWithCustomTable.args,
    caption: 'Fruits of the world',
  },
};

export const WithFullCaption: StoryObj<Args> = {
  ...DefaultWithCustomTable,
  args: {
    ...DefaultWithCustomTable.args,
    caption: 'Fruits of the world',
    subCaption: "Aren't they all so delicious?",
  },
};

export const WithSearch: StoryObj<Args> = {
  parameters: Default.parameters,
  args: {
    ...DefaultWithCustomTable.args,
    caption: 'Fruits of the world',
    subCaption: "Aren't they all so delicious?",
    onSearchChange: () => {},
  },
};

export const WithOnlyActions: StoryObj<Args> = {
  parameters: Default.parameters,
  args: {
    ...DefaultWithCustomTable.args,
    actions: (
      <Button
        aria-label="Add a row"
        icon="add-encircled"
        iconLayout="icon-only"
        isDisabled
        rank="secondary"
      />
    ),
  },
};

export const WithSearchAndActions: StoryObj<Args> = {
  parameters: Default.parameters,
  args: {
    ...DefaultWithCustomTable.args,
    caption: 'Fruits of the world',
    subCaption: "Aren't they all so delicious?",
    onSearchChange: () => {},
    actions: (
      <Button
        aria-label="Add a row"
        icon="add-encircled"
        iconLayout="icon-only"
        isDisabled
        rank="secondary"
      />
    ),
  },
};

export const WithSearchAndCustomActions: StoryObj<Args> = {
  parameters: Default.parameters,
  args: {
    ...DefaultWithCustomTable.args,
    caption: 'Fruits of the world',
    subCaption: "Aren't they all so delicious?",
    onSearchChange: () => {},
    actions: (
      <>
        <Button
          aria-label="add item"
          icon="add"
          iconLayout="icon-only"
        ></Button>
        <Button icon="sparkles" iconLayout="left" rank="secondary">
          Tailor an Activity
        </Button>
        <Menu>
          <Menu.PlainButton as={React.Fragment}>
            <Button
              aria-label="show more actions"
              icon="dots-horizontal"
              iconLayout="icon-only"
              rank="secondary"
            />
          </Menu.PlainButton>
          <Menu.Items className="w-40">
            <Menu.Item href="https://example.org">Menu Label</Menu.Item>
            <Menu.Item href="https://example.org">Menu Label</Menu.Item>
          </Menu.Items>
        </Menu>
      </>
    ),
  },
};

export const WithLongCaption: StoryObj<Args> = {
  parameters: Default.parameters,
  args: {
    ...DefaultWithCustomTable.args,
    caption:
      'This is a really long title that really should not be this long and it just keeps going and going and going',
    subCaption: 'Seriously, who let this happen?',
    onSearchChange: () => {},
    actions: (
      <Button
        aria-label="Add a row"
        icon="add-encircled"
        iconLayout="icon-only"
        isDisabled
        rank="secondary"
      />
    ),
  },
};

// A cell's `leadingContent` renders its icon at 16px, so the FPO blocks below match
// that rather than pushing the row height out.
const fpoColumns = [
  columnHelper.accessor('firstName', {
    header: () => (
      <DataTable.HeaderCell
        leadingContent={<FpoBlock size={16} />}
        subLabel="Given Name"
      >
        First Name
      </DataTable.HeaderCell>
    ),
    cell: (info) => (
      <DataTable.DataCell leadingContent={<FpoBlock size={16} />}>
        {info.getValue()}
      </DataTable.DataCell>
    ),
  }),
  columnHelper.accessor((row) => row.lastName, {
    id: 'lastName',
    header: () => (
      <DataTable.HeaderCell subLabel="Surname">Last Name</DataTable.HeaderCell>
    ),
    cell: (info) => <DataTable.DataCell>{info.getValue()}</DataTable.DataCell>,
  }),
  columnHelper.accessor('age', {
    header: () => (
      <DataTable.HeaderCell alignment="trailing">Age</DataTable.HeaderCell>
    ),
    cell: (info) => (
      <DataTable.DataCell alignment="trailing">
        {info.renderValue()}
      </DataTable.DataCell>
    ),
  }),
];

/**
 * `leadingContent` on `DataTable.HeaderCell` and `DataTable.DataCell` takes arbitrary
 * content, not only an icon name. The blocks below stand in for whatever you supply, so
 * the slot itself is the subject rather than the icon that happened to be picked.
 */
export const WithFpoLeadingContent: StoryObj<Args> = {
  parameters: Default.parameters,
  args: {
    caption: 'Leading content slot',
    subCaption: 'Header cell and data cell both take arbitrary content',
  },
  render: (args) => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const table = DataTableUtils.useReactTable({
      data: defaultData,
      columns: fpoColumns,
      getCoreRowModel: DataTableUtils.getCoreRowModel(),
    });

    return <DataTable {...args} table={table} />;
  },
};

/**
 * A status cell's icon is the same glyph a notification shows for that status, so it comes
 * from `IconProvider` rather than from a map of `DataTable`'s own. The leading and trailing
 * cell slots are the consumer's to fill, and the provider says nothing about them.
 */
export const WithProvidedIcons: StoryObj<Args> = {
  ...StatusRows,
  decorators: [
    (Story) => (
      <IconProvider icons={alternativeSemanticIcons}>{Story()}</IconProvider>
    ),
  ],
};
