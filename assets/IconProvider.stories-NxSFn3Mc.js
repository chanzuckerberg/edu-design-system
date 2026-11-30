import{n as e}from"./rolldown-runtime-sJBDdmOt.js";import{r as t}from"./react-DYrPrLM4.js";import{t as n}from"./jsx-runtime-MKhVqBIO.js";import{n as r,t as i}from"./Accordion-L-_gmvSa.js";import{n as a,t as o}from"./Menu-Cb4T1rVX.js";import{n as s,t as c}from"./Icon-w8ZrJIHv.js";import{n as l,t as u}from"./IconProvider-B21XM39p.js";import{n as d,r as f}from"./Text-_oSiCe49.js";import{n as p,r as m}from"./modes-Ct0L9w7r.js";import{n as h,t as g}from"./InputChip-CNsLPiiE.js";import{n as _,t as v}from"./InlineNotification-CHzKQBA7.js";var y,b,x,S,C,w,T,E;function D(){return(D=e((()=>{t(),s(),l(),p(),r(),_(),h(),a(),f(),y=n(),b={title:`Components/IconProvider`,component:u,parameters:{docs:{subtitle:`Set the icons EDS draws for the roles it fills on its own behalf, across a whole app at once.`}},tags:[`autodocs`,`version:1.0.0`]},x=(0,y.jsxs)(`div`,{className:`gap-spacing-size-4 flex flex-col`,children:[(0,y.jsx)(o,{children:(0,y.jsx)(o.Button,{children:`Actions`})}),(0,y.jsx)(i,{headingAs:`h3`,children:(0,y.jsxs)(i.Row,{children:[(0,y.jsx)(i.Button,{title:`An expandable row`}),(0,y.jsx)(i.Panel,{children:(0,y.jsx)(d,{preset:`body-md`,children:`The indicator rotates when the row opens, so an icon set here should read well upside down.`})})]})}),(0,y.jsx)(g,{label:`A chip`}),(0,y.jsx)(v,{status:`critical`,title:`Something went wrong`})]}),S={parameters:{chromatic:{modes:m}},args:{children:x}},C={close:`remove`,critical:`critical`,expand:`unfold-more`},w={args:{children:x,icons:C}},T={args:{children:x,icons:{expand:(0,y.jsx)(c,{color:`var(--eds-theme-color-icon-utility-interactive-primary)`,name:`unfold-more`,purpose:`decorative`,size:`20px`})}}},E=[`Default`,`WithOverriddenIcons`,`WithCustomContent`],S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  parameters: {
    chromatic: {
      modes: themeModes
    }
  },
  args: {
    children: sampleTree
  }
}`,...S.parameters?.docs?.source},description:{story:`With no provider in the tree, every role renders the icon EDS ships for it. An app that
is happy with those does not need this component at all.`,...S.parameters?.docs?.description}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    children: sampleTree,
    icons: partialOverride
  }
}`,...w.parameters?.docs?.source},description:{story:`Naming a role replaces its icon everywhere below the provider, so the expand chevron
changes on the menu button and the accordion row together. Roles left out of the map
keep the icon they had.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    children: sampleTree,
    icons: {
      expand: <Icon color="var(--eds-theme-color-icon-utility-interactive-primary)" name="unfold-more" purpose="decorative" size="20px" />
    }
  }
}`,...T.parameters?.docs?.source},description:{story:`A role takes a node as readily as an icon name, on the same terms as any other content
slot in the system.

An \`Icon\` instance is the usual reason to reach for one. Passing a name leaves the icon's
own props to whichever component draws it, which is what keeps a role consistent; passing
the component sets them yourself, so a role can carry a fixed size or a color that does
not follow the surrounding text. Below, \`expand\` stays put at 20px on both the menu button
and the accordion row, where a name would have been sized 24px by each of them.

Content passed this way carries its own accessible treatment. \`purpose="decorative"\` is
right for this one: both controls it lands in already have a text label, and an
informative icon would have them announce twice.`,...T.parameters?.docs?.description}}}})))()}D();export{S as Default,T as WithCustomContent,w as WithOverriddenIcons,E as __namedExportsOrder,b as default};