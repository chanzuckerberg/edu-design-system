import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{r as t}from"./react-DYrPrLM4.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{n as r,r as i}from"./modes-Ct0L9w7r.js";import{n as a,t as o}from"./Button-Cm_Ctvog.js";import{n as s,t as c}from"./ButtonGroup-idF4k8g9.js";var l,u,d,f,p,m,h,g;function _(){return(_=e((()=>{t(),s(),r(),a(),l=n(),u={title:`Components/ButtonGroup`,component:c,args:{children:(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)(o,{rank:`primary`,children:`Button 1`}),(0,l.jsx)(o,{rank:`secondary`,children:`Button 2`})]})},argTypes:{buttonLayout:{options:[`horizontal`,`vertical`,`horizontal-progressive`]},children:{control:!1}},decorators:[e=>(0,l.jsx)(`div`,{className:`p-spacing-size-4`,children:e()})],tags:[`autodocs`,`version:2.0.1`]},d={parameters:{chromatic:{modes:i}}},f={args:{buttonLayout:`vertical`}},p={args:{buttonLayout:`horizontal-progressive`},parameters:{layout:`centered`},render:e=>(0,l.jsxs)(c,{...e,className:`flex w-[400px]`,children:[(0,l.jsx)(o,{className:`flex-1`,rank:`primary`,children:`Confirm`}),(0,l.jsx)(o,{className:`flex-1`,rank:`secondary`,children:`Cancel`})]})},m={args:{buttonLayout:`horizontal-progressive`},parameters:{layout:`centered`},render:e=>(0,l.jsxs)(c,{...e,className:`flex w-[400px]`,children:[(0,l.jsx)(o,{className:`flex-1`,isDisabled:!0,rank:`primary`,children:`Confirm`}),(0,l.jsx)(o,{className:`flex-1`,isDisabled:!0,rank:`secondary`,children:`Cancel`})]})},h={args:{buttonLayout:`horizontal-progressive`,children:(0,l.jsxs)(l.Fragment,{children:[(0,l.jsx)(o,{rank:`primary`,children:`Primary Button`}),(0,l.jsx)(o,{className:`-ml-spacing-size-2`,rank:`tertiary`,children:`Tertiary Button`})]})}},g=[`Default`,`Vertical`,`HorizontalProgressive`,`HorizontalProgressiveDisabled`,`HorizontalProgressiveTertiary`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  parameters: {
    chromatic: {
      modes: themeModes
    }
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    buttonLayout: 'vertical'
  }
}`,...f.parameters?.docs?.source},description:{story:`Buttons can have a vertical layout.`,...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    buttonLayout: 'horizontal-progressive'
  },
  parameters: {
    layout: 'centered'
  },
  render: args => <ButtonGroup {...args} className="flex w-[400px]">
      <Button className="flex-1" rank="primary">
        Confirm
      </Button>
      <Button className="flex-1" rank="secondary">
        Cancel
      </Button>
    </ButtonGroup>
}`,...p.parameters?.docs?.source},description:{story:"Primary and secondary buttons can be put along the edges of the tertiary `Button` no matter the width.",...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    buttonLayout: 'horizontal-progressive'
  },
  parameters: {
    layout: 'centered'
  },
  render: args => <ButtonGroup {...args} className="flex w-[400px]">
      <Button className="flex-1" isDisabled rank="primary">
        Confirm
      </Button>
      <Button className="flex-1" isDisabled rank="secondary">
        Cancel
      </Button>
    </ButtonGroup>
}`,...m.parameters?.docs?.source},description:{story:"Buttons can also be disabled in `ButtonGroup`.",...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    buttonLayout: 'horizontal-progressive',
    children: <>
        <Button rank="primary">Primary Button</Button>
        <Button className="-ml-spacing-size-2" rank="tertiary">
          Tertiary Button
        </Button>
      </>
  }
}`,...h.parameters?.docs?.source},description:{story:"When using a tertiary button, you may adjust the layout to nudge the button's alignment to better flow\nwith adjacent content. Use `-ml-X` to set a negative margin within the `ButtonGroup`.",...h.parameters?.docs?.description}}}})))()}_();export{d as Default,p as HorizontalProgressive,m as HorizontalProgressiveDisabled,h as HorizontalProgressiveTertiary,f as Vertical,g as __namedExportsOrder,u as default};