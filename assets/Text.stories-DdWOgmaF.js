import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{r as t}from"./react-DYrPrLM4.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{n as r,r as i}from"./Text-_oSiCe49.js";import{n as a,r as o}from"./modes-Ct0L9w7r.js";var s;function c(){return(c=e((()=>{s=`headline-xl.headline-lg.headline-md.headline-sm.headline-decorative-md.title-xl.title-lg.title-md.title-sm.title-xs.body-xl.body-xl-bold.body-lg.body-lg-bold.body-md.body-md-bold.body-sm.body-sm-bold.body-xs.body-xs-bold.label-xl.label-lg.label-md.label-sm.overline-lg.overline-md.overline-sm.caption-md.caption-sm.code-xl.code-lg.code-md.code-sm.code-xs`.split(`.`)})))()}var l,u,d,f,p,m,h,g,_;function v(){return(v=e((()=>{t(),i(),a(),c(),l=n(),u={title:`Components/Text`,component:r,parameters:{docs:{subtitle:"The Text component decorates `<p>`, `<span>`, and `<div>` with typographic variants."},layout:`centered`},argTypes:{children:{control:{type:`text`}}},decorators:[e=>(0,l.jsx)(`div`,{className:`m-spacing-size-2`,children:e()})],tags:[`autodocs`,`version:3.0`]},d={parameters:{chromatic:{modes:o}},args:{children:`Default <Text /> rendering`}},f={render:e=>(0,l.jsx)(`div`,{children:s.map(e=>(0,l.jsx)(r,{preset:e,children:e},e))})},p={args:{preset:`caption-md`,children:`Caption medium`}},m={render:e=>(0,l.jsxs)(`div`,{children:[(0,l.jsx)(r,{...e,preset:`code-xl`,children:`Code Extra Large`}),(0,l.jsx)(r,{...e,preset:`code-lg`,children:`Code Large`}),(0,l.jsx)(r,{...e,preset:`code-md`,children:`Code Medium`}),(0,l.jsx)(r,{...e,preset:`code-sm`,children:`Code Small`}),(0,l.jsx)(r,{...e,preset:`code-xs`,children:`Code Extra Small`})]})},h={args:{preset:`body-md`,children:`You can use utility classes to override the font family used for a given size`,className:`!font-3`}},g={render:e=>(0,l.jsxs)(`div`,{children:[(0,l.jsxs)(r,{...e,className:`text-utility-warning`,preset:`body-xl`,children:[`using `,(0,l.jsx)(`code`,{children:`text-utility-warning`}),` utility class`]}),(0,l.jsxs)(r,{...e,className:`text-utility-favorable`,preset:`body-lg`,children:[`using `,(0,l.jsx)(`code`,{children:`text-utility-favorable`}),` utility class`]}),(0,l.jsxs)(r,{...e,className:`text-utility-critical`,preset:`body-md`,children:[`using `,(0,l.jsx)(`code`,{children:`text-utility-critical`}),` utility class`]})]})},_=[`Default`,`AllPresets`,`CaptionMedium`,`CodePresets`,`OverridingFontFamily`,`UsingColorTokens`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  parameters: {
    chromatic: {
      modes: themeModes
    }
  },
  args: {
    children: 'Default <Text /> rendering'
  }
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: args => <div>
      {presets.map(preset => <Text key={preset} preset={preset}>
          {preset}
        </Text>)}
    </div>
}`,...f.parameters?.docs?.source},description:{story:"Every preset `Text` accepts. Presets that belong to a single component are not in this\nlist, and not available on `Text`: they carry that component's own treatment, so they\ncan change when the component does.",...f.parameters?.docs?.description}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  args: {
    preset: 'caption-md',
    children: 'Caption medium'
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  render: args => <div>
      <Text {...args} preset="code-xl">
        Code Extra Large
      </Text>
      <Text {...args} preset="code-lg">
        Code Large
      </Text>
      <Text {...args} preset="code-md">
        Code Medium
      </Text>
      <Text {...args} preset="code-sm">
        Code Small
      </Text>
      <Text {...args} preset="code-xs">
        Code Extra Small
      </Text>
    </div>
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    preset: 'body-md',
    children: 'You can use utility classes to override the font family used for a given size',
    className: '!font-3'
  }
}`,...h.parameters?.docs?.source},description:{story:`If a design calls for a different font family to apply to a given preset, you can use a utility class or style to override the font family value.`,...h.parameters?.docs?.description}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  render: args => <div>
      <Text {...args} className="text-utility-warning" preset="body-xl">
        using <code>text-utility-warning</code> utility class
      </Text>
      <Text {...args} className="text-utility-favorable" preset="body-lg">
        using <code>text-utility-favorable</code> utility class
      </Text>
      <Text {...args} className="text-utility-critical" preset="body-md">
        using <code>text-utility-critical</code> utility class
      </Text>
    </div>
}`,...g.parameters?.docs?.source},description:{story:"Here, we demonstrate how to use utility classes to augment the text.\nNote that when present, `preset` will override the deprecated props.",...g.parameters?.docs?.description}}}})))()}v();export{f as AllPresets,p as CaptionMedium,m as CodePresets,d as Default,h as OverridingFontFamily,g as UsingColorTokens,_ as __namedExportsOrder,u as default};