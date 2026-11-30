import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{r as t}from"./react-DYrPrLM4.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{n as r,r as i}from"./modes-Ct0L9w7r.js";import{n as a,t as o}from"./ScrollWrapper-B-DgUPWB.js";var s,c,l,u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{t(),a(),r(),s=n(),{userEvent:c,within:l}=__STORYBOOK_MODULE_TEST__,u={title:`Components/ScrollWrapper`,component:o,parameters:{docs:{subtitle:`A wrapper that shows and hides shadows along the edges of scrollable content.`}},decorators:[e=>(0,s.jsx)(`div`,{className:`p-spacing-size-4`,children:(0,s.jsx)(`div`,{className:`bg-utility-default-lowEmphasis dark:bg-dark-utility-default-lowEmphasis h-[200px] w-[200px]`,children:e()})})],tags:[`version:1.1`]},d={parameters:{chromatic:{modes:i}},args:{},render:e=>(0,s.jsx)(o,{...e,children:(0,s.jsx)(`div`,{className:`p-spacing-size-3 h-[300px] w-[300px]`,"data-testid":`scrollContent`})})},f={args:{...d.args},parameters:{snapshot:{skip:!0}},render:d.render,play:async({canvasElement:e})=>{await c.tab(),l(e).getByTestId(`scrollContent`).parentElement?.scrollBy({top:50,left:0}),await c.tab()}},p={args:{...d.args,orientation:`horizontal`},parameters:{snapshot:{skip:!0}},render:d.render,play:async({canvasElement:e})=>{await c.tab(),l(e).getByTestId(`scrollContent`).parentElement?.scrollBy({top:0,left:50}),await c.tab()}},m={args:{shadowType:`contain`},render:e=>(0,s.jsx)(o,{...e,children:(0,s.jsx)(`div`,{className:`h-[300px] w-[300px]`,"data-testid":`scrollContent`})})},h={args:{...m.args},parameters:{snapshot:{skip:!0}},render:m.render,play:async({canvasElement:e})=>{await c.tab(),l(e).getByTestId(`scrollContent`).parentElement?.scrollBy({top:50,left:0}),await c.tab()}},g={args:{...m.args,orientation:`horizontal`},parameters:{snapshot:{skip:!0}},render:m.render,play:async({canvasElement:e})=>{await c.tab(),l(e).getByTestId(`scrollContent`).parentElement?.scrollBy({top:0,left:50}),await c.tab()}},_=[`Default`,`DefaultVerticalScrolled`,`DefaultHorizontalScrolled`,`ContainVertical`,`ContainVerticalScrolled`,`ContainHorizontalScrolled`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  parameters: {
    chromatic: {
      modes: themeModes
    }
  },
  args: {},
  render: args => <ScrollWrapper {...args}>
      <div className="p-spacing-size-3 h-[300px] w-[300px]" data-testid="scrollContent"></div>
    </ScrollWrapper>
}`,...d.parameters?.docs?.source},description:{story:`Using the scroll wrapper relies on a few fixed height containers above and below the component.
This shows how, if you have an outer container of a small height, and the content within can be
taller, the scroll wrapper can be inserted in between, and allow for the content to be revealed as needed.`,...d.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args
  },
  parameters: {
    snapshot: {
      skip: true
    }
  },
  render: Default.render,
  play: async ({
    canvasElement
  }) => {
    await userEvent.tab();
    const canvas = within(canvasElement);
    const scrollable = canvas.getByTestId('scrollContent').parentElement;
    scrollable?.scrollBy({
      top: 50,
      left: 0
    });
    await userEvent.tab();
  }
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    orientation: 'horizontal'
  },
  parameters: {
    snapshot: {
      skip: true
    }
  },
  render: Default.render,
  play: async ({
    canvasElement
  }) => {
    await userEvent.tab();
    const canvas = within(canvasElement);
    const scrollable = canvas.getByTestId('scrollContent').parentElement;
    scrollable?.scrollBy({
      top: 0,
      left: 50
    });
    await userEvent.tab();
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    shadowType: 'contain'
  },
  render: args => <ScrollWrapper {...args}>
      <div className="h-[300px] w-[300px]" data-testid="scrollContent"></div>
    </ScrollWrapper>
}`,...m.parameters?.docs?.source},description:{story:`Shadows can be kept within the edge of the container, taking on a concave appearance`,...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    ...ContainVertical.args
  },
  parameters: {
    snapshot: {
      skip: true
    }
  },
  render: ContainVertical.render,
  play: async ({
    canvasElement
  }) => {
    await userEvent.tab();
    const canvas = within(canvasElement);
    const scrollable = canvas.getByTestId('scrollContent').parentElement;
    scrollable?.scrollBy({
      top: 50,
      left: 0
    });
    await userEvent.tab();
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    ...ContainVertical.args,
    orientation: 'horizontal'
  },
  parameters: {
    snapshot: {
      skip: true
    }
  },
  render: ContainVertical.render,
  play: async ({
    canvasElement
  }) => {
    await userEvent.tab();
    const canvas = within(canvasElement);
    const scrollable = canvas.getByTestId('scrollContent').parentElement;
    scrollable?.scrollBy({
      top: 0,
      left: 50
    });
    await userEvent.tab();
  }
}`,...g.parameters?.docs?.source}}}})))()}v();export{g as ContainHorizontalScrolled,m as ContainVertical,h as ContainVerticalScrolled,d as Default,p as DefaultHorizontalScrolled,f as DefaultVerticalScrolled,_ as __namedExportsOrder,u as default};