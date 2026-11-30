import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{r as t}from"./react-DYrPrLM4.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{n as r,r as i}from"./modes-Ct0L9w7r.js";import{n as a,t as o}from"./Radio-N62i4Qt3.js";var s,c,l,u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{t(),a(),r(),s=n(),c={title:`Components/Radio`,component:o,parameters:{docs:{subtitle:`A radio button is a round control that allows users to choose one option from a set. Also known as Radio.`},layout:`centered`},decorators:[e=>(0,s.jsx)(`div`,{className:`p-spacing-size-4`,children:e()})],tags:[`autodocs`,`version:2.1`]},l={parameters:{chromatic:{modes:i}},args:{name:`option-1`,label:`Option 1`,checked:!1,readOnly:!0}},u={args:{...l.args,name:`option-checked`,checked:!0,readOnly:!0}},d={args:{...l.args,name:`option-disabled`,disabled:!0}},f={args:{...d.args,checked:!0,readOnly:!0}},p={args:{...l.args,name:`option-error`,isError:!0}},m={args:{...p.args,name:`option-error`,checked:!0,readOnly:!0}},h={args:{...l.args,subLabel:`Some additional label text`}},g={args:{...l.args,label:void 0,"aria-label":`unchecked radio button`}},_={render:()=>(0,s.jsx)(`div`,{style:{display:`grid`,width:`320px`,gridTemplateColumns:`repeat(2, minmax(0, 1fr))`,gap:`16px`},children:(0,s.jsx)(o,{checked:!0,label:`Lorem ipsum dolor sit amet, consectetur adipiscing elit`,name:`option-long-label`,readOnly:!0})})},v=[`Default`,`Checked`,`Disabled`,`DisabledAndChecked`,`Error`,`ErrorAndChecked`,`WithSublabel`,`WithoutVisibleLabel`,`LongLabels`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  parameters: {
    chromatic: {
      modes: themeModes
    }
  },
  args: {
    name: 'option-1',
    label: 'Option 1',
    checked: false,
    readOnly: true
  }
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    name: 'option-checked',
    checked: true,
    readOnly: true
  }
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    name: 'option-disabled',
    disabled: true
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    ...Disabled.args,
    checked: true,
    readOnly: true
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    name: 'option-error',
    isError: true
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    ...Error.args,
    name: 'option-error',
    checked: true,
    readOnly: true
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    subLabel: 'Some additional label text'
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    label: undefined,
    'aria-label': 'unchecked radio button'
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: () => {
    const label = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit';
    return <div style={{
      display: 'grid',
      width: '320px',
      gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
      gap: '16px'
    }}>
        <Radio checked label={label} name="option-long-label" readOnly />
      </div>;
  }
}`,..._.parameters?.docs?.source}}}})))()}y();export{u as Checked,l as Default,d as Disabled,f as DisabledAndChecked,p as Error,m as ErrorAndChecked,_ as LongLabels,h as WithSublabel,g as WithoutVisibleLabel,v as __namedExportsOrder,c as default};