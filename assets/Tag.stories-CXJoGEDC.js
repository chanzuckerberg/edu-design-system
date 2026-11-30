import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{r as t}from"./react-DYrPrLM4.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{n as r,t as i}from"./FpoBlock-Dkmup5h-.js";import{n as a,r as o}from"./modes-Ct0L9w7r.js";import{n as s,t as c}from"./Tag-CrELmpwI.js";var l,u,d,f,p,m,h;function g(){return(g=e((()=>{t(),s(),r(),a(),l=n(),u={title:`Components/Tag`,component:c,parameters:{docs:{subtitle:`Status UI elements that visually represent metadata, attributes, or categorical information about an item. Tags usually represent system-generated information.`},layout:`centered`},args:{label:`Tag text`},argTypes:{hasOutline:{table:{disable:!0}},text:{table:{disable:!0}},variant:{table:{disable:!0}}},tags:[`autodocs`,`version:2.2.0`]},d={parameters:{chromatic:{modes:o}},render:e=>(0,l.jsxs)(`div`,{className:`gap-spacing-size-2 flex`,children:[(0,l.jsx)(c,{...e,status:`informational`}),(0,l.jsx)(c,{...e,status:`favorable`}),(0,l.jsx)(c,{...e,status:`warning`}),(0,l.jsx)(c,{...e,status:`critical`})]})},f={...d,args:{icon:`star-filled`}},p={parameters:d.parameters,args:{icon:`document`,label:`API Docs`,emphasis:`low`,status:`informational`}},m={...d,args:{icon:(0,l.jsx)(i,{size:16})}},h=[`Default`,`WithIcon`,`LowEmphasisInformational`,`WithFpoIconContent`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  parameters: {
    chromatic: {
      modes: themeModes
    }
  },
  render: args => <div className="gap-spacing-size-2 flex">
      <Tag {...args} status="informational" />
      <Tag {...args} status="favorable" />
      <Tag {...args} status="warning" />
      <Tag {...args} status="critical" />
    </div>
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  ...Default,
  args: {
    icon: 'star-filled'
  }
}`,...f.parameters?.docs?.source},description:{story:`Icons can be added to the left side of the text in the tag.`,...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  parameters: Default.parameters,
  args: {
    icon: 'document',
    label: 'API Docs',
    emphasis: 'low',
    status: 'informational'
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  ...Default,
  args: {
    icon: <FpoBlock size={16} />
  }
}`,...m.parameters?.docs?.source},description:{story:`The leading slot takes arbitrary content, not only an EDS icon name. The block below
stands in for whatever you supply, so the slot itself is the subject rather than the icon
that happened to be picked.`,...m.parameters?.docs?.description}}}})))()}g();export{d as Default,p as LowEmphasisInformational,m as WithFpoIconContent,f as WithIcon,h as __namedExportsOrder,u as default};