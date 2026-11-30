import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{r as t}from"./react-DYrPrLM4.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{n as r,t as i}from"./Heading-DlfHKj9N.js";import{n as a,r as o}from"./modes-Ct0L9w7r.js";var s,c,l,u,d,f,p,m,h,g,_,v;function y(){return(y=e((()=>{t(),r(),a(),s=n(),c={title:`Components/Heading`,component:i,parameters:{docs:{subtitle:"A component for styling heading text (`<h1>`-`<h6>`)."},layout:`centered`},tags:[`autodocs`,`version:3.0`]},l={parameters:{chromatic:{modes:o}},args:{children:`Default Heading`}},u={args:{as:`h1`,children:`Heading 1`}},d={args:{as:`h2`,children:`Heading 2`}},f={args:{as:`h3`,children:`Heading 3`}},p={args:{as:`h4`,children:`Heading 4`}},m={args:{as:`h5`,children:`Heading 5`}},h={args:{as:`h6`,children:`Heading 6`}},g={render:e=>(0,s.jsxs)(`div`,{children:[(0,s.jsxs)(i,{...e,as:`h1`,children:[`Page title, default `,(0,s.jsx)(`code`,{children:`headline-lg`})]}),(0,s.jsxs)(i,{...e,as:`h2`,children:[`Section, default `,(0,s.jsx)(`code`,{children:`headline-md`})]}),(0,s.jsxs)(i,{...e,as:`h2`,preset:`title-md`,children:[`Section, still an `,(0,s.jsx)(`code`,{children:`h2`}),`, drawn as `,(0,s.jsx)(`code`,{children:`title-md`})]})]})},_={render:e=>(0,s.jsxs)(`div`,{children:[(0,s.jsxs)(i,{...e,className:`text-utility-warning`,preset:`title-md`,children:[`using `,(0,s.jsx)(`code`,{children:`text-utility-warning`}),` utility class`]}),(0,s.jsxs)(i,{...e,as:`h2`,className:`text-utility-favorable`,preset:`title-md`,children:[`using `,(0,s.jsx)(`code`,{children:`text-utility-favorable`}),` utility class and preset override`]}),(0,s.jsxs)(i,{...e,className:`text-utility-critical`,preset:`title-md`,children:[`using `,(0,s.jsx)(`code`,{children:`text-utility-critical`}),` utility class`]}),(0,s.jsx)(i,{className:`text-[var(--eds-theme-color-text-utility-favorable)]`,preset:`title-md`,children:`using color with token in utility class and preset override`})]})},v=[`Default`,`Heading1`,`Heading2`,`Heading3`,`Heading4`,`Heading5`,`Heading6`,`StructureAndTreatment`,`UsingColorTokens`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  parameters: {
    chromatic: {
      modes: themeModes
    }
  },
  args: {
    children: 'Default Heading'
  }
}`,...l.parameters?.docs?.source},description:{story:"The default `Heading` sets a level-one header tag `<h1>` with the prescribed default preset.\n\n`as` comes from document structure and `preset` comes from design: set `as` to the level\nthe page outline calls for, and `preset` only when the design asks for a treatment other\nthan that level's default.",...l.parameters?.docs?.description}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
  args: {
    as: 'h1',
    children: 'Heading 1'
  }
}`,...u.parameters?.docs?.source},description:{story:"When using `h1`, the default preset maps to `headline-lg`",...u.parameters?.docs?.description}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: {
    as: 'h2',
    children: 'Heading 2'
  }
}`,...d.parameters?.docs?.source},description:{story:"When using `h2`, the default preset maps to `headline-md`",...d.parameters?.docs?.description}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  args: {
    as: 'h3',
    children: 'Heading 3'
  }
}`,...f.parameters?.docs?.source},description:{story:"When using `h3`, the default preset maps to `headline-sm`",...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    as: 'h4',
    children: 'Heading 4'
  }
}`,...p.parameters?.docs?.source},description:{story:"When using `h4`, the default preset maps to `title-lg`",...p.parameters?.docs?.description}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    as: 'h5',
    children: 'Heading 5'
  }
}`,...m.parameters?.docs?.source},description:{story:"When using `h5`, the default preset maps to `title-md`",...m.parameters?.docs?.description}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    as: 'h6',
    children: 'Heading 6'
  }
}`,...h.parameters?.docs?.source},description:{story:"When using `h6`, the default preset maps to `title-sm`",...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: args => <div>
      <Heading {...args} as="h1">
        Page title, default <code>headline-lg</code>
      </Heading>
      <Heading {...args} as="h2">
        Section, default <code>headline-md</code>
      </Heading>
      <Heading {...args} as="h2" preset="title-md">
        Section, still an <code>h2</code>, drawn as <code>title-md</code>
      </Heading>
    </div>
}`,...g.parameters?.docs?.source},description:{story:"`as` and `preset` answer different questions, so they can be set independently.\n\nHere the outline is a page title followed by two sections, so the tags are `h1`, `h2`,\n`h2`. The second section is drawn smaller in the design, so it takes a `preset` of\n`title-md` while staying an `h2`. Screen readers still read three headings at the levels\nthe outline calls for.",...g.parameters?.docs?.description}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  render: args => <div>
      <Heading {...args} className="text-utility-warning" preset="title-md">
        using <code>text-utility-warning</code> utility class
      </Heading>
      <Heading {...args} as="h2" className="text-utility-favorable" preset="title-md">
        using <code>text-utility-favorable</code> utility class and preset
        override
      </Heading>
      <Heading {...args} className="text-utility-critical" preset="title-md">
        using <code>text-utility-critical</code> utility class
      </Heading>
      <Heading className="text-[var(--eds-theme-color-text-utility-favorable)]" preset="title-md">
        using color with token in utility class and preset override
      </Heading>
    </div>
}`,..._.parameters?.docs?.source},description:{story:`Here we demonstrate how to use utility classes to augment the headings.`,..._.parameters?.docs?.description}}}})))()}y();export{l as Default,u as Heading1,d as Heading2,f as Heading3,p as Heading4,m as Heading5,h as Heading6,g as StructureAndTreatment,_ as UsingColorTokens,v as __namedExportsOrder,c as default};