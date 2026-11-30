import{a as e,n as t}from"./rolldown-runtime-sJBDdmOt.js";import{r as n}from"./react-DYrPrLM4.js";import{t as r}from"./jsx-runtime-MKhVqBIO.js";import{n as i,r as ee}from"./iframe-BA9O93Nj.js";import{n as a,t as o}from"./Menu-Cb4T1rVX.js";import{n as s,t as te}from"./IconProvider-B21XM39p.js";import{n as ne,t as c}from"./FpoBlock-Dkmup5h-.js";import{n as l,t as u}from"./semanticIconOverrides-DR0LTV8c.js";import{i as d,n as f,r as p}from"./modes-Ct0L9w7r.js";import{n as m,t as h}from"./Button-Cm_Ctvog.js";import{n as g,t as _}from"./Checkbox-zkw1Xunn.js";import{a as v,c as re,i as y,n as ie,o as b,r as x,s as S,t as C}from"./DataTable-Bu92W-B3.js";var w,T,E,D,O,k,A,j,M,N,P,F,I,L,R,z,B,V,H,U,W,G,K,q,J,Y,X,Z,Q;function $(){return($=t((()=>{w=e(n()),ie(),re(),x(),ne(),l(),f(),ee(),m(),g(),s(),a(),T=r(),E={title:`Components/DataTable`,component:C,parameters:{docs:{subtitle:`Tables display and organize data in a structured format. They include customizations for size, style, interactivity, and data presentation.`},chromatic:{modes:{...p}}},argTypes:{actions:{control:!1},children:{control:!1}},tags:[`autodocs`,`version:3.0.0`]},D=[{firstName:`Joe`,lastName:`Dirte`,age:45,visits:20,progress:10},{firstName:`Tandy`,lastName:`Miller`,age:40,visits:40,progress:80,status:`warning`},{firstName:`Tanner`,lastName:`Lindsey`,age:24,visits:100,progress:50},{firstName:`Joe`,lastName:`Dirte`,age:45,visits:20,progress:10,status:`critical`},{firstName:`Tandy`,lastName:`Miller`,age:40,visits:40,progress:80},{firstName:`Tanner`,lastName:`Lindsey`,age:24,visits:100,progress:50},{firstName:`Joe`,lastName:`Dirte`,age:45,visits:20,progress:10,status:`favorable`},{firstName:`Tandy`,lastName:`Miller`,age:40,visits:40,progress:80},{firstName:`Tanner`,lastName:`Lindsey`,age:24,visits:100,progress:50},{firstName:`Joe`,lastName:`Dirte`,age:45,visits:20,progress:10},{firstName:`Tandy`,lastName:`Miller`,age:40,visits:40,progress:80},{firstName:`Tanner`,lastName:`Lindsey`,age:24,visits:100,progress:50}],O=v(),k=[O.accessor(`firstName`,{header:()=>(0,T.jsx)(C.HeaderCell,{sortDirection:`ascending`,subLabel:`Given Name`,children:`First Name`}),cell:e=>(0,T.jsx)(C.DataCell,{children:e.getValue()})}),O.accessor(e=>e.lastName,{id:`lastName`,header:()=>(0,T.jsx)(C.HeaderCell,{subLabel:`Surname`,children:`Last Name`}),cell:e=>(0,T.jsx)(C.DataCell,{children:e.getValue()})}),O.accessor(`age`,{header:()=>(0,T.jsx)(C.HeaderCell,{alignment:`trailing`,children:`Age`}),cell:e=>(0,T.jsx)(C.DataCell,{alignment:`trailing`,children:e.renderValue()})}),O.accessor(`visits`,{header:()=>(0,T.jsx)(C.HeaderCell,{alignment:`trailing`,children:`Visits`}),cell:e=>(0,T.jsx)(C.DataCell,{alignment:`trailing`,children:e.renderValue()})}),O.accessor(`progress`,{header:()=>(0,T.jsx)(C.HeaderCell,{alignment:`trailing`,subLabel:`"Complete" is > 80%`,children:`Profile Progress`}),cell:e=>(0,T.jsx)(C.DataCell,{alignment:`trailing`,subLabel:Number(e.renderValue())>=80?`Complete`:`Incomplete`,children:e.renderValue()})})],A={args:{caption:`Test table`,subCaption:`Additional Subcaption`},render:e=>{let t=y({data:D,columns:k,getCoreRowModel:b()});return(0,T.jsx)(C,{...e,table:t})}},j={...A,parameters:{chromatic:{modes:{...d(i.ipadMini,i.chromebook,i.googlePixel2)}}}},M={parameters:A.parameters,args:{tableStyle:`border`},render:e=>{let[t]=w.useState(()=>[...D]),n=y({data:t,columns:k,getCoreRowModel:b()});return(0,T.jsx)(C,{...e,table:n})}},N={parameters:A.parameters,args:{...A.args},render:e=>{let t=y({data:D,columns:k,getCoreRowModel:b()});return(0,T.jsx)(`div`,{className:`mt-spacing-size-8 h-[75vh] overflow-scroll`,tabIndex:0,children:(0,T.jsx)(C,{...e,table:t})})}},P={parameters:A.parameters,args:{tableStyle:`border`,size:`sm`},render:e=>{let t=y({data:D,columns:k,getCoreRowModel:b()});return(0,T.jsx)(C,{...e,table:t})}},F={parameters:A.parameters,args:{tableStyle:`border`,rowStyle:`lined`},render:e=>{let t=y({data:D,columns:k,getCoreRowModel:b()});return(0,T.jsx)(C,{...e,table:t})}},I={parameters:A.parameters,args:{caption:`Test table`,subCaption:`Additional Subcaption`,isInteractive:!0},render:e=>{let[t,n]=w.useState({}),r=w.useMemo(()=>[{id:`select`,header:({table:e})=>(0,T.jsx)(C.HeaderCell,{children:(0,T.jsx)(_,{checked:e.getIsAllRowsSelected(),indeterminate:e.getIsSomeRowsSelected(),onChange:e.getToggleAllRowsSelectedHandler(),"aria-label":`check`})}),cell:({row:e})=>(0,T.jsx)(C.DataCell,{children:(0,T.jsx)(_,{checked:e.getIsSelected(),disabled:!e.getCanSelect(),indeterminate:e.getIsSomeSelected(),onChange:e.getToggleSelectedHandler(),"aria-label":`check`})}),size:40},O.accessor(`firstName`,{header:()=>(0,T.jsx)(C.HeaderCell,{leadingContent:`person-add`,sortDirection:`ascending`,subLabel:`Given Name`,children:`First Name`}),cell:e=>(0,T.jsx)(C.DataCell,{leadingContent:`person-add`,children:e.getValue()})}),O.accessor(e=>e.lastName,{id:`lastName`,header:()=>(0,T.jsx)(C.HeaderCell,{subLabel:`Surname`,children:`Last Name`}),cell:e=>(0,T.jsx)(C.DataCell,{children:e.getValue()})}),O.accessor(`age`,{header:()=>(0,T.jsx)(C.HeaderCell,{alignment:`trailing`,children:`Age`}),cell:e=>(0,T.jsx)(C.DataCell,{alignment:`trailing`,children:e.renderValue()})}),O.accessor(`visits`,{header:()=>(0,T.jsx)(C.HeaderCell,{alignment:`trailing`,children:`Visits`}),cell:e=>(0,T.jsx)(C.DataCell,{alignment:`trailing`,children:e.renderValue()})}),O.accessor(`progress`,{header:()=>(0,T.jsx)(C.HeaderCell,{alignment:`trailing`,subLabel:`"Complete" is > 80%`,children:`Profile Progress`}),cell:e=>(0,T.jsx)(C.DataCell,{alignment:`trailing`,subLabel:Number(e.renderValue())>=80?`Complete`:`Incomplete`,children:e.renderValue()})})],[]),i=y({data:D,columns:r,state:{rowSelection:t},enableRowSelection:!0,onRowSelectionChange:n,getCoreRowModel:b()});return(0,T.jsx)(C,{...e,table:i})}},L={args:{caption:`Test table`,subCaption:`Additional Subcaption`,isInteractive:!0},parameters:{...A.parameters,chromatic:{diffThreshold:.75}},render:e=>{let[t,n]=w.useState({}),r=w.useMemo(()=>[{id:`select`,header:({table:e})=>(0,T.jsx)(C.HeaderCell,{children:(0,T.jsx)(_,{checked:e.getIsAllRowsSelected(),indeterminate:e.getIsSomeRowsSelected(),onChange:e.getToggleAllRowsSelectedHandler(),"aria-label":`check`})}),cell:({row:e})=>(0,T.jsx)(C.DataCell,{children:(0,T.jsx)(_,{checked:e.getIsSelected(),disabled:!e.getCanSelect(),indeterminate:e.getIsSomeSelected(),onChange:e.getToggleSelectedHandler(),"aria-label":`check`})}),size:40},O.accessor(`firstName`,{header:()=>(0,T.jsx)(C.HeaderCell,{hasHorizontalDivider:!0,leadingContent:`person-add`,sortDirection:`ascending`,subLabel:`Given Name`,children:`First Name`}),cell:e=>(0,T.jsx)(C.DataCell,{hasHorizontalDivider:!0,leadingContent:`person-add`,children:e.getValue()})}),O.accessor(e=>e.lastName,{id:`lastName`,header:()=>(0,T.jsx)(C.HeaderCell,{hasHorizontalDivider:!0,subLabel:`Surname`,children:`Last Name`}),cell:e=>(0,T.jsx)(C.DataCell,{hasHorizontalDivider:!0,children:e.getValue()})}),O.accessor(`age`,{header:()=>(0,T.jsx)(C.HeaderCell,{alignment:`trailing`,hasHorizontalDivider:!0,children:`Age`}),cell:e=>(0,T.jsx)(C.DataCell,{alignment:`trailing`,hasHorizontalDivider:!0,children:e.renderValue()})}),O.accessor(`visits`,{header:()=>(0,T.jsx)(C.HeaderCell,{alignment:`trailing`,hasHorizontalDivider:!0,children:`Visits`}),cell:e=>(0,T.jsx)(C.DataCell,{alignment:`trailing`,hasHorizontalDivider:!0,children:e.renderValue()})}),O.accessor(`progress`,{header:()=>(0,T.jsx)(C.HeaderCell,{alignment:`trailing`,hasHorizontalDivider:!0,subLabel:`"Complete" is > 80%`,children:`Profile Progress`}),cell:e=>(0,T.jsx)(C.DataCell,{alignment:`trailing`,hasHorizontalDivider:!0,subLabel:Number(e.renderValue())>=80?`Complete`:`Incomplete`,children:e.renderValue()})})],[]),i=y({data:D,columns:r,state:{rowSelection:t},enableRowSelection:!0,onRowSelectionChange:n,getCoreRowModel:b()});return(0,T.jsx)(C,{...e,table:i})}},R={parameters:A.parameters,args:{caption:`Types of Wine`,tableStyle:`border`,rowStyle:`lined`},render:e=>{let t=[{name:`Reds`,wines:[{name:`Merlot`,country:`France`,year:2016},{name:`Pinot Noir`,country:`France`,year:2018},{name:`Chianti`,country:`Italy`,year:2018}]},{name:`Whites`,wines:[{name:`Chardonnay`,country:`France`,year:2016},{name:`Riesling`,country:`Germany`,year:2018}]},{name:`Rosés`,wines:[{name:`Rosado`,country:`Spain`,year:2021},{name:`Rosato`,country:`Italy`,year:2024}]}],n=v(),r=[n.accessor(`name`,{header:()=>(0,T.jsx)(C.HeaderCell,{children:`Name`}),cell:e=>(0,T.jsx)(C.DataCell,{children:e.getValue()})}),n.accessor(`country`,{id:`lastName`,header:()=>(0,T.jsx)(C.HeaderCell,{children:`Country of Origin`}),cell:e=>(0,T.jsx)(C.DataCell,{children:e.getValue()})}),n.accessor(`year`,{header:()=>(0,T.jsx)(C.HeaderCell,{alignment:`trailing`,children:`Year`}),cell:e=>(0,T.jsx)(C.DataCell,{alignment:`trailing`,children:e.renderValue()})})],i=y({data:t,columns:r,getSubRows:e=>e.wines,getCoreRowModel:b(),getExpandedRowModel:S()});return(0,T.jsx)(C,{...e,table:i})}},z={parameters:A.parameters,args:{caption:`Test table`,subCaption:`Additional Subcaption`,isStatusEligible:!0,tableStyle:`border`,rowStyle:`lined`,size:`sm`},render:e=>{let t=[O.accessor(C.__StatusColumnId__,{header:()=>(0,T.jsx)(C.StatusHeaderCell,{}),cell:e=>(0,T.jsx)(C.StatusCell,{status:e.getValue()}),size:32}),O.accessor(`firstName`,{header:()=>(0,T.jsx)(C.HeaderCell,{sortDirection:`ascending`,children:`First Name`}),cell:e=>(0,T.jsx)(C.DataCell,{children:e.getValue()})}),O.accessor(e=>e.lastName,{id:`lastName`,header:()=>(0,T.jsx)(C.HeaderCell,{children:`Last Name`}),cell:e=>(0,T.jsx)(C.DataCell,{children:e.getValue()})}),O.accessor(`age`,{header:()=>(0,T.jsx)(C.HeaderCell,{alignment:`trailing`,children:`Age`}),cell:e=>(0,T.jsx)(C.DataCell,{alignment:`trailing`,children:e.renderValue()})}),O.accessor(`visits`,{header:()=>(0,T.jsx)(C.HeaderCell,{alignment:`trailing`,children:`Visits`}),cell:e=>(0,T.jsx)(C.DataCell,{alignment:`trailing`,children:e.renderValue()})}),O.accessor(`progress`,{header:()=>(0,T.jsx)(C.HeaderCell,{alignment:`trailing`,children:`Profile Progress`}),cell:e=>(0,T.jsx)(C.DataCell,{alignment:`trailing`,children:e.renderValue()})})],n=y({data:D,columns:t,getCoreRowModel:b()});return(0,T.jsx)(C,{...e,table:n})}},B={parameters:A.parameters,args:{tableStyle:`border`,size:`sm`},render:e=>{let t=y({data:[...D,...D],columns:k,getCoreRowModel:b(),initialState:{columnPinning:{left:[`firstName`]}}});return(0,T.jsx)(C,{...e,className:`w-[800px]`,table:t})}},V={args:{children:(0,T.jsx)(`table`,{children:(0,T.jsx)(`tbody`,{className:`border-utility-default-lowEmphasis-hover border-2`,children:(0,T.jsx)(`tr`,{children:(0,T.jsx)(`td`,{children:`Custom or standard table rows/cells here`})})})})}},H={parameters:A.parameters,args:{...V.args,caption:`Fruits of the world`}},U={...V,args:{...V.args,caption:`Fruits of the world`,subCaption:`Aren't they all so delicious?`}},W={parameters:A.parameters,args:{...V.args,caption:`Fruits of the world`,subCaption:`Aren't they all so delicious?`,onSearchChange:()=>{}}},G={parameters:A.parameters,args:{...V.args,actions:(0,T.jsx)(h,{"aria-label":`Add a row`,icon:`add-encircled`,iconLayout:`icon-only`,isDisabled:!0,rank:`secondary`})}},K={parameters:A.parameters,args:{...V.args,caption:`Fruits of the world`,subCaption:`Aren't they all so delicious?`,onSearchChange:()=>{},actions:(0,T.jsx)(h,{"aria-label":`Add a row`,icon:`add-encircled`,iconLayout:`icon-only`,isDisabled:!0,rank:`secondary`})}},q={parameters:A.parameters,args:{...V.args,caption:`Fruits of the world`,subCaption:`Aren't they all so delicious?`,onSearchChange:()=>{},actions:(0,T.jsxs)(T.Fragment,{children:[(0,T.jsx)(h,{"aria-label":`add item`,icon:`add`,iconLayout:`icon-only`}),(0,T.jsx)(h,{icon:`sparkles`,iconLayout:`left`,rank:`secondary`,children:`Tailor an Activity`}),(0,T.jsxs)(o,{children:[(0,T.jsx)(o.PlainButton,{as:w.Fragment,children:(0,T.jsx)(h,{"aria-label":`show more actions`,icon:`dots-horizontal`,iconLayout:`icon-only`,rank:`secondary`})}),(0,T.jsxs)(o.Items,{className:`w-40`,children:[(0,T.jsx)(o.Item,{href:`https://example.org`,children:`Menu Label`}),(0,T.jsx)(o.Item,{href:`https://example.org`,children:`Menu Label`})]})]})]})}},J={parameters:A.parameters,args:{...V.args,caption:`This is a really long title that really should not be this long and it just keeps going and going and going`,subCaption:`Seriously, who let this happen?`,onSearchChange:()=>{},actions:(0,T.jsx)(h,{"aria-label":`Add a row`,icon:`add-encircled`,iconLayout:`icon-only`,isDisabled:!0,rank:`secondary`})}},Y=[O.accessor(`firstName`,{header:()=>(0,T.jsx)(C.HeaderCell,{leadingContent:(0,T.jsx)(c,{size:16}),subLabel:`Given Name`,children:`First Name`}),cell:e=>(0,T.jsx)(C.DataCell,{leadingContent:(0,T.jsx)(c,{size:16}),children:e.getValue()})}),O.accessor(e=>e.lastName,{id:`lastName`,header:()=>(0,T.jsx)(C.HeaderCell,{subLabel:`Surname`,children:`Last Name`}),cell:e=>(0,T.jsx)(C.DataCell,{children:e.getValue()})}),O.accessor(`age`,{header:()=>(0,T.jsx)(C.HeaderCell,{alignment:`trailing`,children:`Age`}),cell:e=>(0,T.jsx)(C.DataCell,{alignment:`trailing`,children:e.renderValue()})})],X={parameters:A.parameters,args:{caption:`Leading content slot`,subCaption:`Header cell and data cell both take arbitrary content`},render:e=>{let t=y({data:D,columns:Y,getCoreRowModel:b()});return(0,T.jsx)(C,{...e,table:t})}},Z={...z,decorators:[e=>(0,T.jsx)(te,{icons:u,children:e()})]},Q=[`Default`,`Responsive`,`TableStyleBorder`,`DataTableInFullContentBox`,`TableSizeSm`,`RowStyleLined`,`Selectable`,`VerticalDivider`,`Grouping`,`StatusRows`,`HorizontalScrolling`,`DefaultWithCustomTable`,`WithBasicCaption`,`WithFullCaption`,`WithSearch`,`WithOnlyActions`,`WithSearchAndActions`,`WithSearchAndCustomActions`,`WithLongCaption`,`WithFpoLeadingContent`,`WithProvidedIcons`],A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    caption: 'Test table',
    subCaption: 'Additional Subcaption'
  },
  render: args => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const table = DataTableUtils.useReactTable({
      data: defaultData,
      columns,
      getCoreRowModel: DataTableUtils.getCoreRowModel()
    });
    return <DataTable {...args} table={table} />;
  }
}`,...A.parameters?.docs?.source},description:{story:`Using the hooks provided by Tanstack's Table, you can control the dimensions and contents of the table.

When specifying the cells, you can use \`className\` to control content controls like truncation or other customizations.`,...A.parameters?.docs?.description}}},j.parameters={...j.parameters,docs:{...j.parameters?.docs,source:{originalSource:`{
  ...Default,
  parameters: {
    chromatic: {
      modes: {
        ...viewportModes(chromaticViewports.ipadMini, chromaticViewports.chromebook, chromaticViewports.googlePixel2)
      }
    }
  }
}`,...j.parameters?.docs?.source}}},M.parameters={...M.parameters,docs:{...M.parameters?.docs,source:{originalSource:`{
  parameters: Default.parameters,
  args: {
    tableStyle: 'border'
  },
  render: args => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [data] = React.useState(() => [...defaultData]);

    // eslint-disable-next-line react-hooks/rules-of-hooks
    const table = DataTableUtils.useReactTable({
      data,
      columns,
      getCoreRowModel: DataTableUtils.getCoreRowModel()
    });
    return <DataTable {...args} table={table} />;
  }
}`,...M.parameters?.docs?.source},description:{story:"`DataTable` can also have a different border style between cells.",...M.parameters?.docs?.description}}},N.parameters={...N.parameters,docs:{...N.parameters?.docs,source:{originalSource:`{
  parameters: Default.parameters,
  args: {
    ...Default.args
  },
  render: args => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const table = DataTableUtils.useReactTable({
      data: defaultData,
      columns,
      getCoreRowModel: DataTableUtils.getCoreRowModel()
    });

    // make the content area of the DIV scrollable for this test
    return (
      // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
      <div className="mt-spacing-size-8 h-[75vh] overflow-scroll" tabIndex={0}>
        <DataTable {...args} table={table} />
      </div>
    );
  }
}`,...N.parameters?.docs?.source},description:{story:"Note that `DataTable` can be nested within another scrollable container. in such cases, we want to make sure the [content box](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_display/Containing_block#identifying_the_containing_block) of the direct ancestor has no padding. If it does, this can lead to misplacement of a sticky header.\n\nInstead of using padding in the ancestor, use margins or a spacer element like an `<hr />` or `<div>`.",...N.parameters?.docs?.description}}},P.parameters={...P.parameters,docs:{...P.parameters?.docs,source:{originalSource:`{
  parameters: Default.parameters,
  args: {
    tableStyle: 'border',
    size: 'sm'
  },
  render: args => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const table = DataTableUtils.useReactTable({
      data: defaultData,
      columns,
      getCoreRowModel: DataTableUtils.getCoreRowModel()
    });
    return <DataTable {...args} table={table} />;
  }
}`,...P.parameters?.docs?.source},description:{story:"When using table size small, we have less padding on the cells and header\n\n**Note**: using `subLabel`s when `size` = `'sm'` is not allowed.",...P.parameters?.docs?.description}}},F.parameters={...F.parameters,docs:{...F.parameters?.docs,source:{originalSource:`{
  parameters: Default.parameters,
  args: {
    tableStyle: 'border',
    rowStyle: 'lined'
  },
  render: args => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const table = DataTableUtils.useReactTable({
      data: defaultData,
      columns,
      getCoreRowModel: DataTableUtils.getCoreRowModel()
    });
    return <DataTable {...args} table={table} />;
  }
}`,...F.parameters?.docs?.source}}},I.parameters={...I.parameters,docs:{...I.parameters?.docs,source:{originalSource:`{
  parameters: Default.parameters,
  args: {
    caption: 'Test table',
    subCaption: 'Additional Subcaption',
    isInteractive: true
  },
  render: args => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [rowSelection, setRowSelection] = React.useState({}); // TODO: demonstrate one is selected

    // TODO(docs): Why must \`any\` be passed as second type param to avoid \`unknown\`?
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const selectableColumns = React.useMemo<DataTableUtils.ColumnDef<Person, any>[]>(() => [{
      id: 'select',
      header: ({
        table
      }) => <DataTable.HeaderCell>
              <Checkbox {...{
          checked: table.getIsAllRowsSelected(),
          indeterminate: table.getIsSomeRowsSelected(),
          onChange: table.getToggleAllRowsSelectedHandler(),
          'aria-label': 'check'
        }} />
            </DataTable.HeaderCell>,
      cell: ({
        row
      }) => <DataTable.DataCell>
              <Checkbox {...{
          checked: row.getIsSelected(),
          disabled: !row.getCanSelect(),
          indeterminate: row.getIsSomeSelected(),
          onChange: row.getToggleSelectedHandler(),
          'aria-label': 'check'
        }} />
            </DataTable.DataCell>,
      // Widths can be set on header cells (using pixels)
      // More information: https://tanstack.com/table/latest/docs/guide/column-sizing#column-widths
      // TODO(design): what is the column size for the selectable column
      size: 40
    }, columnHelper.accessor('firstName', {
      header: () => <DataTable.HeaderCell leadingContent="person-add" sortDirection="ascending" subLabel="Given Name">
              First Name
            </DataTable.HeaderCell>,
      cell: info => <DataTable.DataCell leadingContent="person-add">
              {info.getValue()}
            </DataTable.DataCell>
    }), columnHelper.accessor(row => row.lastName, {
      id: 'lastName',
      header: () => <DataTable.HeaderCell subLabel="Surname">
              Last Name
            </DataTable.HeaderCell>,
      cell: info => <DataTable.DataCell>{info.getValue()}</DataTable.DataCell>
    }), columnHelper.accessor('age', {
      header: () => <DataTable.HeaderCell alignment="trailing">
              Age
            </DataTable.HeaderCell>,
      cell: info => <DataTable.DataCell alignment="trailing">
              {info.renderValue()}
            </DataTable.DataCell>
    }), columnHelper.accessor('visits', {
      header: () => <DataTable.HeaderCell alignment="trailing">
              Visits
            </DataTable.HeaderCell>,
      cell: info => <DataTable.DataCell alignment="trailing">
              {info.renderValue()}
            </DataTable.DataCell>
    }), columnHelper.accessor('progress', {
      header: () => <DataTable.HeaderCell alignment="trailing" subLabel='"Complete" is > 80%'>
              Profile Progress
            </DataTable.HeaderCell>,
      cell: info => <DataTable.DataCell alignment="trailing" subLabel={Number(info.renderValue()) >= 80 ? 'Complete' : 'Incomplete'}>
              {info.renderValue()}
            </DataTable.DataCell>
    })], []);
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const table = DataTableUtils.useReactTable({
      data: defaultData,
      columns: selectableColumns,
      state: {
        rowSelection
      },
      enableRowSelection: true,
      onRowSelectionChange: setRowSelection,
      getCoreRowModel: DataTableUtils.getCoreRowModel()
    });
    return <DataTable {...args} table={table} />;
  }
}`,...I.parameters?.docs?.source},description:{story:`Implementation example of how to build selectable rows.

For more information: https://tanstack.com/table/latest/docs/framework/react/examples/row-selection`,...I.parameters?.docs?.description}}},L.parameters={...L.parameters,docs:{...L.parameters?.docs,source:{originalSource:`{
  args: {
    caption: 'Test table',
    subCaption: 'Additional Subcaption',
    isInteractive: true
  },
  parameters: {
    ...Default.parameters,
    chromatic: {
      diffThreshold: 0.75
    }
  },
  render: args => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const [rowSelection, setRowSelection] = React.useState({});

    // TODO(docs): Why must \`any\` be passed as second type param to avoid \`unknown\`?
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const selectableColumns = React.useMemo<DataTableUtils.ColumnDef<Person, any>[]>(() => [{
      id: 'select',
      header: ({
        table
      }) => <DataTable.HeaderCell>
              <Checkbox {...{
          checked: table.getIsAllRowsSelected(),
          indeterminate: table.getIsSomeRowsSelected(),
          onChange: table.getToggleAllRowsSelectedHandler(),
          'aria-label': 'check'
        }} />
            </DataTable.HeaderCell>,
      cell: ({
        row
      }) => <DataTable.DataCell>
              <Checkbox {...{
          checked: row.getIsSelected(),
          disabled: !row.getCanSelect(),
          indeterminate: row.getIsSomeSelected(),
          onChange: row.getToggleSelectedHandler(),
          'aria-label': 'check'
        }} />
            </DataTable.DataCell>,
      // Widths can be set on header cells (using pixels)
      // More information: https://tanstack.com/table/latest/docs/guide/column-sizing#column-widths
      // TODO(design): what is the column size for the selectable column
      size: 40
    }, columnHelper.accessor('firstName', {
      header: () => <DataTable.HeaderCell hasHorizontalDivider leadingContent="person-add" sortDirection="ascending" subLabel="Given Name">
              First Name
            </DataTable.HeaderCell>,
      cell: info => <DataTable.DataCell hasHorizontalDivider leadingContent="person-add">
              {info.getValue()}
            </DataTable.DataCell>
    }), columnHelper.accessor(row => row.lastName, {
      id: 'lastName',
      header: () => <DataTable.HeaderCell hasHorizontalDivider subLabel="Surname">
              Last Name
            </DataTable.HeaderCell>,
      cell: info => <DataTable.DataCell hasHorizontalDivider>
              {info.getValue()}
            </DataTable.DataCell>
    }), columnHelper.accessor('age', {
      header: () => <DataTable.HeaderCell alignment="trailing" hasHorizontalDivider>
              Age
            </DataTable.HeaderCell>,
      cell: info => <DataTable.DataCell alignment="trailing" hasHorizontalDivider>
              {info.renderValue()}
            </DataTable.DataCell>
    }), columnHelper.accessor('visits', {
      header: () => <DataTable.HeaderCell alignment="trailing" hasHorizontalDivider>
              Visits
            </DataTable.HeaderCell>,
      cell: info => <DataTable.DataCell alignment="trailing" hasHorizontalDivider>
              {info.renderValue()}
            </DataTable.DataCell>
    }), columnHelper.accessor('progress', {
      header: () => <DataTable.HeaderCell alignment="trailing" hasHorizontalDivider subLabel='"Complete" is > 80%'>
              Profile Progress
            </DataTable.HeaderCell>,
      cell: info => <DataTable.DataCell alignment="trailing" hasHorizontalDivider subLabel={Number(info.renderValue()) >= 80 ? 'Complete' : 'Incomplete'}>
              {info.renderValue()}
            </DataTable.DataCell>
    })], []);
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const table = DataTableUtils.useReactTable({
      data: defaultData,
      columns: selectableColumns,
      state: {
        rowSelection
      },
      enableRowSelection: true,
      onRowSelectionChange: setRowSelection,
      getCoreRowModel: DataTableUtils.getCoreRowModel()
    });
    return <DataTable {...args} table={table} />;
  }
}`,...L.parameters?.docs?.source},description:{story:`Implementation example of how to build selectable rows.

TODO: verify if selection will interfere with row groupings

For more information: https://tanstack.com/table/latest/docs/framework/react/examples/row-selection`,...L.parameters?.docs?.description}}},R.parameters={...R.parameters,docs:{...R.parameters?.docs,source:{originalSource:`{
  parameters: Default.parameters,
  args: {
    caption: 'Types of Wine',
    tableStyle: 'border',
    rowStyle: 'lined'
  },
  render: args => {
    type Wine = {
      name: string;
      country?: string;
      year?: number;
    };
    type GroupedWine = Wine & {
      wines?: Wine[];
    };
    const wineData: GroupedWine[] = [{
      name: 'Reds',
      wines: [{
        name: 'Merlot',
        country: 'France',
        year: 2016
      }, {
        name: 'Pinot Noir',
        country: 'France',
        year: 2018
      }, {
        name: 'Chianti',
        country: 'Italy',
        year: 2018
      }]
    }, {
      name: 'Whites',
      wines: [{
        name: 'Chardonnay',
        country: 'France',
        year: 2016
      }, {
        name: 'Riesling',
        country: 'Germany',
        year: 2018
      }]
    }, {
      name: 'Rosés',
      wines: [{
        name: 'Rosado',
        country: 'Spain',
        year: 2021
      }, {
        name: 'Rosato',
        country: 'Italy',
        year: 2024
      }]
    }];
    const columnHelper = DataTableUtils.createColumnHelper<GroupedWine>();
    const wineColumns = [columnHelper.accessor('name', {
      header: () => <DataTable.HeaderCell>Name</DataTable.HeaderCell>,
      cell: info => <DataTable.DataCell>{info.getValue()}</DataTable.DataCell>
    }), columnHelper.accessor('country', {
      id: 'lastName',
      header: () => <DataTable.HeaderCell>Country of Origin</DataTable.HeaderCell>,
      cell: info => <DataTable.DataCell>{info.getValue()}</DataTable.DataCell>
    }), columnHelper.accessor('year', {
      header: () => <DataTable.HeaderCell alignment="trailing">Year</DataTable.HeaderCell>,
      cell: info => <DataTable.DataCell alignment="trailing">
            {info.renderValue()}
          </DataTable.DataCell>
    })];

    // eslint-disable-next-line react-hooks/rules-of-hooks
    const table = DataTableUtils.useReactTable({
      data: wineData,
      columns: wineColumns,
      getSubRows: row => row.wines,
      getCoreRowModel: DataTableUtils.getCoreRowModel(),
      getExpandedRowModel: DataTableUtils.getExpandedRowModel()
    });
    return <DataTable {...args} table={table} />;
  }
}`,...R.parameters?.docs?.source},description:{story:`Implementation example showing how you can achieve grouping by creating a nested data object,
and specify that grouping should be enabled in the data models.

See:
- https://tanstack.com/table/latest/docs/guide/expanding
- https://tanstack.com/table/latest/docs/api/core/row#getleafrows`,...R.parameters?.docs?.description}}},z.parameters={...z.parameters,docs:{...z.parameters?.docs,source:{originalSource:`{
  parameters: Default.parameters,
  args: {
    caption: 'Test table',
    subCaption: 'Additional Subcaption',
    isStatusEligible: true,
    tableStyle: 'border',
    rowStyle: 'lined',
    size: 'sm'
  },
  render: args => {
    const columns = [columnHelper.accessor(DataTable.__StatusColumnId__, {
      header: () => <DataTable.StatusHeaderCell />,
      cell: info => <DataTable.StatusCell status={info.getValue()} />,
      size: 32
    }), columnHelper.accessor('firstName', {
      header: () => <DataTable.HeaderCell sortDirection="ascending">
            First Name
          </DataTable.HeaderCell>,
      cell: info => <DataTable.DataCell>{info.getValue()}</DataTable.DataCell>
    }), columnHelper.accessor(row => row.lastName, {
      id: 'lastName',
      header: () => <DataTable.HeaderCell>Last Name</DataTable.HeaderCell>,
      cell: info => <DataTable.DataCell>{info.getValue()}</DataTable.DataCell>
    }), columnHelper.accessor('age', {
      header: () => <DataTable.HeaderCell alignment="trailing">Age</DataTable.HeaderCell>,
      cell: info => <DataTable.DataCell alignment="trailing">
            {info.renderValue()}
          </DataTable.DataCell>
    }), columnHelper.accessor('visits', {
      header: () => <DataTable.HeaderCell alignment="trailing">
            Visits
          </DataTable.HeaderCell>,
      cell: info => <DataTable.DataCell alignment="trailing">
            {info.renderValue()}
          </DataTable.DataCell>
    }), columnHelper.accessor('progress', {
      header: () => <DataTable.HeaderCell alignment="trailing">
            Profile Progress
          </DataTable.HeaderCell>,
      cell: info => <DataTable.DataCell alignment="trailing">
            {info.renderValue()}
          </DataTable.DataCell>
    })];

    // eslint-disable-next-line react-hooks/rules-of-hooks
    const table = DataTableUtils.useReactTable({
      data: defaultData,
      columns,
      getCoreRowModel: DataTableUtils.getCoreRowModel()
    });
    return <DataTable {...args} table={table} />;
  }
}`,...z.parameters?.docs?.source},description:{story:"You can specify detailed statuses for each row in a table, matching a few common options.\nExtend the data type to include `status` which maps to the internal type\n\nUse `DataTableWithStatus` on your data type model to add in the column handler. this\nwill add add a `status` item, to be used with a column with header name `DataTable.__StatusColumnId__`.",...z.parameters?.docs?.description}}},B.parameters={...B.parameters,docs:{...B.parameters?.docs,source:{originalSource:`{
  parameters: Default.parameters,
  args: {
    tableStyle: 'border',
    size: 'sm'
  },
  render: args => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const table = DataTableUtils.useReactTable({
      data: [...defaultData, ...defaultData],
      columns,
      getCoreRowModel: DataTableUtils.getCoreRowModel(),
      initialState: {
        columnPinning: {
          left: ['firstName']
        }
      }
    });
    return <DataTable {...args} className="w-[800px]" table={table} />;
  }
}`,...B.parameters?.docs?.source},description:{story:`Allow for fixing some columns to not scroll off the screen, like freezing a column

* This first column is sticky by default
* Subsequent rows can be made sticky as well

See: https://tanstack.com/table/latest/docs/framework/react/examples/column-pinning-sticky
See: https://tanstack.com/table/latest/docs/guide/column-pinning`,...B.parameters?.docs?.description}}},V.parameters={...V.parameters,docs:{...V.parameters?.docs,source:{originalSource:`{
  args: {
    children: <table>
        <tbody className="border-utility-default-lowEmphasis-hover border-2">
          <tr>
            <td>Custom or standard table rows/cells here</td>
          </tr>
        </tbody>
      </table>
  }
}`,...V.parameters?.docs?.source}}},H.parameters={...H.parameters,docs:{...H.parameters?.docs,source:{originalSource:`{
  parameters: Default.parameters,
  args: {
    ...DefaultWithCustomTable.args,
    caption: 'Fruits of the world'
  }
}`,...H.parameters?.docs?.source}}},U.parameters={...U.parameters,docs:{...U.parameters?.docs,source:{originalSource:`{
  ...DefaultWithCustomTable,
  args: {
    ...DefaultWithCustomTable.args,
    caption: 'Fruits of the world',
    subCaption: "Aren't they all so delicious?"
  }
}`,...U.parameters?.docs?.source}}},W.parameters={...W.parameters,docs:{...W.parameters?.docs,source:{originalSource:`{
  parameters: Default.parameters,
  args: {
    ...DefaultWithCustomTable.args,
    caption: 'Fruits of the world',
    subCaption: "Aren't they all so delicious?",
    onSearchChange: () => {}
  }
}`,...W.parameters?.docs?.source}}},G.parameters={...G.parameters,docs:{...G.parameters?.docs,source:{originalSource:`{
  parameters: Default.parameters,
  args: {
    ...DefaultWithCustomTable.args,
    actions: <Button aria-label="Add a row" icon="add-encircled" iconLayout="icon-only" isDisabled rank="secondary" />
  }
}`,...G.parameters?.docs?.source}}},K.parameters={...K.parameters,docs:{...K.parameters?.docs,source:{originalSource:`{
  parameters: Default.parameters,
  args: {
    ...DefaultWithCustomTable.args,
    caption: 'Fruits of the world',
    subCaption: "Aren't they all so delicious?",
    onSearchChange: () => {},
    actions: <Button aria-label="Add a row" icon="add-encircled" iconLayout="icon-only" isDisabled rank="secondary" />
  }
}`,...K.parameters?.docs?.source}}},q.parameters={...q.parameters,docs:{...q.parameters?.docs,source:{originalSource:`{
  parameters: Default.parameters,
  args: {
    ...DefaultWithCustomTable.args,
    caption: 'Fruits of the world',
    subCaption: "Aren't they all so delicious?",
    onSearchChange: () => {},
    actions: <>
        <Button aria-label="add item" icon="add" iconLayout="icon-only"></Button>
        <Button icon="sparkles" iconLayout="left" rank="secondary">
          Tailor an Activity
        </Button>
        <Menu>
          <Menu.PlainButton as={React.Fragment}>
            <Button aria-label="show more actions" icon="dots-horizontal" iconLayout="icon-only" rank="secondary" />
          </Menu.PlainButton>
          <Menu.Items className="w-40">
            <Menu.Item href="https://example.org">Menu Label</Menu.Item>
            <Menu.Item href="https://example.org">Menu Label</Menu.Item>
          </Menu.Items>
        </Menu>
      </>
  }
}`,...q.parameters?.docs?.source}}},J.parameters={...J.parameters,docs:{...J.parameters?.docs,source:{originalSource:`{
  parameters: Default.parameters,
  args: {
    ...DefaultWithCustomTable.args,
    caption: 'This is a really long title that really should not be this long and it just keeps going and going and going',
    subCaption: 'Seriously, who let this happen?',
    onSearchChange: () => {},
    actions: <Button aria-label="Add a row" icon="add-encircled" iconLayout="icon-only" isDisabled rank="secondary" />
  }
}`,...J.parameters?.docs?.source}}},X.parameters={...X.parameters,docs:{...X.parameters?.docs,source:{originalSource:`{
  parameters: Default.parameters,
  args: {
    caption: 'Leading content slot',
    subCaption: 'Header cell and data cell both take arbitrary content'
  },
  render: args => {
    // eslint-disable-next-line react-hooks/rules-of-hooks
    const table = DataTableUtils.useReactTable({
      data: defaultData,
      columns: fpoColumns,
      getCoreRowModel: DataTableUtils.getCoreRowModel()
    });
    return <DataTable {...args} table={table} />;
  }
}`,...X.parameters?.docs?.source},description:{story:"`leadingContent` on `DataTable.HeaderCell` and `DataTable.DataCell` takes arbitrary\ncontent, not only an icon name. The blocks below stand in for whatever you supply, so\nthe slot itself is the subject rather than the icon that happened to be picked.",...X.parameters?.docs?.description}}},Z.parameters={...Z.parameters,docs:{...Z.parameters?.docs,source:{originalSource:`{
  ...StatusRows,
  decorators: [Story => <IconProvider icons={alternativeSemanticIcons}>{Story()}</IconProvider>]
}`,...Z.parameters?.docs?.source},description:{story:"A status cell's icon is the same glyph a notification shows for that status, so it comes\nfrom `IconProvider` rather than from a map of `DataTable`'s own. The leading and trailing\ncell slots are the consumer's to fill, and the provider says nothing about them.",...Z.parameters?.docs?.description}}}})))()}$();export{N as DataTableInFullContentBox,A as Default,V as DefaultWithCustomTable,R as Grouping,B as HorizontalScrolling,j as Responsive,F as RowStyleLined,I as Selectable,z as StatusRows,P as TableSizeSm,M as TableStyleBorder,L as VerticalDivider,H as WithBasicCaption,X as WithFpoLeadingContent,U as WithFullCaption,J as WithLongCaption,G as WithOnlyActions,Z as WithProvidedIcons,W as WithSearch,K as WithSearchAndActions,q as WithSearchAndCustomActions,Q as __namedExportsOrder,E as default};