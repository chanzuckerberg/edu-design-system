import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{r as t}from"./react-DYrPrLM4.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{n as r,t as i}from"./IconProvider-B21XM39p.js";import{n as a,t as o}from"./FpoBlock-Dkmup5h-.js";import{n as s,t as c}from"./semanticIconOverrides-DR0LTV8c.js";import{n as l,r as u}from"./modes-Ct0L9w7r.js";import{n as d,t as f}from"./InputChip-CNsLPiiE.js";var p,m,h,g,_,v,y,b;function x(){return(x=e((()=>{t(),d(),a(),s(),l(),r(),p=n(),m={title:`Components/InputChip`,component:f,parameters:{docs:{subtitle:`Compact, interactive UI element used to display user-generated information.`}},argTypes:{onClick:{control:!1},leadingComponent:{control:!1}},tags:[`autodocs`,`version:1.1`]},h={parameters:{chromatic:{modes:u}},args:{label:`Chip Label`,onClick:()=>{}}},g={args:{...h.args,leadingComponent:`person-encircled`}},_={args:{...h.args,isDisabled:!0}},v={args:{...h.args,leadingComponent:(0,p.jsx)(o,{size:14})}},y={args:{...g.args},decorators:[e=>(0,p.jsx)(i,{icons:c,children:e()})]},b=[`Default`,`WithLeadingIcon`,`Disabled`,`WithFpoLeadingContent`,`WithProvidedIcons`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  parameters: {
    chromatic: {
      modes: themeModes
    }
  },
  args: {
    label: 'Chip Label',
    onClick: () => {}
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    leadingComponent: 'person-encircled'
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    isDisabled: true
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    leadingComponent: <FpoBlock size={14} />
  }
}`,...v.parameters?.docs?.source},description:{story:`The leading slot takes arbitrary content, not only an EDS icon name. The block below
stands in for whatever you supply, so the slot itself is the subject rather than the icon
that happened to be picked.

The slot's icon carries no explicit size, so it falls back to \`1em\` and resolves to 14px
against the chip's own type. The block matches that.`,...v.parameters?.docs?.description}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    ...WithLeadingIcon.args
  },
  decorators: [Story => <IconProvider icons={alternativeSemanticIcons}>{Story()}</IconProvider>]
}`,...y.parameters?.docs?.source},description:{story:`The chip's action button comes from \`IconProvider\`, so it carries the same mark as the
close button on a \`Modal\` or a notification.

The leading slot is not part of that. It is the consumer's to fill, per chip, and the
provider says nothing about it.`,...y.parameters?.docs?.description}}}})))()}x();export{h as Default,_ as Disabled,v as WithFpoLeadingContent,g as WithLeadingIcon,y as WithProvidedIcons,b as __namedExportsOrder,m as default};