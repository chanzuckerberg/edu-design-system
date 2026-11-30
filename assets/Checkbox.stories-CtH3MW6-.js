import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{r as t}from"./react-DYrPrLM4.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{n as r,r as i}from"./modes-Ct0L9w7r.js";import{n as a,t as o}from"./Checkbox-zkw1Xunn.js";var s,c,l,u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{t(),a(),r(),s=n(),c={title:`Components/Checkbox`,component:o,args:{label:`Checkbox`},parameters:{docs:{subtitle:`Checkboxes indicate if something is selected or unselected and allow users to choose one or more options.`},layout:`centered`},argTypes:{disabled:{control:`boolean`}},decorators:[e=>(0,s.jsx)(`div`,{className:`p-spacing-size-4`,children:e()})],tags:[`autodocs`,`version:2.2`]},l={parameters:{chromatic:{modes:i}}},u={args:{subLabel:`Additional descriptive text`}},d={args:{isError:!0,label:`In error state`}},f={...l,args:{defaultChecked:!0}},p={...l,args:{defaultChecked:!0},decorators:[e=>(0,s.jsx)(`div`,{style:{fontSize:`10px`},children:e()})]},m={args:{indeterminate:!0}},h={render:e=>(0,s.jsxs)(`div`,{className:`p-0`,children:[(0,s.jsx)(o,{...e,checked:!1,disabled:!0,label:`Disabled`}),(0,s.jsx)(o,{...e,checked:!0,disabled:!0,label:`Disabled`}),(0,s.jsx)(o,{...e,disabled:!0,indeterminate:!0,label:`Disabled`})]}),parameters:{snapshot:{skip:!0}}},g={args:{"aria-label":`a checkbox has no name`,label:void 0}},_={args:{label:`Lorem ipsum dolor sit amet, consectetur adipiscing elit`}},v=[`Default`,`WithSublabel`,`Error`,`Checked`,`GlyphIsConsistent`,`Indeterminate`,`Disabled`,`WithoutVisibleLabel`,`LongLabels`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  parameters: {
    chromatic: {
      modes: themeModes
    }
  }
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    subLabel: 'Additional descriptive text'
  }
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    isError: true,
    label: 'In error state'
  }
}`,...d.parameters?.docs?.source},description:{story:`Checkboxes can have an error state`,...d.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  ...Default,
  args: {
    defaultChecked: true
  }
}`,...f.parameters?.docs?.source},description:{story:`Checkboxes can, of course, can be checked`,...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  ...Default,
  args: {
    defaultChecked: true
  },
  decorators: [Story => <div style={{
    fontSize: '10px'
  }}>{Story()}</div>]
}`,...p.parameters?.docs?.source},description:{story:`The checkbox glyph is not affected by any wrapping of font resizing`,...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    indeterminate: true
  }
}`,...m.parameters?.docs?.source},description:{story:`Checkboxes can be in an indeterminate state, marking a partially checked state`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  render: args => <div className="p-0">
      <Checkbox {...args} checked={false} disabled label="Disabled" />
      <Checkbox {...args} checked disabled label="Disabled" />
      <Checkbox {...args} disabled indeterminate label="Disabled" />
    </div>,
  parameters: {
    snapshot: {
      skip: true
    }
  }
}`,...h.parameters?.docs?.source},description:{story:"`Checkbox` can be disabled in each available state.",...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    'aria-label': 'a checkbox has no name',
    label: undefined
  }
}`,...g.parameters?.docs?.source},description:{story:"`Checkbox` doesn't require a visible label if `aria-label` is provided.",...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit'
  }
}`,..._.parameters?.docs?.source},description:{story:`Long labels will sit adjacent to the text box, and allow clicking to change the state of the checkbox. When constrained,
the text will wrap, fixing the checkbox to the top edge.`,..._.parameters?.docs?.description}}}})))()}y();export{f as Checked,l as Default,h as Disabled,d as Error,p as GlyphIsConsistent,m as Indeterminate,_ as LongLabels,u as WithSublabel,g as WithoutVisibleLabel,v as __namedExportsOrder,c as default};