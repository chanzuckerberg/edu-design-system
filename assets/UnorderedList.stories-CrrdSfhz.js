import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{r as t}from"./react-DYrPrLM4.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{n as r,r as i}from"./modes-Ct0L9w7r.js";import{n as a,r as o}from"./List-_fgwo47V.js";var s,c,l,u,d,f,p,m,h,g;function _(){return(_=e((()=>{t(),o(),r(),s=n(),c={title:`Components/UnorderedList`,component:a,parameters:{docs:{subtitle:`Structures related content into a skimmable vertical layout.`},layout:`centered`},args:{markerType:`default`,children:(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(a.ListItem,{children:`test 1`}),(0,s.jsx)(a.ListItem,{children:`test 2`}),(0,s.jsx)(a.ListItem,{children:`test 3`})]})},argTypes:{children:{control:!1,description:"Content of the list (essentially the series of `.ListItem`s within the list)"}},tags:[`autodocs`,`version:1.0`]},l={parameters:{chromatic:{modes:i}}},u={args:{markerType:`none`}},d={args:{size:`xs`}},f={args:{size:`sm`}},p={args:{size:`md`}},m={args:{children:(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(a.ListItem,{className:`list-['+']`,children:`test 1`}),(0,s.jsx)(a.ListItem,{className:`list-['–']`,children:`test 2`}),(0,s.jsx)(a.ListItem,{className:`list-['*']`,children:`test 3`})]})}},h={render:e=>(0,s.jsxs)(a,{...e,children:[(0,s.jsx)(a.ListItem,{children:`test 1`}),(0,s.jsx)(a.ListItem,{children:`test 2`}),(0,s.jsxs)(a.ListItem,{children:[`test 3`,(0,s.jsxs)(a,{...e,children:[(0,s.jsx)(a.ListItem,{children:`test 1`}),(0,s.jsx)(a.ListItem,{children:`test 2`})]})]})]})},g=[`Default`,`None`,`XSmall`,`Small`,`Medium`,`CustomMarker`,`Nested`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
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
  args: {
    children: <>
        <UnorderedList.ListItem className="list-['+']">
          test 1
        </UnorderedList.ListItem>
        <UnorderedList.ListItem className="list-['–']">
          test 2
        </UnorderedList.ListItem>
        <UnorderedList.ListItem className="list-['*']">
          test 3
        </UnorderedList.ListItem>
      </>
  }
}`,...m.parameters?.docs?.source},description:{story:`You can add custom markers to any list item by specifying a \`list-style-type\` value for the given row.

This example uses TailwindCSS to specify a utility class with custom characters`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: args => <UnorderedList {...args}>
      <UnorderedList.ListItem>test 1</UnorderedList.ListItem>
      <UnorderedList.ListItem>test 2</UnorderedList.ListItem>
      <UnorderedList.ListItem>
        test 3
        <UnorderedList {...args}>
          <UnorderedList.ListItem>test 1</UnorderedList.ListItem>
          <UnorderedList.ListItem>test 2</UnorderedList.ListItem>
        </UnorderedList>
      </UnorderedList.ListItem>
    </UnorderedList>
}`,...h.parameters?.docs?.source},description:{story:`List can be nested to one depth`,...h.parameters?.docs?.description}}}})))()}_();export{m as CustomMarker,l as Default,p as Medium,h as Nested,u as None,f as Small,d as XSmall,g as __namedExportsOrder,c as default};