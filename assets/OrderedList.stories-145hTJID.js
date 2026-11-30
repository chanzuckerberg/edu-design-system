import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{r as t}from"./react-DYrPrLM4.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{n as r,r as i}from"./modes-Ct0L9w7r.js";import{r as a,t as o}from"./List-_fgwo47V.js";var s,c,l,u,d,f,p,m,h;function g(){return(g=e((()=>{t(),a(),r(),s=n(),c={title:`Components/OrderedList`,component:o,parameters:{docs:{subtitle:`Structures related content into a skimmable vertical layout.`},layout:`centered`},args:{markerType:`default`,children:(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(o.ListItem,{children:`test 1`}),(0,s.jsx)(o.ListItem,{children:`test 2`}),(0,s.jsx)(o.ListItem,{children:`test 3`})]})},argTypes:{children:{control:!1,description:"Content of the list (essentially the series of `.ListItem`s within the list)"}},tags:[`autodocs`,`version:1.0`]},l={parameters:{chromatic:{modes:i}}},u={args:{markerType:`none`}},d={args:{size:`xs`}},f={args:{size:`sm`}},p={args:{size:`md`}},m={render:e=>(0,s.jsxs)(o,{...e,children:[(0,s.jsx)(o.ListItem,{children:`test 1`}),(0,s.jsx)(o.ListItem,{children:`test 2`}),(0,s.jsxs)(o.ListItem,{children:[`test 3`,(0,s.jsxs)(o,{...e,children:[(0,s.jsx)(o.ListItem,{children:`test 1`}),(0,s.jsx)(o.ListItem,{children:`test 2`})]})]})]})},h=[`Default`,`None`,`XSmall`,`Small`,`Medium`,`Nested`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  parameters: {
    chromatic: {
      modes: themeModes
    }
  }
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    markerType: 'none'
  }
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'xs'
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'sm'
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    size: 'md'
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: args => <OrderedList {...args}>
      <OrderedList.ListItem>test 1</OrderedList.ListItem>
      <OrderedList.ListItem>test 2</OrderedList.ListItem>
      <OrderedList.ListItem>
        test 3
        <OrderedList {...args}>
          <OrderedList.ListItem>test 1</OrderedList.ListItem>
          <OrderedList.ListItem>test 2</OrderedList.ListItem>
        </OrderedList>
      </OrderedList.ListItem>
    </OrderedList>
}`,...m.parameters?.docs?.source},description:{story:`List can be nested to one depth`,...m.parameters?.docs?.description}}}})))()}g();export{l as Default,p as Medium,m as Nested,u as None,f as Small,d as XSmall,h as __namedExportsOrder,c as default};