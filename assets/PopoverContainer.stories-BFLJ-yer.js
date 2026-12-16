import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{G as t,nt as n}from"./iframe-DxT2znWy.js";import{n as r,r as i}from"./modes-Df1zTR4R.js";import{n as a,t as o}from"./PopoverContainer-Ck4Q1OD6.js";import{n as s,t as c}from"./PopoverListItem-CtqBbT15.js";var l,u,d,f;function p(){return(p=e((()=>{n(),a(),r(),s(),l=t(),u={title:`Components/PopoverContainer`,component:o,parameters:{docs:{subtitle:`A standardized container for the content shown by popover components.`},layout:`centered`},argTypes:{children:{control:!1}},decorators:[e=>(0,l.jsx)(`div`,{className:`p-spacing-size-4`,children:e()})],tags:[`autodocs`,`version:2.1.0`]},d={parameters:{chromatic:{modes:i}},args:{children:(0,l.jsxs)(l.Fragment,{children:[(0,l.jsxs)(`div`,{"aria-label":`test items`,role:`group`,children:[(0,l.jsx)(c,{leadingContent:`arrow-down`,children:`test 1`}),(0,l.jsx)(c,{leadingContent:`arrow-left`,children:`test 2`}),(0,l.jsx)(c,{leadingContent:`arrow-up`,children:`test 3`})]}),(0,l.jsx)(`div`,{"aria-label":`actions`,role:`group`,children:(0,l.jsx)(c,{isDestructiveAction:!0,leadingContent:`arrow-right`,children:`Delete All`})})]})}},f=[`Default`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  parameters: {
    chromatic: {
      modes: themeModes
    }
  },
  args: {
    children: <>
        <div aria-label="test items" role="group">
          <PopoverListItem leadingContent="arrow-down">test 1</PopoverListItem>
          <PopoverListItem leadingContent="arrow-left">test 2</PopoverListItem>
          <PopoverListItem leadingContent="arrow-up">test 3</PopoverListItem>
        </div>
        <div aria-label="actions" role="group">
          <PopoverListItem isDestructiveAction leadingContent="arrow-right">
            Delete All
          </PopoverListItem>
        </div>
      </>
  }
}`,...d.parameters?.docs?.source},description:{story:"You can group list items with this generic container. See `PopoverListItem` for more information.",...d.parameters?.docs?.description}}}})))()}p();export{d as Default,f as __namedExportsOrder,u as default};