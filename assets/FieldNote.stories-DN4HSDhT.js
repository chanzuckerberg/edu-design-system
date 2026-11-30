import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{r as t}from"./react-DYrPrLM4.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{n as r,t as i}from"./IconProvider-B21XM39p.js";import{n as a,r as o}from"./Text-_oSiCe49.js";import{n as s,t as c}from"./semanticIconOverrides-DR0LTV8c.js";import{n as l,r as u}from"./modes-Ct0L9w7r.js";import{n as d,t as f}from"./Link-DkggVAfv.js";import{n as p,t as m}from"./FieldNote-BAohHXri.js";var h,g,_,v,y,b,x,S,C;function w(){return(w=e((()=>{t(),p(),s(),l(),r(),d(),o(),h=n(),g={title:`Components/FieldNote`,component:m,parameters:{docs:{subtitle:`Fieldnote component wraps text to describe other components.`},layout:`centered`},tags:[`autodocs`,`version:2.0`]},_={parameters:{chromatic:{modes:u}},args:{children:`This is a fieldnote.`,id:`field-1`}},v={args:{children:`This is a fieldnote.`,id:`field-1`,status:`critical`}},y={args:{...v.args,children:`Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla amet, massa ultricies iaculis. Quam lacus maecenas nibh malesuada. Attristique et ullamcorper rhoncus amet pharetra aliquet tortor. Suscipit dui, nunc sit dui tellus massa laoreet tellus.`}},b={args:{children:`This is a fieldnote.`,id:`field-1`,status:`warning`}},x={args:{children:(0,h.jsxs)(`div`,{className:`max-w-xl`,children:[(0,h.jsx)(a,{className:`mb-6`,children:`Here is a field note that involves:`}),(0,h.jsxs)(`ul`,{className:`ml-4 list-disc`,children:[(0,h.jsx)(`li`,{children:`Multiple lines`}),(0,h.jsx)(`li`,{children:`Arbitrary HTML text`}),(0,h.jsxs)(`li`,{children:[`Even `,(0,h.jsx)(f,{href:`#`,children:`text links`})]})]})]}),id:`field-1`}},S={args:{...v.args},decorators:[e=>(0,h.jsx)(i,{icons:c,children:e()})]},C=[`Default`,`WithErrorIcon`,`WithLongText`,`WithWarningIcon`,`WithText`,`WithProvidedIcons`],_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  parameters: {
    chromatic: {
      modes: themeModes
    }
  },
  args: {
    children: 'This is a fieldnote.',
    id: 'field-1'
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  args: {
    children: 'This is a fieldnote.',
    id: 'field-1',
    status: 'critical'
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  args: {
    ...WithErrorIcon.args,
    children: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nulla amet, massa ultricies iaculis. Quam lacus maecenas nibh malesuada. Attristique et ullamcorper rhoncus amet pharetra aliquet tortor. Suscipit dui, nunc sit dui tellus massa laoreet tellus.'
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  args: {
    children: 'This is a fieldnote.',
    id: 'field-1',
    status: 'warning'
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  args: {
    children: <div className="max-w-xl">
        <Text className="mb-6">Here is a field note that involves:</Text>
        <ul className="ml-4 list-disc">
          <li>Multiple lines</li>
          <li>Arbitrary HTML text</li>
          <li>
            Even <Link href="#">text links</Link>
          </li>
        </ul>
      </div>,
    id: 'field-1'
  }
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  args: {
    ...WithErrorIcon.args
  },
  decorators: [Story => <IconProvider icons={alternativeSemanticIcons}>{Story()}</IconProvider>]
}`,...S.parameters?.docs?.source},description:{story:"A note's icon reports its status, so which glyph each status draws comes from\n`IconProvider` and matches what the notification components show for the same status.\n\nHere `critical` becomes the outline version of the icon.",...S.parameters?.docs?.description}}}})))()}w();export{_ as Default,v as WithErrorIcon,y as WithLongText,S as WithProvidedIcons,x as WithText,b as WithWarningIcon,C as __namedExportsOrder,g as default};