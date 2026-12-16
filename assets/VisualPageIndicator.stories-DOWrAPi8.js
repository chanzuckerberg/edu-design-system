import{n as e}from"./rolldown-runtime-Dxh6kD9_.js";import{G as t,nt as n}from"./iframe-DxT2znWy.js";import{n as r,t as i}from"./clsx-IgXmugU6.js";import{i as a,t as o}from"./logging-D6GpupKm.js";import{n as s,r as c}from"./modes-Df1zTR4R.js";var l;function u(){return(u=e((()=>{l={"visual-page-indicator":`_visual-page-indicator_9r0pi_8`,"visual-page-indicator__item":`_visual-page-indicator__item_9r0pi_14`,"visual-page-indicator--active":`_visual-page-indicator--active_9r0pi_26`}})))()}var d,f;function p(){return(p=e((()=>{r(),n(),a(),u(),d=t(),f=({className:e,activePage:t,totalPageCount:n,...r})=>{let a=i(l[`visual-page-indicator`],e);return o([n<2],`The minimum allowed count of indicators is 2`),o([t<0,t>n-1],`The position in the indicator is out of range: [0, ${n-1}]`,`error`),(0,d.jsx)(`ul`,{className:a,...r,children:Array(n).fill(0).map((e,t)=>`Page ${t}`).map((e,n)=>(0,d.jsx)(`li`,{className:i(l[`visual-page-indicator__item`],n===t&&l[`visual-page-indicator--active`])},e))})},f.displayName=`VisualPageIndicator`;try{f.displayName=`VisualPageIndicator`,f.__docgenInfo={description:`## Usage

Show to users which step they are on, in a given flow. Help to illustrate current position on
pagination experiences.

## Interaction

Users can specify a number of dots, with each dot representing a discrete page of content in the
user interface. The active dot takes on a different color, to signal that it is the current
"position" within a set.

The individual dots are not interactive; a user cannot move their position by clicking any
particular dot.

\`totalPageCount\` sets how many dots render, and \`activePage\` marks which one is current. The
index is zero-based, so the last page is \`totalPageCount - 1\`. Fewer than two dots warns, and an
\`activePage\` outside the range logs an error.

## Content & Accessibility

This is a visual cue only. The dots render as empty list items with no text, so assistive tech gets no sense of which step is current. Always state the position in text nearby, for example a "Step 2 of 5" label alongside the indicator.

### Do's

* Use when there is a wizard-like experience, where there are a fixed number of steps, and you need to indicate which step the user is on, currently (a 4-step organization setup).
* For control, add adjacent buttons that let a user navigate to the next/previous step in the flow. This can be tied to logic to update the current dot in the set ("Back" / "Next").
* For \`Modal\`, the next/previous buttons can be located together and right aligned. In such a layout, "Next" is treated as the primary button and is right most ("Back" then "Next").
* Label the last step's primary button "Done" ("Done", not "Next" or "Finish").

### Don'ts

* Avoid using \`VisualPageIndicator\` without adjoined buttons for control (dots with no "Back" / "Next").
* Avoid relying on, or building, any interaction with \`VisualPageIndicator\`, as the tap / click targets are very small and provide a poor UX (don't make the dots clickable).`,displayName:`VisualPageIndicator`,filePath:`/home/runner/work/edu-design-system/edu-design-system/src/components/VisualPageIndicator/VisualPageIndicator.tsx`,methods:[],props:{className:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/VisualPageIndicator/VisualPageIndicator.tsx`,name:`TypeLiteral`}],description:`CSS class names that can be appended to the component.`,name:`className`,required:!1,tags:{},type:{name:`string`}},activePage:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/VisualPageIndicator/VisualPageIndicator.tsx`,name:`TypeLiteral`}],description:`Index of the active page in the indicator (0-based).`,name:`activePage`,required:!0,tags:{},type:{name:`number`}},totalPageCount:{defaultValue:null,declarations:[{fileName:`edu-design-system/src/components/VisualPageIndicator/VisualPageIndicator.tsx`,name:`TypeLiteral`}],description:`Total number of pages available in this experience`,name:`totalPageCount`,required:!0,tags:{},type:{name:`number`}}},tags:{}}}catch{}})))()}var m,h,g,_,v;function y(){return(y=e((()=>{p(),s(),m={title:`Components/VisualPageIndicator`,component:f,parameters:{docs:{subtitle:`Static visual cue to help users understand their current position within a series of content or pages.`}},tags:[`autodocs`,`version:1.0`]},h={parameters:{chromatic:{modes:c}},args:{activePage:0,totalPageCount:6}},g={args:{activePage:1,totalPageCount:2}},_={args:{activePage:2,totalPageCount:5}},v=[`Default`,`MinimumPages`,`FivePages`],h.parameters={...h.parameters,docs:{...h.parameters?.docs,source:{originalSource:`{
  parameters: {
    chromatic: {
      modes: themeModes
    }
  },
  args: {
    activePage: 0,
    totalPageCount: 6
  }
}`,...h.parameters?.docs?.source}}},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  args: {
    activePage: 1,
    totalPageCount: 2
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  args: {
    activePage: 2,
    totalPageCount: 5
  }
}`,..._.parameters?.docs?.source}}}})))()}y();export{h as Default,_ as FivePages,g as MinimumPages,v as __namedExportsOrder,m as default};