import{a as e,n as t}from"./rolldown-runtime-Dxh6kD9_.js";import{G as n,nt as r}from"./iframe-DxT2znWy.js";import{n as i,t as a}from"./clsx-IgXmugU6.js";import{n as o,r as s,t as c}from"./IconSlot-CZlQqhUr.js";import{n as l,r as u}from"./Text-BCt9D9vA.js";import{n as d,t as f}from"./FpoBlock-D41OOXU2.js";import{n as p,r as m}from"./modes-Df1zTR4R.js";var h;function g(){return(g=t((()=>{h={"selection-chip":`_selection-chip_tmfcj_8`,"selection-chip__label":`_selection-chip__label_tmfcj_23`,"selection-chip__body":`_selection-chip__body_tmfcj_29`,"selection-chip__input":`_selection-chip__input_tmfcj_38`,"selection-chip--disabled":`_selection-chip--disabled_tmfcj_64`,"selection-chip--has-leading-content":`_selection-chip--has-leading-content_tmfcj_72`}})))()}var _,v,y;function b(){return(b=t((()=>{i(),_=e(r()),s(),u(),g(),v=n(),y=(0,_.forwardRef)(({checked:e,className:t,defaultChecked:n,id:r,isDisabled:i,label:s,leadingContent:u,name:d,onChange:f,type:p=`checkbox`,...m},g)=>{let y=a(h[`selection-chip`],o(u)&&h[`selection-chip--has-leading-content`],i&&h[`selection-chip--disabled`],t),b=_.useId(),x=r||b;return(0,v.jsxs)(`label`,{className:y,htmlFor:x,inert:i,...m,children:[(0,v.jsx)(`input`,{checked:e,className:h[`selection-chip__input`],defaultChecked:n,disabled:i,id:x,name:d,onChange:f,ref:g,type:p}),(0,v.jsxs)(`div`,{className:h[`selection-chip__body`],children:[o(u)&&(0,v.jsx)(c,{content:u}),(0,v.jsx)(l,{as:`span`,className:h[`selection-chip__label`],preset:`label-lg`,children:s})]})]})}),y.displayName=`SelectionChip`;try{y.displayName=`SelectionChip`,y.__docgenInfo={description:`## Usage

A selection chip is an interactive chip that can be selected, deselected, or toggled. Use it to represent user controls or selections outside the context of a form, in place of a checkbox group, radio button group, or toggle. Common uses include filtering content and selecting multiple items.

### Best Practices

* **Enable quick selection**: When you want users to choose from a limited set of related, easily digestible options, such as selecting filters or tags in search and content filtering.
* **Show multi-select options**: When users need the option to select multiple items at once, especially when toggling on/off multiple states or filters.
* **Enhance readability in tight spaces**: Selection chips help maintain readability while maximizing available screen space, especially on mobile.
* **Improve visual clarity**: When you need to show clear boundaries around items. Chips with subtle visual indicators like icons or colors can also convey context.
* **Replace dropdowns or radio buttons**: When dropdowns or radio buttons are too clunky or take up too much space.

## Interaction

Unless used as a toggle, chips should always be presented as a group.

Selection chips don't have built-in error handling. To show that something went wrong with a selection, pair the chips with an \`InlineNotification\` or \`FieldNote\` component to display the error message.

## Content & Accessibility

### Do's

* Keep labels to 1–2 words ("Weekly", not "Every week").
* Represent one piece of info per chip. This could be a discrete thing, a grouping, category, etc. ("Draft" and "Published" as separate chips).
* Use sentence case ("Last 30 days", not "Last 30 Days").
* Show just the value when the field is already visible ("Verified", not "Status: Verified").

### Don'ts

* Don't use end punctuation ("Published", not "Published.").
* Don't truncate chip text; shorten the value ("Last 30 days", not "In the last 30 da…").`,displayName:`SelectionChip`,filePath:`/home/runner/work/edu-design-system/edu-design-system/src/components/SelectionChip/SelectionChip.tsx`,methods:[],props:{style:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/SelectionChip/SelectionChip.tsx`,name:`TypeLiteral`}],description:"CSS properties defined for the HTML element. Includes the component's CSS Custom Properties:\n\n- `--selection-chip__bg`\n- `--selection-chip__border`\n- `--selection-chip__fg`",name:`style`,required:!1,tags:{},type:{name:`SelectionChipCSSProperties`}},isDisabled:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/SelectionChip/SelectionChip.tsx`,name:`TypeLiteral`}],description:`Whether the chip is disabled or not`,name:`isDisabled`,required:!1,tags:{},type:{name:`boolean`}},label:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/SelectionChip/SelectionChip.tsx`,name:`TypeLiteral`}],description:`Text used in the chip to give it a description`,name:`label`,required:!0,tags:{},type:{name:`string`}},leadingContent:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/SelectionChip/SelectionChip.tsx`,name:`TypeLiteral`}],description:`Content that precedes the label. Pass an EDS icon name to render a decorative
icon, or a node to render it as-is.`,name:`leadingContent`,required:!1,tags:{},type:{name:`IconOrContent`}},type:{defaultValue:{value:`checkbox`},declarations:[{fileName:`edu-design-system/src/components/SelectionChip/SelectionChip.tsx`,name:`TypeLiteral`}],description:`Chip types (correspond to the equivalent input types)`,name:`type`,required:!1,tags:{},type:{name:`enum`,raw:`"checkbox" | "radio"`,value:[{value:`"checkbox"`},{value:`"radio"`}]}}},tags:{}}}catch{}})))()}var x,S,C,w,T,E,D,O,k,A,j;function M(){return(M=t((()=>{r(),b(),d(),p(),x=n(),S={title:`Components/SelectionChip`,component:y,parameters:{docs:{subtitle:`Compact, interactive UI element used to make selections.`},layout:`centered`},tags:[`autodocs`,`version:2.0.0`]},C={parameters:{chromatic:{modes:m}},args:{label:`Label`}},w={args:{label:`Label`,defaultChecked:!0}},T={args:{...C.args,leadingContent:`add`}},E={args:{...C.args,isDisabled:!0}},D={args:{...C.args,isDisabled:!0,defaultChecked:!0}},O={args:{...T.args,checked:!0,onChange:()=>{}}},k={args:{...T.args,defaultChecked:!0}},A={args:{...C.args,leadingContent:(0,x.jsx)(f,{size:14})}},j=[`Default`,`Selected`,`WithIcon`,`Disabled`,`DisabledSelected`,`ControlledChecked`,`UncontrolledChecked`,`WithLeadingContent`],C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  parameters: {
    chromatic: {
      modes: themeModes
    }
  },
  args: {
    label: 'Label'
  }
}`,...C.parameters?.docs?.source}}},w.parameters={...w.parameters,docs:{...w.parameters?.docs,source:{originalSource:`{
  args: {
    label: 'Label',
    defaultChecked: true
  }
}`,...w.parameters?.docs?.source},description:{story:`We can indicate selected state like a checkbox.`,...w.parameters?.docs?.description}}},T.parameters={...T.parameters,docs:{...T.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    leadingContent: 'add'
  }
}`,...T.parameters?.docs?.source},description:{story:"Icons can be used with `SelectionChip`.",...T.parameters?.docs?.description}}},E.parameters={...E.parameters,docs:{...E.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    isDisabled: true
  }
}`,...E.parameters?.docs?.source},description:{story:`Selection chips can be marked as disabled.`,...E.parameters?.docs?.description}}},D.parameters={...D.parameters,docs:{...D.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    isDisabled: true,
    defaultChecked: true
  }
}`,...D.parameters?.docs?.source},description:{story:`Selection chips can be marked as disabled while selected.`,...D.parameters?.docs?.description}}},O.parameters={...O.parameters,docs:{...O.parameters?.docs,source:{originalSource:`{
  args: {
    ...WithIcon.args,
    checked: true,
    onChange: () => {}
  }
}`,...O.parameters?.docs?.source},description:{story:"when using a concrolled version of `SelectionChip`, we let React control the state. In this situation, it will not behave as a native component upon click/interaction.",...O.parameters?.docs?.description}}},k.parameters={...k.parameters,docs:{...k.parameters?.docs,source:{originalSource:`{
  args: {
    ...WithIcon.args,
    defaultChecked: true
  }
}`,...k.parameters?.docs?.source},description:{story:`This will mimic the behavior of the native checkbox control, allowing clicks at will.`,...k.parameters?.docs?.description}}},A.parameters={...A.parameters,docs:{...A.parameters?.docs,source:{originalSource:`{
  args: {
    ...Default.args,
    leadingContent: <FpoBlock size={14} />
  }
}`,...A.parameters?.docs?.source},description:{story:`The leading slot also takes arbitrary content, for cases an EDS icon does not cover.
The block below stands in for whatever you supply, so the slot itself is the subject
rather than the component that happened to be picked.`,...A.parameters?.docs?.description}}}})))()}M();export{O as ControlledChecked,C as Default,E as Disabled,D as DisabledSelected,w as Selected,k as UncontrolledChecked,T as WithIcon,A as WithLeadingContent,j as __namedExportsOrder,S as default};