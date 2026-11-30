import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{r as t}from"./react-DYrPrLM4.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{n as r,t as i}from"./IconProvider-B21XM39p.js";import{n as a,t as o}from"./semanticIconOverrides-DR0LTV8c.js";import{n as s,r as c}from"./modes-Ct0L9w7r.js";import{n as l,t as u}from"./InlineNotification-CHzKQBA7.js";var d,f,p,m,h,g,_,v,y,b,x;function S(){return(S=e((()=>{t(),l(),a(),s(),r(),d=n(),f={title:`Components/InlineNotification`,component:u,parameters:{docs:{subtitle:`An alert is placed within a page section to provide a contextual notification. For example, an error that applies to multiple fields within a form.`},layout:`centered`},args:{title:`Inline notifications lorem ipsum text`,className:`w-[384px]`},tags:[`autodocs`,`version:2.2.1`]},p={parameters:{chromatic:{modes:c}}},m={args:{...p.args,subTitle:`Additional text which provides additional detail`}},h={args:{...p.args,subTitle:(0,d.jsxs)(`span`,{children:[(0,d.jsx)(`em`,{children:`Additional text`}),` which provides additional detail`]})}},g={args:{...m.args,status:`favorable`}},_={args:{...m.args,status:`warning`}},v={args:{...m.args,status:`critical`}},y={args:{title:`Long text inline notification. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.`}},b={args:{...v.args},decorators:[e=>(0,d.jsx)(i,{icons:o,children:e()})]},x=[`Default`,`WithSubTitle`,`WithFormattedSubTitle`,`Favorable`,`Warning`,`Critical`,`LongText`,`WithProvidedIcons`],p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  parameters: {
    chromatic: {
      modes: themeModes
    }
  }
}`,...p.parameters?.docs?.source}}},m.parameters={...m.parameters,docs:{...m.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    subTitle: 'Additional text which provides additional detail'
  }
}`,...m.parameters?.docs?.source}}},h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    subTitle: <span>
        <em>Additional text</em> which provides additional detail
      </span>
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    ...WithSubTitle.args,
    status: 'favorable'
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    ...WithSubTitle.args,
    status: 'warning'
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    ...WithSubTitle.args,
    status: 'critical'
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    title: 'Long text inline notification. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.'
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    ...Critical.args
  },
  decorators: [Story => <IconProvider icons={alternativeSemanticIcons}>{Story()}</IconProvider>]
}`,...b.parameters?.docs?.source},description:{story:"The status icon is the notification's whole signal of severity, so which glyph each status\ndraws comes from `IconProvider` and is the same here, on a `FieldNote`, and on a toast.\n\nHere `critical` becomes the outline version of the icon.",...b.parameters?.docs?.description}}}})))()}S();export{v as Critical,p as Default,g as Favorable,y as LongText,_ as Warning,h as WithFormattedSubTitle,b as WithProvidedIcons,m as WithSubTitle,x as __namedExportsOrder,f as default};