import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{r as t}from"./react-DYrPrLM4.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{n as r,r as i}from"./modes-Ct0L9w7r.js";import{n as a,t as o}from"./NumberIcon-C5bcgkkz.js";var s,c,l,u,d,f,p,m,h,g;function _(){return(_=e((()=>{t(),a(),r(),s=n(),c={title:`Components/NumberIcon`,component:o,parameters:{docs:{subtitle:`Treats a numeral as an icon by wrapping it in a container and adding color/spacing.`},layout:`centered`},args:{"aria-label":`number icon example`,number:1},decorators:[e=>(0,s.jsx)(`div`,{className:`p-spacing-size-4`,children:e()})],tags:[`autodocs`,`version:2.2.0`]},l={parameters:{chromatic:{modes:i}}},u={args:{status:`default`},render:e=>(0,s.jsxs)(s.Fragment,{children:[(0,s.jsx)(o,{number:2,size:`md`,...e}),(0,s.jsx)(o,{number:3,size:`lg`,...e})]}),decorators:[e=>(0,s.jsx)(`div`,{className:`flex flex-wrap gap-1`,children:e()})]},d={args:{...u.args,isInteractive:!0},render:u.render},f={args:{...u.args,status:`completed`},render:u.render,decorators:u.decorators},p={args:{...u.args,status:`incomplete`},render:u.render,decorators:u.decorators},m={argTypes:{number:{table:{disable:!0}},"aria-label":{table:{disable:!0}}},render:e=>(0,s.jsx)(`div`,{children:[0,1,2,3,4,5,6,7,8,9,10,21,32,43,54,65,76,87,98].map(t=>(0,s.jsx)(o,{...e,"aria-label":`Step ${t}`,number:t},t))})},h={tags:[`code-only`],render:()=>(0,s.jsxs)(`div`,{className:`flex flex-wrap gap-1`,children:[(0,s.jsx)(o,{"aria-label":`Item 1`,number:1,size:`md`}),(0,s.jsx)(o,{"aria-label":`Item 2`,number:2,size:`md`}),(0,s.jsx)(o,{"aria-label":`Item 3`,number:3,size:`md`}),(0,s.jsx)(o,{"aria-label":`Item 4`,number:4,size:`md`}),(0,s.jsx)(o,{"aria-label":`Item 5`,number:5,size:`md`}),(0,s.jsx)(o,{"aria-label":`Item 6`,number:6,size:`md`})]})},g=[`Default`,`Sizes`,`IsInteractive`,`Completed`,`Incomplete`,`DifferentNumbers`,`NumberIconList`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  parameters: {
    chromatic: {
      modes: themeModes
    }
  }
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    status: 'default'
  },
  render: args => {
    return <>
        <NumberIcon number={2} size="md" {...args} />
        <NumberIcon number={3} size="lg" {...args} />
      </>;
  },
  decorators: [Story => <div className="flex flex-wrap gap-1">{Story()}</div>]
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    ...Sizes.args,
    isInteractive: true
  },
  render: Sizes.render
}`,...d.parameters?.docs?.source},description:{story:"`NumberIcon` can be used in interactive contexts, when wrapped by a navigable or interactive element.",...d.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    ...Sizes.args,
    status: 'completed'
  },
  render: Sizes.render,
  decorators: Sizes.decorators
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    ...Sizes.args,
    status: 'incomplete'
  },
  render: Sizes.render,
  decorators: Sizes.decorators
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  /**
   * Disables controls for args that have no affect on this story
   */
  argTypes: {
    number: {
      table: {
        disable: true
      }
    },
    'aria-label': {
      table: {
        disable: true
      }
    }
  },
  render: args => <div>
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 21, 32, 43, 54, 65, 76, 87, 98].map(number => <NumberIcon key={number} {...args} aria-label={\`Step \${number}\`} number={number} />)}
    </div>
}`,...m.parameters?.docs?.source},description:{story:"`NumberIcon` supports individual digits, with a maximum of two digits. By default,\nthey are positioned as block-level elements. use `flex` or `display` to update positioning.",...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  tags: ['code-only'],
  render: () => <div className="flex flex-wrap gap-1">
      <NumberIcon aria-label="Item 1" number={1} size="md" />
      <NumberIcon aria-label="Item 2" number={2} size="md" />
      <NumberIcon aria-label="Item 3" number={3} size="md" />
      <NumberIcon aria-label="Item 4" number={4} size="md" />
      <NumberIcon aria-label="Item 5" number={5} size="md" />
      <NumberIcon aria-label="Item 6" number={6} size="md" />
    </div>
}`,...h.parameters?.docs?.source},description:{story:`This Implementation example shows how to use Number Icon to build a stepper-like component.

- incomplete rows are aligned with each number icon to show progress`,...h.parameters?.docs?.description}}}})))()}_();export{f as Completed,l as Default,m as DifferentNumbers,p as Incomplete,d as IsInteractive,h as NumberIconList,u as Sizes,g as __namedExportsOrder,c as default};